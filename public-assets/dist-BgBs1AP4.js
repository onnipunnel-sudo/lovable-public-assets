import{o as Ri}from"./rolldown-runtime-CqhhksZQ.js";import{i as Fi}from"./vendor-react-y4a1admm.js";try{(function(){var e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="bb8573d3-cfe5-4e58-9012-92a9f8d53aaa",e._sentryDebugIdIdentifier="sentry-dbid-bb8573d3-cfe5-4e58-9012-92a9f8d53aaa")})()}catch{}var $i="0.3.18",ha=`bippy-${$i}`,oo=Object.defineProperty,Di=Object.prototype.hasOwnProperty,zt=()=>{},ma=e=>{try{Function.prototype.toString.call(e).indexOf("^_^")>-1&&setTimeout(()=>{throw new Error("React is running in production mode, but dead code elimination has not been applied. Read how to correctly configure React for production: https://reactjs.org/link/perf-use-production-build")})}catch{}},fa=(e=ot())=>"getFiberRoots"in e,ga=!1,ao=void 0,nr=(e=ot())=>ga?!0:(typeof e.inject=="function"&&(ao=e.inject.toString()),!!ao?.includes("(injected)")),rn=new Set,rr=new Set,Pi=e=>{const t=new Map;let n=0,r={checkDCE:ma,supportsFiber:!0,supportsFlight:!0,hasUnsupportedRendererAttached:!1,renderers:t,onCommitFiberRoot:zt,onCommitFiberUnmount:zt,onPostCommitFiberRoot:zt,on:zt,inject(o){const i=++n;return t.set(i,o),rr.add(o),r._instrumentationIsActive||(r._instrumentationIsActive=!0,rn.forEach(s=>s())),i},_instrumentationSource:ha,_instrumentationIsActive:!1};try{oo(globalThis,"__REACT_DEVTOOLS_GLOBAL_HOOK__",{get(){return r},set(s){if(s&&typeof s=="object"){const l=r.renderers;r=s,l.size>0&&(l.forEach((c,d)=>{rr.add(c),s.renderers.set(d,c)}),or(e))}},configurable:!0,enumerable:!0});const o=window.hasOwnProperty;let i=!1;oo(window,"hasOwnProperty",{value:function(){try{if(!i&&arguments[0]==="__REACT_DEVTOOLS_GLOBAL_HOOK__")return globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__=void 0,i=!0,-0}catch{}return o.apply(this,arguments)},configurable:!0,writable:!0})}catch{or(e)}return r},or=e=>{e&&rn.add(e);try{const t=globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!t)return;if(!t._instrumentationSource){if(t.checkDCE=ma,t.supportsFiber=!0,t.supportsFlight=!0,t.hasUnsupportedRendererAttached=!1,t._instrumentationSource=ha,t._instrumentationIsActive=!1,t.on=zt,t.renderers.size){t._instrumentationIsActive=!0,rn.forEach(r=>r());return}const n=t.inject;nr(t)&&!fa()&&(ga=!0,t.inject({scheduleRefresh(){}})&&(t._instrumentationIsActive=!0)),t.inject=r=>{const o=n(r);return rr.add(r),t._instrumentationIsActive=!0,rn.forEach(i=>i()),o}}(t.renderers.size||t._instrumentationIsActive||nr())&&e?.()}catch{}},Oi=()=>Di.call(globalThis,"__REACT_DEVTOOLS_GLOBAL_HOOK__"),ot=e=>Oi()?(or(e),globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__):Pi(e),ji=()=>!!(typeof window<"u"&&(window.document?.createElement||window.navigator?.product==="ReactNative")),Li=()=>{try{ji()&&ot()}catch{}};var Hi=60111,Wi="Symbol(react.concurrent_mode)",Ui="Symbol(react.async_mode)",io=1,$t=e=>{switch(e.tag){case 5:case 26:case 27:return!0;default:return typeof e.type=="string"}},Tn=e=>{switch(e.tag){case 0:case 1:case 15:case 14:case 11:return!0;default:return!1}},Yi=(e,t)=>{try{const n=e.dependencies,r=e.alternate?.dependencies;if(!n||!r||typeof n!="object"||!("firstContext"in n)||typeof r!="object"||!("firstContext"in r))return!1;let o=n.firstContext,i=r.firstContext;for(;o&&typeof o=="object"&&"memoizedValue"in o||i&&typeof i=="object"&&"memoizedValue"in i;){if(t(o,i)===!0)return!0;o=o?.next,i=i?.next}}catch{}return!1},Bi=(e,t)=>{try{const n=e.memoizedProps,r=e.alternate?.memoizedProps||{},o=new Set([...Object.keys(r),...Object.keys(n)]);for(const i of o){const s=r?.[i],l=n?.[i];if(t(i,l,s)===!0)return!0}}catch{}return!1},Er=e=>{const t=e.memoizedProps,n=e.alternate?.memoizedProps||{},r=e.flags??e.effectTag??0;switch(e.tag){case 1:case 0:case 9:case 11:case 14:case 15:return(r&io)===io;default:return e.alternate?n!==t||e.alternate.memoizedState!==e.memoizedState||e.alternate.ref!==e.ref:!0}},Nn=e=>(e.flags&13374)!==0||(e.subtreeFlags&13374)!==0,va=e=>{const t=[],n=[e];for(;n.length;){const r=n.pop();r&&($t(r)&&Nn(r)&&Er(r)&&t.push(r),r.child&&n.push(r.child),r.sibling&&n.push(r.sibling))}return t},zr=e=>{switch(e.tag){case 18:return!0;case 6:case 7:case 23:case 22:return!0;case 3:return!1;default:{const t=typeof e.type=="object"&&e.type!==null?e.type.$$typeof:e.type;switch(typeof t=="symbol"?t.toString():t){case Hi:case Wi:case Ui:return!0;default:return!1}}}},Vi=e=>{const t=[],n=[];for($t(e)?t.push(e):e.child&&n.push(e.child);n.length;){const r=n.pop();if(!r)break;$t(r)?t.push(r):r.child&&n.push(r.child),r.sibling&&n.push(r.sibling)}return t},Ar=(e,t,n=!1)=>{if(!e)return null;if(t(e)===!0)return e;let r=n?e.return:e.child;for(;r;){const o=Ar(r,t,n);if(o)return o;r=n?null:r.sibling}return null},et=e=>{const t=e?.actualDuration??0;let n=t,r=e?.child??null;for(;t>0&&r!=null;)n-=r.actualDuration??0,r=r.sibling;return{selfTime:n,totalTime:t}},Dt=e=>!!e.updateQueue?.memoCache,qe=e=>{const t=e;return typeof t=="function"?t:typeof t=="object"&&t?qe(t.type||t.render):null},he=e=>{const t=e;if(typeof t=="string")return t;if(typeof t!="function"&&!(typeof t=="object"&&t))return null;const n=t.displayName||t.name||null;if(n)return n;const r=qe(t);return r&&(r.displayName||r.name)||null},Xi=e=>{try{if(typeof e.version=="string"&&e.bundleType>0)return"development"}catch{}return"production"},qi=()=>!!ot()._instrumentationIsActive||fa()||nr(),wa=0,xt=new WeakMap,Gi=(e,t=wa++)=>{xt.set(e,t)},Xe=e=>{let t=xt.get(e);return!t&&e.alternate&&(t=xt.get(e.alternate)),t||(t=wa++,Gi(e,t)),t},Ve=(e,t,n)=>{let r=t;for(;r!=null;){if(xt.has(r)||Xe(r),!zr(r)&&Er(r)&&e(r,"mount"),r.tag===13)if(r.memoizedState!==null){const o=r.child,i=o?o.sibling:null;if(i){const s=i.child;s!==null&&Ve(e,s,!1)}}else{let o=null;r.child!==null&&(o=r.child.child),o!==null&&Ve(e,o,!1)}else r.child!=null&&Ve(e,r.child,!0);r=n?r.sibling:null}},ar=(e,t,n,r)=>{if(xt.has(t)||Xe(t),!n)return;xt.has(n)||Xe(n);const o=t.tag===13,i=!zr(t);i&&Er(t)&&e(t,"update");const s=o&&n.memoizedState!==null,l=o&&t.memoizedState!==null;if(s&&l){const c=t.child?.sibling??null,d=n.child?.sibling??null;c!==null&&d!==null&&ar(e,c,d,t)}else if(s&&!l){const c=t.child;c!==null&&Ve(e,c,!0)}else if(!s&&l){ba(e,n);const c=t.child?.sibling??null;c!==null&&Ve(e,c,!0)}else if(t.child!==n.child){let c=t.child;for(;c;){if(c.alternate){const d=c.alternate;ar(e,c,d,i?t:r)}else Ve(e,c,!1);c=c.sibling}}},ir=(e,t)=>{(t.tag===3||!zr(t))&&e(t,"unmount")},ba=(e,t)=>{const n=t.tag===13&&t.memoizedState!==null;let r=t.child;for(n&&(r=(t.child?.sibling??null)?.child??null);r!==null;)r.return!==null&&(ir(e,r),ba(e,r)),r=r.sibling},Ji=0,so=new WeakMap,Ki=(e,t)=>{const n="current"in e?e.current:e;let r=so.get(e);r||(r={prevFiber:null,id:Ji++},so.set(e,r));const{prevFiber:o}=r;if(!n)ir(t,n);else if(o!==null){const i=o&&o.memoizedState!=null&&o.memoizedState.element!=null&&o.memoizedState.isDehydrated!==!0,s=n.memoizedState!=null&&n.memoizedState.element!=null&&n.memoizedState.isDehydrated!==!0;!i&&s?Ve(t,n,!1):i&&s?ar(t,n,n.alternate,null):i&&!s&&ir(t,n)}else Ve(t,n,!0);r.prevFiber=n},Zi=e=>ot(()=>{const t=ot();e.onActive?.(),t._instrumentationSource=e.name??"bippy-0.3.18";const n=t.onCommitFiberRoot;e.onCommitFiberRoot&&(t.onCommitFiberRoot=(i,s,l)=>{n&&n(i,s,l),e.onCommitFiberRoot?.(i,s,l)});const r=t.onCommitFiberUnmount;e.onCommitFiberUnmount&&(t.onCommitFiberUnmount=(i,s)=>{r&&r(i,s),e.onCommitFiberUnmount?.(i,s)});const o=t.onPostCommitFiberRoot;e.onPostCommitFiberRoot&&(t.onPostCommitFiberRoot=(i,s)=>{o&&o(i,s),e.onPostCommitFiberRoot?.(i,s)})});Li();var En,P,xa,Mr,Qe,lo,ya,ka,_a,Ir,sr,lr,Sa,Pt={},Ca=[],Qi=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Bt=Array.isArray;function je(e,t){for(var n in t)e[n]=t[n];return e}function Rr(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function at(e,t,n){var r,o,i,s={};for(i in t)i=="key"?r=t[i]:i=="ref"?o=t[i]:s[i]=t[i];if(arguments.length>2&&(s.children=arguments.length>3?En.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(i in e.defaultProps)s[i]===void 0&&(s[i]=e.defaultProps[i]);return on(e,s,r,o,null)}function on(e,t,n,r,o){var i={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++xa,__i:-1,__u:0};return o==null&&P.vnode!=null&&P.vnode(i),i}function X(e){return e.children}function Te(e,t){this.props=e,this.context=t}function yt(e,t){if(t==null)return e.__?yt(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?yt(e):null}function Ta(e){var t,n;if((e=e.__)!=null&&e.__c!=null){for(e.__e=e.__c.base=null,t=0;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null){e.__e=e.__c.base=n.__e;break}return Ta(e)}}function cr(e){(!e.__d&&(e.__d=!0)&&Qe.push(e)&&!pn.__r++||lo!=P.debounceRendering)&&((lo=P.debounceRendering)||ya)(pn)}function pn(){for(var e,t,n,r,o,i,s,l=1;Qe.length;)Qe.length>l&&Qe.sort(ka),e=Qe.shift(),l=Qe.length,e.__d&&(n=void 0,o=(r=(t=e).__v).__e,i=[],s=[],t.__P&&((n=je({},r)).__v=r.__v+1,P.vnode&&P.vnode(n),Fr(t.__P,n,r,t.__n,t.__P.namespaceURI,32&r.__u?[o]:null,i,o??yt(r),!!(32&r.__u),s),n.__v=r.__v,n.__.__k[n.__i]=n,za(i,n,s),n.__e!=o&&Ta(n)));pn.__r=0}function Na(e,t,n,r,o,i,s,l,c,d,p){var u,h,m,g,y,x,f,b=r&&r.__k||Ca,S=t.length;for(c=es(n,t,b,c,S),u=0;u<S;u++)(m=n.__k[u])!=null&&(h=m.__i==-1?Pt:b[m.__i]||Pt,m.__i=u,x=Fr(e,m,h,o,i,s,l,c,d,p),g=m.__e,m.ref&&h.ref!=m.ref&&(h.ref&&$r(h.ref,null,m),p.push(m.ref,m.__c||g,m)),y==null&&g!=null&&(y=g),(f=!!(4&m.__u))||h.__k===m.__k?c=Ea(m,c,e,f):typeof m.type=="function"&&x!==void 0?c=x:g&&(c=g.nextSibling),m.__u&=-7);return n.__e=y,c}function es(e,t,n,r,o){var i,s,l,c,d,p=n.length,u=p,h=0;for(e.__k=new Array(o),i=0;i<o;i++)(s=t[i])!=null&&typeof s!="boolean"&&typeof s!="function"?(c=i+h,(s=e.__k[i]=typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?on(null,s,null,null,null):Bt(s)?on(X,{children:s},null,null,null):s.constructor==null&&s.__b>0?on(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):s).__=e,s.__b=e.__b+1,l=null,(d=s.__i=ts(s,n,c,u))!=-1&&(u--,(l=n[d])&&(l.__u|=2)),l==null||l.__v==null?(d==-1&&(o>p?h--:o<p&&h++),typeof s.type!="function"&&(s.__u|=4)):d!=c&&(d==c-1?h--:d==c+1?h++:(d>c?h--:h++,s.__u|=4))):e.__k[i]=null;if(u)for(i=0;i<p;i++)(l=n[i])!=null&&(2&l.__u)==0&&(l.__e==r&&(r=yt(l)),Ma(l,l));return r}function Ea(e,t,n,r){var o,i;if(typeof e.type=="function"){for(o=e.__k,i=0;o&&i<o.length;i++)o[i]&&(o[i].__=e,t=Ea(o[i],t,n,r));return t}e.__e!=t&&(r&&(t&&e.type&&!t.parentNode&&(t=yt(e)),n.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function hn(e,t){return t=t||[],e==null||typeof e=="boolean"||(Bt(e)?e.some(function(n){hn(n,t)}):t.push(e)),t}function ts(e,t,n,r){var o,i,s,l=e.key,c=e.type,d=t[n],p=d!=null&&(2&d.__u)==0;if(d===null&&e.key==null||p&&l==d.key&&c==d.type)return n;if(r>(p?1:0)){for(o=n-1,i=n+1;o>=0||i<t.length;)if((d=t[s=o>=0?o--:i++])!=null&&(2&d.__u)==0&&l==d.key&&c==d.type)return s}return-1}function co(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Qi.test(t)?n:n+"px"}function qt(e,t,n,r,o){var i,s;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||co(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||co(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(_a,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=n,n?r?n.u=r.u:(n.u=Ir,e.addEventListener(t,i?lr:sr,i)):e.removeEventListener(t,i?lr:sr,i);else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function uo(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t.t==null)t.t=Ir++;else if(t.t<n.u)return;return n(P.event?P.event(t):t)}}}function Fr(e,t,n,r,o,i,s,l,c,d){var p,u,h,m,g,y,x,f,b,S,T,C,M,Y,B,j,G,J=t.type;if(t.constructor!=null)return null;128&n.__u&&(c=!!(32&n.__u),i=[l=t.__e=n.__e]),(p=P.__b)&&p(t);e:if(typeof J=="function")try{if(f=t.props,b="prototype"in J&&J.prototype.render,S=(p=J.contextType)&&r[p.__c],T=p?S?S.props.value:p.__:r,n.__c?x=(u=t.__c=n.__c).__=u.__E:(b?t.__c=u=new J(f,T):(t.__c=u=new Te(f,T),u.constructor=J,u.render=rs),S&&S.sub(u),u.props=f,u.state||(u.state={}),u.context=T,u.__n=r,h=u.__d=!0,u.__h=[],u._sb=[]),b&&u.__s==null&&(u.__s=u.state),b&&J.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=je({},u.__s)),je(u.__s,J.getDerivedStateFromProps(f,u.__s))),m=u.props,g=u.state,u.__v=t,h)b&&J.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),b&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(b&&J.getDerivedStateFromProps==null&&f!==m&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(f,T),!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(f,u.__s,T)===!1||t.__v==n.__v){for(t.__v!=n.__v&&(u.props=f,u.state=u.__s,u.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function($){$&&($.__=t)}),C=0;C<u._sb.length;C++)u.__h.push(u._sb[C]);u._sb=[],u.__h.length&&s.push(u);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(f,u.__s,T),b&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(m,g,y)})}if(u.context=T,u.props=f,u.__P=e,u.__e=!1,M=P.__r,Y=0,b){for(u.state=u.__s,u.__d=!1,M&&M(t),p=u.render(u.props,u.state,u.context),B=0;B<u._sb.length;B++)u.__h.push(u._sb[B]);u._sb=[]}else do u.__d=!1,M&&M(t),p=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++Y<25);u.state=u.__s,u.getChildContext!=null&&(r=je(je({},r),u.getChildContext())),b&&!h&&u.getSnapshotBeforeUpdate!=null&&(y=u.getSnapshotBeforeUpdate(m,g)),j=p,p!=null&&p.type===X&&p.key==null&&(j=Aa(p.props.children)),l=Na(e,Bt(j)?j:[j],t,n,r,o,i,s,l,c,d),u.base=t.__e,t.__u&=-161,u.__h.length&&s.push(u),x&&(u.__E=u.__=null)}catch($){if(t.__v=null,c||i!=null)if($.then){for(t.__u|=c?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;i[i.indexOf(l)]=null,t.__e=l}else{for(G=i.length;G--;)Rr(i[G]);dr(t)}else t.__e=n.__e,t.__k=n.__k,$.then||dr(t);P.__e($,t,n)}else i==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):l=t.__e=ns(n.__e,t,n,r,o,i,s,c,d);return(p=P.diffed)&&p(t),128&t.__u?void 0:l}function dr(e){e&&e.__c&&(e.__c.__e=!0),e&&e.__k&&e.__k.forEach(dr)}function za(e,t,n){for(var r=0;r<n.length;r++)$r(n[r],n[++r],n[++r]);P.__c&&P.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(i){i.call(o)})}catch(i){P.__e(i,o.__v)}})}function Aa(e){return typeof e!="object"||e==null||e.__b&&e.__b>0?e:Bt(e)?e.map(Aa):je({},e)}function ns(e,t,n,r,o,i,s,l,c){var d,p,u,h,m,g,y,x=n.props,f=t.props,b=t.type;if(b=="svg"?o="http://www.w3.org/2000/svg":b=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),i!=null){for(d=0;d<i.length;d++)if((m=i[d])&&"setAttribute"in m==!!b&&(b?m.localName==b:m.nodeType==3)){e=m,i[d]=null;break}}if(e==null){if(b==null)return document.createTextNode(f);e=document.createElementNS(o,b,f.is&&f),l&&(P.__m&&P.__m(t,i),l=!1),i=null}if(b==null)x===f||l&&e.data==f||(e.data=f);else{if(i=i&&En.call(e.childNodes),x=n.props||Pt,!l&&i!=null)for(x={},d=0;d<e.attributes.length;d++)x[(m=e.attributes[d]).name]=m.value;for(d in x)if(m=x[d],d!="children"){if(d=="dangerouslySetInnerHTML")u=m;else if(!(d in f)){if(d=="value"&&"defaultValue"in f||d=="checked"&&"defaultChecked"in f)continue;qt(e,d,null,m,o)}}for(d in f)m=f[d],d=="children"?h=m:d=="dangerouslySetInnerHTML"?p=m:d=="value"?g=m:d=="checked"?y=m:l&&typeof m!="function"||x[d]===m||qt(e,d,m,x[d],o);if(p)l||u&&(p.__html==u.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(u&&(e.innerHTML=""),Na(t.type=="template"?e.content:e,Bt(h)?h:[h],t,n,r,b=="foreignObject"?"http://www.w3.org/1999/xhtml":o,i,s,i?i[0]:n.__k&&yt(n,0),l,c),i!=null)for(d=i.length;d--;)Rr(i[d]);l||(d="value",b=="progress"&&g==null?e.removeAttribute("value"):g!=null&&(g!==e[d]||b=="progress"&&!g||b=="option"&&g!=x[d])&&qt(e,d,g,x[d],o),d="checked",y!=null&&y!=e[d]&&qt(e,d,y,x[d],o))}return e}function $r(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(o){P.__e(o,n)}}function Ma(e,t,n){var r,o;if(P.unmount&&P.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||$r(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(i){P.__e(i,t)}r.base=r.__P=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&Ma(r[o],t,n||typeof e.type!="function");n||Rr(e.__e),e.__c=e.__=e.__e=void 0}function rs(e,t,n){return this.constructor(e,n)}function Mt(e,t,n){var r,o,i,s;t==document&&(t=document.documentElement),P.__&&P.__(e,t),o=(r=typeof n=="function")?null:n&&n.__k||t.__k,i=[],s=[],Fr(t,e=(!r&&n||t).__k=at(X,null,[e]),o||Pt,Pt,t.namespaceURI,!r&&n?[n]:o?null:t.firstChild?En.call(t.childNodes):null,i,!r&&n?n:o?o.__e:t.firstChild,r,s),za(i,e,s)}function Ia(e){function t(n){var r,o;return this.getChildContext||(r=new Set,(o={})[t.__c]=this,this.getChildContext=function(){return o},this.componentWillUnmount=function(){r=null},this.shouldComponentUpdate=function(i){this.props.value!=i.value&&r.forEach(function(s){s.__e=!0,cr(s)})},this.sub=function(i){r.add(i);var s=i.componentWillUnmount;i.componentWillUnmount=function(){r&&r.delete(i),s&&s.call(i)}}),n.children}return t.__c="__cC"+Sa++,t.__=e,t.Provider=t.__l=(t.Consumer=function(n,r){return n.children(r)}).contextType=t,t}En=Ca.slice,P={__e:function(e,t,n,r){for(var o,i,s;t=t.__;)if((o=t.__c)&&!o.__)try{if((i=o.constructor)&&i.getDerivedStateFromError!=null&&(o.setState(i.getDerivedStateFromError(e)),s=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,r||{}),s=o.__d),s)return o.__E=o}catch(l){e=l}throw e}},xa=0,Mr=function(e){return e!=null&&e.constructor==null},Te.prototype.setState=function(e,t){var n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=je({},this.state);typeof e=="function"&&(e=e(je({},n),this.props)),e&&je(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),cr(this))},Te.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),cr(this))},Te.prototype.render=X,Qe=[],ya=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,ka=function(e,t){return e.__v.__b-t.__v.__b},pn.__r=0,_a=/(PointerCapture)$|Capture$/i,Ir=0,sr=uo(!1),lr=uo(!0),Sa=0;var it,ne,Rn,po,Ot=0,Ra=[],se=P,ho=se.__b,mo=se.__r,fo=se.diffed,go=se.__c,vo=se.unmount,wo=se.__;function Vt(e,t){se.__h&&se.__h(ne,e,Ot||t),Ot=0;var n=ne.__H||(ne.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function U(e){return Ot=1,os(Fa,e)}function os(e,t,n){var r=Vt(it++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):Fa(void 0,t),function(l){var c=r.__N?r.__N[0]:r.__[0],d=r.t(c,l);c!==d&&(r.__N=[d,r.__[1]],r.__c.setState({}))}],r.__c=ne,!ne.__f)){var o=function(l,c,d){if(!r.__c.__H)return!0;var p=r.__c.__H.__.filter(function(h){return!!h.__c});if(p.every(function(h){return!h.__N}))return!i||i.call(this,l,c,d);var u=r.__c.props!==l;return p.forEach(function(h){if(h.__N){var m=h.__[0];h.__=h.__N,h.__N=void 0,m!==h.__[0]&&(u=!0)}}),i&&i.call(this,l,c,d)||u};ne.__f=!0;var i=ne.shouldComponentUpdate,s=ne.componentWillUpdate;ne.componentWillUpdate=function(l,c,d){if(this.__e){var p=i;i=void 0,o(l,c,d),i=p}s&&s.call(this,l,c,d)},ne.shouldComponentUpdate=o}return r.__N||r.__}function H(e,t){var n=Vt(it++,3);!se.__s&&Or(n.__H,t)&&(n.__=e,n.u=t,ne.__H.__h.push(n))}function Dr(e,t){var n=Vt(it++,4);!se.__s&&Or(n.__H,t)&&(n.__=e,n.u=t,ne.__h.push(n))}function I(e){return Ot=5,Me(function(){return{current:e}},[])}function Me(e,t){var n=Vt(it++,7);return Or(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function ie(e,t){return Ot=8,Me(function(){return e},t)}function Pr(e){var t=ne.context[e.__c],n=Vt(it++,9);return n.c=e,t?(n.__??(n.__=!0,t.sub(ne)),t.props.value):e.__}function as(){for(var e;e=Ra.shift();)if(e.__P&&e.__H)try{e.__H.__h.forEach(an),e.__H.__h.forEach(ur),e.__H.__h=[]}catch(t){e.__H.__h=[],se.__e(t,e.__v)}}se.__b=function(e){ne=null,ho&&ho(e)},se.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),wo&&wo(e,t)},se.__r=function(e){mo&&mo(e),it=0;var t=(ne=e.__c).__H;t&&(Rn===ne?(t.__h=[],ne.__h=[],t.__.forEach(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.forEach(an),t.__h.forEach(ur),t.__h=[],it=0)),Rn=ne},se.diffed=function(e){fo&&fo(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(Ra.push(t)!==1&&po===se.requestAnimationFrame||((po=se.requestAnimationFrame)||is)(as)),t.__H.__.forEach(function(n){n.u&&(n.__H=n.u),n.u=void 0})),Rn=ne=null},se.__c=function(e,t){t.some(function(n){try{n.__h.forEach(an),n.__h=n.__h.filter(function(r){return!r.__||ur(r)})}catch(r){t.some(function(o){o.__h&&(o.__h=[])}),t=[],se.__e(r,n.__v)}}),go&&go(e,t)},se.unmount=function(e){vo&&vo(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.forEach(function(r){try{an(r)}catch(o){t=o}}),n.__H=void 0,t&&se.__e(t,n.__v))};var bo=typeof requestAnimationFrame=="function";function is(e){var t,n=function(){clearTimeout(r),bo&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);bo&&(t=requestAnimationFrame(n))}function an(e){var t=ne,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),ne=t}function ur(e){var t=ne;e.__c=e.__(),ne=t}function Or(e,t){return!e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function Fa(e,t){return typeof t=="function"?t(e):t}var ss=Symbol.for("preact-signals");function jr(){if(ft>1)ft--;else{for(var e,t=!1;It!==void 0;){var n=It;for(It=void 0,pr++;n!==void 0;){var r=n.o;if(n.o=void 0,n.f&=-3,!(8&n.f)&&Da(n))try{n.c()}catch(o){t||(e=o,t=!0)}n=r}}if(pr=0,ft--,t)throw e}}var K=void 0;function jt(e){var t=K;K=void 0;try{return e()}finally{K=t}}var It=void 0,ft=0,pr=0,mn=0;function $a(e){if(K!==void 0){var t=e.n;if(t===void 0||t.t!==K)return t={i:0,S:e,p:K.s,n:void 0,t:K,e:void 0,x:void 0,r:t},K.s!==void 0&&(K.s.n=t),K.s=t,e.n=t,32&K.f&&e.S(t),t;if(t.i===-1)return t.i=0,t.n!==void 0&&(t.n.p=t.p,t.p!==void 0&&(t.p.n=t.n),t.p=K.s,t.n=void 0,K.s.n=t,K.s=t),t}}function we(e,t){this.v=e,this.i=0,this.n=void 0,this.t=void 0,this.W=t?.watched,this.Z=t?.unwatched,this.name=t?.name}we.prototype.brand=ss;we.prototype.h=function(){return!0};we.prototype.S=function(e){var t=this,n=this.t;n!==e&&e.e===void 0&&(e.x=n,this.t=e,n!==void 0?n.e=e:jt(function(){var r;(r=t.W)==null||r.call(t)}))};we.prototype.U=function(e){var t=this;if(this.t!==void 0){var n=e.e,r=e.x;n!==void 0&&(n.x=r,e.e=void 0),r!==void 0&&(r.e=n,e.x=void 0),e===this.t&&(this.t=r,r===void 0&&jt(function(){var o;(o=t.Z)==null||o.call(t)}))}};we.prototype.subscribe=function(e){var t=this;return zn(function(){var n=t.value,r=K;K=void 0;try{e(n)}finally{K=r}},{name:"sub"})};we.prototype.valueOf=function(){return this.value};we.prototype.toString=function(){return this.value+""};we.prototype.toJSON=function(){return this.value};we.prototype.peek=function(){var e=K;K=void 0;try{return this.value}finally{K=e}};Object.defineProperty(we.prototype,"value",{get:function(){var e=$a(this);return e!==void 0&&(e.i=this.i),this.v},set:function(e){if(e!==this.v){if(pr>100)throw new Error("Cycle detected");this.v=e,this.i++,mn++,ft++;try{for(var t=this.t;t!==void 0;t=t.x)t.t.N()}finally{jr()}}}});function de(e,t){return new we(e,t)}function Da(e){for(var t=e.s;t!==void 0;t=t.n)if(t.S.i!==t.i||!t.S.h()||t.S.i!==t.i)return!0;return!1}function Pa(e){for(var t=e.s;t!==void 0;t=t.n){var n=t.S.n;if(n!==void 0&&(t.r=n),t.S.n=t,t.i=-1,t.n===void 0){e.s=t;break}}}function Oa(e){for(var t=e.s,n=void 0;t!==void 0;){var r=t.p;t.i===-1?(t.S.U(t),r!==void 0&&(r.n=t.n),t.n!==void 0&&(t.n.p=r)):n=t,t.S.n=t.r,t.r!==void 0&&(t.r=void 0),t=r}e.s=n}function st(e,t){we.call(this,void 0),this.x=e,this.s=void 0,this.g=mn-1,this.f=4,this.W=t?.watched,this.Z=t?.unwatched,this.name=t?.name}st.prototype=new we;st.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32||(this.f&=-5,this.g===mn))return!0;if(this.g=mn,this.f|=1,this.i>0&&!Da(this))return this.f&=-2,!0;var e=K;try{Pa(this),K=this;var t=this.x();(16&this.f||this.v!==t||this.i===0)&&(this.v=t,this.f&=-17,this.i++)}catch(n){this.v=n,this.f|=16,this.i++}return K=e,Oa(this),this.f&=-2,!0};st.prototype.S=function(e){if(this.t===void 0){this.f|=36;for(var t=this.s;t!==void 0;t=t.n)t.S.S(t)}we.prototype.S.call(this,e)};st.prototype.U=function(e){if(this.t!==void 0&&(we.prototype.U.call(this,e),this.t===void 0)){this.f&=-33;for(var t=this.s;t!==void 0;t=t.n)t.S.U(t)}};st.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var e=this.t;e!==void 0;e=e.x)e.t.N()}};Object.defineProperty(st.prototype,"value",{get:function(){if(1&this.f)throw new Error("Cycle detected");var e=$a(this);if(this.h(),e!==void 0&&(e.i=this.i),16&this.f)throw this.v;return this.v}});function lt(e,t){return new st(e,t)}function ja(e){var t=e.u;if(e.u=void 0,typeof t=="function"){ft++;var n=K;K=void 0;try{t()}catch(r){throw e.f&=-2,e.f|=8,Lr(e),r}finally{K=n,jr()}}}function Lr(e){for(var t=e.s;t!==void 0;t=t.n)t.S.U(t);e.x=void 0,e.s=void 0,ja(e)}function ls(e){if(K!==this)throw new Error("Out-of-order effect");Oa(this),K=e,this.f&=-2,8&this.f&&Lr(this),jr()}function kt(e,t){this.x=e,this.u=void 0,this.s=void 0,this.o=void 0,this.f=32,this.name=t?.name}kt.prototype.c=function(){var e=this.S();try{if(8&this.f||this.x===void 0)return;var t=this.x();typeof t=="function"&&(this.u=t)}finally{e()}};kt.prototype.S=function(){if(1&this.f)throw new Error("Cycle detected");this.f|=1,this.f&=-9,ja(this),Pa(this),ft++;var e=K;return K=this,ls.bind(this,e)};kt.prototype.N=function(){2&this.f||(this.f|=2,this.o=It,It=this)};kt.prototype.d=function(){this.f|=8,1&this.f||Lr(this)};kt.prototype.dispose=function(){this.d()};function zn(e,t){var n=new kt(e,t);try{n.c()}catch(o){throw n.d(),o}var r=n.d.bind(n);return r[Symbol.dispose]=r,r}var Hr,Fn;function _t(e,t){P[e]=t.bind(null,P[e]||function(){})}function fn(e){Fn&&Fn(),Fn=e&&e.S()}function La(e){var t=this,n=e.data,r=ds(n);r.value=n;var o=Me(function(){for(var i=t.__v;i=i.__;)if(i.__c){i.__c.__$f|=4;break}return t.__$u.c=function(){var s,l=t.__$u.S(),c=o.value;l(),Mr(c)||((s=t.base)==null?void 0:s.nodeType)!==3?(t.__$f|=1,t.setState({})):t.base.data=c},lt(function(){var s=r.value.value;return s===0?0:s===!0?"":s||""})},[]);return o.value}La.displayName="_st";Object.defineProperties(we.prototype,{constructor:{configurable:!0,value:void 0},type:{configurable:!0,value:La},props:{configurable:!0,get:function(){return{data:this}}},__b:{configurable:!0,value:1}});_t("__b",function(e,t){if(typeof t.type=="string"){var n,r=t.props;for(var o in r)if(o!=="children"){var i=r[o];i instanceof we&&(n||(t.__np=n={}),n[o]=i,r[o]=i.peek())}}e(t)});_t("__r",function(e,t){fn();var n,r=t.__c;r&&(r.__$f&=-2,(n=r.__$u)===void 0&&(r.__$u=n=(function(o){var i;return zn(function(){i=this}),i.c=function(){r.__$f|=1,r.setState({})},i})())),Hr=r,fn(n),e(t)});_t("__e",function(e,t,n,r){fn(),Hr=void 0,e(t,n,r)});_t("diffed",function(e,t){fn(),Hr=void 0;var n;if(typeof t.type=="string"&&(n=t.__e)){var r=t.__np,o=t.props;if(r){var i=n.U;if(i)for(var s in i){var l=i[s];l!==void 0&&!(s in r)&&(l.d(),i[s]=void 0)}else n.U=i={};for(var c in r){var d=i[c],p=r[c];d===void 0?(d=cs(n,c,p,o),i[c]=d):d.o(p,o)}}}e(t)});function cs(e,t,n,r){var o=t in e&&e.ownerSVGElement===void 0,i=de(n);return{o:function(s,l){i.value=s,r=l},d:zn(function(){var s=i.value.value;r[t]!==s&&(r[t]=s,o?e[t]=s:s?e.setAttribute(t,s):e.removeAttribute(t))})}}_t("unmount",function(e,t){if(typeof t.type=="string"){var n=t.__e;if(n){var r=n.U;if(r){n.U=void 0;for(var o in r){var i=r[o];i&&i.d()}}}}else{var s=t.__c;if(s){var l=s.__$u;l&&(s.__$u=void 0,l.d())}}e(t)});_t("__h",function(e,t,n,r){(r<3||r===9)&&(t.__$f|=2),e(t,n,r)});Te.prototype.shouldComponentUpdate=function(e,t){var n=this.__$u,r=n&&n.s!==void 0;for(var o in t)return!0;if(this.__f||typeof this.u=="boolean"&&this.u===!0){if(!(r||2&this.__$f||4&this.__$f)||1&this.__$f)return!0}else if(!(r||4&this.__$f)||3&this.__$f)return!0;for(var i in e)if(i!=="__source"&&e[i]!==this.props[i])return!0;for(var s in this.props)if(!(s in e))return!0;return!1};function ds(e){return Me(function(){return de(e)},[])}function Lt(e){var t=I(e);t.current=e,H(function(){return zn(function(){return t.current()})},[])}function Ha(e,t){for(var n in t)e[n]=t[n];return e}function hr(e,t){for(var n in e)if(n!=="__source"&&!(n in t))return!0;for(var r in t)if(r!=="__source"&&e[r]!==t[r])return!0;return!1}function us(e,t){var n=t(),r=U({t:{__:n,u:t}}),o=r[0].t,i=r[1];return Dr(function(){o.__=n,o.u=t,$n(o)&&i({t:o})},[e,n,t]),H(function(){return $n(o)&&i({t:o}),e(function(){$n(o)&&i({t:o})})},[e]),n}function $n(e){var t,n,r=e.u,o=e.__;try{var i=r();return!((t=o)===(n=i)&&(t!==0||1/t==1/n)||t!=t&&n!=n)}catch{return!0}}function xo(e,t){this.props=e,this.context=t}function An(e,t){function n(o){var i=this.props.ref,s=i==o.ref;return!s&&i&&(i.call?i(null):i.current=null),t?!t(this.props,o)||!s:hr(this.props,o)}function r(o){return this.shouldComponentUpdate=n,at(e,o)}return r.displayName="Memo("+(e.displayName||e.name)+")",r.prototype.isReactComponent=!0,r.__f=!0,r.type=e,r}(xo.prototype=new Te).isPureReactComponent=!0,xo.prototype.shouldComponentUpdate=function(e,t){return hr(this.props,e)||hr(this.state,t)};var yo=P.__b;P.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),yo&&yo(e)};var ps=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.forward_ref")||3911;function Wr(e){function t(n){var r=Ha({},n);return delete r.ref,e(r,n.ref||null)}return t.$$typeof=ps,t.render=e,t.prototype.isReactComponent=t.__f=!0,t.displayName="ForwardRef("+(e.displayName||e.name)+")",t}var hs=P.__e;P.__e=function(e,t,n,r){if(e.then){for(var o,i=t;i=i.__;)if((o=i.__c)&&o.__c)return t.__e??(t.__e=n.__e,t.__k=n.__k),o.__c(e,t)}hs(e,t,n,r)};var ko=P.unmount;function Wa(e,t,n){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(r){typeof r.__c=="function"&&r.__c()}),e.__c.__H=null),(e=Ha({},e)).__c!=null&&(e.__c.__P===n&&(e.__c.__P=t),e.__c.__e=!0,e.__c=null),e.__k=e.__k&&e.__k.map(function(r){return Wa(r,t,n)})),e}function Ua(e,t,n){return e&&n&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(r){return Ua(r,t,n)}),e.__c&&e.__c.__P===t&&(e.__e&&n.appendChild(e.__e),e.__c.__e=!0,e.__c.__P=n)),e}function Dn(){this.__u=0,this.o=null,this.__b=null}function Ya(e){var t=e.__.__c;return t&&t.__a&&t.__a(e)}function Gt(){this.i=null,this.l=null}P.unmount=function(e){var t=e.__c;t&&t.__R&&t.__R(),t&&32&e.__u&&(e.type=null),ko&&ko(e)},(Dn.prototype=new Te).__c=function(e,t){var n=t.__c,r=this;r.o??=[],r.o.push(n);var o=Ya(r.__v),i=!1,s=function(){i||(i=!0,n.__R=null,o?o(l):l())};n.__R=s;var l=function(){if(!--r.__u){if(r.state.__a){var c=r.state.__a;r.__v.__k[0]=Ua(c,c.__c.__P,c.__c.__O)}var d;for(r.setState({__a:r.__b=null});d=r.o.pop();)d.forceUpdate()}};r.__u++||32&t.__u||r.setState({__a:r.__b=r.__v.__k[0]}),e.then(s,s)},Dn.prototype.componentWillUnmount=function(){this.o=[]},Dn.prototype.render=function(e,t){if(this.__b){if(this.__v.__k){var n=document.createElement("div"),r=this.__v.__k[0].__c;this.__v.__k[0]=Wa(this.__b,n,r.__O=r.__P)}this.__b=null}var o=t.__a&&at(X,null,e.fallback);return o&&(o.__u&=-33),[at(X,null,t.__a?null:e.children),o]};var _o=function(e,t,n){if(++n[1]===n[0]&&e.l.delete(t),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(n=e.i;n;){for(;n.length>3;)n.pop()();if(n[1]<n[0])break;e.i=n=n[2]}};function ms(e){return this.getChildContext=function(){return e.context},e.children}function fs(e){var t=this,n=e.h;if(t.componentWillUnmount=function(){Mt(null,t.v),t.v=null,t.h=null},t.h&&t.h!==n&&t.componentWillUnmount(),!t.v){for(var r=t.__v;r!==null&&!r.__m&&r.__!==null;)r=r.__;t.h=n,t.v={nodeType:1,parentNode:n,childNodes:[],__k:{__m:r.__m},contains:function(){return!0},insertBefore:function(o,i){this.childNodes.push(o),t.h.insertBefore(o,i)},removeChild:function(o){this.childNodes.splice(this.childNodes.indexOf(o)>>>1,1),t.h.removeChild(o)}}}Mt(at(ms,{context:t.context},e.__v),t.v)}function gs(e,t){var n=at(fs,{__v:e,h:t});return n.containerInfo=t,n}(Gt.prototype=new Te).__a=function(e){var t=this,n=Ya(t.__v),r=t.l.get(e);return r[0]++,function(o){var i=function(){t.props.revealOrder?(r.push(o),_o(t,e,r)):o()};n?n(i):i()}},Gt.prototype.render=function(e){this.i=null,this.l=new Map;var t=hn(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&t.reverse();for(var n=t.length;n--;)this.l.set(t[n],this.i=[1,0,this.i]);return e.children},Gt.prototype.componentDidUpdate=Gt.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(t,n){_o(e,n,t)})};var vs=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,ws=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,bs=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,xs=/[A-Z0-9]/g,ys=typeof document<"u",ks=function(e){return(typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};Te.prototype.isReactComponent={},["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(Te.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:t})}})});var So=P.event;function _s(){}function Ss(){return this.cancelBubble}function Cs(){return this.defaultPrevented}P.event=function(e){return So&&(e=So(e)),e.persist=_s,e.isPropagationStopped=Ss,e.isDefaultPrevented=Cs,e.nativeEvent=e};var Ba,Ts={enumerable:!1,configurable:!0,get:function(){return this.class}},Co=P.vnode;P.vnode=function(e){typeof e.type=="string"&&(function(t){var n=t.props,r=t.type,o={},i=r.indexOf("-")===-1;for(var s in n){var l=n[s];if(!(s==="value"&&"defaultValue"in n&&l==null||ys&&s==="children"&&r==="noscript"||s==="class"||s==="className")){var c=s.toLowerCase();s==="defaultValue"&&"value"in n&&n.value==null?s="value":s==="download"&&l===!0?l="":c==="translate"&&l==="no"?l=!1:c[0]==="o"&&c[1]==="n"?c==="ondoubleclick"?s="ondblclick":c!=="onchange"||r!=="input"&&r!=="textarea"||ks(n.type)?c==="onfocus"?s="onfocusin":c==="onblur"?s="onfocusout":bs.test(s)&&(s=c):c=s="oninput":i&&ws.test(s)?s=s.replace(xs,"-$&").toLowerCase():l===null&&(l=void 0),c==="oninput"&&o[s=c]&&(s="oninputCapture"),o[s]=l}}r=="select"&&o.multiple&&Array.isArray(o.value)&&(o.value=hn(n.children).forEach(function(d){d.props.selected=o.value.indexOf(d.props.value)!=-1})),r=="select"&&o.defaultValue!=null&&(o.value=hn(n.children).forEach(function(d){d.props.selected=o.multiple?o.defaultValue.indexOf(d.props.value)!=-1:o.defaultValue==d.props.value})),n.class&&!n.className?(o.class=n.class,Object.defineProperty(o,"className",Ts)):(n.className&&!n.class||n.class&&n.className)&&(o.class=o.className=n.className),t.props=o})(e),e.$$typeof=vs,Co&&Co(e)};var To=P.__r;P.__r=function(e){To&&To(e),Ba=e.__c};var No=P.diffed;P.diffed=function(e){No&&No(e);var t=e.props,n=e.__e;n!=null&&e.type==="textarea"&&"value"in t&&t.value!==n.value&&(n.value=t.value==null?"":t.value),Ba=null};var Ns=0;function a(e,t,n,r,o,i){t||(t={});var s,l,c=t;if("ref"in c)for(l in c={},t)l=="ref"?s=t[l]:c[l]=t[l];var d={type:e,props:c,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Ns,__i:-1,__u:0,__source:o,__self:i};if(typeof e=="function"&&(s=e.defaultProps))for(l in s)c[l]===void 0&&(c[l]=s[l]);return P.vnode&&P.vnode(d),d}var Mu=Ri(Fi(),1);Array.prototype.toSorted||Object.defineProperty(Array.prototype,"toSorted",{value:function(e){return[...this].sort(e)},writable:!0,configurable:!0});function Es(e,t){return t-e}function zs(e){let t=e[0].name;const n=e.length,r=Math.min(4,n);for(let o=1;o<r;o++)t+=`, ${e[o].name}`;return t}function As(e){let t=e[0].time;for(let n=1,r=e.length;n<r;n++)t+=e[n].time;return t}function Ms(e){for(let t=0,n=e.length;t<n;t++)if(e[t].forget)return!0;return!1}var Is=e=>{let t="";const n=new Map;for(const s of e){const{forget:l,time:c,aggregatedCount:d,name:p}=s;n.has(d)||n.set(d,[]);const u=n.get(d);u&&u.push({name:p,forget:l,time:c??0})}const r=Array.from(n.keys()).sort(Es),o=[];let i=0;for(const s of r){const l=n.get(s);if(!l)continue;let c=zs(l);const d=As(l),p=Ms(l);i+=d,l.length>4&&(c+="…"),s>1&&(c+=` × ${s}`),p&&(c=`✨${c}`),o.push(c)}return t=o.join(", "),t.length?(t.length>40&&(t=`${t.slice(0,40)}…`),i>=.01&&(t+=` (${Number(i.toFixed(2))}ms)`),t):null};function We(e,t){return e===t||e!==e&&t!==t}var Ur=e=>{const t=e.createOscillator(),n=e.createGain();t.connect(n),n.connect(e.destination);const r={type:"sine",freq:[392,600],duration:.3,gain:.12},o=r.freq,i=r.duration/o.length;o.forEach((s,l)=>{t.frequency.setValueAtTime(s,e.currentTime+l*i)}),t.type=r.type,n.gain.setValueAtTime(r.gain,e.currentTime),n.gain.setTargetAtTime(0,e.currentTime+r.duration*.7,.05),t.start(),t.stop(e.currentTime+r.duration)},Rs=e=>new Promise(t=>{const n=new Map,r=new IntersectionObserver(o=>{for(const i of o){const s=i.target,l=i.boundingClientRect;n.set(s,l)}r.disconnect(),t(n)});for(const o of e)r.observe(o)}),Fs={mount:1,update:2,unmount:4},oe=Wr(({size:e=15,name:t,fill:n="currentColor",stroke:r="currentColor",className:o,externalURL:i="",style:s},l)=>{const c=Array.isArray(e)?e[0]:e,d=Array.isArray(e)?e[1]||e[0]:e,p=`${i}#${t}`;return a("svg",{ref:l,width:`${c}px`,height:`${d}px`,fill:n,stroke:r,className:o,style:{...s,minWidth:`${c}px`,maxWidth:`${c}px`,minHeight:`${d}px`,maxHeight:`${d}px`},children:[a("title",{children:t}),a("use",{href:p})]})}),D=24,ce={width:550,height:350,initialHeight:400},ze=240,Le="react-scan-widget-settings-v2",sn="react-scan-widget-collapsed-v1",ct="react-scan-widget-last-view-v1",Ie=typeof window<"u";function Va(e){var t,n,r="";if(typeof e=="string"||typeof e=="number")r+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=Va(e[t]))&&(r&&(r+=" "),r+=n)}else for(n in e)e[n]&&(r&&(r+=" "),r+=n);return r}function $s(){for(var e,t,n=0,r="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=Va(e))&&(r&&(r+=" "),r+=t);return r}var Yr="-",Ds=e=>{const t=Os(e),{conflictingClassGroups:n,conflictingClassGroupModifiers:r}=e;return{getClassGroupId:s=>{const l=s.split(Yr);return l[0]===""&&l.length!==1&&l.shift(),Xa(l,t)||Ps(s)},getConflictingClassGroupIds:(s,l)=>{const c=n[s]||[];return l&&r[s]?[...c,...r[s]]:c}}},Xa=(e,t)=>{if(e.length===0)return t.classGroupId;const n=e[0],r=t.nextPart.get(n),o=r?Xa(e.slice(1),r):void 0;if(o)return o;if(t.validators.length===0)return;const i=e.join(Yr);return t.validators.find(({validator:s})=>s(i))?.classGroupId},Eo=/^\[(.+)\]$/,Ps=e=>{if(Eo.test(e)){const t=Eo.exec(e)[1],n=t?.substring(0,t.indexOf(":"));if(n)return"arbitrary.."+n}},Os=e=>{const{theme:t,prefix:n}=e,r={nextPart:new Map,validators:[]};return Ls(Object.entries(e.classGroups),n).forEach(([o,i])=>{mr(i,r,o,t)}),r},mr=(e,t,n,r)=>{e.forEach(o=>{if(typeof o=="string"){const i=o===""?t:zo(t,o);i.classGroupId=n;return}if(typeof o=="function"){if(js(o)){mr(o(r),t,n,r);return}t.validators.push({validator:o,classGroupId:n});return}Object.entries(o).forEach(([i,s])=>{mr(s,zo(t,i),n,r)})})},zo=(e,t)=>{let n=e;return t.split(Yr).forEach(r=>{n.nextPart.has(r)||n.nextPart.set(r,{nextPart:new Map,validators:[]}),n=n.nextPart.get(r)}),n},js=e=>e.isThemeGetter,Ls=(e,t)=>t?e.map(([n,r])=>[n,r.map(o=>typeof o=="string"?t+o:typeof o=="object"?Object.fromEntries(Object.entries(o).map(([i,s])=>[t+i,s])):o)]):e,Hs=e=>{if(e<1)return{get:()=>{},set:()=>{}};let t=0,n=new Map,r=new Map;const o=(i,s)=>{n.set(i,s),t++,t>e&&(t=0,r=n,n=new Map)};return{get(i){let s=n.get(i);if(s!==void 0)return s;if((s=r.get(i))!==void 0)return o(i,s),s},set(i,s){n.has(i)?n.set(i,s):o(i,s)}}},qa="!",Ws=e=>{const{separator:t,experimentalParseClassName:n}=e,r=t.length===1,o=t[0],i=t.length,s=l=>{const c=[];let d=0,p=0,u;for(let g=0;g<l.length;g++){let y=l[g];if(d===0){if(y===o&&(r||l.slice(g,g+i)===t)){c.push(l.slice(p,g)),p=g+i;continue}if(y==="/"){u=g;continue}}y==="["?d++:y==="]"&&d--}const h=c.length===0?l:l.substring(p),m=h.startsWith(qa);return{modifiers:c,hasImportantModifier:m,baseClassName:m?h.substring(1):h,maybePostfixModifierPosition:u&&u>p?u-p:void 0}};return n?l=>n({className:l,parseClassName:s}):s},Us=e=>{if(e.length<=1)return e;const t=[];let n=[];return e.forEach(r=>{r[0]==="["?(t.push(...n.sort(),r),n=[]):n.push(r)}),t.push(...n.sort()),t},Ys=e=>({cache:Hs(e.cacheSize),parseClassName:Ws(e),...Ds(e)}),Bs=/\s+/,Vs=(e,t)=>{const{parseClassName:n,getClassGroupId:r,getConflictingClassGroupIds:o}=t,i=[],s=e.trim().split(Bs);let l="";for(let c=s.length-1;c>=0;c-=1){const d=s[c],{modifiers:p,hasImportantModifier:u,baseClassName:h,maybePostfixModifierPosition:m}=n(d);let g=!!m,y=r(g?h.substring(0,m):h);if(!y){if(!g){l=d+(l.length>0?" "+l:l);continue}if(y=r(h),!y){l=d+(l.length>0?" "+l:l);continue}g=!1}const x=Us(p).join(":"),f=u?x+qa:x,b=f+y;if(i.includes(b))continue;i.push(b);const S=o(y,g);for(let T=0;T<S.length;++T){const C=S[T];i.push(f+C)}l=d+(l.length>0?" "+l:l)}return l};function Xs(){let e=0,t,n,r="";for(;e<arguments.length;)(t=arguments[e++])&&(n=Ga(t))&&(r&&(r+=" "),r+=n);return r}var Ga=e=>{if(typeof e=="string")return e;let t,n="";for(let r=0;r<e.length;r++)e[r]&&(t=Ga(e[r]))&&(n&&(n+=" "),n+=t);return n};function qs(e,...t){let n,r,o,i=s;function s(c){return n=Ys(t.reduce((d,p)=>p(d),e())),r=n.cache.get,o=n.cache.set,i=l,l(c)}function l(c){const d=r(c);if(d)return d;const p=Vs(c,n);return o(c,p),p}return function(){return i(Xs.apply(null,arguments))}}var ee=e=>{const t=n=>n[e]||[];return t.isThemeGetter=!0,t},Ja=/^\[(?:([a-z-]+):)?(.+)\]$/i,Gs=/^\d+\/\d+$/,Js=new Set(["px","full","screen"]),Ks=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,Zs=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,Qs=/^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,el=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,tl=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,Pe=e=>gt(e)||Js.has(e)||Gs.test(e),Ue=e=>St(e,"length",cl),gt=e=>!!e&&!Number.isNaN(Number(e)),Pn=e=>St(e,"number",gt),Ct=e=>!!e&&Number.isInteger(Number(e)),nl=e=>e.endsWith("%")&&gt(e.slice(0,-1)),L=e=>Ja.test(e),Ye=e=>Ks.test(e),rl=new Set(["length","size","percentage"]),ol=e=>St(e,rl,Ka),al=e=>St(e,"position",Ka),il=new Set(["image","url"]),sl=e=>St(e,il,ul),ll=e=>St(e,"",dl),Tt=()=>!0,St=(e,t,n)=>{const r=Ja.exec(e);return r?r[1]?typeof t=="string"?r[1]===t:t.has(r[1]):n(r[2]):!1},cl=e=>Zs.test(e)&&!Qs.test(e),Ka=()=>!1,dl=e=>el.test(e),ul=e=>tl.test(e),pl=()=>{const e=ee("colors"),t=ee("spacing"),n=ee("blur"),r=ee("brightness"),o=ee("borderColor"),i=ee("borderRadius"),s=ee("borderSpacing"),l=ee("borderWidth"),c=ee("contrast"),d=ee("grayscale"),p=ee("hueRotate"),u=ee("invert"),h=ee("gap"),m=ee("gradientColorStops"),g=ee("gradientColorStopPositions"),y=ee("inset"),x=ee("margin"),f=ee("opacity"),b=ee("padding"),S=ee("saturate"),T=ee("scale"),C=ee("sepia"),M=ee("skew"),Y=ee("space"),B=ee("translate"),j=()=>["auto","contain","none"],G=()=>["auto","hidden","clip","visible","scroll"],J=()=>["auto",L,t],$=()=>[L,t],le=()=>["",Pe,Ue],ue=()=>["auto",gt,L],me=()=>["bottom","center","left","left-bottom","left-top","right","right-bottom","right-top","top"],v=()=>["solid","dashed","dotted","double","none"],k=()=>["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"],_=()=>["start","end","center","between","around","evenly","stretch"],N=()=>["","0",L],A=()=>["auto","avoid","all","avoid-page","page","left","right","column"],R=()=>[gt,L];return{cacheSize:500,separator:":",theme:{colors:[Tt],spacing:[Pe,Ue],blur:["none","",Ye,L],brightness:R(),borderColor:[e],borderRadius:["none","","full",Ye,L],borderSpacing:$(),borderWidth:le(),contrast:R(),grayscale:N(),hueRotate:R(),invert:N(),gap:$(),gradientColorStops:[e],gradientColorStopPositions:[nl,Ue],inset:J(),margin:J(),opacity:R(),padding:$(),saturate:R(),scale:R(),sepia:N(),skew:R(),space:$(),translate:$()},classGroups:{aspect:[{aspect:["auto","square","video",L]}],container:["container"],columns:[{columns:[Ye]}],"break-after":[{"break-after":A()}],"break-before":[{"break-before":A()}],"break-inside":[{"break-inside":["auto","avoid","avoid-page","avoid-column"]}],"box-decoration":[{"box-decoration":["slice","clone"]}],box:[{box:["border","content"]}],display:["block","inline-block","inline","flex","inline-flex","table","inline-table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row-group","table-row","flow-root","grid","inline-grid","contents","list-item","hidden"],float:[{float:["right","left","none","start","end"]}],clear:[{clear:["left","right","both","none","start","end"]}],isolation:["isolate","isolation-auto"],"object-fit":[{object:["contain","cover","fill","none","scale-down"]}],"object-position":[{object:[...me(),L]}],overflow:[{overflow:G()}],"overflow-x":[{"overflow-x":G()}],"overflow-y":[{"overflow-y":G()}],overscroll:[{overscroll:j()}],"overscroll-x":[{"overscroll-x":j()}],"overscroll-y":[{"overscroll-y":j()}],position:["static","fixed","absolute","relative","sticky"],inset:[{inset:[y]}],"inset-x":[{"inset-x":[y]}],"inset-y":[{"inset-y":[y]}],start:[{start:[y]}],end:[{end:[y]}],top:[{top:[y]}],right:[{right:[y]}],bottom:[{bottom:[y]}],left:[{left:[y]}],visibility:["visible","invisible","collapse"],z:[{z:["auto",Ct,L]}],basis:[{basis:J()}],"flex-direction":[{flex:["row","row-reverse","col","col-reverse"]}],"flex-wrap":[{flex:["wrap","wrap-reverse","nowrap"]}],flex:[{flex:["1","auto","initial","none",L]}],grow:[{grow:N()}],shrink:[{shrink:N()}],order:[{order:["first","last","none",Ct,L]}],"grid-cols":[{"grid-cols":[Tt]}],"col-start-end":[{col:["auto",{span:["full",Ct,L]},L]}],"col-start":[{"col-start":ue()}],"col-end":[{"col-end":ue()}],"grid-rows":[{"grid-rows":[Tt]}],"row-start-end":[{row:["auto",{span:[Ct,L]},L]}],"row-start":[{"row-start":ue()}],"row-end":[{"row-end":ue()}],"grid-flow":[{"grid-flow":["row","col","dense","row-dense","col-dense"]}],"auto-cols":[{"auto-cols":["auto","min","max","fr",L]}],"auto-rows":[{"auto-rows":["auto","min","max","fr",L]}],gap:[{gap:[h]}],"gap-x":[{"gap-x":[h]}],"gap-y":[{"gap-y":[h]}],"justify-content":[{justify:["normal",..._()]}],"justify-items":[{"justify-items":["start","end","center","stretch"]}],"justify-self":[{"justify-self":["auto","start","end","center","stretch"]}],"align-content":[{content:["normal",..._(),"baseline"]}],"align-items":[{items:["start","end","center","baseline","stretch"]}],"align-self":[{self:["auto","start","end","center","stretch","baseline"]}],"place-content":[{"place-content":[..._(),"baseline"]}],"place-items":[{"place-items":["start","end","center","baseline","stretch"]}],"place-self":[{"place-self":["auto","start","end","center","stretch"]}],p:[{p:[b]}],px:[{px:[b]}],py:[{py:[b]}],ps:[{ps:[b]}],pe:[{pe:[b]}],pt:[{pt:[b]}],pr:[{pr:[b]}],pb:[{pb:[b]}],pl:[{pl:[b]}],m:[{m:[x]}],mx:[{mx:[x]}],my:[{my:[x]}],ms:[{ms:[x]}],me:[{me:[x]}],mt:[{mt:[x]}],mr:[{mr:[x]}],mb:[{mb:[x]}],ml:[{ml:[x]}],"space-x":[{"space-x":[Y]}],"space-x-reverse":["space-x-reverse"],"space-y":[{"space-y":[Y]}],"space-y-reverse":["space-y-reverse"],w:[{w:["auto","min","max","fit","svw","lvw","dvw",L,t]}],"min-w":[{"min-w":[L,t,"min","max","fit"]}],"max-w":[{"max-w":[L,t,"none","full","min","max","fit","prose",{screen:[Ye]},Ye]}],h:[{h:[L,t,"auto","min","max","fit","svh","lvh","dvh"]}],"min-h":[{"min-h":[L,t,"min","max","fit","svh","lvh","dvh"]}],"max-h":[{"max-h":[L,t,"min","max","fit","svh","lvh","dvh"]}],size:[{size:[L,t,"auto","min","max","fit"]}],"font-size":[{text:["base",Ye,Ue]}],"font-smoothing":["antialiased","subpixel-antialiased"],"font-style":["italic","not-italic"],"font-weight":[{font:["thin","extralight","light","normal","medium","semibold","bold","extrabold","black",Pn]}],"font-family":[{font:[Tt]}],"fvn-normal":["normal-nums"],"fvn-ordinal":["ordinal"],"fvn-slashed-zero":["slashed-zero"],"fvn-figure":["lining-nums","oldstyle-nums"],"fvn-spacing":["proportional-nums","tabular-nums"],"fvn-fraction":["diagonal-fractions","stacked-fractions"],tracking:[{tracking:["tighter","tight","normal","wide","wider","widest",L]}],"line-clamp":[{"line-clamp":["none",gt,Pn]}],leading:[{leading:["none","tight","snug","normal","relaxed","loose",Pe,L]}],"list-image":[{"list-image":["none",L]}],"list-style-type":[{list:["none","disc","decimal",L]}],"list-style-position":[{list:["inside","outside"]}],"placeholder-color":[{placeholder:[e]}],"placeholder-opacity":[{"placeholder-opacity":[f]}],"text-alignment":[{text:["left","center","right","justify","start","end"]}],"text-color":[{text:[e]}],"text-opacity":[{"text-opacity":[f]}],"text-decoration":["underline","overline","line-through","no-underline"],"text-decoration-style":[{decoration:[...v(),"wavy"]}],"text-decoration-thickness":[{decoration:["auto","from-font",Pe,Ue]}],"underline-offset":[{"underline-offset":["auto",Pe,L]}],"text-decoration-color":[{decoration:[e]}],"text-transform":["uppercase","lowercase","capitalize","normal-case"],"text-overflow":["truncate","text-ellipsis","text-clip"],"text-wrap":[{text:["wrap","nowrap","balance","pretty"]}],indent:[{indent:$()}],"vertical-align":[{align:["baseline","top","middle","bottom","text-top","text-bottom","sub","super",L]}],whitespace:[{whitespace:["normal","nowrap","pre","pre-line","pre-wrap","break-spaces"]}],break:[{break:["normal","words","all","keep"]}],hyphens:[{hyphens:["none","manual","auto"]}],content:[{content:["none",L]}],"bg-attachment":[{bg:["fixed","local","scroll"]}],"bg-clip":[{"bg-clip":["border","padding","content","text"]}],"bg-opacity":[{"bg-opacity":[f]}],"bg-origin":[{"bg-origin":["border","padding","content"]}],"bg-position":[{bg:[...me(),al]}],"bg-repeat":[{bg:["no-repeat",{repeat:["","x","y","round","space"]}]}],"bg-size":[{bg:["auto","cover","contain",ol]}],"bg-image":[{bg:["none",{"gradient-to":["t","tr","r","br","b","bl","l","tl"]},sl]}],"bg-color":[{bg:[e]}],"gradient-from-pos":[{from:[g]}],"gradient-via-pos":[{via:[g]}],"gradient-to-pos":[{to:[g]}],"gradient-from":[{from:[m]}],"gradient-via":[{via:[m]}],"gradient-to":[{to:[m]}],rounded:[{rounded:[i]}],"rounded-s":[{"rounded-s":[i]}],"rounded-e":[{"rounded-e":[i]}],"rounded-t":[{"rounded-t":[i]}],"rounded-r":[{"rounded-r":[i]}],"rounded-b":[{"rounded-b":[i]}],"rounded-l":[{"rounded-l":[i]}],"rounded-ss":[{"rounded-ss":[i]}],"rounded-se":[{"rounded-se":[i]}],"rounded-ee":[{"rounded-ee":[i]}],"rounded-es":[{"rounded-es":[i]}],"rounded-tl":[{"rounded-tl":[i]}],"rounded-tr":[{"rounded-tr":[i]}],"rounded-br":[{"rounded-br":[i]}],"rounded-bl":[{"rounded-bl":[i]}],"border-w":[{border:[l]}],"border-w-x":[{"border-x":[l]}],"border-w-y":[{"border-y":[l]}],"border-w-s":[{"border-s":[l]}],"border-w-e":[{"border-e":[l]}],"border-w-t":[{"border-t":[l]}],"border-w-r":[{"border-r":[l]}],"border-w-b":[{"border-b":[l]}],"border-w-l":[{"border-l":[l]}],"border-opacity":[{"border-opacity":[f]}],"border-style":[{border:[...v(),"hidden"]}],"divide-x":[{"divide-x":[l]}],"divide-x-reverse":["divide-x-reverse"],"divide-y":[{"divide-y":[l]}],"divide-y-reverse":["divide-y-reverse"],"divide-opacity":[{"divide-opacity":[f]}],"divide-style":[{divide:v()}],"border-color":[{border:[o]}],"border-color-x":[{"border-x":[o]}],"border-color-y":[{"border-y":[o]}],"border-color-s":[{"border-s":[o]}],"border-color-e":[{"border-e":[o]}],"border-color-t":[{"border-t":[o]}],"border-color-r":[{"border-r":[o]}],"border-color-b":[{"border-b":[o]}],"border-color-l":[{"border-l":[o]}],"divide-color":[{divide:[o]}],"outline-style":[{outline:["",...v()]}],"outline-offset":[{"outline-offset":[Pe,L]}],"outline-w":[{outline:[Pe,Ue]}],"outline-color":[{outline:[e]}],"ring-w":[{ring:le()}],"ring-w-inset":["ring-inset"],"ring-color":[{ring:[e]}],"ring-opacity":[{"ring-opacity":[f]}],"ring-offset-w":[{"ring-offset":[Pe,Ue]}],"ring-offset-color":[{"ring-offset":[e]}],shadow:[{shadow:["","inner","none",Ye,ll]}],"shadow-color":[{shadow:[Tt]}],opacity:[{opacity:[f]}],"mix-blend":[{"mix-blend":[...k(),"plus-lighter","plus-darker"]}],"bg-blend":[{"bg-blend":k()}],filter:[{filter:["","none"]}],blur:[{blur:[n]}],brightness:[{brightness:[r]}],contrast:[{contrast:[c]}],"drop-shadow":[{"drop-shadow":["","none",Ye,L]}],grayscale:[{grayscale:[d]}],"hue-rotate":[{"hue-rotate":[p]}],invert:[{invert:[u]}],saturate:[{saturate:[S]}],sepia:[{sepia:[C]}],"backdrop-filter":[{"backdrop-filter":["","none"]}],"backdrop-blur":[{"backdrop-blur":[n]}],"backdrop-brightness":[{"backdrop-brightness":[r]}],"backdrop-contrast":[{"backdrop-contrast":[c]}],"backdrop-grayscale":[{"backdrop-grayscale":[d]}],"backdrop-hue-rotate":[{"backdrop-hue-rotate":[p]}],"backdrop-invert":[{"backdrop-invert":[u]}],"backdrop-opacity":[{"backdrop-opacity":[f]}],"backdrop-saturate":[{"backdrop-saturate":[S]}],"backdrop-sepia":[{"backdrop-sepia":[C]}],"border-collapse":[{border:["collapse","separate"]}],"border-spacing":[{"border-spacing":[s]}],"border-spacing-x":[{"border-spacing-x":[s]}],"border-spacing-y":[{"border-spacing-y":[s]}],"table-layout":[{table:["auto","fixed"]}],caption:[{caption:["top","bottom"]}],transition:[{transition:["none","all","","colors","opacity","shadow","transform",L]}],duration:[{duration:R()}],ease:[{ease:["linear","in","out","in-out",L]}],delay:[{delay:R()}],animate:[{animate:["none","spin","ping","pulse","bounce",L]}],transform:[{transform:["","gpu","none"]}],scale:[{scale:[T]}],"scale-x":[{"scale-x":[T]}],"scale-y":[{"scale-y":[T]}],rotate:[{rotate:[Ct,L]}],"translate-x":[{"translate-x":[B]}],"translate-y":[{"translate-y":[B]}],"skew-x":[{"skew-x":[M]}],"skew-y":[{"skew-y":[M]}],"transform-origin":[{origin:["center","top","top-right","right","bottom-right","bottom","bottom-left","left","top-left",L]}],accent:[{accent:["auto",e]}],appearance:[{appearance:["none","auto"]}],cursor:[{cursor:["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out",L]}],"caret-color":[{caret:[e]}],"pointer-events":[{"pointer-events":["none","auto"]}],resize:[{resize:["none","y","x",""]}],"scroll-behavior":[{scroll:["auto","smooth"]}],"scroll-m":[{"scroll-m":$()}],"scroll-mx":[{"scroll-mx":$()}],"scroll-my":[{"scroll-my":$()}],"scroll-ms":[{"scroll-ms":$()}],"scroll-me":[{"scroll-me":$()}],"scroll-mt":[{"scroll-mt":$()}],"scroll-mr":[{"scroll-mr":$()}],"scroll-mb":[{"scroll-mb":$()}],"scroll-ml":[{"scroll-ml":$()}],"scroll-p":[{"scroll-p":$()}],"scroll-px":[{"scroll-px":$()}],"scroll-py":[{"scroll-py":$()}],"scroll-ps":[{"scroll-ps":$()}],"scroll-pe":[{"scroll-pe":$()}],"scroll-pt":[{"scroll-pt":$()}],"scroll-pr":[{"scroll-pr":$()}],"scroll-pb":[{"scroll-pb":$()}],"scroll-pl":[{"scroll-pl":$()}],"snap-align":[{snap:["start","end","center","align-none"]}],"snap-stop":[{snap:["normal","always"]}],"snap-type":[{snap:["none","x","y","both"]}],"snap-strictness":[{snap:["mandatory","proximity"]}],touch:[{touch:["auto","none","manipulation"]}],"touch-x":[{"touch-pan":["x","left","right"]}],"touch-y":[{"touch-pan":["y","up","down"]}],"touch-pz":["touch-pinch-zoom"],select:[{select:["none","text","all","auto"]}],"will-change":[{"will-change":["auto","scroll","contents","transform",L]}],fill:[{fill:[e,"none"]}],"stroke-w":[{stroke:[Pe,Ue,Pn]}],stroke:[{stroke:[e,"none"]}],sr:["sr-only","not-sr-only"],"forced-color-adjust":[{"forced-color-adjust":["auto","none"]}]},conflictingClassGroups:{overflow:["overflow-x","overflow-y"],overscroll:["overscroll-x","overscroll-y"],inset:["inset-x","inset-y","start","end","top","right","bottom","left"],"inset-x":["right","left"],"inset-y":["top","bottom"],flex:["basis","grow","shrink"],gap:["gap-x","gap-y"],p:["px","py","ps","pe","pt","pr","pb","pl"],px:["pr","pl"],py:["pt","pb"],m:["mx","my","ms","me","mt","mr","mb","ml"],mx:["mr","ml"],my:["mt","mb"],size:["w","h"],"font-size":["leading"],"fvn-normal":["fvn-ordinal","fvn-slashed-zero","fvn-figure","fvn-spacing","fvn-fraction"],"fvn-ordinal":["fvn-normal"],"fvn-slashed-zero":["fvn-normal"],"fvn-figure":["fvn-normal"],"fvn-spacing":["fvn-normal"],"fvn-fraction":["fvn-normal"],"line-clamp":["display","overflow"],rounded:["rounded-s","rounded-e","rounded-t","rounded-r","rounded-b","rounded-l","rounded-ss","rounded-se","rounded-ee","rounded-es","rounded-tl","rounded-tr","rounded-br","rounded-bl"],"rounded-s":["rounded-ss","rounded-es"],"rounded-e":["rounded-se","rounded-ee"],"rounded-t":["rounded-tl","rounded-tr"],"rounded-r":["rounded-tr","rounded-br"],"rounded-b":["rounded-br","rounded-bl"],"rounded-l":["rounded-tl","rounded-bl"],"border-spacing":["border-spacing-x","border-spacing-y"],"border-w":["border-w-s","border-w-e","border-w-t","border-w-r","border-w-b","border-w-l"],"border-w-x":["border-w-r","border-w-l"],"border-w-y":["border-w-t","border-w-b"],"border-color":["border-color-s","border-color-e","border-color-t","border-color-r","border-color-b","border-color-l"],"border-color-x":["border-color-r","border-color-l"],"border-color-y":["border-color-t","border-color-b"],"scroll-m":["scroll-mx","scroll-my","scroll-ms","scroll-me","scroll-mt","scroll-mr","scroll-mb","scroll-ml"],"scroll-mx":["scroll-mr","scroll-ml"],"scroll-my":["scroll-mt","scroll-mb"],"scroll-p":["scroll-px","scroll-py","scroll-ps","scroll-pe","scroll-pt","scroll-pr","scroll-pb","scroll-pl"],"scroll-px":["scroll-pr","scroll-pl"],"scroll-py":["scroll-pt","scroll-pb"],touch:["touch-x","touch-y","touch-pz"],"touch-x":["touch"],"touch-y":["touch"],"touch-pz":["touch"]},conflictingClassGroupModifiers:{"font-size":["leading"]}}},hl=qs(pl),w=(...e)=>hl($s(e));typeof navigator<"u"&&navigator.userAgent.includes("Firefox");var Za=(e,t)=>{let n=0;return r=>{const o=Date.now();if(o-n>=t)return n=o,e(r)}},He=e=>{if(!Ie)return null;try{const t=localStorage.getItem(e);return t?JSON.parse(t):null}catch{return null}},ke=(e,t)=>{if(Ie)try{window.localStorage.setItem(e,JSON.stringify(t))}catch{}},Ao=e=>{if(Ie)try{window.localStorage.removeItem(e)}catch{}},ml=24,fl=12,Ht=e=>{if(!e)return{name:"Unknown",wrappers:[],wrapperTypes:[]};const{tag:t,type:n,elementType:r}=e;let o=he(n);const i=[],s=[];if(Dt(e)||t===15||t===14||n?.$$typeof===Symbol.for("react.memo")||r?.$$typeof===Symbol.for("react.memo")){const l=Dt(e);s.push({type:"memo",title:l?"This component has been auto-memoized by the React Compiler.":"Memoized component that skips re-renders if props are the same",compiler:l})}if(t===ml&&s.push({type:"lazy",title:"Lazily loaded component that supports code splitting"}),t===13&&s.push({type:"suspense",title:"Component that can suspend while content is loading"}),t===fl&&s.push({type:"profiler",title:"Component that measures rendering performance"}),typeof o=="string"){const l=/^(\w+)\((.*)\)$/;let c=o;for(;l.test(c);){const d=c.match(l);if(d?.[1]&&d?.[2])i.unshift(d[1]),c=d[2];else break}o=c}return{name:o||"Unknown",wrappers:i,wrapperTypes:s}},Mn=de(!1),fr=de(null),Re={corner:"bottom-right",dimensions:{isFullWidth:!1,isFullHeight:!1,width:ce.width,height:ce.height,position:{x:D,y:D}},lastDimensions:{isFullWidth:!1,isFullHeight:!1,width:ce.width,height:ce.height,position:{x:D,y:D}},componentsTree:{width:ze}},gl=()=>{const e=He(Le);return e?{corner:e.corner??Re.corner,dimensions:e.dimensions??Re.dimensions,lastDimensions:e.lastDimensions??e.dimensions??Re.lastDimensions,componentsTree:e.componentsTree??Re.componentsTree}:(ke(Le,{corner:Re.corner,dimensions:Re.dimensions,lastDimensions:Re.lastDimensions,componentsTree:Re.componentsTree}),Re)},z=de(gl()),On=()=>{if(!Ie)return;const{dimensions:e}=z.value,{width:t,height:n,position:r}=e;z.value={...z.value,dimensions:{isFullWidth:t>=window.innerWidth-D*2,isFullHeight:n>=window.innerHeight-D*2,width:t,height:n,position:r}}},Q=de({view:"none"}),vl=He(sn),_e=de(vl??null);function wl(){return!1}function Br(e){function t(n){return this.shouldComponentUpdate=wl,at(e,n)}return t.displayName=`Memo(${e.displayName||e.name})`,t.prototype.isReactComponent=!0,t._forwarded=!0,t}var bl=e=>{const{count:t,getScrollElement:n,estimateSize:r,overscan:o=5}=e,[i,s]=U(0),[l,c]=U(0),d=I(),p=I(null),u=I(null),h=r(),m=ie(x=>{if(!p.current)return;const f=x?.[0]?.contentRect.height??p.current.getBoundingClientRect().height;c(f)},[]),g=ie(()=>{u.current!==null&&cancelAnimationFrame(u.current),u.current=requestAnimationFrame(()=>{m(),u.current=null})},[m]);H(()=>{const x=n();if(!x)return;p.current=x;const f=()=>{p.current&&s(p.current.scrollTop)};m(),d.current||(d.current=new ResizeObserver(()=>{g()})),d.current.observe(x),x.addEventListener("scroll",f,{passive:!0});const b=new MutationObserver(g);return b.observe(x,{attributes:!0,childList:!0,subtree:!0}),()=>{x.removeEventListener("scroll",f),d.current&&d.current.disconnect(),b.disconnect(),u.current!==null&&cancelAnimationFrame(u.current)}},[n,m,g]);const y=Me(()=>{const x=Math.floor(i/h),f=Math.ceil(l/h);return{start:Math.max(0,x-o),end:Math.min(t,x+f+o)}},[i,h,l,t,o]);return{virtualItems:Me(()=>{const x=[];for(let f=y.start;f<y.end;f++)x.push({key:f,index:f,start:f*h});return x},[y,h]),totalSize:t*h,scrollTop:i,containerHeight:l}};He("react-scann-pinned");var xl=e=>{const t=[];let n=e;for(;n;){const r=n.elementType,o=typeof r=="function"?r.displayName||r.name:typeof r=="string"?r:"Unknown",i=n.index!==void 0?`[${n.index}]`:"";t.unshift(`${o}${i}`),n=n.return??null}return t.join("::")},Ge=new WeakMap,yl=(e,t)=>{const n=t.bind(null,e);return document.addEventListener("scroll",n,{passive:!0,capture:!0}),()=>{document.removeEventListener("scroll",n,{capture:!0})}},kl={activeFlashes:new Map,create(e){const t=e.querySelector(".react-scan-flash-overlay"),n=t instanceof HTMLElement?t:(()=>{const o=document.createElement("div");o.className="react-scan-flash-overlay",e.appendChild(o);const i=yl(e,()=>{e.querySelector(".react-scan-flash-overlay")&&this.create(e)});return this.activeFlashes.set(e,{element:e,overlay:o,scrollCleanup:i}),o})(),r=Ge.get(n);r&&(clearTimeout(r),Ge.delete(n)),requestAnimationFrame(()=>{n.style.transition="none",n.style.opacity="0.9";const o=setTimeout(()=>{n.style.transition="opacity 150ms ease-out",n.style.opacity="0";const i=setTimeout(()=>{n.parentNode&&n.parentNode.removeChild(n);const s=this.activeFlashes.get(e);s?.scrollCleanup&&s.scrollCleanup(),this.activeFlashes.delete(e),Ge.delete(n)},150);Ge.set(n,i)},300);Ge.set(n,o)})},cleanup(e){const t=this.activeFlashes.get(e);if(t){const n=Ge.get(t.overlay);n&&(clearTimeout(n),Ge.delete(t.overlay)),t.overlay.parentNode&&t.overlay.parentNode.removeChild(t.overlay),t.scrollCleanup&&t.scrollCleanup(),this.activeFlashes.delete(e)}},cleanupAll(){for(const[,e]of this.activeFlashes)this.cleanup(e.element)}},Mo=1e3,Qa={updates:[],currentFiber:null,totalUpdates:0,windowOffset:0,currentIndex:0,isViewingHistory:!1,latestFiber:null,isVisible:!1,playbackSpeed:1},xe=de(Qa),Vr=de(0),tt=[],Je=null,_l=()=>{if(tt.length===0)return;const e=[...tt],{updates:t,totalUpdates:n,currentIndex:r,isViewingHistory:o}=xe.value,i=[...t];let s=n;for(const{update:p}of e)i.length>=Mo&&i.shift(),i.push(p),s++;const l=Math.max(0,s-Mo);let c;o?r===n-1?c=i.length-1:r===0?c=0:l===0?c=r:c=r-1:c=i.length-1;const d=e[e.length-1];xe.value={...xe.value,latestFiber:d.fiber,updates:i,totalUpdates:s,windowOffset:l,currentIndex:c,isViewingHistory:o},tt=tt.slice(e.length)},ei={showTimeline:()=>{xe.value={...xe.value,isVisible:!0}},hideTimeline:()=>{xe.value={...xe.value,isVisible:!1,currentIndex:xe.value.updates.length-1}},updateFrame:(e,t)=>{xe.value={...xe.value,currentIndex:e,isViewingHistory:t}},updatePlaybackSpeed:e=>{xe.value={...xe.value,playbackSpeed:e}},addUpdate:(e,t)=>{if(tt.push({update:e,fiber:t}),!Je){const n=()=>{_l(),Je=null,tt.length>0&&(Je=setTimeout(n,96))};Je=setTimeout(n,96)}},reset:()=>{Je&&(clearTimeout(Je),Je=null),tt=[],xe.value=Qa}},be=de({query:"",matches:[],currentMatchIndex:-1}),jn=de(!1),ti=(e,t=0,n=null)=>e.reduce((r,o,i)=>{const s=o.element?xl(o.fiber):`${n}-${i}`,l=o.fiber?.type?hi(o.fiber):void 0,c={...o,depth:t,nodeId:s,parentId:n,fiber:o.fiber,renderData:l};return r.push(c),o.children?.length&&r.push(...ti(o.children,t+1,s)),r},[]),Sl=e=>e.reduce((t,n)=>Math.max(t,n.depth),0),Cl=(e,t)=>{if(t<=0)return 24;const i=Math.max(0,e-ze);if(i<24)return 0;const s=Math.min(i*.3,t*24)/t;return Math.max(0,Math.min(24,s))},Tl=["memo","forwardRef","lazy","suspense"],ni=e=>{const t=e.match(/\[(.*?)\]/);if(!t)return null;const n=[],r=t[1].split(",");for(const o of r){const i=o.trim().toLowerCase();i&&n.push(i)}return n},Nl=e=>{if(e.length===0)return!1;for(const t of e){let n=!1;for(const r of Tl)if(r.toLowerCase().includes(t)){n=!0;break}if(!n)return!1}return!0},ri=(e,t)=>{if(e.length===0)return!0;if(!t.length)return!1;for(const n of e){let r=!1;for(const o of t)if(o.type.toLowerCase().includes(n)){r=!0;break}if(!r)return!1}return!0},El=(e,t)=>Me(()=>{const{query:n,matches:r}=t,o=r.some(d=>d.nodeId===e.nodeId),i=ni(n)||[],s=n?n.replace(/\[.*?\]/,"").trim():"";if(!n||!o)return{highlightedText:a("span",{className:"truncate",children:e.label}),typeHighlight:!1};let l=!0;if(i.length>0)if(!e.fiber)l=!1;else{const{wrapperTypes:d}=Ht(e.fiber);l=ri(i,d)}let c=a("span",{className:"truncate",children:e.label});if(s)try{if(s.startsWith("/")&&s.endsWith("/")){const d=s.slice(1,-1),p=new RegExp(`(${d})`,"i"),u=e.label.split(p);c=a("span",{className:"tree-node-search-highlight",children:u.map((h,m)=>p.test(h)?a("span",{className:w("regex",{start:p.test(h)&&m===0,middle:p.test(h)&&m%2===1,end:p.test(h)&&m===u.length-1,"!ml-0":m===1}),children:h},`${e.nodeId}-${h}`):h)})}else{const d=e.label.toLowerCase(),p=s.toLowerCase(),u=d.indexOf(p);u>=0&&(c=a("span",{className:"tree-node-search-highlight",children:[e.label.slice(0,u),a("span",{className:"single",children:e.label.slice(u,u+s.length)}),e.label.slice(u+s.length)]}))}}catch{}return{highlightedText:c,typeHighlight:l&&i.length>0}},[e.label,e.nodeId,e.fiber,t]),Io=e=>e>0?e<.1-Number.EPSILON?"< 0.1":e<1e3?Number(e.toFixed(1)).toString():`${(e/1e3).toFixed(1)}k`:"0",zl=({node:e,nodeIndex:t,hasChildren:n,isCollapsed:r,handleTreeNodeClick:o,handleTreeNodeToggle:i,searchValue:s})=>{const l=I(null),c=I(e.renderData?.renderCount??0),{highlightedText:d,typeHighlight:p}=El(e,s);H(()=>{const m=e.renderData?.renderCount,g=l.current;!g||!c.current||!m||c.current===m||(g.classList.remove("count-flash"),g.offsetWidth,g.classList.add("count-flash"),c.current=m)},[e.renderData?.renderCount]);const u=Me(()=>{if(!e.renderData)return null;const{selfTime:m,totalTime:g,renderCount:y}=e.renderData;return y?a("span",{className:w("flex items-center gap-x-0.5 ml-1.5","text-[10px] text-neutral-400"),children:a("span",{ref:l,title:`Self time: ${Io(m)}ms
Total time: ${Io(g)}ms`,className:"count-badge",children:["×",y]})}):null},[e.renderData]),h=Me(()=>{if(!e.fiber)return null;const{wrapperTypes:m}=Ht(e.fiber),g=m[0];return a("span",{className:w("flex items-center gap-x-1","text-[10px] text-neutral-400 tracking-wide","overflow-hidden"),children:[g&&a(X,{children:[a("span",{title:g?.title,className:w("rounded py-[1px] px-1","bg-neutral-700 text-neutral-300","truncate",g.type==="memo"&&"bg-[#8e61e3] text-white",p&&"bg-yellow-300 text-black"),children:g.type},g.type),g.compiler&&a("span",{className:"text-yellow-300 ml-1",children:"✨"})]}),m.length>1&&`×${m.length}`,u]})},[e.fiber,p,u]);return a("button",{type:"button",title:e.title,"data-index":t,className:w("flex items-center gap-x-1","pl-1 pr-2","w-full h-7","text-left","rounded","cursor-pointer select-none"),onClick:o,children:[a("button",{type:"button","data-index":t,onClick:i,className:w("w-6 h-6 flex items-center justify-center","text-left"),children:n&&a(oe,{name:"icon-chevron-right",size:12,className:w("transition-transform",!r&&"rotate-90")})}),d,h]})},Al=()=>{const e=I(null),t=I(null),n=I(null),r=I(null),o=I(null),i=I(0),s=I(!1),l=I(!1),c=I(null),[d,p]=U([]),[u,h]=U(new Set),[m,g]=U(void 0),[y,x]=U(be.value),f=Me(()=>{const v=[],k=d,_=new Map(k.map(N=>[N.nodeId,N]));for(const N of k){let A=!0,R=N;for(;R.parentId;){const F=_.get(R.parentId);if(!F)break;if(u.has(F.nodeId)){A=!1;break}R=F}A&&v.push(N)}return v},[u,d]),b=28,{virtualItems:S,totalSize:T}=bl({count:f.length,getScrollElement:()=>e.current,estimateSize:()=>b,overscan:5}),C=ie(v=>{s.current=!0,r.current?.blur(),jn.value=!0;const{parentCompositeFiber:k}=nt(v);if(!k)return;E.inspectState.value={kind:"focused",focusedDomElement:v,fiber:k};const _=f.findIndex(N=>N.element===v);if(_!==-1){g(_);const N=_*b,A=e.current;if(A){const R=A.clientHeight,F=A.scrollTop;(N<F||N+b>F+R)&&A.scrollTo({top:Math.max(0,N-R/2),behavior:"instant"})}}},[f]),M=ie(v=>{const k=v.currentTarget,_=Number(k.dataset.index);if(Number.isNaN(_))return;const N=f[_].element;N&&C(N)},[f,C]),Y=ie(v=>{h(k=>{const _=new Set(k);return _.has(v)?_.delete(v):_.add(v),_})},[]),B=ie(v=>{v.stopPropagation();const k=v.target,_=Number(k.dataset.index);if(Number.isNaN(_))return;const N=f[_].nodeId;Y(N)},[f,Y]),j=ie(v=>{n.current?.classList.remove("!border-red-500");const k=[];if(!v){be.value={query:v,matches:k,currentMatchIndex:-1};return}if(v.includes("[")&&!v.includes("]")&&v.length>v.indexOf("[")+1){n.current?.classList.add("!border-red-500");return}const _=ni(v)||[];if(v.includes("[")&&!Nl(_)){n.current?.classList.add("!border-red-500");return}const N=v.replace(/\[.*?\]/,"").trim(),A=/^\/.*\/$/.test(N);let R=F=>!1;if(N.startsWith("/")&&!A&&N.length>1){n.current?.classList.add("!border-red-500");return}if(A)try{const F=N.slice(1,-1),O=new RegExp(F,"i");R=W=>O.test(W)}catch{n.current?.classList.add("!border-red-500");return}else if(N){const F=N.toLowerCase();R=O=>O.toLowerCase().includes(F)}for(const F of d){let O=!0;if(N&&(O=R(F.label)),O&&_.length>0)if(!F.fiber)O=!1;else{const{wrapperTypes:W}=Ht(F.fiber);O=ri(_,W)}O&&k.push(F)}if(be.value={query:v,matches:k,currentMatchIndex:k.length>0?0:-1},k.length>0){const F=k[0],O=f.findIndex(W=>W.nodeId===F.nodeId);if(O!==-1){const W=O*b,q=e.current;if(q){const ye=q.clientHeight;q.scrollTo({top:Math.max(0,W-ye/2),behavior:"instant"})}}}},[d,f]),G=ie(v=>{const k=v.currentTarget;k&&j(k.value)},[j]),J=ie(v=>{const{matches:k,currentMatchIndex:_}=be.value;if(k.length===0)return;const N=v==="next"?(_+1)%k.length:(_-1+k.length)%k.length;be.value={...be.value,currentMatchIndex:N};const A=k[N],R=f.findIndex(F=>F.nodeId===A.nodeId);if(R!==-1){g(R);const F=R*b,O=e.current;if(O){const W=O.clientHeight;O.scrollTo({top:Math.max(0,F-W/2),behavior:"instant"})}}},[f]),$=ie(v=>{if(t.current&&(t.current.style.width=`${v}px`),e.current){e.current.style.width=`${v}px`;const k=Cl(v,i.current);e.current.style.setProperty("--indentation-size",`${k}px`)}},[]),le=ie(v=>{if(!c.current)return;const k=z.value.dimensions.width,_=Math.floor(k-ze/2);c.current.classList.remove("cursor-ew-resize","cursor-w-resize","cursor-e-resize"),v<=ze?c.current.classList.add("cursor-w-resize"):v>=_?c.current.classList.add("cursor-e-resize"):c.current.classList.add("cursor-ew-resize")},[]),ue=ie(v=>{if(v.preventDefault(),v.stopPropagation(),!e.current)return;e.current.style.setProperty("pointer-events","none"),l.current=!0;const k=v.clientX,_=e.current.offsetWidth,N=z.value.dimensions.width,A=Math.floor(N-ze/2);le(_);const R=O=>{const W=k-O.clientX,q=_+W;le(q),$(Math.min(A,Math.max(ze,q)))},F=()=>{e.current&&(e.current.style.removeProperty("pointer-events"),document.removeEventListener("pointermove",R),document.removeEventListener("pointerup",F),z.value={...z.value,componentsTree:{...z.value.componentsTree,width:e.current.offsetWidth}},ke(Le,z.value),l.current=!1)};document.addEventListener("pointermove",R),document.addEventListener("pointerup",F)},[$,le]);H(()=>{if(!e.current)return;const v=e.current.offsetWidth;return le(v),z.subscribe(()=>{e.current&&le(e.current.offsetWidth)})},[le]);const me=ie(()=>{s.current=!1},[]);return H(()=>{let v=!0;const k=F=>{const O=new Map,W=[];for(const{element:q,name:ye,fiber:fe}of F){if(!q)continue;let re=ye;const{name:ve,wrappers:De}=Ht(fe);ve&&(De.length>0?re=`${De.join("(")}(${ve})${")".repeat(De.length)}`:re=ve),O.set(q,{label:ve||ye,title:re,children:[],element:q,fiber:fe})}for(const{element:q,depth:ye}of F){if(!q)continue;const fe=O.get(q);if(fe)if(ye===0)W.push(fe);else{let re=q.parentElement;for(;re;){const ve=O.get(re);if(ve){ve.children=ve.children||[],ve.children.push(fe);break}re=re.parentElement}}}return W},_=()=>{const F=o.current;if(!F)return;const O=Jl(),W=k(O);if(W.length>0){const q=ti(W),ye=Sl(q);if(i.current=ye,$(z.value.componentsTree.width),p(q),v){v=!1;const fe=q.findIndex(re=>re.element===F);if(fe!==-1){const re=fe*b,ve=e.current;ve&&setTimeout(()=>{ve.scrollTo({top:re,behavior:"instant"})},96)}}}},N=E.inspectState.subscribe(F=>{if(F.kind==="focused"){if(jn.value)return;j(""),o.current=F.focusedDomElement,_()}});let A=0;const R=Vr.subscribe(()=>{if(E.inspectState.value.kind==="focused"){if(cancelAnimationFrame(A),l.current)return;A=requestAnimationFrame(()=>{jn.value=!1,_()})}});return()=>{N(),R(),be.value={query:"",matches:[],currentMatchIndex:-1}}},[]),H(()=>{const v=k=>{if(s.current&&m)switch(k.key){case"ArrowUp":if(k.preventDefault(),k.stopPropagation(),m>0){const _=f[m-1];_?.element&&C(_.element)}return;case"ArrowDown":if(k.preventDefault(),k.stopPropagation(),m<f.length-1){const _=f[m+1];_?.element&&C(_.element)}return;case"ArrowLeft":{k.preventDefault(),k.stopPropagation();const _=f[m];_?.nodeId&&Y(_.nodeId);return}case"ArrowRight":{k.preventDefault(),k.stopPropagation();const _=f[m];_?.nodeId&&Y(_.nodeId);return}}};return document.addEventListener("keydown",v),()=>{document.removeEventListener("keydown",v)}},[m,f,C,Y]),H(()=>be.subscribe(x),[]),H(()=>z.subscribe(v=>{t.current?.style.setProperty("transition","width 0.1s"),$(v.componentsTree.width),setTimeout(()=>{t.current?.style.removeProperty("transition")},500)}),[]),a("div",{className:"react-scan-components-tree flex",children:[a("div",{ref:c,onPointerDown:ue,className:"relative resize-v-line",children:a("span",{children:a(oe,{name:"icon-ellipsis",size:18})})}),a("div",{ref:t,className:"flex flex-col h-full",children:[a("div",{className:"p-2 border-b border-[#1e1e1e]",children:a("div",{ref:n,title:`Search components by:

• Name (e.g., "Button") — Case insensitive, matches any part

• Regular Expression (e.g., "/^Button/") — Use forward slashes

• Wrapper Type (e.g., "[memo,forwardRef]"):
   - Available types: memo, forwardRef, lazy, suspense
   - Matches any part of type name (e.g., "mo" matches "memo")
   - Use commas for multiple types

• Combined Search:
   - Mix name/regex with type: "button [for]"
   - Will match components satisfying both conditions

• Navigation:
   - Enter → Next match
   - Shift + Enter → Previous match
   - Cmd/Ctrl + Enter → Select and focus match
`,className:w("relative","flex items-center gap-x-1 px-2","rounded","border border-transparent","focus-within:border-[#454545]","bg-[#1e1e1e] text-neutral-300","transition-colors","whitespace-nowrap","overflow-hidden"),children:[a(oe,{name:"icon-search",size:12,className:" text-neutral-500"}),a("div",{className:"relative flex-1 h-7 overflow-hidden",children:a("input",{ref:r,type:"text",value:be.value.query,onClick:v=>{v.stopPropagation(),v.currentTarget.focus()},onPointerDown:v=>{v.stopPropagation()},onKeyDown:v=>{v.key==="Escape"&&v.currentTarget.blur(),be.value.matches.length&&(v.key==="Enter"&&v.shiftKey?J("prev"):v.key==="Enter"&&(v.metaKey||v.ctrlKey?(v.preventDefault(),v.stopPropagation(),C(be.value.matches[be.value.currentMatchIndex].element),v.currentTarget.focus()):J("next")))},onChange:G,className:"absolute inset-y-0 inset-x-1",placeholder:"Component name, /regex/, or [type]"})}),be.value.query?a(X,{children:[a("span",{className:"flex items-center gap-x-0.5 text-xs text-neutral-500",children:[be.value.currentMatchIndex+1,"|",be.value.matches.length]}),!!be.value.matches.length&&a(X,{children:[a("button",{type:"button",onClick:v=>{v.stopPropagation(),J("prev")},className:"button rounded w-4 h-4 flex items-center justify-center text-neutral-400 hover:text-neutral-300",children:a(oe,{name:"icon-chevron-right",className:"-rotate-90",size:12})}),a("button",{type:"button",onClick:v=>{v.stopPropagation(),J("next")},className:"button rounded w-4 h-4 flex items-center justify-center text-neutral-400 hover:text-neutral-300",children:a(oe,{name:"icon-chevron-right",className:"rotate-90",size:12})})]}),a("button",{type:"button",onClick:v=>{v.stopPropagation(),j("")},className:"button rounded w-4 h-4 flex items-center justify-center text-neutral-400 hover:text-neutral-300",children:a(oe,{name:"icon-close",size:12})})]}):!!d.length&&a("span",{className:"text-xs text-neutral-500",children:d.length})]})}),a("div",{className:"flex-1 overflow-hidden",children:a("div",{ref:e,onPointerLeave:me,className:"tree h-full overflow-auto will-change-transform",children:a("div",{className:"relative w-full",style:{height:T},children:S.map(v=>{const k=f[v.index];if(!k)return null;const _=E.inspectState.value.kind==="focused"&&k.element===E.inspectState.value.focusedDomElement,N=v.index===m;return a("div",{className:w("absolute left-0 w-full overflow-hidden","text-neutral-400 hover:text-neutral-300","bg-transparent hover:bg-[#5f3f9a]/20",(_||N)&&"text-neutral-300 bg-[#5f3f9a]/40 hover:bg-[#5f3f9a]/40"),style:{top:v.start,height:b},children:a("div",{className:"w-full h-full",style:{paddingLeft:`calc(${k.depth} * var(--indentation-size))`},children:a(zl,{node:k,nodeIndex:v.index,hasChildren:!!k.children?.length,isCollapsed:u.has(k.nodeId),handleTreeNodeClick:M,handleTreeNodeToggle:B,searchValue:y})})},k.nodeId)})})})})]})]})},gn=An(({text:e,children:t,onCopy:n,className:r,iconSize:o=14})=>{const[i,s]=U(!1);H(()=>{if(i){const d=setTimeout(()=>s(!1),600);return()=>{clearTimeout(d)}}},[i]);const l=ie(d=>{d.preventDefault(),d.stopPropagation(),navigator.clipboard.writeText(e).then(()=>{s(!0),n?.(!0,e)},()=>{n?.(!1,e)})},[e,n]),c=a("button",{onClick:l,type:"button",className:w("z-10","flex items-center justify-center","hover:text-dev-pink-400","transition-colors duration-200 ease-in-out","cursor-pointer",`size-[${o}px]`,r),children:a(oe,{name:`icon-${i?"check":"copy"}`,size:[o],className:w(i&&"text-green-500")})});return t?t({ClipboardIcon:c,onClick:l}):c}),Ml=({length:e,expanded:t,onToggle:n,isNegative:r})=>a("div",{className:"flex items-center gap-1",children:[a("button",{type:"button",onClick:n,className:"flex items-center p-0 opacity-50",children:a(oe,{name:"icon-chevron-right",size:12,className:w("transition-[color,transform]",r?"text-[#f87171]":"text-[#4ade80]",t&&"rotate-90")})}),a("span",{children:["Array(",e,")"]})]}),gr=({value:e,path:t,isNegative:n})=>{const[r,o]=U(!1);if(!(e!==null&&typeof e=="object"&&!(e instanceof Date)))return a("div",{className:"flex items-center gap-1",children:[a("span",{className:"text-gray-500",children:[t,":"]}),a("span",{className:"truncate",children:xn(e)})]});const i=Object.entries(e);return a("div",{className:"flex flex-col",children:[a("div",{className:"flex items-center gap-1",children:[a("button",{type:"button",onClick:()=>o(!r),className:"flex items-center p-0 opacity-50",children:a(oe,{name:"icon-chevron-right",size:12,className:w("transition-[color,transform]",n?"text-[#f87171]":"text-[#4ade80]",r&&"rotate-90")})}),a("span",{className:"text-gray-500",children:[t,":"]}),!r&&a("span",{className:"truncate",children:e instanceof Date?xn(e):`{${Object.keys(e).join(", ")}}`})]}),r&&a("div",{className:"pl-5 border-l border-[#333] mt-0.5 ml-1 flex flex-col gap-0.5",children:i.map(([s,l])=>a(gr,{value:l,path:s,isNegative:n},s))})]})},vn=({value:e,expanded:t,onToggle:n,isNegative:r})=>{const{value:o,error:i}=Ql(e);return i?a("span",{className:"text-gray-500 font-italic",children:i}):o!==null&&typeof o=="object"&&!(o instanceof Promise)?Array.isArray(o)?a("div",{className:"flex flex-col gap-1 relative",children:[a(Ml,{length:o.length,expanded:t,onToggle:n,isNegative:r}),t&&a("div",{className:"pl-2 border-l border-[#333] mt-0.5 ml-1 flex flex-col gap-0.5",children:o.map((s,l)=>a(gr,{value:s,path:l.toString(),isNegative:r},l.toString()))}),a(gn,{text:Po(o),className:"absolute top-0.5 right-0.5 opacity-0 transition-opacity group-hover:opacity-100 self-end",children:({ClipboardIcon:s})=>a(X,{children:s})})]}):a("div",{className:"flex items-start gap-1 relative",children:[a("button",{type:"button",onClick:n,className:w("flex items-center","p-0 mt-0.5 mr-1","opacity-50"),children:a(oe,{name:"icon-chevron-right",size:12,className:w("transition-[color,transform]",r?"text-[#f87171]":"text-[#4ade80]",t&&"rotate-90")})}),a("div",{className:"flex-1",children:t?a("div",{className:"pl-2 border-l border-[#333] mt-0.5 ml-1 flex flex-col gap-0.5",children:Object.entries(o).map(([s,l])=>a(gr,{value:l,path:s,isNegative:r},s))}):a("span",{children:xn(o)})}),a(gn,{text:Po(o),className:"absolute top-0.5 right-0.5 opacity-0 transition-opacity group-hover:opacity-100 self-end",children:({ClipboardIcon:s})=>a(X,{children:s})})]}):a("span",{children:xn(o)})},Il=50;de({fiber:null,fiberProps:{current:[],changes:new Set},fiberState:{current:[],changes:new Set},fiberContext:{current:[],changes:new Set}});var vr=e=>{switch(e.kind){case"initialized":return e.changes.currentValue;case"partially-initialized":return e.value}},Ro=(e,t)=>{for(const n of e){const r=t.get(n.name);if(r){t.set(r.name,{count:r.count+1,currentValue:n.value,id:r.name,lastUpdated:Date.now(),name:r.name,previousValue:n.prevValue});continue}t.set(n.name,{count:1,currentValue:n.value,id:n.name,lastUpdated:Date.now(),name:n.name,previousValue:n.prevValue})}},Rl=(e,t)=>{for(const n of e){const r=t.contextChanges.get(n.contextType);if(r){if(We(vr(r),n.value))continue;if(r.kind==="partially-initialized"){t.contextChanges.set(n.contextType,{kind:"initialized",changes:{count:1,currentValue:n.value,id:n.contextType.toString(),lastUpdated:Date.now(),name:n.name,previousValue:r.value}});continue}t.contextChanges.set(n.contextType,{kind:"initialized",changes:{count:r.changes.count+1,currentValue:n.value,id:n.contextType.toString(),lastUpdated:Date.now(),name:n.name,previousValue:r.changes.currentValue}});continue}t.contextChanges.set(n.contextType,{kind:"partially-initialized",id:n.contextType.toString(),lastUpdated:Date.now(),name:n.name,value:n.value})}},Fl=e=>{const t={contextChanges:new Map,propsChanges:new Map,stateChanges:new Map};return e.forEach(n=>{Rl(n.contextChanges,t),Ro(n.stateChanges,t.stateChanges),Ro(n.propsChanges,t.propsChanges)}),t},Fo=(e,t)=>{const n=new Map;return e.forEach((r,o)=>{n.set(o,r)}),t.forEach((r,o)=>{const i=n.get(o);if(!i){n.set(o,r);return}n.set(o,{count:i.count+r.count,currentValue:r.currentValue,id:r.id,lastUpdated:r.lastUpdated,name:r.name,previousValue:r.previousValue})}),n},$l=(e,t)=>{const n=new Map;return e.contextChanges.forEach((r,o)=>{n.set(o,r)}),t.contextChanges.forEach((r,o)=>{const i=n.get(o);if(!i){n.set(o,r);return}if(vr(r)!==vr(i))switch(i.kind){case"initialized":switch(r.kind){case"initialized":{n.set(o,{kind:"initialized",changes:{...r.changes,count:r.changes.count+i.changes.count+1,currentValue:r.changes.currentValue,previousValue:r.changes.previousValue}});return}case"partially-initialized":n.set(o,{kind:"initialized",changes:{count:i.changes.count+1,currentValue:r.value,id:r.id,lastUpdated:r.lastUpdated,name:r.name,previousValue:i.changes.currentValue}});return}case"partially-initialized":switch(r.kind){case"initialized":n.set(o,{kind:"initialized",changes:{count:r.changes.count+1,currentValue:r.changes.currentValue,id:r.changes.id,lastUpdated:r.changes.lastUpdated,name:r.changes.name,previousValue:i.value}});return;case"partially-initialized":n.set(o,{kind:"initialized",changes:{count:1,currentValue:r.value,id:r.id,lastUpdated:r.lastUpdated,name:r.name,previousValue:i.value}});return}}}),n},Dl=(e,t)=>({contextChanges:$l(e,t),propsChanges:Fo(e.propsChanges,t.propsChanges),stateChanges:Fo(e.stateChanges,t.stateChanges)}),wr=e=>Array.from(e.propsChanges.values()).reduce((t,n)=>t+n.count,0)+Array.from(e.stateChanges.values()).reduce((t,n)=>t+n.count,0)+Array.from(e.contextChanges.values()).filter(t=>t.kind==="initialized").reduce((t,n)=>t+n.changes.count,0),Pl=e=>{const t=I({queue:[]}),[n,r]=U({propsChanges:new Map,stateChanges:new Map,contextChanges:new Map}),o=E.inspectState.value.kind==="focused"?E.inspectState.value.fiber:null,i=o?Xe(o):null;return H(()=>{const s=setInterval(()=>{t.current.queue.length!==0&&(r(l=>{const c=Dl(l,Fl(t.current.queue)),d=wr(l),p=wr(c)-d;return e?.onChangeUpdate?.(p),c}),t.current.queue=[])},Il);return()=>{clearInterval(s)}},[o]),H(()=>{if(!i)return;const s=c=>{t.current?.queue.push(c)};let l=E.changesListeners.get(i);return l||(l=[],E.changesListeners.set(i,l)),l.push(s),()=>{r({propsChanges:new Map,stateChanges:new Map,contextChanges:new Map}),t.current.queue=[],E.changesListeners.set(i,E.changesListeners.get(i)?.filter(c=>c!==s)??[])}},[i]),H(()=>()=>{r({propsChanges:new Map,stateChanges:new Map,contextChanges:new Map}),t.current.queue=[]},[i]),n},wn=e=>{if(e==null)return{value:e};if(typeof e=="function")return{value:e};if(typeof e!="object")return{value:e};if(wt(e))return{value:"Promise"};try{const t=Object.getPrototypeOf(e);return t===Promise.prototype||t?.constructor?.name==="Promise"?{value:"Promise"}:{value:e}}catch{return{value:null,error:"Error accessing value"}}},Ol=An(()=>{const[e,t]=U(!0),n=Pl(),[r,o]=U(!1),i=wr(n)>0;H(()=>{if(!r&&i){const c=setTimeout(()=>{o(!0),requestAnimationFrame(()=>{t(!0)})},0);return()=>clearTimeout(c)}},[r,i]);const s=new Map(Array.from(n.contextChanges.entries()).filter(([,c])=>c.kind==="initialized").map(([c,d])=>[c,d.kind==="partially-initialized"?null:d.changes])),l=E.inspectState.value.kind==="focused"?E.inspectState.value.fiber:null;if(l)return a(X,{children:[a(Ll,{}),a("div",{className:"overflow-hidden h-full flex flex-col gap-y-2",children:[a("div",{className:"flex flex-col gap-2 px-3 pt-2",children:[a("span",{className:"text-sm font-medium text-[#888]",children:["Why did"," ",a("span",{className:"text-[#A855F7]",children:he(l)})," ","render?"]}),!i&&a("div",{className:"text-sm text-[#737373] bg-[#1E1E1E] rounded-md p-4 flex flex-col gap-4",children:[a("div",{children:"No changes detected since selecting"}),a("div",{children:"The props, state, and context changes within your component will be reported here"})]})]}),a("div",{className:w("flex flex-col gap-y-2 pl-3 relative overflow-y-auto h-full"),children:[a(Ln,{changes:n.propsChanges,title:"Changed Props",isExpanded:e}),a(Ln,{renderName:c=>jl(c,he(qe(l))??"Unknown Component"),changes:n.stateChanges,title:"Changed State",isExpanded:e}),a(Ln,{changes:s,title:"Changed Context",isExpanded:e})]})]})]})}),jl=(e,t)=>{if(Number.isNaN(Number(e)))return e;const n=Number.parseInt(e);return a("span",{className:"truncate",children:[a("span",{className:"text-white",children:[n,(o=>{const i=o%10,s=o%100;if(s>=11&&s<=13)return"th";switch(i){case 1:return"st";case 2:return"nd";case 3:return"rd";default:return"th"}})(n)," hook"," "]}),a("span",{style:{color:"#666"},children:["called in ",a("i",{className:"text-[#A855F7] truncate",children:t})]})]})},Ll=An(()=>{const e=I(null),t=I(null),n=I(null),r=I({isPropsChanged:!1,isStateChanged:!1,isContextChanged:!1});return H(()=>{const o=Za(()=>{const i=[];e.current?.dataset.flash==="true"&&i.push(e.current),t.current?.dataset.flash==="true"&&i.push(t.current),n.current?.dataset.flash==="true"&&i.push(n.current);for(const s of i)s.classList.remove("count-flash-white"),s.offsetWidth,s.classList.add("count-flash-white")},400);return xe.subscribe(i=>{if(!e.current||!t.current||!n.current)return;const{currentIndex:s,updates:l}=i,c=l[s];!c||s===0||(o(),r.current={isPropsChanged:(c.props?.changes?.size??0)>0,isStateChanged:(c.state?.changes?.size??0)>0,isContextChanged:(c.context?.changes?.size??0)>0},e.current.dataset.flash!=="true"&&(e.current.dataset.flash=r.current.isPropsChanged.toString()),t.current.dataset.flash!=="true"&&(t.current.dataset.flash=r.current.isStateChanged.toString()),n.current.dataset.flash!=="true"&&(n.current.dataset.flash=r.current.isContextChanged.toString()))})},[]),a("button",{type:"button",className:w("react-section-header","overflow-hidden","max-h-0","transition-[max-height]"),children:a("div",{className:w("flex-1 react-scan-expandable"),children:a("div",{className:"overflow-hidden",children:a("div",{className:"flex items-center whitespace-nowrap",children:[a("div",{className:"flex items-center gap-x-2",children:"What changed?"}),a("div",{className:w("ml-auto","change-scope","transition-opacity duration-300 delay-150"),children:[a("div",{ref:e,children:"props"}),a("div",{ref:t,children:"state"}),a("div",{ref:n,children:"context"})]})]})})})})}),Hl=e=>e,Ln=An(({title:e,changes:t,renderName:n=Hl})=>{const[r,o]=U(new Set),[i,s]=U(new Set),l=Array.from(t.entries());return t.size===0?null:a("div",{children:[a("div",{className:"text-xs text-[#888] mb-1.5",children:e}),a("div",{className:"flex flex-col gap-2",children:l.map(([c,d])=>{const p=i.has(String(c)),{value:u,error:h}=wn(d.previousValue),{value:m,error:g}=wn(d.currentValue),y=si(u,m);return a("div",{children:[a("button",{onClick:()=>{s(x=>{const f=new Set(x);return f.has(String(c))?f.delete(String(c)):f.add(String(c)),f})},className:"flex items-center gap-2 w-full bg-transparent border-none p-0 cursor-pointer text-white text-xs",children:a("div",{className:"flex items-center gap-1.5 flex-1",children:[a(oe,{name:"icon-chevron-right",size:12,className:w("text-[#666] transition-transform duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)]",{"rotate-90":p})}),a("div",{className:"whitespace-pre-wrap break-words text-left font-medium flex items-center gap-x-1.5",children:[n(d.name),a(Bl,{count:d.count,isFunction:typeof d.currentValue=="function",showWarning:y.changes.length===0,forceFlash:!0})]})]})}),a("div",{className:w("react-scan-expandable",{"react-scan-expanded":p}),children:a("div",{className:"pl-3 text-xs font-mono border-l-1 border-[#333]",children:a("div",{className:"flex flex-col gap-0.5",children:h||g?a(Wl,{currError:g,prevError:h}):y.changes.length>0?a(Ul,{change:d,diff:y,expandedFns:r,renderName:n,setExpandedFns:o,title:e}):a(Yl,{currValue:m,entryKey:c,expandedFns:r,prevValue:u,setExpandedFns:o})})})})]},c)})})]})}),Wl=({prevError:e,currError:t})=>a(X,{children:[e&&a("div",{className:"text-[#f87171] bg-[#2a1515] pr-1.5 py-[3px] rounded italic",children:e}),t&&a("div",{className:"text-[#4ade80] bg-[#1a2a1a] pr-1.5 py-[3px] rounded italic mt-0.5",children:t})]}),Ul=({diff:e,title:t,renderName:n,change:r,expandedFns:o,setExpandedFns:i})=>e.changes.map((s,l)=>{const{value:c,error:d}=wn(s.prevValue),{value:p,error:u}=wn(s.currentValue),h=typeof c=="function"||typeof p=="function";let m;return t==="Props"&&(m=s.path.length>0?`${n(String(r.name))}.${Ne(s.path)}`:void 0),t==="State"&&s.path.length>0&&(m=`state.${Ne(s.path)}`),m||(m=Ne(s.path)),a("div",{className:w("flex flex-col gap-y-1",l<e.changes.length-1&&"mb-4"),children:[m&&a("div",{className:"text-[#666] text-[10px]",children:m}),a("button",{type:"button",className:w("group","flex items-start","py-[3px] px-1.5","text-left text-[#f87171] bg-[#2a1515]","rounded","overflow-hidden break-all",h&&"cursor-pointer"),onClick:h?()=>{const g=`${Ne(s.path)}-prev`;i(y=>{const x=new Set(y);return x.has(g)?x.delete(g):x.add(g),x})}:void 0,children:[a("span",{className:"w-3 flex items-center justify-center opacity-50",children:"-"}),a("span",{className:"flex-1 whitespace-nowrap font-mono",children:d?a("span",{className:"italic text-[#f87171]",children:d}):h?a("div",{className:"flex gap-1 items-start flex-col",children:[a("div",{className:"flex gap-1 items-start w-full",children:[a("span",{className:"flex-1 max-h-40",children:xr(c,o.has(`${Ne(s.path)}-prev`))}),typeof c=="function"&&a(gn,{text:c.toString(),className:"opacity-0 transition-opacity group-hover:opacity-100",children:({ClipboardIcon:g})=>a(X,{children:g})})]}),c?.toString()===p?.toString()&&a("div",{className:"text-[10px] text-[#666] italic",children:"Function reference changed"})]}):a(vn,{value:c,expanded:o.has(`${Ne(s.path)}-prev`),onToggle:()=>{const g=`${Ne(s.path)}-prev`;i(y=>{const x=new Set(y);return x.has(g)?x.delete(g):x.add(g),x})},isNegative:!0})})]}),a("button",{type:"button",className:w("group","flex items-start","py-[3px] px-1.5","text-left text-[#4ade80] bg-[#1a2a1a]","rounded","overflow-hidden break-all",h&&"cursor-pointer"),onClick:h?()=>{const g=`${Ne(s.path)}-current`;i(y=>{const x=new Set(y);return x.has(g)?x.delete(g):x.add(g),x})}:void 0,children:[a("span",{className:"w-3 flex items-center justify-center opacity-50",children:"+"}),a("span",{className:"flex-1 whitespace-pre-wrap font-mono",children:u?a("span",{className:"italic text-[#4ade80]",children:u}):h?a("div",{className:"flex gap-1 items-start flex-col",children:[a("div",{className:"flex gap-1 items-start w-full",children:[a("span",{className:"flex-1",children:xr(p,o.has(`${Ne(s.path)}-current`))}),typeof p=="function"&&a(gn,{text:p.toString(),className:"opacity-0 transition-opacity group-hover:opacity-100",children:({ClipboardIcon:g})=>a(X,{children:g})})]}),c?.toString()===p?.toString()&&a("div",{className:"text-[10px] text-[#666] italic",children:"Function reference changed"})]}):a(vn,{value:p,expanded:o.has(`${Ne(s.path)}-current`),onToggle:()=>{const g=`${Ne(s.path)}-current`;i(y=>{const x=new Set(y);return x.has(g)?x.delete(g):x.add(g),x})},isNegative:!1})})]})]},`${m}-${r.name}-${l}`)}),Yl=({prevValue:e,currValue:t,entryKey:n,expandedFns:r,setExpandedFns:o})=>a(X,{children:[a("div",{className:"group flex gap-0.5 items-start text-[#f87171] bg-[#2a1515] py-[3px] px-1.5 rounded",children:[a("span",{className:"w-3 flex items-center justify-center opacity-50",children:"-"}),a("span",{className:"flex-1 overflow-hidden whitespace-pre-wrap font-mono",children:a(vn,{value:e,expanded:r.has(`${String(n)}-prev`),onToggle:()=>{const i=`${String(n)}-prev`;o(s=>{const l=new Set(s);return l.has(i)?l.delete(i):l.add(i),l})},isNegative:!0})})]}),a("div",{className:"group flex gap-0.5 items-start text-[#4ade80] bg-[#1a2a1a] py-[3px] px-1.5 rounded mt-0.5",children:[a("span",{className:"w-3 flex items-center justify-center opacity-50",children:"+"}),a("span",{className:"flex-1 overflow-hidden whitespace-pre-wrap font-mono",children:a(vn,{value:t,expanded:r.has(`${String(n)}-current`),onToggle:()=>{const i=`${String(n)}-current`;o(s=>{const l=new Set(s);return l.has(i)?l.delete(i):l.add(i),l})},isNegative:!1})})]}),typeof t=="object"&&t!==null&&a("div",{className:"text-[#666] text-[10px] italic mt-1 flex items-center gap-x-1",children:[a(oe,{name:"icon-triangle-alert",className:"text-yellow-500 mb-px",size:14}),a("span",{children:"Reference changed but objects are structurally the same"})]})]}),Bl=({count:e,forceFlash:t,isFunction:n,showWarning:r})=>{const o=I(!0),i=I(null),s=I(e);return H(()=>{const l=i.current;!l||s.current===e||(l.classList.remove("count-flash"),l.offsetWidth,l.classList.add("count-flash"),s.current=e)},[e]),H(()=>{if(o.current){o.current=!1;return}if(t){let l=setTimeout(()=>{i.current?.classList.add("count-flash-white"),l=setTimeout(()=>{i.current?.classList.remove("count-flash-white")},300)},500);return()=>{clearTimeout(l)}}},[t]),a("div",{ref:i,className:"count-badge",children:[r&&a(oe,{name:"icon-triangle-alert",className:"text-yellow-500 mb-px",size:14}),n&&a(oe,{name:"icon-function",className:"text-[#A855F7] mb-px",size:14}),"x",e]})},Be={lastRendered:new Map,expandedPaths:new Set,cleanup:()=>{Be.lastRendered.clear(),Be.expandedPaths.clear(),kl.cleanupAll(),rc(),ei.reset()}},oi=class extends Te{constructor(){super(...arguments),this.state={hasError:!1,error:null},this.handleReset=()=>{this.setState({hasError:!1,error:null}),Be.cleanup()}}static getDerivedStateFromError(e){return{hasError:!0,error:e}}render(){return this.state.hasError?a("div",{className:"p-4 bg-red-950/50 h-screen backdrop-blur-sm",children:[a("div",{className:"flex items-center gap-2 mb-3 text-red-400 font-medium",children:[a(oe,{name:"icon-flame",className:"text-red-500",size:16}),"Something went wrong in the inspector"]}),a("div",{className:"p-3 bg-black/40 rounded font-mono text-xs text-red-300 mb-4 break-words",children:this.state.error?.message||JSON.stringify(this.state.error)}),a("button",{type:"button",onClick:this.handleReset,className:"px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2",children:"Reset Inspector"})]}):this.props.children}},Vl=lt(()=>w("react-scan-inspector","flex-1","opacity-0","overflow-y-auto overflow-x-hidden","transition-opacity delay-0","pointer-events-none",!Mn.value&&"opacity-100 delay-300 pointer-events-auto")),Xl=Br(()=>{const e=I(null),t=n=>{if(!n)return;e.current=n;const{data:r,shouldUpdate:o}=ac(n);if(o){const i={timestamp:Date.now(),fiberInfo:ec(n),props:r.fiberProps,state:r.fiberState,context:r.fiberContext,stateNames:nc(n)};ei.addUpdate(i,n)}};return Lt(()=>{const n=E.inspectState.value;jt(()=>{if(n.kind!=="focused"||!n.focusedDomElement){e.current=null,Be.cleanup();return}n.kind==="focused"&&(Mn.value=!1);const{parentCompositeFiber:r}=Do(n.focusedDomElement,n.fiber);if(!r){E.inspectState.value={kind:"inspect-off"},Q.value={view:"none"};return}e.current?.type!==r.type&&(e.current=r,Be.cleanup(),t(r))})}),Lt(()=>{Vr.value,jt(()=>{const n=E.inspectState.value;if(n.kind!=="focused"||!n.focusedDomElement){e.current=null,Be.cleanup();return}const{parentCompositeFiber:r}=Do(n.focusedDomElement,n.fiber);if(!r){E.inspectState.value={kind:"inspect-off"},Q.value={view:"none"};return}t(r),n.focusedDomElement.isConnected||(e.current=null,Be.cleanup(),E.inspectState.value={kind:"inspecting",hoveredDomElement:null})})}),H(()=>()=>{Be.cleanup()},[]),a(oi,{children:a("div",{className:Vl,children:a("div",{className:"w-full h-full",children:a(Ol,{})})})})}),ql=Br(()=>E.inspectState.value.kind!=="focused"?null:a(oi,{children:[a(Xl,{}),a(Al,{})]})),ai=e=>{if("__REACT_DEVTOOLS_GLOBAL_HOOK__"in window){const t=window.__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!t?.renderers)return null;for(const[,n]of Array.from(t.renderers))try{const r=n.findFiberByHostInstance?.(e);if(r)return r}catch{}}if("_reactRootContainer"in e)return e._reactRootContainer?._internalRoot?.current?.child??null;for(const t in e)if(t.startsWith("__reactInternalInstance$")||t.startsWith("__reactFiber"))return e[t];return null},Xr=e=>{let t=e;for(;t;){if(t.stateNode instanceof Element)return t.stateNode;if(!t.child)break;t=t.child}for(;t;){if(t.stateNode instanceof Element)return t.stateNode;if(!t.return)break;t=t.return}return null},qr=e=>{if(!e)return null;try{const t=ai(e);if(!t)return null;const n=vt(t);return n?n[0]:null}catch{return null}},vt=e=>{let t=e,n=null;for(;t;){if(Tn(t))return[t,n];$t(t)&&!n&&(n=t),t=t.return}return null},$o=(e,t)=>!!Ar(t,n=>n===e),Gl=async e=>{const t=qr(e);if(!t)return null;const n=Xr(t);if(!n)return null;const r=(await Rs([n])).get(n);return r||null},nt=e=>{const t=qr(e);if(!t)return{};if(!Xr(t))return{};const n=vt(t);if(!n)return{};const[r]=n;return{parentCompositeFiber:r}},Do=(e,t)=>{if(!e.isConnected)return{};let n=t??qr(e);if(!n)return{};let r=n,o=null,i=null;for(;r;){if(!r.stateNode){r=r.return;continue}if(V.instrumentation?.fiberRoots.has(r.stateNode)){o=r,i=r.stateNode.current;break}r=r.return}if(!o||!i)return{};if(n=$o(n,i)?n:n.alternate??n,!n)return{};if(!Xr(n))return{};const s=vt(n)?.[0];return s?{parentCompositeFiber:$o(s,i)?s:s.alternate??s}:{}},ii=e=>{const t=e.memoizedProps??{},n=e.alternate?.memoizedProps??{},r=[];for(const o in t){if(o==="children")continue;const i=t[o],s=n[o];We(i,s)||r.push({name:o,value:i,prevValue:s,type:1})}return r},br=new Set(["HTML","HEAD","META","TITLE","BASE","SCRIPT","SCRIPT","STYLE","LINK","NOSCRIPT","SOURCE","TRACK","EMBED","OBJECT","PARAM","TEMPLATE","PORTAL","SLOT","AREA","XML","DOCTYPE","COMMENT"]),bn=(e,t=!0)=>{if(e.stateNode&&"nodeType"in e.stateNode){const r=e.stateNode;return t&&r.tagName&&br.has(r.tagName.toLowerCase())?null:r}let n=e.child;for(;n;){const r=bn(n,t);if(r)return r;n=n.sibling}return null},Jl=(e=document.body)=>{const t=[],n=o=>{if(!o)return null;const{parentCompositeFiber:i}=nt(o);return i&&bn(i)===o?o:null},r=(o,i=0)=>{const s=n(o);if(s){const{parentCompositeFiber:l}=nt(s);if(!l)return;t.push({element:s,depth:i,name:he(l.type)??"Unknown",fiber:l})}for(const l of Array.from(o.children))r(l,s?i+1:i)};return r(e),t},Po=e=>{try{if(e===null)return"null";if(e===void 0)return"undefined";if(wt(e))return"Promise";if(typeof e=="function"){const t=e.toString();try{return t.replace(/\s+/g," ").replace(/{\s+/g,`{
  `).replace(/;\s+/g,`;
  `).replace(/}\s*$/g,`
}`).replace(/\(\s+/g,"(").replace(/\s+\)/g,")").replace(/,\s+/g,", ")}catch{return t}}switch(!0){case e instanceof Date:return e.toISOString();case e instanceof RegExp:return e.toString();case e instanceof Error:return`${e.name}: ${e.message}`;case e instanceof Map:return JSON.stringify(Array.from(e.entries()),null,2);case e instanceof Set:return JSON.stringify(Array.from(e),null,2);case e instanceof DataView:return JSON.stringify(Array.from(new Uint8Array(e.buffer)),null,2);case e instanceof ArrayBuffer:return JSON.stringify(Array.from(new Uint8Array(e)),null,2);case(ArrayBuffer.isView(e)&&"length"in e):return JSON.stringify(Array.from(e),null,2);case Array.isArray(e):return JSON.stringify(e,null,2);case typeof e=="object":return JSON.stringify(e,null,2);default:return String(e)}}catch{return String(e)}},Kl=(e,t)=>{try{return typeof e!="function"||typeof t!="function"?!1:e.toString()===t.toString()}catch{return!1}},si=(e,t,n=[],r=new WeakSet)=>{if(e===t)return{type:"primitive",changes:[],hasDeepChanges:!1};if(typeof e=="function"&&typeof t=="function"){const d=Kl(e,t);return{type:"primitive",changes:[{path:n,prevValue:e,currentValue:t,sameFunction:d}],hasDeepChanges:!d}}if(e===null||t===null||e===void 0||t===void 0||typeof e!="object"||typeof t!="object")return{type:"primitive",changes:[{path:n,prevValue:e,currentValue:t}],hasDeepChanges:!0};if(r.has(e)||r.has(t))return{type:"object",changes:[{path:n,prevValue:"[Circular]",currentValue:"[Circular]"}],hasDeepChanges:!1};r.add(e),r.add(t);const o=e,i=t,s=new Set([...Object.keys(o),...Object.keys(i)]),l=[];let c=!1;for(const d of s){const p=o[d],u=i[d];if(p!==u)if(typeof p=="object"&&typeof u=="object"&&p!==null&&u!==null){const h=si(p,u,[...n,d],r);l.push(...h.changes),h.hasDeepChanges&&(c=!0)}else l.push({path:[...n,d],prevValue:p,currentValue:u}),c=!0}return{type:"object",changes:l,hasDeepChanges:c}},Ne=e=>e.length===0?"":e.reduce((t,n,r)=>/^\d+$/.test(n)?`${t}[${n}]`:r===0?n:`${t}.${n}`,"");function Zl(e){const t=e.replace(/\s+/g," ").trim(),n=[];let r="";for(let f=0;f<t.length;f++){const b=t[f];if(b==="="&&t[f+1]===">"){r.trim()&&n.push(r.trim()),n.push("=>"),r="",f++;continue}/[(){}[\];,<>:\?!]/.test(b)?(r.trim()&&n.push(r.trim()),n.push(b),r=""):/\s/.test(b)?(r.trim()&&n.push(r.trim()),r=""):r+=b}r.trim()&&n.push(r.trim());const o=[];for(let f=0;f<n.length;f++){const b=n[f],S=n[f+1];b==="("&&S===")"||b==="["&&S==="]"||b==="{"&&S==="}"||b==="<"&&S===">"?(o.push(b+S),f++):o.push(b)}const i=new Set,s=new Set;function l(f,b,S){let T=0;for(let C=S;C<o.length;C++){const M=o[C];if(M===f)T++;else if(M===b&&(T--,T===0))return C}return-1}for(let f=0;f<o.length;f++)if(o[f]==="("){const b=l("(",")",f);if(b!==-1&&o[b+1]==="=>")for(let S=f;S<=b;S++)i.add(S)}for(let f=1;f<o.length;f++){const b=o[f-1],S=o[f];if(/^[a-zA-Z0-9_$]+$/.test(b)&&S==="<"){const T=l("<",">",f);if(T!==-1)for(let C=f;C<=T;C++)s.add(C)}}let c=0;const d="  ",p=[];let u="";function h(){u.trim()&&p.push(u.replace(/\s+$/,"")),u=""}function m(){h(),u=d.repeat(c)}const g=[];function y(){return g.length?g[g.length-1]:null}function x(f,b=!1){u.trim()?b||/^[),;:\].}>]$/.test(f)?u+=f:u+=` ${f}`:u+=f}for(let f=0;f<o.length;f++){const b=o[f],S=o[f+1]||"";if(["(","{","[","<"].includes(b))x(b),g.push(b),b==="{"?(c++,m()):(b==="("||b==="["||b==="<")&&(i.has(f)&&b==="("||s.has(f)&&b==="<"||S!=={"(":")","[":"]","<":">"}[b]&&S!=="()"&&S!=="[]"&&S!=="<>"&&(c++,m()));else if([")","}","]",">"].includes(b)){const T=y();b===")"&&T==="("||b==="]"&&T==="["||b===">"&&T==="<"?!(i.has(f)&&b===")")&&!(s.has(f)&&b===">")&&(c=Math.max(c-1,0),m()):b==="}"&&T==="{"&&(c=Math.max(c-1,0),m()),g.pop(),x(b),b==="}"&&m()}else if(/^\(\)|\[\]|\{\}|\<\>$/.test(b))x(b);else if(b==="=>")x(b);else if(b===";")x(b,!0),m();else if(b===","){x(b,!0);const T=y();!(i.has(f)&&T==="(")&&!(s.has(f)&&T==="<")&&T&&["{","[","(","<"].includes(T)&&m()}else x(b)}return h(),p.join(`
`).replace(/\n\s*\n+/g,`
`).trim()}var xr=(e,t=!1)=>{try{const n=e.toString(),r=n.match(/(?:function\s*)?(?:\(([^)]*)\)|([^=>\s]+))\s*=>?/);if(!r)return"ƒ";const o=(r[1]||r[2]||"").replace(/\s+/g,"");return t?Zl(n):`ƒ (${o}) => ...`}catch{return"ƒ"}},xn=e=>{if(e===null)return"null";if(e===void 0)return"undefined";if(typeof e=="string")return`"${e.length>150?`${e.slice(0,20)}...`:e}"`;if(typeof e=="number"||typeof e=="boolean")return String(e);if(typeof e=="function")return xr(e);if(Array.isArray(e))return`Array(${e.length})`;if(e instanceof Map)return`Map(${e.size})`;if(e instanceof Set)return`Set(${e.size})`;if(e instanceof Date)return e.toISOString();if(e instanceof RegExp)return e.toString();if(e instanceof Error)return`${e.name}: ${e.message}`;if(typeof e=="object"){const t=Object.keys(e);return`{${t.length>2?`${t.slice(0,2).join(", ")}, ...`:t.join(", ")}}`}return String(e)},Ql=e=>{if(e==null)return{value:e};if(typeof e=="function")return{value:e};if(typeof e!="object")return{value:e};if(e instanceof Promise)return{value:"Promise"};try{const t=Object.getPrototypeOf(e);return t===Promise.prototype||t?.constructor?.name==="Promise"?{value:"Promise"}:{value:e}}catch{return{value:null,error:"Error accessing value"}}},wt=e=>!!e&&(e instanceof Promise||typeof e=="object"&&"then"in e),ec=e=>{const t=et(e);return{displayName:he(e)||"Unknown",type:e.type,key:e.key,id:e.index,selfTime:t?.selfTime??null,totalTime:t?.totalTime??null}},Gr=new Map,li=new Map,Jr=new Map,yr=null,tc=/\[(?<name>\w+),\s*set\w+\]/g,nc=e=>{const t=e.type?.toString?.()||"";return t?Array.from(t.matchAll(tc),n=>n.groups?.name??""):[]},rc=()=>{Gr.clear(),li.clear(),Jr.clear(),yr=null},oc=e=>{const t=e.type!==yr;return yr=e.type,t},Hn=(e,t,n,r)=>{const o=e.get(t),i=e===Gr||e===Jr,s=!We(n,r);if(!o)return e.set(t,{count:s&&i?1:0,currentValue:n,previousValue:r,lastUpdated:Date.now()}),{hasChanged:s,count:s&&i?1:i?0:1};if(!We(o.currentValue,n)){const l=o.count+1;return e.set(t,{count:l,currentValue:n,previousValue:o.currentValue,lastUpdated:Date.now()}),{hasChanged:!0,count:l}}return{hasChanged:!1,count:o.count}},Oo=e=>{if(!e)return{};if(e.tag===0||e.tag===11||e.tag===15||e.tag===14){let t=e.memoizedState;const n={};let r=0;for(;t;)t.queue&&t.memoizedState!==void 0&&(n[r]=t.memoizedState),t=t.next,r++;return n}return e.tag===1?e.memoizedState||{}:{}},Kr=e=>{const t=e.memoizedProps||{},n=e.alternate?.memoizedProps||{},r={},o={},i=Object.keys(t);for(const s of i)s in t&&(r[s]=t[s],o[s]=n[s]);return{current:r,prev:o,changes:ii(e).map(s=>({name:s.name,value:s.value,prevValue:s.prevValue}))}},Zr=e=>{const t=Oo(e),n=e.alternate?Oo(e.alternate):{},r=[];for(const[o,i]of Object.entries(t)){const s=e.tag===1?o:Number(o);e.alternate&&!We(n[o],i)&&r.push({name:s,value:i,prevValue:n[o]})}return{current:t,prev:n,changes:r}},Qr=e=>{const t=Lo(e),n=e.alternate?Lo(e.alternate):new Map,r={},o={},i=[],s=new Set;for(const[l,c]of t){const d=c.displayName,p=l;if(s.has(p))continue;s.add(p),r[d]=c.value;const u=n.get(l);u&&(o[d]=u.value,We(u.value,c.value)||i.push({name:d,value:c.value,prevValue:u.value,contextType:l}))}return{current:r,prev:o,changes:i}},ac=e=>{const t=()=>({current:[],changes:new Set,changesCounts:new Map});if(!e)return{data:{fiberProps:t(),fiberState:t(),fiberContext:t()},shouldUpdate:!1};let n=!1;const r=oc(e),o=t();if(e.memoizedProps){const{current:u,changes:h}=Kr(e);for(const[m,g]of Object.entries(u))o.current.push({name:m,value:wt(g)?{type:"promise",displayValue:"Promise"}:g});for(const m of h){const{hasChanged:g,count:y}=Hn(Gr,m.name,m.value,m.prevValue);g&&(n=!0,o.changes.add(m.name),o.changesCounts.set(m.name,y))}}const i=t(),{current:s,changes:l}=Zr(e);for(const[u,h]of Object.entries(s)){const m=e.tag===1?u:Number(u);i.current.push({name:m,value:h})}for(const u of l){const{hasChanged:h,count:m}=Hn(li,u.name,u.value,u.prevValue);h&&(n=!0,i.changes.add(u.name),i.changesCounts.set(u.name,m))}const c=t(),{current:d,changes:p}=Qr(e);for(const[u,h]of Object.entries(d))c.current.push({name:u,value:h});if(!r)for(const u of p){const{hasChanged:h,count:m}=Hn(Jr,u.name,u.value,u.prevValue);h&&(n=!0,c.changes.add(u.name),c.changesCounts.set(u.name,m))}return!n&&!r&&(o.changes.clear(),i.changes.clear(),c.changes.clear()),{data:{fiberProps:o,fiberState:i,fiberContext:c},shouldUpdate:n||r}},jo=new WeakMap,Lo=e=>{if(!e)return new Map;const t=jo.get(e);if(t)return t;const n=new Map;let r=e;for(;r;){const o=r.dependencies;if(o?.firstContext){let i=o.firstContext;for(;i;){const s=i.memoizedValue,l=i.context?.displayName;if(n.has(s)||n.set(i.context,{value:s,displayName:l??"UnnamedContext",contextType:null}),i===i.next)break;i=i.next}}r=r.return}return jo.set(e,n),n},Ho=e=>{const t=()=>({current:[],changes:new Set,changesCounts:new Map});if(!e)return{fiberProps:t(),fiberState:t(),fiberContext:t()};const n=t();if(e.memoizedProps){const{current:l,changes:c}=Kr(e);for(const[d,p]of Object.entries(l))n.current.push({name:d,value:wt(p)?{type:"promise",displayValue:"Promise"}:p});for(const d of c)n.changes.add(d.name),n.changesCounts.set(d.name,1)}const r=t();if(e.memoizedState){const{current:l,changes:c}=Zr(e);for(const[d,p]of Object.entries(l))r.current.push({name:d,value:wt(p)?{type:"promise",displayValue:"Promise"}:p});for(const d of c)r.changes.add(d.name),r.changesCounts.set(d.name,1)}const o=t(),{current:i,changes:s}=Qr(e);for(const[l,c]of Object.entries(i))o.current.push({name:l,value:wt(c)?{type:"promise",displayValue:"Promise"}:c});for(const l of s)o.changes.add(l.name),o.changesCounts.set(l.name,1);return{fiberProps:n,fiberState:r,fiberContext:o}},kr=0,Wo=performance.now(),Wn=0,Uo=!1,ci=()=>{Wn++;const e=performance.now();e-Wo>=1e3&&(kr=Wn,Wn=0,Wo=e),requestAnimationFrame(ci)},di=()=>(Uo||(Uo=!0,ci(),kr=60),kr),ic=(e,t)=>Bo(e)===Bo(t)&&Yo.includes(typeof e)&&Yo.includes(typeof t),Yo=["function","object"],Ke=new WeakMap;function Bo(e,t=0){if(t<0)return"…";switch(typeof e){case"function":return e.toString();case"string":return e;case"number":case"boolean":case"undefined":return String(e);case"object":break;default:return String(e)}if(e===null)return"null";if(Ke.has(e)){const o=Ke.get(e);if(o!==void 0)return o}if(Array.isArray(e)){const o=e.length?`[${e.length}]`:"[]";return Ke.set(e,o),o}if(Mr(e)){const o=`<${he(e.type)??""} ${e.props?Object.keys(e.props).length:0}>`;return Ke.set(e,o),o}if(Object.getPrototypeOf(e)===Object.prototype){const o=Object.keys(e),i=o.length?`{${o.length}}`:"{}";return Ke.set(e,i),i}const n=e&&typeof e=="object"?e.constructor:void 0;if(n&&typeof n=="function"&&n.name){const o=`${n.name}{…}`;return Ke.set(e,o),o}const r=`${Object.prototype.toString.call(e).slice(8,-1)}{…}`;return Ke.set(e,r),r}var sc=e=>{if(!e)return[];const t=[];if(e.tag===0||e.tag===11||e.tag===15||e.tag===14){let n=e.memoizedState,r=e.alternate?.memoizedState,o=0;for(;n;){if(n.queue&&n.memoizedState!==void 0){const i={type:2,name:o.toString(),value:n.memoizedState,prevValue:r?.memoizedState};We(i.prevValue,i.value)||t.push(i)}n=n.next,r=r?.next,o++}return t}if(e.tag===1){const n={type:3,name:"state",value:e.memoizedState,prevValue:e.alternate?.memoizedState};return We(n.prevValue,n.value)||t.push(n),t}return t},Un=0,Vo=new WeakMap,lc=e=>{const t=Vo.get(e);return t||(Un++,Vo.set(e,Un),Un)};function cc(e,t){if(!e||!t)return;const n=e.memoizedValue,r={type:4,name:e.context.displayName??"Context.Provider",value:n,contextType:lc(e.context)};this.push(r)}var dc=e=>{const t=[];return Yi(e,cc.bind(t)),t},ui=new Map,Xo=!1,Yn=()=>Array.from(ui.values());function uc(e,t,n){!We(t,n)&&!ic(t,n)&&(this.isRequiredChange=!0)}var pc=e=>{if(!Nn(e))return!0;const t=va(e);for(const n of t){const r={isRequiredChange:!1};if(Bi(n,uc.bind(r)),r.isRequiredChange)return!1}return!0},hc=!1,mc=16,_r=new WeakMap;function pi(e){return String(Xe(e))}function hi(e){const t=pi(e),n=_r.get(qe(e));if(n)return n.get(t)}function fc(e,t){const n=qe(e.type),r=pi(e);let o=_r.get(n);o||(o=new Map,_r.set(n,o)),o.set(r,t)}var gc=(e,t,n,r,o)=>{const i=Date.now(),s=hi(e);if((r||o)&&(!s||i-(s.lastRenderTimestamp||0)>mc)){const l=s||{selfTime:0,totalTime:0,renderCount:0,lastRenderTimestamp:i};l.renderCount=(l.renderCount||0)+1,l.selfTime=t||0,l.totalTime=n||0,l.lastRenderTimestamp=i,fc(e,{...l})}},vc=(e,t)=>{const n={isPaused:de(!V.options.value.enabled),fiberRoots:new WeakSet};return ui.set(e,{key:e,config:t,instrumentation:n}),Xo||(Xo=!0,Zi({name:"react-scan",onActive:t.onActive,onCommitFiberRoot(r,o){n.fiberRoots.add(o);const i=Yn();for(const s of i)s.config.onCommitStart();Ki(o.current,(s,l)=>{const c=qe(s.type);if(!c)return null;const d=Yn(),p=[];for(let b=0,S=d.length;b<S;b++)d[b].config.isValidFiber(s)&&p.push(b);if(!p.length)return null;const u=[];if(d.some(b=>b.config.trackChanges)){const b=Kr(s).changes,S=Zr(s).changes,T=Qr(s).changes;u.push.apply(null,b.map(C=>({type:1,name:C.name,value:C.value})));for(const C of S)s.tag===1?u.push({type:3,name:C.name.toString(),value:C.value}):u.push({type:2,name:C.name.toString(),value:C.value});u.push.apply(null,T.map(C=>({type:4,name:C.name,value:C.value,contextType:Number(C.contextType)})))}const{selfTime:h,totalTime:m}=et(s),g=di(),y={phase:Fs[l],componentName:he(c),count:1,changes:u,time:h,forget:Dt(s),unnecessary:hc?pc(s):null,didCommit:Nn(s),fps:g},x=u.length>0,f=va(s).length>0;l==="update"&&gc(s,h,m,x,f);for(let b=0,S=p.length;b<S;b++)d[p[b]].config.onRender(s,[y])});for(const s of i)s.config.onCommitFinish()},onPostCommitFiberRoot(){const r=Yn();for(const o of r)o.config.onPostCommitFiberRoot()}})),n},wc=e=>{const t=new Map;for(let n=0,r=e.length;n<r;n++){const o=e[n];if(!o.componentName)continue;const i=t.get(o.componentName)??[],s=Is([{aggregatedCount:1,computedKey:null,name:o.componentName,frame:null,...o,changes:{type:o.changes.reduce((d,p)=>d|p.type,0),unstable:o.changes.some(d=>d.unstable)},phase:o.phase,computedCurrent:null}]);if(!s)continue;let l=null,c=null;if(o.changes)for(let d=0,p=o.changes.length;d<p;d++){const{name:u,prevValue:h,nextValue:m,unstable:g,type:y}=o.changes[d];y===1?(l??={},c??={},l[`${g?"⚠️":""}${u} (prev)`]=h,c[`${g?"⚠️":""}${u} (next)`]=m):i.push({prev:h,next:m,type:y===4?"context":"state",unstable:g??!1})}l&&c&&i.push({prev:l,next:c,type:"props",unstable:!1}),t.set(s,i)}for(const[n,r]of Array.from(t.entries())){console.group(`%c${n}`,"background: hsla(0,0%,70%,.3); border-radius:3px; padding: 0 2px;");for(const{type:o,prev:i,next:s,unstable:l}of r)console.log(`${o}:`,l?"⚠️":"",i,"!==",s);console.groupEnd()}},bc=()=>{if(window.hideIntro){window.hideIntro=void 0;return}console.log("%c[·] %cReact Scan","font-weight:bold;color:#7a68e8;font-size:20px;","font-weight:bold;font-size:14px;"),console.log("Try React Scan Monitoring to target performance issues in production: https://react-scan.com/monitoring")},qo=7,xc="Menlo,Consolas,Monaco,Liberation Mono,Lucida Console,monospace",yc=.1,Jt=(e,t)=>Math.floor(e+(t-e)*yc),kc=4,yn=40,Bn=45,Vn="115,97,230";function _c(e,t){return t[0]-e[0]}function Sc(e){return[...e.entries()].sort(_c)}function Go([e,t]){let n=`${t.slice(0,kc).join(", ")} ×${e}`;return n.length>yn&&(n=`${n.slice(0,yn)}…`),n}var Jo=e=>{const t=new Map;for(const{name:i,count:s}of e)t.set(i,(t.get(i)||0)+s);const n=new Map;for(const[i,s]of t){const l=n.get(s);l?l.push(i):n.set(s,[i])}const r=Sc(n);let o=Go(r[0]);for(let i=1,s=r.length;i<s;i++)o+=", "+Go(r[i]);return o.length>yn?`${o.slice(0,yn)}…`:o},Ko=e=>{let t=0;for(const n of e)t+=n.width*n.height;return t},Cc=(e,t)=>{for(const{id:n,name:r,count:o,x:i,y:s,width:l,height:c,didCommit:d}of t){const p={id:n,name:r,count:o,x:i,y:s,width:l,height:c,frame:0,targetX:i,targetY:s,targetWidth:l,targetHeight:c,didCommit:d},u=String(p.id),h=e.get(u);h?(h.count++,h.frame=0,h.targetX=i,h.targetY=s,h.targetWidth=l,h.targetHeight=c,h.didCommit=d):e.set(u,p)}},Tc=(e,t,n)=>{for(const r of e.values()){const o=r.x-t,i=r.y-n;r.targetX=o,r.targetY=i}},Nc=(e,t)=>{const n=e.getContext("2d",{alpha:!0});return n&&n.scale(t,t),n},Ec=(e,t,n,r)=>{e.clearRect(0,0,t.width/n,t.height/n);const o=new Map,i=new Map;for(const c of r.values()){const{x:d,y:p,width:u,height:h,targetX:m,targetY:g,targetWidth:y,targetHeight:x,frame:f}=c;m!==d&&(c.x=Jt(d,m)),g!==p&&(c.y=Jt(p,g)),y!==u&&(c.width=Jt(u,y)),x!==h&&(c.height=Jt(h,x));const b=`${m??d},${g??p}`,S=`${b},${y??u},${x??h}`,T=o.get(b);T?T.push(c):o.set(b,[c]);const C=1-f/Bn;c.frame++;const M=i.get(S)||{x:d,y:p,width:u,height:h,alpha:C};C>M.alpha&&(M.alpha=C),i.set(S,M)}for(const{x:c,y:d,width:p,height:u,alpha:h}of i.values())e.strokeStyle=`rgba(${Vn},${h})`,e.lineWidth=1,e.beginPath(),e.rect(c,d,p,u),e.stroke(),e.fillStyle=`rgba(${Vn},${h*.1})`,e.fill();e.font=`11px ${xc}`;const s=new Map;e.textRendering="optimizeSpeed";for(const c of o.values()){const{x:d,y:p,frame:u}=c[0],h=1-u/Bn,m=Jo(c),{width:g}=e.measureText(m),y=11;s.set(`${d},${p},${g},${m}`,{text:m,width:g,height:y,alpha:h,x:d,y:p,outlines:c});let x=p-y-4;if(x<0&&(x=0),u>Bn)for(const f of c)r.delete(String(f.id))}const l=Array.from(s.entries()).sort(([c,d],[p,u])=>Ko(u.outlines)-Ko(d.outlines));for(const[c,d]of l)if(s.has(c))for(const[p,u]of s.entries()){if(c===p)continue;const{x:h,y:m,width:g,height:y}=d,{x,y:f,width:b,height:S}=u;h+g>x&&x+b>h&&m+y>f&&f+S>m&&(d.text=Jo(d.outlines.concat(u.outlines)),d.width=e.measureText(d.text).width,s.delete(p))}for(const c of s.values()){const{x:d,y:p,alpha:u,width:h,height:m,text:g}=c;let y=p-m-4;y<0&&(y=0),e.fillStyle=`rgba(${Vn},${u})`,e.fillRect(d,y,h+4,m+4),e.fillStyle=`rgba(255,255,255,${u})`,e.fillText(g,d+2,y+m)}return r.size>0},zc='"use strict";(()=>{var D="Menlo,Consolas,Monaco,Liberation Mono,Lucida Console,monospace";var M=(t,i)=>Math.floor(t+(i-t)*.1);var _="115,97,230";function F(t,i){return i[0]-t[0]}function I(t){return[...t.entries()].sort(F)}function $([t,i]){let o=`${i.slice(0,4).join(", ")} \\xD7${t}`;return o.length>40&&(o=`${o.slice(0,40)}\\u2026`),o}var S=t=>{let i=new Map;for(let{name:e,count:u}of t)i.set(e,(i.get(e)||0)+u);let o=new Map;for(let[e,u]of i){let A=o.get(u);A?A.push(e):o.set(u,[e])}let h=I(o),s=$(h[0]);for(let e=1,u=h.length;e<u;e++)s+=", "+$(h[e]);return s.length>40?`${s.slice(0,40)}\\u2026`:s},X=t=>{let i=0;for(let o of t)i+=o.width*o.height;return i};var N=(t,i)=>{let o=t.getContext("2d",{alpha:!0});return o&&o.scale(i,i),o},Y=(t,i,o,h)=>{t.clearRect(0,0,i.width/o,i.height/o);let s=new Map,e=new Map;for(let n of h.values()){let{x:r,y:c,width:a,height:g,targetX:l,targetY:d,targetWidth:f,targetHeight:p,frame:O}=n;l!==r&&(n.x=M(r,l)),d!==c&&(n.y=M(c,d)),f!==a&&(n.width=M(a,f)),p!==g&&(n.height=M(g,p));let w=`${l??r},${d??c}`,y=`${w},${f??a},${p??g}`,v=s.get(w);v?v.push(n):s.set(w,[n]);let E=1-O/45;n.frame++;let x=e.get(y)||{x:r,y:c,width:a,height:g,alpha:E};E>x.alpha&&(x.alpha=E),e.set(y,x)}for(let{x:n,y:r,width:c,height:a,alpha:g}of e.values())t.strokeStyle=`rgba(${_},${g})`,t.lineWidth=1,t.beginPath(),t.rect(n,r,c,a),t.stroke(),t.fillStyle=`rgba(${_},${g*.1})`,t.fill();t.font=`11px ${D}`;let u=new Map;t.textRendering="optimizeSpeed";for(let n of s.values()){let r=n[0],{x:c,y:a,frame:g}=r,l=1-g/45,d=S(n),{width:f}=t.measureText(d),p=11;u.set(`${c},${a},${f},${d}`,{text:d,width:f,height:p,alpha:l,x:c,y:a,outlines:n});let O=a-p-4;if(O<0&&(O=0),g>45)for(let w of n)h.delete(String(w.id))}let A=Array.from(u.entries()).sort(([n,r],[c,a])=>X(a.outlines)-X(r.outlines));for(let[n,r]of A)if(u.has(n))for(let[c,a]of u.entries()){if(n===c)continue;let{x:g,y:l,width:d,height:f}=r,{x:p,y:O,width:w,height:y}=a;g+d>p&&p+w>g&&l+f>O&&O+y>l&&(r.text=S(r.outlines.concat(a.outlines)),r.width=t.measureText(r.text).width,u.delete(c))}for(let n of u.values()){let{x:r,y:c,alpha:a,width:g,height:l,text:d}=n,f=c-l-4;f<0&&(f=0),t.fillStyle=`rgba(${_},${a})`,t.fillRect(r,f,g+4,l+4),t.fillStyle=`rgba(255,255,255,${a})`,t.fillText(d,r+2,f+l)}return h.size>0};var m=null,L=null,b=1,T=new Map,C=null,R=()=>{if(!L||!m)return;Y(L,m,b,T)?C=requestAnimationFrame(R):C=null};self.onmessage=t=>{let{type:i}=t.data;if(i==="init"&&(m=t.data.canvas,b=t.data.dpr,m&&(m.width=t.data.width,m.height=t.data.height,L=N(m,b))),!(!m||!L)){if(i==="resize"){b=t.data.dpr,m.width=t.data.width*b,m.height=t.data.height*b,L.resetTransform(),L.scale(b,b),R();return}if(i==="draw-outlines"){let{data:o,names:h}=t.data,s=new Float32Array(o);for(let e=0;e<s.length;e+=7){let u=s[e+2],A=s[e+3],n=s[e+4],r=s[e+5],c=s[e+6],a={id:s[e],name:h[e/7],count:s[e+1],x:u,y:A,width:n,height:r,frame:0,targetX:u,targetY:A,targetWidth:n,targetHeight:r,didCommit:c},g=String(a.id),l=T.get(g);l?(l.count++,l.frame=0,l.targetX=u,l.targetY=A,l.targetWidth=n,l.targetHeight=r,l.didCommit=c):T.set(g,a)}C||(C=requestAnimationFrame(R));return}if(i==="scroll"){let{deltaX:o,deltaY:h}=t.data;for(let s of T.values()){let e=s.x-o,u=s.y-h;s.targetX=e,s.targetY=u}}}};})();\n',$e=null,kn=null,rt=null,Ce=1,_n=null,eo=new Map,Rt=new Map,mt=new Set,Ac=e=>{if(!Tn(e))return;const t=typeof e.type=="string"?e.type:he(e);if(!t)return;const n=Rt.get(e),r=Vi(e),o=Nn(e);n?n.count++:(Rt.set(e,{name:t,count:1,elements:r.map(i=>i.stateNode),didCommit:o?1:0}),mt.add(e))},Mc=e=>{const t=e[0];if(e.length===1)return t;let n,r,o,i;for(let s=0,l=e.length;s<l;s++){const c=e[s];n=n==null?c.x:Math.min(n,c.x),r=r==null?c.y:Math.min(r,c.y),o=o==null?c.x+c.width:Math.max(o,c.x+c.width),i=i==null?c.y+c.height:Math.max(i,c.y+c.height)}return n==null||r==null||o==null||i==null?e[0]:new DOMRect(n,r,o-n,i-r)};function Ic(e,t){const n=[];for(const r of e){const o=r.target;this.seenElements.has(o)||(this.seenElements.add(o),n.push(r))}n.length>0&&this.resolveNext&&(this.resolveNext(n),this.resolveNext=null),this.seenElements.size===this.uniqueElements.size&&(t.disconnect(),this.done=!0,this.resolveNext&&this.resolveNext([]))}var mi=async function*(e){const t={uniqueElements:new Set(e),seenElements:new Set,resolveNext:null,done:!1},n=new IntersectionObserver(Ic.bind(t));for(const r of t.uniqueElements)n.observe(r);for(;!t.done;){const r=await new Promise(o=>{t.resolveNext=o});r.length>0&&(yield r)}},Rc=typeof SharedArrayBuffer<"u"?SharedArrayBuffer:ArrayBuffer,Fc=async()=>{const e=[];for(const n of mt){const r=Rt.get(n);if(r)for(let o=0;o<r.elements.length;o++)r.elements[o]instanceof Element&&e.push(r.elements[o])}const t=new Map;for await(const n of mi(e)){for(const s of n){const l=s.target,c=s.intersectionRect;s.isIntersecting&&c.width&&c.height&&t.set(l,c)}const r=[],o=[],i=[];for(const s of mt){const l=Rt.get(s);if(!l)continue;const c=[];for(let d=0;d<l.elements.length;d++){const p=l.elements[d],u=t.get(p);u&&c.push(u)}c.length&&(r.push(l),o.push(Mc(c)),i.push(Xe(s)))}if(r.length>0){const s=new Rc(r.length*qo*4),l=new Float32Array(s),c=new Array(r.length);let d;for(let p=0,u=r.length;p<u;p++){const h=r[p],m=i[p],{x:g,y,width:x,height:f}=o[p],{count:b,name:S,didCommit:T}=h;if($e){const C=p*qo;l[C]=m,l[C+1]=b,l[C+2]=g,l[C+3]=y,l[C+4]=x,l[C+5]=f,l[C+6]=T,c[p]=S}else d||=new Array(r.length),d[p]={id:m,name:S,count:b,x:g,y,width:x,height:f,didCommit:T}}$e?$e.postMessage({type:"draw-outlines",data:s,names:c}):kn&&rt&&d&&(Cc(eo,d),_n||(_n=requestAnimationFrame(to)))}}for(const n of mt)Rt.delete(n),mt.delete(n)},to=()=>{!rt||!kn||(Ec(rt,kn,Ce,eo)?_n=requestAnimationFrame(to):_n=null)},$c=typeof OffscreenCanvas<"u"&&typeof Worker<"u",Zo=()=>Math.min(window.devicePixelRatio||1,2),Dc=()=>{Pc();const e=document.createElement("div");e.setAttribute("data-react-scan","true");const t=e.attachShadow({mode:"open"}),n=document.createElement("canvas");if(n.style.position="fixed",n.style.top="0",n.style.left="0",n.style.pointerEvents="none",n.style.zIndex="2147483646",n.setAttribute("aria-hidden","true"),t.appendChild(n),!n)return null;Ce=Zo(),kn=n;const{innerWidth:r,innerHeight:o}=window;n.style.width=`${r}px`,n.style.height=`${o}px`;const i=r*Ce,s=o*Ce;if(n.width=i,n.height=s,$c&&!window.__REACT_SCAN_EXTENSION__)try{$e=new Worker(URL.createObjectURL(new Blob([zc],{type:"application/javascript"})));const u=n.transferControlToOffscreen();$e?.postMessage({type:"init",canvas:u,width:n.width,height:n.height,dpr:Ce},[u])}catch(u){console.warn("Failed to initialize OffscreenCanvas worker:",u)}$e||(rt=Nc(n,Ce));let l=!1;window.addEventListener("resize",()=>{l||(l=!0,setTimeout(()=>{const u=window.innerWidth,h=window.innerHeight;Ce=Zo(),n.style.width=`${u}px`,n.style.height=`${h}px`,$e?$e.postMessage({type:"resize",width:u,height:h,dpr:Ce}):(n.width=u*Ce,n.height=h*Ce,rt&&(rt.resetTransform(),rt.scale(Ce,Ce)),to()),l=!1}))});let c=window.scrollX,d=window.scrollY,p=!1;return window.addEventListener("scroll",()=>{p||(p=!0,setTimeout(()=>{const{scrollX:u,scrollY:h}=window,m=u-c,g=h-d;c=u,d=h,$e?$e.postMessage({type:"scroll",deltaX:m,deltaY:g}):requestAnimationFrame(Tc.bind(null,eo,m,g)),p=!1},32))}),setInterval(()=>{mt.size&&requestAnimationFrame(Fc)},32),t.appendChild(n),e},Qo=()=>globalThis.__REACT_SCAN_STOP__,Pc=()=>{const e=document.querySelector("[data-react-scan]");e&&e.remove()},Oc=e=>{if(Tn(e)&&V.options.value.showToolbar!==!1&&E.inspectState.value.kind==="focused"){const t=e,{selfTime:n}=et(e),r=he(e.type),o=Xe(t),i=E.reportData.get(o),s=i?.count??0,l=i?.time??0,c=[],d=E.changesListeners.get(Xe(e));if(d?.length){const u=ii(e).map(g=>({type:1,name:g.name,value:g.value,prevValue:g.prevValue,unstable:!1})),h=sc(e),m=dc(e).map(g=>({name:g.name,type:4,value:g.value,contextType:g.contextType}));d.forEach(g=>{g({propsChanges:u,stateChanges:h,contextChanges:m})})}const p={count:s+1,time:l+n||0,renders:[],displayName:r,type:qe(e.type)||null,changes:c};E.reportData.set(o,p),Sr=!0}},Sr=!1,ea,jc=()=>{clearInterval(ea),ea=setInterval(()=>{Sr&&(E.lastReportTime.value=Date.now(),Sr=!1)},50)},Lc=e=>!Ii.has(e.memoizedProps),Hc=e=>{if(Qo())return;let t,n=!1;const r=()=>{n||(t&&cancelAnimationFrame(t),t=requestAnimationFrame(()=>{n=!0;const o=Dc();o&&document.documentElement.appendChild(o),e()}))};V.instrumentation=vc("react-scan-devtools-0.1.0",{onCommitStart:()=>{V.options.value.onCommitStart?.()},onActive:()=>{Qo()||(r(),window.__REACT_SCAN_EXTENSION__||(globalThis.__REACT_SCAN__={ReactScanInternals:V}),jc(),bc())},onError:()=>{},isValidFiber:Lc,onRender:(o,i)=>{Tn(o)&&E.interactionListeningForRenders?.(o,i);const s=V.instrumentation?.isPaused.value,l=E.inspectState.value.kind==="inspect-off"||E.inspectState.value.kind==="uninitialized";s&&l||(s||Ac(o),V.options.value.log&&wc(i),E.inspectState.value.kind==="focused"&&(Vr.value=Date.now()),l||Oc(o),V.options.value.onRender?.(o,i))},onCommitFinish:()=>{r(),V.options.value.onCommitFinish?.()},onPostCommitFiberRoot(){r()},trackChanges:!1})},Wc=`*, ::before, ::after {
  --tw-border-spacing-x: 0;
  --tw-border-spacing-y: 0;
  --tw-translate-x: 0;
  --tw-translate-y: 0;
  --tw-rotate: 0;
  --tw-skew-x: 0;
  --tw-skew-y: 0;
  --tw-scale-x: 1;
  --tw-scale-y: 1;
  --tw-pan-x:  ;
  --tw-pan-y:  ;
  --tw-pinch-zoom:  ;
  --tw-scroll-snap-strictness: proximity;
  --tw-gradient-from-position:  ;
  --tw-gradient-via-position:  ;
  --tw-gradient-to-position:  ;
  --tw-ordinal:  ;
  --tw-slashed-zero:  ;
  --tw-numeric-figure:  ;
  --tw-numeric-spacing:  ;
  --tw-numeric-fraction:  ;
  --tw-ring-inset:  ;
  --tw-ring-offset-width: 0px;
  --tw-ring-offset-color: #fff;
  --tw-ring-color: rgb(59 130 246 / 0.5);
  --tw-ring-offset-shadow: 0 0 #0000;
  --tw-ring-shadow: 0 0 #0000;
  --tw-shadow: 0 0 #0000;
  --tw-shadow-colored: 0 0 #0000;
  --tw-blur:  ;
  --tw-brightness:  ;
  --tw-contrast:  ;
  --tw-grayscale:  ;
  --tw-hue-rotate:  ;
  --tw-invert:  ;
  --tw-saturate:  ;
  --tw-sepia:  ;
  --tw-drop-shadow:  ;
  --tw-backdrop-blur:  ;
  --tw-backdrop-brightness:  ;
  --tw-backdrop-contrast:  ;
  --tw-backdrop-grayscale:  ;
  --tw-backdrop-hue-rotate:  ;
  --tw-backdrop-invert:  ;
  --tw-backdrop-opacity:  ;
  --tw-backdrop-saturate:  ;
  --tw-backdrop-sepia:  ;
  --tw-contain-size:  ;
  --tw-contain-layout:  ;
  --tw-contain-paint:  ;
  --tw-contain-style:  ;
}

::backdrop {
  --tw-border-spacing-x: 0;
  --tw-border-spacing-y: 0;
  --tw-translate-x: 0;
  --tw-translate-y: 0;
  --tw-rotate: 0;
  --tw-skew-x: 0;
  --tw-skew-y: 0;
  --tw-scale-x: 1;
  --tw-scale-y: 1;
  --tw-pan-x:  ;
  --tw-pan-y:  ;
  --tw-pinch-zoom:  ;
  --tw-scroll-snap-strictness: proximity;
  --tw-gradient-from-position:  ;
  --tw-gradient-via-position:  ;
  --tw-gradient-to-position:  ;
  --tw-ordinal:  ;
  --tw-slashed-zero:  ;
  --tw-numeric-figure:  ;
  --tw-numeric-spacing:  ;
  --tw-numeric-fraction:  ;
  --tw-ring-inset:  ;
  --tw-ring-offset-width: 0px;
  --tw-ring-offset-color: #fff;
  --tw-ring-color: rgb(59 130 246 / 0.5);
  --tw-ring-offset-shadow: 0 0 #0000;
  --tw-ring-shadow: 0 0 #0000;
  --tw-shadow: 0 0 #0000;
  --tw-shadow-colored: 0 0 #0000;
  --tw-blur:  ;
  --tw-brightness:  ;
  --tw-contrast:  ;
  --tw-grayscale:  ;
  --tw-hue-rotate:  ;
  --tw-invert:  ;
  --tw-saturate:  ;
  --tw-sepia:  ;
  --tw-drop-shadow:  ;
  --tw-backdrop-blur:  ;
  --tw-backdrop-brightness:  ;
  --tw-backdrop-contrast:  ;
  --tw-backdrop-grayscale:  ;
  --tw-backdrop-hue-rotate:  ;
  --tw-backdrop-invert:  ;
  --tw-backdrop-opacity:  ;
  --tw-backdrop-saturate:  ;
  --tw-backdrop-sepia:  ;
  --tw-contain-size:  ;
  --tw-contain-layout:  ;
  --tw-contain-paint:  ;
  --tw-contain-style:  ;
}/*
! tailwindcss v3.4.17 | MIT License | https://tailwindcss.com
*//*
1. Prevent padding and border from affecting element width. (https://github.com/mozdevs/cssremedy/issues/4)
2. Allow adding a border to an element by just adding a border-width. (https://github.com/tailwindcss/tailwindcss/pull/116)
*/

*,
::before,
::after {
  box-sizing: border-box; /* 1 */
  border-width: 0; /* 2 */
  border-style: solid; /* 2 */
  border-color: #e5e7eb; /* 2 */
}

::before,
::after {
  --tw-content: '';
}

/*
1. Use a consistent sensible line-height in all browsers.
2. Prevent adjustments of font size after orientation changes in iOS.
3. Use a more readable tab size.
4. Use the user's configured \`sans\` font-family by default.
5. Use the user's configured \`sans\` font-feature-settings by default.
6. Use the user's configured \`sans\` font-variation-settings by default.
7. Disable tap highlights on iOS
*/

html,
:host {
  line-height: 1.5; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
  -moz-tab-size: 4; /* 3 */
  -o-tab-size: 4;
     tab-size: 4; /* 3 */
  font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"; /* 4 */
  font-feature-settings: normal; /* 5 */
  font-variation-settings: normal; /* 6 */
  -webkit-tap-highlight-color: transparent; /* 7 */
}

/*
1. Remove the margin in all browsers.
2. Inherit line-height from \`html\` so users can set them as a class directly on the \`html\` element.
*/

body {
  margin: 0; /* 1 */
  line-height: inherit; /* 2 */
}

/*
1. Add the correct height in Firefox.
2. Correct the inheritance of border color in Firefox. (https://bugzilla.mozilla.org/show_bug.cgi?id=190655)
3. Ensure horizontal rules are visible by default.
*/

hr {
  height: 0; /* 1 */
  color: inherit; /* 2 */
  border-top-width: 1px; /* 3 */
}

/*
Add the correct text decoration in Chrome, Edge, and Safari.
*/

abbr:where([title]) {
  -webkit-text-decoration: underline dotted;
          text-decoration: underline dotted;
}

/*
Remove the default font size and weight for headings.
*/

h1,
h2,
h3,
h4,
h5,
h6 {
  font-size: inherit;
  font-weight: inherit;
}

/*
Reset links to optimize for opt-in styling instead of opt-out.
*/

a {
  color: inherit;
  text-decoration: inherit;
}

/*
Add the correct font weight in Edge and Safari.
*/

b,
strong {
  font-weight: bolder;
}

/*
1. Use the user's configured \`mono\` font-family by default.
2. Use the user's configured \`mono\` font-feature-settings by default.
3. Use the user's configured \`mono\` font-variation-settings by default.
4. Correct the odd \`em\` font sizing in all browsers.
*/

code,
kbd,
samp,
pre {
  font-family: Menlo, Consolas, Monaco, Liberation Mono, Lucida Console, monospace; /* 1 */
  font-feature-settings: normal; /* 2 */
  font-variation-settings: normal; /* 3 */
  font-size: 1em; /* 4 */
}

/*
Add the correct font size in all browsers.
*/

small {
  font-size: 80%;
}

/*
Prevent \`sub\` and \`sup\` elements from affecting the line height in all browsers.
*/

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/*
1. Remove text indentation from table contents in Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=999088, https://bugs.webkit.org/show_bug.cgi?id=201297)
2. Correct table border color inheritance in all Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=935729, https://bugs.webkit.org/show_bug.cgi?id=195016)
3. Remove gaps between table borders by default.
*/

table {
  text-indent: 0; /* 1 */
  border-color: inherit; /* 2 */
  border-collapse: collapse; /* 3 */
}

/*
1. Change the font styles in all browsers.
2. Remove the margin in Firefox and Safari.
3. Remove default padding in all browsers.
*/

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-feature-settings: inherit; /* 1 */
  font-variation-settings: inherit; /* 1 */
  font-size: 100%; /* 1 */
  font-weight: inherit; /* 1 */
  line-height: inherit; /* 1 */
  letter-spacing: inherit; /* 1 */
  color: inherit; /* 1 */
  margin: 0; /* 2 */
  padding: 0; /* 3 */
}

/*
Remove the inheritance of text transform in Edge and Firefox.
*/

button,
select {
  text-transform: none;
}

/*
1. Correct the inability to style clickable types in iOS and Safari.
2. Remove default button styles.
*/

button,
input:where([type='button']),
input:where([type='reset']),
input:where([type='submit']) {
  -webkit-appearance: button; /* 1 */
  background-color: transparent; /* 2 */
  background-image: none; /* 2 */
}

/*
Use the modern Firefox focus style for all focusable elements.
*/

:-moz-focusring {
  outline: auto;
}

/*
Remove the additional \`:invalid\` styles in Firefox. (https://github.com/mozilla/gecko-dev/blob/2f9eacd9d3d995c937b4251a5557d95d494c9be1/layout/style/res/forms.css#L728-L737)
*/

:-moz-ui-invalid {
  box-shadow: none;
}

/*
Add the correct vertical alignment in Chrome and Firefox.
*/

progress {
  vertical-align: baseline;
}

/*
Correct the cursor style of increment and decrement buttons in Safari.
*/

::-webkit-inner-spin-button,
::-webkit-outer-spin-button {
  height: auto;
}

/*
1. Correct the odd appearance in Chrome and Safari.
2. Correct the outline style in Safari.
*/

[type='search'] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/*
Remove the inner padding in Chrome and Safari on macOS.
*/

::-webkit-search-decoration {
  -webkit-appearance: none;
}

/*
1. Correct the inability to style clickable types in iOS and Safari.
2. Change font properties to \`inherit\` in Safari.
*/

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/*
Add the correct display in Chrome and Safari.
*/

summary {
  display: list-item;
}

/*
Removes the default spacing and border for appropriate elements.
*/

blockquote,
dl,
dd,
h1,
h2,
h3,
h4,
h5,
h6,
hr,
figure,
p,
pre {
  margin: 0;
}

fieldset {
  margin: 0;
  padding: 0;
}

legend {
  padding: 0;
}

ol,
ul,
menu {
  list-style: none;
  margin: 0;
  padding: 0;
}

/*
Reset default styling for dialogs.
*/
dialog {
  padding: 0;
}

/*
Prevent resizing textareas horizontally by default.
*/

textarea {
  resize: vertical;
}

/*
1. Reset the default placeholder opacity in Firefox. (https://github.com/tailwindlabs/tailwindcss/issues/3300)
2. Set the default placeholder color to the user's configured gray 400 color.
*/

input::-moz-placeholder, textarea::-moz-placeholder {
  opacity: 1; /* 1 */
  color: #9ca3af; /* 2 */
}

input::placeholder,
textarea::placeholder {
  opacity: 1; /* 1 */
  color: #9ca3af; /* 2 */
}

/*
Set the default cursor for buttons.
*/

button,
[role="button"] {
  cursor: pointer;
}

/*
Make sure disabled buttons don't get the pointer cursor.
*/
:disabled {
  cursor: default;
}

/*
1. Make replaced elements \`display: block\` by default. (https://github.com/mozdevs/cssremedy/issues/14)
2. Add \`vertical-align: middle\` to align replaced elements more sensibly by default. (https://github.com/jensimmons/cssremedy/issues/14#issuecomment-634934210)
   This can trigger a poorly considered lint error in some tools but is included by design.
*/

img,
svg,
video,
canvas,
audio,
iframe,
embed,
object {
  display: block; /* 1 */
  vertical-align: middle; /* 2 */
}

/*
Constrain images and videos to the parent width and preserve their intrinsic aspect ratio. (https://github.com/mozdevs/cssremedy/issues/14)
*/

img,
video {
  max-width: 100%;
  height: auto;
}

/* Make elements with the HTML hidden attribute stay hidden by default */
[hidden]:where(:not([hidden="until-found"])) {
  display: none;
}
.\\!container {
  width: 100% !important;
}
.container {
  width: 100%;
}
@media (min-width: 640px) {

  .\\!container {
    max-width: 640px !important;
  }

  .container {
    max-width: 640px;
  }
}
@media (min-width: 768px) {

  .\\!container {
    max-width: 768px !important;
  }

  .container {
    max-width: 768px;
  }
}
@media (min-width: 1024px) {

  .\\!container {
    max-width: 1024px !important;
  }

  .container {
    max-width: 1024px;
  }
}
@media (min-width: 1280px) {

  .\\!container {
    max-width: 1280px !important;
  }

  .container {
    max-width: 1280px;
  }
}
@media (min-width: 1536px) {

  .\\!container {
    max-width: 1536px !important;
  }

  .container {
    max-width: 1536px;
  }
}
.pointer-events-none {
  pointer-events: none;
}
.pointer-events-auto {
  pointer-events: auto;
}
.visible {
  visibility: visible;
}
.static {
  position: static;
}
.fixed {
  position: fixed;
}
.absolute {
  position: absolute;
}
.relative {
  position: relative;
}
.sticky {
  position: sticky;
}
.inset-0 {
  inset: 0px;
}
.inset-x-1 {
  left: 4px;
  right: 4px;
}
.inset-y-0 {
  top: 0px;
  bottom: 0px;
}
.-right-1 {
  right: -4px;
}
.-right-2\\.5 {
  right: -10px;
}
.-top-1 {
  top: -4px;
}
.-top-2\\.5 {
  top: -10px;
}
.bottom-0 {
  bottom: 0px;
}
.bottom-4 {
  bottom: 16px;
}
.left-0 {
  left: 0px;
}
.left-3 {
  left: 12px;
}
.right-0 {
  right: 0px;
}
.right-0\\.5 {
  right: 2px;
}
.right-2 {
  right: 8px;
}
.right-4 {
  right: 16px;
}
.top-0 {
  top: 0px;
}
.top-0\\.5 {
  top: 2px;
}
.top-1\\/2 {
  top: 50%;
}
.top-2 {
  top: 8px;
}
.z-10 {
  z-index: 10;
}
.z-100 {
  z-index: 100;
}
.z-50 {
  z-index: 50;
}
.z-\\[124124124124\\] {
  z-index: 124124124124;
}
.z-\\[214748365\\] {
  z-index: 214748365;
}
.z-\\[214748367\\] {
  z-index: 214748367;
}
.m-\\[2px\\] {
  margin: 2px;
}
.mx-0\\.5 {
  margin-left: 2px;
  margin-right: 2px;
}
.\\!ml-0 {
  margin-left: 0px !important;
}
.mb-1\\.5 {
  margin-bottom: 6px;
}
.mb-2 {
  margin-bottom: 8px;
}
.mb-3 {
  margin-bottom: 12px;
}
.mb-4 {
  margin-bottom: 16px;
}
.mb-px {
  margin-bottom: 1px;
}
.ml-1 {
  margin-left: 4px;
}
.ml-1\\.5 {
  margin-left: 6px;
}
.ml-auto {
  margin-left: auto;
}
.mr-0\\.5 {
  margin-right: 2px;
}
.mr-1 {
  margin-right: 4px;
}
.mr-1\\.5 {
  margin-right: 6px;
}
.mr-16 {
  margin-right: 64px;
}
.mr-auto {
  margin-right: auto;
}
.mt-0\\.5 {
  margin-top: 2px;
}
.mt-1 {
  margin-top: 4px;
}
.mt-4 {
  margin-top: 16px;
}
.block {
  display: block;
}
.inline {
  display: inline;
}
.flex {
  display: flex;
}
.table {
  display: table;
}
.hidden {
  display: none;
}
.aspect-square {
  aspect-ratio: 1 / 1;
}
.h-1 {
  height: 4px;
}
.h-1\\.5 {
  height: 6px;
}
.h-10 {
  height: 40px;
}
.h-12 {
  height: 48px;
}
.h-4 {
  height: 16px;
}
.h-4\\/5 {
  height: 80%;
}
.h-6 {
  height: 24px;
}
.h-7 {
  height: 28px;
}
.h-8 {
  height: 32px;
}
.h-\\[150px\\] {
  height: 150px;
}
.h-\\[235px\\] {
  height: 235px;
}
.h-\\[28px\\] {
  height: 28px;
}
.h-\\[48px\\] {
  height: 48px;
}
.h-\\[50px\\] {
  height: 50px;
}
.h-\\[calc\\(100\\%-150px\\)\\] {
  height: calc(100% - 150px);
}
.h-\\[calc\\(100\\%-200px\\)\\] {
  height: calc(100% - 200px);
}
.h-\\[calc\\(100\\%-25px\\)\\] {
  height: calc(100% - 25px);
}
.h-\\[calc\\(100\\%-40px\\)\\] {
  height: calc(100% - 40px);
}
.h-\\[calc\\(100\\%-48px\\)\\] {
  height: calc(100% - 48px);
}
.h-fit {
  height: -moz-fit-content;
  height: fit-content;
}
.h-full {
  height: 100%;
}
.h-screen {
  height: 100vh;
}
.max-h-0 {
  max-height: 0px;
}
.max-h-40 {
  max-height: 160px;
}
.max-h-9 {
  max-height: 36px;
}
.min-h-9 {
  min-height: 36px;
}
.min-h-\\[48px\\] {
  min-height: 48px;
}
.min-h-fit {
  min-height: -moz-fit-content;
  min-height: fit-content;
}
.w-1 {
  width: 4px;
}
.w-1\\/2 {
  width: 50%;
}
.w-1\\/3 {
  width: 33.333333%;
}
.w-2\\/4 {
  width: 50%;
}
.w-3 {
  width: 12px;
}
.w-4 {
  width: 16px;
}
.w-4\\/5 {
  width: 80%;
}
.w-6 {
  width: 24px;
}
.w-80 {
  width: 320px;
}
.w-\\[20px\\] {
  width: 20px;
}
.w-\\[72px\\] {
  width: 72px;
}
.w-\\[90\\%\\] {
  width: 90%;
}
.w-\\[calc\\(100\\%-200px\\)\\] {
  width: calc(100% - 200px);
}
.w-fit {
  width: -moz-fit-content;
  width: fit-content;
}
.w-full {
  width: 100%;
}
.w-px {
  width: 1px;
}
.w-screen {
  width: 100vw;
}
.min-w-0 {
  min-width: 0px;
}
.min-w-\\[200px\\] {
  min-width: 200px;
}
.min-w-fit {
  min-width: -moz-fit-content;
  min-width: fit-content;
}
.max-w-md {
  max-width: 448px;
}
.flex-1 {
  flex: 1 1 0%;
}
.shrink-0 {
  flex-shrink: 0;
}
.grow {
  flex-grow: 1;
}
.-translate-y-1\\/2 {
  --tw-translate-y: -50%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
.-translate-y-\\[200\\%\\] {
  --tw-translate-y: -200%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
.translate-y-0 {
  --tw-translate-y: 0px;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
.translate-y-1 {
  --tw-translate-y: 4px;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
.-rotate-90 {
  --tw-rotate: -90deg;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
.rotate-0 {
  --tw-rotate: 0deg;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
.rotate-180 {
  --tw-rotate: 180deg;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
.rotate-90 {
  --tw-rotate: 90deg;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
.scale-110 {
  --tw-scale-x: 1.1;
  --tw-scale-y: 1.1;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
.transform {
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
@keyframes fadeIn {

  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
}
.animate-fade-in {
  animation: fadeIn ease-in forwards;
}
.cursor-default {
  cursor: default;
}
.cursor-e-resize {
  cursor: e-resize;
}
.cursor-ew-resize {
  cursor: ew-resize;
}
.cursor-move {
  cursor: move;
}
.cursor-nesw-resize {
  cursor: nesw-resize;
}
.cursor-ns-resize {
  cursor: ns-resize;
}
.cursor-nwse-resize {
  cursor: nwse-resize;
}
.cursor-pointer {
  cursor: pointer;
}
.cursor-w-resize {
  cursor: w-resize;
}
.select-none {
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
}
.resize {
  resize: both;
}
.appearance-none {
  -webkit-appearance: none;
     -moz-appearance: none;
          appearance: none;
}
.flex-col {
  flex-direction: column;
}
.items-start {
  align-items: flex-start;
}
.items-end {
  align-items: flex-end;
}
.items-center {
  align-items: center;
}
.items-stretch {
  align-items: stretch;
}
.justify-start {
  justify-content: flex-start;
}
.justify-end {
  justify-content: flex-end;
}
.justify-center {
  justify-content: center;
}
.justify-between {
  justify-content: space-between;
}
.gap-0\\.5 {
  gap: 2px;
}
.gap-1 {
  gap: 4px;
}
.gap-1\\.5 {
  gap: 6px;
}
.gap-2 {
  gap: 8px;
}
.gap-4 {
  gap: 16px;
}
.gap-x-0\\.5 {
  -moz-column-gap: 2px;
       column-gap: 2px;
}
.gap-x-1 {
  -moz-column-gap: 4px;
       column-gap: 4px;
}
.gap-x-1\\.5 {
  -moz-column-gap: 6px;
       column-gap: 6px;
}
.gap-x-2 {
  -moz-column-gap: 8px;
       column-gap: 8px;
}
.gap-x-3 {
  -moz-column-gap: 12px;
       column-gap: 12px;
}
.gap-x-4 {
  -moz-column-gap: 16px;
       column-gap: 16px;
}
.gap-y-0\\.5 {
  row-gap: 2px;
}
.gap-y-1 {
  row-gap: 4px;
}
.gap-y-2 {
  row-gap: 8px;
}
.gap-y-4 {
  row-gap: 16px;
}
.space-y-1\\.5 > :not([hidden]) ~ :not([hidden]) {
  --tw-space-y-reverse: 0;
  margin-top: calc(6px * calc(1 - var(--tw-space-y-reverse)));
  margin-bottom: calc(6px * var(--tw-space-y-reverse));
}
.divide-y > :not([hidden]) ~ :not([hidden]) {
  --tw-divide-y-reverse: 0;
  border-top-width: calc(1px * calc(1 - var(--tw-divide-y-reverse)));
  border-bottom-width: calc(1px * var(--tw-divide-y-reverse));
}
.divide-zinc-800 > :not([hidden]) ~ :not([hidden]) {
  --tw-divide-opacity: 1;
  border-color: rgb(39 39 42 / var(--tw-divide-opacity, 1));
}
.place-self-center {
  place-self: center;
}
.self-end {
  align-self: flex-end;
}
.overflow-auto {
  overflow: auto;
}
.overflow-hidden {
  overflow: hidden;
}
.\\!overflow-visible {
  overflow: visible !important;
}
.overflow-x-auto {
  overflow-x: auto;
}
.overflow-y-auto {
  overflow-y: auto;
}
.overflow-x-hidden {
  overflow-x: hidden;
}
.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.whitespace-nowrap {
  white-space: nowrap;
}
.whitespace-pre-wrap {
  white-space: pre-wrap;
}
.text-wrap {
  text-wrap: wrap;
}
.break-words {
  overflow-wrap: break-word;
}
.break-all {
  word-break: break-all;
}
.rounded {
  border-radius: 4px;
}
.rounded-full {
  border-radius: 9999px;
}
.rounded-lg {
  border-radius: 8px;
}
.rounded-md {
  border-radius: 6px;
}
.rounded-sm {
  border-radius: 2px;
}
.rounded-l-md {
  border-top-left-radius: 6px;
  border-bottom-left-radius: 6px;
}
.rounded-l-sm {
  border-top-left-radius: 2px;
  border-bottom-left-radius: 2px;
}
.rounded-r-md {
  border-top-right-radius: 6px;
  border-bottom-right-radius: 6px;
}
.rounded-r-sm {
  border-top-right-radius: 2px;
  border-bottom-right-radius: 2px;
}
.rounded-t-lg {
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
}
.rounded-t-sm {
  border-top-left-radius: 2px;
  border-top-right-radius: 2px;
}
.rounded-bl-lg {
  border-bottom-left-radius: 8px;
}
.rounded-br-lg {
  border-bottom-right-radius: 8px;
}
.rounded-tl-lg {
  border-top-left-radius: 8px;
}
.rounded-tr-lg {
  border-top-right-radius: 8px;
}
.border {
  border-width: 1px;
}
.border-4 {
  border-width: 4px;
}
.border-b {
  border-bottom-width: 1px;
}
.border-l {
  border-left-width: 1px;
}
.border-l-0 {
  border-left-width: 0px;
}
.border-l-1 {
  border-left-width: 1px;
}
.border-r {
  border-right-width: 1px;
}
.border-t {
  border-top-width: 1px;
}
.border-none {
  border-style: none;
}
.\\!border-red-500 {
  --tw-border-opacity: 1 !important;
  border-color: rgb(239 68 68 / var(--tw-border-opacity, 1)) !important;
}
.border-\\[\\#1e1e1e\\] {
  --tw-border-opacity: 1;
  border-color: rgb(30 30 30 / var(--tw-border-opacity, 1));
}
.border-\\[\\#222\\] {
  --tw-border-opacity: 1;
  border-color: rgb(34 34 34 / var(--tw-border-opacity, 1));
}
.border-\\[\\#27272A\\] {
  --tw-border-opacity: 1;
  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));
}
.border-\\[\\#333\\] {
  --tw-border-opacity: 1;
  border-color: rgb(51 51 51 / var(--tw-border-opacity, 1));
}
.border-transparent {
  border-color: transparent;
}
.border-zinc-800 {
  --tw-border-opacity: 1;
  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));
}
.bg-\\[\\#0A0A0A\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(10 10 10 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#141414\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(20 20 20 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#18181B\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(24 24 27 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#18181B\\]\\/50 {
  background-color: rgb(24 24 27 / 0.5);
}
.bg-\\[\\#1D3A66\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(29 58 102 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#1E1E1E\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(30 30 30 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#1a2a1a\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(26 42 26 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#1e1e1e\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(30 30 30 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#214379d4\\] {
  background-color: #214379d4;
}
.bg-\\[\\#27272A\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(39 39 42 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#2a1515\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(42 21 21 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#412162\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(65 33 98 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#44444a\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(68 68 74 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#4b4b4b\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(75 75 75 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#5f3f9a\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(95 63 154 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#5f3f9a\\]\\/40 {
  background-color: rgb(95 63 154 / 0.4);
}
.bg-\\[\\#6a369e\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(106 54 158 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#7521c8\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(117 33 200 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#8e61e3\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(142 97 227 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#EFD81A\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(239 216 26 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#b77116\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(183 113 22 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#b94040\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(185 64 64 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#d36cff\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(211 108 255 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#efd81a6b\\] {
  background-color: #efd81a6b;
}
.bg-black {
  --tw-bg-opacity: 1;
  background-color: rgb(0 0 0 / var(--tw-bg-opacity, 1));
}
.bg-black\\/40 {
  background-color: rgb(0 0 0 / 0.4);
}
.bg-gray-200 {
  --tw-bg-opacity: 1;
  background-color: rgb(229 231 235 / var(--tw-bg-opacity, 1));
}
.bg-green-500\\/50 {
  background-color: rgb(34 197 94 / 0.5);
}
.bg-green-500\\/60 {
  background-color: rgb(34 197 94 / 0.6);
}
.bg-neutral-700 {
  --tw-bg-opacity: 1;
  background-color: rgb(64 64 64 / var(--tw-bg-opacity, 1));
}
.bg-purple-500 {
  --tw-bg-opacity: 1;
  background-color: rgb(168 85 247 / var(--tw-bg-opacity, 1));
}
.bg-purple-500\\/90 {
  background-color: rgb(168 85 247 / 0.9);
}
.bg-purple-800 {
  --tw-bg-opacity: 1;
  background-color: rgb(107 33 168 / var(--tw-bg-opacity, 1));
}
.bg-red-500 {
  --tw-bg-opacity: 1;
  background-color: rgb(239 68 68 / var(--tw-bg-opacity, 1));
}
.bg-red-500\\/90 {
  background-color: rgb(239 68 68 / 0.9);
}
.bg-red-950\\/50 {
  background-color: rgb(69 10 10 / 0.5);
}
.bg-transparent {
  background-color: transparent;
}
.bg-white {
  --tw-bg-opacity: 1;
  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));
}
.bg-yellow-300 {
  --tw-bg-opacity: 1;
  background-color: rgb(253 224 71 / var(--tw-bg-opacity, 1));
}
.bg-zinc-800 {
  --tw-bg-opacity: 1;
  background-color: rgb(39 39 42 / var(--tw-bg-opacity, 1));
}
.bg-zinc-900\\/30 {
  background-color: rgb(24 24 27 / 0.3);
}
.bg-zinc-900\\/50 {
  background-color: rgb(24 24 27 / 0.5);
}
.p-0 {
  padding: 0px;
}
.p-1 {
  padding: 4px;
}
.p-2 {
  padding: 8px;
}
.p-3 {
  padding: 12px;
}
.p-4 {
  padding: 16px;
}
.p-5 {
  padding: 20px;
}
.p-6 {
  padding: 24px;
}
.px-1 {
  padding-left: 4px;
  padding-right: 4px;
}
.px-1\\.5 {
  padding-left: 6px;
  padding-right: 6px;
}
.px-2 {
  padding-left: 8px;
  padding-right: 8px;
}
.px-2\\.5 {
  padding-left: 10px;
  padding-right: 10px;
}
.px-3 {
  padding-left: 12px;
  padding-right: 12px;
}
.px-4 {
  padding-left: 16px;
  padding-right: 16px;
}
.py-0\\.5 {
  padding-top: 2px;
  padding-bottom: 2px;
}
.py-1 {
  padding-top: 4px;
  padding-bottom: 4px;
}
.py-1\\.5 {
  padding-top: 6px;
  padding-bottom: 6px;
}
.py-2 {
  padding-top: 8px;
  padding-bottom: 8px;
}
.py-3 {
  padding-top: 12px;
  padding-bottom: 12px;
}
.py-4 {
  padding-top: 16px;
  padding-bottom: 16px;
}
.py-\\[1px\\] {
  padding-top: 1px;
  padding-bottom: 1px;
}
.py-\\[3px\\] {
  padding-top: 3px;
  padding-bottom: 3px;
}
.py-\\[5px\\] {
  padding-top: 5px;
  padding-bottom: 5px;
}
.pb-2 {
  padding-bottom: 8px;
}
.pl-1 {
  padding-left: 4px;
}
.pl-2 {
  padding-left: 8px;
}
.pl-2\\.5 {
  padding-left: 10px;
}
.pl-3 {
  padding-left: 12px;
}
.pl-5 {
  padding-left: 20px;
}
.pl-6 {
  padding-left: 24px;
}
.pr-1 {
  padding-right: 4px;
}
.pr-1\\.5 {
  padding-right: 6px;
}
.pr-2 {
  padding-right: 8px;
}
.pr-2\\.5 {
  padding-right: 10px;
}
.pt-0 {
  padding-top: 0px;
}
.pt-2 {
  padding-top: 8px;
}
.pt-5 {
  padding-top: 20px;
}
.text-left {
  text-align: left;
}
.font-mono {
  font-family: Menlo, Consolas, Monaco, Liberation Mono, Lucida Console, monospace;
}
.text-\\[10px\\] {
  font-size: 10px;
}
.text-\\[11px\\] {
  font-size: 11px;
}
.text-\\[13px\\] {
  font-size: 13px;
}
.text-\\[14px\\] {
  font-size: 14px;
}
.text-\\[17px\\] {
  font-size: 17px;
}
.text-\\[8px\\] {
  font-size: 8px;
}
.text-sm {
  font-size: 14px;
  line-height: 20px;
}
.text-xs {
  font-size: 12px;
  line-height: 16px;
}
.font-bold {
  font-weight: 700;
}
.font-medium {
  font-weight: 500;
}
.font-semibold {
  font-weight: 600;
}
.uppercase {
  text-transform: uppercase;
}
.lowercase {
  text-transform: lowercase;
}
.capitalize {
  text-transform: capitalize;
}
.italic {
  font-style: italic;
}
.leading-6 {
  line-height: 24px;
}
.leading-none {
  line-height: 1;
}
.tracking-wide {
  letter-spacing: 0.025em;
}
.text-\\[\\#4ade80\\] {
  --tw-text-opacity: 1;
  color: rgb(74 222 128 / var(--tw-text-opacity, 1));
}
.text-\\[\\#5a5a5a\\] {
  --tw-text-opacity: 1;
  color: rgb(90 90 90 / var(--tw-text-opacity, 1));
}
.text-\\[\\#65656D\\] {
  --tw-text-opacity: 1;
  color: rgb(101 101 109 / var(--tw-text-opacity, 1));
}
.text-\\[\\#666\\] {
  --tw-text-opacity: 1;
  color: rgb(102 102 102 / var(--tw-text-opacity, 1));
}
.text-\\[\\#6E6E77\\] {
  --tw-text-opacity: 1;
  color: rgb(110 110 119 / var(--tw-text-opacity, 1));
}
.text-\\[\\#6F6F78\\] {
  --tw-text-opacity: 1;
  color: rgb(111 111 120 / var(--tw-text-opacity, 1));
}
.text-\\[\\#7346a0\\] {
  --tw-text-opacity: 1;
  color: rgb(115 70 160 / var(--tw-text-opacity, 1));
}
.text-\\[\\#737373\\] {
  --tw-text-opacity: 1;
  color: rgb(115 115 115 / var(--tw-text-opacity, 1));
}
.text-\\[\\#888\\] {
  --tw-text-opacity: 1;
  color: rgb(136 136 136 / var(--tw-text-opacity, 1));
}
.text-\\[\\#8E61E3\\] {
  --tw-text-opacity: 1;
  color: rgb(142 97 227 / var(--tw-text-opacity, 1));
}
.text-\\[\\#999\\] {
  --tw-text-opacity: 1;
  color: rgb(153 153 153 / var(--tw-text-opacity, 1));
}
.text-\\[\\#A1A1AA\\] {
  --tw-text-opacity: 1;
  color: rgb(161 161 170 / var(--tw-text-opacity, 1));
}
.text-\\[\\#A855F7\\] {
  --tw-text-opacity: 1;
  color: rgb(168 85 247 / var(--tw-text-opacity, 1));
}
.text-\\[\\#E4E4E7\\] {
  --tw-text-opacity: 1;
  color: rgb(228 228 231 / var(--tw-text-opacity, 1));
}
.text-\\[\\#d36cff\\] {
  --tw-text-opacity: 1;
  color: rgb(211 108 255 / var(--tw-text-opacity, 1));
}
.text-\\[\\#f87171\\] {
  --tw-text-opacity: 1;
  color: rgb(248 113 113 / var(--tw-text-opacity, 1));
}
.text-black {
  --tw-text-opacity: 1;
  color: rgb(0 0 0 / var(--tw-text-opacity, 1));
}
.text-gray-100 {
  --tw-text-opacity: 1;
  color: rgb(243 244 246 / var(--tw-text-opacity, 1));
}
.text-gray-300 {
  --tw-text-opacity: 1;
  color: rgb(209 213 219 / var(--tw-text-opacity, 1));
}
.text-gray-400 {
  --tw-text-opacity: 1;
  color: rgb(156 163 175 / var(--tw-text-opacity, 1));
}
.text-gray-500 {
  --tw-text-opacity: 1;
  color: rgb(107 114 128 / var(--tw-text-opacity, 1));
}
.text-green-500 {
  --tw-text-opacity: 1;
  color: rgb(34 197 94 / var(--tw-text-opacity, 1));
}
.text-neutral-300 {
  --tw-text-opacity: 1;
  color: rgb(212 212 212 / var(--tw-text-opacity, 1));
}
.text-neutral-400 {
  --tw-text-opacity: 1;
  color: rgb(163 163 163 / var(--tw-text-opacity, 1));
}
.text-neutral-500 {
  --tw-text-opacity: 1;
  color: rgb(115 115 115 / var(--tw-text-opacity, 1));
}
.text-purple-400 {
  --tw-text-opacity: 1;
  color: rgb(192 132 252 / var(--tw-text-opacity, 1));
}
.text-red-300 {
  --tw-text-opacity: 1;
  color: rgb(252 165 165 / var(--tw-text-opacity, 1));
}
.text-red-400 {
  --tw-text-opacity: 1;
  color: rgb(248 113 113 / var(--tw-text-opacity, 1));
}
.text-red-500 {
  --tw-text-opacity: 1;
  color: rgb(239 68 68 / var(--tw-text-opacity, 1));
}
.text-white {
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
}
.text-white\\/30 {
  color: rgb(255 255 255 / 0.3);
}
.text-white\\/70 {
  color: rgb(255 255 255 / 0.7);
}
.text-yellow-300 {
  --tw-text-opacity: 1;
  color: rgb(253 224 71 / var(--tw-text-opacity, 1));
}
.text-yellow-500 {
  --tw-text-opacity: 1;
  color: rgb(234 179 8 / var(--tw-text-opacity, 1));
}
.text-zinc-200 {
  --tw-text-opacity: 1;
  color: rgb(228 228 231 / var(--tw-text-opacity, 1));
}
.text-zinc-400 {
  --tw-text-opacity: 1;
  color: rgb(161 161 170 / var(--tw-text-opacity, 1));
}
.text-zinc-500 {
  --tw-text-opacity: 1;
  color: rgb(113 113 122 / var(--tw-text-opacity, 1));
}
.text-zinc-600 {
  --tw-text-opacity: 1;
  color: rgb(82 82 91 / var(--tw-text-opacity, 1));
}
.opacity-0 {
  opacity: 0;
}
.opacity-100 {
  opacity: 1;
}
.opacity-50 {
  opacity: 0.5;
}
.shadow-lg {
  --tw-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
}
.outline {
  outline-style: solid;
}
.ring-1 {
  --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);
  --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);
  box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000);
}
.ring-white\\/\\[0\\.08\\] {
  --tw-ring-color: rgb(255 255 255 / 0.08);
}
.blur {
  --tw-blur: blur(8px);
  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow);
}
.\\!filter {
  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow) !important;
}
.filter {
  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow);
}
.backdrop-blur-sm {
  --tw-backdrop-blur: blur(4px);
  -webkit-backdrop-filter: var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);
  backdrop-filter: var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);
}
.transition {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, -webkit-backdrop-filter;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter, -webkit-backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.transition-\\[border-radius\\] {
  transition-property: border-radius;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.transition-\\[color\\2c transform\\] {
  transition-property: color,transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.transition-\\[max-height\\] {
  transition-property: max-height;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.transition-\\[opacity\\] {
  transition-property: opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.transition-colors {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.transition-none {
  transition-property: none;
}
.transition-opacity {
  transition-property: opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.transition-transform {
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.delay-0 {
  transition-delay: 0s;
}
.delay-150 {
  transition-delay: 150ms;
}
.delay-300 {
  transition-delay: 300ms;
}
.\\!duration-0 {
  transition-duration: 0s !important;
}
.duration-0 {
  transition-duration: 0s;
}
.duration-200 {
  transition-duration: 200ms;
}
.duration-300 {
  transition-duration: 300ms;
}
.ease-\\[cubic-bezier\\(0\\.23\\2c 1\\2c 0\\.32\\2c 1\\)\\] {
  transition-timing-function: cubic-bezier(0.23,1,0.32,1);
}
.ease-\\[cubic-bezier\\(0\\.25\\2c 0\\.1\\2c 0\\.25\\2c 1\\)\\] {
  transition-timing-function: cubic-bezier(0.25,0.1,0.25,1);
}
.ease-in-out {
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
.ease-out {
  transition-timing-function: cubic-bezier(0, 0, 0.2, 1);
}
.will-change-transform {
  will-change: transform;
}
.animation-duration-300 {
  animation-duration: .3s;
}
.animation-delay-300 {
  animation-delay: .3s;
}
.\\[touch-action\\:none\\] {
  touch-action: none;
}

* {
  outline: none !important;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  backface-visibility: hidden;

  /* WebKit (Chrome, Safari, Edge) specific scrollbar styles */
  &::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }

  &::-webkit-scrollbar-track {
    border-radius: 10px;
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.3);
  }

  &::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.4);
  }

  &::-webkit-scrollbar-corner {
    background: transparent;
  }
}

@-moz-document url-prefix() {
  * {
    scrollbar-width: thin;
    scrollbar-color: rgba(255, 255, 255, 0.4) transparent;
    scrollbar-width: 6px;
  }
}

button:hover {
  background-image: none;
}

button {
  outline: 2px solid transparent;
  outline-offset: 2px;
  border-style: none;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  transition-timing-function: linear;
  cursor: pointer;
}

input {
  border-style: none;
  background-color: transparent;
  background-image: none;
  outline: 2px solid transparent;
  outline-offset: 2px;
}

input::-moz-placeholder {
  font-size: 12px;
  line-height: 16px;
  font-style: italic;
  --tw-text-opacity: 1;
  color: rgb(115 115 115 / var(--tw-text-opacity, 1));
}

input::placeholder {
  font-size: 12px;
  line-height: 16px;
  font-style: italic;
  --tw-text-opacity: 1;
  color: rgb(115 115 115 / var(--tw-text-opacity, 1));
}

input:-moz-placeholder-shown {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

input:placeholder-shown {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

svg {
  height: auto;
  width: auto;
  pointer-events: none;
}

/*
  Using CSS content with data attributes is more performant than:
  1. React re-renders with JSX text content
  2. Direct DOM manipulation methods:
     - element.textContent (creates/updates text nodes, triggers repaint)
     - element.innerText (triggers reflow by computing styles & layout)
     - element.innerHTML (heavy parsing, triggers reflow, security risks)
  3. Multiple data attributes with complex CSS concatenation

  This approach:
  - Avoids React reconciliation
  - Uses browser's native CSS engine (optimized content updates)
  - Minimizes main thread work
  - Reduces DOM operations
  - Avoids forced reflows (layout recalculation)
  - Only triggers necessary repaints
  - Keeps pseudo-element updates in render layer
*/
.with-data-text {
  overflow: hidden;
  &::before {
    content: attr(data-text);
  }
  &::before {
    display: block;
  }
  &::before {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

#react-scan-toolbar {
  position: fixed;
  left: 0px;
  top: 0px;
  display: flex;
  flex-direction: column;
  --tw-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
  font-family: Menlo, Consolas, Monaco, Liberation Mono, Lucida Console, monospace;
  font-size: 13px;
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
  --tw-bg-opacity: 1;
  background-color: rgb(0 0 0 / var(--tw-bg-opacity, 1));
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
  cursor: move;
  opacity: 0;
  z-index: 2147483678;
}

@keyframes fadeIn {

  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
}

#react-scan-toolbar {
  animation: fadeIn ease-in forwards;
  animation-duration: .3s;
  animation-delay: .3s;
  --tw-shadow: 0 4px 12px rgba(0,0,0,0.2);
  --tw-shadow-colored: 0 4px 12px var(--tw-shadow-color);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
  place-self: start;

  /* [CURSOR GENERATED] Anti-blur fixes:
   * We removed will-change-transform and replaced it with these properties
   * because will-change was causing stacking context issues and inconsistent
   * text rendering. The new properties work together to force proper
   * GPU acceleration without z-index side effects:
   */
  transform: translate3d(
    0,
    0,
    0
  ); /* Forces GPU acceleration without causing stacking issues */
  backface-visibility: hidden; /* Prevents blurry text during transforms */
  perspective: 1000; /* Creates proper 3D context for crisp text */ /* Ensures consistent text rendering across browsers */
  transform-style: preserve-3d;
}

.button {
  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  &:active {
    background: rgba(255, 255, 255, 0.15);
  }
}

.resize-line-wrapper {
  position: absolute;
  overflow: hidden;
}

.resize-line {
  position: absolute;
  inset: 0px;
  overflow: hidden;
  --tw-bg-opacity: 1;
  background-color: rgb(0 0 0 / var(--tw-bg-opacity, 1));
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;

  svg {
    position: absolute;
  }

  svg {
    top: 50%;
  }

  svg {
    left: 50%;
  }

  svg {
    --tw-translate-x: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  svg {
    --tw-translate-y: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }
}

.resize-right,
.resize-left {
  top: 0px;
  bottom: 0px;
  width: 24px;
  cursor: ew-resize;

  .resize-line-wrapper {
    top: 0px;
    bottom: 0px;
  }

  .resize-line-wrapper {
    width: 50%;
  }

  &:hover {
    .resize-line {
      --tw-translate-x: 0px;
      transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
    }
  }
}
.resize-right {
  right: 0px;
  --tw-translate-x: 50%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));

  .resize-line-wrapper {
    right: 0px;
  }
  .resize-line {
    border-top-right-radius: 8px;
    border-bottom-right-radius: 8px;
  }
  .resize-line {
    --tw-translate-x: -100%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }
}

.resize-left {
  left: 0px;
  --tw-translate-x: -50%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));

  .resize-line-wrapper {
    left: 0px;
  }
  .resize-line {
    border-top-left-radius: 8px;
    border-bottom-left-radius: 8px;
  }
  .resize-line {
    --tw-translate-x: 100%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }
}

.resize-top,
.resize-bottom {
  left: 0px;
  right: 0px;
  height: 24px;
  cursor: ns-resize;

  .resize-line-wrapper {
    left: 0px;
    right: 0px;
  }

  .resize-line-wrapper {
    height: 50%;
  }

  &:hover {
    .resize-line {
      --tw-translate-y: 0px;
      transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
    }
  }
}
.resize-top {
  top: 0px;
  --tw-translate-y: -50%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));

  .resize-line-wrapper {
    top: 0px;
  }
  .resize-line {
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
  }
  .resize-line {
    --tw-translate-y: 100%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }
}

.resize-bottom {
  bottom: 0px;
  --tw-translate-y: 50%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));

  .resize-line-wrapper {
    bottom: 0px;
  }
  .resize-line {
    border-bottom-right-radius: 8px;
    border-bottom-left-radius: 8px;
  }
  .resize-line {
    --tw-translate-y: -100%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }
}

.react-scan-header {
  display: flex;
  align-items: center;
  -moz-column-gap: 8px;
       column-gap: 8px;
  padding-left: 12px;
  padding-right: 8px;
  min-height: 36px;
  border-bottom-width: 1px;
  --tw-border-opacity: 1;
  border-color: rgb(34 34 34 / var(--tw-border-opacity, 1));
  overflow: hidden;
  white-space: nowrap;
}

.react-scan-replay-button,
.react-scan-close-button {
  display: flex;
  align-items: center;
  padding: 4px;
  min-width: -moz-fit-content;
  min-width: fit-content;
  border-radius: 4px;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}

.react-scan-replay-button {
  position: relative;
  overflow: hidden;
  background-color: rgb(168 85 247 / 0.5) !important;

  &:hover {
    background-color: rgb(168 85 247 / 0.25);
  }

  &.disabled {
    opacity: 0.5;
  }

  &.disabled {
    pointer-events: none;
  }

  &:before {
    content: "";
  }

  &:before {
    position: absolute;
  }

  &:before {
    inset: 0px;
  }

  &:before {
    --tw-translate-x: -100%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  &:before {
    animation: shimmer 2s infinite;
    background: linear-gradient(
      to right,
      transparent,
      rgba(142, 97, 227, 0.3),
      transparent
    );
  }
}

.react-scan-close-button {
  background-color: rgb(255 255 255 / 0.1);

  &:hover {
    background-color: rgb(255 255 255 / 0.15);
  }
}

@keyframes shimmer {
  100% {
    --tw-translate-x: 100%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }
}

.react-section-header {
  position: sticky;
  z-index: 100;
  display: flex;
  align-items: center;
  -moz-column-gap: 8px;
       column-gap: 8px;
  padding-left: 12px;
  padding-right: 12px;
  height: 28px;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  --tw-text-opacity: 1;
  color: rgb(136 136 136 / var(--tw-text-opacity, 1));
  border-bottom-width: 1px;
  --tw-border-opacity: 1;
  border-color: rgb(34 34 34 / var(--tw-border-opacity, 1));
  --tw-bg-opacity: 1;
  background-color: rgb(10 10 10 / var(--tw-bg-opacity, 1));
}

.react-scan-section {
  display: flex;
  flex-direction: column;
  padding-left: 8px;
  padding-right: 8px;
  --tw-text-opacity: 1;
  color: rgb(136 136 136 / var(--tw-text-opacity, 1));
}

.react-scan-section::before {
  --tw-text-opacity: 1;
  color: rgb(107 114 128 / var(--tw-text-opacity, 1));
  --tw-content: attr(data-section);
  content: var(--tw-content);
}

.react-scan-section {
  font-size: 12px;
  line-height: 16px;

  > .react-scan-property {
    margin-left: -14px;
  }
}

.react-scan-property {
  position: relative;
  display: flex;
  flex-direction: column;
  padding-left: 32px;
  border-left-width: 1px;
  border-color: transparent;
  overflow: hidden;
}

.react-scan-property-content {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  min-height: 28px;
  max-width: 100%;
  overflow: hidden;
}

.react-scan-string {
  color: #9ecbff;
}

.react-scan-number {
  color: #79c7ff;
}

.react-scan-boolean {
  color: #56b6c2;
}

.react-scan-key {
  width: -moz-fit-content;
  width: fit-content;
  max-width: 240px;
  white-space: nowrap;
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
}

.react-scan-input {
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
  --tw-bg-opacity: 1;
  background-color: rgb(0 0 0 / var(--tw-bg-opacity, 1));
}

@keyframes blink {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}

.react-scan-arrow {
  position: absolute;
  top: 0px;
  left: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  height: 28px;
  width: 24px;
  --tw-translate-x: -100%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  z-index: 10;

  > svg {
    transition-property: transform;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }
}

.react-scan-expandable {
  display: grid;
  grid-template-rows: 0fr;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 75ms;

  &.react-scan-expanded {
    grid-template-rows: 1fr;
  }

  &.react-scan-expanded {
    transition-duration: 100ms;
  }
}

.react-scan-nested {
  position: relative;
  overflow: hidden;

  &:before {
    content: "";
  }

  &:before {
    position: absolute;
  }

  &:before {
    top: 0px;
  }

  &:before {
    left: 0px;
  }

  &:before {
    height: 100%;
  }

  &:before {
    width: 1px;
  }

  &:before {
    background-color: rgb(107 114 128 / 0.3);
  }
}

.react-scan-settings {
  position: absolute;
  inset: 0px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 8px;
  padding-bottom: 8px;
  padding-left: 16px;
  padding-right: 16px;
  --tw-text-opacity: 1;
  color: rgb(136 136 136 / var(--tw-text-opacity, 1));

  > div {
    display: flex;
  }

  > div {
    align-items: center;
  }

  > div {
    justify-content: space-between;
  }

  > div {
    transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }

  > div {
    transition-duration: 300ms;
  }
}

.react-scan-preview-line {
  position: relative;
  display: flex;
  min-height: 28px;
  align-items: center;
  -moz-column-gap: 8px;
       column-gap: 8px;
}

.react-scan-flash-overlay {
  position: absolute;
  inset: 0px;
  opacity: 0;
  z-index: 50;
  pointer-events: none;
  transition-property: opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  mix-blend-mode: multiply;
  background-color: rgb(168 85 247 / 0.9);
}

.react-scan-toggle {
  position: relative;
  display: inline-flex;
  height: 24px;
  width: 40px;

  input {
    position: absolute;
  }

  input {
    inset: 0px;
  }

  input {
    z-index: 20;
  }

  input {
    opacity: 0;
  }

  input {
    cursor: pointer;
  }

  input {
    height: 100%;
  }

  input {
    width: 100%;
  }

  input:checked {
    + div {
      --tw-bg-opacity: 1;
      background-color: rgb(95 63 154 / var(--tw-bg-opacity, 1));
    }
    + div {

      &::before {
        --tw-translate-x: 100%;
        transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
      }

      &::before {
        left: auto;
      }

      &::before {
        --tw-border-opacity: 1;
        border-color: rgb(95 63 154 / var(--tw-border-opacity, 1));
      }
    }
  }

  > div {
    position: absolute;
  }

  > div {
    inset: 4px;
  }

  > div {
    --tw-bg-opacity: 1;
    background-color: rgb(64 64 64 / var(--tw-bg-opacity, 1));
  }

  > div {
    border-radius: 9999px;
  }

  > div {
    pointer-events: none;
  }

  > div {
    transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }

  > div {
    transition-duration: 300ms;
  }

  > div {

    &:before {
      --tw-content: '';
      content: var(--tw-content);
    }

    &:before {
      position: absolute;
    }

    &:before {
      top: 50%;
    }

    &:before {
      left: 0px;
    }

    &:before {
      --tw-translate-y: -50%;
      transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
    }

    &:before {
      height: 16px;
    }

    &:before {
      width: 16px;
    }

    &:before {
      --tw-bg-opacity: 1;
      background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));
    }

    &:before {
      border-width: 2px;
    }

    &:before {
      --tw-border-opacity: 1;
      border-color: rgb(64 64 64 / var(--tw-border-opacity, 1));
    }

    &:before {
      border-radius: 9999px;
    }

    &:before {
      --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
      --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);
      box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
    }

    &:before {
      transition-property: all;
      transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
      transition-duration: 150ms;
    }

    &:before {
      transition-duration: 300ms;
    }
  }
}

.react-scan-flash-active {
  opacity: 0.4;
  transition-property: opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}

.react-scan-inspector-overlay {
  display: flex;
  flex-direction: column;
  opacity: 0;
  transition-property: opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;

  &.fade-out {
    opacity: 0;
  }

  &.fade-in {
    opacity: 1;
  }
}

.react-scan-what-changed {
  ul {
    list-style-type: disc;
  }
  ul {
    padding-left: 16px;
  }

  li {
    white-space: nowrap;
  }

  li {
    > div {
      display: flex;
    }
    > div {
      align-items: center;
    }
    > div {
      justify-content: space-between;
    }
    > div {
      -moz-column-gap: 8px;
           column-gap: 8px;
    }
  }
}

.count-badge {
  display: flex;
  align-items: center;
  -moz-column-gap: 8px;
       column-gap: 8px;
  padding-left: 6px;
  padding-right: 6px;
  padding-top: 2px;
  padding-bottom: 2px;
  border-radius: 4px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  --tw-numeric-spacing: tabular-nums;
  font-variant-numeric: var(--tw-ordinal) var(--tw-slashed-zero) var(--tw-numeric-figure) var(--tw-numeric-spacing) var(--tw-numeric-fraction);
  --tw-text-opacity: 1;
  color: rgb(168 85 247 / var(--tw-text-opacity, 1));
  background-color: rgb(168 85 247 / 0.1);
  transform-origin: center;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-delay: 150ms;
  transition-duration: 300ms;
}

@keyframes countFlash {

  0% {
    background-color: rgba(168, 85, 247, 0.3);
    transform: scale(1.05);
  }

  100% {
    background-color: rgba(168, 85, 247, 0.1);
    transform: scale(1);
  }
}

.count-flash {
  animation: countFlash .3s ease-out forwards;
}

@keyframes countFlashShake {

  0% {
    transform: translateX(0);
  }

  25% {
    transform: translateX(-5px);
  }

  50% {
    transform: translateX(5px) scale(1.1);
  }

  75% {
    transform: translateX(-5px);
  }

  100% {
    transform: translateX(0);
  }
}

.count-flash-white {
  animation: countFlashShake .3s ease-out forwards;
  transition-delay: 500ms !important;
}

.change-scope {
  display: flex;
  align-items: center;
  -moz-column-gap: 4px;
       column-gap: 4px;
  --tw-text-opacity: 1;
  color: rgb(102 102 102 / var(--tw-text-opacity, 1));
  font-size: 12px;
  line-height: 16px;
  font-family: Menlo, Consolas, Monaco, Liberation Mono, Lucida Console, monospace;

  > div {
    padding-left: 6px;
    padding-right: 6px;
  }

  > div {
    padding-top: 2px;
    padding-bottom: 2px;
  }

  > div {
    transform-origin: center;
  }

  > div {
    border-radius: 4px;
  }

  > div {
    font-size: 12px;
    line-height: 16px;
  }

  > div {
    font-weight: 500;
  }

  > div {
    --tw-numeric-spacing: tabular-nums;
    font-variant-numeric: var(--tw-ordinal) var(--tw-slashed-zero) var(--tw-numeric-figure) var(--tw-numeric-spacing) var(--tw-numeric-fraction);
  }

  > div {
    transform-origin: center;
  }

  > div {
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }

  > div {
    transition-delay: 150ms;
  }

  > div {
    transition-duration: 300ms;
  }

  > div {

    &[data-flash="true"] {
      background-color: rgb(168 85 247 / 0.1);
    }

    &[data-flash="true"] {
      --tw-text-opacity: 1;
      color: rgb(168 85 247 / var(--tw-text-opacity, 1));
    }
  }
}

.react-scan-slider {
  position: relative;
  min-height: 24px;

  > input {
    position: absolute;
  }

  > input {
    inset: 0px;
  }

  > input {
    opacity: 0;
  }

  &:before {
    --tw-content: '';
    content: var(--tw-content);
  }

  &:before {
    position: absolute;
  }

  &:before {
    left: 0px;
    right: 0px;
  }

  &:before {
    top: 50%;
  }

  &:before {
    --tw-translate-y: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  &:before {
    height: 6px;
  }

  &:before {
    background-color: rgb(142 97 227 / 0.4);
  }

  &:before {
    border-radius: 8px;
  }

  &:before {
    pointer-events: none;
  }

  &:after {
    --tw-content: '';
    content: var(--tw-content);
  }

  &:after {
    position: absolute;
  }

  &:after {
    left: 0px;
    right: 0px;
  }

  &:after {
    top: -8px;
    bottom: -8px;
  }

  &:after {
    z-index: -10;
  }

  span {
    position: absolute;
  }

  span {
    left: 0px;
  }

  span {
    top: 50%;
  }

  span {
    --tw-translate-y: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  span {
    height: 10px;
  }

  span {
    width: 10px;
  }

  span {
    border-radius: 8px;
  }

  span {
    --tw-bg-opacity: 1;
    background-color: rgb(142 97 227 / var(--tw-bg-opacity, 1));
  }

  span {
    pointer-events: none;
  }

  span {
    transition-property: transform;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }

  span {
    transition-duration: 75ms;
  }
}

.resize-v-line {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 4px;
  max-width: 4px;
  height: 100%;
  width: 100%;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;

  &:hover,
  &:active {
    > span {
      --tw-bg-opacity: 1;
      background-color: rgb(34 34 34 / var(--tw-bg-opacity, 1));
    }

    svg {
      opacity: 1;
    }
  }

  &::before {
    --tw-content: "";
    content: var(--tw-content);
  }

  &::before {
    position: absolute;
  }

  &::before {
    inset: 0px;
  }

  &::before {
    left: 50%;
  }

  &::before {
    --tw-translate-x: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  &::before {
    width: 1px;
  }

  &::before {
    --tw-bg-opacity: 1;
    background-color: rgb(34 34 34 / var(--tw-bg-opacity, 1));
  }

  &::before {
    transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }

  > span {
    position: absolute;
  }

  > span {
    left: 50%;
  }

  > span {
    top: 50%;
  }

  > span {
    --tw-translate-x: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  > span {
    --tw-translate-y: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  > span {
    height: 18px;
  }

  > span {
    width: 6px;
  }

  > span {
    border-radius: 4px;
  }

  > span {
    transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }

  svg {
    position: absolute;
  }

  svg {
    left: 50%;
  }

  svg {
    top: 50%;
  }

  svg {
    --tw-translate-x: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  svg {
    --tw-translate-y: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  svg {
    --tw-rotate: 90deg;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  svg {
    --tw-text-opacity: 1;
    color: rgb(163 163 163 / var(--tw-text-opacity, 1));
  }

  svg {
    opacity: 0;
  }

  svg {
    transition-property: opacity;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }

  svg {
    z-index: 50;
  }
}

.tree-node-search-highlight {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  span {
    padding-top: 1px;
    padding-bottom: 1px;
  }

  span {
    border-radius: 2px;
  }

  span {
    --tw-bg-opacity: 1;
    background-color: rgb(253 224 71 / var(--tw-bg-opacity, 1));
  }

  span {
    font-weight: 500;
  }

  span {
    --tw-text-opacity: 1;
    color: rgb(0 0 0 / var(--tw-text-opacity, 1));
  }

  .single {
    margin-right: 1px;
  }

  .single {
    padding-left: 2px;
    padding-right: 2px;
  }

  .regex {
    padding-left: 2px;
    padding-right: 2px;
  }

  .start {
    margin-left: 1px;
  }

  .start {
    border-top-left-radius: 2px;
    border-bottom-left-radius: 2px;
  }

  .end {
    margin-right: 1px;
  }

  .end {
    border-top-right-radius: 2px;
    border-bottom-right-radius: 2px;
  }

  .middle {
    margin-left: 1px;
    margin-right: 1px;
  }

  .middle {
    border-radius: 2px;
  }
}

.react-scan-toolbar-notification {
  position: absolute;
  left: 0px;
  right: 0px;
  display: flex;
  align-items: center;
  -moz-column-gap: 8px;
       column-gap: 8px;
  padding: 4px;
  padding-left: 8px;
  font-size: 10px;
  --tw-text-opacity: 1;
  color: rgb(212 212 212 / var(--tw-text-opacity, 1));
  background-color: rgb(0 0 0 / 0.9);
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;

  &:before {
    --tw-content: '';
    content: var(--tw-content);
  }

  &:before {
    position: absolute;
  }

  &:before {
    left: 0px;
    right: 0px;
  }

  &:before {
    --tw-bg-opacity: 1;
    background-color: rgb(0 0 0 / var(--tw-bg-opacity, 1));
  }

  &:before {
    height: 8px;
  }

  &.position-top {
    top: 100%;
  }

  &.position-top {
    --tw-translate-y: -100%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  &.position-top {
    border-bottom-right-radius: 8px;
    border-bottom-left-radius: 8px;
  }

  &.position-top {

    &::before {
      top: 0px;
    }

    &::before {
      --tw-translate-y: -100%;
      transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
    }
  }

  &.position-bottom {
    bottom: 100%;
  }

  &.position-bottom {
    --tw-translate-y: 100%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  &.position-bottom {
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
  }

  &.position-bottom {

    &::before {
      bottom: 0px;
    }

    &::before {
      --tw-translate-y: 100%;
      transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
    }
  }

  &.is-open {
    --tw-translate-y: 0px;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }
}

.react-scan-header-item {
  position: absolute;
  inset: 0px;
  --tw-translate-y: -200%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;

  &.is-visible {
    --tw-translate-y: 0px;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }
}

.react-scan-components-tree:has(.resize-v-line:hover, .resize-v-line:active)
  .tree {
  overflow: hidden;
}

.react-scan-expandable {
  display: grid;
  grid-template-rows: 0fr;
  overflow: hidden;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 75ms;
  transition-timing-function: ease-out;

  > * {
    min-height: 0;
  }

  &.react-scan-expanded {
    grid-template-rows: 1fr;
    transition-duration: 100ms;
  }
}

.after\\:absolute::after {
  content: var(--tw-content);
  position: absolute;
}

.after\\:inset-0::after {
  content: var(--tw-content);
  inset: 0px;
}

.after\\:left-1\\/2::after {
  content: var(--tw-content);
  left: 50%;
}

.after\\:top-\\[100\\%\\]::after {
  content: var(--tw-content);
  top: 100%;
}

.after\\:h-\\[6px\\]::after {
  content: var(--tw-content);
  height: 6px;
}

.after\\:w-\\[10px\\]::after {
  content: var(--tw-content);
  width: 10px;
}

.after\\:-translate-x-1\\/2::after {
  content: var(--tw-content);
  --tw-translate-x: -50%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

@keyframes fadeOut {

  0% {
    content: var(--tw-content);
    opacity: 1;
  }

  100% {
    content: var(--tw-content);
    opacity: 0;
  }
}

.after\\:animate-\\[fadeOut_1s_ease-out_forwards\\]::after {
  content: var(--tw-content);
  animation: fadeOut 1s ease-out forwards;
}

.after\\:border-l-\\[5px\\]::after {
  content: var(--tw-content);
  border-left-width: 5px;
}

.after\\:border-r-\\[5px\\]::after {
  content: var(--tw-content);
  border-right-width: 5px;
}

.after\\:border-t-\\[6px\\]::after {
  content: var(--tw-content);
  border-top-width: 6px;
}

.after\\:border-l-transparent::after {
  content: var(--tw-content);
  border-left-color: transparent;
}

.after\\:border-r-transparent::after {
  content: var(--tw-content);
  border-right-color: transparent;
}

.after\\:border-t-white::after {
  content: var(--tw-content);
  --tw-border-opacity: 1;
  border-top-color: rgb(255 255 255 / var(--tw-border-opacity, 1));
}

.after\\:bg-purple-500\\/30::after {
  content: var(--tw-content);
  background-color: rgb(168 85 247 / 0.3);
}

.after\\:content-\\[\\"\\"\\]::after {
  --tw-content: "";
  content: var(--tw-content);
}

.focus-within\\:border-\\[\\#454545\\]:focus-within {
  --tw-border-opacity: 1;
  border-color: rgb(69 69 69 / var(--tw-border-opacity, 1));
}

.hover\\:bg-\\[\\#0f0f0f\\]:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(15 15 15 / var(--tw-bg-opacity, 1));
}

.hover\\:bg-\\[\\#18181B\\]:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(24 24 27 / var(--tw-bg-opacity, 1));
}

.hover\\:bg-\\[\\#34343b\\]:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(52 52 59 / var(--tw-bg-opacity, 1));
}

.hover\\:bg-\\[\\#5f3f9a\\]\\/20:hover {
  background-color: rgb(95 63 154 / 0.2);
}

.hover\\:bg-\\[\\#5f3f9a\\]\\/40:hover {
  background-color: rgb(95 63 154 / 0.4);
}

.hover\\:bg-red-600:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(220 38 38 / var(--tw-bg-opacity, 1));
}

.hover\\:bg-zinc-700:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(63 63 70 / var(--tw-bg-opacity, 1));
}

.hover\\:bg-zinc-800\\/50:hover {
  background-color: rgb(39 39 42 / 0.5);
}

.hover\\:text-neutral-300:hover {
  --tw-text-opacity: 1;
  color: rgb(212 212 212 / var(--tw-text-opacity, 1));
}

.hover\\:text-white:hover {
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
}

.group:hover .group-hover\\:bg-\\[\\#21437982\\] {
  background-color: #21437982;
}

.group:hover .group-hover\\:bg-\\[\\#5b2d89\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(91 45 137 / var(--tw-bg-opacity, 1));
}

.group:hover .group-hover\\:bg-\\[\\#6a6a6a\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(106 106 106 / var(--tw-bg-opacity, 1));
}

.group:hover .group-hover\\:bg-\\[\\#efda1a2f\\] {
  background-color: #efda1a2f;
}

.group:hover .group-hover\\:opacity-100 {
  opacity: 1;
}

.peer\\/bottom:hover ~ .peer-hover\\/bottom\\:rounded-b-none {
  border-bottom-right-radius: 0px;
  border-bottom-left-radius: 0px;
}

.peer\\/left:hover ~ .peer-hover\\/left\\:rounded-l-none {
  border-top-left-radius: 0px;
  border-bottom-left-radius: 0px;
}

.peer\\/right:hover ~ .peer-hover\\/right\\:rounded-r-none {
  border-top-right-radius: 0px;
  border-bottom-right-radius: 0px;
}

.peer\\/top:hover ~ .peer-hover\\/top\\:rounded-t-none {
  border-top-left-radius: 0px;
  border-top-right-radius: 0px;
}
`,Uc=(e,t,n=t)=>{const[r,o]=U(e);return H(()=>{if(e===r)return;const i=setTimeout(()=>o(e),e?t:n);return()=>clearTimeout(i)},[e,t,n]),r},Yc=lt(()=>w("absolute inset-0 flex items-center gap-x-2","translate-y-0","transition-transform duration-300",Mn.value&&"-translate-y-[200%]")),Bc=()=>{const e=I(null),t=I(null),[n,r]=U(null);Lt(()=>{const i=E.inspectState.value;i.kind==="focused"&&r(i.fiber)}),Lt(()=>{const i=xe.value;jt(()=>{if(E.inspectState.value.kind!=="focused"||!e.current||!t.current)return;const{totalUpdates:s,currentIndex:l,updates:c,isVisible:d,windowOffset:p}=i,u=Math.max(0,s-1),h=d?`#${p+l} Re-render`:u>0?`×${u}`:"";let m;if(u>0&&l>=0&&l<c.length){const g=c[l]?.fiberInfo?.selfTime;m=g>0?g<.1-Number.EPSILON?"< 0.1ms":`${Number(g.toFixed(1))}ms`:void 0}e.current.dataset.text=h?` • ${h}`:"",t.current.dataset.text=m?` • ${m}`:""})});const o=Me(()=>{if(!n)return null;const{name:i,wrappers:s,wrapperTypes:l}=Ht(n),c=s.length?`${s.join("(")}(${i})${")".repeat(s.length)}`:i??"",d=l[0];return a("span",{title:c,className:"flex items-center gap-x-1",children:[i??"Unknown",a("span",{title:d?.title,className:"flex items-center gap-x-1 text-[10px] text-purple-400",children:!!d&&a(X,{children:[a("span",{className:w("rounded py-[1px] px-1","truncate",d.compiler&&"bg-purple-800 text-neutral-400",!d.compiler&&"bg-neutral-700 text-neutral-300",d.type==="memo"&&"bg-[#5f3f9a] text-white"),children:d.type},d.type),d.compiler&&a("span",{className:"text-yellow-300",children:"✨"})]})}),l.length>1&&a("span",{className:"text-[10px] text-neutral-400",children:["×",l.length-1]})]})},[n]);return a("div",{className:Yc,children:[o,a("div",{className:"flex items-center gap-x-2 mr-auto text-xs text-[#888]",children:[a("span",{ref:e,className:"with-data-text cursor-pointer !overflow-visible",title:"Click to toggle between rerenders and total renders"}),a("span",{ref:t,className:"with-data-text !overflow-visible"})]})]})},Vc=()=>{const e=Uc(E.inspectState.value.kind==="focused",150,0),t=()=>{Q.value={view:"none"},E.inspectState.value={kind:"inspect-off"}};if(Q.value.view!=="notifications")return a("div",{className:"react-scan-header",children:[a("div",{className:"relative flex-1 h-full",children:a("div",{className:w("react-scan-header-item is-visible",!e&&"!duration-0"),children:a(Bc,{})})}),a("button",{type:"button",title:"Close",className:"react-scan-close-button",onClick:t,children:a(oe,{name:"icon-close"})})]})},Xc=({className:e,...t})=>a("div",{className:w("react-scan-toggle",e),children:[a("input",{type:"checkbox",...t}),a("div",{})]}),qc=({fps:e})=>{const t=n=>n<30?"#EF4444":n<50?"#F59E0B":"rgb(214,132,245)";return a("div",{className:w("flex items-center gap-x-1 px-2 w-full","h-6","rounded-md","font-mono leading-none","bg-[#141414]","ring-1 ring-white/[0.08]"),children:[a("div",{style:{color:t(e)},className:"text-sm font-semibold tracking-wide transition-colors ease-in-out w-full flex justify-center items-center",children:e}),a("span",{className:"text-white/30 text-[11px] font-medium tracking-wide ml-auto min-w-fit",children:"FPS"})]})},Gc=()=>{const[e,t]=U(null);return H(()=>{const n=setInterval(()=>{t(di())},200);return()=>clearInterval(n)},[]),a("div",{className:w("flex items-center justify-end gap-x-2 px-1 ml-1 w-[72px]","whitespace-nowrap text-sm text-white"),children:e===null?a(X,{children:"️"}):a(qc,{fps:e})})};Ie&&(window.Cypress||navigator.webdriver);var Ee=()=>Ie?(window.reactScanIdCounter===void 0&&(window.reactScanIdCounter=0),`${++window.reactScanIdCounter}`):"0",Jc=!1,ln=e=>{if(Jc)throw new Error(e)},Ae=e=>e(),pe=class fi extends Array{constructor(t=25){super(),this.capacity=t}push(...t){const n=super.push(...t);for(;this.length>this.capacity;)this.shift();return n}static fromArray(t,n){const r=new fi(n);return r.push(...t),r}},Kc=class{constructor(e){this.subscribers=new Set,this.currentValue=e}subscribe(e){return this.subscribers.add(e),e(this.currentValue),()=>{this.subscribers.delete(e)}}setState(e){this.currentValue=e,this.subscribers.forEach(t=>t(e))}getCurrentState(){return this.currentValue}},gi=150,ta=new Kc(new pe(gi)),Fe=50,Zc=class{constructor(){this.channels={}}publish(e,t,n=!0){const r=this.channels[t];if(!r){if(!n)return;this.channels[t]={callbacks:new pe(Fe),state:new pe(Fe)},this.channels[t].state.push(e);return}r.state.push(e),r.callbacks.forEach(o=>o(e))}getAvailableChannels(){return pe.fromArray(Object.keys(this.channels),Fe)}subscribe(e,t,n=!1){const r=()=>(n||this.channels[e].state.forEach(i=>{t(i)}),()=>{const i=this.channels[e].callbacks.filter(s=>s!==t);this.channels[e].callbacks=pe.fromArray(i,Fe)}),o=this.channels[e];return o?(o.callbacks.push(t),r()):(this.channels[e]={callbacks:new pe(Fe),state:new pe(Fe)},this.channels[e].callbacks.push(t),r())}updateChannelState(e,t,n=!0){const r=this.channels[e];if(!r){if(!n)return;const o=new pe(Fe),i={callbacks:new pe(Fe),state:o};this.channels[e]=i,i.state=t(o);return}r.state=t(r.state)}getChannelState(e){return this.channels[e].state??new pe(Fe)}},Sn=new Zc,vi={skipProviders:!0,skipHocs:!0,skipContainers:!0,skipMinified:!0,skipUtilities:!0,skipBoundaries:!0},Nt={providers:[/Provider$/,/^Provider$/,/^Context$/],hocs:[/^with[A-Z]/,/^forward(?:Ref)?$/i,/^Forward(?:Ref)?\(/],containers:[/^(?:App)?Container$/,/^Root$/,/^ReactDev/],utilities:[/^Fragment$/,/^Suspense$/,/^ErrorBoundary$/,/^Portal$/,/^Consumer$/,/^Layout$/,/^Router/,/^Hydration/],boundaries:[/^Boundary$/,/Boundary$/,/^Provider$/,/Provider$/]},Qc=(e,t=vi)=>{const n=[];return t.skipProviders&&n.push(...Nt.providers),t.skipHocs&&n.push(...Nt.hocs),t.skipContainers&&n.push(...Nt.containers),t.skipUtilities&&n.push(...Nt.utilities),t.skipBoundaries&&n.push(...Nt.boundaries),!n.some(r=>r.test(e))},na=[/^[a-z]$/,/^[a-z][0-9]$/,/^_+$/,/^[A-Za-z][_$]$/,/^[a-z]{1,2}$/],ed=e=>{for(let i=0;i<na.length;i++)if(na[i].test(e))return!0;const t=!/[aeiou]/i.test(e),n=(e.match(/\d/g)?.length??0)>e.length/2,r=/^[a-z]+$/.test(e),o=/[$_]{2,}/.test(e);return Number(t)+Number(n)+Number(r)+Number(o)>=2},td=(e,t=vi)=>{if(!e)return[];if(!he(e.type))return[];const n=new Array;let r=e;for(;r.return;){const i=nd(r.type);i&&!ed(i)&&Qc(i,t)&&i.toLowerCase()!==i&&n.push(i),r=r.return}const o=new Array(n.length);for(let i=0;i<n.length;i++)o[i]=n[n.length-i-1];return o},nd=e=>{const t=he(e);return t?t.replace(/^(?:Memo|Forward(?:Ref)?|With.*?)\((?<inner>.*?)\)$/,"$<inner>"):""},rd=(e,t=()=>!0)=>{let n=e;for(;n;){const r=he(n.type);if(r&&t(r))return r;n=n.return}return null},ra,Cr="never-hidden",od=()=>{ra?.();const e=()=>{document.hidden&&(Cr=Date.now())};document.addEventListener("visibilitychange",e),ra=()=>{document.removeEventListener("visibilitychange",e)}},ad=e=>["pointerup","click"].includes(e)?"pointer":(e.includes("key"),["keydown","keyup"].includes(e)?"keyboard":null),Xn=null,id=e=>{od();const t=new Map,n=new Map,r=i=>{if(!i.interactionId)return;if(i.interactionId&&i.target&&!n.has(i.interactionId)&&n.set(i.interactionId,i.target),i.target){let l=i.target;for(;l;){if(l.id==="react-scan-toolbar-root"||l.id==="react-scan-root")return;l=l.parentElement}}const s=t.get(i.interactionId);if(s)i.duration>s.latency?(s.entries=[i],s.latency=i.duration):i.duration===s.latency&&i.startTime===s.entries[0].startTime&&s.entries.push(i);else{const l=ad(i.name);if(!l)return;const c={id:i.interactionId,latency:i.duration,entries:[i],target:i.target,type:l,startTime:i.startTime,endTime:Date.now(),processingStart:i.processingStart,processingEnd:i.processingEnd,duration:i.duration,inputDelay:i.processingStart-i.startTime,processingDuration:i.processingEnd-i.processingStart,presentationDelay:i.duration-(i.processingEnd-i.startTime),timestamp:Date.now(),timeSinceTabInactive:Cr==="never-hidden"?"never-hidden":Date.now()-Cr,visibilityState:document.visibilityState,timeOrigin:performance.timeOrigin,referrer:document.referrer};t.set(c.id,c),Xn||(Xn=requestAnimationFrame(()=>{requestAnimationFrame(()=>{e(t.get(c.id)),Xn=null})}))}},o=new PerformanceObserver(i=>{const s=i.getEntries();for(let l=0,c=s.length;l<c;l++){const d=s[l];r(d)}});try{o.observe({type:"event",buffered:!0,durationThreshold:16}),o.observe({type:"first-input",buffered:!0})}catch{}return()=>o.disconnect()},sd=()=>id(e=>{Sn.publish({kind:"entry-received",entry:e},"recording")}),cn=25,Oe=new pe(cn),ld=(e,t)=>{let n=null;for(const r of t){if(r.type!==e.type)continue;if(n===null){n=r;continue}const o=(i,s)=>Math.abs(i.startDateTime)-(s.startTime+s.timeOrigin);o(r,e)<o(n,e)&&(n=r)}return n},cd=e=>Sn.subscribe("recording",t=>{const n=t.kind==="auto-complete-race"?Oe.find(r=>r.interactionUUID===t.interactionUUID):ld(t.entry,Oe);n&&e(n.completeInteraction(t))}),dd=({onMicroTask:e,onRAF:t,onTimeout:n,abort:r})=>{queueMicrotask(()=>{r?.()!==!0&&e()&&requestAnimationFrame(()=>{r?.()!==!0&&t()&&setTimeout(()=>{r?.()!==!0&&n()},0)})})},ud=e=>{const t=ai(e);if(!t)return;let n=t?he(t?.type):"N/A";if(n||(n=rd(t,r=>r.length>2)??"N/A"),!!n)return{componentPath:td(t),childrenTree:{},componentName:n,elementFiber:t}},oa=(e,t)=>{let n=null;const r=c=>{switch(e){case"pointer":return c.phase==="start"?"pointerup":c.target instanceof HTMLInputElement||c.target instanceof HTMLSelectElement?"change":"click";case"keyboard":return c.phase==="start"?"keydown":"change"}},o={current:{kind:"uninitialized-stage",interactionUUID:Ee(),stageStart:Date.now(),interactionType:e}},i=c=>{if(c.composedPath().some(g=>g instanceof Element&&g.id==="react-scan-toolbar-root")||(Date.now()-o.current.stageStart>2e3&&(o.current={kind:"uninitialized-stage",interactionUUID:Ee(),stageStart:Date.now(),interactionType:e}),o.current.kind!=="uninitialized-stage"))return;const d=performance.now();t?.onStart?.(o.current.interactionUUID);const p=ud(c.target);if(!p){t?.onError?.(o.current.interactionUUID);return}const u={},h=wi(u);o.current={...o.current,interactionType:e,blockingTimeStart:Date.now(),childrenTree:p.childrenTree,componentName:p.componentName,componentPath:p.componentPath,fiberRenders:u,kind:"interaction-start",interactionStartDetail:d,stopListeningForRenders:h};const m=r({phase:"end",target:c.target});document.addEventListener(m,s,{once:!0}),requestAnimationFrame(()=>{document.removeEventListener(m,s)})};document.addEventListener(r({phase:"start"}),i,{capture:!0});const s=(c,d,p)=>{if(o.current.kind!=="interaction-start"&&d===n){if(e==="pointer"&&c.target instanceof HTMLSelectElement){o.current={kind:"uninitialized-stage",interactionUUID:Ee(),stageStart:Date.now(),interactionType:e};return}t?.onError?.(o.current.interactionUUID),o.current={kind:"uninitialized-stage",interactionUUID:Ee(),stageStart:Date.now(),interactionType:e},ln("pointer -> click");return}n=d,dd({abort:p,onMicroTask:()=>o.current.kind==="uninitialized-stage"?!1:(o.current={...o.current,kind:"js-end-stage",jsEndDetail:performance.now()},!0),onRAF:()=>o.current.kind!=="js-end-stage"&&o.current.kind!=="raf-stage"?(t?.onError?.(o.current.interactionUUID),ln("bad transition to raf"),o.current={kind:"uninitialized-stage",interactionUUID:Ee(),stageStart:Date.now(),interactionType:e},!1):(o.current={...o.current,kind:"raf-stage",rafStart:performance.now()},!0),onTimeout:()=>{if(o.current.kind!=="raf-stage"){t?.onError?.(o.current.interactionUUID),o.current={kind:"uninitialized-stage",interactionUUID:Ee(),stageStart:Date.now(),interactionType:e},ln("raf->timeout");return}const u=Date.now(),h=Object.freeze({...o.current,kind:"timeout-stage",blockingTimeEnd:u,commitEnd:performance.now()});o.current={kind:"uninitialized-stage",interactionUUID:Ee(),stageStart:u,interactionType:e};let m=!1;const g=x=>{m=!0;const f=x.kind==="auto-complete-race"?x.detailedTiming.commitEnd-x.detailedTiming.interactionStartDetail:x.entry.latency,b={detailedTiming:h,latency:f,completedAt:Date.now(),flushNeeded:!0};t?.onComplete?.(h.interactionUUID,b,x);const S=Oe.filter(T=>T.interactionUUID!==h.interactionUUID);return Oe=pe.fromArray(S,cn),b},y={completeInteraction:g,endDateTime:Date.now(),startDateTime:h.blockingTimeStart,type:e,interactionUUID:h.interactionUUID};if(Oe.push(y),pd())setTimeout(()=>{if(m)return;g({kind:"auto-complete-race",detailedTiming:h,interactionUUID:h.interactionUUID});const x=Oe.filter(f=>f.interactionUUID!==h.interactionUUID);Oe=pe.fromArray(x,cn)},1e3);else{const x=Oe.filter(f=>f.interactionUUID!==h.interactionUUID);Oe=pe.fromArray(x,cn),g({kind:"auto-complete-race",detailedTiming:h,interactionUUID:h.interactionUUID})}}})},l=c=>{const d=Ee();s(c,d,()=>d!==n)};return e==="keyboard"&&document.addEventListener("keypress",l),()=>{document.removeEventListener(r({phase:"start"}),i,{capture:!0}),document.removeEventListener("keypress",l)}},aa=e=>Ar(e,t=>{if($t(t))return!0})?.stateNode,pd=()=>"PerformanceEventTiming"in globalThis,wi=e=>{const t=n=>{const r=he(n.type);if(!r)return;const o=e[r];if(!o){const d=new Set,p=n.return&&vt(n.return),u=p&&he(p[0]);u&&d.add(u);const{selfTime:h,totalTime:m}=et(n),g=Ho(n),y={current:[],changes:new Set,changesCounts:new Map},x={fiberProps:g.fiberProps||y,fiberState:g.fiberState||y,fiberContext:g.fiberContext||y};e[r]={renderCount:1,hasMemoCache:Dt(n),wasFiberRenderMount:ia(n),parents:d,selfTime:h,totalTime:m,nodeInfo:[{element:aa(n),name:he(n.type)??"Unknown",selfTime:et(n).selfTime}],changes:x};return}if(vt(n)?.[0]?.type){const d=n.return&&vt(n.return),p=d&&he(d[0]);p&&o.parents.add(p)}const{selfTime:i,totalTime:s}=et(n),l=Ho(n);if(!l)return;const c={current:[],changes:new Set,changesCounts:new Map};o.wasFiberRenderMount=o.wasFiberRenderMount||ia(n),o.hasMemoCache=o.hasMemoCache||Dt(n),o.changes={fiberProps:qn(o.changes?.fiberProps||c,l.fiberProps||c),fiberState:qn(o.changes?.fiberState||c,l.fiberState||c),fiberContext:qn(o.changes?.fiberContext||c,l.fiberContext||c)},o.renderCount+=1,o.selfTime+=i,o.totalTime+=s,o.nodeInfo.push({element:aa(n),name:he(n.type)??"Unknown",selfTime:et(n).selfTime})};return E.interactionListeningForRenders=t,()=>{E.interactionListeningForRenders===t&&(E.interactionListeningForRenders=null)}},qn=(e,t)=>{const n={current:[...e.current],changes:new Set,changesCounts:new Map};for(const r of t.current)n.current.some(o=>o.name===r.name)||n.current.push(r);for(const r of t.changes)if(typeof r=="string"||typeof r=="number"){n.changes.add(r);const o=e.changesCounts.get(r)||0,i=t.changesCounts.get(r)||0;n.changesCounts.set(r,o+i)}return n},ia=e=>{if(!e.alternate)return!0;const t=e.alternate,n=t&&t.memoizedState!=null&&t.memoizedState.element!=null&&t.memoizedState.isDehydrated!==!0,r=e.memoizedState!=null&&e.memoizedState.element!=null&&e.memoizedState.isDehydrated!==!0;return!n&&r},sa=e=>{let t;const n=new Set,r=(d,p)=>{const u=typeof d=="function"?d(t):d;if(!Object.is(u,t)){const h=t;t=p??(typeof u!="object"||u===null)?u:Object.assign({},t,u),n.forEach(m=>m(t,h))}},o=()=>t,l={setState:r,getState:o,getInitialState:()=>c,subscribe:(d,p)=>{let u,h;p?(u=d,h=p):h=d;let m=u?u(t):void 0;const g=(y,x)=>{if(u){const f=u(y),b=u(x);Object.is(m,f)||(m=f,h(f,b))}else h(y,x)};return n.add(g),()=>n.delete(g)}},c=t=e(r,o,l);return l},bi=e=>e?sa(e):sa,Kt=null;bi()(e=>({state:{events:[]},actions:{addEvent:t=>{e(n=>({state:{events:[...n.state.events,t]}}))},clear:()=>{e({state:{events:[]}})}}}));var Gn=200,Wt=bi()((e,t)=>{const n=new Set;return{state:{events:new pe(Gn)},actions:{addEvent:r=>{n.forEach(c=>c(r));const o=[...t().state.events,r],i=(c,d)=>{const p=o.find(u=>{if(u.kind!=="long-render"&&u.id!==c.id&&(c.data.startAt<=u.data.startAt&&c.data.endAt<=u.data.endAt&&c.data.endAt>=u.data.startAt||u.data.startAt<=c.data.startAt&&u.data.endAt>=c.data.startAt||c.data.startAt<=u.data.startAt&&c.data.endAt>=u.data.endAt))return!0});p&&d(p)},s=new Set;o.forEach(c=>{c.kind!=="interaction"&&i(c,()=>{s.add(c.id)})});const l=o.filter(c=>!s.has(c.id));e(()=>({state:{events:pe.fromArray(l,Gn)}}))},addListener:r=>(n.add(r),()=>{n.delete(r)}),clear:()=>{e({state:{events:new pe(Gn)}})}}}}),hd=()=>us(Wt.subscribe,Wt.getState),dn=null,un=null,Jn=null,Tr,md=()=>{const e=t=>{Tr=t.composedPath().map(n=>n.id).filter(Boolean).includes("react-scan-toolbar")};return document.addEventListener("mouseover",e),Jn=e,()=>{Jn&&document.removeEventListener("mouseover",Jn)}},fd=()=>{const e=()=>{dn=performance.now(),un=performance.timeOrigin};return document.addEventListener("visibilitychange",e),()=>{document.removeEventListener("visibilitychange",e)}},xi=150,Kn=[];function gd(){let e,t;function n(){let o=null;Kt=null,Kt={},o=wi(Kt);const i=performance.timeOrigin,s=performance.now();return e=requestAnimationFrame(()=>{t=setTimeout(()=>{const l=performance.now(),c=l-s,d=performance.timeOrigin;Kn.push(l+d);const p=Kn.filter(g=>l+d-g<=1e3),u=p.length;Kn=p;const h=dn!==null&&un!==null?l+d-(un+dn)<100:null,m=Tr!==null&&Tr;if(c>xi&&!h&&document.visibilityState==="visible"&&!m){const g=d+l,y=s+i;Wt.getState().actions.addEvent({kind:"long-render",id:Ee(),data:{endAt:g,startAt:y,meta:{fiberRenders:Kt,latency:c,fps:u}}})}dn=null,un=null,o?.(),n()},0)}),o}const r=n();return()=>{r(),cancelAnimationFrame(e),clearTimeout(t)}}var vd=()=>{const e=sd(),t=md(),n=fd(),r=gd(),o=async(c,d,p)=>{Wt.getState().actions.addEvent({kind:"interaction",id:Ee(),data:{startAt:d.detailedTiming.blockingTimeStart,endAt:performance.now()+performance.timeOrigin,meta:{...d,kind:p.kind}}});const u=Sn.getChannelState("recording");d.detailedTiming.stopListeningForRenders(),u.length&&Sn.updateChannelState("recording",()=>new pe(Fe))},i=oa("pointer",{onComplete:o}),s=oa("keyboard",{onComplete:o}),l=cd(c=>{ta.setState(pe.fromArray(ta.getCurrentState().concat(c),gi))});return()=>{t(),n(),r(),e(),i(),l(),s()}},Ut=e=>{const t=e.filter(n=>n.length>2);return t.length===0?e.at(-1)??"Unknown":t.at(-1)},ge=e=>{switch(e.kind){case"interaction":{const{renderTime:t,otherJSTime:n,framePreparation:r,frameConstruction:o,frameDraw:i}=e;return t+n+r+o+(i??0)}case"dropped-frames":return e.otherTime+e.renderTime}},wd=e=>e.wasFiberRenderMount||e.hasMemoCache?!1:e.changes.context.length===0&&e.changes.props.length===0&&e.changes.state.length===0,Xt=e=>{const t=ge(e.timing);switch(e.kind){case"interaction":return t<200?"low":t<500?"needs-improvement":"high";case"dropped-frames":return t<50?"low":t<xi?"needs-improvement":"high"}},Se=()=>Pr(yi),yi=Ia(null),ki=({size:e=24,className:t})=>a("svg",{xmlns:"http://www.w3.org/2000/svg",width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:w(["lucide lucide-chevron-right",t]),children:a("path",{d:"m9 18 6-6-6-6"})}),bd=({className:e="",size:t=24,events:n=[]})=>{const r=n.includes(!0),o=n.filter(l=>l).length,i=o>99?">99":o,s=r?Math.max(t*.6,14):Math.max(t*.4,6);return a("div",{className:"relative",children:[a("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:`lucide lucide-bell ${e}`,children:[a("path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}),a("path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"})]}),n.length>0&&o>0&&V.options.value.showNotificationCount&&a("div",{className:w(["absolute",r?"-top-2.5 -right-2.5":"-top-1 -right-1","rounded-full","flex items-center justify-center","text-[8px] font-medium text-white","aspect-square",r?"bg-red-500/90":"bg-purple-500/90"]),style:{width:`${s}px`,height:`${s}px`,padding:r?"0.5px":"0"},children:r&&i})]})},Cn=({className:e="",size:t=24})=>a("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:e,children:[a("path",{d:"M18 6 6 18"}),a("path",{d:"m6 6 12 12"})]}),xd=({className:e="",size:t=24})=>a("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:e,children:[a("path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}),a("path",{d:"M16 9a5 5 0 0 1 0 6"}),a("path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"})]}),yd=({className:e="",size:t=24})=>a("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:e,children:[a("path",{d:"M16 9a5 5 0 0 1 .95 2.293"}),a("path",{d:"M19.364 5.636a9 9 0 0 1 1.889 9.96"}),a("path",{d:"m2 2 20 20"}),a("path",{d:"m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11"}),a("path",{d:"M9.828 4.172A.686.686 0 0 1 11 4.657v.686"})]}),kd=({size:e=24,className:t})=>a("svg",{xmlns:"http://www.w3.org/2000/svg",width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:w(["lucide lucide-arrow-left",t]),children:[a("path",{d:"m12 19-7-7 7-7"}),a("path",{d:"M19 12H5"})]}),_d=({className:e="",size:t=24})=>a("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:e,children:[a("path",{d:"M14 4.1 12 6"}),a("path",{d:"m5.1 8-2.9-.8"}),a("path",{d:"m6 12-1.9 2"}),a("path",{d:"M7.2 2.2 8 5.1"}),a("path",{d:"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"})]}),Sd=({className:e="",size:t=24})=>a("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:e,children:[a("path",{d:"M10 8h.01"}),a("path",{d:"M12 12h.01"}),a("path",{d:"M14 8h.01"}),a("path",{d:"M16 12h.01"}),a("path",{d:"M18 8h.01"}),a("path",{d:"M6 8h.01"}),a("path",{d:"M7 16h10"}),a("path",{d:"M8 12h.01"}),a("rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"})]}),Cd=({className:e="",size:t=24})=>a("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:e,style:{transform:"rotate(180deg)"},children:[a("circle",{cx:"12",cy:"12",r:"10"}),a("path",{d:"m4.9 4.9 14.2 14.2"})]}),Td=({className:e="",size:t=24})=>a("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:e,children:[a("polyline",{points:"22 17 13.5 8.5 8.5 13.5 2 7"}),a("polyline",{points:"16 17 22 17 22 11"})]}),_i=({children:e,triggerContent:t,wrapperProps:n})=>{const[r,o]=U("closed"),[i,s]=U(null),[l,c]=U({width:window.innerWidth,height:window.innerHeight}),d=I(null),p=I(null),u=Pr(no),h=I(!1);H(()=>{const f=()=>{c({width:window.innerWidth,height:window.innerHeight}),m()};return window.addEventListener("resize",f),()=>window.removeEventListener("resize",f)},[]);const m=()=>{if(d.current&&u){const f=d.current.getBoundingClientRect(),b=u.getBoundingClientRect(),S=f.left+f.width/2,T=f.top,C=new DOMRect(S-b.left,T-b.top,f.width,f.height);s(C)}};H(()=>{m()},[d.current]),H(()=>{if(r==="opening"){const f=setTimeout(()=>o("open"),120);return()=>clearTimeout(f)}else if(r==="closing"){const f=setTimeout(()=>o("closed"),120);return()=>clearTimeout(f)}},[r]),H(()=>{const f=setInterval(()=>{!h.current&&r!=="closed"&&o("closing")},1e3);return()=>clearInterval(f)},[r]);const g=()=>{h.current=!0,m(),o("opening")},y=()=>{h.current=!1,m(),o("closing")},x=()=>{if(!i||!u)return{top:0,left:0};const f=u.getBoundingClientRect(),b=175,S=p.current?.offsetHeight||40,T=5,C=i.x+f.left,M=i.y+f.top;let Y=C,B=M-4;return Y-b/2<T?Y=92.5:Y+b/2>l.width-T&&(Y=l.width-T-b/2),B-S<T&&(B=M+i.height+4),{top:B-f.top,left:Y-f.left}};return a(X,{children:[u&&i&&r!=="closed"&&gs(a("div",{ref:p,className:w(["absolute z-100 bg-white text-black rounded-lg px-3 py-2 shadow-lg","transform transition-all duration-120 ease-[cubic-bezier(0.23,1,0.32,1)]",'after:content-[""] after:absolute after:top-[100%]',"after:left-1/2 after:-translate-x-1/2","after:w-[10px] after:h-[6px]","after:border-l-[5px] after:border-l-transparent","after:border-r-[5px] after:border-r-transparent","after:border-t-[6px] after:border-t-white","pointer-events-none",r==="opening"||r==="closing"?"opacity-0 translate-y-1":"opacity-100 translate-y-0"]),style:{top:x().top+"px",left:x().left+"px",transform:"translate(-50%, -100%)",minWidth:"175px"},children:e}),u),a("div",{ref:d,onMouseEnter:g,onMouseLeave:y,...n,children:t})]})},Nd=({selectedEvent:e})=>{const{notificationState:t,setNotificationState:n,setRoute:r}=Se();return a("div",{className:w(["flex w-full justify-between items-center px-3 py-2 text-xs"]),children:[a("div",{className:w(["bg-[#18181B] flex items-center gap-x-1 p-1 rounded-sm"]),children:[a("button",{onClick:()=>{r({route:"render-visualization",routeMessage:null})},className:w(["w-1/2 flex items-center justify-center whitespace-nowrap py-[5px] px-1 gap-x-1",t.route==="render-visualization"||t.route==="render-explanation"?"text-white bg-[#7521c8] rounded-sm":"text-[#6E6E77] bg-[#18181B] rounded-sm"]),children:"Ranked"}),a("button",{onClick:()=>{r({route:"other-visualization",routeMessage:null})},className:w(["w-1/2 flex items-center justify-center whitespace-nowrap py-[5px] px-1 gap-x-1",t.route==="other-visualization"?"text-white bg-[#7521c8] rounded-sm":"text-[#6E6E77] bg-[#18181B] rounded-sm"]),children:"Overview"}),a("button",{onClick:()=>{r({route:"optimize",routeMessage:null})},className:w(["w-1/2 flex items-center justify-center whitespace-nowrap py-[5px] px-1 gap-x-1",t.route==="optimize"?"text-white bg-[#7521c8] rounded-sm":"text-[#6E6E77] bg-[#18181B] rounded-sm"]),children:a("span",{children:"Prompts"})})]}),a(_i,{triggerContent:a("button",{onClick:()=>{n(o=>{o.audioNotificationsOptions.enabled&&o.audioNotificationsOptions.audioContext.state!=="closed"&&o.audioNotificationsOptions.audioContext.close();const i=o.audioNotificationsOptions.enabled;localStorage.setItem("react-scan-notifications-audio",String(!i));const s=new AudioContext;return o.audioNotificationsOptions.enabled||Ur(s),i&&s.close(),{...o,audioNotificationsOptions:i?{audioContext:null,enabled:!1}:{audioContext:s,enabled:!0}}})},className:"ml-auto",children:a("div",{className:w(["flex gap-x-2 justify-center items-center text-[#6E6E77]"]),children:[a("span",{children:"Alerts"}),t.audioNotificationsOptions.enabled?a(xd,{size:16,className:"text-[#6E6E77]"}):a(yd,{size:16,className:"text-[#6E6E77]"})]})}),children:a(X,{children:"Play a chime when a slowdown is recorded"})})]})},dt=e=>{let t="";return e.toSorted((n,r)=>r.totalTime-n.totalTime).slice(0,30).filter(n=>n.totalTime>5).forEach(n=>{let r="";r+="Component Name:",r+=n.name,r+=`
`,r+=`Rendered: ${n.count} times
`,r+=`Sum of self times for ${n.name} is ${n.totalTime.toFixed(0)}ms
`,n.changes.props.length>0&&(r+=`Changed props for all ${n.name} instances ("name:count" pairs)
`,n.changes.props.forEach(o=>{r+=`${o.name}:${o.count}x
`})),n.changes.state.length>0&&(r+=`Changed state for all ${n.name} instances ("hook index:count" pairs)
`,n.changes.state.forEach(o=>{r+=`${o.index}:${o.count}x
`})),n.changes.context.length>0&&(r+=`Changed context for all ${n.name} instances ("context display name (if exists):count" pairs)
`,n.changes.context.forEach(o=>{r+=`${o.name}:${o.count}x
`})),t+=r,t+=`
`}),t},Ed=({renderTime:e,eHandlerTimeExcludingRenders:t,toRafTime:n,commitTime:r,framePresentTime:o,formattedReactData:i})=>`I will provide you with a set of high level, and low level performance data about an interaction in a React App:
### High level
- react component render time: ${e.toFixed(0)}ms
- how long it took to run javascript event handlers (EXCLUDING REACT RENDERS): ${t.toFixed(0)}ms
- how long it took from the last event handler time, to the last request animation frame: ${n.toFixed(0)}ms
	- things like prepaint, style recalculations, layerization, async web API's like observers may occur during this time
- how long it took from the last request animation frame to when the dom was committed: ${r.toFixed(0)}ms
	- during this period you will see paint, commit, potential style recalcs, and other misc browser activity. Frequently high times here imply css that makes the browser do a lot of work, or mutating expensive dom properties during the event handler stage. This can be many things, but it narrows the problem scope significantly when this is high
${o===null?"":`- how long it took from dom commit for the frame to be presented: ${o.toFixed(0)}ms. This is when information about how to paint the next frame is sent to the compositor threads, and when the GPU does work. If this is high, look for issues that may be a bottleneck for operations occurring during this time`}

### Low level
We also have lower level information about react components, such as their render time, and which props/state/context changed when they re-rendered.
${i}`,zd=({interactionType:e,name:t,componentPath:n,time:r,renderTime:o,eHandlerTimeExcludingRenders:i,toRafTime:s,commitTime:l,framePresentTime:c,formattedReactData:d})=>`You will attempt to implement a performance improvement to a user interaction in a React app. You will be provided with data about the interaction, and the slow down.

Your should split your goals into 2 parts:
- identifying the problem
- fixing the problem
	- it is okay to implement a fix even if you aren't 100% sure the fix solves the performance problem. When you aren't sure, you should tell the user to try repeating the interaction, and feeding the "Formatted Data" in the React Scan notifications optimize tab. This allows you to start a debugging flow with the user, where you attempt a fix, and observe the result. The user may make a mistake when they pass you the formatted data, so must make sure, given the data passed to you, that the associated data ties to the same interaction you were trying to debug.


Make sure to check if the user has the react compiler enabled (project dependent, configured through build tool), so you don't unnecessarily memoize components. If it is, you do not need to worry about memoizing user components

One challenge you may face is the performance problem lies in a node_module, not in user code. If you are confident the problem originates because of a node_module, there are multiple strategies, which are context dependent:
- you can try to work around the problem, knowing which module is slow
- you can determine if its possible to resolve the problem in the node_module by modifying non node_module code
- you can monkey patch the node_module to experiment and see if it's really the problem (you can modify a functions properties to hijack the call for example)
- you can determine if it's feasible to replace whatever node_module is causing the problem with a performant option (this is an extreme)

The interaction was a ${e} on the component named ${t}. This component has the following ancestors ${n}. This is the path from the component, to the root. This should be enough information to figure out where this component is in the user's code base

This path is the component that was clicked, so it should tell you roughly where component had an event handler that triggered a state change.

Please note that the leaf node of this path might not be user code (if they use a UI library), and they may contain many wrapper components that just pass through children that aren't relevant to the actual click. So make you sure analyze the path and understand what the user code is doing

We have a set of high level, and low level data about the performance issue.

The click took ${r.toFixed(0)}ms from interaction start, to when a new frame was presented to a user.

We also provide you with a breakdown of what the browser spent time on during the period of interaction start to frame presentation.

- react component render time: ${o.toFixed(0)}ms
- how long it took to run javascript event handlers (EXCLUDING REACT RENDERS): ${i.toFixed(0)}ms
- how long it took from the last event handler time, to the last request animation frame: ${s.toFixed(0)}ms
	- things like prepaint, style recalculations, layerization, async web API's like observers may occur during this time
- how long it took from the last request animation frame to when the dom was committed: ${l.toFixed(0)}ms
	- during this period you will see paint, commit, potential style recalcs, and other misc browser activity. Frequently high times here imply css that makes the browser do a lot of work, or mutating expensive dom properties during the event handler stage. This can be many things, but it narrows the problem scope significantly when this is high
${c===null?"":`- how long it took from dom commit for the frame to be presented: ${c.toFixed(0)}ms. This is when information about how to paint the next frame is sent to the compositor threads, and when the GPU does work. If this is high, look for issues that may be a bottleneck for operations occurring during this time`}


We also have lower level information about react components, such as their render time, and which props/state/context changed when they re-rendered.

${d}

You may notice components have many renders, but much fewer props/state/context changes. This normally implies most of the components could of been memoized to avoid computation

It's also important to remember if a component had no props/state/context change, and it was memoized, it would not render. So the flow should be:
- find the most expensive components
- see what's causing them to render
- determine how you can make those state/props/context not change for a large set of the renders
- once there are no more changes left, you can memoize the component so it no longer unnecessarily re-renders. 

An important thing to note is that if you see a lot of react renders (some components with very high render counts), but javascript excluding renders is much higher than render time, it is possible that the components with lots of renders run hooks like useEffect/useLayoutEffect, which run during the JS event handler period.

It's also good to note that react profiles hook times in development, and if many hooks are called (lets say 5,000 components all called a useEffect), it will have to profile every single one. And it may also be the case the comparison of the hooks dependency can be expensive, and that would not be tracked in render time.

If a node_module is the component with high renders, you can experiment to see if that component is the root issue (because of hooks). You should use the same instructions for node_module debugging mentioned previously.

`,Ad=({renderTime:e,otherTime:t,formattedReactData:n})=>`You will attempt to implement a performance improvement to a large slowdown in a react app

Your should split your goals into 2 parts:
- identifying the problem
- fixing the problem
	- it is okay to implement a fix even if you aren't 100% sure the fix solves the performance problem. When you aren't sure, you should tell the user to try repeating the interaction, and feeding the "Formatted Data" in the React Scan notifications optimize tab. This allows you to start a debugging flow with the user, where you attempt a fix, and observe the result. The user may make a mistake when they pass you the formatted data, so must make sure, given the data passed to you, that the associated data ties to the same interaction you were trying to debug.

Make sure to check if the user has the react compiler enabled (project dependent, configured through build tool), so you don't unnecessarily memoize components. If it is, you do not need to worry about memoizing user components

One challenge you may face is the performance problem lies in a node_module, not in user code. If you are confident the problem originates because of a node_module, there are multiple strategies, which are context dependent:
- you can try to work around the problem, knowing which module is slow
- you can determine if its possible to resolve the problem in the node_module by modifying non node_module code
- you can monkey patch the node_module to experiment and see if it's really the problem (you can modify a functions properties to hijack the call for example)
- you can determine if it's feasible to replace whatever node_module is causing the problem with a performant option (this is an extreme)


We have the high level time of how much react spent rendering, and what else the browser spent time on during this slowdown

- react component render time: ${e.toFixed(0)}ms
- other time: ${t}ms


We also have lower level information about react components, such as their render time, and which props/state/context changed when they re-rendered.

${n}

You may notice components have many renders, but much fewer props/state/context changes. This normally implies most of the components could of been memoized to avoid computation

It's also important to remember if a component had no props/state/context change, and it was memoized, it would not render. So the flow should be:
- find the most expensive components
- see what's causing them to render
- determine how you can make those state/props/context not change for a large set of the renders
- once there are no more changes left, you can memoize the component so it no longer unnecessarily re-renders. 

An important thing to note is that if you see a lot of react renders (some components with very high render counts), but other time is much higher than render time, it is possible that the components with lots of renders run hooks like useEffect/useLayoutEffect, which run outside of what we profile (just react render time).

It's also good to note that react profiles hook times in development, and if many hooks are called (lets say 5,000 components all called a useEffect), it will have to profile every single one. And it may also be the case the comparison of the hooks dependency can be expensive, and that would not be tracked in render time.

If a node_module is the component with high renders, you can experiment to see if that component is the root issue (because of hooks). You should use the same instructions for node_module debugging mentioned previously.

If renders don't seem to be the problem, see if there are any expensive CSS properties being added/mutated, or any expensive DOM Element mutations/new elements being created that could cause this slowdown. 
`,Md=({renderTime:e,otherTime:t,formattedReactData:n})=>`Your goal will be to help me find the source of a performance problem in a React App. I collected a large dataset about this specific performance problem.

We have the high level time of how much react spent rendering, and what else the browser spent time on during this slowdown

- react component render time: ${e.toFixed(0)}ms
- other time (other JavaScript, hooks like useEffect, style recalculations, layerization, paint & commit and everything else the browser might do to draw a new frame after javascript mutates the DOM): ${t}ms


We also have lower level information about react components, such as their render time, and which props/state/context changed when they re-rendered.

${n}

You may notice components have many renders, but much fewer props/state/context changes. This normally implies most of the components could of been memoized to avoid computation

It's also important to remember if a component had no props/state/context change, and it was memoized, it would not render. So a flow we can go through is:
- find the most expensive components
- see what's causing them to render
- determine how you can make those state/props/context not change for a large set of the renders
- once there are no more changes left, you can memoize the component so it no longer unnecessarily re-renders. 


An important thing to note is that if you see a lot of react renders (some components with very high render counts), but other time is much higher than render time, it is possible that the components with lots of renders run hooks like useEffect/useLayoutEffect, which run outside of what we profile (just react render time).

It's also good to note that react profiles hook times in development, and if many hooks are called (lets say 5,000 components all called a useEffect), it will have to profile every single one, and this can add significant overhead when thousands of effects ran.

If it's not possible to explain the root problem from this data, please ask me for more data explicitly, and what we would need to know to find the source of the performance problem.
`,Id=({renderTime:e,otherTime:t,formattedReactData:n})=>`I will provide you with a set of high level, and low level performance data about a large frame drop in a React App:
### High level
- react component render time: ${e.toFixed(0)}ms
- how long it took to run everything else (other JavaScript, hooks like useEffect, style recalculations, layerization, paint & commit and everything else the browser might do to draw a new frame after javascript mutates the DOM): ${t}ms

### Low level
We also have lower level information about react components, such as their render time, and which props/state/context changed when they re-rendered.
${n}`,Rd=({interactionType:e,name:t,time:n,renderTime:r,eHandlerTimeExcludingRenders:o,toRafTime:i,commitTime:s,framePresentTime:l,formattedReactData:c})=>`Your goal will be to help me find the source of a performance problem. I collected a large dataset about this specific performance problem.

There was a ${e} on a component named ${t}. This means, roughly, the component that handled the ${e} event was named ${t}.

We have a set of high level, and low level data about the performance issue.

The click took ${n.toFixed(0)}ms from interaction start, to when a new frame was presented to a user.

We also provide you with a breakdown of what the browser spent time on during the period of interaction start to frame presentation.

- react component render time: ${r.toFixed(0)}ms
- how long it took to run javascript event handlers (EXCLUDING REACT RENDERS): ${o.toFixed(0)}ms
- how long it took from the last event handler time, to the last request animation frame: ${i.toFixed(0)}ms
	- things like prepaint, style recalculations, layerization, async web API's like observers may occur during this time
- how long it took from the last request animation frame to when the dom was committed: ${s.toFixed(0)}ms
	- during this period you will see paint, commit, potential style recalcs, and other misc browser activity. Frequently high times here imply css that makes the browser do a lot of work, or mutating expensive dom properties during the event handler stage. This can be many things, but it narrows the problem scope significantly when this is high
${l===null?"":`- how long it took from dom commit for the frame to be presented: ${l.toFixed(0)}ms. This is when information about how to paint the next frame is sent to the compositor threads, and when the GPU does work. If this is high, look for issues that may be a bottleneck for operations occurring during this time`}

We also have lower level information about react components, such as their render time, and which props/state/context changed when they re-rendered.

${c}


You may notice components have many renders, but much fewer props/state/context changes. This normally implies most of the components could of been memoized to avoid computation

It's also important to remember if a component had no props/state/context change, and it was memoized, it would not render. So a flow we can go through is:
- find the most expensive components
- see what's causing them to render
- determine how you can make those state/props/context not change for a large set of the renders
- once there are no more changes left, you can memoize the component so it no longer unnecessarily re-renders. 


An important thing to note is that if you see a lot of react renders (some components with very high render counts), but javascript excluding renders is much higher than render time, it is possible that the components with lots of renders run hooks like useEffect/useLayoutEffect, which run during the JS event handler period.

It's also good to note that react profiles hook times in development, and if many hooks are called (lets say 5,000 components all called a useEffect), it will have to profile every single one. And it may also be the case the comparison of the hooks dependency can be expensive, and that would not be tracked in render time.

If it's not possible to explain the root problem from this data, please ask me for more data explicitly, and what we would need to know to find the source of the performance problem.
`,Nr=(e,t)=>Ae(()=>{switch(e){case"data":switch(t.kind){case"dropped-frames":return Id({formattedReactData:dt(t.groupedFiberRenders),renderTime:t.groupedFiberRenders.reduce((n,r)=>n+r.totalTime,0),otherTime:t.timing.otherTime});case"interaction":return Ed({commitTime:t.timing.frameConstruction,eHandlerTimeExcludingRenders:t.timing.otherJSTime,formattedReactData:dt(t.groupedFiberRenders),framePresentTime:t.timing.frameDraw,renderTime:t.groupedFiberRenders.reduce((n,r)=>n+r.totalTime,0),toRafTime:t.timing.framePreparation})}case"explanation":switch(t.kind){case"dropped-frames":return Md({formattedReactData:dt(t.groupedFiberRenders),renderTime:t.groupedFiberRenders.reduce((n,r)=>n+r.totalTime,0),otherTime:t.timing.otherTime});case"interaction":return Rd({commitTime:t.timing.frameConstruction,eHandlerTimeExcludingRenders:t.timing.otherJSTime,formattedReactData:dt(t.groupedFiberRenders),framePresentTime:t.timing.frameDraw,interactionType:t.type,name:Ut(t.componentPath),renderTime:t.groupedFiberRenders.reduce((n,r)=>n+r.totalTime,0),time:ge(t.timing),toRafTime:t.timing.framePreparation})}case"fix":switch(t.kind){case"dropped-frames":return Ad({formattedReactData:dt(t.groupedFiberRenders),renderTime:t.groupedFiberRenders.reduce((n,r)=>n+r.totalTime,0),otherTime:t.timing.otherTime});case"interaction":return zd({commitTime:t.timing.frameConstruction,componentPath:t.componentPath.join(">"),eHandlerTimeExcludingRenders:t.timing.otherJSTime,formattedReactData:dt(t.groupedFiberRenders),framePresentTime:t.timing.frameDraw,interactionType:t.type,name:Ut(t.componentPath),renderTime:t.groupedFiberRenders.reduce((n,r)=>n+r.totalTime,0),time:ge(t.timing),toRafTime:t.timing.framePreparation})}}}),Fd=({selectedEvent:e})=>{const[t,n]=U("fix"),[r,o]=U(!1);return a("div",{className:w(["w-full h-full"]),children:[a("div",{className:w(["border border-[#27272A] rounded-sm h-4/5 text-xs overflow-hidden"]),children:[a("div",{className:w(["bg-[#18181B] p-1 rounded-t-sm"]),children:a("div",{className:w(["flex items-center gap-x-1"]),children:[a("button",{onClick:()=>n("fix"),className:w(["flex items-center justify-center whitespace-nowrap py-1.5 px-3 rounded-sm",t==="fix"?"text-white bg-[#7521c8]":"text-[#6E6E77] hover:text-white"]),children:"Fix"}),a("button",{onClick:()=>n("explanation"),className:w(["flex items-center justify-center whitespace-nowrap py-1.5 px-3 rounded-sm",t==="explanation"?"text-white bg-[#7521c8]":"text-[#6E6E77] hover:text-white"]),children:"Explanation"}),a("button",{onClick:()=>n("data"),className:w(["flex items-center justify-center whitespace-nowrap py-1.5 px-3 rounded-sm",t==="data"?"text-white bg-[#7521c8]":"text-[#6E6E77] hover:text-white"]),children:"Data"})]})}),a("div",{className:w(["overflow-y-auto h-full"]),children:a("pre",{className:w(["p-2 h-full","whitespace-pre-wrap break-words","text-gray-300 font-mono "]),children:Nr(t,e)})})]}),a("button",{onClick:async()=>{const i=Nr(t,e);await navigator.clipboard.writeText(i),o(!0),setTimeout(()=>o(!1),1e3)},className:w(["mt-4 px-4 py-2 bg-[#18181B] text-[#6E6E77] rounded-sm","hover:text-white transition-colors duration-200","flex items-center justify-center gap-x-2 text-xs"]),children:[a("span",{children:r?"Copied!":"Copy Prompt"}),a("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:w(["transition-transform duration-200",r&&"scale-110"]),children:r?a("path",{d:"M20 6L9 17l-5-5"}):a(X,{children:[a("rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}),a("path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"})]})})]})]})},$d=(e,t)=>{switch(e.kind){case"dropped-frames":return[...t?[{name:"Total Processing Time",time:ge(e.timing),color:"bg-red-500",kind:"total-processing-time"}]:[{name:"Renders",time:e.timing.renderTime,color:"bg-purple-500",kind:"render"},{name:"JavaScript, DOM updates, Draw Frame",time:e.timing.otherTime,color:"bg-[#4b4b4b]",kind:"other-frame-drop"}]];case"interaction":return[...t?[]:[{name:"Renders",time:e.timing.renderTime,color:"bg-purple-500",kind:"render"}],{name:t?"React Renders, Hooks, Other JavaScript":"JavaScript/React Hooks ",time:e.timing.otherJSTime,color:"bg-[#EFD81A]",kind:"other-javascript"},{name:"Update DOM and Draw New Frame",time:ge(e.timing)-e.timing.renderTime-e.timing.otherJSTime,color:"bg-[#1D3A66]",kind:"other-not-javascript"}]}},Dd=({selectedEvent:e})=>{const[t]=U(In()??!1),{notificationState:n}=Se(),[r,o]=U(n.routeMessage?.name?[n.routeMessage.name]:[]),i=$d(e,t),s=Pr(no);H(()=>{if(n.routeMessage?.name){const c=s?.querySelector("#overview-scroll-container"),d=s?.querySelector(`#react-scan-overview-bar-${n.routeMessage.name}`);if(c&&d){const p=d.getBoundingClientRect().top-c.getBoundingClientRect().top;c.scrollTop=c.scrollTop+p}}},[n.route]),H(()=>{n.route==="other-visualization"&&o(c=>n.routeMessage?.name?[n.routeMessage.name]:c)},[n.route]);const l=i.reduce((c,d)=>c+d.time,0);return a("div",{className:"rounded-sm border border-zinc-800 text-xs",children:[a("div",{className:"p-2 border-b border-zinc-800 bg-zinc-900/50",children:a("div",{className:"flex items-center justify-between",children:[a("h3",{className:"text-xs font-medium",children:"What was time spent on?"}),a("span",{className:"text-xs text-zinc-400",children:["Total: ",l.toFixed(0),"ms"]})]})}),a("div",{className:"divide-y divide-zinc-800",children:i.map(c=>{const d=r.includes(c.kind);return a("div",{id:`react-scan-overview-bar-${c.kind}`,children:[a("button",{onClick:()=>o(p=>p.includes(c.kind)?p.filter(u=>u!==c.kind):[...p,c.kind]),className:"w-full px-3 py-2 flex items-center gap-4 hover:bg-zinc-800/50 transition-colors",children:a("div",{className:"flex-1",children:[a("div",{className:"flex items-center justify-between mb-2",children:[a("div",{className:"flex items-center gap-0.5",children:[a("svg",{className:`h-4 w-4 text-zinc-400 transition-transform ${d?"rotate-90":""}`,fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:a("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5l7 7-7 7"})}),a("span",{className:"font-medium flex items-center text-left",children:c.name})]}),a("span",{className:" text-zinc-400",children:[c.time.toFixed(0),"ms"]})]}),a("div",{className:"h-1 bg-zinc-800 rounded-full overflow-hidden",children:a("div",{className:`h-full ${c.color} transition-all`,style:{width:`${c.time/l*100}%`}})})]})}),d&&a("div",{className:"bg-zinc-900/30 border-t border-zinc-800 px-2.5 py-3",children:a("p",{className:" text-zinc-400 mb-4 text-xs",children:Ae(()=>{switch(e.kind){case"interaction":switch(c.kind){case"render":return a(ut,{input:Od(e)});case"other-javascript":return a(ut,{input:jd(e)});case"other-not-javascript":return a(ut,{input:Pd(e)})}case"dropped-frames":switch(c.kind){case"total-processing-time":return a(ut,{input:{kind:"total-processing",data:{time:ge(e.timing)}}});case"render":return a(X,{children:a(ut,{input:{kind:"render",data:{topByTime:e.groupedFiberRenders.toSorted((p,u)=>u.totalTime-p.totalTime).slice(0,3).map(p=>({name:p.name,percentage:p.totalTime/ge(e.timing)}))}}})});case"other-frame-drop":return a(ut,{input:{kind:"other"}})}}})})})]},c.kind)})})]})},Pd=e=>{const t=e.groupedFiberRenders.reduce((r,o)=>r+o.count,0),n=e.timing.renderTime/ge(e.timing)*100;return t>100?{kind:"high-render-count-update-dom-draw-frame",data:{count:t,percentageOfTotal:n,copyButton:a(la,{})}}:{kind:"update-dom-draw-frame",data:{copyButton:a(la,{})}}},la=()=>{const[e,t]=U(!1),{notificationState:n}=Se();return a("button",{onClick:async()=>{n.selectedEvent&&(await navigator.clipboard.writeText(Nr("explanation",n.selectedEvent)),t(!0),setTimeout(()=>t(!1),1e3))},className:"bg-zinc-800 flex hover:bg-zinc-700 text-zinc-200 px-2 py-1 rounded gap-x-3",children:[a("span",{children:e?"Copied!":"Copy Prompt"}),a("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:w(["transition-transform duration-200",e&&"scale-110"]),children:e?a("path",{d:"M20 6L9 17l-5-5"}):a(X,{children:[a("rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}),a("path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"})]})})]})},Od=e=>e.timing.renderTime/ge(e.timing)>.3?{kind:"render",data:{topByTime:e.groupedFiberRenders.toSorted((t,n)=>n.totalTime-t.totalTime).slice(0,3).map(t=>({percentage:t.totalTime/ge(e.timing),name:t.name}))}}:{kind:"other"},jd=e=>{const t=e.groupedFiberRenders.reduce((n,r)=>n+r.count,0);return e.timing.otherJSTime/ge(e.timing)<.2?{kind:"js-explanation-base"}:e.groupedFiberRenders.find(n=>n.count>200)||e.groupedFiberRenders.reduce((n,r)=>n+r.count,0)>500?{kind:"high-render-count-high-js",data:{renderCount:t,topByCount:e.groupedFiberRenders.filter(n=>n.count>100).toSorted((n,r)=>r.count-n.count).slice(0,3)}}:e.timing.otherJSTime/ge(e.timing)>.3?e.timing.renderTime>.2?{kind:"js-explanation-base"}:{kind:"low-render-count-high-js",data:{renderCount:t}}:{kind:"js-explanation-base"}},ut=({input:e})=>{switch(e.kind){case"total-processing":return a("div",{className:w(["text-[#E4E4E7] text-[10px] leading-6 flex flex-col gap-y-2"]),children:[a("p",{children:["This is the time it took to draw the entire frame that was presented to the user. To be at 60FPS, this number needs to be ","<=16ms"]}),a("p",{children:'To debug the issue, check the "Ranked" tab to see if there are significant component renders'}),a("p",{children:"On a production React build, React Scan can't access the time it took for component to render. To get that information, run React Scan on a development build"}),a("p",{children:["To understand precisely what caused the slowdown while in production, use the ",a("strong",{children:"Chrome profiler"})," and analyze the function call times."]}),a("p",{})]});case"render":return a("div",{className:w(["text-[#E4E4E7] text-[10px] leading-6 flex flex-col gap-y-2"]),children:[a("p",{children:"This is the time it took React to run components, and internal logic to handle the output of your component."}),a("div",{className:w(["flex flex-col"]),children:[a("p",{children:"The slowest components for this time period were:"}),e.data.topByTime.map(t=>a("div",{children:[a("strong",{children:t.name}),":"," ",(t.percentage*100).toFixed(0),"% of total"]},t.name))]}),a("p",{children:'To view the render times of all your components, and what caused them to render, go to the "Ranked" tab'}),a("p",{children:'The "Ranked" tab shows the render times of every component.'}),a("p",{children:"The render times of the same components are grouped together into one bar."}),a("p",{children:"Clicking the component will show you what props, state, or context caused the component to re-render."})]});case"js-explanation-base":return a("div",{className:w(["text-[#E4E4E7] text-[10px] leading-6 flex flex-col gap-y-2"]),children:[a("p",{children:"This is the period when JavaScript hooks and other JavaScript outside of React Renders run."}),a("p",{children:["The most common culprit for high JS time is expensive hooks, like expensive callbacks inside of ",a("code",{children:"useEffect"}),"'s or a large number of useEffect's called, but this can also be JavaScript event handlers (",a("code",{children:"'onclick'"}),", ",a("code",{children:"'onchange'"}),") that performed expensive computation."]}),a("p",{children:"If you have lots of components rendering that call hooks, like useEffect, it can add significant overhead even if the callbacks are not expensive. If this is the case, you can try optimizing the renders of those components to avoid the hook from having to run."}),a("p",{children:["You should profile your app using the"," ",a("strong",{children:"Chrome DevTools profiler"})," to learn exactly which functions took the longest to execute."]})]});case"high-render-count-high-js":return a("div",{className:w(["text-[#E4E4E7] text-[10px] leading-6 flex flex-col gap-y-2"]),children:[a("p",{children:"This is the period when JavaScript hooks and other JavaScript outside of React Renders run."}),e.data.renderCount===0?a(X,{children:[a("p",{children:"There were no renders, which means nothing related to React caused this slowdown. The most likely cause of the slowdown is a slow JavaScript event handler, or code related to a Web API"}),a("p",{children:["You should try to reproduce the slowdown while profiling your website with the",a("strong",{children:"Chrome DevTools profiler"})," to see exactly what functions took the longest to execute."]})]}):a(X,{children:[" ",a("p",{children:["There were ",a("strong",{children:e.data.renderCount})," renders, which could have contributed to the high JavaScript/Hook time if they ran lots of hooks, like ",a("code",{children:"useEffects"}),"."]}),a("div",{className:w(["flex flex-col"]),children:[a("p",{children:"You should try optimizing the renders of:"}),e.data.topByCount.map(t=>a("div",{children:["- ",a("strong",{children:t.name})," (rendered ",t.count,"x)"]},t.name))]}),"and then checking if the problem still exists.",a("p",{children:["You can also try profiling your app using the"," ",a("strong",{children:"Chrome DevTools profiler"})," to see exactly what functions took the longest to execute."]})]})]});case"low-render-count-high-js":return a("div",{className:w(["text-[#E4E4E7] text-[10px] leading-6 flex flex-col gap-y-2"]),children:[a("p",{children:"This is the period when JavaScript hooks and other JavaScript outside of React Renders run."}),a("p",{children:["There were only ",a("strong",{children:e.data.renderCount})," renders detected, which means either you had very expensive hooks like"," ",a("code",{children:"useEffect"}),"/",a("code",{children:"useLayoutEffect"}),", or there is other JavaScript running during this interaction that took up the majority of the time."]}),a("p",{children:["To understand precisely what caused the slowdown, use the"," ",a("strong",{children:"Chrome profiler"})," and analyze the function call times."]})]});case"high-render-count-update-dom-draw-frame":return a("div",{className:w(["text-[#E4E4E7] text-[10px] leading-6 flex flex-col gap-y-2"]),children:[a("p",{children:"These are the calculations the browser is forced to do in response to the JavaScript that ran during the interaction."}),a("p",{children:"This can be caused by CSS updates/CSS recalculations, or new DOM elements/DOM mutations."}),a("p",{children:["During this interaction, there were"," ",a("strong",{children:e.data.count})," renders, which was"," ",a("strong",{children:[e.data.percentageOfTotal.toFixed(0),"%"]})," of the time spent processing"]}),a("p",{children:"The work performed as a result of the renders may have forced the browser to spend a lot of time to draw the next frame."}),a("p",{children:'You can try optimizing the renders to see if the performance problem still exists using the "Ranked" tab.'}),a("p",{children:"If you use an AI-based code editor, you can export the performance data collected as a prompt."}),a("p",{children:e.data.copyButton}),a("p",{children:"Provide this formatted data to the model and ask it to find, or fix, what could be causing this performance problem."}),a("p",{children:'For a larger selection of prompts, try the "Prompts" tab'})]});case"update-dom-draw-frame":return a("div",{className:w(["text-[#E4E4E7] text-[10px] leading-6 flex flex-col gap-y-2"]),children:[a("p",{children:"These are the calculations the browser is forced to do in response to the JavaScript that ran during the interaction."}),a("p",{children:"This can be caused by CSS updates/CSS recalculations, or new DOM elements/DOM mutations."}),a("p",{children:"If you use an AI-based code editor, you can export the performance data collected as a prompt."}),a("p",{children:e.data.copyButton}),a("p",{children:"Provide this formatted data to the model and ask it to find, or fix, what could be causing this performance problem."}),a("p",{children:'For a larger selection of prompts, try the "Prompts" tab'})]});case"other":return a("div",{className:w(["text-[#E4E4E7] text-[10px] leading-6 flex flex-col gap-y-2"]),children:[a("p",{children:["This is the time it took to run everything other than React renders. This can be hooks like ",a("code",{children:"useEffect"}),", other JavaScript not part of React, or work the browser has to do to update the DOM and draw the next frame."]}),a("p",{children:["To get a better picture of what happened, profile your app using the"," ",a("strong",{children:"Chrome profiler"})," when the performance problem arises."]})]})}},te=null,ae=null,Zn=null,Z=de({kind:"idle",current:null}),Qn=null,bt=()=>{Qn&&cancelAnimationFrame(Qn),Qn=requestAnimationFrame(()=>{if(!te||!ae)return;ae.clearRect(0,0,te.width,te.height);const e="hsl(271, 76%, 53%)",t=Z.value,{alpha:n,current:r}=Ae(()=>{switch(t.kind){case"transition":{const o=t.current?.alpha&&t.current.alpha>0?t.current:t.transitionTo;return{alpha:o?o.alpha:0,current:o}}case"move-out":return{alpha:t.current?.alpha??0,current:t.current};case"idle":return{alpha:1,current:t.current}}});switch(r?.rects.forEach(o=>{ae&&(ae.shadowColor=e,ae.shadowBlur=6,ae.strokeStyle=e,ae.lineWidth=2,ae.globalAlpha=n,ae.beginPath(),ae.rect(o.left,o.top,o.width,o.height),ae.stroke(),ae.shadowBlur=0,ae.beginPath(),ae.rect(o.left,o.top,o.width,o.height),ae.stroke())}),t.kind){case"move-out":if(t.current.alpha===0){Z.value={kind:"idle",current:null};return}t.current.alpha<=.01&&(t.current.alpha=0),t.current.alpha=Math.max(0,t.current.alpha-.03),bt();return;case"transition":if(t.current&&t.current.alpha>0){t.current.alpha=Math.max(0,t.current.alpha-.03),bt();return}if(t.transitionTo.alpha===1){Z.value={kind:"idle",current:t.transitionTo};return}t.transitionTo.alpha=Math.min(t.transitionTo.alpha+.03,1),bt();case"idle":return}})},er=null,Ld=e=>{if(te=document.createElement("canvas"),ae=te.getContext("2d",{alpha:!0}),!ae)return null;const t=window.devicePixelRatio||1,{innerWidth:n,innerHeight:r}=window;te.style.width=`${n}px`,te.style.height=`${r}px`,te.width=n*t,te.height=r*t,te.style.position="fixed",te.style.left="0",te.style.top="0",te.style.pointerEvents="none",te.style.zIndex="2147483600",ae.scale(t,t),e.appendChild(te),er&&window.removeEventListener("resize",er);const o=()=>{if(!te||!ae)return;const i=window.devicePixelRatio||1,{innerWidth:s,innerHeight:l}=window;te.style.width=`${s}px`,te.style.height=`${l}px`,te.width=s*i,te.height=l*i,ae.scale(i,i),bt()};return er=o,window.addEventListener("resize",o),Z.subscribe(()=>{requestAnimationFrame(()=>{bt()})}),Hd};function Hd(){Zn&&(cancelAnimationFrame(Zn),Zn=null),te?.parentNode&&te.parentNode.removeChild(te),te=null,ae=null}var At=()=>{const e=Z.value.current?Z.value.current:Z.value.kind==="transition"?Z.value.transitionTo:null;if(e){if(Z.value.kind==="transition"){Z.value={kind:"move-out",current:Z.value.current?.alpha===0?Z.value.transitionTo:Z.value.current??Z.value.transitionTo};return}Z.value={kind:"move-out",current:{alpha:0,...e}}}},Wd=({selectedEvent:e})=>{const t=ge(e.timing),n=t-e.timing.renderTime,[r]=U(In()),o=e.groupedFiberRenders.map(c=>({event:c,kind:"render",totalTime:r?c.count:c.totalTime})),i=Ae(()=>{switch(e.kind){case"dropped-frames":return e.timing.renderTime/t<.1;case"interaction":return(e.timing.otherJSTime+e.timing.renderTime)/t<.2}});e.kind==="interaction"&&!r&&o.push({kind:"other-javascript",totalTime:e.timing.otherJSTime}),i&&!r&&(e.kind==="interaction"?o.push({kind:"other-not-javascript",totalTime:ge(e.timing)-e.timing.renderTime-e.timing.otherJSTime}):o.push({kind:"other-frame-drop",totalTime:n}));const s=I({lastCallAt:null,timer:null}),l=o.reduce((c,d)=>c+d.totalTime,0);return a("div",{className:w(["flex flex-col h-full w-full gap-y-1"]),children:[Ae(()=>{if(r&&o.length===0)return a("div",{className:"flex flex-col items-center justify-center h-full text-zinc-400",children:[a("p",{className:"text-sm w-full text-left text-white mb-1.5",children:"No data available"}),a("p",{className:"text-x w-full text-lefts",children:"No data was collected during this period"})]});if(o.length===0)return a("div",{className:"flex flex-col items-center justify-center h-full text-zinc-400",children:[a("p",{className:"text-sm w-full text-left text-white mb-1.5",children:"No renders collected"}),a("p",{className:"text-x w-full text-lefts",children:"There were no renders during this period"})]})}),o.toSorted((c,d)=>d.totalTime-c.totalTime).map(c=>a(Si,{bars:o,bar:c,debouncedMouseEnter:s,totalBarTime:l,isProduction:r},c.kind==="render"?c.event.id:c.kind))]})},Ud=e=>e.current&&e.current.alpha>0?"fading-out":"fading-in",Si=({bar:e,debouncedMouseEnter:t,totalBarTime:n,isProduction:r,bars:o,depth:i=0})=>{const{setNotificationState:s,setRoute:l}=Se(),[c,d]=U(!1),p=e.kind==="render"?e.event.parents.size===0:!0,u=o.filter(g=>g.kind==="render"&&e.kind==="render"?e.event.parents.has(g.event.name)&&g.event.name!==e.event.name:!1),h=e.kind==="render"?Array.from(e.event.parents).filter(g=>!o.some(y=>y.kind==="render"&&y.event.name===g)):[],m=()=>{e.kind==="render"?(s(g=>({...g,selectedFiber:e.event})),l({route:"render-explanation",routeMessage:null})):l({route:"other-visualization",routeMessage:{kind:"auto-open-overview-accordion",name:e.kind}})};return a("div",{className:"w-full",children:[a("div",{className:w(["w-full flex items-center relative text-xs min-w-0"]),children:[a("button",{onMouseLeave:()=>{t.current.timer&&clearTimeout(t.current.timer),At()},onMouseEnter:async()=>{const g=async()=>{if(t.current.lastCallAt=Date.now(),e.kind!=="render"){const S=Z.value.current?Z.value.current:Z.value.kind==="transition"?Z.value.transitionTo:null;if(!S){Z.value={kind:"idle",current:null};return}Z.value={kind:"move-out",current:{alpha:0,...S}};return}const y=Z.value,x=Ae(()=>{switch(y.kind){case"transition":return y.transitionTo;case"idle":case"move-out":return y.current}}),f=[];if(y.kind==="transition"){const S=Ud(y);Ae(()=>{switch(S){case"fading-in":Z.value={kind:"transition",current:y.transitionTo,transitionTo:{rects:f,alpha:0,name:e.event.name}};return;case"fading-out":Z.value={kind:"transition",current:Z.value.current?{alpha:0,...Z.value.current}:null,transitionTo:{rects:f,alpha:0,name:e.event.name}};return}})}else Z.value={kind:"transition",transitionTo:{rects:f,alpha:0,name:e.event.name},current:x?{alpha:0,...x}:null};const b=e.event.elements.filter(S=>S instanceof Element);for await(const S of mi(b))S.forEach(({boundingClientRect:T})=>{f.push(T)}),bt()};if(t.current.lastCallAt&&Date.now()-t.current.lastCallAt<200){t.current.timer&&clearTimeout(t.current.timer),t.current.timer=setTimeout(()=>{g()},200);return}g()},onClick:m,className:w(["h-full w-[90%] flex items-center hover:bg-[#0f0f0f] rounded-l-md min-w-0 relative"]),children:[a("div",{style:{minWidth:"fit-content",width:`${e.totalTime/n*100}%`},className:w(["flex items-center rounded-sm text-white text-xs h-[28px] shrink-0",e.kind==="render"&&"bg-[#412162] group-hover:bg-[#5b2d89]",e.kind==="other-frame-drop"&&"bg-[#44444a] group-hover:bg-[#6a6a6a]",e.kind==="other-javascript"&&"bg-[#efd81a6b] group-hover:bg-[#efda1a2f]",e.kind==="other-not-javascript"&&"bg-[#214379d4] group-hover:bg-[#21437982]"])}),a("div",{className:w(["absolute inset-0 flex items-center px-2","min-w-0"]),children:a("div",{className:"flex items-center gap-x-2 min-w-0 w-full",children:[a("span",{className:w(["truncate"]),children:Ae(()=>{switch(e.kind){case"other-frame-drop":return"JavaScript, DOM updates, Draw Frame";case"other-javascript":return"JavaScript/React Hooks";case"other-not-javascript":return"Update DOM and Draw New Frame";case"render":return e.event.name}})}),e.kind==="render"&&wd(e.event)&&a("div",{style:{lineHeight:"10px"},className:w(["px-1 py-0.5 bg-[#6a369e] flex items-center rounded-sm font-semibold text-[8px] shrink-0"]),children:"Memoizable"})]})})]}),a("button",{onClick:()=>e.kind==="render"&&!p&&d(!c),className:w(["flex items-center min-w-fit shrink-0 rounded-r-md h-[28px]",!p&&"hover:bg-[#0f0f0f]",e.kind==="render"&&!p?"cursor-pointer":"cursor-default"]),children:[a("div",{className:"w-[20px] flex items-center justify-center",children:e.kind==="render"&&!p&&a(ki,{className:w("transition-transform",c&&"rotate-90"),size:16})}),a("div",{style:{minWidth:p?"fit-content":r?"30px":"60px"},className:"flex items-center justify-end gap-x-1",children:[e.kind==="render"&&a("span",{className:w(["text-[10px]"]),children:["x",e.event.count]}),(e.kind!=="render"||!r)&&a("span",{className:"text-[10px] text-[#7346a0] pr-1",children:[e.totalTime<1?"<1":e.totalTime.toFixed(0),"ms"]})]})]}),i===0&&a("div",{className:w(["absolute right-0 top-1/2 transition-none -translate-y-1/2 bg-white text-black px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity mr-16","pointer-events-none"]),children:"Click to learn more"})]}),c&&(u.length>0||h.length>0)&&a("div",{className:"pl-3 flex flex-col gap-y-1 mt-1",children:[u.toSorted((g,y)=>y.totalTime-g.totalTime).map((g,y)=>a(Si,{depth:i+1,bar:g,debouncedMouseEnter:t,totalBarTime:n,isProduction:r,bars:o},y)),h.map(g=>a("div",{className:"w-full",children:a("div",{className:"w-full flex items-center relative text-xs",children:a("div",{className:"h-full w-full flex items-center relative",children:[a("div",{className:"flex items-center rounded-sm text-white text-xs h-[28px] w-full"}),a("div",{className:"absolute inset-0 flex items-center px-2",children:a("span",{className:"truncate whitespace-nowrap text-white/70 w-full",children:g})})]})})},g))]})]})},Yd=({selectedEvent:e,selectedFiber:t})=>{const{setRoute:n}=Se(),[r,o]=U(!0),[i]=U(In());Dr(()=>{const l=localStorage.getItem("react-scan-tip-shown"),c=l==="true"?!0:l==="false"?!1:null;if(c===null){o(!0),localStorage.setItem("react-scan-tip-is-shown","true");return}c||o(!1)},[]);const s=t.changes.context.length===0&&t.changes.props.length===0&&t.changes.state.length===0;return a("div",{className:w(["w-full min-h-fit h-full flex flex-col py-4 pt-0 rounded-sm"]),children:[a("div",{className:w(["flex items-start gap-x-4 "]),children:[a("button",{onClick:()=>{n({route:"render-visualization",routeMessage:null})},className:w(["text-white hover:bg-[#34343b] flex gap-x-1 justify-center items-center mb-4 w-fit px-2.5 py-1.5 text-xs rounded-sm bg-[#18181B]"]),children:[a(kd,{size:14})," ",a("span",{children:"Overview"})]}),a("div",{className:w(["flex flex-col gap-y-1"]),children:[a("div",{className:w(["text-sm font-bold text-white overflow-x-hidden"]),children:a("div",{className:"flex items-center gap-x-2 truncate",children:t.name})}),a("div",{className:w(["flex gap-x-2"]),children:[!i&&a(X,{children:a("div",{className:w(["text-xs text-gray-400"]),children:["• Render time: ",t.totalTime.toFixed(0),"ms"]})}),a("div",{className:w(["text-xs text-gray-400 mb-4"]),children:["• Renders: ",t.count,"x"]})]})]})]}),r&&!s&&a("div",{className:w(["w-full mb-4 bg-[#0A0A0A] border border-[#27272A] rounded-sm overflow-hidden flex relative"]),children:[a("button",{onClick:()=>{o(!1),localStorage.setItem("react-scan-tip-shown","false")},className:w(["absolute right-2 top-2 rounded-sm p-1 hover:bg-[#18181B]"]),children:a(Cn,{size:12})}),a("div",{className:w(["w-1 bg-[#d36cff]"])}),a("div",{className:w(["flex-1"]),children:[a("div",{className:w(["px-3 py-2 text-gray-100 text-xs font-semibold"]),children:"How to stop renders"}),a("div",{className:w(["px-3 pb-2 text-gray-400 text-[10px]"]),children:"Stop the following props, state and context from changing between renders, and wrap the component in React.memo if not already"})]})]}),s&&a("div",{className:w(["w-full mb-4 bg-[#0A0A0A] border border-[#27272A] rounded-sm overflow-hidden flex"]),children:[a("div",{className:w(["w-1 bg-[#d36cff]"])}),a("div",{className:w(["flex-1"]),children:[a("div",{className:w(["px-3 py-2 text-gray-100 text-sm font-semibold"]),children:"No changes detected"}),a("div",{className:w(["px-3 pb-2 text-gray-400 text-xs"]),children:"This component would not of rendered if it was memoized"})]})]}),a("div",{className:w(["flex w-full"]),children:[a("div",{className:w(["flex flex-col border border-[#27272A] rounded-l-sm overflow-hidden w-1/3"]),children:[a("div",{className:w(["text-[14px] font-semibold px-2 py-2 bg-[#18181B] text-white flex justify-center"]),children:"Changed Props"}),t.changes.props.length>0?t.changes.props.toSorted((l,c)=>c.count-l.count).map(l=>a("div",{className:w(["flex flex-col justify-between items-center border-t overflow-x-auto border-[#27272A] px-1 py-1 text-wrap bg-[#0A0A0A] text-[10px]"]),children:[a("span",{className:w(["text-white "]),children:l.name}),a("div",{className:w([" text-[8px]  text-[#d36cff] pl-1 py-1 "]),children:[l.count,"/",t.count,"x"]})]},l.name)):a("div",{className:w(["flex items-center justify-center h-full bg-[#0A0A0A] text-[#A1A1AA] border-t border-[#27272A]"]),children:"No changes"})]}),a("div",{className:w(["flex flex-col border border-[#27272A] border-l-0 overflow-hidden w-1/3"]),children:[a("div",{className:w([" text-[14px] font-semibold px-2 py-2 bg-[#18181B] text-white flex justify-center"]),children:"Changed State"}),t.changes.state.length>0?t.changes.state.toSorted((l,c)=>c.count-l.count).map(l=>a("div",{className:w(["flex flex-col justify-between items-center border-t overflow-x-auto border-[#27272A] px-1 py-1 text-wrap bg-[#0A0A0A] text-[10px]"]),children:[a("span",{className:w(["text-white "]),children:["index ",l.index]}),a("div",{className:w(["rounded-full  text-[#d36cff] pl-1 py-1 text-[8px]"]),children:[l.count,"/",t.count,"x"]})]},l.index)):a("div",{className:w(["flex items-center justify-center h-full bg-[#0A0A0A] text-[#A1A1AA] border-t border-[#27272A]"]),children:"No changes"})]}),a("div",{className:w(["flex flex-col border border-[#27272A] border-l-0 rounded-r-sm overflow-hidden w-1/3"]),children:[a("div",{className:w([" text-[14px] font-semibold px-2 py-2 bg-[#18181B] text-white flex justify-center"]),children:"Changed Context"}),t.changes.context.length>0?t.changes.context.toSorted((l,c)=>c.count-l.count).map(l=>a("div",{className:w(["flex flex-col justify-between items-center border-t  border-[#27272A] px-1 py-1 bg-[#0A0A0A] text-[10px] overflow-x-auto"]),children:[a("span",{className:w(["text-white "]),children:l.name}),a("div",{className:w(["rounded-full text-[#d36cff] pl-1 py-1 text-[8px] text-wrap"]),children:[l.count,"/",t.count,"x"]})]},l.name)):a("div",{className:w(["flex items-center justify-center h-full bg-[#0A0A0A] text-[#A1A1AA] border-t border-[#27272A] py-2"]),children:"No changes"})]})]})]})},Bd=()=>{const{notificationState:e,setNotificationState:t}=Se(),[n,r]=U("..."),o=I(null);if(H(()=>{const i=setInterval(()=>{r(s=>s==="..."?"":s+".")},500);return()=>clearInterval(i)},[]),!e.selectedEvent)return a("div",{ref:o,className:w(["h-full w-full flex flex-col items-center justify-center relative py-2 px-4"]),children:[a("div",{className:w(["p-2 flex justify-center items-center border-[#27272A] absolute top-0 right-0"]),children:a("button",{onClick:()=>{Q.value={view:"none"}},children:a(Cn,{size:18,className:"text-[#6F6F78]"})})}),a("div",{className:w(["flex flex-col items-start pt-5 bg-[#0A0A0A] p-5 rounded-sm max-w-md"," shadow-lg"]),children:a("div",{className:w(["flex flex-col items-start gap-y-4"]),children:[a("div",{className:w(["flex items-center"]),children:a("span",{className:w(["text-zinc-400 font-medium text-[17px]"]),children:["Scanning for slowdowns",n]})}),e.events.length!==0&&a("p",{className:w(["text-xs"]),children:["Click on an item in the"," ",a("span",{className:w(["text-purple-400"]),children:"History"})," list to get started"]}),a("p",{className:w(["text-zinc-600 text-xs"]),children:"You don't need to keep this panel open for React Scan to record slowdowns"}),a("p",{className:w(["text-zinc-600 text-xs"]),children:"Enable audio alerts to hear a delightful ding every time a large slowdown is recorded"}),a("button",{onClick:()=>{if(e.audioNotificationsOptions.enabled){t(s=>(s.audioNotificationsOptions.audioContext?.state!=="closed"&&s.audioNotificationsOptions.audioContext?.close(),localStorage.setItem("react-scan-notifications-audio","false"),{...s,audioNotificationsOptions:{audioContext:null,enabled:!1}}));return}localStorage.setItem("react-scan-notifications-audio","true");const i=new AudioContext;Ur(i),t(s=>({...s,audioNotificationsOptions:{enabled:!0,audioContext:i}}))},className:w(["px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-sm w-full"," text-sm flex items-center gap-x-2 justify-center"]),children:e.audioNotificationsOptions.enabled?a(X,{children:a("span",{className:"flex items-center gap-x-1",children:"Disable audio alerts"})}):a(X,{children:a("span",{className:"flex items-center gap-x-1",children:"Enable audio alerts"})})})]})})]});switch(e.route){case"render-visualization":return a(Zt,{children:a(Wd,{selectedEvent:e.selectedEvent})});case"render-explanation":if(!e.selectedFiber)throw new Error("Invariant: must have selected fiber when viewing render explanation");return a(Zt,{children:a(Yd,{selectedFiber:e.selectedFiber,selectedEvent:e.selectedEvent})});case"other-visualization":return a(Zt,{children:a("div",{className:w(["flex w-full h-full flex-col overflow-y-auto"]),id:"overview-scroll-container",children:a(Dd,{selectedEvent:e.selectedEvent})})});case"optimize":return a(Zt,{children:a(Fd,{selectedEvent:e.selectedEvent})})}e.route},Zt=({children:e})=>{const{notificationState:t}=Se();if(!t.selectedEvent)throw new Error("Invariant: d must have selected event when viewing render explanation");return a("div",{className:w(["w-full h-full flex flex-col gap-y-2"]),children:[a("div",{className:w(["h-[50px] w-full"]),children:a(Nd,{selectedEvent:t.selectedEvent})}),a("div",{className:w(["h-calc(100%-50px) flex flex-col overflow-y-auto px-3"]),children:e})]})},Vd=({selectedEvent:e})=>{const t=Xt(e);switch(e.kind){case"interaction":return a("div",{className:w(["w-full flex border-b border-[#27272A] min-h-[48px]"]),children:a("div",{className:w(["min-w-fit w-full justify-start flex items-center border-r border-[#27272A] pl-5 pr-2 text-sm gap-x-4"]),children:[a("div",{className:w(["flex items-center gap-x-2 "]),children:[a("span",{className:w(["text-[#5a5a5a] mr-0.5"]),children:e.type==="click"?"Clicked ":"Typed in "}),a("span",{children:Ut(e.componentPath)}),a("div",{className:w(["w-fit flex items-center justify-center h-fit text-white px-1 rounded-sm font-semibold text-[10px] whitespace-nowrap",t==="low"&&"bg-green-500/50",t==="needs-improvement"&&"bg-[#b77116]",t==="high"&&"bg-[#b94040]"]),children:[ge(e.timing).toFixed(0),"ms processing time"]})]}),a("div",{className:w(["flex items-center gap-x-2  justify-end ml-auto"]),children:a("div",{className:w(["p-2 flex justify-center items-center border-[#27272A]"]),children:a("button",{onClick:()=>{Q.value={view:"none"}},title:"Close",children:a(Cn,{size:18,className:"text-[#6F6F78]"})})})})]})});case"dropped-frames":return a("div",{className:w(["w-full flex border-b border-[#27272A] min-h-[48px]"]),children:a("div",{className:w(["min-w-fit w-full justify-start flex items-center border-r border-[#27272A] pl-5 pr-2 text-sm gap-x-4"]),children:[a("div",{className:w(["flex items-center gap-x-2 "]),children:["FPS Drop",a("div",{className:w(["w-fit flex items-center justify-center h-fit text-white px-1 rounded-sm font-semibold text-[10px] whitespace-nowrap",t==="low"&&"bg-green-500/50",t==="needs-improvement"&&"bg-[#b77116]",t==="high"&&"bg-[#b94040]"]),children:["dropped to ",e.fps," FPS"]})]}),a("div",{className:w(["flex items-center gap-x-2 w-2/4 justify-end ml-auto"]),children:a("div",{className:w(["p-2 flex justify-center items-center border-[#27272A]"]),children:a("button",{onClick:()=>{Q.value={view:"none"}},children:a(Cn,{size:18,className:"text-[#6F6F78]"})})})})]})})}},Xd=({flashingItemsCount:e,totalEvents:t})=>{const[n,r]=U(!1),o=I(0),i=I(0);return H(()=>{if(o.current>=t)return;const s=Date.now(),l=250,c=s-i.current;if(c>=l){r(!1);const d=setTimeout(()=>{o.current=t,i.current=Date.now(),r(!0),setTimeout(()=>{r(!1)},2e3)},50);return()=>clearTimeout(d)}else{const d=l-c,p=setTimeout(()=>{r(!1),setTimeout(()=>{o.current=t,i.current=Date.now(),r(!0),setTimeout(()=>{r(!1)},2e3)},50)},d);return()=>clearTimeout(p)}},[e]),n},ca=({item:e,shouldFlash:t})=>{const[n,r]=U(!1),o=e.events.map(Xt).reduce((s,l)=>{switch(l){case"high":return"high";case"needs-improvement":return s==="high"?"high":"needs-improvement";case"low":return s}},"low"),i=Xd({flashingItemsCount:e.events.reduce((s,l)=>t(l.id)?s+1:s,0),totalEvents:e.events.length});return a("div",{className:w(["flex flex-col gap-y-0.5"]),children:[a("button",{onClick:()=>r(s=>!s),className:w(["pl-2 py-1.5  text-sm flex items-center rounded-sm hover:bg-[#18181B] relative overflow-hidden",i&&!n&&"after:absolute after:inset-0 after:bg-purple-500/30 after:animate-[fadeOut_1s_ease-out_forwards]"]),children:[a("div",{className:w(["w-4/5 flex items-center justify-start h-full text-xs truncate gap-x-1.5"]),children:[a("span",{className:w(["min-w-fit"]),children:a(ki,{className:w(["text-[#A1A1AA] transition-transform",n?"rotate-90":""]),size:14},`chevron-${e.timestamp}`)}),a("span",{className:w(["text-xs"]),children:e.kind==="collapsed-frame-drops"?"FPS Drops":Ut(e.events.at(0)?.componentPath??[])})]}),a("div",{className:w(["ml-auto min-w-fit flex justify-end items-center"]),children:a("div",{style:{lineHeight:"10px"},className:w(["w-fit flex items-center text-[10px] justify-center h-full text-white px-1 py-1 rounded-sm font-semibold",o==="low"&&"bg-green-500/60",o==="needs-improvement"&&"bg-[#b77116] text-[10px]",o==="high"&&"bg-[#b94040]"]),children:["x",e.events.length]})})]}),n&&a(qd,{children:e.events.toSorted((s,l)=>l.timestamp-s.timestamp).map(s=>a(Ci,{event:s,shouldFlash:t(s.id)}))})]})},qd=({children:e})=>a("div",{className:"relative pl-6 flex flex-col gap-y-1",children:[a("div",{className:"absolute left-3 top-0 bottom-0 w-px bg-[#27272A]"}),e]}),Gd=e=>{const t=I([]),[n,r]=U(new Set),o=I(!0);return H(()=>{if(o.current){o.current=!1,t.current=e;return}const i=new Set(e.map(c=>c.id)),s=new Set(t.current.map(c=>c.id)),l=new Set;i.forEach(c=>{s.has(c)||l.add(c)}),l.size>0&&(r(l),setTimeout(()=>{r(new Set)},2e3)),t.current=e},[e]),i=>n.has(i)},Jd=({shouldFlash:e})=>{const[t,n]=U(e);return H(()=>{if(e){n(!0);const r=setTimeout(()=>{n(!1)},1e3);return()=>clearTimeout(r)}},[e]),t},Ci=({event:e,shouldFlash:t})=>{const{notificationState:n,setNotificationState:r}=Se(),o=Xt(e),i=Jd({shouldFlash:t});switch(e.kind){case"interaction":return a("button",{onClick:()=>{r(s=>({...s,selectedEvent:e,route:"render-visualization",selectedFiber:null}))},className:w(["pl-2 py-1.5  text-sm flex w-full items-center rounded-sm hover:bg-[#18181B] relative overflow-hidden",e.id===n.selectedEvent?.id&&"bg-[#18181B]",i&&"after:absolute after:inset-0 after:bg-purple-500/30 after:animate-[fadeOut_1s_ease-out_forwards]"]),children:[a("div",{className:w(["w-4/5 flex items-center justify-start h-full gap-x-1.5"]),children:[a("span",{className:w(["min-w-fit text-xs"]),children:Ae(()=>{switch(e.type){case"click":return a(_d,{size:14});case"keyboard":return a(Sd,{size:14})}})}),a("span",{className:w(["text-xs pr-1 truncate"]),children:Ut(e.componentPath)})]}),a("div",{className:w([" min-w-fit flex justify-end items-center ml-auto"]),children:a("div",{style:{lineHeight:"10px"},className:w(["gap-x-0.5 w-fit flex items-end justify-center h-full text-white px-1 py-1 rounded-sm font-semibold text-[10px]",o==="low"&&"bg-green-500/50",o==="needs-improvement"&&"bg-[#b77116] text-[10px]",o==="high"&&"bg-[#b94040]"]),children:a("div",{style:{lineHeight:"10px"},className:w(["text-[10px] text-white flex items-end"]),children:[ge(e.timing).toFixed(0),"ms"]})})})]});case"dropped-frames":return a("button",{onClick:()=>{r(s=>({...s,selectedEvent:e,route:"render-visualization",selectedFiber:null}))},className:w(["pl-2 py-1.5  w-full text-sm flex items-center rounded-sm hover:bg-[#18181B] relative overflow-hidden",e.id===n.selectedEvent?.id&&"bg-[#18181B]",i&&"after:absolute after:inset-0 after:bg-purple-500/30 after:animate-[fadeOut_1s_ease-out_forwards]"]),children:[a("div",{className:w(["w-4/5 flex items-center justify-start h-full text-xs truncate"]),children:[a(Td,{size:14,className:"mr-1.5"})," FPS Drop"]}),a("div",{className:w([" min-w-fit flex justify-end items-center ml-auto"]),children:a("div",{style:{lineHeight:"10px"},className:w(["w-fit flex items-center justify-center h-full text-white px-1 py-1 rounded-sm text-[10px] font-bold",o==="low"&&"bg-green-500/60",o==="needs-improvement"&&"bg-[#b77116] text-[10px]",o==="high"&&"bg-[#b94040]"]),children:[e.fps," FPS"]})})]})}},Kd=e=>e.reduce((t,n)=>{const r=t.at(-1);if(!r)return[{kind:"single",event:n,timestamp:n.timestamp}];switch(r.kind){case"collapsed-keyboard":return n.kind==="interaction"&&n.type==="keyboard"&&n.componentPath.join("-")===r.events[0].componentPath.join("-")?[...t.filter(o=>o!==r),{kind:"collapsed-keyboard",events:[...r.events,n],timestamp:Math.max(...[...r.events,n].map(o=>o.timestamp))}]:[...t,{kind:"single",event:n,timestamp:n.timestamp}];case"single":return r.event.kind==="interaction"&&r.event.type==="keyboard"&&n.kind==="interaction"&&n.type==="keyboard"&&r.event.componentPath.join("-")===n.componentPath.join("-")?[...t.filter(o=>o!==r),{kind:"collapsed-keyboard",events:[r.event,n],timestamp:Math.max(r.event.timestamp,n.timestamp)}]:r.event.kind==="dropped-frames"&&n.kind==="dropped-frames"?[...t.filter(o=>o!==r),{kind:"collapsed-frame-drops",events:[r.event,n],timestamp:Math.max(r.event.timestamp,n.timestamp)}]:[...t,{kind:"single",event:n,timestamp:n.timestamp}];case"collapsed-frame-drops":return n.kind==="dropped-frames"?[...t.filter(o=>o!==r),{kind:"collapsed-frame-drops",events:[...r.events,n],timestamp:Math.max(...[...r.events,n].map(o=>o.timestamp))}]:[...t,{kind:"single",event:n,timestamp:n.timestamp}]}},[]),Ti=(e=150)=>{const{notificationState:t}=Se(),[n,r]=U(t.events);return H(()=>{setTimeout(()=>{r(t.events)},e)},[t.events]),[n,r]},Zd=()=>{const{notificationState:e,setNotificationState:t}=Se(),n=Gd(e.events),[r,o]=Ti(),i=Kd(r).toSorted((s,l)=>l.timestamp-s.timestamp);return a("div",{className:w(["w-full h-full gap-y-2 flex flex-col border-r border-[#27272A] overflow-y-auto"]),children:[a("div",{className:w(["text-sm text-[#65656D] pl-3 pr-1 w-full flex items-center justify-between"]),children:[a("span",{children:"History"}),a(_i,{wrapperProps:{className:"h-full flex items-center justify-center ml-auto"},triggerContent:a("button",{className:w(["hover:bg-[#18181B] rounded-full p-2"]),title:"Clear all events",onClick:()=>{Wt.getState().actions.clear(),t(s=>({...s,selectedEvent:null,selectedFiber:null,route:s.route==="other-visualization"?"other-visualization":"render-visualization"})),o([])},children:a(Cd,{className:w([""]),size:16})}),children:a("div",{className:w(["w-full flex justify-center"]),children:"Clear all events"})})]}),a("div",{className:w(["flex flex-col px-1 gap-y-1"]),children:[i.length===0&&a("div",{className:w(["flex items-center justify-center text-zinc-500 text-sm py-4"]),children:"No Events"}),i.map(s=>Ae(()=>{switch(s.kind){case"collapsed-keyboard":return a(ca,{shouldFlash:n,item:s});case"single":return a(Ci,{event:s.event,shouldFlash:n(s.event.id)},s.event.id);case"collapsed-frame-drops":return a(ca,{shouldFlash:n,item:s})}}))]})]})},Qd=e=>Object.values(e).map(t=>({id:Ee(),totalTime:t.nodeInfo.reduce((n,r)=>n+r.selfTime,0),count:t.nodeInfo.length,name:t.nodeInfo[0].name,deletedAll:!1,parents:t.parents,hasMemoCache:t.hasMemoCache,wasFiberRenderMount:t.wasFiberRenderMount,elements:t.nodeInfo.map(n=>n.element),changes:{context:t.changes.fiberContext.current.filter(n=>t.changes.fiberContext.changesCounts.get(n.name)).map(n=>({name:String(n.name),count:t.changes.fiberContext.changesCounts.get(n.name)??0})),props:t.changes.fiberProps.current.filter(n=>t.changes.fiberProps.changesCounts.get(n.name)).map(n=>({name:String(n.name),count:t.changes.fiberProps.changesCounts.get(n.name)??0})),state:t.changes.fiberState.current.filter(n=>t.changes.fiberState.changesCounts.get(Number(n.name))).map(n=>({index:n.name,count:t.changes.fiberState.changesCounts.get(Number(n.name))??0}))}})),eu=e=>{H(()=>{const n=setInterval(()=>{e.forEach(r=>{r.groupedFiberRenders&&r.groupedFiberRenders.forEach(o=>{if(o.deletedAll)return;if(!o.elements||o.elements.length===0){o.deletedAll=!0;return}const i=o.elements.length;o.elements=o.elements.filter(s=>s&&s.isConnected),o.elements.length===0&&i>0&&(o.deletedAll=!0)})})},5e3);return()=>{clearInterval(n)}},[e])},Ni=()=>{const e=hd(),t=[];return eu(t),e.state.events.forEach(n=>{const r=Qd(n.kind==="interaction"?n.data.meta.detailedTiming.fiberRenders:n.data.meta.fiberRenders),o=r.reduce((i,s)=>i+s.totalTime,0);switch(n.kind){case"interaction":{const{commitEnd:i,jsEndDetail:s,interactionStartDetail:l,rafStart:c}=n.data.meta.detailedTiming;s-l-o<0&&ln("js time must be longer than render time");const d=Math.max(0,s-l-o),p=Math.max(n.data.meta.latency-(i-l),0);t.push({componentPath:n.data.meta.detailedTiming.componentPath,groupedFiberRenders:r,id:n.id,kind:"interaction",memory:null,timestamp:n.data.startAt,type:n.data.meta.detailedTiming.interactionType==="keyboard"?"keyboard":"click",timing:{renderTime:o,kind:"interaction",otherJSTime:d,framePreparation:c-s,frameConstruction:i-c,frameDraw:p}});return}case"long-render":t.push({kind:"dropped-frames",id:n.id,memory:null,timing:{kind:"dropped-frames",renderTime:o,otherTime:n.data.meta.latency},groupedFiberRenders:r,timestamp:n.data.startAt,fps:n.data.meta.fps});return}}),t},tu=1e3,nu=()=>{const{notificationState:e,setNotificationState:t}=Se(),n=I(null),r=I(null),o=I(0),[i]=Ti(),s=i.filter(l=>Xt(l)==="high").length;return H(()=>{const l=localStorage.getItem("react-scan-notifications-audio");if(l!=="false"&&l!=="true"){localStorage.setItem("react-scan-notifications-audio","false");return}if(l!=="false"){t(c=>c.audioNotificationsOptions.enabled?c:{...c,audioNotificationsOptions:{enabled:!0,audioContext:new AudioContext}});return}},[]),H(()=>{const{audioNotificationsOptions:l}=e;if(!l.enabled||s===0||n.current&&n.current>=s)return;r.current&&clearTimeout(r.current);const c=Date.now()-o.current,d=Math.max(0,tu-c);r.current=setTimeout(()=>{Ur(l.audioContext),n.current=s,o.current=Date.now(),r.current=null},d)},[s]),H(()=>{s===0&&(n.current=null)},[s]),H(()=>()=>{r.current&&clearTimeout(r.current)},[]),null},ru=Wr((e,t)=>{const n=Ni(),[r,o]=U({detailsExpanded:!1,events:n,filterBy:"latest",moreInfoExpanded:!1,route:"render-visualization",selectedEvent:n.toSorted((i,s)=>i.timestamp-s.timestamp).at(-1)??null,selectedFiber:null,routeMessage:null,audioNotificationsOptions:{enabled:!1,audioContext:null}});return r.events=n,a(yi.Provider,{value:{notificationState:r,setNotificationState:o,setRoute:({route:i,routeMessage:s})=>{o(l=>{const c={...l,route:i,routeMessage:s};switch(i){case"render-visualization":return At(),{...c,selectedFiber:null};case"optimize":return At(),{...c,selectedFiber:null};case"other-visualization":return At(),{...c,selectedFiber:null};case"render-explanation":return At(),c}})}},children:[a(nu,{}),a(ou,{ref:t})]})}),ou=Wr((e,t)=>{const{notificationState:n}=Se();return a("div",{ref:t,className:w(["h-full w-full flex flex-col"]),children:[n.selectedEvent&&a("div",{className:w(["w-full h-[48px] flex flex-col",n.moreInfoExpanded&&"h-[235px]",n.moreInfoExpanded&&n.selectedEvent.kind==="dropped-frames"&&"h-[150px]"]),children:[a(Vd,{selectedEvent:n.selectedEvent}),n.moreInfoExpanded&&a(au,{})]}),a("div",{className:w(["flex ",n.selectedEvent?"h-[calc(100%-48px)]":"h-full",n.moreInfoExpanded&&"h-[calc(100%-200px)]",n.moreInfoExpanded&&n.selectedEvent?.kind==="dropped-frames"&&"h-[calc(100%-150px)]"]),children:[a("div",{className:w(["h-full min-w-[200px]"]),children:a(Zd,{})}),a("div",{className:w(["w-[calc(100%-200px)] h-full overflow-y-auto"]),children:a(Bd,{})})]})]})}),au=()=>{const{notificationState:e}=Se();if(!e.selectedEvent)throw new Error("Invariant must have selected event for more info");const t=e.selectedEvent;return a("div",{className:w(["px-4 py-2 border-b border-[#27272A] bg-[#18181B]/50 h-[calc(100%-40px)]",t.kind==="dropped-frames"&&"h-[calc(100%-25px)]"]),children:a("div",{className:w(["flex flex-col gap-y-4 h-full"]),children:Ae(()=>{switch(t.kind){case"interaction":return a(X,{children:[a("div",{className:w(["flex items-center gap-x-3"]),children:[a("span",{className:"text-[#6F6F78] text-xs font-medium",children:t.type==="click"?"Clicked component location":"Typed in component location"}),a("div",{className:"font-mono text-[#E4E4E7] flex items-center bg-[#27272A] pl-2 py-1 rounded-sm overflow-x-auto",children:t.componentPath.toReversed().map((n,r)=>a(X,{children:[a("span",{style:{lineHeight:"14px"},className:"text-[10px] whitespace-nowrap",children:n},n),r<t.componentPath.length-1&&a("span",{className:"text-[#6F6F78] mx-0.5",children:"‹"})]}))})]}),a("div",{className:w(["flex items-center gap-x-3"]),children:[a("span",{className:"text-[#6F6F78] text-xs font-medium",children:"Total Time"}),a("span",{className:"text-[#E4E4E7] bg-[#27272A] px-1.5 py-1 rounded-sm text-xs",children:[ge(t.timing).toFixed(0),"ms"]})]}),a("div",{className:w(["flex items-center gap-x-3"]),children:[a("span",{className:"text-[#6F6F78] text-xs font-medium",children:"Occurred"}),a("span",{className:"text-[#E4E4E7] bg-[#27272A] px-1.5 py-1 rounded-sm text-xs",children:`${((Date.now()-t.timestamp)/1e3).toFixed(0)}s ago`})]})]});case"dropped-frames":return a(X,{children:[a("div",{className:w(["flex items-center gap-x-3"]),children:[a("span",{className:"text-[#6F6F78] text-xs font-medium",children:"Total Time"}),a("span",{className:"text-[#E4E4E7] bg-[#27272A] px-1.5 py-1 rounded-sm text-xs",children:[ge(t.timing).toFixed(0),"ms"]})]}),a("div",{className:w(["flex items-center gap-x-3"]),children:[a("span",{className:"text-[#6F6F78] text-xs font-medium",children:"Occurred"}),a("span",{className:"text-[#E4E4E7] bg-[#27272A] px-1.5 py-1 rounded-sm text-xs",children:`${((Date.now()-t.timestamp)/1e3).toFixed(0)}s ago`})]})]})}})})})},iu=Br(()=>{const e=Ni(),[t,n]=U(e);H(()=>{const h=setTimeout(()=>{n(e)},600);return()=>{clearTimeout(h)}},[e]);const r=E.inspectState,o=r.value.kind==="inspecting",i=r.value.kind==="focused",[s,l]=U([]),c=ie(()=>{switch(E.inspectState.value.kind){case"inspecting":Q.value={view:"none"},E.inspectState.value={kind:"inspect-off"};return;case"focused":Q.value={view:"inspector"},E.inspectState.value={kind:"inspecting",hoveredDomElement:null};return;case"inspect-off":Q.value={view:"none"},E.inspectState.value={kind:"inspecting",hoveredDomElement:null};return;case"uninitialized":return}},[]),d=ie(h=>{if(h.preventDefault(),h.stopPropagation(),!V.instrumentation)return;const m=!V.instrumentation.isPaused.value;V.instrumentation.isPaused.value=m,ke("react-scan-options",{...He("react-scan-options"),enabled:!m})},[]);Lt(()=>{E.inspectState.value.kind==="uninitialized"&&(E.inspectState.value={kind:"inspect-off"})});let p=null,u="#999";return o?(p=a(oe,{name:"icon-inspect"}),u="#8e61e3"):i?(p=a(oe,{name:"icon-focus"}),u="#8e61e3"):(p=a(oe,{name:"icon-inspect"}),u="#999"),Dr(()=>{if(Q.value.view!=="notifications")return;const h=new Set(e.map(m=>m.id));l([...h.values()])},[e.length,Q.value.view]),a("div",{className:"flex max-h-9 min-h-9 flex-1 items-stretch overflow-hidden",children:[a("div",{className:"h-full flex items-center min-w-fit",children:a("button",{type:"button",id:"react-scan-inspect-element",title:"Inspect element",onClick:c,className:"button flex items-center justify-center h-full w-full pl-3 pr-2.5",style:{color:u},children:p})}),a("div",{className:"h-full flex items-center justify-center",children:a("button",{type:"button",id:"react-scan-notifications",title:"Notifications",onClick:()=>{switch(E.inspectState.value.kind!=="inspect-off"&&(E.inspectState.value={kind:"inspect-off"}),Q.value.view){case"inspector":{E.inspectState.value={kind:"inspect-off"};const h=new Set(e.map(m=>m.id));l([...h.values()]),Q.value={view:"notifications"};return}case"notifications":Q.value={view:"none"};return;case"none":{const h=new Set(e.map(m=>m.id));l([...h.values()]),Q.value={view:"notifications"};return}}},className:"button flex items-center justify-center h-full pl-2.5 pr-2.5",style:{color:u},children:a(bd,{events:t.filter(h=>!s.includes(h.id)).map(h=>Xt(h)==="high"),size:16,className:w(["text-[#999]",Q.value.view==="notifications"&&"text-[#8E61E3]"])})})}),a(Xc,{checked:!V.instrumentation?.isPaused.value,onChange:d,className:"place-self-center",title:"Outline Re-renders"}),V.options.value.showFPS&&a(Gc,{})]})}),su=lt(()=>E.inspectState.value.kind==="inspecting"),lu=lt(()=>w("relative","flex-1","flex flex-col","rounded-t-lg","overflow-hidden","opacity-100","transition-[opacity]",su.value&&"opacity-0 duration-0 delay-0")),cu=lt(()=>Q.value.view==="inspector"),du=lt(()=>Q.value.view==="notifications"),uu=()=>a("div",{className:w("flex flex-1 flex-col","overflow-hidden z-10","rounded-lg","bg-black","opacity-100","transition-[border-radius]","peer-hover/left:rounded-l-none","peer-hover/right:rounded-r-none","peer-hover/top:rounded-t-none","peer-hover/bottom:rounded-b-none"),children:[a("div",{className:lu,children:[a(Vc,{}),a("div",{className:w("relative","flex-1 flex","text-white","bg-[#0A0A0A]","transition-opacity delay-150","overflow-hidden","border-b border-[#222]"),children:[a(da,{isOpen:cu,children:a(ql,{})}),a(da,{isOpen:du,children:a(ru,{})})]})]}),a(iu,{})]}),da=({isOpen:e,children:t})=>a("div",{className:w("flex-1","opacity-0","overflow-y-auto overflow-x-hidden","transition-opacity delay-0","pointer-events-none",e.value&&"opacity-100 delay-150 pointer-events-auto"),children:a("div",{className:"absolute inset-0 flex",children:t})}),Qt=(e,t,n)=>e+(t-e)*n,tr={frameInterval:1e3/60,speeds:{fast:.51,slow:.1,off:0}},pt=Ie&&window.devicePixelRatio||1,pu=()=>{const e=I(null),t=I(null),n=I(null),r=I(null),o=I(null),i=I(0),s=I(),l=I(new Map),c=I(!1),d=I(0),p=(v,k,_,N)=>{v.save(),v.strokeStyle="white",v.fillStyle="white",v.lineWidth=1.5;const A=N*.6,R=N*.5,F=k+(N-A)/2,O=_;v.beginPath(),v.arc(F+A/2,O+R/2,A/2,Math.PI,0,!1),v.stroke();const W=N*.8,q=N*.5,ye=k+(N-W)/2,fe=_+R/2;v.fillRect(ye,fe,W,q),v.restore()},u=(v,k,_,N)=>{if(!N)return;const A=24,R=8,F=(N?.type&&he(N.type))??"Unknown";v.save(),v.font="12px system-ui, -apple-system, sans-serif";const O=v.measureText(F).width,W=_==="locked"?14:0,q=_==="locked"?6:0,ye=O+16+W+q,fe=k.left,re=k.top-A-4;if(v.fillStyle="rgb(37, 37, 38, .75)",v.beginPath(),v.roundRect(fe,re,ye,A,3),v.fill(),_==="locked"){const De=fe+R,ro=re+(A-W)/2+2;p(v,De,ro,W),r.current={x:De,y:ro,width:W,height:W}}else r.current=null;v.fillStyle="white",v.textBaseline="middle";const ve=fe+R+(_==="locked"?W+q:0);v.fillText(F,ve,re+A/2),v.restore()},h=(v,k,_,N)=>{if(!n.current)return;const A=n.current;k.clearRect(0,0,v.width,v.height),k.strokeStyle="rgba(142, 97, 227, 0.5)",k.fillStyle="rgba(173, 97, 230, 0.10)",_==="locked"?k.setLineDash([]):k.setLineDash([4]),k.lineWidth=1,k.fillRect(A.left,A.top,A.width,A.height),k.strokeRect(A.left,A.top,A.width,A.height),u(k,A,_,N)},m=(v,k,_,N,A,R)=>{const F=V.options.value.animationSpeed,O=tr.speeds[F]??tr.speeds.off,W=q=>{if(q-d.current<tr.frameInterval){i.current=requestAnimationFrame(W);return}if(d.current=q,!n.current){cancelAnimationFrame(i.current);return}n.current={left:Qt(n.current.left,_.left,O),top:Qt(n.current.top,_.top,O),width:Qt(n.current.width,_.width,O),height:Qt(n.current.height,_.height,O)},h(v,k,N,A),Math.abs(n.current.left-_.left)>.1||Math.abs(n.current.top-_.top)>.1||Math.abs(n.current.width-_.width)>.1||Math.abs(n.current.height-_.height)>.1?i.current=requestAnimationFrame(W):(n.current=_,h(v,k,N,A),cancelAnimationFrame(i.current),k.restore(),R?.())};cancelAnimationFrame(i.current),clearTimeout(s.current),i.current=requestAnimationFrame(W),s.current=setTimeout(()=>{cancelAnimationFrame(i.current),n.current=_,h(v,k,N,A),k.restore(),R?.()},1e3)},g=(v,k,_,N,A)=>{if(k.save(),!n.current){n.current=_,h(v,k,N,A),k.restore();return}m(v,k,_,N,A)},y=async(v,k,_,N)=>{if(!v||!k||!_)return;const{parentCompositeFiber:A}=nt(v),R=await Gl(v);!A||!R||g(k,_,R,N,A)},x=()=>{for(const v of l.current.values())v?.()},f=v=>{const k=v.getContext("2d");k&&k.clearRect(0,0,v.width,v.height),n.current=null,r.current=null,o.current=null,v.classList.remove("fade-in"),c.current=!1},b=v=>{if(!e.current||c.current)return;const k=N=>{!e.current||N.propertyName!=="opacity"||!c.current||(e.current.removeEventListener("transitionend",k),f(e.current),v?.())},_=l.current.get("fade-out");_&&(_(),l.current.delete("fade-out")),e.current.addEventListener("transitionend",k),l.current.set("fade-out",()=>{e.current?.removeEventListener("transitionend",k)}),c.current=!0,e.current.classList.remove("fade-in"),requestAnimationFrame(()=>{e.current?.classList.add("fade-out")})},S=()=>{e.current&&(c.current=!1,e.current.classList.remove("fade-out"),requestAnimationFrame(()=>{e.current?.classList.add("fade-in")}))},T=v=>{v!==o.current&&(o.current=v,br.has(v.tagName)?b():S(),E.inspectState.value={kind:"inspecting",hoveredDomElement:v})},C=()=>{!n.current||!e.current||c.current||b()},M=Za(v=>{if(E.inspectState.peek().kind!=="inspecting"||!t.current)return;t.current.style.pointerEvents="none";const k=document.elementFromPoint(v?.clientX??0,v?.clientY??0);if(t.current.style.removeProperty("pointer-events"),clearTimeout(s.current),k&&k!==e.current){const{parentCompositeFiber:_}=nt(k);if(_){const N=bn(_);if(N){T(N);return}}}C()},32),Y=(v,k)=>{const _=r.current;if(!_)return!1;const N=k.getBoundingClientRect(),A=k.width/N.width,R=k.height/N.height,F=(v.clientX-N.left)*A,O=(v.clientY-N.top)*R,W=F/pt,q=O/pt;return W>=_.x&&W<=_.x+_.width&&q>=_.y&&q<=_.y+_.height},B=v=>{v.kind==="focused"&&(E.inspectState.value={kind:"inspecting",hoveredDomElement:v.focusedDomElement})},j=v=>{const k=["react-scan-inspect-element","react-scan-power"];if(v.target instanceof HTMLElement&&k.includes(v.target.id))return;const _=o.current?.tagName;if(_&&br.has(_))return;v.preventDefault(),v.stopPropagation();const N=o.current??document.elementFromPoint(v.clientX,v.clientY);if(!N)return;const A=v.composedPath().at(0);if(A instanceof HTMLElement&&k.includes(A.id)){const O=new MouseEvent(v.type,v);O.__reactScanSyntheticEvent=!0,A.dispatchEvent(O);return}const{parentCompositeFiber:R}=nt(N);if(!R)return;const F=bn(R);if(!F){o.current=null,E.inspectState.value={kind:"inspect-off"};return}E.inspectState.value={kind:"focused",focusedDomElement:F,fiber:R}},G=v=>{if(v.__reactScanSyntheticEvent)return;const k=E.inspectState.peek(),_=e.current;if(!(!_||!t.current)){if(Y(v,_)){v.preventDefault(),v.stopPropagation(),B(k);return}k.kind==="inspecting"&&j(v)}},J=v=>{if(v.key!=="Escape")return;const k=E.inspectState.peek();if(e.current&&document.activeElement?.id!=="react-scan-root"&&(Q.value={view:"none"},k.kind==="focused"||k.kind==="inspecting"))switch(v.preventDefault(),v.stopPropagation(),k.kind){case"focused":S(),n.current=null,o.current=k.focusedDomElement,E.inspectState.value={kind:"inspecting",hoveredDomElement:k.focusedDomElement};break;case"inspecting":b(()=>{Mn.value=!1,E.inspectState.value={kind:"inspect-off"}})}},$=(v,k,_)=>{l.current.get(v.kind)?.(),t.current&&v.kind!=="inspecting"&&(t.current.style.pointerEvents="none"),i.current&&cancelAnimationFrame(i.current);let N;switch(v.kind){case"inspect-off":b();return;case"inspecting":y(v.hoveredDomElement,k,_,"inspecting");break;case"focused":if(!v.focusedDomElement)return;o.current!==v.focusedDomElement&&(o.current=v.focusedDomElement),Q.value={view:"inspector"},y(v.focusedDomElement,k,_,"locked"),N=E.lastReportTime.subscribe(()=>{if(i.current&&n.current){const{parentCompositeFiber:A}=nt(v.focusedDomElement);A&&y(v.focusedDomElement,k,_,"locked")}}),N&&l.current.set(v.kind,N)}},le=(v,k)=>{const _=v.getBoundingClientRect();v.width=_.width*pt,v.height=_.height*pt,k.scale(pt,pt),k.save()},ue=()=>{const v=E.inspectState.peek(),k=e.current;if(!k)return;const _=k?.getContext("2d");_&&(cancelAnimationFrame(i.current),clearTimeout(s.current),le(k,_),n.current=null,v.kind==="focused"&&v.focusedDomElement?y(v.focusedDomElement,k,_,"locked"):v.kind==="inspecting"&&v.hoveredDomElement&&y(v.hoveredDomElement,k,_,"inspecting"))},me=v=>{const k=E.inspectState.peek(),_=e.current;_&&(k.kind==="inspecting"||Y(v,_))&&(v.preventDefault(),v.stopPropagation(),v.stopImmediatePropagation())};return H(()=>{const v=e.current;if(!v)return;const k=v?.getContext("2d");if(!k)return;le(v,k);const _=E.inspectState.subscribe(N=>{$(N,v,k)});return window.addEventListener("scroll",ue,{passive:!0}),window.addEventListener("resize",ue,{passive:!0}),document.addEventListener("pointermove",M,{passive:!0,capture:!0}),document.addEventListener("pointerdown",me,{capture:!0}),document.addEventListener("click",G,{capture:!0}),document.addEventListener("keydown",J,{capture:!0}),()=>{x(),_(),window.removeEventListener("scroll",ue),window.removeEventListener("resize",ue),document.removeEventListener("pointermove",M,{capture:!0}),document.removeEventListener("click",G,{capture:!0}),document.removeEventListener("pointerdown",me,{capture:!0}),document.removeEventListener("keydown",J,{capture:!0}),i.current&&cancelAnimationFrame(i.current),clearTimeout(s.current)}},[]),a(X,{children:[a("div",{ref:t,className:w("fixed top-0 left-0 w-screen h-screen","z-[214748365]"),style:{pointerEvents:"none"}}),a("canvas",{ref:e,dir:"ltr",className:w("react-scan-inspector-overlay","fixed top-0 left-0 w-screen h-screen","pointer-events-none","z-[214748367]")})]})},hu=class{constructor(e,t){this.width=e,this.height=t,this.maxWidth=e-D*2,this.maxHeight=t-D*2}rightEdge(e){return this.width-e-D}bottomEdge(e){return this.height-e-D}isFullWidth(e){return e>=this.maxWidth}isFullHeight(e){return e>=this.maxHeight}},ht,Yt=()=>{const e=window.innerWidth,t=window.innerHeight;return ht&&ht.width===e&&ht.height===t||(ht=new hu(e,t)),ht},mu=(e,t,n,r,o)=>{if(n){if(e==="top-left")return"bottom-right";if(e==="top-right")return"bottom-left";if(e==="bottom-left")return"top-right";if(e==="bottom-right")return"top-left";const[i,s]=t.split("-");if(e==="left")return`${i}-right`;if(e==="right")return`${i}-left`;if(e==="top")return`bottom-${s}`;if(e==="bottom")return`top-${s}`}if(r){if(e==="left")return`${t.split("-")[0]}-right`;if(e==="right")return`${t.split("-")[0]}-left`}if(o){if(e==="top")return`bottom-${t.split("-")[1]}`;if(e==="bottom")return`top-${t.split("-")[1]}`}return t},Ft=(e,t,n)=>{const r=getComputedStyle(document.body).direction==="rtl",o=window.innerWidth,i=window.innerHeight,s=t===ce.width,l=s?t:Math.min(t,o-D*2),c=s?n:Math.min(n,i-D*2);let d,p,u=D,h=o-l-D,m=D,g=i-c-D;switch(e){case"top-right":d=r?-u:h,p=m;break;case"bottom-right":d=r?-u:h,p=g;break;case"bottom-left":d=r?-h:u,p=g;break;case"top-left":d=r?-h:u,p=m;break;default:d=u,p=m}return s&&(r?d=Math.min(-u,Math.max(d,-h)):d=Math.max(u,Math.min(d,h)),p=Math.max(m,Math.min(p,g))),{x:d,y:p}},fu=(e,t)=>{const[n,r]=t.split("-");return e!==n&&e!==r},gu=(e,t,n,r)=>n&&r?!0:!n&&!r?fu(e,t):n?e!==t.split("-")[0]:r?e!==t.split("-")[1]:!1,en=(e,t,n)=>{const r=n?ce.width:ce.initialHeight,o=n?Yt().maxWidth:Yt().maxHeight,i=e+t;return Math.min(Math.max(r,i),o)},vu=(e,t,n,r,o)=>{const i=getComputedStyle(document.body).direction==="rtl",s=window.innerWidth-D*2,l=window.innerHeight-D*2;let c=t.width,d=t.height,p=n.x,u=n.y;if(i&&e.includes("right")){const x=-n.x+t.width-D,f=Math.min(t.width+r,x);c=Math.min(s,Math.max(ce.width,f)),p=n.x+(c-t.width)}if(i&&e.includes("left")){const x=window.innerWidth-n.x-D,f=Math.min(t.width-r,x);c=Math.min(s,Math.max(ce.width,f))}if(!i&&e.includes("right")){const x=window.innerWidth-n.x-D,f=Math.min(t.width+r,x);c=Math.min(s,Math.max(ce.width,f))}if(!i&&e.includes("left")){const x=n.x+t.width-D,f=Math.min(t.width-r,x);c=Math.min(s,Math.max(ce.width,f)),p=n.x-(c-t.width)}if(e.includes("bottom")){const x=window.innerHeight-n.y-D,f=Math.min(t.height+o,x);d=Math.min(l,Math.max(ce.initialHeight,f))}if(e.includes("top")){const x=n.y+t.height-D,f=Math.min(t.height-o,x);d=Math.min(l,Math.max(ce.initialHeight,f)),u=n.y-(d-t.height)}let h=D,m=window.innerWidth-D-c,g=D,y=window.innerHeight-D-d;return i?p=Math.min(-h,Math.max(p,-m)):p=Math.max(h,Math.min(p,m)),u=Math.max(g,Math.min(u,y)),{newSize:{width:c,height:d},newPosition:{x:p,y:u}}},wu=e=>{const t=Yt(),n={"top-left":Math.hypot(e.x,e.y),"top-right":Math.hypot(t.maxWidth-e.x,e.y),"bottom-left":Math.hypot(e.x,t.maxHeight-e.y),"bottom-right":Math.hypot(t.maxWidth-e.x,t.maxHeight-e.y)};let r="top-left";for(const o in n)n[o]<n[r]&&(r=o);return r},bu=(e,t,n,r,o=100)=>{const i=n!==void 0?e-n:0,s=r!==void 0?t-r:0,l=window.innerWidth/2,c=window.innerHeight/2,d=i>o,p=i<-o,u=s>o,h=s<-o;if(d||p){const m=t>c;return d?m?"bottom-right":"top-right":m?"bottom-left":"top-left"}if(u||h){const m=e>l;return u?m?"bottom-right":"bottom-left":m?"top-right":"top-left"}return e>l?t>c?"bottom-right":"top-right":t>c?"bottom-left":"top-left"},tn=({position:e})=>{const t=I(null),n=I(null),r=I(null),o=I(null);H(()=>{const l=t.current;if(!l)return;const c=()=>{l.classList.remove("pointer-events-none");const u=E.inspectState.value.kind==="focused",h=Q.value.view!=="none";(u||h)&&gu(e,z.value.corner,z.value.dimensions.isFullWidth,z.value.dimensions.isFullHeight)?l.classList.remove("hidden","pointer-events-none","opacity-0"):l.classList.add("hidden","pointer-events-none","opacity-0")},d=z.subscribe(u=>{n.current!==null&&r.current!==null&&o.current!==null&&u.dimensions.width===n.current&&u.dimensions.height===r.current&&u.corner===o.current||(c(),n.current=u.dimensions.width,r.current=u.dimensions.height,o.current=u.corner)}),p=E.inspectState.subscribe(()=>{c()});return()=>{d(),p(),n.current=null,r.current=null,o.current=null}},[]);const i=ie(l=>{l.preventDefault(),l.stopPropagation();const c=fr.value;if(!c)return;const d=c.style,{dimensions:p}=z.value,u=l.clientX,h=l.clientY,m=p.width,g=p.height,y=p.position;z.value={...z.value,dimensions:{...p,isFullWidth:!1,isFullHeight:!1,width:m,height:g,position:y}};let x=null;const f=S=>{x||(d.transition="none",x=requestAnimationFrame(()=>{const{newSize:T,newPosition:C}=vu(e,{width:m,height:g},y,S.clientX-u,S.clientY-h);d.transform=`translate3d(${C.x}px, ${C.y}px, 0)`,d.width=`${T.width}px`,d.height=`${T.height}px`;const M=Math.floor(T.width-ze/2),Y=z.value.componentsTree.width,B=Math.min(M,Math.max(ze,Y));z.value={...z.value,dimensions:{isFullWidth:!1,isFullHeight:!1,width:T.width,height:T.height,position:C},componentsTree:{...z.value.componentsTree,width:B}},x=null}))},b=()=>{x&&(cancelAnimationFrame(x),x=null),document.removeEventListener("pointermove",f),document.removeEventListener("pointerup",b);const{dimensions:S,corner:T}=z.value,C=Yt(),M=C.isFullWidth(S.width),Y=C.isFullHeight(S.height),B=M&&Y;let j=T;(B||M||Y)&&(j=wu(S.position));const G=Ft(j,S.width,S.height),J=()=>{c.removeEventListener("transitionend",J)};c.addEventListener("transitionend",J),d.transform=`translate3d(${G.x}px, ${G.y}px, 0)`,z.value={...z.value,corner:j,dimensions:{isFullWidth:M,isFullHeight:Y,width:S.width,height:S.height,position:G},lastDimensions:{isFullWidth:M,isFullHeight:Y,width:S.width,height:S.height,position:G}},ke(Le,{corner:j,dimensions:z.value.dimensions,lastDimensions:z.value.lastDimensions,componentsTree:z.value.componentsTree})};document.addEventListener("pointermove",f,{passive:!0}),document.addEventListener("pointerup",b)},[]),s=ie(l=>{l.preventDefault(),l.stopPropagation();const c=fr.value;if(!c)return;const d=c.style,{dimensions:p,corner:u}=z.value,h=Yt(),m=h.isFullWidth(p.width),g=h.isFullHeight(p.height),y=m&&g,x=(m||g)&&!y;let f=p.width,b=p.height;const S=mu(e,u,y,m,g);e==="left"||e==="right"?(f=m?p.width:h.maxWidth,x&&(f=m?ce.width:h.maxWidth)):(b=g?p.height:h.maxHeight,x&&(b=g?ce.initialHeight:h.maxHeight)),y&&(e==="left"||e==="right"?f=ce.width:b=ce.initialHeight);const T=Ft(S,f,b),C={isFullWidth:h.isFullWidth(f),isFullHeight:h.isFullHeight(b),width:f,height:b,position:T},M=Math.floor(f-ce.width/2),Y=z.value.componentsTree.width,B=Math.floor(f*.3),j=m?ze:(e==="left"||e==="right")&&!m?Math.min(M,Math.max(ze,B)):Math.min(M,Math.max(ze,Y));requestAnimationFrame(()=>{z.value={corner:S,dimensions:C,lastDimensions:p,componentsTree:{...z.value.componentsTree,width:j}},d.transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",d.width=`${f}px`,d.height=`${b}px`,d.transform=`translate3d(${T.x}px, ${T.y}px, 0)`}),ke(Le,{corner:S,dimensions:C,lastDimensions:p,componentsTree:{...z.value.componentsTree,width:j}})},[]);return a("div",{ref:t,onPointerDown:i,onDblClick:s,className:w("absolute z-50","flex items-center justify-center","group","transition-colors select-none","peer",{"resize-left peer/left":e==="left","resize-right peer/right z-10":e==="right","resize-top peer/top":e==="top","resize-bottom peer/bottom":e==="bottom"}),children:a("span",{className:"resize-line-wrapper",children:a("span",{className:"resize-line",children:a(oe,{name:"icon-ellipsis",size:18,className:w("text-neutral-400",(e==="left"||e==="right")&&"rotate-90")})})})})},ua={horizontal:{width:20,height:48},vertical:{width:48,height:20}},xu=()=>{const e=I(null),t=I(!1),n=I(0),r=I(0),o=I(!1),i=ie((h=!0)=>{if(!e.current)return;const{corner:m}=z.value;let g,y;if(_e.value){const B=ua[_e.value.orientation||"horizontal"];g=B.width,y=B.height}else if(t.current){const B=z.value.lastDimensions;g=en(B.width,0,!0),y=en(B.height,0,!1),o.current&&(o.current=!1)}else g=n.current,y=r.current;let x=Ft(m,g,y);if(_e.value){const{corner:B,orientation:j="horizontal"}=_e.value,G=ua[j];switch(B){case"top-left":x=j==="horizontal"?{x:-1,y:D}:{x:D,y:-1};break;case"bottom-left":x=j==="horizontal"?{x:-1,y:window.innerHeight-G.height-D}:{x:D,y:window.innerHeight-G.height+1};break;case"top-right":x=j==="horizontal"?{x:window.innerWidth-G.width+1,y:D}:{x:window.innerWidth-G.width-D,y:-1};break;default:x=j==="horizontal"?{x:window.innerWidth-G.width+1,y:window.innerHeight-G.height-D}:{x:window.innerWidth-G.width-D,y:window.innerHeight-G.height+1}}}const f=g<ce.width||y<ce.initialHeight,b=h&&!f,S=e.current,T=S.style;let C=null;const M=()=>{On(),S.removeEventListener("transitionend",M),C&&(cancelAnimationFrame(C),C=null)};S.addEventListener("transitionend",M),T.transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",C=requestAnimationFrame(()=>{T.width=`${g}px`,T.height=`${y}px`,T.transform=`translate3d(${x.x}px, ${x.y}px, 0)`,C=null});const Y={isFullWidth:g>=window.innerWidth-D*2,isFullHeight:y>=window.innerHeight-D*2,width:g,height:y,position:x};z.value={corner:m,dimensions:Y,lastDimensions:t?z.value.lastDimensions:g>n.current?Y:z.value.lastDimensions,componentsTree:z.value.componentsTree},b&&ke(Le,{corner:z.value.corner,dimensions:z.value.dimensions,lastDimensions:z.value.lastDimensions,componentsTree:z.value.componentsTree}),On()},[]),s=ie(h=>{if(h.preventDefault(),!e.current||h.target.closest("button"))return;const m=e.current,g=m.style,{dimensions:y}=z.value,x=h.clientX,f=h.clientY,b=y.position.x,S=y.position.y;let T=b,C=S,M=null,Y=!1,B=x,j=f;const G=$=>{M||(Y=!0,B=$.clientX,j=$.clientY,M=requestAnimationFrame(()=>{const le=B-x,ue=j-f;T=Number(b)+le,C=Number(S)+ue,g.transition="none",g.transform=`translate3d(${T}px, ${C}px, 0)`;const me=T+y.width,v=C+y.height,k=Math.max(0,-T),_=Math.max(0,me-window.innerWidth),N=Math.max(0,-C),A=Math.max(0,v-window.innerHeight),R=Math.min(y.width,k+_),F=Math.min(y.height,N+A);let O=R*y.height+F*y.width-R*F>y.width*y.height*.35;if(!O&&V.options.value.showFPS){const W=T+y.width,q=W-100;O=W<=0||q>=window.innerWidth||C+y.height<=0||C>=window.innerHeight}if(O){const W=T+y.width/2,q=C+y.height/2,ye=window.innerWidth/2,fe=window.innerHeight/2;let re;W<ye?re=q<fe?"top-left":"bottom-left":re=q<fe?"top-right":"bottom-right";let ve;ve=Math.max(k,_)>Math.max(N,A)?"horizontal":"vertical",z.value={...z.value,corner:re,lastDimensions:{...y,position:Ft(re,y.width,y.height)}};const De={corner:re,orientation:ve};_e.value=De,ke(sn,De),ke(Le,z.value),i(!1),document.removeEventListener("pointermove",G),document.removeEventListener("pointerup",J),M&&(cancelAnimationFrame(M),M=null)}M=null}))},J=()=>{if(!m)return;M&&(cancelAnimationFrame(M),M=null),document.removeEventListener("pointermove",G),document.removeEventListener("pointerup",J);const $=Math.abs(B-x),le=Math.abs(j-f),ue=Math.sqrt($*$+le*le);if(!Y||ue<60)return;const me=bu(B,j,x,f,E.inspectState.value.kind==="focused"?80:40);if(me===z.value.corner){g.transition="transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)";const _=z.value.dimensions.position;requestAnimationFrame(()=>{g.transform=`translate3d(${_.x}px, ${_.y}px, 0)`});return}const v=Ft(me,y.width,y.height);if(T===b&&C===S)return;const k=()=>{g.transition="none",On(),m.removeEventListener("transitionend",k),M&&(cancelAnimationFrame(M),M=null)};m.addEventListener("transitionend",k),g.transition="transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",requestAnimationFrame(()=>{g.transform=`translate3d(${v.x}px, ${v.y}px, 0)`}),z.value={corner:me,dimensions:{isFullWidth:y.isFullWidth,isFullHeight:y.isFullHeight,width:y.width,height:y.height,position:v},lastDimensions:z.value.lastDimensions,componentsTree:z.value.componentsTree},ke(Le,{corner:me,dimensions:z.value.dimensions,lastDimensions:z.value.lastDimensions,componentsTree:z.value.componentsTree})};document.addEventListener("pointermove",G),document.addEventListener("pointerup",J)},[]),l=ie(h=>{if(h.preventDefault(),!e.current||!_e.value)return;const{corner:m,orientation:g="horizontal"}=_e.value,y=h.clientX,x=h.clientY;let f=null,b=!1;const S=50,T=M=>{if(b||f)return;const Y=M.clientX-y,B=M.clientY-x;let j=!1;g==="horizontal"?(m.endsWith("left")&&Y>S||m.endsWith("right")&&Y<-50)&&(j=!0):(m.startsWith("top")&&B>S||m.startsWith("bottom")&&B<-50)&&(j=!0),j&&(b=!0,_e.value=null,ke(sn,null),n.current===0&&e.current?requestAnimationFrame(()=>{if(e.current){e.current.style.width="min-content";const G=e.current.offsetWidth;n.current=G||300;const J=z.value.lastDimensions,$=en(J.width,0,!0),le=en(J.height,0,!1);let ue=M.clientX-$/2,me=M.clientY-le/2;ue=Math.max(D,Math.min(ue,window.innerWidth-$-D)),me=Math.max(D,Math.min(me,window.innerHeight-le-D)),z.value={...z.value,dimensions:{...z.value.dimensions,position:{x:ue,y:me}}},i(!0),Q.value=He(ct)||{view:"none"},setTimeout(()=>{if(e.current){const v=new PointerEvent("pointerdown",{clientX:M.clientX,clientY:M.clientY,pointerId:M.pointerId,bubbles:!0});e.current.dispatchEvent(v)}},100)}}):(i(!0),Q.value=He(ct)||{view:"none"}),document.removeEventListener("pointermove",T),document.removeEventListener("pointerup",C))},C=()=>{f&&(cancelAnimationFrame(f),f=null),document.removeEventListener("pointermove",T),document.removeEventListener("pointerup",C)};document.addEventListener("pointermove",T),document.addEventListener("pointerup",C)},[]);H(()=>{if(!e.current)return;Ao(ct),_e.value?(r.current=36,n.current=0):(e.current.style.width="min-content",r.current=36,n.current=e.current.offsetWidth),e.current.style.maxWidth=`calc(100vw - ${D*2}px)`,e.current.style.maxHeight=`calc(100vh - ${D*2}px)`,i(),E.inspectState.value.kind!=="focused"&&!_e.value&&!o.current&&(z.value={...z.value,dimensions:{isFullWidth:!1,isFullHeight:!1,width:n.current,height:r.current,position:z.value.dimensions.position}}),fr.value=e.current;const h=z.subscribe(x=>{if(!e.current)return;const{x:f,y:b}=x.dimensions.position,{width:S,height:T}=x.dimensions,C=e.current;requestAnimationFrame(()=>{C.style.transform=`translate3d(${f}px, ${b}px, 0)`,C.style.width=`${S}px`,C.style.height=`${T}px`})}),m=Q.subscribe(x=>{t.current=x.view!=="none",i(),_e.value||(x.view!=="none"?ke(ct,x):Ao(ct))}),g=E.inspectState.subscribe(x=>{t.current=x.kind==="focused",i()}),y=()=>{i(!0)};return window.addEventListener("resize",y,{passive:!0}),()=>{window.removeEventListener("resize",y),m(),g(),h(),ke(Le,{...Re,corner:z.value.corner})}},[]);const[c,d]=U(!1);H(()=>{d(!0)},[]);const p=_e.value;let u="";if(p){const{orientation:h="horizontal",corner:m}=p;h==="horizontal"?u=m?.endsWith("right")?"rotate-180":"":u=m?.startsWith("bottom")?"-rotate-90":"rotate-90"}return a(X,{children:[a(pu,{}),a(no.Provider,{value:e.current,children:a("div",{id:"react-scan-toolbar",dir:"ltr",ref:e,onPointerDown:p?l:s,className:w("fixed inset-0",p?(()=>{const{orientation:h="horizontal",corner:m}=p;return h==="horizontal"?m?.endsWith("right")?"rounded-tl-lg rounded-bl-lg shadow-lg":"rounded-tr-lg rounded-br-lg shadow-lg":m?.startsWith("bottom")?"rounded-tl-lg rounded-tr-lg shadow-lg":"rounded-bl-lg rounded-br-lg shadow-lg"})():"rounded-lg shadow-lg","flex flex-col","font-mono text-[13px]","user-select-none","opacity-0",p?"cursor-pointer":"cursor-move","z-[124124124124]","animate-fade-in animation-duration-300 animation-delay-300","will-change-transform","[touch-action:none]"),children:p?a("button",{type:"button",onClick:()=>{_e.value=null,ke(sn,null),n.current===0&&e.current&&requestAnimationFrame(()=>{if(e.current){e.current.style.width="min-content";const h=e.current.offsetWidth;n.current=h||300,i(!0)}}),Q.value=He(ct)||{view:"none"}},className:"flex items-center justify-center w-full h-full text-white",title:"Expand toolbar",children:a(oe,{name:"icon-chevron-right",size:16,className:w("transition-transform",u)})}):a(X,{children:[a(tn,{position:"top"}),a(tn,{position:"bottom"}),a(tn,{position:"left"}),a(tn,{position:"right"}),a(uu,{})]})})})]})},no=Ia(null),yu=()=>a("svg",{xmlns:"http://www.w3.org/2000/svg",style:"display: none;",children:[a("title",{children:"React Scan Icons"}),a("symbol",{id:"icon-inspect",viewBox:"0 0 24 24",fill:"none","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("path",{d:"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}),a("path",{d:"M5 3a2 2 0 0 0-2 2"}),a("path",{d:"M19 3a2 2 0 0 1 2 2"}),a("path",{d:"M5 21a2 2 0 0 1-2-2"}),a("path",{d:"M9 3h1"}),a("path",{d:"M9 21h2"}),a("path",{d:"M14 3h1"}),a("path",{d:"M3 9v1"}),a("path",{d:"M21 9v2"}),a("path",{d:"M3 14v1"})]}),a("symbol",{id:"icon-focus",viewBox:"0 0 24 24",fill:"none","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("path",{d:"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}),a("path",{d:"M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"})]}),a("symbol",{id:"icon-next",viewBox:"0 0 24 24",fill:"none","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:a("path",{d:"M6 9h6V5l7 7-7 7v-4H6V9z"})}),a("symbol",{id:"icon-previous",viewBox:"0 0 24 24",fill:"none","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:a("path",{d:"M18 15h-6v4l-7-7 7-7v4h6v6z"})}),a("symbol",{id:"icon-close",viewBox:"0 0 24 24",fill:"none","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),a("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]}),a("symbol",{id:"icon-replay",viewBox:"0 0 24 24",fill:"none","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}),a("path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}),a("path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}),a("path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}),a("circle",{cx:"12",cy:"12",r:"1"}),a("path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"})]}),a("symbol",{id:"icon-ellipsis",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("circle",{cx:"12",cy:"12",r:"1"}),a("circle",{cx:"19",cy:"12",r:"1"}),a("circle",{cx:"5",cy:"12",r:"1"})]}),a("symbol",{id:"icon-copy",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}),a("path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"})]}),a("symbol",{id:"icon-check",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:a("path",{d:"M20 6 9 17l-5-5"})}),a("symbol",{id:"icon-chevron-right",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:a("path",{d:"m9 18 6-6-6-6"})}),a("symbol",{id:"icon-settings",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}),a("circle",{cx:"12",cy:"12",r:"3"})]}),a("symbol",{id:"icon-flame",viewBox:"0 0 24 24",children:a("path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"})}),a("symbol",{id:"icon-function",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}),a("path",{d:"M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3"}),a("path",{d:"M9 11.2h5.7"})]}),a("symbol",{id:"icon-triangle-alert",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}),a("path",{d:"M12 9v4"}),a("path",{d:"M12 17h.01"})]}),a("symbol",{id:"icon-gallery-horizontal-end",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("path",{d:"M2 7v10"}),a("path",{d:"M6 5v14"}),a("rect",{width:"12",height:"18",x:"10",y:"3",rx:"2"})]}),a("symbol",{id:"icon-search",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("circle",{cx:"11",cy:"11",r:"8"}),a("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"})]}),a("symbol",{id:"icon-lock",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}),a("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"})]}),a("symbol",{id:"icon-lock-open",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}),a("path",{d:"M7 11V7a5 5 0 0 1 9.9-1"})]}),a("symbol",{id:"icon-sanil",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("path",{d:"M2 13a6 6 0 1 0 12 0 4 4 0 1 0-8 0 2 2 0 0 0 4 0"}),a("circle",{cx:"10",cy:"13",r:"8"}),a("path",{d:"M2 21h12c4.4 0 8-3.6 8-8V7a2 2 0 1 0-4 0v6"}),a("path",{d:"M18 3 19.1 5.2"})]})]}),ku=class extends Te{constructor(){super(...arguments),this.state={hasError:!1,error:null},this.handleReset=()=>{this.setState({hasError:!1,error:null})}}static getDerivedStateFromError(e){return{hasError:!0,error:e}}render(){return this.state.hasError?a("div",{className:"fixed bottom-4 right-4 z-[124124124124]",children:a("div",{className:"p-3 bg-black rounded-lg shadow-lg w-80",children:[a("div",{className:"flex items-center gap-2 mb-2 text-red-400 text-sm font-medium",children:[a(oe,{name:"icon-flame",className:"text-red-500",size:14}),"React Scan ran into a problem"]}),a("div",{className:"p-2 bg-black rounded font-mono text-xs text-red-300 mb-3 break-words",children:this.state.error?.message||JSON.stringify(this.state.error)}),a("button",{type:"button",onClick:this.handleReset,className:"px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded text-xs font-medium transition-colors flex items-center justify-center gap-1.5",children:"Restart"})]})}):this.props.children}},_u=e=>{const t=document.createElement("div");t.id="react-scan-toolbar-root",window.__REACT_SCAN_TOOLBAR_CONTAINER__=t,e.appendChild(t),Mt(a(ku,{children:a(X,{children:[a(yu,{}),a(xu,{})]})}),t);const n=t.remove.bind(t);return t.remove=()=>{window.__REACT_SCAN_TOOLBAR_CONTAINER__=void 0,t.hasChildNodes()&&(Mt(null,t),Mt(null,t)),n()},t},Su={name:"react-scan",version:"0.4.3",description:"Scan your React app for renders",keywords:["react","react-scan","react scan","render","performance"],homepage:"https://react-scan.million.dev",bugs:{url:"https://github.com/aidenybai/react-scan/issues"},repository:{type:"git",url:"git+https://github.com/aidenybai/react-scan.git"},license:"MIT",author:{name:"Aiden Bai",email:"aiden@million.dev",url:"https://million.dev"},scripts:{"dev:kitchen":"node dist/cli.js http://localhost:5173",build:"npm run build:css && NODE_ENV=production tsup",postbuild:"pnpm copy-astro && node ../../scripts/version-warning.mjs","build:copy":"npm run build:css && NODE_ENV=production tsup && cat dist/auto.global.js | pbcopy","copy-astro":"cp -R src/core/monitor/params/astro dist/core/monitor/params","dev:css":"postcss ./src/web/assets/css/styles.tailwind.css -o ./src/web/assets/css/styles.css --watch","dev:tsup":"NODE_ENV=development tsup --watch",dev:"pnpm copy-astro && npm-run-all --parallel dev:css dev:tsup","build:css":"postcss ./src/web/assets/css/styles.tailwind.css -o ./src/web/assets/css/styles.css",pack:"npm version patch && pnpm build && npm pack","pack:bump":`bun scripts/bump-version.js && nr pack && echo $(pwd)/react-scan-$(node -p "require('./package.json').version").tgz | pbcopy`,prettier:"prettier --config .prettierrc.mjs -w src",publint:"publint",test:"vitest",lint:"biome lint src && pnpm typecheck",format:"biome format . --write",check:"biome check . --write",typecheck:"tsc --noEmit"},exports:{"./package.json":"./package.json","./monitoring":{types:"./dist/core/monitor/index.d.ts",import:"./dist/core/monitor/index.mjs",require:"./dist/core/monitor/index.js"},"./monitoring/next":{types:"./dist/core/monitor/params/next.d.ts",import:"./dist/core/monitor/params/next.mjs",require:"./dist/core/monitor/params/next.js"},"./monitoring/react-router-legacy":{types:"./dist/core/monitor/params/react-router-v5.d.ts",import:"./dist/core/monitor/params/react-router-v5.mjs",require:"./dist/core/monitor/params/react-router-v5.js"},"./monitoring/react-router":{types:"./dist/core/monitor/params/react-router-v6.d.ts",import:"./dist/core/monitor/params/react-router-v6.mjs",require:"./dist/core/monitor/params/react-router-v6.js"},"./monitoring/remix":{types:"./dist/core/monitor/params/remix.d.ts",import:"./dist/core/monitor/params/remix.mjs",require:"./dist/core/monitor/params/remix.js"},"./monitoring/astro":{import:"./dist/core/monitor/params/astro/index.ts"},".":{production:{import:{types:"./dist/index.d.mts","react-server":"./dist/rsc-shim.mjs",default:"./dist/index.mjs"},require:{types:"./dist/index.d.mts","react-server":"./dist/rsc-shim.js",default:"./dist/index.mjs"}},development:{import:{types:"./dist/index.d.mts","react-server":"./dist/rsc-shim.mjs",default:"./dist/index.mjs"},require:{types:"./dist/index.d.ts","react-server":"./dist/rsc-shim.js",default:"./dist/index.js"}},default:{import:{types:"./dist/index.d.mts","react-server":"./dist/rsc-shim.mjs",default:"./dist/index.mjs"},require:{types:"./dist/index.d.ts","react-server":"./dist/rsc-shim.js",default:"./dist/index.js"}}},"./all-environments":{types:"./dist/core/all-environments.d.ts",import:"./dist/core/all-environments.mjs",require:"./dist/core/all-environments.js"},"./install-hook":{types:"./dist/install-hook.d.ts",import:"./dist/install-hook.mjs",require:"./dist/install-hook.js"},"./auto":{production:{import:{types:"./dist/rsc-shim.d.mts","react-server":"./dist/rsc-shim.mjs",default:"./dist/rsc-shim.mjs"},require:{types:"./dist/rsc-shim.d.ts","react-server":"./dist/rsc-shim.js",default:"./dist/rsc-shim.js"}},development:{import:{types:"./dist/auto.d.mts","react-server":"./dist/rsc-shim.mjs",default:"./dist/auto.mjs"},require:{types:"./dist/auto.d.ts","react-server":"./dist/rsc-shim.js",default:"./dist/auto.js"}}},"./dist/*":"./dist/*.js","./dist/*.js":"./dist/*.js","./dist/*.mjs":"./dist/*.mjs","./react-component-name/vite":{types:"./dist/react-component-name/vite.d.ts",import:"./dist/react-component-name/vite.mjs",require:"./dist/react-component-name/vite.js"},"./react-component-name/webpack":{types:"./dist/react-component-name/webpack.d.ts",import:"./dist/react-component-name/webpack.mjs",require:"./dist/react-component-name/webpack.js"},"./react-component-name/esbuild":{types:"./dist/react-component-name/esbuild.d.ts",import:"./dist/react-component-name/esbuild.mjs",require:"./dist/react-component-name/esbuild.js"},"./react-component-name/rspack":{types:"./dist/react-component-name/rspack.d.ts",import:"./dist/react-component-name/rspack.mjs",require:"./dist/react-component-name/rspack.js"},"./react-component-name/rolldown":{types:"./dist/react-component-name/rolldown.d.ts",import:"./dist/react-component-name/rolldown.mjs",require:"./dist/react-component-name/rolldown.js"},"./react-component-name/rollup":{types:"./dist/react-component-name/rollup.d.ts",import:"./dist/react-component-name/rollup.mjs",require:"./dist/react-component-name/rollup.js"},"./react-component-name/astro":{types:"./dist/react-component-name/astro.d.ts",import:"./dist/react-component-name/astro.mjs",require:"./dist/react-component-name/astro.js"},"./react-component-name/loader":{types:"./dist/react-component-name/loader.d.ts",import:"./dist/react-component-name/loader.mjs",require:"./dist/react-component-name/loader.js"}},main:"dist/index.js",module:"dist/index.mjs",browser:"dist/auto.global.js",types:"dist/index.d.ts",typesVersions:{"*":{monitoring:["./dist/core/monitor/index.d.ts"],"monitoring/next":["./dist/core/monitor/params/next.d.ts"],"monitoring/react-router-legacy":["./dist/core/monitor/params/react-router-v5.d.ts"],"monitoring/react-router":["./dist/core/monitor/params/react-router-v6.d.ts"],"monitoring/remix":["./dist/core/monitor/params/remix.d.ts"],"monitoring/astro":["./dist/core/monitor/params/astro/index.ts"],"react-component-name/vite":["./dist/react-component-name/vite.d.ts"],"react-component-name/webpack":["./dist/react-component-name/webpack.d.ts"],"react-component-name/esbuild":["./dist/react-component-name/esbuild.d.ts"],"react-component-name/rspack":["./dist/react-component-name/rspack.d.ts"],"react-component-name/rolldown":["./dist/react-component-name/rolldown.d.ts"],"react-component-name/rollup":["./dist/react-component-name/rollup.d.ts"],"react-component-name/astro":["./dist/react-component-name/astro.d.ts"],"react-component-name/loader":["./dist/react-component-name/loader.d.ts"]}},bin:"bin/cli.js",files:["dist","bin","package.json","README.md","LICENSE","auto.d.ts"],dependencies:{"@babel/core":"^7.26.0","@babel/generator":"^7.26.2","@babel/types":"^7.26.0","@clack/core":"^0.3.5","@clack/prompts":"^0.8.2","@pivanov/utils":"0.0.2","@preact/signals":"^1.3.1","@rollup/pluginutils":"^5.1.3","@types/node":"^20.17.9",bippy:"^0.3.8",esbuild:"^0.25.0","estree-walker":"^3.0.3",kleur:"^4.1.5",mri:"^1.2.0",playwright:"^1.49.0",preact:"^10.25.1",tsx:"^4.19.3"},devDependencies:{"@esbuild-plugins/tsconfig-paths":"^0.1.2","@remix-run/react":"*","@types/babel__core":"^7.20.5","@types/react":"^18.0.0","@types/react-router":"^5.1.0","@vercel/style-guide":"^6.0.0",clsx:"^2.1.1","es-module-lexer":"^1.5.4",next:"*","npm-run-all":"^4.1.5","postcss-cli":"^11.0.0",prettier:"^3.3.3",publint:"^0.2.12",react:"*","react-dom":"*","react-router":"^5.0.0","react-router-dom":"^5.0.0 || ^6.0.0 || ^7.0.0","tailwind-merge":"^2.5.5",terser:"^5.36.0",tsup:"^8.0.0",vitest:"^1.0.0"},peerDependencies:{"@remix-run/react":">=1.0.0",next:">=13.0.0",react:"^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0","react-dom":"^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0","react-router":"^5.0.0 || ^6.0.0 || ^7.0.0","react-router-dom":"^5.0.0 || ^6.0.0 || ^7.0.0"},peerDependenciesMeta:{"@remix-run/react":{optional:!0},next:{optional:!0},"react-router":{optional:!0},"react-router-dom":{optional:!0}},optionalDependencies:{unplugin:"2.1.0"},publishConfig:{access:"public"}},Ze=null,Et=null,Cu=()=>{if(Ze&&Et)return{rootContainer:Ze,shadowRoot:Et};Ze=document.createElement("div"),Ze.id="react-scan-root",Et=Ze.attachShadow({mode:"open"});const e=document.createElement("style");return e.textContent=Wc,Et.appendChild(e),document.documentElement.appendChild(Ze),{rootContainer:Ze,shadowRoot:Et}},E={wasDetailsOpen:de(!0),isInIframe:de(Ie&&window.self!==window.top),inspectState:de({kind:"uninitialized"}),monitor:de(null),fiberRoots:new Set,reportData:new Map,legacyReportData:new Map,lastReportTime:de(0),interactionListeningForRenders:null,changesListeners:new Map},V={instrumentation:null,componentAllowList:null,options:de({enabled:!0,log:!1,showToolbar:!0,animationSpeed:"fast",dangerouslyForceRunInProduction:!1,showFPS:!0,showNotificationCount:!0,allowInIframe:!1}),runInAllEnvironments:!1,onRender:null,scheduledOutlines:new Map,activeOutlines:new Map,Store:E,version:Su.version};Ie&&window.__REACT_SCAN_EXTENSION__&&(window.__REACT_SCAN_VERSION__=V.version);function Tu(e){return e in V.options.value}var Ei=e=>{const t=[],n={};for(const r in e){if(!Tu(r))continue;const o=e[r];switch(r){case"enabled":case"log":case"showToolbar":case"showNotificationCount":case"dangerouslyForceRunInProduction":case"showFPS":case"allowInIframe":typeof o!="boolean"?t.push(`- ${r} must be a boolean. Got "${o}"`):n[r]=o;break;case"animationSpeed":["slow","fast","off"].includes(o)?n[r]=o:t.push(`- Invalid animation speed "${o}". Using default "fast"`);break;case"onCommitStart":typeof o!="function"?t.push(`- ${r} must be a function. Got "${o}"`):n.onCommitStart=o;break;case"onCommitFinish":typeof o!="function"?t.push(`- ${r} must be a function. Got "${o}"`):n.onCommitFinish=o;break;case"onRender":typeof o!="function"?t.push(`- ${r} must be a function. Got "${o}"`):n.onRender=o;break;case"onPaintStart":case"onPaintFinish":typeof o!="function"?t.push(`- ${r} must be a function. Got "${o}"`):n[r]=o;break;default:t.push(`- Unknown option "${r}"`)}}return t.length>0&&console.warn(`[React Scan] Invalid options:
${t.join(`
`)}`),n},Iu=e=>{if(e){for(const t of Array.from(E.legacyReportData.values()))if(t.type===e)return t;return null}return E.legacyReportData},zi=e=>{try{const t=Ei(e);if(Object.keys(t).length===0)return;const n="showToolbar"in t&&t.showToolbar!==void 0,r={...V.options.value,...t},{instrumentation:o}=V;o&&"enabled"in t&&(o.isPaused.value=t.enabled===!1),V.options.value=r;try{const i=He("react-scan-options")?.enabled;typeof i=="boolean"&&(r.enabled=i)}catch(i){V.options.value._debug==="verbose"&&console.error("[React Scan Internal Error]","Failed to create notifications outline canvas",i)}return ke("react-scan-options",r),n&&Mi(!!r.showToolbar),r}catch(t){V.options.value._debug==="verbose"&&console.error("[React Scan Internal Error]","Failed to create notifications outline canvas",t)}},Nu=()=>V.options,nn=null,pa,In=()=>{if(nn!==null)return nn;pa??=ot();for(const e of pa.renderers.values())Xi(e)==="production"&&(nn=!0);return nn},Ai=()=>{try{if(!Ie||!V.runInAllEnvironments&&In()&&!V.options.value.dangerouslyForceRunInProduction)return;const e=He("react-scan-options");if(e){const n=Ei(e);Object.keys(n).length>0&&(V.options.value={...V.options.value,...n})}const t=Nu();Hc(()=>{Mi(!!t.value.showToolbar)}),!E.monitor.value&&Ie&&setTimeout(()=>{qi()||console.error("[React Scan] Failed to load. Must import React Scan before React runs.")},5e3)}catch(e){V.options.value._debug==="verbose"&&console.error("[React Scan Internal Error]","Failed to create notifications outline canvas",e)}},Mi=e=>{window.reactScanCleanupListeners?.();const t=vd(),n=Eu();window.reactScanCleanupListeners=()=>{t(),n?.()};const r=window.__REACT_SCAN_TOOLBAR_CONTAINER__;if(!e){r?.remove();return}r?.remove();const{shadowRoot:o}=Cu();_u(o)},Eu=()=>{try{const e=document.documentElement;return Ld(e)}catch(e){V.options.value._debug==="verbose"&&console.error("[React Scan Internal Error]","Failed to create notifications outline canvas",e)}},Ru=(e={})=>{zi(e),!(E.isInIframe.value&&!V.options.value.allowInIframe&&!V.runInAllEnvironments)&&(e.enabled===!1&&e.showToolbar!==!0||Ai())},Fu=(e={})=>{zi(e),Ai()},$u=(e,t)=>{const n=V.onRender;V.onRender=(r,o)=>{n?.(r,o),qe(r.type)===e&&t(r,o)}},Ii=new WeakSet,Du=e=>{e&&typeof e=="object"&&Ii.add(e)};export{V as ReactScanInternals,E as Store,In as getIsProduction,Nu as getOptions,Iu as getReport,Du as ignoreScan,Ii as ignoredProps,$u as onRender,Ru as scan,zi as setOptions,Ai as start,Fu as useScan};
