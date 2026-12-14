(()=>{var VE=Object.create;var Vy=Object.defineProperty;var qE=Object.getOwnPropertyDescriptor;var WE=Object.getOwnPropertyNames;var XE=Object.getPrototypeOf,YE=Object.prototype.hasOwnProperty;var Li=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var ZE=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of WE(e))!YE.call(t,i)&&i!==a&&Vy(t,i,{get:()=>e[i],enumerable:!(n=qE(e,i))||n.enumerable});return t};var wi=(t,e,a)=>(a=t!=null?VE(XE(t)):{},ZE(e||!t||!t.__esModule?Vy(a,"default",{value:t,enumerable:!0}):a,t));var $y=Li(ta=>{"use strict";function rg(t,e){var a=t.length;t.push(e);e:for(;0<a;){var n=a-1>>>1,i=t[n];if(0<td(i,e))t[n]=e,t[a]=i,a=n;else break e}}function Ii(t){return t.length===0?null:t[0]}function nd(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;e:for(var n=0,i=t.length,s=i>>>1;n<s;){var r=2*(n+1)-1,o=t[r],l=r+1,u=t[l];if(0>td(o,a))l<i&&0>td(u,o)?(t[n]=u,t[l]=a,n=l):(t[n]=o,t[r]=a,n=r);else if(l<i&&0>td(u,a))t[n]=u,t[l]=a,n=l;else break e}}return e}function td(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}ta.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(qy=performance,ta.unstable_now=function(){return qy.now()}):(ng=Date,Wy=ng.now(),ta.unstable_now=function(){return ng.now()-Wy});var qy,ng,Wy,ts=[],Fs=[],KE=1,Jn=null,Ja=3,og=!1,Fu=!1,zu=!1,lg=!1,Zy=typeof setTimeout=="function"?setTimeout:null,Ky=typeof clearTimeout=="function"?clearTimeout:null,Xy=typeof setImmediate<"u"?setImmediate:null;function ad(t){for(var e=Ii(Fs);e!==null;){if(e.callback===null)nd(Fs);else if(e.startTime<=t)nd(Fs),e.sortIndex=e.expirationTime,rg(ts,e);else break;e=Ii(Fs)}}function ug(t){if(zu=!1,ad(t),!Fu)if(Ii(ts)!==null)Fu=!0,No||(No=!0,Uo());else{var e=Ii(Fs);e!==null&&cg(ug,e.startTime-t)}}var No=!1,Hu=-1,Jy=5,Qy=-1;function jy(){return lg?!0:!(ta.unstable_now()-Qy<Jy)}function ig(){if(lg=!1,No){var t=ta.unstable_now();Qy=t;var e=!0;try{e:{Fu=!1,zu&&(zu=!1,Ky(Hu),Hu=-1),og=!0;var a=Ja;try{t:{for(ad(t),Jn=Ii(ts);Jn!==null&&!(Jn.expirationTime>t&&jy());){var n=Jn.callback;if(typeof n=="function"){Jn.callback=null,Ja=Jn.priorityLevel;var i=n(Jn.expirationTime<=t);if(t=ta.unstable_now(),typeof i=="function"){Jn.callback=i,ad(t),e=!0;break t}Jn===Ii(ts)&&nd(ts),ad(t)}else nd(ts);Jn=Ii(ts)}if(Jn!==null)e=!0;else{var s=Ii(Fs);s!==null&&cg(ug,s.startTime-t),e=!1}}break e}finally{Jn=null,Ja=a,og=!1}e=void 0}}finally{e?Uo():No=!1}}}var Uo;typeof Xy=="function"?Uo=function(){Xy(ig)}:typeof MessageChannel<"u"?(sg=new MessageChannel,Yy=sg.port2,sg.port1.onmessage=ig,Uo=function(){Yy.postMessage(null)}):Uo=function(){Zy(ig,0)};var sg,Yy;function cg(t,e){Hu=Zy(function(){t(ta.unstable_now())},e)}ta.unstable_IdlePriority=5;ta.unstable_ImmediatePriority=1;ta.unstable_LowPriority=4;ta.unstable_NormalPriority=3;ta.unstable_Profiling=null;ta.unstable_UserBlockingPriority=2;ta.unstable_cancelCallback=function(t){t.callback=null};ta.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Jy=0<t?Math.floor(1e3/t):5};ta.unstable_getCurrentPriorityLevel=function(){return Ja};ta.unstable_next=function(t){switch(Ja){case 1:case 2:case 3:var e=3;break;default:e=Ja}var a=Ja;Ja=e;try{return t()}finally{Ja=a}};ta.unstable_requestPaint=function(){lg=!0};ta.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=Ja;Ja=t;try{return e()}finally{Ja=a}};ta.unstable_scheduleCallback=function(t,e,a){var n=ta.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,t={id:KE++,callback:e,priorityLevel:t,startTime:a,expirationTime:i,sortIndex:-1},a>n?(t.sortIndex=a,rg(Fs,t),Ii(ts)===null&&t===Ii(Fs)&&(zu?(Ky(Hu),Hu=-1):zu=!0,cg(ug,a-n))):(t.sortIndex=i,rg(ts,t),Fu||og||(Fu=!0,No||(No=!0,Uo()))),t};ta.unstable_shouldYield=jy;ta.unstable_wrapCallback=function(t){var e=Ja;return function(){var a=Ja;Ja=e;try{return t.apply(this,arguments)}finally{Ja=a}}}});var tS=Li((ZU,eS)=>{"use strict";eS.exports=$y()});var pS=Li(it=>{"use strict";var hg=Symbol.for("react.transitional.element"),JE=Symbol.for("react.portal"),QE=Symbol.for("react.fragment"),jE=Symbol.for("react.strict_mode"),$E=Symbol.for("react.profiler"),eA=Symbol.for("react.consumer"),tA=Symbol.for("react.context"),aA=Symbol.for("react.forward_ref"),nA=Symbol.for("react.suspense"),iA=Symbol.for("react.memo"),rS=Symbol.for("react.lazy"),sA=Symbol.for("react.activity"),rA=Symbol.for("react.view_transition"),aS=Symbol.iterator;function oA(t){return t===null||typeof t!="object"?null:(t=aS&&t[aS]||t["@@iterator"],typeof t=="function"?t:null)}var oS={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},lS=Object.assign,uS={};function Bo(t,e,a){this.props=t,this.context=e,this.refs=uS,this.updater=a||oS}Bo.prototype.isReactComponent={};Bo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Bo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function cS(){}cS.prototype=Bo.prototype;function pg(t,e,a){this.props=t,this.context=e,this.refs=uS,this.updater=a||oS}var mg=pg.prototype=new cS;mg.constructor=pg;lS(mg,Bo.prototype);mg.isPureReactComponent=!0;var nS=Array.isArray;function dg(){}var Wt={H:null,A:null,T:null,S:null},fS=Object.prototype.hasOwnProperty;function gg(t,e,a){var n=a.ref;return{$$typeof:hg,type:t,key:e,ref:n!==void 0?n:null,props:a}}function lA(t,e){return gg(t.type,e,t.props)}function xg(t){return typeof t=="object"&&t!==null&&t.$$typeof===hg}function uA(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var iS=/\/+/g;function fg(t,e){return typeof t=="object"&&t!==null&&t.key!=null?uA(""+t.key):e.toString(36)}function cA(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(dg,dg):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Oo(t,e,a,n,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case hg:case JE:r=!0;break;case rS:return r=t._init,Oo(r(t._payload),e,a,n,i)}}if(r)return i=i(t),r=n===""?"."+fg(t,0):n,nS(i)?(a="",r!=null&&(a=r.replace(iS,"$&/")+"/"),Oo(i,e,a,"",function(u){return u})):i!=null&&(xg(i)&&(i=lA(i,a+(i.key==null||t&&t.key===i.key?"":(""+i.key).replace(iS,"$&/")+"/")+r)),e.push(i)),1;r=0;var o=n===""?".":n+":";if(nS(t))for(var l=0;l<t.length;l++)n=t[l],s=o+fg(n,l),r+=Oo(n,e,a,s,i);else if(l=oA(t),typeof l=="function")for(t=l.call(t),l=0;!(n=t.next()).done;)n=n.value,s=o+fg(n,l++),r+=Oo(n,e,a,s,i);else if(s==="object"){if(typeof t.then=="function")return Oo(cA(t),e,a,n,i);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function id(t,e,a){if(t==null)return t;var n=[],i=0;return Oo(t,n,"","",function(s){return e.call(a,s,i++)}),n}function fA(t){if(t._status===-1){var e=t._result,a=e();a.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n,a.status===void 0&&(a.status="fulfilled",a.value=n))},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n,a.status===void 0&&(a.status="rejected",a.reason=n))}),t._status===-1&&(t._status=0,t._result=a)}if(t._status===1)return t._result.default;throw t._result}var sS=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function dS(t){var e=Wt.T,a={};a.types=e!==null?e.types:null,Wt.T=a;try{var n=t(),i=Wt.S;i!==null&&i(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(dg,sS)}catch(s){sS(s)}finally{e!==null&&a.types!==null&&(e.types=a.types),Wt.T=e}}function hS(t){var e=Wt.T;if(e!==null){var a=e.types;a===null?e.types=[t]:a.indexOf(t)===-1&&a.push(t)}else dS(hS.bind(null,t))}var dA={map:id,forEach:function(t,e,a){id(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return id(t,function(){e++}),e},toArray:function(t){return id(t,function(e){return e})||[]},only:function(t){if(!xg(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};it.Activity=sA;it.Children=dA;it.Component=Bo;it.Fragment=QE;it.Profiler=$E;it.PureComponent=pg;it.StrictMode=jE;it.Suspense=nA;it.ViewTransition=rA;it.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Wt;it.__COMPILER_RUNTIME={__proto__:null,c:function(t){return Wt.H.useMemoCache(t)}};it.addTransitionType=hS;it.cache=function(t){return function(){return t.apply(null,arguments)}};it.cacheSignal=function(){return null};it.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=lS({},t.props),i=t.key;if(e!=null)for(s in e.key!==void 0&&(i=""+e.key),e)!fS.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(n[s]=e[s]);var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];n.children=r}return gg(t.type,i,n)};it.createContext=function(t){return t={$$typeof:tA,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:eA,_context:t},t};it.createElement=function(t,e,a){var n,i={},s=null;if(e!=null)for(n in e.key!==void 0&&(s=""+e.key),e)fS.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=e[n]);var r=arguments.length-2;if(r===1)i.children=a;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}if(t&&t.defaultProps)for(n in r=t.defaultProps,r)i[n]===void 0&&(i[n]=r[n]);return gg(t,s,i)};it.createRef=function(){return{current:null}};it.forwardRef=function(t){return{$$typeof:aA,render:t}};it.isValidElement=xg;it.lazy=function(t){return{$$typeof:rS,_payload:{_status:-1,_result:t},_init:fA}};it.memo=function(t,e){return{$$typeof:iA,type:t,compare:e===void 0?null:e}};it.startTransition=dS;it.unstable_useCacheRefresh=function(){return Wt.H.useCacheRefresh()};it.use=function(t){return Wt.H.use(t)};it.useActionState=function(t,e,a){return Wt.H.useActionState(t,e,a)};it.useCallback=function(t,e){return Wt.H.useCallback(t,e)};it.useContext=function(t){return Wt.H.useContext(t)};it.useDebugValue=function(){};it.useDeferredValue=function(t,e){return Wt.H.useDeferredValue(t,e)};it.useEffect=function(t,e){return Wt.H.useEffect(t,e)};it.useEffectEvent=function(t){return Wt.H.useEffectEvent(t)};it.useId=function(){return Wt.H.useId()};it.useImperativeHandle=function(t,e,a){return Wt.H.useImperativeHandle(t,e,a)};it.useInsertionEffect=function(t,e){return Wt.H.useInsertionEffect(t,e)};it.useLayoutEffect=function(t,e){return Wt.H.useLayoutEffect(t,e)};it.useMemo=function(t,e){return Wt.H.useMemo(t,e)};it.useOptimistic=function(t,e){return Wt.H.useOptimistic(t,e)};it.useReducer=function(t,e,a){return Wt.H.useReducer(t,e,a)};it.useRef=function(t){return Wt.H.useRef(t)};it.useState=function(t){return Wt.H.useState(t)};it.useSyncExternalStore=function(t,e,a){return Wt.H.useSyncExternalStore(t,e,a)};it.useTransition=function(){return Wt.H.useTransition()};it.version="19.3.1"});var Fo=Li((JU,mS)=>{"use strict";mS.exports=pS()});var vS=Li(Qa=>{"use strict";var hA=Fo();function xS(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function zs(){}var un={d:{f:zs,r:function(){throw Error(xS(522))},D:zs,C:zs,L:zs,m:zs,X:zs,S:zs,M:zs},p:0,findDOMNode:null},pA=Symbol.for("react.portal"),mA=Symbol.for("react.recoverable"),gS=Symbol.for("react.optimistic_key");function gA(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:pA,key:n==null?null:n===gS?gS:""+n,children:t,containerInfo:e,implementation:a}}var Gu=hA.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function sd(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Qa.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=un;Qa.browser=function(t){return{$$typeof:mA,_reason:t}};Qa.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(xS(299));return gA(t,e,null,a)};Qa.flushSync=function(t){var e=Gu.T,a=un.p;try{if(Gu.T=null,un.p=2,t)return t()}finally{Gu.T=e,un.p=a,un.d.f()}};Qa.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,un.d.C(t,e))};Qa.prefetchDNS=function(t){typeof t=="string"&&un.d.D(t)};Qa.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=sd(a,e.crossOrigin),i=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?un.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:s}):a==="script"&&un.d.X(t,{crossOrigin:n,integrity:i,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Qa.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=sd(e.as,e.crossOrigin);un.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&un.d.M(t)};Qa.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=sd(a,e.crossOrigin);un.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Qa.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=sd(e.as,e.crossOrigin);un.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else un.d.m(t)};Qa.requestFormReset=function(t){un.d.r(t)};Qa.unstable_batchedUpdates=function(t,e){return t(e)};Qa.useFormState=function(t,e,a){return Gu.H.useFormState(t,e,a)};Qa.useFormStatus=function(){return Gu.H.useHostTransitionStatus()};Qa.version="19.3.1"});var _S=Li((jU,SS)=>{"use strict";function yS(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(yS)}catch(t){console.error(t)}}yS(),SS.exports=vS()});var o1=Li(Hh=>{"use strict";var Ca=tS(),rM=Fo(),xA=_S();function ae(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function oM(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Lc(t){for(var e=t,a=e;a&&!a.alternate;)e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function lM(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function uM(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function MS(t){if(Lc(t)!==t)throw Error(ae(188))}function vA(t){var e=t.alternate;if(!e){if(e=Lc(t),e===null)throw Error(ae(188));return e!==t?null:t}for(var a=t,n=e;;){var i=a.return;if(i===null)break;var s=i.alternate;if(s===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===a)return MS(i),t;if(s===n)return MS(i),e;s=s.sibling}throw Error(ae(188))}if(a.return!==n.return)a=i,n=s;else{for(var r=!1,o=i.child;o;){if(o===a){r=!0,a=i,n=s;break}if(o===n){r=!0,n=i,a=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===a){r=!0,a=s,n=i;break}if(o===n){r=!0,n=s,a=i;break}o=o.sibling}if(!r)throw Error(ae(189))}}if(a.alternate!==n)throw Error(ae(190))}if(a.tag!==3)throw Error(ae(188));return a.stateNode.current===a?t:e}function cM(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=cM(t),e!==null)return e;t=t.sibling}return null}function bn(t,e,a,n,i,s){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,n,i,s)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&bn(t.child,e,a,n,i,s))return!0;t=t.sibling}return!1}function ao(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function bS(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function fM(t){var e=[null,null],a=ao(t);return a===null||dM(e,t,a.child,{foundSelf:!1}),e}function dM(t,e,a,n){for(;a!==null;){if(a===e)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&dM(t,e,a.child,n))return!0;a=a.sibling}return!1}function Ta(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(ae(559))}}var Wo=null,Kg=null;function yA(t,e,a){return t===a?!0:t===e?(Wo=t,!0):!1}function SA(t,e,a){return t===a?(Kg=t,!1):t===e?(Kg!==null&&(Wo=t),!0):!1}function TS(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function Jg(t,e,a){for(var n=0,i=t;i;i=a(i))n++;i=0;for(var s=e;s;s=a(s))i++;for(;0<n-i;)t=a(t),n--;for(;0<i-n;)e=a(e),i--;for(;n--;){if(t===e||e!==null&&t===e.alternate)return t;t=a(t),e=a(e)}return null}var qt=Object.assign,_A=Symbol.for("react.element"),rd=Symbol.for("react.transitional.element"),Zu=Symbol.for("react.portal"),Xo=Symbol.for("react.fragment"),hM=Symbol.for("react.strict_mode"),Qg=Symbol.for("react.profiler"),pM=Symbol.for("react.consumer"),Oi=Symbol.for("react.context"),rx=Symbol.for("react.forward_ref"),jg=Symbol.for("react.suspense"),$g=Symbol.for("react.suspense_list"),ox=Symbol.for("react.memo"),Vs=Symbol.for("react.lazy");Symbol.for("react.scope");var e0=Symbol.for("react.activity"),MA=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var bA=Symbol.for("react.memo_cache_sentinel"),t0=Symbol.for("react.view_transition"),TA=Symbol.for("react.recoverable"),CS=Symbol.iterator;function ku(t){return t===null||typeof t!="object"?null:(t=CS&&t[CS]||t["@@iterator"],typeof t=="function"?t:null)}var CA=Symbol.for("react.client.reference");function a0(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===CA?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Xo:return"Fragment";case Qg:return"Profiler";case hM:return"StrictMode";case jg:return"Suspense";case $g:return"SuspenseList";case e0:return"Activity";case t0:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case Zu:return"Portal";case Oi:return t.displayName||"Context";case pM:return(t._context.displayName||"Context")+".Consumer";case rx:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ox:return e=t.displayName||null,e!==null?e:a0(t.type)||"Memo";case Vs:e=t._payload,t=t._init;try{return a0(t(e))}catch{}}return null}var Ku=Array.isArray,Ke=rM.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,It=xA.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Vr={pending:!1,data:null,method:null,action:null},n0=[],Yo=-1;function Vi(t){return{current:t}}function qa(t){0>Yo||(t.current=n0[Yo],n0[Yo]=null,Yo--)}function Zt(t,e){Yo++,n0[Yo]=t.current,t.current=e}var Hi=Vi(null),dc=Vi(null),js=Vi(null),Xd=Vi(null);function Yd(t,e){switch(Zt(js,e),Zt(dc,t),Zt(Hi,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?z_(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=z_(e),t=OT(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}qa(Hi),Zt(Hi,t)}function hl(){qa(Hi),qa(dc),qa(js)}function i0(t){var e=t.memoizedState;e!==null&&(bl._currentValue=e.memoizedState,Zt(Xd,t)),e=Hi.current;var a=OT(e,t.type);e!==a&&(Zt(dc,t),Zt(Hi,a))}function Zd(t){dc.current===t&&(qa(Hi),qa(dc)),Xd.current===t&&(qa(Xd),bl._currentValue=Vr)}var vg,ES;function Gs(t){if(vg===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);vg=e&&e[1]||"",ES=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+vg+t+ES}var yg=!1;function Sg(t,e){if(!t||yg)return"";yg=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(x){var c=x}Reflect.construct(t,[],p)}else{try{p.call()}catch(x){c=x}p=!1;try{var h=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new t}finally{p&&(h!==void 0?Object.defineProperty(t.prototype,"props",h):delete t.prototype.props)}}}else{try{throw Error()}catch(x){c=x}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(x){if(x&&c&&typeof x.stack=="string")return[x.stack,c.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=n.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),u=o.split(`
`);for(i=n=0;n<l.length&&!l[n].includes("DetermineComponentFrameRoot");)n++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(n===l.length||i===u.length)for(n=l.length-1,i=u.length-1;1<=n&&0<=i&&l[n]!==u[i];)i--;for(;1<=n&&0<=i;n--,i--)if(l[n]!==u[i]){if(n!==1||i!==1)do if(n--,i--,0>i||l[n]!==u[i]){var f=`
`+l[n].replace(" at new "," at ");return t.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",t.displayName)),f}while(1<=n&&0<=i);break}}}finally{yg=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Gs(a):""}function EA(t,e){switch(t.tag){case 26:case 27:case 5:return Gs(t.type);case 16:return Gs("Lazy");case 13:return t.child!==e&&e!==null?Gs("Suspense Fallback"):Gs("Suspense");case 19:return Gs("SuspenseList");case 0:case 15:return Sg(t.type,!1);case 11:return Sg(t.type.render,!1);case 1:return Sg(t.type,!0);case 31:return Gs("Activity");case 30:return Gs("ViewTransition");default:return""}}function AS(t){try{var e="",a=null;do e+=EA(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var s0=Object.prototype.hasOwnProperty,lx=Ca.unstable_scheduleCallback,_g=Ca.unstable_cancelCallback,AA=Ca.unstable_shouldYield,LA=Ca.unstable_requestPaint,Pn=Ca.unstable_now,wA=Ca.unstable_getCurrentPriorityLevel,mM=Ca.unstable_ImmediatePriority,gM=Ca.unstable_UserBlockingPriority,Kd=Ca.unstable_NormalPriority,IA=Ca.unstable_LowPriority,xM=Ca.unstable_IdlePriority,RA=Ca.log,DA=Ca.unstable_setDisableYieldValue,wc=null,Un=null;function Xs(t){if(typeof RA=="function"&&DA(t),Un&&typeof Un.setStrictMode=="function")try{Un.setStrictMode(wc,t)}catch{}}var Nn=Math.clz32?Math.clz32:NA,PA=Math.log,UA=Math.LN2;function NA(t){return t>>>=0,t===0?32:31-(PA(t)/UA|0)|0}var od=256,ld=262144,ud=4194304;function Fr(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function _h(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var i=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=n&134217727;return o!==0?(n=o&~s,n!==0?i=Fr(n):(r&=o,r!==0?i=Fr(r):a||(a=o&~t,a!==0&&(i=Fr(a))))):(o=n&~s,o!==0?i=Fr(o):r!==0?i=Fr(r):a||(a=n&~t,a!==0&&(i=Fr(a)))),i===0?0:e!==0&&e!==i&&(e&s)===0&&(s=i&-i,a=e&-e,s>=a||s===32&&(a&4194048)!==0)?e:i}function Ic(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function vM(t,e){(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var n=31-Nn(a),i=1<<n;e|=t[n],a&=~i}return e}function OA(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function yM(){var t=ud;return ud<<=1,(ud&62914560)===0&&(ud=4194304),t}function Mg(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function Rc(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function BA(t,e,a,n,i,s){var r=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,u=t.hiddenUpdates;for(a=r&~a;0<a;){var f=31-Nn(a),p=1<<f;o[f]=0,l[f]=-1;var c=u[f];if(c!==null)for(u[f]=null,f=0;f<c.length;f++){var h=c[f];h!==null&&(h.lane&=-536870913)}a&=~p}n!==0&&SM(t,n,0),s!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function SM(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-Nn(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function _M(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-Nn(a),i=1<<n;i&e|t[n]&e&&(t[n]|=e),a&=~i}}function MM(t,e){var a=e&-e;return a=(a&42)!==0?1:ux(a),(a&(t.suspendedLanes|e))!==0?0:a}function ux(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function cx(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function bM(){var t=It.p;return t!==0?t:(t=window.event,t===void 0?32:i1(t.type))}function LS(t,e){var a=It.p;try{return It.p=t,e()}finally{It.p=a}}var ps=Math.random().toString(36).slice(2),ka="__reactFiber$"+ps,Tn="__reactProps$"+ps,El="__reactContainer$"+ps,wS="__reactEvents$"+ps,FA="__reactListeners$"+ps,zA="__reactHandles$"+ps,IS="__reactResources$"+ps,Dc="__reactMarker$"+ps,Jd="__reactLoad$"+ps;function Mh(t){delete t[ka],delete t[Tn],delete t[FA],delete t[zA]}function Gr(t){var e;if(e=t[ka])return e;for(var a=t.parentNode;a;){if(e=a[El]||a[ka]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=Y_(t);t!==null;){if(a=t[ka])return a;t=Y_(t)}return e}t=a,a=t.parentNode}return null}function Al(t){if(t=t[ka]||t[El]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Ju(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(ae(33))}function nl(t){var e=t[IS];return e||(e=t[IS]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Oa(t){t[Dc]=!0}function TM(t){t[Jd]=void 0}var CM=new Set,EM={};function no(t,e){pl(t,e),pl(t+"Capture",e)}function pl(t,e){for(EM[t]=e,t=0;t<e.length;t++)CM.add(e[t])}var HA=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),RS={},DS={};function GA(t){return s0.call(DS,t)?!0:s0.call(RS,t)?!1:HA.test(t)?DS[t]=!0:(RS[t]=!0,!1)}var At=!1;function PS(){var t=At;return At=!1,t}function Ad(t,e,a){if(GA(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,a)}}function cd(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,a)}}function as(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,n)}}function wn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function AM(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function kA(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(r){a=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function r0(t){if(!t._valueTracker){var e=AM(t)?"checked":"value";t._valueTracker=kA(t,e,""+t[e])}}function LM(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=AM(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}var VA=/[\n"\\]/g;function ti(t){return t.replace(VA,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function o0(t,e,a,n,i,s,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+wn(e)):t.value!==""+wn(e)&&(t.value=""+wn(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?r==="number"&&t.value==e?bg(t,wn(t.value)):bg(t,wn(e)):a!=null?bg(t,wn(a)):n!=null&&t.removeAttribute("value"),i==null&&s!=null&&(t.defaultChecked=!!s),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+wn(o):t.removeAttribute("name")}function wM(t,e,a,n,i,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||a!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){r0(t);return}a=a!=null?""+wn(a):"",e=e!=null?""+wn(e):a,o||e===t.value||(t.value=e),t.defaultValue=e}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=o?t.checked:!!n,t.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),r0(t)}function bg(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function il(t,e,a,n){if(t=t.options,e){e={};for(var i=0;i<a.length;i++)e["$"+a[i]]=!0;for(a=0;a<t.length;a++)i=e.hasOwnProperty("$"+t[a].value),t[a].selected!==i&&(t[a].selected=i),i&&n&&(t[a].defaultSelected=!0)}else{for(a=""+wn(a),e=null,i=0;i<t.length;i++){if(t[i].value===a){t[i].selected=!0,n&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function IM(t,e,a){if(e!=null&&(e=""+wn(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+wn(a):""}function RM(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(ae(92));if(Ku(n)){if(1<n.length)throw Error(ae(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=wn(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),r0(t)}function ml(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var qA=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function US(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||qA.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function DM(t,e,a){if(e!=null&&typeof e!="object")throw Error(ae(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="",At=!0);for(var i in e)n=e[i],e.hasOwnProperty(i)&&a[i]!==n&&(US(t,i,n),At=!0)}else for(var s in e)e.hasOwnProperty(s)&&US(t,s,e[s])}function fx(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var WA=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),XA=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ld(t){return XA.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Bi(){}var l0=null;function dx(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Zo=null,sl=null;function NS(t){var e=Al(t);if(e&&(t=e.stateNode)){var a=t[Tn]||null;e:switch(t=e.stateNode,e.type){case"input":if(o0(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ti(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var i=n[Tn]||null;if(!i)throw Error(ae(90));o0(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&LM(n)}break e;case"textarea":IM(t,a.value,a.defaultValue);break e;case"select":e=a.value,e!=null&&il(t,!!a.multiple,e,!1)}}}var Tg=!1;function PM(t,e,a){if(Tg)return t(e,a);Tg=!0;try{var n=t(e);return n}finally{if(Tg=!1,(Zo!==null||sl!==null)&&(Oh(),Zo&&(e=Zo,t=sl,sl=Zo=null,NS(e),t)))for(e=0;e<t.length;e++)NS(t[e])}}function hc(t,e){var a=t.stateNode;if(a===null)return null;var n=a[Tn]||null;if(n===null)return null;a=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(ae(231,e,typeof a));return a}var ls=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),u0=!1;if(ls)try{zo={},Object.defineProperty(zo,"passive",{get:function(){u0=!0}}),window.addEventListener("test",zo,zo),window.removeEventListener("test",zo,zo)}catch{u0=!1}var zo,Ys=null,hx=null,wd=null;function UM(){if(wd)return wd;var t,e=hx,a=e.length,n,i="value"in Ys?Ys.value:Ys.textContent,s=i.length;for(t=0;t<a&&e[t]===i[t];t++);var r=a-t;for(n=1;n<=r&&e[a-n]===i[s-n];n++);return wd=i.slice(t,1<n?1-n:void 0)}function Id(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function fd(){return!0}function OS(){return!1}function hn(t){function e(a,n,i,s,r){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(a=t[o],this[o]=a?a(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?fd:OS,this.isPropagationStopped=OS,this}return qt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=fd)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=fd)},persist:function(){},isPersistent:fd}),e}var hr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},bh=hn(hr),Pc=qt({},hr,{view:0,detail:0}),YA=hn(Pc),Cg,Eg,Vu,Th=qt({},Pc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:px,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Vu&&(Vu&&t.type==="mousemove"?(Cg=t.screenX-Vu.screenX,Eg=t.screenY-Vu.screenY):Eg=Cg=0,Vu=t),Cg)},movementY:function(t){return"movementY"in t?t.movementY:Eg}}),BS=hn(Th),ZA=qt({},Th,{dataTransfer:0}),KA=hn(ZA),JA=qt({},Pc,{relatedTarget:0}),Ag=hn(JA),QA=qt({},hr,{animationName:0,elapsedTime:0,pseudoElement:0}),jA=hn(QA),$A=qt({},hr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),eL=hn($A),tL=qt({},hr,{data:0}),FS=hn(tL),aL={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},nL={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},iL={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function sL(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=iL[t])?!!e[t]:!1}function px(){return sL}var rL=qt({},Pc,{key:function(t){if(t.key){var e=aL[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Id(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?nL[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:px,charCode:function(t){return t.type==="keypress"?Id(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Id(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),oL=hn(rL),lL=qt({},Th,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),zS=hn(lL),uL=qt({},hr,{submitter:0}),cL=hn(uL),fL=qt({},Pc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:px}),dL=hn(fL),hL=qt({},hr,{propertyName:0,elapsedTime:0,pseudoElement:0}),pL=hn(hL),mL=qt({},Th,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),gL=hn(mL),xL=qt({},hr,{newState:0,oldState:0,source:0}),vL=hn(xL),yL=[9,13,27,32],mx=ls&&"CompositionEvent"in window,$u=null;ls&&"documentMode"in document&&($u=document.documentMode);var SL=ls&&"TextEvent"in window&&!$u,NM=ls&&(!mx||$u&&8<$u&&11>=$u),HS=" ",GS=!1;function OM(t,e){switch(t){case"keyup":return yL.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function BM(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ko=!1;function _L(t,e){switch(t){case"compositionend":return BM(e);case"keypress":return e.which!==32?null:(GS=!0,HS);case"textInput":return t=e.data,t===HS&&GS?null:t;default:return null}}function ML(t,e){if(Ko)return t==="compositionend"||!mx&&OM(t,e)?(t=UM(),wd=hx=Ys=null,Ko=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return NM&&e.locale!=="ko"?null:e.data;default:return null}}var bL={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function kS(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!bL[t.type]:e==="textarea"}function FM(t,e,a,n){Zo?sl?sl.push(n):sl=[n]:Zo=n,e=vh(e,"onChange"),0<e.length&&(a=new bh("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var ec=null,pc=null;function TL(t){PT(t,0)}function Ch(t){var e=Ju(t);if(LM(e))return t}function VS(t,e){if(t==="change")return e}var zM=!1;ls&&(ls?(hd="oninput"in document,hd||(Lg=document.createElement("div"),Lg.setAttribute("oninput","return;"),hd=typeof Lg.oninput=="function"),dd=hd):dd=!1,zM=dd&&(!document.documentMode||9<document.documentMode));var dd,hd,Lg;function qS(){ec&&(ec.detachEvent("onpropertychange",HM),pc=ec=null)}function HM(t){if(t.propertyName==="value"&&Ch(pc)){var e=[];FM(e,pc,t,dx(t)),PM(TL,e)}}function CL(t,e,a){t==="focusin"?(qS(),ec=e,pc=a,ec.attachEvent("onpropertychange",HM)):t==="focusout"&&qS()}function EL(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ch(pc)}function AL(t,e){if(t==="click")return Ch(e)}function LL(t,e){if(t==="input"||t==="change")return Ch(e)}function wL(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Bn=typeof Object.is=="function"?Object.is:wL;function mc(t,e){if(Bn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!s0.call(e,i)||!Bn(t[i],e[i]))return!1}return!0}function c0(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function WS(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function XS(t,e){var a=WS(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=WS(a)}}function GM(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?GM(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function kM(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=c0(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=c0(t.document)}return e}function gx(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var IL=ls&&"documentMode"in document&&11>=document.documentMode,Jo=null,f0=null,tc=null,d0=!1;function YS(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;d0||Jo==null||Jo!==c0(n)||(n=Jo,"selectionStart"in n&&gx(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),tc&&mc(tc,n)||(tc=n,n=vh(f0,"onSelect"),0<n.length&&(e=new bh("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=Jo)))}function Or(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var Qo={animationend:Or("Animation","AnimationEnd"),animationiteration:Or("Animation","AnimationIteration"),animationstart:Or("Animation","AnimationStart"),transitionrun:Or("Transition","TransitionRun"),transitionstart:Or("Transition","TransitionStart"),transitioncancel:Or("Transition","TransitionCancel"),transitionend:Or("Transition","TransitionEnd")},wg={},VM={};ls&&(VM=document.createElement("div").style,"AnimationEvent"in window||(delete Qo.animationend.animation,delete Qo.animationiteration.animation,delete Qo.animationstart.animation),"TransitionEvent"in window||delete Qo.transitionend.transition);function io(t){if(wg[t])return wg[t];if(!Qo[t])return t;var e=Qo[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in VM)return wg[t]=e[a];return t}var qM=io("animationend"),WM=io("animationiteration"),XM=io("animationstart"),RL=io("transitionrun"),DL=io("transitionstart"),PL=io("transitioncancel"),YM=io("transitionend"),ZM=new Map,h0="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");h0.push("scrollEnd");function vi(t,e){ZM.set(t,e),no(e,[t])}var UL=0;function us(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=xi.identifierPrefix;var a=UL++;return t="_"+t+"t_"+a.toString(32)+"_",e.autoName=t}function ZS(t){if(t==null||typeof t=="string")return t;var e=null,a=dl;if(a!==null)for(var n=0;n<a.length;n++){var i=t[a[n]];if(i!=null){if(i==="none")return"none";e=e==null?i:e+(" "+i)}}return e??t.default}function ms(t,e){return t=ZS(t),e=ZS(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Qd=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},jn=[],jo=0,xx=0;function Eh(){for(var t=jo,e=xx=jo=0;e<t;){var a=jn[e];jn[e++]=null;var n=jn[e];jn[e++]=null;var i=jn[e];jn[e++]=null;var s=jn[e];if(jn[e++]=null,n!==null&&i!==null){var r=n.pending;r===null?i.next=i:(i.next=r.next,r.next=i),n.pending=i}s!==0&&KM(a,i,s)}}function Ah(t,e,a,n){jn[jo++]=t,jn[jo++]=e,jn[jo++]=a,jn[jo++]=n,xx|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function vx(t,e,a,n){return Ah(t,e,a,n),jd(t)}function so(t,e){return Ah(t,null,null,e),jd(t)}function KM(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var i=!1,s=t.return;s!==null;)s.childLanes|=a,n=s.alternate,n!==null&&(n.childLanes|=a),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(i=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,i&&e!==null&&(i=31-Nn(a),t=s.hiddenUpdates,n=t[i],n===null?t[i]=[e]:n.push(e),e.lane=a|536870912),s):null}function jd(t){if(50<fc)throw fc=0,Hd=null,Error(ae(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var $o={};function NL(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function _n(t,e,a,n){return new NL(t,e,a,n)}function yx(t){return t=t.prototype,!(!t||!t.isReactComponent)}function rs(t,e){var a=t.alternate;return a===null?(a=_n(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function JM(t,e){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Rd(t,e,a,n,i,s){var r=0;if(n=t,typeof n=="function")yx(n)&&(r=1);else if(typeof n=="string")r=oI(t,a,Hi.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(n){case e0:return t=_n(31,a,e,i),t.elementType=e0,t.lanes=s,t;case Xo:return qr(a.children,i,s,e);case hM:r=8,i|=24;break;case Qg:return t=_n(12,a,e,i|2),t.elementType=Qg,t.lanes=s,t;case jg:return t=_n(13,a,e,i),t.elementType=jg,t.lanes=s,t;case $g:return t=_n(19,a,e,i),t.elementType=$g,t.lanes=s,t;case MA:case t0:return t=i|32,t=_n(30,a,e,t),t.elementType=t0,t.lanes=s,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Oi:r=10;break e;case pM:r=9;break e;case rx:r=11;break e;case ox:r=14;break e;case Vs:r=16,n=null;break e}r=29,a=Error(ae(130,t===null?"null":typeof t,"")),n=null}return e=_n(r,a,e,i),e.elementType=t,e.type=n,e.lanes=s,e}function qr(t,e,a,n){return t=_n(7,t,n,e),t.lanes=a,t}function Ig(t,e,a){return t=_n(6,t,null,e),t.lanes=a,t}function QM(t){var e=_n(18,null,null,0);return e.stateNode=t,e}function Rg(t,e,a){return e=_n(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var KS=new WeakMap;function ai(t,e){if(typeof t=="object"&&t!==null){var a=KS.get(t);return a!==void 0?a:(e={value:t,source:e,stack:AS(e)},KS.set(t,e),e)}return{value:t,source:e,stack:AS(e)}}var el=[],tl=0,$d=null,gc=0,$n=[],ei=0,lr=null,Fi=1,zi="";function is(t,e){el[tl++]=gc,el[tl++]=$d,$d=t,gc=e}function jM(t,e,a){$n[ei++]=Fi,$n[ei++]=zi,$n[ei++]=lr,lr=t;var n=Fi;t=zi;var i=32-Nn(n)-1;n&=~(1<<i),a+=1;var s=32-Nn(e)+i;if(30<s){var r=i-i%5;s=(n&(1<<r)-1).toString(32),n>>=r,i-=r,Fi=1<<32-Nn(e)+i|a<<i|n,zi=s+t}else Fi=1<<s|a<<i|n,zi=t}function Lh(t){t.return!==null&&(is(t,1),jM(t,1,0))}function Sx(t){for(;t===$d;)$d=el[--tl],el[tl]=null,gc=el[--tl],el[tl]=null;for(;t===lr;)lr=$n[--ei],$n[ei]=null,zi=$n[--ei],$n[ei]=null,Fi=$n[--ei],$n[ei]=null}function $M(t,e){$n[ei++]=Fi,$n[ei++]=zi,$n[ei++]=lr,Fi=e.id,zi=e.overflow,lr=t}var Ba=null,Yt=null,ct=!1,$s=null,ni=!1,p0=Error(ae(519));function ur(t){var e=Error(ae(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw xc(ai(e,t)),p0}function JS(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[ka]=t,e[Tn]=n,a){case"dialog":gt("cancel",e),gt("close",e);break;case"iframe":case"object":case"embed":gt("load",e);break;case"video":case"audio":for(a=0;a<_c.length;a++)gt(_c[a],e);break;case"source":gt("error",e);break;case"img":case"image":case"link":gt("error",e),gt("load",e);break;case"details":gt("toggle",e);break;case"input":gt("invalid",e),wM(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":gt("invalid",e);break;case"textarea":gt("invalid",e),RM(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||NT(e.textContent,a)?(n.popover!=null&&(gt("beforetoggle",e),gt("toggle",e)),n.onScroll!=null&&gt("scroll",e),n.onScrollEnd!=null&&gt("scrollend",e),n.onClick!=null&&(e.onclick=Bi),e=!0):e=!1,e||ur(t,!0)}function eh(t){for(Ba=t.return;Ba;)switch(Ba.tag){case 5:case 31:case 13:ni=!1;return;case 27:case 3:ni=!0;return;default:Ba=Ba.return}}function Ho(t){if(t!==Ba)return!1;if(!ct)return eh(t),ct=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||j0(t.type,t.memoizedProps)),a=!a),a&&Yt&&ur(t),eh(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ae(317));Yt=X_(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ae(317));Yt=X_(t)}else e===27?(e=Yt,pr(t.type)?(t=ax,ax=null,Yt=t):Yt=e):Yt=Ba?ii(t.stateNode.nextSibling):null;return!0}function Zr(){Yt=Ba=null,ct=!1}function Dg(){var t=$s;return t!==null&&(yn===null?yn=t:yn.push.apply(yn,t),$s=null),t}function xc(t){$s===null?$s=[t]:$s.push(t)}var m0=Vi(null),ro=null,ss=null;function Zs(t,e,a){Zt(m0,e._currentValue),e._currentValue=a}function os(t){t._currentValue=m0.current,qa(m0)}function Dd(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function g0(t,e,a,n){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){var r=i.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=i;for(var l=0;l<e.length;l++)if(o.context===e[l]){s.lanes|=a,o=s.alternate,o!==null&&(o.lanes|=a),Dd(s.return,a,t),n||(r=null);break e}s=o.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(ae(341));r.lanes|=a,s=r.alternate,s!==null&&(s.lanes|=a),Dd(r,a,t),r=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=a,r=i.alternate,r!==null&&(r.lanes|=a),Dd(i.return,a,t),r=i.child,r=r!==null?r.sibling:null):r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===t){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function Kr(t,e,a,n){t=null;for(var i=e,s=!1;i!==null;){if(!s){if((i.flags&524288)!==0)s=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(ae(387));if(r=r.memoizedProps,r!==null){var o=i.type;Bn(i.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(i===Xd.current){if(r=i.alternate,r===null)throw Error(ae(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(bl):t=[bl])}i=i.return}return t!==null&&g0(e,t,a,n),e.flags|=262144,t!==null}function th(t){for(t=t.firstContext;t!==null;){if(!Bn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Jr(t){ro=t,ss=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Va(t){return eb(ro,t)}function pd(t,e){return ro===null&&Jr(t),eb(t,e)}function eb(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},ss===null){if(t===null)throw Error(ae(308));ss=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else ss=ss.next=e;return a}var OL=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},BL=Ca.unstable_scheduleCallback,FL=Ca.unstable_NormalPriority,xa={$$typeof:Oi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function _x(){return{controller:new OL,data:new Map,refCount:0}}function Uc(t){t.refCount--,t.refCount===0&&BL(FL,function(){t.controller.abort()})}function QS(t,e){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<e.length;t++){var n=e[t];a.indexOf(n)===-1&&a.push(n)}}}var Qu=null;function zL(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var ac=null,x0=0,Qr=0,rl=null;function HL(t,e){if(ac===null){var a=ac=[];x0=0,Qr=Kx(),rl={status:"pending",value:void 0,then:function(n){a.push(n)}}}return x0++,e.then(jS,jS),e}function jS(){if(--x0===0&&(Qu=null,ac!==null)){rl!==null&&(rl.status="fulfilled");var t=ac;ac=null,Qr=0,rl=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function GL(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var i=0;i<a.length;i++)(0,a[i])(e)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var $S=Ke.S;Ke.S=function(t,e){if(vT=Pn(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&HL(t,e),Qu!==null)for(var a=Sl;a!==null;)QS(a,Qu),a=a.next;if(a=t.types,a!==null){for(var n=Sl;n!==null;)QS(n,a),n=n.next;if(Qr!==0){n=Qu,n===null&&(n=Qu=[]);for(var i=0;i<a.length;i++){var s=a[i];n.indexOf(s)===-1&&n.push(s)}}}$S!==null&&$S(t,e)};var Wr=Vi(null);function Mx(){var t=Wr.current;return t!==null?t:Vt.pooledCache}function Pd(t,e){e===null?Zt(Wr,Wr.current):Zt(Wr,e.pool)}function tb(){var t=Mx();return t===null?null:{parent:xa._currentValue,pool:t}}var Ll=Error(ae(460)),bx=Error(ae(474)),wh=Error(ae(542)),ah={then:function(){}};function e_(t){return t=t.status,t==="fulfilled"||t==="rejected"}function ab(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(Bi,Bi),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,a_(t),t===void 0&&!("reason"in e)?Error(ae(600)):t;default:if(typeof e.status=="string")e.then(Bi,Bi);else{if(t=Vt,t!==null&&100<t.shellSuspendCounter)throw Error(ae(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=n}},function(n){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,a_(t),t}throw Xr=e,Ll}}function zr(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Xr=a,Ll):a}}var Xr=null;function t_(){if(Xr===null)throw Error(ae(459));var t=Xr;return Xr=null,t}function a_(t){if(t===Ll||t===wh)throw Error(ae(483))}var ol=null,vc=0;function md(t){var e=vc;return vc+=1,ol===null&&(ol=[]),ab(ol,t,e)}function Hs(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function gd(t,e){throw e.$$typeof===_A?Error(ae(525)):(t=Object.prototype.toString.call(e),Error(ae(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function nb(t){function e(d,m){if(t){var S=d.deletions;S===null?(d.deletions=[m],d.flags|=16):S.push(m)}}function a(d,m){if(!t)return null;for(;m!==null;)e(d,m),m=m.sibling;return null}function n(d){for(var m=new Map;d!==null;)d.key===null?m.set(d.index,d):m.set(d.key,d),d=d.sibling;return m}function i(d,m){return d=rs(d,m),d.index=0,d.sibling=null,d}function s(d,m,S){return d.index=S,t?(S=d.alternate,S!==null?(S=S.index,S<m?(d.flags|=2,m):S):(d.flags|=134217730,m)):(d.flags|=1048576,m)}function r(d){return t&&d.alternate===null&&(d.flags|=134217730),d}function o(d,m,S,y){return m===null||m.tag!==6?(m=Ig(S,d.mode,y),m.return=d,m):(m=i(m,S),m.return=d,m)}function l(d,m,S,y){var C=S.type;return C===Xo?(d=f(d,m,S.props.children,y,S.key),Hs(d,S),d):m!==null&&(m.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Vs&&zr(C)===m.type)?(m=i(m,S.props),Hs(m,S),m.return=d,m):(m=Rd(S.type,S.key,S.props,null,d.mode,y),Hs(m,S),m.return=d,m)}function u(d,m,S,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==S.containerInfo||m.stateNode.implementation!==S.implementation?(m=Rg(S,d.mode,y),m.return=d,m):(m=i(m,S.children||[]),m.return=d,m)}function f(d,m,S,y,C){return m===null||m.tag!==7?(m=qr(S,d.mode,y,C),m.return=d,m):(m=i(m,S),m.return=d,m)}function p(d,m,S){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Ig(""+m,d.mode,S),m.return=d,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case rd:return S=Rd(m.type,m.key,m.props,null,d.mode,S),Hs(S,m),S.return=d,S;case Zu:return m=Rg(m,d.mode,S),m.return=d,m;case Vs:return m=zr(m),p(d,m,S)}if(Ku(m)||ku(m))return m=qr(m,d.mode,S,null),m.return=d,m;if(typeof m.then=="function")return p(d,md(m),S);if(m.$$typeof===Oi)return p(d,pd(d,m),S);gd(d,m)}return null}function c(d,m,S,y){var C=m!==null?m.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return C!==null?null:o(d,m,""+S,y);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case rd:return S.key===C?l(d,m,S,y):null;case Zu:return S.key===C?u(d,m,S,y):null;case Vs:return S=zr(S),c(d,m,S,y)}if(Ku(S)||ku(S))return C!==null?null:f(d,m,S,y,null);if(typeof S.then=="function")return c(d,m,md(S),y);if(S.$$typeof===Oi)return c(d,m,pd(d,S),y);gd(d,S)}return null}function h(d,m,S,y,C){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return d=d.get(S)||null,o(m,d,""+y,C);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case rd:return d=d.get(y.key===null?S:y.key)||null,l(m,d,y,C);case Zu:return d=d.get(y.key===null?S:y.key)||null,u(m,d,y,C);case Vs:return y=zr(y),h(d,m,S,y,C)}if(Ku(y)||ku(y))return d=d.get(S)||null,f(m,d,y,C,null);if(typeof y.then=="function")return h(d,m,S,md(y),C);if(y.$$typeof===Oi)return h(d,m,S,pd(m,y),C);gd(m,y)}return null}function x(d,m,S,y){for(var C=null,E=null,v=m,M=m=0,w=null;v!==null&&M<S.length;M++){v.index>M?(w=v,v=null):w=v.sibling;var A=c(d,v,S[M],y);if(A===null){v===null&&(v=w);break}t&&v&&A.alternate===null&&e(d,v),m=s(A,m,M),E===null?C=A:E.sibling=A,E=A,v=w}if(M===S.length)return a(d,v),ct&&is(d,M),C;if(v===null){for(;M<S.length;M++)v=p(d,S[M],y),v!==null&&(m=s(v,m,M),E===null?C=v:E.sibling=v,E=v);return ct&&is(d,M),C}for(v=n(v);M<S.length;M++)w=h(v,d,M,S[M],y),w!==null&&(t&&(A=w.alternate,A!==null&&v.delete(A.key===null?M:A.key)),m=s(w,m,M),E===null?C=w:E.sibling=w,E=w);return t&&v.forEach(function(D){return e(d,D)}),ct&&is(d,M),C}function _(d,m,S,y){if(S==null)throw Error(ae(151));for(var C=null,E=null,v=m,M=m=0,w=null,A=S.next();v!==null&&!A.done;M++,A=S.next()){v.index>M?(w=v,v=null):w=v.sibling;var D=c(d,v,A.value,y);if(D===null){v===null&&(v=w);break}t&&v&&D.alternate===null&&e(d,v),m=s(D,m,M),E===null?C=D:E.sibling=D,E=D,v=w}if(A.done)return a(d,v),ct&&is(d,M),C;if(v===null){for(;!A.done;M++,A=S.next())A=p(d,A.value,y),A!==null&&(m=s(A,m,M),E===null?C=A:E.sibling=A,E=A);return ct&&is(d,M),C}for(v=n(v);!A.done;M++,A=S.next())A=h(v,d,M,A.value,y),A!==null&&(t&&(w=A.alternate,w!==null&&v.delete(w.key===null?M:w.key)),m=s(A,m,M),E===null?C=A:E.sibling=A,E=A);return t&&v.forEach(function(B){return e(d,B)}),ct&&is(d,M),C}function g(d,m,S,y){if(typeof S=="object"&&S!==null&&S.type===Xo&&S.key===null&&S.props.ref===void 0&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case rd:e:{for(var C=S.key;m!==null;){if(m.key===C){if(C=S.type,C===Xo){if(m.tag===7){a(d,m.sibling),y=i(m,S.props.children),Hs(y,S),y.return=d,d=y;break e}}else if(m.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Vs&&zr(C)===m.type){a(d,m.sibling),y=i(m,S.props),Hs(y,S),y.return=d,d=y;break e}a(d,m);break}else e(d,m);m=m.sibling}S.type===Xo?(y=qr(S.props.children,d.mode,y,S.key),Hs(y,S),y.return=d,d=y):(y=Rd(S.type,S.key,S.props,null,d.mode,y),Hs(y,S),y.return=d,d=y)}return r(d);case Zu:e:{for(C=S.key;m!==null;){if(m.key===C)if(m.tag===4&&m.stateNode.containerInfo===S.containerInfo&&m.stateNode.implementation===S.implementation){a(d,m.sibling),y=i(m,S.children||[]),y.return=d,d=y;break e}else{a(d,m);break}else e(d,m);m=m.sibling}y=Rg(S,d.mode,y),y.return=d,d=y}return r(d);case Vs:return S=zr(S),g(d,m,S,y)}if(Ku(S))return x(d,m,S,y);if(ku(S)){if(C=ku(S),typeof C!="function")throw Error(ae(150));return S=C.call(S),_(d,m,S,y)}if(typeof S.then=="function")return g(d,m,md(S),y);if(S.$$typeof===Oi)return g(d,m,pd(d,S),y);gd(d,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,m!==null&&m.tag===6?(a(d,m.sibling),y=i(m,S),y.return=d,d=y):(a(d,m),y=Ig(S,d.mode,y),y.return=d,d=y),r(d)):a(d,m)}return function(d,m,S,y){try{vc=0;var C=g(d,m,S,y);return ol=null,C}catch(v){if(v===Ll||v===wh)throw v;var E=_n(29,v,null,d.mode);return E.lanes=y,E.return=d,E}finally{}}}var jr=nb(!0),ib=nb(!1),qs=!1;function Tx(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function v0(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function er(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function tr(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(wt&2)!==0){var i=n.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),n.pending=e,e=jd(t),KM(t,null,a),e}return Ah(t,n,e,a),jd(t)}function nc(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,_M(t,a)}}function Pg(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,s=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};s===null?i=s=r:s=s.next=r,a=a.next}while(a!==null);s===null?i=s=e:s=s.next=e}else i=s=e;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var y0=!1;function ic(){if(y0){var t=rl;if(t!==null)throw t}}function sc(t,e,a,n){y0=!1;var i=t.updateQueue;qs=!1;var s=i.firstBaseUpdate,r=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var l=o,u=l.next;l.next=null,r===null?s=u:r.next=u,r=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=u:o.next=u,f.lastBaseUpdate=l))}if(s!==null){var p=i.baseState;r=0,f=u=l=null,o=s;do{var c=o.lane&-536870913,h=c!==o.lane;if(h?(vt&c)===c:(n&c)===c){c!==0&&c===Qr&&(y0=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var x=t,_=o;c=e;var g=a;switch(_.tag){case 1:if(x=_.payload,typeof x=="function"){p=x.call(g,p,c);break e}p=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=_.payload,c=typeof x=="function"?x.call(g,p,c):x,c==null)break e;p=qt({},p,c);break e;case 2:qs=!0}}c=o.callback,c!==null&&(t.flags|=64,h&&(t.flags|=8192),h=i.callbacks,h===null?i.callbacks=[c]:h.push(c))}else h={lane:c,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(u=f=h,l=p):f=f.next=h,r|=c;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;h=o,o=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);f===null&&(l=p),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=f,s===null&&(i.shared.lanes=0),dr|=r,t.lanes=r,t.memoizedState=p}}function sb(t,e){if(typeof t!="function")throw Error(ae(191,t));t.call(e)}function rb(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)sb(a[t],e)}var cr=Vi(null),nh=Vi(0);function n_(t,e){t=hs,Zt(nh,t),Zt(cr,e),hs=t|e.baseLanes}function S0(){Zt(nh,hs),Zt(cr,cr.current)}function Cx(){hs=nh.current,qa(cr),qa(nh)}var Ya=Vi(null),ja=null;function ar(t){var e=t.alternate;Zt(Wa,Wa.current&1),Zt(Ya,t),ja===null&&(e===null||cr.current!==null||e.memoizedState!==null)&&(ja=t)}function _0(t){Zt(Wa,Wa.current),Zt(Ya,t),ja===null&&(ja=t)}function ob(t){t.tag===22?(Zt(Wa,Wa.current),Zt(Ya,t),ja===null&&(ja=t)):nr()}function nr(){Zt(Wa,Wa.current),Zt(Ya,Ya.current)}function In(t){qa(Ya),ja===t&&(ja=null),qa(Wa)}var Wa=Vi(0);function yc(t,e){Zt(Ya,Ya.current),Zt(Wa,e)}function Ex(t){qa(Wa),qa(Ya),ja===t&&(ja=null)}function ih(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||tx(a)||$x(a)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var cs=0,rt=null,Gt=null,ga=null,sh=!1,ll=!1,$r=!1,rh=0,Sc=0,ul=null,kL=0;function ua(){throw Error(ae(321))}function Ax(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Bn(t[a],e[a]))return!1;return!0}function Lx(t,e,a,n,i,s){return cs=s,rt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ke.H=t===null||t.memoizedState===null?Fb:zb,$r=!1,s=a(n,i),$r=!1,ll&&(s=ub(e,a,n,i)),lb(t),s}function lb(t){Ke.H=oh;var e=Gt!==null&&Gt.next!==null;if(cs=0,ga=Gt=rt=null,sh=!1,Sc=0,ul=null,e)throw Error(ae(300));t===null||va||(t=t.dependencies,t!==null&&th(t)&&(va=!0))}function ub(t,e,a,n){rt=t;var i=0;do{if(ll&&(ul=null),Sc=0,ll=!1,25<=i)throw Error(ae(301));if(i+=1,ga=Gt=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Ke.H=JL,s=e(a,n)}while(ll);return s}function VL(){var t=Ke.H,e=t.useState()[0];return e=typeof e.then=="function"?Nc(e):e,t=t.useState()[0],(Gt!==null?Gt.memoizedState:null)!==t&&(rt.flags|=1024),e}function wx(){var t=rh!==0;return rh=0,t}function Ix(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function Rx(t){if(sh){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}sh=!1}cs=0,ga=Gt=rt=null,ll=!1,Sc=rh=0,ul=null}function dn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ga===null?rt.memoizedState=ga=t:ga=ga.next=t,ga}function pa(){if(Gt===null){var t=rt.alternate;t=t!==null?t.memoizedState:null}else t=Gt.next;var e=ga===null?rt.memoizedState:ga.next;if(e!==null)ga=e,Gt=t;else{if(t===null)throw rt.alternate===null?Error(ae(467)):Error(ae(310));Gt=t,t={memoizedState:Gt.memoizedState,baseState:Gt.baseState,baseQueue:Gt.baseQueue,queue:Gt.queue,next:null},ga===null?rt.memoizedState=ga=t:ga=ga.next=t}return ga}function Ih(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Nc(t){var e=Sc;return Sc+=1,ul===null&&(ul=[]),t=ab(ul,t,e),e=rt,(ga===null?e.memoizedState:ga.next)===null&&(e=e.alternate,Ke.H=e===null||e.memoizedState===null?Fb:zb),t}function Rh(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Nc(t);if(t.$$typeof===TA)return;if(t.$$typeof===Oi)return Va(t)}throw Error(ae(438,String(t)))}function Dx(t){var e=null,a=rt.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=rt.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=Ih(),rt.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=bA;return e.index++,a}function fs(t,e){return typeof e=="function"?e(t):e}function Ud(t){var e=pa();return Px(e,Gt,t)}function Px(t,e,a){var n=t.queue;if(n===null)throw Error(ae(311));n.lastRenderedReducer=a;var i=t.baseQueue,s=n.pending;if(s!==null){if(i!==null){var r=i.next;i.next=s.next,s.next=r}e.baseQueue=i=s,n.pending=null}if(s=t.baseState,i===null)t.memoizedState=s;else{e=i.next;var o=r=null,l=null,u=e,f=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(vt&p)===p:(cs&p)===p){var c=u.revertLane;if(c===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===Qr&&(f=!0);else if((cs&c)===c){u=u.next,c===Qr&&(f=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=p,r=s):l=l.next=p,rt.lanes|=c,dr|=c;p=u.action,$r&&a(s,p),s=u.hasEagerState?u.eagerState:a(s,p)}else c={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=c,r=s):l=l.next=c,rt.lanes|=p,dr|=p;u=u.next}while(u!==null&&u!==e);if(l===null?r=s:l.next=o,!Bn(s,t.memoizedState)&&(va=!0,f&&(a=rl,a!==null)))throw a;t.memoizedState=s,t.baseState=r,t.baseQueue=l,n.lastRenderedState=s}return i===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function Ug(t){var e=pa(),a=e.queue;if(a===null)throw Error(ae(311));a.lastRenderedReducer=t;var n=a.dispatch,i=a.pending,s=e.memoizedState;if(i!==null){a.pending=null;var r=i=i.next;do s=t(s,r.action),r=r.next;while(r!==i);Bn(s,e.memoizedState)||(va=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),a.lastRenderedState=s}return[s,n]}function cb(t,e,a){var n=rt,i=pa(),s=ct;if(s){if(a===void 0)throw Error(ae(407));a=a()}else a=e();var r=!Bn((Gt||i).memoizedState,a);if(r&&(i.memoizedState=a,va=!0),i=i.queue,Ux(hb.bind(null,n,i,t),[t]),t=i.getSnapshot!==e||r||ga!==null&&(ga.memoizedState.tag&1)!==0,gl(t?9:8,{destroy:void 0},db.bind(null,n,i,a,e),null),t){if(n.flags|=2048,Vt===null)throw Error(ae(349));s||(cs&127)!==0||fb(n,e,a)}return a}function fb(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=rt.updateQueue,e===null?(e=Ih(),rt.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function db(t,e,a,n){e.value=a,e.getSnapshot=n,pb(e)&&mb(t)}function hb(t,e,a){return a(function(){pb(e)&&mb(t)})}function pb(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Bn(t,a)}catch{return!0}}function mb(t){var e=so(t,2);e!==null&&Mn(e,t,2)}function M0(t){var e=dn();if(typeof t=="function"){var a=t;if(t=a(),$r){Xs(!0);try{a()}finally{Xs(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fs,lastRenderedState:t},e}function gb(t,e,a,n){return t.baseState=a,Px(t,Gt,typeof n=="function"?n:fs)}function qL(t,e,a,n,i){if(Ph(t))throw Error(ae(485));if(t=e.action,t!==null){var s={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Ke.T!==null?a(!0):s.isTransition=!1,n(s),a=e.pending,a===null?(s.next=e.pending=s,xb(e,s)):(s.next=a.next,e.pending=a.next=s)}}function xb(t,e){var a=e.action,n=e.payload,i=t.state;if(e.isTransition){var s=Ke.T,r={};r.types=s!==null?s.types:null,Ke.T=r;try{var o=a(i,n),l=Ke.S;l!==null&&l(r,o),i_(t,e,o)}catch(u){b0(t,e,u)}finally{s!==null&&r.types!==null&&(s.types=r.types),Ke.T=s}}else try{s=a(i,n),i_(t,e,s)}catch(u){b0(t,e,u)}}function i_(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){s_(t,e,n)},function(n){return b0(t,e,n)}):s_(t,e,a)}function s_(t,e,a){e.status="fulfilled",e.value=a,vb(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,xb(t,a)))}function b0(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,vb(e),e=e.next;while(e!==n)}t.action=null}function vb(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function yb(t,e){return e}function r_(t,e){if(ct){var a=Vt.formState;if(a!==null){e:{var n=rt;if(ct){if(Yt){t:{for(var i=Yt,s=ni;i.nodeType!==8;){if(!s){i=null;break t}if(i=ii(i.nextSibling),i===null){i=null;break t}}s=i.data,i=s==="F!"||s==="F"?i:null}if(i){Yt=ii(i.nextSibling),n=i.data==="F!";break e}}ur(n)}n=!1}n&&(e=a[0])}}return a=dn(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:yb,lastRenderedState:e},a.queue=n,a=Nb.bind(null,rt,n),n.dispatch=a,n=M0(!1),s=Fx.bind(null,rt,!1,n.queue),n=dn(),i={state:e,dispatch:null,action:t,pending:null},n.queue=i,a=qL.bind(null,rt,i,s,a),i.dispatch=a,n.memoizedState=t,[e,a,!1]}function o_(t){var e=pa();return Sb(e,Gt,t)}function Sb(t,e,a){if(e=Px(t,e,yb)[0],t=Ud(fs)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=Nc(e)}catch(r){throw r===Ll?wh:r}else n=e;e=pa();var i=e.queue,s=i.dispatch;return a!==e.memoizedState&&(rt.flags|=2048,gl(9,{destroy:void 0},WL.bind(null,i,a),null)),[n,s,t]}function WL(t,e){t.action=e}function l_(t){var e=pa(),a=Gt;if(a!==null)return Sb(e,a,t);pa(),e=e.memoizedState,a=pa();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function gl(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=rt.updateQueue,e===null&&(e=Ih(),rt.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function _b(){return pa().memoizedState}function Nd(t,e,a,n){var i=dn();rt.flags|=t,i.memoizedState=gl(1|e,{destroy:void 0},a,n===void 0?null:n)}function Dh(t,e,a,n){var i=pa();n=n===void 0?null:n;var s=i.memoizedState.inst;Gt!==null&&n!==null&&Ax(n,Gt.memoizedState.deps)?i.memoizedState=gl(e,s,a,n):(rt.flags|=t,i.memoizedState=gl(1|e,s,a,n))}function u_(t,e){Nd(8390656,8,t,e)}function Ux(t,e){Dh(2048,8,t,e)}function XL(t){rt.flags|=4;var e=rt.updateQueue;if(e===null)e=Ih(),rt.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function Mb(t){var e=pa().memoizedState;return XL({ref:e,nextImpl:t}),function(){if((wt&2)!==0)throw Error(ae(440));return e.impl.apply(void 0,arguments)}}function bb(t,e){return Dh(4,2,t,e)}function Tb(t,e){return Dh(4,4,t,e)}function Cb(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Eb(t,e,a){a=a!=null?a.concat([t]):null,Dh(4,4,Cb.bind(null,e,t),a)}function Nx(){}function Ab(t,e){var a=pa();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&Ax(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function Lb(t,e){var a=pa();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&Ax(e,n[1]))return n[0];if(n=t(),$r){Xs(!0);try{t()}finally{Xs(!1)}}return a.memoizedState=[n,e],n}function Ox(t,e,a){return a===void 0||(cs&1073741824)!==0&&(vt&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=ST(),rt.lanes|=t,dr|=t,a)}function wb(t,e,a,n){return Bn(a,e)?a:cr.current!==null?(t=Ox(t,a,n),Bn(t,e)||(va=!0),t):(cs&106)===0||(cs&1073741824)!==0&&(vt&261930)===0?(va=!0,t.memoizedState=a):(t=ST(),rt.lanes|=t,dr|=t,e)}function Ib(t,e,a,n,i){var s=It.p;It.p=s!==0&&8>s?s:8;var r=Ke.T,o={};o.types=r!==null?r.types:null,Ke.T=o,Fx(t,!1,e,a);try{var l=i(),u=Ke.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=GL(l,n);rc(t,e,f,On(t))}else rc(t,e,n,On(t))}catch(p){rc(t,e,{then:function(){},status:"rejected",reason:p},On())}finally{It.p=s,r!==null&&o.types!==null&&(r.types=o.types),Ke.T=r}}function YL(){}function T0(t,e,a,n){if(t.tag!==5)throw Error(ae(476));var i=Rb(t).queue;Ib(t,i,e,Vr,a===null?YL:function(){return Db(t),a(n)})}function Rb(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Vr,baseState:Vr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fs,lastRenderedState:Vr},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fs,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Db(t){var e=Rb(t);e.next===null&&(e=t.alternate.memoizedState),rc(t,e.next.queue,{},On())}function Bx(){return Va(bl)}function Pb(){return pa().memoizedState}function Ub(){return pa().memoizedState}function ZL(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=On();t=er(a);var n=tr(e,t,a);n!==null&&(Mn(n,e,a),nc(n,e,a)),e={cache:_x()},t.payload=e;return}e=e.return}}function KL(t,e,a){var n=On();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ph(t)?Ob(e,a):(a=vx(t,e,a,n),a!==null&&(Mn(a,t,n),Bb(a,e,n)))}function Nb(t,e,a){var n=On();rc(t,e,a,n)}function rc(t,e,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ph(t))Ob(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,o=s(r,a);if(i.hasEagerState=!0,i.eagerState=o,Bn(o,r))return Ah(t,e,i,0),Vt===null&&Eh(),!1}catch{}finally{}if(a=vx(t,e,i,n),a!==null)return Mn(a,t,n),Bb(a,e,n),!0}return!1}function Fx(t,e,a,n){if(n={lane:2,revertLane:Kx(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ph(t)){if(e)throw Error(ae(479))}else e=vx(t,a,n,2),e!==null&&Mn(e,t,2)}function Ph(t){var e=t.alternate;return t===rt||e!==null&&e===rt}function Ob(t,e){ll=sh=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function Bb(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,_M(t,a)}}var oh={readContext:Va,use:Rh,useCallback:ua,useContext:ua,useEffect:ua,useImperativeHandle:ua,useLayoutEffect:ua,useInsertionEffect:ua,useMemo:ua,useReducer:ua,useRef:ua,useState:ua,useDebugValue:ua,useDeferredValue:ua,useTransition:ua,useSyncExternalStore:ua,useId:ua,useHostTransitionStatus:ua,useFormState:ua,useActionState:ua,useOptimistic:ua,useMemoCache:ua,useCacheRefresh:ua,useEffectEvent:ua},Fb={readContext:Va,use:Rh,useCallback:function(t,e){return dn().memoizedState=[t,e===void 0?null:e],t},useContext:Va,useEffect:u_,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,Nd(4194308,4,Cb.bind(null,e,t),a)},useLayoutEffect:function(t,e){return Nd(4194308,4,t,e)},useInsertionEffect:function(t,e){Nd(4,2,t,e)},useMemo:function(t,e){var a=dn();e=e===void 0?null:e;var n=t();if($r){Xs(!0);try{t()}finally{Xs(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=dn();if(a!==void 0){var i=a(e);if($r){Xs(!0);try{a(e)}finally{Xs(!1)}}}else i=e;return n.memoizedState=n.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},n.queue=t,t=t.dispatch=KL.bind(null,rt,t),[n.memoizedState,t]},useRef:function(t){var e=dn();return t={current:t},e.memoizedState=t},useState:function(t){t=M0(t);var e=t.queue,a=Nb.bind(null,rt,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:Nx,useDeferredValue:function(t,e){var a=dn();return Ox(a,t,e)},useTransition:function(){var t=M0(!1);return t=Ib.bind(null,rt,t.queue,!0,!1),dn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=rt,i=dn();if(ct){if(a===void 0)throw Error(ae(407));a=a()}else{if(a=e(),Vt===null)throw Error(ae(349));(vt&127)!==0||fb(n,e,a)}i.memoizedState=a;var s={value:a,getSnapshot:e};return i.queue=s,u_(hb.bind(null,n,s,t),[t]),n.flags|=2048,gl(9,{destroy:void 0},db.bind(null,n,s,a,e),null),a},useId:function(){var t=dn(),e=Vt.identifierPrefix;if(ct){var a=zi,n=Fi;a=(n&~(1<<32-Nn(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=rh++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=kL++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Bx,useFormState:r_,useActionState:r_,useOptimistic:function(t){var e=dn();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=Fx.bind(null,rt,!0,a),a.dispatch=e,[t,e]},useMemoCache:Dx,useCacheRefresh:function(){return dn().memoizedState=ZL.bind(null,rt)},useEffectEvent:function(t){var e=dn(),a={impl:t};return e.memoizedState=a,function(){if((wt&2)!==0)throw Error(ae(440));return a.impl.apply(void 0,arguments)}}},zb={readContext:Va,use:Rh,useCallback:Ab,useContext:Va,useEffect:Ux,useImperativeHandle:Eb,useInsertionEffect:bb,useLayoutEffect:Tb,useMemo:Lb,useReducer:Ud,useRef:_b,useState:function(){return Ud(fs)},useDebugValue:Nx,useDeferredValue:function(t,e){var a=pa();return wb(a,Gt.memoizedState,t,e)},useTransition:function(){var t=Ud(fs)[0],e=pa().memoizedState;return[typeof t=="boolean"?t:Nc(t),e]},useSyncExternalStore:cb,useId:Pb,useHostTransitionStatus:Bx,useFormState:o_,useActionState:o_,useOptimistic:function(t,e){var a=pa();return gb(a,Gt,t,e)},useMemoCache:Dx,useCacheRefresh:Ub,useEffectEvent:Mb},JL={readContext:Va,use:Rh,useCallback:Ab,useContext:Va,useEffect:Ux,useImperativeHandle:Eb,useInsertionEffect:bb,useLayoutEffect:Tb,useMemo:Lb,useReducer:Ug,useRef:_b,useState:function(){return Ug(fs)},useDebugValue:Nx,useDeferredValue:function(t,e){var a=pa();return Gt===null?Ox(a,t,e):wb(a,Gt.memoizedState,t,e)},useTransition:function(){var t=Ug(fs)[0],e=pa().memoizedState;return[typeof t=="boolean"?t:Nc(t),e]},useSyncExternalStore:cb,useId:Pb,useHostTransitionStatus:Bx,useFormState:l_,useActionState:l_,useOptimistic:function(t,e){var a=pa();return Gt!==null?gb(a,Gt,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Dx,useCacheRefresh:Ub,useEffectEvent:Mb};function Ng(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:qt({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var C0={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=On(),i=er(n);i.payload=e,a!=null&&(i.callback=a),e=tr(t,i,n),e!==null&&(Mn(e,t,n),nc(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=On(),i=er(n);i.tag=1,i.payload=e,a!=null&&(i.callback=a),e=tr(t,i,n),e!==null&&(Mn(e,t,n),nc(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=On(),n=er(a);n.tag=2,e!=null&&(n.callback=e),e=tr(t,n,a),e!==null&&(Mn(e,t,a),nc(e,t,a))}};function c_(t,e,a,n,i,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,s,r):e.prototype&&e.prototype.isPureReactComponent?!mc(a,n)||!mc(i,s):!0}function f_(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&C0.enqueueReplaceState(e,e.state,null)}function eo(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=qt({},a));for(var i in t)a[i]===void 0&&(a[i]=t[i])}return a}function Hb(t){Qd(t)}function Gb(t){console.error(t)}function kb(t){Qd(t)}function lh(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function d_(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function E0(t,e,a){return a=er(a),a.tag=3,a.payload={element:null},a.callback=function(){lh(t,e)},a}function Vb(t){return t=er(t),t.tag=3,t}function qb(t,e,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var s=n.value;t.payload=function(){return i(s)},t.callback=function(){d_(e,a,n)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){d_(e,a,n),typeof i!="function"&&(ir===null?ir=new Set([this]):ir.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function QL(t,e,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&Kr(e,a,i,!0),a=Ya.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ja===null?gh():a.alternate===null&&ca===0&&(ca=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===ah?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),kg(t,n,i)),!1;case 22:return a.flags|=65536,n===ah?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),kg(t,n,i)),!1}throw Error(ae(435,a.tag))}return kg(t,n,i),gh(),!1}if(ct)return e=Ya.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,n!==p0&&(t=Error(ae(422),{cause:n}),xc(ai(t,a)))):(n!==p0&&(e=Error(ae(423),{cause:n}),xc(ai(e,a))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,n=ai(n,a),i=E0(t.stateNode,n,i),Pg(t,i),ca!==4&&(ca=2)),!1;var s=Error(ae(520),{cause:n});if(s=ai(s,a),cc===null?cc=[s]:cc.push(s),ca!==4&&(ca=2),e===null)return!0;n=ai(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=i&-i,a.lanes|=t,t=E0(a.stateNode,n,t),Pg(a,t),!1;case 1:if(e=a.type,s=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(ir===null||!ir.has(s))))return a.flags|=65536,i&=-i,a.lanes|=i,i=Vb(i),qb(i,t,a,n),Pg(a,i),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var zx=Error(ae(461)),va=!1;function ba(t,e,a,n){e.child=t===null?ib(e,null,a,n):jr(e,t.child,a,n)}function h_(t,e,a,n,i){a=a.render;var s=e.ref;if("ref"in n){var r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}else r=n;return Jr(e),n=Lx(t,e,a,r,s,i),o=wx(),t!==null&&!va?(Ix(t,e,i),ds(t,e,i)):(ct&&o&&Lh(e),e.flags|=1,ba(t,e,n,i),e.child)}function p_(t,e,a,n,i){if(t===null){var s=a.type;return typeof s=="function"&&!yx(s)&&s.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=s,Wb(t,e,s,n,i)):(t=Rd(a.type,null,n,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!Gx(t,i)){var r=s.memoizedProps;if(a=a.compare,a=a!==null?a:mc,a(r,n)&&t.ref===e.ref)return ds(t,e,i)}return e.flags|=1,t=rs(s,n),t.ref=e.ref,t.return=e,e.child=t}function Wb(t,e,a,n,i){if(t!==null){var s=t.memoizedProps;if(mc(s,n)&&t.ref===e.ref)if(va=!1,e.pendingProps=n=s,Gx(t,i))(t.flags&131072)!==0&&(va=!0);else return e.lanes=t.lanes,ds(t,e,i)}return A0(t,e,a,n,i)}function Xb(t,e,a,n){var i=n.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(s=s!==null?s.baseLanes|a:a,t!==null){for(n=e.child=t.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~s}else n=0,e.child=null;return m_(t,e,s,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Pd(e,s!==null?s.cachePool:null),s!==null?n_(e,s):S0(),ob(e);else return n=e.lanes=536870912,m_(t,e,s!==null?s.baseLanes|a:a,a,n)}else s!==null?(Pd(e,s.cachePool),n_(e,s),nr(),e.memoizedState=null):(t!==null&&Pd(e,null),S0(),nr());return ba(t,e,i,a),e.child}function oc(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function m_(t,e,a,n,i){var s=Mx();return s=s===null?null:{parent:xa._currentValue,pool:s},e.memoizedState={baseLanes:a,cachePool:s},t!==null&&Pd(e,null),S0(),ob(e),t!==null&&Kr(t,e,n,!0),e.childLanes=i,null}function Od(t,e){return e=Uh({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function g_(t,e,a){return jr(e,t.child,null,a),t=Od(e,e.pendingProps),t.flags|=2,In(e),e.memoizedState=null,t}function jL(t,e,a){var n=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(ct){if(n.mode==="hidden")return t=Od(e,n),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},oc(null,t);if(_0(e),(t=Yt)?(t=XT(t,ni),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:lr!==null?{id:Fi,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},a=QM(t),a.return=e,e.child=a,Ba=e,Yt=null)):t=null,t===null)throw ur(e);return e.lanes=536870912,null}return Od(e,n)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if(_0(e),i)if(e.flags&256)e.flags&=-257,e=g_(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(ae(558));else if(va||Kr(t,e,a,!1),i=(a&t.childLanes)!==0,va||i){if(cr.current===null){if(n=Vt,n!==null&&(r=MM(n,a),r!==0&&r!==s.retryLane))throw s.retryLane=r,so(t,r),Mn(n,t,r),zx;gh()}e=g_(t,e,a)}else t=s.treeContext,Yt=ii(r.nextSibling),Ba=e,ct=!0,$s=null,ni=!1,t!==null&&$M(e,t),e=Od(e,n),e.flags|=134221824;return e}return t=rs(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function ko(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(ae(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function A0(t,e,a,n,i){return Jr(e),a=Lx(t,e,a,n,void 0,i),n=wx(),t!==null&&!va?(Ix(t,e,i),ds(t,e,i)):(ct&&n&&Lh(e),e.flags|=1,ba(t,e,a,i),e.child)}function x_(t,e,a,n,i,s){return Jr(e),e.updateQueue=null,a=ub(e,n,a,i),lb(t),n=wx(),t!==null&&!va?(Ix(t,e,s),ds(t,e,s)):(ct&&n&&Lh(e),e.flags|=1,ba(t,e,a,s),e.child)}function v_(t,e,a,n,i){if(Jr(e),e.stateNode===null){var s=$o,r=a.contextType;typeof r=="object"&&r!==null&&(s=Va(r)),s=new a(n,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=C0,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=n,s.state=e.memoizedState,s.refs={},Tx(e),r=a.contextType,s.context=typeof r=="object"&&r!==null?Va(r):$o,s.state=e.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(Ng(e,a,r,n),s.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&C0.enqueueReplaceState(s,s.state,null),sc(e,n,s,i),ic(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){s=e.stateNode;var o=e.memoizedProps,l=eo(a,o);s.props=l;var u=s.context,f=a.contextType;r=$o,typeof f=="object"&&f!==null&&(r=Va(f));var p=a.getDerivedStateFromProps;f=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,f||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||u!==r)&&f_(e,s,n,r),qs=!1;var c=e.memoizedState;s.state=c,sc(e,n,s,i),ic(),u=e.memoizedState,o||c!==u||qs?(typeof p=="function"&&(Ng(e,a,p,n),u=e.memoizedState),(l=qs||c_(e,a,l,n,c,u,r))?(f||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=u),s.props=n,s.state=u,s.context=r,n=l):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{s=e.stateNode,v0(t,e),r=e.memoizedProps,f=eo(a,r),s.props=f,p=e.pendingProps,c=s.context,u=a.contextType,l=$o,typeof u=="object"&&u!==null&&(l=Va(u)),o=a.getDerivedStateFromProps,(u=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==p||c!==l)&&f_(e,s,n,l),qs=!1,c=e.memoizedState,s.state=c,sc(e,n,s,i),ic();var h=e.memoizedState;r!==p||c!==h||qs||t!==null&&t.dependencies!==null&&th(t.dependencies)?(typeof o=="function"&&(Ng(e,a,o,n),h=e.memoizedState),(f=qs||c_(e,a,f,n,c,h,l)||t!==null&&t.dependencies!==null&&th(t.dependencies))?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,h,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,h,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&c===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&c===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=h),s.props=n,s.state=h,s.context=l,n=f):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&c===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&c===t.memoizedState||(e.flags|=1024),n=!1)}return s=n,ko(t,e),n=(e.flags&128)!==0,s||n?(s=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&n?(e.child=jr(e,t.child,null,i),e.child=jr(e,null,a,i)):ba(t,e,a,i),e.memoizedState=s.state,t=e.child):t=ds(t,e,i),t}function y_(t,e,a,n){return Zr(),e.flags|=256,ba(t,e,a,n),e.child}var L0={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function w0(t){return{baseLanes:t,cachePool:tb()}}function I0(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=Dn),t}function Yb(t,e,a){var n=e.pendingProps,i=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(Wa.current&2)!==0),r&&(i=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(ct){if(i?ar(e):nr(),(t=Yt)?(t=XT(t,ni),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:lr!==null?{id:Fi,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},a=QM(t),a.return=e,e.child=a,Ba=e,Yt=null)):t=null,t===null)throw ur(e);return $x(t)?e.lanes=32:e.lanes=536870912,null}return s=n.children,n=n.fallback,i?(nr(),i=e.mode,s=Uh({mode:"hidden",children:s},i),n=qr(n,i,a,null),s.return=e,n.return=e,s.sibling=n,e.child=s,n=e.child,n.memoizedState=w0(a),n.childLanes=I0(t,r,a),e.memoizedState=L0,oc(null,n)):(ar(e),Hx(e,s))}var o=t.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return $L(t,e,s,r,n,l,o,a)}return i?(nr(),i=n.fallback,s=e.mode,o=t.child,l=o.sibling,n=rs(o,{mode:"hidden",children:n.children}),n.subtreeFlags=o.subtreeFlags&1206910976,l!==null?i=rs(l,i):(i=qr(i,s,a,null),i.flags|=2),i.return=e,n.return=e,n.sibling=i,e.child=n,oc(null,n),n=e.child,i=t.child.memoizedState,i===null?i=w0(a):(s=i.cachePool,s!==null?(o=xa._currentValue,s=s.parent!==o?{parent:o,pool:o}:s):s=tb(),i={baseLanes:i.baseLanes|a,cachePool:s}),n.memoizedState=i,n.childLanes=I0(t,r,a),e.memoizedState=L0,oc(t.child,n)):(ar(e),a=t.child,t=a.sibling,a=rs(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=a,e.memoizedState=null,a)}function Hx(t,e){return e=Uh({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Uh(t,e){return t=_n(22,t,null,e),t.lanes=0,t}function xd(t,e,a){return jr(e,t.child,null,a),t=Hx(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function $L(t,e,a,n,i,s,r,o){if(a)return e.flags&256?(ar(e),e.flags&=-257,xd(t,e,o)):e.memoizedState!==null?(nr(),e.child=t.child,e.flags|=128,null):(nr(),s=i.fallback,r=e.mode,i=Uh({mode:"visible",children:i.children},r),s=qr(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,jr(e,t.child,null,o),i=e.child,i.memoizedState=w0(o),i.childLanes=I0(t,n,o),e.memoizedState=L0,oc(null,i));if(ar(e),$x(s)){if(n=s.nextSibling&&s.nextSibling.dataset,n)var l=n.dgst;return n=l,n!==""&&(i=Error(ae(419)),i.stack="",i.digest=n,xc({value:i,source:null,stack:null})),xd(t,e,o)}if(va||Kr(t,e,o,!1),n=(o&t.childLanes)!==0,va||n){if(cr.current!==null)return xd(t,e,o);if(n=Vt,n!==null&&(i=MM(n,o),i!==0&&i!==r.retryLane))throw r.retryLane=i,so(t,i),Mn(n,t,i),zx;return tx(s)||gh(),xd(t,e,o)}return tx(s)?(e.flags|=192,e.child=t.child,null):(t=r.treeContext,Yt=ii(s.nextSibling),Ba=e,ct=!0,$s=null,ni=!1,t!==null&&$M(e,t),e=Hx(e,i.children),e.flags|=134221824,e)}function S_(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),Dd(t.return,e,a)}function __(t){for(var e=null;t!==null;){var a=t.alternate;a!==null&&ih(a)===null&&(e=t),t=t.sibling}return e}function vd(t,e,a,n,i,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=i,r.treeForkCount=s)}function Og(t){var e=t.child;for(t.child=null;e!==null;){var a=e.sibling;e.sibling=t.child,t.child=e,e=a}}function R0(t,e,a){var n=e.pendingProps,i=n.revealOrder,s=n.tail;n=n.children;var r=Wa.current;if(e.flags&128)return yc(e,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,yc(e,r),i==="backwards"&&t!==null?(Og(t),ba(t,e,n,a),Og(t)):ba(t,e,n,a),n=ct?gc:0,!o&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&S_(t,a,e);else if(t.tag===19)S_(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"backwards":a=__(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null,Og(e)),vd(e,!0,i,null,s,n);break;case"unstable_legacy-backwards":for(a=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&ih(t)===null){e.child=i;break}t=i.sibling,i.sibling=a,a=i,i=t}vd(e,!0,a,null,s,n);break;case"together":vd(e,!1,null,null,void 0,n);break;case"independent":e.memoizedState=null;break;default:a=__(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null),vd(e,!1,i,a,s,n)}return e.child}function M_(t,e,a){var n=e.pendingProps;return Zs(e,e.type,n.value),ba(t,e,n.children,a),e.child}function ds(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),dr|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(Kr(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(ae(153));if(e.child!==null){for(t=e.child,a=rs(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=rs(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function Gx(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&th(t)))}function ew(t,e,a){switch(e.tag){case 3:Yd(e,e.stateNode.containerInfo),Zs(e,xa,t.memoizedState.cache),Zr();break;case 27:case 5:i0(e);break;case 4:Yd(e,e.stateNode.containerInfo);break;case 10:Zs(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,_0(e),null;break;case 13:var n=e.memoizedState;if(n!==null){if(n.dehydrated!==null)return ar(e),e.flags|=128,null;n=Kr(t,e,a,!1);var i=e.child.childLanes;return n||(a&i)!==0?Yb(t,e,a):(ar(e),t=ds(t,e,a),t!==null?t.sibling:null)}ar(e);break;case 19:if(e.flags&128)return R0(t,e,a);if(i=(t.flags&128)!==0,n=(a&e.childLanes)!==0,n||(Kr(t,e,a,!1),n=(a&e.childLanes)!==0),i){if(n)return R0(t,e,a);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),yc(e,Wa.current),n)break;return null;case 22:return e.lanes=0,Xb(t,e,a,e.pendingProps);case 24:Zs(e,xa,t.memoizedState.cache)}return ds(t,e,a)}function Zb(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)va=!0;else{if(!Gx(t,a)&&(e.flags&128)===0)return va=!1,ew(t,e,a);va=(t.flags&131072)!==0}else va=!1,ct&&(e.flags&1048576)!==0&&jM(e,gc,e.index);switch(e.lanes=0,e.tag){case 16:e:{var n=e.pendingProps;if(t=zr(e.elementType),e.type=t,typeof t=="function")yx(t)?(n=eo(t,n),e.tag=1,e=v_(null,e,t,n,a)):(e.tag=0,e=A0(null,e,t,n,a));else{if(t!=null){var i=t.$$typeof;if(i===rx){e.tag=11,e=h_(null,e,t,n,a);break e}else if(i===ox){e.tag=14,e=p_(null,e,t,n,a);break e}else if(i===Oi){e.tag=10,e.type=t,e=M_(null,e,a);break e}}throw e=a0(t)||t,Error(ae(306,e,""))}}return e;case 0:return A0(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,i=eo(n,e.pendingProps),v_(t,e,n,i,a);case 3:e:{if(Yd(e,e.stateNode.containerInfo),t===null)throw Error(ae(387));n=e.pendingProps;var s=e.memoizedState;i=s.element,v0(t,e),sc(e,n,null,a);var r=e.memoizedState;if(n=r.cache,Zs(e,xa,n),n!==s.cache&&g0(e,[xa],a,!0),ic(),n=r.element,s.isDehydrated)if(s={element:n,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=y_(t,e,n,a);break e}else if(n!==i){i=ai(Error(ae(424)),e),xc(i),e=y_(t,e,n,a);break e}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Yt=ii(t.firstChild),Ba=e,ct=!0,$s=null,ni=!0,a=ib(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Zr(),n===i){e=ds(t,e,a);break e}ba(t,e,n,a)}e=e.child}return e;case 26:return ko(t,e),t===null?(a=K_(e.type,null,e.pendingProps,null))?e.memoizedState=a:ct||(e.stateNode=BT(e.type,e.pendingProps,js.current,e)):e.memoizedState=K_(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return i0(e),t===null&&ct&&(n=e.stateNode=YT(e.type,e.pendingProps,js.current),Ba=e,ni=!0,i=Yt,pr(e.type)?(ax=i,Yt=ii(n.firstChild)):Yt=i),ba(t,e,e.pendingProps.children,a),ko(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&ct&&((i=n=Yt)&&(n=Xw(n,e.type,e.pendingProps,ni),n!==null?(e.stateNode=n,Ba=e,Yt=ii(n.firstChild),ni=!1,i=!0):i=!1),i||ur(e)),i0(e),i=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,n=s.children,j0(i,s)?n=null:r!==null&&j0(i,r)&&(e.flags|=32),e.memoizedState!==null&&(i=Lx(t,e,VL,null,null,a),bl._currentValue=i),ko(t,e),ba(t,e,n,a),e.child;case 6:return t===null&&ct&&((t=a=Yt)&&(a=Yw(a,e.pendingProps,ni),a!==null?(e.stateNode=a,Ba=e,Yt=null,t=!0):t=!1),t||ur(e)),null;case 13:return Yb(t,e,a);case 4:return Yd(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=jr(e,null,n,a):ba(t,e,n,a),e.child;case 11:return h_(t,e,e.type,e.pendingProps,a);case 7:return n=e.pendingProps,ko(t,e),ba(t,e,n,a),e.child;case 8:return ba(t,e,e.pendingProps.children,a),e.child;case 12:return ba(t,e,e.pendingProps.children,a),e.child;case 10:return M_(t,e,a);case 9:return i=e.type._context,n=e.pendingProps.children,Jr(e),i=Va(i),n=n(i),e.flags|=1,ba(t,e,n,a),e.child;case 14:return p_(t,e,e.type,e.pendingProps,a);case 15:return Wb(t,e,e.type,e.pendingProps,a);case 19:return R0(t,e,a);case 31:return jL(t,e,a);case 22:return Xb(t,e,a,e.pendingProps);case 24:return Jr(e),n=Va(xa),t===null?(i=Mx(),i===null&&(i=Vt,s=_x(),i.pooledCache=s,s.refCount++,s!==null&&(i.pooledCacheLanes|=a),i=s),e.memoizedState={parent:n,cache:i},Tx(e),Zs(e,xa,i)):((t.lanes&a)!==0&&(v0(t,e),sc(e,null,null,a),ic()),i=t.memoizedState,s=e.memoizedState,i.parent!==n?(i={parent:n,cache:n},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),Zs(e,xa,n)):(n=s.cache,Zs(e,xa,n),n!==i.cache&&g0(e,[xa],a,!0))),ba(t,e,e.pendingProps.children,a),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=e.pendingProps,n.name!=null&&n.name!=="auto"?e.flags|=t===null?18882560:18874368:ct&&Lh(e),t!==null&&t.memoizedProps.name!==n.name?e.flags|=4194816:ko(t,e),ba(t,e,n.children,a),e.child;case 29:throw e.pendingProps}throw Error(ae(156,e.tag))}function ns(t){t.flags|=4}function Bg(t,e,a,n,i){var s;if((s=(t.mode&32)!==0)&&(s=a===null?j_(e,n):j_(e,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),s){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(bT())t.flags|=8192;else throw Xr=ah,bx}else t.flags&=-16777217}function b_(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!QT(e))if(bT())t.flags|=8192;else throw Xr=ah,bx}function yd(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?yM():536870912,t.lanes|=e,xl|=e)}function qu(t,e){if(!ct)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null;break;default:for(e=t.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null}}function Xt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&1206910976,n|=i.flags&1206910976,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function tw(t,e,a){var n=e.pendingProps;switch(Sx(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Xt(e),null;case 1:return Xt(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),os(xa),hl(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ho(e)?ns(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Dg())),Xt(e),null;case 26:var i=e.type,s=e.memoizedState;return t===null?(ns(e),s!==null?(Xt(e),b_(e,s)):(Xt(e),Bg(e,i,null,n,a))):s?s!==t.memoizedState?(ns(e),Xt(e),b_(e,s)):(Xt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&ns(e),Xt(e),Bg(e,i,t,n,a)),null;case 27:if(Zd(e),a=js.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&ns(e);else{if(!n){if(e.stateNode===null)throw Error(ae(166));return Xt(e),e.subtreeFlags&=-33554433,null}t=Hi.current,Ho(e)?JS(e,t):(t=YT(i,n,a),e.stateNode=t,ns(e))}return Xt(e),e.subtreeFlags&=-33554433,null;case 5:if(Zd(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&ns(e);else{if(!n){if(e.stateNode===null)throw Error(ae(166));return Xt(e),e.subtreeFlags&=-33554433,null}if(s=Hi.current,Ho(e))JS(e,s);else{var r=bc(js.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?s.multiple=!0:n.size&&(s.size=n.size);break;default:s=typeof n.is=="string"?r.createElement(i,{is:n.is}):r.createElement(i)}}s[ka]=e,s[Tn]=n;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(Xa(s,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&ns(e)}}return Xt(e),e.subtreeFlags&=-33554433,Bg(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&ns(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(ae(166));if(t=js.current,Ho(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,i=Ba,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}t[ka]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||NT(t.nodeValue,a)),t||ur(e,!0)}else t=bc(t).createTextNode(n),t[ka]=e,e.stateNode=t}return Xt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=Ho(e),a!==null){if(t===null){if(!n)throw Error(ae(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ae(557));t[ka]=e}else Zr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Xt(e),t=!1}else a=Dg(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(In(e),e):(In(e),null);if((e.flags&128)!==0)throw Error(ae(558))}return Xt(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=Ho(e),n!==null&&n.dehydrated!==null){if(t===null){if(!i)throw Error(ae(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(ae(317));i[ka]=e}else Zr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Xt(e),i=!1}else i=Dg(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(In(e),e):(In(e),null)}return In(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),yd(e,e.updateQueue),Xt(e),null);case 4:return hl(),t===null&&Jx(e.stateNode.containerInfo),e.flags|=67108864,Xt(e),null;case 10:return os(e.type),Xt(e),null;case 19:if(Ex(e),n=e.memoizedState,n===null)return Xt(e),null;if(i=(e.flags&128)!==0,s=n.rendering,s===null)if(i)qu(n,!1);else{if(ca!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(s=ih(t),s!==null){for(e.flags|=128,qu(n,!1),t=s.updateQueue,e.updateQueue=t,yd(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)JM(a,t),a=a.sibling;return yc(e,Wa.current&1|2),ct&&is(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&Pn()>ph&&(e.flags|=128,i=!0,qu(n,!1),e.lanes=4194304)}else{if(!i)if(t=ih(s),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,yd(e,t),qu(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!s.alternate&&!ct)return Xt(e),null}else 2*Pn()-n.renderingStartTime>ph&&a!==536870912&&(e.flags|=128,i=!0,qu(n,!1),e.lanes=4194304);n.isBackwards?(s.sibling=e.child,e.child=s):(t=n.last,t!==null?t.sibling=s:e.child=s,n.last=s)}if(n.tail!==null){t=n.tail;e:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return n.rendering=t,n.tail=t.sibling,n.renderingStartTime=Pn(),t.sibling=null,s=Wa.current,s=i?s&1|2:s&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||ct?yc(e,s):(a=s,Zt(Ya,e),Zt(Wa,a),ja===null&&(ja=e)),ct&&is(e,n.treeForkCount),t}return Xt(e),null;case 22:case 23:return In(e),Cx(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(Xt(e),e.subtreeFlags&6&&(e.flags|=8192)):Xt(e),a=e.updateQueue,a!==null&&yd(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&qa(Wr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),os(xa),Xt(e),null;case 25:return null;case 30:return e.flags|=33554432,Xt(e),null}throw Error(ae(156,e.tag))}function aw(t,e){switch(Sx(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return os(xa),hl(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Zd(e),null;case 31:if(e.memoizedState!==null){if(In(e),e.alternate===null)throw Error(ae(340));Zr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(In(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ae(340));Zr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ex(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return hl(),null;case 10:return os(e.type),null;case 22:case 23:return In(e),Cx(),t!==null&&qa(Wr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return os(xa),null;case 25:return null;default:return null}}function Kb(t,e){switch(Sx(e),e.tag){case 3:os(xa),hl();break;case 26:case 27:case 5:Zd(e);break;case 4:hl();break;case 31:e.memoizedState!==null&&In(e);break;case 13:In(e);break;case 19:Ex(e);break;case 10:os(e.type);break;case 22:case 23:In(e),Cx(),t!==null&&qa(Wr);break;case 24:os(xa)}}function Oc(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&t)===t){n=void 0;var s=a.create,r=a.inst;n=s(),r.destroy=n}a=a.next}while(a!==i)}}catch(o){Ft(e,e.return,o)}}function fr(t,e,a){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){var r=n.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,i=e;var l=a,u=o;try{u()}catch(f){Ft(i,l,f)}}}n=n.next}while(n!==s)}}catch(f){Ft(e,e.return,f)}}function Jb(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{rb(e,a)}catch(n){Ft(t,t.return,n)}}}function Qb(t,e,a){a.props=eo(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){Ft(t,e,n)}}function Ui(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:var i=t.stateNode,s=us(t.memoizedProps,i);(i.ref===null||i.ref.name!==s)&&(i.ref=GT(s)),n=i.ref;break;case 7:if(t.stateNode===null){var r=new Fn(t);bn(t.child,!1,qw,r,void 0,void 0),t.stateNode=r}n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(o){Ft(t,e,o)}}function Ga(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){Ft(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){Ft(t,e,i)}else a.current=null}function uh(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var a=0;a<e.length;a++)WT(t.stateNode,e[a])}function T_(t){for(var e=t.return;e!==null&&(Vx(e)&&WT(t.stateNode,e.stateNode),!kx(e));)e=e.return}function lc(t){for(var e=t.return;e!==null&&(Vx(e)&&Ww(t.stateNode,e.stateNode),!kx(e));)e=e.return}function kx(t){return t.tag===5||t.tag===3||t.tag===27}function Vx(t){return t&&t.tag===7&&t.stateNode!==null}function D0(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){Ft(t,t.return,i)}}function Fg(t,e,a){try{var n=t.stateNode;Ew(n,t.type,a,e),n[Tn]=e}catch(i){Ft(t,t.return,i)}}function jb(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&pr(t.type)||t.tag===4}function zg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||jb(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&pr(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function P0(t,e,a,n){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(i,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(i),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=Bi)),uh(t,n),At=!0;else if(i!==4&&(i===27&&(uh(t,n),n=null,pr(t.type)&&(a=t.stateNode,e=null)),t=t.child,t!==null))for(P0(t,e,a,n),t=t.sibling;t!==null;)P0(t,e,a,n),t=t.sibling}function ch(t,e,a,n){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?a.insertBefore(i,e):a.appendChild(i),uh(t,n),At=!0;else if(i!==4&&(i===27&&(uh(t,n),n=null,pr(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(ch(t,e,a,n),t=t.sibling;t!==null;)ch(t,e,a,n),t=t.sibling}function $b(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);Xa(e,n,a),e[ka]=t,e[Tn]=a}catch(s){Ft(t,t.return,s)}}var fh=!1,Rn=null;function C_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(fh=!0)}var Ni=null;function E_(){var t=Ni;return Ni=null,t}var Sn=0;function wl(t,e,a,n,i){return Sn=0,eT(t.child,e,a,n,i)}function eT(t,e,a,n,i){for(var s=!1;t!==null;){if(t.tag===5){var r=t.stateNode;if(n!==null){var o=$0(r);n.push(o),o.view&&(s=!0)}else s||$0(r).view&&(s=!0);fh=!0,FT(r,Sn===0?e:e+"_"+Sn,a),Sn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||eT(t.child,e,a,n,i)&&(s=!0));t=t.sibling}return s}function ki(t,e){for(;t!==null;)t.tag===5?zT(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||ki(t.child,e)),t=t.sibling}function Bd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Bd(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(ae(544));var a=e.name;e=ms(e.default,e.share),e!=="none"&&(wl(t,a,e,null,!1)||ki(t.child,!1))}t=t.sibling}}function U0(t,e){if(t.tag===30){var a=t.stateNode,n=t.memoizedProps,i=us(n,a),s=ms(n.default,a.paired?n.share:n.enter);s!=="none"?wl(t,i,s,null,!1)?(Bd(t),a.paired||e||vl(t,n.onEnter)):ki(t.child,!1):Bd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)U0(t,e),t=t.sibling;else Bd(t)}function N0(t){if(Rn!==null&&Rn.size!==0){var e=Rn;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var i=e.get(n);if(i!==void 0){var s=ms(a.default,a.share);if(s!=="none"&&(wl(t,n,s,null,!1)?(s=t.stateNode,i.paired=s,s.paired=i,vl(t,a.onShare)):ki(t.child,!1)),e.delete(n),e.size===0)break}}}N0(t)}t=t.sibling}}}function O0(t){if(t.tag===30){var e=t.memoizedProps,a=us(e,t.stateNode),n=Rn!==null?Rn.get(a):void 0,i=ms(e.default,n!==void 0?e.share:e.exit);i!=="none"&&(wl(t,a,i,null,!1)?n!==void 0?(i=t.stateNode,n.paired=i,i.paired=n,Rn.delete(a),vl(t,e.onShare)):vl(t,e.onExit):ki(t.child,!1)),Rn!==null&&N0(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)O0(t),t=t.sibling;else Rn!==null&&N0(t)}function tT(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,a=us(e,t.stateNode);e=ms(e.default,e.update),t.flags&=-5,e!=="none"&&wl(t,a,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&tT(t);t=t.sibling}}function B0(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,ki(t.child,!1))}B0(t)}t=t.sibling}}function Fd(t){if(t.tag===30)t.stateNode.paired=null,ki(t.child,!1),B0(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Fd(t),t=t.sibling;else B0(t)}function aT(t){for(t=t.child;t!==null;)t.tag===30?ki(t.child,!1):(t.subtreeFlags&33554432)!==0&&aT(t),t=t.sibling}function qx(t,e,a,n,i,s,r){for(var o=!1;e!==null;){if(e.tag===5){var l=e.stateNode;if(s!==null&&Sn<s.length){var u=s[Sn],f=$0(l);(u.view||f.view)&&(o=!0);var p;if(p=(t.flags&4)===0)if(f.clip)p=!0;else{p=u.rect;var c=f.rect;p=p.y!==c.y||p.x!==c.x||p.height!==c.height||p.width!==c.width}p&&(t.flags|=4),f.abs?f=!u.abs:(u=u.rect,f=f.rect,f=u.height!==f.height||u.width!==f.width),f&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&FT(l,Sn===0?a:a+"_"+Sn,i),o&&(t.flags&4)!==0||(Ni===null&&(Ni=[]),Ni.push(l,Sn===0?n:n+"_"+Sn,e.memoizedProps)),Sn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r?t.flags|=e.flags&32:qx(t,e.child,a,n,i,s,r)&&(o=!0));e=e.sibling}return o}function nT(t,e){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,n=t.stateNode,i=us(a,n),s=ms(a.default,a.update);if(e){n=n.clones;var r=n===null?null:n.map(Dw)}else r=t.memoizedState,t.memoizedState=null;n=t;var o=t.child;Sn=0,i=qx(n,o,i,i,s,r,!1),(t.flags&4)!==0&&i&&(e||vl(t,a.onUpdate))}else(t.subtreeFlags&33554432)!==0&&nT(t,e);t=t.sibling}}var Ua=!1,Ut=!1,Ri=!1,Hg=!1,A_=typeof WeakSet=="function"?WeakSet:Set,Na=null,Di=!1,ju=!1,dh=!1,F0=!1;function nw(t,e,a){if(t=t.containerInfo,J0=Tl,t=kM(t),gx(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{n.nodeType,r.nodeType}catch{n=null;break e}var o=0,l=-1,u=-1,f=0,p=0,c=t,h=null;t:for(;;){for(var x;c!==n||s!==0&&c.nodeType!==3||(l=o+s),c!==r||i!==0&&c.nodeType!==3||(u=o+i),c.nodeType===3&&(o+=c.nodeValue.length),(x=c.firstChild)!==null;)h=c,c=x;for(;;){if(c===t)break t;if(h===n&&++f===s&&(l=o),h===r&&++p===i&&(u=o),(x=c.nextSibling)!==null)break;c=h,h=c.parentNode}c=x}n=l===-1||u===-1?null:{start:l,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(Q0={focusedElem:t,selectionRange:n},Tl=!1,a=(a&335544064)===a,Na=e,e=a?9270:1024;Na!==null;){if(t=Na,a&&(n=t.deletions,n!==null))for(s=0;s<n.length;s++)a&&O0(n[s]);if(t.alternate===null&&(t.flags&2)!==0)a&&C_(t),Sd(a);else{if(t.tag===22){if(n=t.alternate,t.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&O0(n),Sd(a);continue}else if(n!==null&&n.memoizedState!==null){a&&C_(t),Sd(a);continue}}n=t.child,(t.subtreeFlags&e)!==0&&n!==null?(n.return=t,Na=n):(a&&tT(t),Sd(a))}}Rn=null}function Sd(t){for(;Na!==null;){var e=Na,a=t,n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&n!==null){a=void 0,i=n.memoizedProps,n=n.memoizedState;var s=e.stateNode;try{var r=eo(e.type,i);a=s.getSnapshotBeforeUpdate(r,n),s.__reactInternalSnapshotBeforeUpdate=a}catch(o){Ft(e,e.return,o)}}break;case 3:if((i&1024)!==0){if(n=e.stateNode.containerInfo,a=n.nodeType,a===9)ex(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":ex(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=us(n.memoizedProps,n.stateNode),i=e.memoizedProps,i=ms(i.default,i.update),i!=="none"&&wl(n,a,i,n.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(ae(163))}if(n=e.sibling,n!==null){n.return=e.return,Na=n;break}Na=e.return}}function iT(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Pi(t,a),n&4&&Oc(5,a);break;case 1:if(Pi(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(r){Ft(a,a.return,r)}else{var i=eo(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){Ft(a,a.return,r)}}n&64&&Jb(a),n&512&&Ui(a,a.return);break;case 3:if(Pi(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{rb(t,e)}catch(r){Ft(a,a.return,r)}}break;case 27:e===null&&n&4&&$b(a);case 26:case 5:Pi(t,a),e===null&&n&4&&D0(a),n&512&&Ui(a,a.return);break;case 12:Pi(t,a);break;case 31:Pi(t,a),n&4&&lT(t,a);break;case 13:Pi(t,a),n&4&&uT(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=mw.bind(null,a),Zw(t,a))));break;case 22:if(n=a.memoizedState!==null||Ua,!n){var s=e!==null&&e.memoizedState!==null||Ut;e=Ua,i=Ut,Ua=n,(Ut=s)&&!i?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),pi(t,a,n)):Pi(t,a),Ua=e,Ut=i}break;case 30:Pi(t,a),n&512&&Ui(a,a.return);break;case 7:n&512&&Ui(a,a.return);default:Pi(t,a)}}function z0(t,e){for(t=t.child;t!==null;)sT(t,e),t=t.sibling}function sT(t,e){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(e){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var i=t.stateNode,s=t.memoizedProps.style,r=s!=null&&s.hasOwnProperty("display")?s.display:null;i.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){Ft(t,t.return,l)}H0(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,At=!0}catch(l){Ft(t,t.return,l)}break;case 18:try{var o=t.stateNode;e?V_(o,!0):V_(t.stateNode,!1)}catch(l){Ft(t,t.return,l)}break;case 22:case 23:t.memoizedState===null&&z0(t,e);break;default:z0(t,e)}}function H0(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var a=t,n=e;switch(a.tag){case 4:sT(a,n);break e;case 22:a.memoizedState===null&&H0(a,n);break e;default:H0(a,n)}}t=t.sibling}}function rT(t){var e=t.alternate;e!==null&&(t.alternate=null,rT(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Mh(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var aa=null,vn=!1;function hi(t,e,a){for(a=a.child;a!==null;)oT(t,e,a),a=a.sibling}function oT(t,e,a){if(Un&&typeof Un.onCommitFiberUnmount=="function")try{Un.onCommitFiberUnmount(wc,a)}catch{}switch(a.tag){case 26:Ut||Ga(a,e),hi(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ut&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ut||Ga(a,e),lc(a);var n=aa,i=vn;pr(a.type)&&(aa=a.stateNode,vn=!1),hi(t,e,a),ZT(a.stateNode,a.type,a.memoizedProps),aa=n,vn=i;break;case 5:Ut||Ga(a,e),lc(a);case 6:if(a.tag===6&&lc(a),n=aa,i=vn,aa=null,hi(t,e,a),aa=n,vn=i,aa!==null)if(vn)try{(aa.nodeType===9?aa.body:aa.nodeName==="HTML"?aa.ownerDocument.body:aa).removeChild(a.stateNode),At=!0}catch(s){Ft(a,e,s)}else try{aa.removeChild(a.stateNode),At=!0}catch(s){Ft(a,e,s)}break;case 18:aa!==null&&(vn?(t=aa,k_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Cl(t)):k_(aa,a.stateNode));break;case 4:n=aa,i=vn,aa=a.stateNode.containerInfo,vn=!0,hi(t,e,a),aa=n,vn=i;break;case 0:case 11:case 14:case 15:fr(2,a,e),Ut||fr(4,a,e),hi(t,e,a);break;case 1:Ut||(Ga(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Qb(a,e,n)),hi(t,e,a);break;case 21:hi(t,e,a);break;case 22:Ut=(n=Ut)||a.memoizedState!==null,hi(t,e,a),Ut=n;break;case 30:Ga(a,e),hi(t,e,a);break;case 7:Ut||Ga(a,e),hi(t,e,a);break;default:hi(t,e,a)}}function lT(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Cl(t)}catch(a){Ft(e,e.return,a)}}}function uT(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Cl(t)}catch(a){Ft(e,e.return,a)}}function iw(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new A_),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new A_),e;default:throw Error(ae(435,t.tag))}}function _d(t,e){var a=iw(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var i=gw.bind(null,t,n);n.then(i,i)}})}function cn(t,e,a){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],r=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 27:if(pr(l.type)){aa=l.stateNode,vn=!1;break e}break;case 5:aa=l.stateNode,vn=!1;break e;case 3:case 4:aa=l.stateNode.containerInfo,vn=!0;break e}l=l.return}if(aa===null)throw Error(ae(160));oT(r,o,s),aa=null,vn=!1,r=s.alternate,r!==null&&(r.return=null),s.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)cT(e,t,a),e=e.sibling}var mi=null;function cT(t,e,a){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(i&4&&(n=t.updateQueue,n=n!==null?n.events:null,n!==null))for(var s=0;s<n.length;s++){var r=n[s];r.ref.impl=r.nextImpl}cn(e,t,a),fn(t),i&4&&(fr(3,t,t.return),Oc(3,t),fr(5,t,t.return));break;case 1:cn(e,t,a),fn(t),i&512&&(Ut||n===null||Ga(n,n.return)),i&64&&Ua&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?e:a.concat(e))));break;case 26:if(s=mi,cn(e,t,a),fn(t),i&512&&(Ut||n===null||Ga(n,n.return)),i&4)if(i=n!==null?n.memoizedState:null,a=t.memoizedState,n===null)if(a===null)if(t.stateNode===null)if(Ua)t.stateNode=BT(t.type,t.memoizedProps,e.containerInfo,t);else{e:{e=t.type,a=t.memoizedProps,i=s.ownerDocument||s;t:switch(e){case"title":n=i.getElementsByTagName("title")[0],(!n||n[Dc]||n[ka]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=i.createElement(e),i.head.insertBefore(n,i.querySelector("head > title"))),Xa(n,e,a),n[ka]=t,Oa(n),e=n;break e;case"link":if(s=Q_("link","href",i).get(e+(a.href||""))){for(r=0;r<s.length;r++)if(n=s[r],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(r,1);break t}}n=i.createElement(e),Xa(n,e,a),i.head.appendChild(n);break;case"meta":if(s=Q_("meta","content",i).get(e+(a.content||""))){for(r=0;r<s.length;r++)if(n=s[r],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(r,1);break t}}n=i.createElement(e),Xa(n,e,a),i.head.appendChild(n);break;default:throw Error(ae(468,e))}n[ka]=t,Oa(n),e=n}t.stateNode=e}else Ua||nx(s,t.type,t.stateNode);else t.stateNode=J_(s,a,t.memoizedProps);else i!==a?(i===null?(e=n.stateNode,e===null||Ut||e.parentNode.removeChild(e)):i.count--,a===null?Ua||nx(s,t.type,t.stateNode):J_(s,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Fg(t,t.memoizedProps,n.memoizedProps);break;case 27:cn(e,t,a),fn(t),i&512&&(Ut||n===null||Ga(n,n.return)),n!==null&&i&4&&Fg(t,t.memoizedProps,n.memoizedProps);break;case 5:if(s=Ri,Ri=!1,cn(e,t,a),Ri=s,fn(t),i&512&&(Ut||n===null||Ga(n,n.return)),t.flags&32){e=t.stateNode;try{ml(e,""),At=!0}catch(f){Ft(t,t.return,f)}}i&4&&t.stateNode!=null&&(e=t.memoizedProps,Fg(t,e,n!==null?n.memoizedProps:e)),i&1024&&(Hg=!0);break;case 6:if(cn(e,t,a),fn(t),i&4){if(t.stateNode===null)throw Error(ae(162));e=t.memoizedProps,a=t.stateNode;try{a.nodeValue=e,At=!0}catch(f){Ft(t,t.return,f)}}break;case 3:if(At=!1,kd=null,s=mi,mi=Tc(e.containerInfo),cn(e,t,a),mi=s,fn(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Cl(e.containerInfo)}catch(f){Ft(t,t.return,f)}Hg&&(Hg=!1,fT(t)),At=!1;break;case 4:i=Ri,Ri=Ua,n=PS(),s=mi,mi=Tc(t.stateNode.containerInfo),cn(e,t,a),fn(t),mi=s,At&&ju&&(dh=!0),At=n,Ri=i;break;case 12:cn(e,t,a),fn(t);break;case 31:cn(e,t,a),fn(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,_d(t,e)));break;case 13:cn(e,t,a),fn(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Nh=Pn()),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,_d(t,e)));break;case 22:s=t.memoizedState!==null,r=n!==null&&n.memoizedState!==null;var o=Ua,l=Ut,u=Ri;Ua=o||s,Ri=u||s,Ut=l||r,cn(e,t,a),Ut=l,Ri=u,Ua=o,fn(t),i&8192&&(e=t.stateNode,e._visibility=s?e._visibility&-2:e._visibility|1,!s||n===null||r||Ua||Ut||(e=r||Ut,a=Ua,n=Ut,Ua=s||Ua,Ut=e,ks(t,2),Ua=a,Ut=n),!s&&Ri||z0(t,s)),i&4&&(e=t.updateQueue,e!==null&&(a=e.retryQueue,a!==null&&(e.retryQueue=null,_d(t,a))));break;case 19:cn(e,t,a),fn(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,_d(t,e)));break;case 30:i&512&&(Ut||n===null||Ga(n,n.return)),i=PS(),s=ju,r=(a&335544064)===a,o=t.memoizedProps,ju=r&&ms(o.default,o.update)!=="none",cn(e,t,a),fn(t),r&&n!==null&&At&&(t.flags|=4),ju=s,At=i;break;case 21:break;case 7:i&512&&(Ut||n===null||Ga(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=t);default:cn(e,t,a),fn(t)}}function fn(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(jb(n)){a=n;break}n=n.return}n=null;for(var i=t.return;i!==null;){if(Vx(i)){var s=i.stateNode;n===null?n=[s]:n.push(s)}if(kx(i))break;i=i.return}var r=n;if(a==null)throw Error(ae(160));switch(a.tag){case 27:var o=a.stateNode,l=zg(t);ch(t,l,o,r);break;case 5:var u=a.stateNode;a.flags&32&&(ml(u,""),a.flags&=-33);var f=zg(t);ch(t,f,u,r);break;case 3:case 4:var p=a.stateNode.containerInfo,c=zg(t);P0(t,c,p,r);break;default:throw Error(ae(161))}}catch(h){Ft(t,t.return,h)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function fT(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;fT(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Tl=!0,e.reset(),Tl=!1),t=t.sibling}}function Go(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)dT(e,t),e=e.sibling;else nT(e,!1)}function dT(t,e){var a=t.alternate;if(a===null)U0(t,!1);else switch(t.tag){case 3:if(F0=Di=!1,E_(),Go(e,t),!Di&&!dh){if(t=Ni,t!==null)for(var n=0;n<t.length;n+=3){a=t[n];var i=t[n+1];zT(a,t[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),F0=!0}Ni=null;break;case 5:Go(e,t);break;case 4:n=Di,Di=!1,Go(e,t),Di&&(dh=!0),Di=n;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?U0(t,!1):Go(e,t));break;case 30:n=Di,i=E_(),Di=!1,Go(e,t),Di&&(t.flags|=4);var s=t.memoizedProps,r=t.stateNode;e=us(s,r),r=us(a.memoizedProps,r);var o=ms(s.default,s.update);o==="none"?e=!1:(s=a.memoizedState,a.memoizedState=null,a=t.child,Sn=0,e=qx(t,a,e,r,o,s,!0),Sn!==(s===null?0:s.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(vl(t,t.memoizedProps.onUpdate),Ni=i):i!==null&&(i.push.apply(i,Ni),Ni=i),Di=(t.flags&32)!==0?!0:n;break;default:Go(e,t)}}function Pi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)iT(t,e.alternate,e),e=e.sibling}function ks(t,e){for(t=t.child;t!==null;){var a=t,n=e;switch(a.tag){case 0:case 11:case 14:case 15:fr(4,a,a.return),ks(a,n);break;case 1:Ga(a,a.return);var i=a.stateNode;typeof i.componentWillUnmount=="function"&&Qb(a,a.return,i),ks(a,n);break;case 27:(n&2)!==0&&ZT(a.stateNode,a.type,a.memoizedProps);case 5:Ga(a,a.return),a.tag!==5&&a.tag!==27||lc(a),ks(a,n);break;case 6:lc(a);break;case 26:Ga(a,a.return),i=a.stateNode,a.memoizedState!==null||i===null||Ut||i.parentNode.removeChild(i),ks(a,n);break;case 22:a.memoizedState===null&&ks(a,n);break;case 30:Ga(a,a.return),ks(a,n);break;case 7:Ga(a,a.return);default:ks(a,n)}t=t.sibling}}function pi(t,e,a){for(a=(e.subtreeFlags&8772)!==0?a:a&-2,e=e.child;e!==null;){var n=e.alternate,i=t,s=e,r=s.flags,o=(a&1)!==0;switch(s.tag){case 0:case 11:case 15:pi(i,s,a),Oc(4,s);break;case 1:if(pi(i,s,a),n=s,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(f){Ft(n,n.return,f)}if(n=s,i=n.updateQueue,i!==null){var l=n.stateNode;try{var u=i.shared.hiddenCallbacks;if(u!==null)for(i.shared.hiddenCallbacks=null,i=0;i<u.length;i++)sb(u[i],l)}catch(f){Ft(n,n.return,f)}}o&&r&64&&Jb(s),Ui(s,s.return);break;case 27:(a&2)!==0&&$b(s);case 5:s.tag!==5&&s.tag!==27||T_(s),pi(i,s,a),o&&n===null&&r&4&&D0(s),Ui(s,s.return);break;case 6:T_(s);break;case 26:l=s.stateNode,s.memoizedState!==null||l===null||Ua||nx(Tc(l.ownerDocument),s.type,l),pi(i,s,a),o&&n===null&&r&4&&D0(s),Ui(s,s.return);break;case 12:pi(i,s,a);break;case 31:pi(i,s,a),o&&r&4&&lT(i,s);break;case 13:pi(i,s,a),o&&r&4&&uT(i,s);break;case 22:s.memoizedState===null&&pi(i,s,a),Ui(s,s.return);break;case 30:pi(i,s,a),Ui(s,s.return);break;case 7:Ui(s,s.return);default:pi(i,s,a)}e=e.sibling}}function Wx(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Uc(a))}function Xx(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Uc(t))}function Qn(t,e,a,n){var i=(a&335544064)===a;if(e.subtreeFlags&(i?10262:10256))for(e=e.child;e!==null;)hT(t,e,a,n),e=e.sibling;else i&&aT(e)}function hT(t,e,a,n){var i=(a&335544064)===a;i&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&Fd(e);var s=e.flags;switch(e.tag){case 0:case 11:case 15:Qn(t,e,a,n),s&2048&&Oc(9,e);break;case 1:Qn(t,e,a,n);break;case 3:Qn(t,e,a,n),i&&F0&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),s&2048&&(s=null,e.alternate!==null&&(s=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==s&&(e.refCount++,s!=null&&Uc(s)));break;case 12:if(s&2048){Qn(t,e,a,n),s=e.stateNode;try{var r=e.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,e.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(u){Ft(e,e.return,u)}}else Qn(t,e,a,n);break;case 31:Qn(t,e,a,n);break;case 13:Qn(t,e,a,n);break;case 23:break;case 22:r=e.stateNode,o=e.alternate,e.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&Fd(o),r._visibility&2?Qn(t,e,a,n):uc(t,e)):(i&&o!==null&&o.memoizedState!==null&&Fd(e),r._visibility&2?Qn(t,e,a,n):(r._visibility|=2,Vo(t,e,a,n,(e.subtreeFlags&10256)!==0||!1))),s&2048&&Wx(o,e);break;case 24:Qn(t,e,a,n),s&2048&&Xx(e.alternate,e);break;case 30:i&&(s=e.alternate,s!==null&&(ki(s.child,!0),ki(e.child,!0))),Qn(t,e,a,n);break;default:Qn(t,e,a,n)}}function Vo(t,e,a,n,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,o=a,l=n,u=r.flags;switch(r.tag){case 0:case 11:case 15:Vo(s,r,o,l,i),Oc(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?Vo(s,r,o,l,i):uc(s,r):(f._visibility|=2,Vo(s,r,o,l,i)),i&&u&2048&&Wx(r.alternate,r);break;case 24:Vo(s,r,o,l,i),i&&u&2048&&Xx(r.alternate,r);break;default:Vo(s,r,o,l,i)}e=e.sibling}}function uc(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,i=n.flags;switch(n.tag){case 22:uc(a,n),i&2048&&Wx(n.alternate,n);break;case 24:uc(a,n),i&2048&&Xx(n.alternate,n);break;default:uc(a,n)}e=e.sibling}}var Hr=8192;function Br(t,e,a){if(t.subtreeFlags&Hr)for(t=t.child;t!==null;)pT(t,e,a),t=t.sibling}function pT(t,e,a){switch(t.tag){case 26:Br(t,e,a),t.flags&Hr&&(t.memoizedState!==null?lI(a,mi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&$_(a,t)));break;case 5:Br(t,e,a),t.flags&Hr&&(t=t.stateNode,(e&335544128)===e&&$_(a,t));break;case 3:case 4:var n=mi;mi=Tc(t.stateNode.containerInfo),Br(t,e,a),mi=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=Hr,Hr=16777216,Br(t,e,a),Hr=n):Br(t,e,a));break;case 30:if((t.flags&Hr)!==0&&(n=t.memoizedProps.name,n!=null&&n!=="auto")){var i=t.stateNode;i.paired=null,Rn===null&&(Rn=new Map),Rn.set(n,i)}Br(t,e,a);break;default:Br(t,e,a)}}function mT(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Wu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Na=n,xT(n,t)}mT(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)gT(t),t=t.sibling}function gT(t){switch(t.tag){case 0:case 11:case 15:Wu(t),t.flags&2048&&fr(9,t,t.return);break;case 3:Wu(t);break;case 12:Wu(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,zd(t)):Wu(t);break;default:Wu(t)}}function zd(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Na=n,xT(n,t)}mT(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:fr(8,e,e.return),zd(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,zd(e));break;default:zd(e)}t=t.sibling}}function xT(t,e){for(;Na!==null;){var a=Na;switch(a.tag){case 0:case 11:case 15:fr(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Uc(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Na=n;else e:for(a=t;Na!==null;){n=Na;var i=n.sibling,s=n.return;if(rT(n),n===a){Na=null;break e}if(i!==null){i.return=s,Na=i;break e}Na=s}}}var sw={getCacheForType:function(t){var e=Va(xa),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return Va(xa).controller.signal}},rw=typeof WeakMap=="function"?WeakMap:Map,wt=0,Vt=null,xt=null,vt=0,Ot=0,Ln=null,Ks=!1,Il=!1,Yx=!1,hs=0,ca=0,dr=0,Yr=0,hh=0,Dn=0,xl=0,cc=null,yn=null,G0=!1,Nh=0,vT=0,ph=1/0,mh=null,ir=null,ra=0,xi=null,to=null,Gi=0,k0=0,V0=null,yT=null,cl=null,fl=null,dl=null,fc=0,Hd=null;function On(){return(wt&2)!==0&&vt!==0?vt&-vt:Ke.T!==null?Kx():bM()}function ST(){if(Dn===0)if((vt&536870912)===0||ct){var t=ld;ld<<=1,(ld&3932160)===0&&(ld=262144),Dn=t}else Dn=536870912;return t=Ya.current,t!==null&&(t.flags|=32),Dn}function vl(t,e){if(e!=null){var a=t.stateNode,n=a.ref;n===null&&(n=a.ref=GT(us(t.memoizedProps,a))),fl===null&&(fl=[]),fl.push(e.bind(null,n))}}function Mn(t,e,a){(t===Vt&&(Ot===2||Ot===9)||t.cancelPendingCommit!==null)&&(yl(t,0),Js(t,vt,Dn,!1)),Rc(t,a),((wt&2)===0||t!==Vt)&&(t===Vt&&((wt&2)===0&&(Yr|=a),ca===4&&Js(t,vt,Dn,!1)),qi(t))}function _T(t,e,a){if((wt&6)!==0)throw Error(ae(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||Ic(t,e),i=n?uw(t,e):Gg(t,e,!0),s=n;do{if(i===0){Il&&!n&&Js(t,e,0,!1);break}else{if(a=t.current.alternate,s&&!ow(a)){i=Gg(t,e,!1),s=!1;continue}if(i===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var o=t;i=cc;var l=o.current.memoizedState.isDehydrated;if(l&&(yl(o,r).flags|=256),r=Gg(o,r,!1),r!==2&&r!==6){if(Yx&&!l){o.errorRecoveryDisabledLanes|=s,Yr|=s,i=4;break e}s=yn,yn=i,s!==null&&(yn===null?yn=s:yn.push.apply(yn,s))}i=r}if(s=!1,i!==2)continue}}if(i===1){yl(t,0),Js(t,e,0,!0);break}e:{switch(n=t,s=i,s){case 0:case 1:throw Error(ae(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Js(n,e,Dn,!Ks);break e;case 2:yn=null;break;case 3:case 5:break;default:throw Error(ae(329))}if((e&62914560)===e&&(i=Nh+300-Pn(),10<i)){if(Js(n,e,Dn,!Ks),_h(n,0,!0)!==0)break e;Gi=e,n.timeoutHandle=Qx(L_.bind(null,n,a,yn,mh,G0,e,Dn,Yr,xl,Ks,s,"Throttled",-0,0),i);break e}L_(n,a,yn,mh,G0,e,Dn,Yr,xl,Ks,s,null,-0,0)}}break}while(!0);qi(t)}function L_(t,e,a,n,i,s,r,o,l,u,f,p,c,h){t.timeoutHandle=-1;var x=e.subtreeFlags,_=(s&335544064)===s;if(p=null,(_||x&8192||(x&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Bi},Rn=null,pT(e,s,p),_&&(x=p,_=t.containerInfo,_=(_.nodeType===9?_:_.ownerDocument).__reactViewTransition,_!=null&&(x.count++,x.waitingForViewTransition=!0,x=Cc.bind(x),_.finished.then(x,x))),x=(s&62914560)===s?Nh-Pn():(s&4194048)===s?vT-Pn():0,x=uI(p,x),x!==null)){Gi=s,t.cancelPendingCommit=x(I_.bind(null,t,e,s,a,n,i,r,o,l,u,f,p,null,c,h)),Js(t,s,r,!u);return}I_(t,e,s,a,n,i,r,o,l,u,f,p)}function ow(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],s=i.getSnapshot;i=i.value;try{if(!Bn(s(),i))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Js(t,e,a,n){e=vM(t,e),e&=~hh,e&=~Yr,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var i=e;0<i;){var s=31-Nn(i),r=1<<s;n[s]=-1,i&=~r}a!==0&&SM(t,a,e)}function Oh(){return(wt&6)===0?(Bc(0,!1),!1):!0}function Zx(){if(xt!==null){if(Ot===0)var t=xt.return;else t=xt,ss=ro=null,Rx(t),ol=null,vc=0,t=xt;for(;t!==null;)Kb(t.alternate,t),t=t.return;xt=null}}function yl(t,e){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,ww(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Gi=0,Zx(),Vt=t,xt=a=rs(t.current,null),vt=e,Ot=0,Ln=null,Ks=!1,Il=Ic(t,e),Yx=!1,xl=Dn=hh=Yr=dr=ca=0,yn=cc=null,G0=!1,hs=vM(t,e),Eh(),a}function MT(t,e){rt=null,Ke.H=oh,e===Ll||e===wh?(e=t_(),Ot=3):e===bx?(e=t_(),Ot=4):Ot=e===zx?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Ln=e,xt===null&&(ca=1,lh(t,ai(e,t.current)))}function bT(){var t=Ya.current;return t===null?!0:(vt&4194048)===vt?ja===null:(vt&62914560)===vt||(vt&536870912)!==0?t===ja:!1}function TT(){var t=Ke.H;return Ke.H=oh,t===null?oh:t}function CT(){var t=Ke.A;return Ke.A=sw,t}function gh(){ca=4,Ks||(vt&4194048)!==vt&&Ya.current!==null||(Il=!0),(dr&134217727)===0&&(Yr&134217727)===0||Vt===null||Js(Vt,vt,Dn,!1)}function Gg(t,e,a){var n=wt;wt|=2;var i=TT(),s=CT();(Vt!==t||vt!==e)&&(mh=null,yl(t,e)),e=!1;var r=ca;e:do try{if(Ot!==0&&xt!==null){var o=xt,l=Ln;switch(Ot){case 8:Zx(),r=6;break e;case 3:case 2:case 9:case 6:Ya.current===null&&(e=!0);var u=Ot;if(Ot=0,Ln=null,al(t,o,l,u),a&&Il){r=0;break e}break;default:u=Ot,Ot=0,Ln=null,al(t,o,l,u)}}lw(),r=ca;break}catch(f){MT(t,f)}while(!0);return e&&t.shellSuspendCounter++,ss=ro=null,wt=n,Ke.H=i,Ke.A=s,xt===null&&(Vt=null,vt=0,Eh()),r}function lw(){for(;xt!==null;)ET(xt)}function uw(t,e){var a=wt;wt|=2;var n=TT(),i=CT();Vt!==t||vt!==e?(mh=null,ph=Pn()+500,yl(t,e)):Il=Ic(t,e);e:do try{if(Ot!==0&&xt!==null){e=xt;var s=Ln;t:switch(Ot){case 1:Ot=0,Ln=null,al(t,e,s,1);break;case 2:case 9:if(e_(s)){Ot=0,Ln=null,w_(e);break}e=function(){Ot!==2&&Ot!==9||Vt!==t||(Ot=7),qi(t)},s.then(e,e);break e;case 3:Ot=7;break e;case 4:Ot=5;break e;case 7:e_(s)?(Ot=0,Ln=null,w_(e)):(Ot=0,Ln=null,al(t,e,s,7));break;case 5:var r=null;switch(xt.tag){case 26:r=xt.memoizedState;case 5:case 27:var o=xt;if(r?QT(r):o.stateNode.complete){Ot=0,Ln=null;var l=o.sibling;if(l!==null)xt=l;else{var u=o.return;u!==null?(xt=u,Bh(u)):xt=null}break t}}Ot=0,Ln=null,al(t,e,s,5);break;case 6:Ot=0,Ln=null,al(t,e,s,6);break;case 8:Zx(),ca=6;break e;default:throw Error(ae(462))}}cw();break}catch(f){MT(t,f)}while(!0);return ss=ro=null,Ke.H=n,Ke.A=i,wt=a,xt!==null?0:(Vt=null,vt=0,Eh(),ca)}function cw(){for(;xt!==null&&!AA();)ET(xt)}function ET(t){var e=Zb(t.alternate,t,hs);t.memoizedProps=t.pendingProps,e===null?Bh(t):xt=e}function w_(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=x_(a,e,e.pendingProps,e.type,void 0,vt);break;case 11:e=x_(a,e,e.pendingProps,e.type.render,e.ref,vt);break;case 5:Rx(e);var n=e;n===Ba&&(ct?(eh(n),n.tag===5&&n.stateNode!=null&&(Yt=n.stateNode)):(eh(n),ct=!0));default:Kb(a,e),e=xt=JM(e,hs),e=Zb(a,e,hs)}t.memoizedProps=t.pendingProps,e===null?Bh(t):xt=e}function al(t,e,a,n){ss=ro=null,Rx(e),ol=null,vc=0;var i=e.return;try{if(QL(t,i,e,a,vt)){ca=1,lh(t,ai(a,t.current)),xt=null;return}}catch(s){if(i!==null)throw xt=i,s;ca=1,lh(t,ai(a,t.current)),xt=null;return}e.flags&32768?(ct||n===1?t=!0:Il||(vt&536870912)!==0?t=!1:(Ks=t=!0,(n===2||n===9||n===3||n===6)&&(n=Ya.current,n!==null&&n.tag===13&&(n.flags|=16384))),AT(e,t)):Bh(e)}function Bh(t){var e=t;do{if((e.flags&32768)!==0){AT(e,Ks);return}t=e.return;var a=tw(e.alternate,e,hs);if(a!==null){xt=a;return}if(e=e.sibling,e!==null){xt=e;return}xt=e=t}while(e!==null);ca===0&&(ca=5)}function AT(t,e){do{var a=aw(t.alternate,t);if(a!==null){a.flags&=32767,xt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){xt=t;return}xt=t=a}while(t!==null);ca=6,xt=null}function I_(t,e,a,n,i,s,r,o,l,u,f,p){t.cancelPendingCommit=null;do Fh();while(ra!==0);if((wt&6)!==0)throw Error(ae(327));if(e!==null){if(e===t.current)throw Error(ae(177));t===Vt&&(xt=Vt=null,vt=0),to=e,xi=t,Gi=a,V0=i,yT=n,fw(t,e,a,r,o,l,p)}}function fw(t,e,a,n,i,s,r){var o=e.lanes|e.childLanes;if(k0=o,o|=xx,BA(t,a,o,n,i,s),fl=null,(a&335544064)===a?(dl=zL(t),n=10262):(dl=null,n=10256),(e.subtreeFlags&n)!==0||(e.flags&n)!==0?(t.callbackNode=null,t.callbackPriority=0,xw(Kd,function(){return Y0(),null})):(t.callbackNode=null,t.callbackPriority=0),fh=!1,n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=Ke.T,Ke.T=null,i=It.p,It.p=2,s=wt,wt|=4;try{nw(t,e,a)}finally{wt=s,It.p=i,Ke.T=n}}ra=1,fh?cl=Nw(r,t.containerInfo,dl,q0,W0,hw,X0,Y0,dw,null,null):(q0(),W0(),X0())}function dw(t){if(ra!==0){var e=xi.onRecoverableError;e(t,{componentStack:null})}}function hw(){ra===3&&(ra=0,dT(to,xi),ra=4)}function q0(){if(ra===1){ra=0;var t=xi,e=to,a=Gi,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=Ke.T,Ke.T=null;var i=It.p;It.p=2;var s=wt;wt|=4;try{ju=dh=!1,cT(e,t,a),a=Q0;var r=kM(t.containerInfo),o=a.focusedElem,l=a.selectionRange;if(r!==o&&o&&o.ownerDocument&&GM(o.ownerDocument.documentElement,o)){if(l!==null&&gx(o)){var u=l.start,f=l.end;if(f===void 0&&(f=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(f,o.value.length);else{var p=o.ownerDocument||document,c=p&&p.defaultView||window;if(c.getSelection){var h=c.getSelection(),x=o.textContent.length,_=Math.min(l.start,x),g=l.end===void 0?_:Math.min(l.end,x);!h.extend&&_>g&&(r=g,g=_,_=r);var d=XS(o,_),m=XS(o,g);if(d&&m&&(h.rangeCount!==1||h.anchorNode!==d.node||h.anchorOffset!==d.offset||h.focusNode!==m.node||h.focusOffset!==m.offset)){var S=p.createRange();S.setStart(d.node,d.offset),h.removeAllRanges(),_>g?(h.addRange(S),h.extend(m.node,m.offset)):(S.setEnd(m.node,m.offset),h.addRange(S))}}}}for(p=[],h=o;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var y=p[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Tl=!!J0,Q0=J0=null}finally{wt=s,It.p=i,Ke.T=n}}t.current=e,ra=2}}function W0(){if(ra===2){ra=0;var t=xi,e=to,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=Ke.T,Ke.T=null;var n=It.p;It.p=2;var i=wt;wt|=4;try{iT(t,e.alternate,e)}finally{wt=i,It.p=n,Ke.T=a}}ra=3}}function X0(){if(ra===4||ra===3){ra=0;var t=cl;cl=null,LA();var e=xi,a=to,n=Gi,i=yT,s=(n&335544064)===n?10262:10256;if((a.subtreeFlags&s)!==0||(a.flags&s)!==0?ra=5:(ra=0,to=xi=null,LT(e,e.pendingLanes)),s=e.pendingLanes,s===0&&(ir=null),cx(n),a=a.stateNode,Un&&typeof Un.onCommitFiberRoot=="function")try{Un.onCommitFiberRoot(wc,a,void 0,(a.current.flags&128)===128)}catch{}if(i!==null){a=Ke.T,s=It.p,It.p=2,Ke.T=null;try{for(var r=e.onRecoverableError,o=0;o<i.length;o++){var l=i[o];r(l.value,{componentStack:l.stack})}}finally{Ke.T=a,It.p=s}}if(i=fl,r=dl,dl=null,i!==null&&(fl=null,r===null&&(r=[]),t!==null))for(l=0;l<i.length;l++)a=(0,i[l])(r),a!==void 0&&t.finished.finally(a);(Gi&3)!==0&&Fh(),qi(e),s=e.pendingLanes,(n&261930)!==0&&(s&42)!==0?e===Hd?fc++:(fc=0,Hd=e):(fc=0,Hd=null),Bc(0,!1)}}function LT(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Uc(e)))}function Fh(){return cl!==null&&(cl.skipTransition(),cl=null),q0(),W0(),X0(),Y0()}function Y0(){if(ra!==5)return!1;var t=xi,e=k0;k0=0;var a=cx(Gi),n=Ke.T,i=It.p;try{It.p=32>a?32:a,Ke.T=null,a=V0,V0=null;var s=xi,r=Gi;if(ra=0,to=xi=null,Gi=0,(wt&6)!==0)throw Error(ae(331));var o=wt;if(wt|=4,gT(s.current),hT(s,s.current,r,a),wt=o,Bc(0,!1),Un&&typeof Un.onPostCommitFiberRoot=="function")try{Un.onPostCommitFiberRoot(wc,s)}catch{}return!0}finally{It.p=i,Ke.T=n,LT(t,e)}}function R_(t,e,a){e=ai(a,e),e=E0(t.stateNode,e,2),t=tr(t,e,2),t!==null&&(Rc(t,2),qi(t))}function Ft(t,e,a){if(t.tag===3)R_(t,t,a);else for(;e!==null;){if(e.tag===3){R_(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(ir===null||!ir.has(n))){t=ai(a,t),a=Vb(2),n=tr(e,a,2),n!==null&&(qb(a,n,e,t),Rc(n,2),qi(n));break}}e=e.return}}function kg(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new rw;var i=new Set;n.set(e,i)}else i=n.get(e),i===void 0&&(i=new Set,n.set(e,i));i.has(a)||(Yx=!0,i.add(a),t=pw.bind(null,t,e,a),e.then(t,t))}function pw(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Vt===t&&(vt&a)===a&&((ca===4||ca===3&&(vt&62914560)===vt&&300>Pn()-Nh)&&(wt&2)===0?yl(t,0):hh|=a,xl===vt&&(xl=0)),qi(t)}function wT(t,e){e===0&&(e=yM()),t=so(t,e),t!==null&&(Rc(t,e),qi(t))}function mw(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),wT(t,a)}function gw(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,i=t.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(ae(314))}n!==null&&n.delete(e),wT(t,a)}function xw(t,e){return lx(t,e)}var Sl=null,qo=null,Z0=!1,xh=!1,Vg=!1,Qs=0;function qi(t){t!==qo&&t.next===null&&(qo===null?Sl=qo=t:qo=qo.next=t),xh=!0,Z0||(Z0=!0,yw())}function Bc(t,e){if(!Vg&&xh){Vg=!0;do for(var a=!1,n=Sl;n!==null;){if(!e)if(t!==0){var i=n.pendingLanes;if(i===0)var s=0;else{var r=n.suspendedLanes,o=n.pingedLanes;s=(1<<31-Nn(42|t)+1)-1,s&=i&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(a=!0,D_(n,s))}else s=vt,s=_h(n,n===Vt?s:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(s&3)===0||Ic(n,s)||(a=!0,D_(n,s));n=n.next}while(a);Vg=!1}}function vw(){IT()}function IT(){xh=Z0=!1;var t=0;Qs!==0&&Lw()&&(t=Qs);for(var e=Pn(),a=null,n=Sl;n!==null;){var i=n.next,s=RT(n,e);s===0?(n.next=null,a===null?Sl=i:a.next=i,i===null&&(qo=a)):(a=n,(t!==0||(s&3)!==0)&&(xh=!0)),n=i}ra!==0&&ra!==5||Bc(t,!1),Qs!==0&&(Qs=0)}function RT(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-Nn(s),o=1<<r,l=i[r];l===-1?((o&a)===0||(o&n)!==0)&&(i[r]=OA(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}if(e=Vt,a=vt,a=_h(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(Ot===2||Ot===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&_g(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ic(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&_g(n),cx(a)){case 2:case 8:a=gM;break;case 32:a=Kd;break;case 268435456:a=xM;break;default:a=Kd}return n=DT.bind(null,t),a=lx(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&_g(n),t.callbackPriority=2,t.callbackNode=null,2}function DT(t,e){if(ra!==0&&ra!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Fh()&&t.callbackNode!==a)return null;var n=vt;return n=_h(t,t===Vt?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(_T(t,n,e),RT(t,Pn()),t.callbackNode!=null&&t.callbackNode===a?DT.bind(null,t):null)}function D_(t,e){if(Fh())return null;_T(t,e,!0)}function yw(){Iw(function(){(wt&6)!==0?lx(mM,vw):IT()})}function Kx(){if(Qs===0){var t=Qr;t===0&&(t=od,od<<=1,(od&261888)===0&&(od=256)),Qs=t}return Qs}function P_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ld(t)}function Sw(t,e,a,n,i){if(e==="submit"&&a&&a.stateNode===i){var s=P_((i[Tn]||null).action),r=n.submitter;r&&(e=(e=r[Tn]||null)?P_(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var o=new bh("action","action",null,n,i);t.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Qs!==0){var l=new FormData(i,r);T0(a,{pending:!0,data:l,method:i.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=new FormData(i,r),T0(a,{pending:!0,data:l,method:i.method,action:s},s,l))},currentTarget:i}]})}}for(Md=0;Md<h0.length;Md++)bd=h0[Md],U_=bd.toLowerCase(),N_=bd[0].toUpperCase()+bd.slice(1),vi(U_,"on"+N_);var bd,U_,N_,Md;vi(qM,"onAnimationEnd");vi(WM,"onAnimationIteration");vi(XM,"onAnimationStart");vi("dblclick","onDoubleClick");vi("focusin","onFocus");vi("focusout","onBlur");vi(RL,"onTransitionRun");vi(DL,"onTransitionStart");vi(PL,"onTransitionCancel");vi(YM,"onTransitionEnd");pl("onMouseEnter",["mouseout","mouseover"]);pl("onMouseLeave",["mouseout","mouseover"]);pl("onPointerEnter",["pointerout","pointerover"]);pl("onPointerLeave",["pointerout","pointerover"]);no("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));no("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));no("onBeforeInput",["compositionend","keypress","textInput","paste"]);no("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));no("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));no("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _c="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),_w=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_c));function PT(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],i=n.event;n=n.listeners;e:{var s=void 0;if(e)for(var r=n.length-1;0<=r;r--){var o=n[r],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(f){Qd(f)}i.currentTarget=null,s=l}else for(r=0;r<n.length;r++){if(o=n[r],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(f){Qd(f)}i.currentTarget=null,s=l}}}}function gt(t,e){var a=e[wS];a===void 0&&(a=e[wS]=new Set);var n=t+"__bubble";a.has(n)||(UT(e,t,2,!1),a.add(n))}function qg(t,e,a){var n=0;e&&(n|=4),UT(a,t,n,e)}var Td="_reactListening"+Math.random().toString(36).slice(2);function Jx(t){if(!t[Td]){t[Td]=!0,CM.forEach(function(a){a!=="selectionchange"&&(_w.has(a)||qg(a,!1,t),qg(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Td]||(e[Td]=!0,qg("selectionchange",!1,e))}}function UT(t,e,a,n){switch(i1(e)){case 2:var i=hI;break;case 8:i=pI;break;default:i=nv}a=i.bind(null,e,a,t),i=void 0,!u0||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),n?i!==void 0?t.addEventListener(e,a,{capture:!0,passive:i}):t.addEventListener(e,a,!0):i!==void 0?t.addEventListener(e,a,{passive:i}):t.addEventListener(e,a,!1)}function Wg(t,e,a,n,i){var s=n;if((e&1)===0&&(e&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var o=n.stateNode.containerInfo;if(o===i)break;if(r===4)for(r=n.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;o!==null;){if(r=Gr(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){n=s=r;continue e}o=o.parentNode}}n=n.return}PM(function(){var u=s,f=dx(a),p=[];e:{var c=ZM.get(t);if(c!==void 0){var h=bh,x=t;switch(t){case"keypress":if(Id(a)===0)break e;case"keydown":case"keyup":h=oL;break;case"focusin":x="focus",h=Ag;break;case"focusout":x="blur",h=Ag;break;case"beforeblur":case"afterblur":h=Ag;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=BS;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=KA;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=dL;break;case qM:case WM:case XM:h=jA;break;case YM:h=pL;break;case"scroll":case"scrollend":h=YA;break;case"wheel":h=gL;break;case"copy":case"cut":case"paste":h=eL;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=zS;break;case"submit":h=cL;break;case"toggle":case"beforetoggle":h=vL}var _=(e&4)!==0,g=!_&&(t==="scroll"||t==="scrollend"),d=_?c!==null?c+"Capture":null:c;_=[];for(var m=u,S;m!==null;){var y=m;if(S=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||S===null||d===null||(y=hc(m,d),y!=null&&_.push(Mc(m,y,S))),g)break;m=m.return}0<_.length&&(c=new h(c,x,null,a,f),p.push({event:c,listeners:_}))}}if((e&7)===0){e:{if(h=t==="mouseover"||t==="pointerover",c=t==="mouseout"||t==="pointerout",h&&a!==l0&&(x=a.relatedTarget||a.fromElement)&&(Gr(x)||x[El]))break e;(c||h)&&(x=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,c?(h=a.relatedTarget||a.toElement,c=u,h=h?Gr(h):null,h!==null&&(g=Lc(h),_=h.tag,h!==g||_!==5&&_!==27&&_!==6)&&(h=null)):(c=null,h=u),c!==h&&(_=BS,y="onMouseLeave",d="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(_=zS,y="onPointerLeave",d="onPointerEnter",m="pointer"),g=c==null?x:Ju(c),S=h==null?x:Ju(h),x=new _(y,m+"leave",c,a,f),x.target=g,x.relatedTarget=S,y=null,Gr(f)===u&&(_=new _(d,m+"enter",h,a,f),_.target=S,_.relatedTarget=g,y=_),g=y,_=c&&h?Jg(c,h,Mw):null,c!==null&&O_(p,x,c,_,!1),h!==null&&g!==null&&O_(p,g,h,_,!0)))}e:{if(c=u?Ju(u):window,h=c.nodeName&&c.nodeName.toLowerCase(),h==="select"||h==="input"&&c.type==="file")var C=VS;else if(kS(c))if(zM)C=LL;else{C=EL;var E=CL}else h=c.nodeName,!h||h.toLowerCase()!=="input"||c.type!=="checkbox"&&c.type!=="radio"?u&&fx(u.elementType)&&(C=VS):C=AL;if(C&&(C=C(t,u))){FM(p,C,a,f);break e}E&&E(t,c,u)}switch(E=u?Ju(u):window,t){case"focusin":(kS(E)||E.contentEditable==="true")&&(Jo=E,f0=u,tc=null);break;case"focusout":tc=f0=Jo=null;break;case"mousedown":d0=!0;break;case"contextmenu":case"mouseup":case"dragend":d0=!1,YS(p,a,f);break;case"selectionchange":if(IL)break;case"keydown":case"keyup":YS(p,a,f)}var v;if(mx)e:{switch(t){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Ko?OM(t,a)&&(M="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(M="onCompositionStart");M&&(NM&&a.locale!=="ko"&&(Ko||M!=="onCompositionStart"?M==="onCompositionEnd"&&Ko&&(v=UM()):(Ys=f,hx="value"in Ys?Ys.value:Ys.textContent,Ko=!0)),E=vh(u,M),0<E.length&&(M=new FS(M,t,null,a,f),p.push({event:M,listeners:E}),v?M.data=v:(v=BM(a),v!==null&&(M.data=v)))),(v=SL?_L(t,a):ML(t,a))&&(M=vh(u,"onBeforeInput"),0<M.length&&(E=new FS("onBeforeInput","beforeinput",null,a,f),p.push({event:E,listeners:M}),E.data=v)),Sw(p,t,u,a,f)}PT(p,e)})}function Mc(t,e,a){return{instance:t,listener:e,currentTarget:a}}function vh(t,e){for(var a=e+"Capture",n=[];t!==null;){var i=t,s=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||s===null||(i=hc(t,a),i!=null&&n.unshift(Mc(t,i,s)),i=hc(t,e),i!=null&&n.push(Mc(t,i,s))),t.tag===3)return n;t=t.return}return[]}function Mw(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function O_(t,e,a,n,i){for(var s=e._reactName,r=[];a!==null&&a!==n;){var o=a,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===n)break;o!==5&&o!==26&&o!==27||u===null||(l=u,i?(u=hc(a,s),u!=null&&r.unshift(Mc(a,u,l))):i||(u=hc(a,s),u!=null&&r.push(Mc(a,u,l)))),a=a.return}r.length!==0&&t.push({event:e,listeners:r})}var bw=/\r\n?/g,Tw=/\u0000|\uFFFD/g;function B_(t){return(typeof t=="string"?t:""+t).replace(bw,`
`).replace(Tw,"")}function NT(t,e){return e=B_(e),B_(t)===e}function Bt(t,e,a,n,i,s){switch(a){case"children":if(typeof n=="string")e==="body"||e==="textarea"&&n===""||ml(t,n);else if(typeof n=="number"||typeof n=="bigint")e!=="body"&&ml(t,""+n);else return;break;case"className":cd(t,"class",n);break;case"tabIndex":cd(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":cd(t,a,n);break;case"style":DM(t,n,s);return;case"data":if(e!=="object"){cd(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=Ld(n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(a==="formAction"?(e!=="input"&&Bt(t,e,"name",i.name,i,null),Bt(t,e,"formEncType",i.formEncType,i,null),Bt(t,e,"formMethod",i.formMethod,i,null),Bt(t,e,"formTarget",i.formTarget,i,null)):(Bt(t,e,"encType",i.encType,i,null),Bt(t,e,"method",i.method,i,null),Bt(t,e,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=Ld(n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=Bi);return;case"onScroll":n!=null&&gt("scroll",t);return;case"onScrollEnd":n!=null&&gt("scrollend",t);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(ae(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(ae(60));s?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=Ld(n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":gt("beforetoggle",t),gt("toggle",t),Ad(t,"popover",n);break;case"xlinkActuate":as(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":as(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":as(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":as(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":as(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":as(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":as(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":as(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":as(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Ad(t,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=WA.get(a)||a,Ad(t,a,n);else return}At=!0}function K0(t,e,a,n,i,s){switch(a){case"style":DM(t,n,s);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(ae(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(ae(60));s?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof n=="string")ml(t,n);else if(typeof n=="number"||typeof n=="bigint")ml(t,""+n);else return;break;case"onScroll":n!=null&&gt("scroll",t);return;case"onScrollEnd":n!=null&&gt("scrollend",t);return;case"onClick":n!=null&&(t.onclick=Bi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!EM.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),s=a.slice(2,i?a.length-7:void 0),e=t[Tn]||null,e=e!=null?e[a]:null,typeof e=="function"&&t.removeEventListener(s,e,i),typeof n=="function")){typeof e!="function"&&e!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(s,n,i);break e}At=!0,a in t?t[a]=n:n===!0?t.setAttribute(a,""):Ad(t,a,n)}return}At=!0}function Xa(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":gt("error",t),gt("load",t);var n=!1,i=!1,s;for(s in a)if(a.hasOwnProperty(s)){var r=a[s];if(r!=null)switch(s){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(ae(137,e));default:Bt(t,e,s,r,a,null)}}i&&Bt(t,e,"srcSet",a.srcSet,a,null),n&&Bt(t,e,"src",a.src,a,null);return;case"input":gt("invalid",t);var o=s=r=i=null,l=null,u=null;for(n in a)if(a.hasOwnProperty(n)){var f=a[n];if(f!=null)switch(n){case"name":i=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":u=f;break;case"value":s=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(ae(137,e));break;default:Bt(t,e,n,f,a,null)}}wM(t,s,o,l,u,r,i,!1);return;case"select":gt("invalid",t),n=r=s=null;for(i in a)if(a.hasOwnProperty(i)&&(o=a[i],o!=null))switch(i){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":n=o;default:Bt(t,e,i,o,a,null)}e=s,a=r,t.multiple=!!n,e!=null?il(t,!!n,e,!1):a!=null&&il(t,!!n,a,!0);return;case"textarea":gt("invalid",t),s=i=n=null;for(r in a)if(a.hasOwnProperty(r)&&(o=a[r],o!=null))switch(r){case"value":n=o;break;case"defaultValue":i=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(ae(91));break;default:Bt(t,e,r,o,a,null)}RM(t,n,i,s);return;case"option":for(l in a)if(a.hasOwnProperty(l)&&(n=a[l],n!=null))switch(l){case"selected":t.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:Bt(t,e,l,n,a,null)}return;case"dialog":gt("beforetoggle",t),gt("toggle",t),gt("cancel",t),gt("close",t);break;case"iframe":case"object":gt("load",t);break;case"video":case"audio":for(n=0;n<_c.length;n++)gt(_c[n],t);break;case"image":gt("error",t),gt("load",t);break;case"details":gt("toggle",t);break;case"embed":case"source":case"link":gt("error",t),gt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(n=a[u],n!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(ae(137,e));default:Bt(t,e,u,n,a,null)}return;default:if(fx(e)){for(f in a)a.hasOwnProperty(f)&&(n=a[f],n!==void 0&&K0(t,e,f,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&Bt(t,e,o,n,a,null))}var Cw={};function Ew(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,s=null,r=null,o=null,l=null,u=null,f=null;for(h in a){var p=a[h];if(a.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":l=p;default:n.hasOwnProperty(h)||Bt(t,e,h,null,n,p)}}for(var c in n){var h=n[c];if(p=a[c],n.hasOwnProperty(c)&&(h!=null||p!=null))switch(c){case"type":h!==p&&(At=!0),s=h;break;case"name":h!==p&&(At=!0),i=h;break;case"checked":h!==p&&(At=!0),u=h;break;case"defaultChecked":h!==p&&(At=!0),f=h;break;case"value":h!==p&&(At=!0),r=h;break;case"defaultValue":h!==p&&(At=!0),o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(ae(137,e));break;default:h!==p&&Bt(t,e,c,h,n,p)}}o0(t,r,o,l,u,f,s,i);return;case"select":h=r=o=c=null;for(s in a)if(l=a[s],a.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":h=l;default:n.hasOwnProperty(s)||Bt(t,e,s,null,n,l)}for(i in n)if(s=n[i],l=a[i],n.hasOwnProperty(i)&&(s!=null||l!=null))switch(i){case"value":s!==l&&(At=!0),c=s;break;case"defaultValue":s!==l&&(At=!0),o=s;break;case"multiple":s!==l&&(At=!0),r=s;default:s!==l&&Bt(t,e,i,s,n,l)}e=o,a=r,n=h,c!=null?il(t,!!a,c,!1):!!n!=!!a&&(e!=null?il(t,!!a,e,!0):il(t,!!a,a?[]:"",!1));return;case"textarea":h=c=null;for(o in a)if(i=a[o],a.hasOwnProperty(o)&&i!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Bt(t,e,o,null,n,i)}for(r in n)if(i=n[r],s=a[r],n.hasOwnProperty(r)&&(i!=null||s!=null))switch(r){case"value":i!==s&&(At=!0),c=i;break;case"defaultValue":i!==s&&(At=!0),h=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(ae(91));break;default:i!==s&&Bt(t,e,r,i,n,s)}IM(t,c,h);return;case"option":for(var x in a)if(c=a[x],a.hasOwnProperty(x)&&c!=null&&!n.hasOwnProperty(x))switch(x){case"selected":t.selected=!1;break;default:Bt(t,e,x,null,n,c)}for(l in n)if(c=n[l],h=a[l],n.hasOwnProperty(l)&&c!==h&&(c!=null||h!=null))switch(l){case"selected":c!==h&&(At=!0),t.selected=c&&typeof c!="function"&&typeof c!="symbol";break;default:Bt(t,e,l,c,n,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var _ in a)c=a[_],a.hasOwnProperty(_)&&c!=null&&!n.hasOwnProperty(_)&&Bt(t,e,_,null,n,c);for(u in n)if(c=n[u],h=a[u],n.hasOwnProperty(u)&&c!==h&&(c!=null||h!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(ae(137,e));break;default:Bt(t,e,u,c,n,h)}return;default:if(fx(e)){for(var g in a)c=a[g],a.hasOwnProperty(g)&&c!==void 0&&!n.hasOwnProperty(g)&&K0(t,e,g,void 0,n,c);for(f in n)c=n[f],h=a[f],!n.hasOwnProperty(f)||c===h||c===void 0&&h===void 0||K0(t,e,f,c,n,h);return}}for(var d in a)c=a[d],a.hasOwnProperty(d)&&c!=null&&!n.hasOwnProperty(d)&&Bt(t,e,d,null,n,c);for(p in n)c=n[p],h=a[p],!n.hasOwnProperty(p)||c===h||c==null&&h==null||Bt(t,e,p,c,n,h)}function F_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Aw(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],s=i.transferSize,r=i.initiatorType,o=i.duration;if(s&&o&&F_(r)){for(r=0,o=i.responseEnd,n+=1;n<a.length;n++){var l=a[n],u=l.startTime;if(u>o)break;var f=l.transferSize,p=l.initiatorType;f&&F_(p)&&(l=l.responseEnd,r+=f*(l<o?1:(o-u)/(l-u)))}if(--n,e+=8*(s+r)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var J0=null,Q0=null;function bc(t){return t.nodeType===9?t:t.ownerDocument}function z_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function OT(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function BT(t,e,a,n){return a=bc(a).createElement(t),a[ka]=n,a[Tn]=e,Xa(a,t,e),Oa(a),a}function j0(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Xg=null;function Lw(){var t=window.event;return t&&t.type==="popstate"?t===Xg?!1:(Xg=t,!0):(Xg=null,!1)}var Qx=typeof setTimeout=="function"?setTimeout:void 0,ww=typeof clearTimeout=="function"?clearTimeout:void 0,H_=typeof Promise=="function"?Promise:void 0,G_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Qx,Iw=typeof queueMicrotask=="function"?queueMicrotask:typeof H_<"u"?function(t){return H_.resolve(null).then(t).catch(Rw)}:Qx;function Rw(t){setTimeout(function(){throw t})}function pr(t){return t==="head"}function k_(t,e){var a=e,n=0;do{var i=a.nextSibling;if(t.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(i),Cl(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Zg(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Zg(a);for(var s=a.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[Dc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=r}}else a==="body"&&Zg(t.ownerDocument.body);a=i}while(a);Cl(e)}function V_(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function FT(t,e,a){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(e=t.getClientRects(),e.length===1)var n=1;else for(var i=n=0;i<e.length;i++){var s=e[i];0<s.width&&0<s.height&&n++}n===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function zT(t,e){t=t.style,e=e.style;var a=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(a=e.display,t.display=a==null||typeof a=="boolean"?"":a,a=e.margin,a!=null?t.margin=a:(a=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function HT(t,e,a){return a=a.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function $0(t){var e=t.getBoundingClientRect(),a=getComputedStyle(t);return HT(e,a,t)}function Dw(t){var e=t.getBoundingClientRect();e=new DOMRect(e.x+2e4,e.y+2e4,e.width,e.height);var a=getComputedStyle(t);return HT(e,a,t)}function Pw(t){return t.documentElement.clientHeight}function Uw(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Nw(t,e,a,n,i,s,r,o,l){var u=e.nodeType===9?e:e.ownerDocument;try{var f=u.startViewTransition({update:function(){var c=u.defaultView,h=c.navigation&&c.navigation.transition,x=u.fonts.status;n();var _=[];if(x==="loaded"&&(Pw(u),u.fonts.status==="loading"&&_.push(u.fonts.ready)),x=_.length,t!==null)for(var g=t.suspenseyImages,d=0,m=0;m<g.length;m++){var S=g[m];if(!S.complete){var y=S.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<c.innerHeight&&y.left<c.innerWidth){if(d+=jT(S),d>Vd){_.length=x;break}S=new Promise(Uw.bind(S)),_.push(S)}}}if(0<_.length)return c=Promise.race([Promise.all(_),new Promise(function(C){return setTimeout(C,500)})]).then(i,i),(h?Promise.allSettled([h.finished,c]):c).then(s,s);if(i(),h)return h.finished.then(s,s);s()},types:a});u.__reactViewTransition=f;var p=[];return f.ready.then(function(){for(var c=u.documentElement.getAnimations({subtree:!0}),h=0;h<c.length;h++){var x=c[h],_=x.effect,g=_.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){p.push(x),x=_.getKeyframes();for(var d=g=void 0,m=!0,S=0;S<x.length;S++){var y=x[S],C=y.width;if(g===void 0)g=C;else if(g!==C){m=!1;break}if(C=y.height,d===void 0)d=C;else if(d!==C){m=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}m&&g!==void 0&&d!==void 0&&(_.setKeyframes(x),m=getComputedStyle(_.target,_.pseudoElement),m.width!==g||m.height!==d)&&(m=x[0],m.width=g,m.height=d,m=x[x.length-1],m.width=g,m.height=d,_.setKeyframes(x))}}r()},function(c){u.__reactViewTransition===f&&(u.__reactViewTransition=null);try{if(typeof c=="object"&&c!==null)switch(c.name){case"InvalidStateError":(c.message==="View transition was skipped because document visibility state is hidden."||c.message==="Skipping view transition because document visibility state has become hidden."||c.message==="Skipping view transition because viewport size changed."||c.message==="Transition was aborted because of invalid state")&&(c=null)}c!==null&&l(c)}finally{n(),i(),r()}}),f.finished.finally(function(){for(var c=0;c<p.length;c++)p[c].cancel();u.__reactViewTransition===f&&(u.__reactViewTransition=null),o()}),f}catch{return n(),i(),r(),null}}function kr(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}kr.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:qt({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)};kr.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,a=t.getAnimations({subtree:!0}),n=[],i=0;i<a.length;i++){var s=a[i].effect;s!==null&&s.target===t&&s.pseudoElement===e&&n.push(a[i])}return n};kr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function GT(t){return{name:t,group:new kr("group",t),imagePair:new kr("image-pair",t),old:new kr("old",t),new:new kr("new",t)}}function Fn(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Fn.prototype.addEventListener=function(t,e,a){var n=null,i=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(kT(s,t,e,a)===-1){var r=this,o=e;a!=null&&typeof a!="boolean"&&a.once===!0&&(o=function(l){r.removeEventListener(t,e,a),typeof e=="function"?e.call(this,l):e.handleEvent(l)}),n!==null&&(i=r.removeEventListener.bind(r,t,e,a),n.addEventListener("abort",i,{once:!0}),i=n.removeEventListener.bind(n,"abort",i)),n=_l(a),s.push({type:t,listener:e,optionsOrUseCapture:a,attachedListener:o,cleanup:i}),bn(this._fragmentFiber.child,!1,Ow,t,o,n)}this._eventListeners=s}};function Ow(t,e,a,n){return Ta(t).addEventListener(e,a,n),!1}Fn.prototype.removeEventListener=function(t,e,a){var n=this._eventListeners;if(n!==null&&(e=kT(n,t,e,a),e!==-1)){var i=n[e];a=i.attachedListener;var s=i.cleanup;i=_l(i.optionsOrUseCapture),bn(this._fragmentFiber.child,!1,Bw,t,a,i),n.splice(e,1),s!==null&&s()}};function Bw(t,e,a,n){return Ta(t).removeEventListener(e,a,n),!1}function _l(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function q_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function kT(t,e,a,n){if(t.length===0)return-1;n=q_(n);for(var i=0;i<t.length;i++){var s=t[i];if(s.type===e&&s.listener===a&&q_(s.optionsOrUseCapture)===n)return i}return-1}Fn.prototype.dispatchEvent=function(t){var e=ao(this._fragmentFiber);if(e===null)return!0;e=Ta(e);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var n=e.nodeType===9?e.createComment(""):document.createTextNode("");if(a)for(var i=0;i<a.length;i++){var s=a[i];n.addEventListener(s.type,s.attachedListener,_l(s.optionsOrUseCapture))}if(e.appendChild(n),t=n.dispatchEvent(t),a)for(i=0;i<a.length;i++)s=a[i],n.removeEventListener(s.type,s.attachedListener,_l(s.optionsOrUseCapture));return e.removeChild(n),t}return e.dispatchEvent(t)};Fn.prototype.focus=function(t){bn(this._fragmentFiber.child,!0,VT,t,void 0,void 0)};function VT(t,e){return t.tag===6?!1:(t=Ta(t),Kw(t,e))}Fn.prototype.focusLast=function(t){var e=[];bn(this._fragmentFiber.child,!0,jx,e,void 0,void 0);for(var a=e.length-1;0<=a&&!VT(e[a],t);a--);};function jx(t,e){return e.push(t),!1}Fn.prototype.blur=function(){var t=ao(this._fragmentFiber);t!==null&&(t=Ta(t),t=bc(t).activeElement,t!==null&&bn(this._fragmentFiber.child,!1,Fw,t,void 0,void 0))};function Fw(t,e){return t.tag===6?!1:(t=Ta(t),t===e||t.contains(e)?(e.blur(),!0):!1)}Fn.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),bn(this._fragmentFiber.child,!1,zw,t,void 0,void 0)};function zw(t,e){return t.tag===6||(t=Ta(t),e.observe(t)),!1}Fn.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),bn(this._fragmentFiber.child,!1,Hw,t,void 0,void 0);for(var a=e=0;a<gi.length;a++){var n=gi[a];n.fragmentInstance===this&&n.observer===t?t.unobserve(n.instance):gi[e++]=n}gi.length=e}};function Hw(t,e){return t.tag===6||(t=Ta(t),e.unobserve(t)),!1}var gi=[],Yg=!1;function Gw(t,e,a){gi.push({fragmentInstance:t,observer:e,instance:a}),Yg||(Yg=!0,Jw(function(){Yg=!1;var n=gi;gi=[];for(var i=0;i<n.length;i++){var s=n[i];s.observer.unobserve(s.instance)}}))}Fn.prototype.getClientRects=function(){var t=[];return bn(this._fragmentFiber.child,!1,kw,t,void 0,void 0),t};function kw(t,e){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),e.push.apply(e,a.getClientRects())}else t=Ta(t),e.push.apply(e,t.getClientRects());return!1}Fn.prototype.getRootNode=function(t){var e=ao(this._fragmentFiber);return e===null?this:Ta(e).getRootNode(t)};Fn.prototype.compareDocumentPosition=function(t){var e=ao(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];bn(this._fragmentFiber.child,!1,jx,a,void 0,void 0);var n=Ta(e);if(a.length===0){if(a=n,bS(this._fragmentFiber)){e:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break e}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(a=e)}e=this._fragmentFiber;var i=n=a.compareDocumentPosition(t);return a===t?i=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=fM(e)[1],a===null?i=Node.DOCUMENT_POSITION_PRECEDING:(t=Ta(a).compareDocumentPosition(t),i=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=Ta(a[0]),i=Ta(a[a.length-1]);var s=bS(this._fragmentFiber)?e.parentElement:n;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=s.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=e.compareDocumentPosition(t),o=i.compareDocumentPosition(t),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=n&&s&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,e=n&&e===t||s&&i===t||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&e===t||!s&&i===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Vw(e,this._fragmentFiber,a[0],a[a.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Vw(t,e,a,n,i){var s=Gr(i);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!s)e:{for(;s!==null;){if(s.tag===7&&(s===e||s.alternate===e)){a=!0;break e}s=s.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=i.ownerDocument,i===s||i===s.documentElement||i===s.body;e:{for(s=e,e=ao(e);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==e&&s.alternate!==e)){s=!0;break e}s=s.return}s=!1}return s}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!s)&&!(e=s===a)&&(e=Jg(a,s,TS),e===null?e=!1:(bn(e,!0,yA,s,a),s=Wo,Wo=null,e=s!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!s)&&!(e=s===n)&&(e=Jg(n,s,TS),e===null?e=!1:(bn(e,!0,SA,s,n),s=Wo,Kg=Wo=null,e=s!==null)),e):!1}function W_(t,e){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Fn.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(ae(566));var e=[];bn(this._fragmentFiber.child,!1,jx,e,void 0,void 0);var a=t!==!1;if(e.length===0){var n=fM(this._fragmentFiber);if(n=a?n[1]||n[0]||ao(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){t=Ta(n),W_(t,a);return}if(n=Ta(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(t);return}n.scrollIntoView(t)}}for(n=a?e.length-1:0;n!==(a?-1:e.length);){var i=e[n];i.tag===6?(i=Ta(i),W_(i,a)):Ta(i).scrollIntoView(t),n+=a?-1:1}};function qw(t,e){return t=Ta(t),qT(t,e),!1}function qT(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function WT(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];t.addEventListener(i.type,i.attachedListener,_l(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(s){for(var r=0,o=0;o<gi.length;o++){var l=gi[o];(l.fragmentInstance!==e||l.observer!==s||l.instance!==t)&&(gi[r++]=l)}gi.length=r,s.observe(t)}),qT(t,e))}function Ww(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];t.removeEventListener(i.type,i.attachedListener,_l(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(s){typeof s.rootMargin=="string"?Gw(e,s,t):s.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function ex(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ex(a),Mh(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Xw(t,e,a,n){for(;t.nodeType===1;){var i=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[Dc])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=ii(t.nextSibling),t===null)break}return null}function Yw(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=ii(t.nextSibling),t===null))return null;return t}function XT(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=ii(t.nextSibling),t===null))return null;return t}function tx(t){return t.data==="$?"||t.data==="$~"}function $x(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Zw(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function ii(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var ax=null;function X_(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return ii(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function Y_(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function Kw(t,e){function a(){n=!0}if(t.ownerDocument.activeElement===t)return!0;var n=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return n}function Jw(t){G_(function(){G_(function(e){return t(e)})})}function YT(t,e,a){switch(e=bc(a),t){case"html":if(t=e.documentElement,!t)throw Error(ae(452));return t;case"head":if(t=e.head,!t)throw Error(ae(453));return t;case"body":if(t=e.body,!t)throw Error(ae(454));return t;default:throw Error(ae(451))}}function ZT(t,e,a){for(var n in a){var i=a[n];a.hasOwnProperty(n)&&i!=null&&Bt(t,e,n,null,Cw,i)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Bi&&(t.onclick=null),Mh(t)}function Zg(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Mh(t)}var si=new Map,Z_=new Set;function Tc(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var gs=It.d;It.d={f:Qw,r:jw,D:$w,C:eI,L:tI,m:aI,X:iI,S:nI,M:sI};function Qw(){var t=gs.f(),e=Oh();return t||e}function jw(t){var e=Al(t);e!==null&&e.tag===5&&e.type==="form"?Db(e):gs.r(t)}var Rl=typeof document>"u"?null:document;function KT(t,e,a){var n=Rl;if(n&&typeof e=="string"&&e){var i=ti(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),Z_.has(i)||(Z_.add(i),t={rel:t,crossOrigin:a,href:e},n.querySelector(i)===null&&(e=n.createElement("link"),Xa(e,"link",t),Oa(e),n.head.appendChild(e)))}}function $w(t){gs.D(t),KT("dns-prefetch",t,null)}function eI(t,e){gs.C(t,e),KT("preconnect",t,e)}function tI(t,e,a){gs.L(t,e,a);var n=Rl;if(n&&t&&e){var i='link[rel="preload"][as="'+ti(e)+'"]';e==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+ti(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+ti(a.imageSizes)+'"]')):i+='[href="'+ti(t)+'"]';var s=i;switch(e){case"style":s=Ml(t);break;case"script":s=Dl(t)}if(!(si.has(s)||(t=qt({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),si.set(s,t),n.querySelector(i)!==null||e==="style"&&n.querySelector(Fc(s))||e==="script"&&n.querySelector(zc(s))))){var r=n.createElement("link");Xa(r,"link",t),e==="style"&&(r[Jd]=!0,r.onload=r.onerror=function(){TM(r)}),Oa(r),n.head.appendChild(r)}}}function aI(t,e){gs.m(t,e);var a=Rl;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+ti(n)+'"][href="'+ti(t)+'"]',s=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Dl(t)}if(!si.has(s)&&(t=qt({rel:"modulepreload",href:t},e),si.set(s,t),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(zc(s)))return}n=a.createElement("link"),Xa(n,"link",t),Oa(n),a.head.appendChild(n)}}}function nI(t,e,a){gs.S(t,e,a);var n=Rl;if(n&&t){var i=nl(n).hoistableStyles,s=Ml(t);e=e||"default";var r=i.get(s);if(!r){var o={loading:0,preload:null};if(r=n.querySelector(Fc(s)))o.loading=5;else{t=qt({rel:"stylesheet",href:t,"data-precedence":e},a),(a=si.get(s))&&ev(t,a);var l=r=n.createElement("link");Oa(l),Xa(l,"link",t),l._p=new Promise(function(u,f){l.onload=u,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Gd(r,e,n)}r={type:"stylesheet",instance:r,count:1,state:o},i.set(s,r)}}}function iI(t,e){gs.X(t,e);var a=Rl;if(a&&t){var n=nl(a).hoistableScripts,i=Dl(t),s=n.get(i);s||(s=a.querySelector(zc(i)),s||(t=qt({src:t,async:!0},e),(e=si.get(i))&&tv(t,e),s=a.createElement("script"),Oa(s),Xa(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function sI(t,e){gs.M(t,e);var a=Rl;if(a&&t){var n=nl(a).hoistableScripts,i=Dl(t),s=n.get(i);s||(s=a.querySelector(zc(i)),s||(t=qt({src:t,async:!0,type:"module"},e),(e=si.get(i))&&tv(t,e),s=a.createElement("script"),Oa(s),Xa(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function K_(t,e,a,n){var i=(i=js.current)?Tc(i):null;if(!i)throw Error(ae(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ml(a.href),e=nl(i).hoistableStyles,n=e.get(a),n||(n={type:"style",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Ml(a.href);var s=nl(i).hoistableStyles,r=s.get(t);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=i.querySelector(Fc(t)))?s._p||(r.instance=s,r.state.loading=5):(s=si.get(t),s||(s={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},si.set(t,s)),rI(i,t,s,r.state))),e&&n===null)throw Error(ae(528,""));return r}if(e&&n!==null)throw Error(ae(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(a=Dl(a),e=nl(i).hoistableScripts,n=e.get(a),n||(n={type:"script",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(ae(444,t))}}function Ml(t){return'href="'+ti(t)+'"'}function Fc(t){return'link[rel="stylesheet"]['+t+"]"}function JT(t){return qt({},t,{"data-precedence":t.precedence,precedence:null})}function rI(t,e,a,n){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Jd]!==!0){n.loading=1;return}}else e=t.createElement("link"),e[Jd]=!0,e.onload=e.onerror=TM.bind(null,e),Xa(e,"link",a),Oa(e),t.head.appendChild(e);n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2})}function Dl(t){return'[src="'+ti(t)+'"]'}function zc(t){return"script[async]"+t}function J_(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+ti(a.href)+'"]');if(n)return e.instance=n,Oa(n),n;var i=qt({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),Oa(n),Xa(n,"style",i),Gd(n,a.precedence,t),e.instance=n;case"stylesheet":i=Ml(a.href);var s=t.querySelector(Fc(i));if(s)return e.state.loading|=4,e.instance=s,Oa(s),s;n=JT(a),(i=si.get(i))&&ev(n,i),s=(t.ownerDocument||t).createElement("link"),Oa(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Xa(s,"link",n),e.state.loading|=4,Gd(s,a.precedence,t),e.instance=s;case"script":return s=Dl(a.src),(i=t.querySelector(zc(s)))?(e.instance=i,Oa(i),i):(n=a,(i=si.get(s))&&(n=qt({},a),tv(n,i)),t=t.ownerDocument||t,i=t.createElement("script"),Oa(i),Xa(i,"link",n),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(ae(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,Gd(n,a.precedence,t));return e.instance}function Gd(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,s=i,r=0;r<n.length;r++){var o=n[r];if(o.dataset.precedence===e)s=o;else if(s!==i)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function ev(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function tv(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var kd=null;function Q_(t,e,a){if(kd===null){var n=new Map,i=kd=new Map;i.set(a,n)}else i=kd,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),i=0;i<a.length;i++){var s=a[i];if(!(s[Dc]||s[ka]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var o=n.get(r);o?o.push(s):n.set(r,[s])}}return n}function nx(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function oI(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function j_(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function QT(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function jT(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function $_(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=jT(e),t.suspenseyImages.push(e)),t=cI.bind(t),e.decode().then(t,t))}function lI(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=Ml(n.href),s=e.querySelector(Fc(i));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Cc.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=s,Oa(s);return}s=e.ownerDocument||e,n=JT(n),(i=si.get(i))&&ev(n,i),s=s.createElement("link"),Oa(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Xa(s,"link",n),a.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Cc.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var Vd=0;function uI(t,e){return t.stylesheets&&t.count===0&&qd(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&qd(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&Vd===0&&(Vd=62500*Aw());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&qd(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>Vd?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function $T(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)qd(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function Cc(){this.count--,$T(this)}function cI(){this.imgCount--,$T(this)}var yh=null;function qd(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,yh=new Map,e.forEach(fI,t),yh=null,Cc.call(t))}function fI(t,e){if(!(e.state.loading&4)){var a=yh.get(t);if(a)var n=a.get(null);else{a=new Map,yh.set(t,a);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<i.length;s++){var r=i[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),n=r)}n&&a.set(null,n)}i=e.instance,r=i.getAttribute("data-precedence"),s=a.get(r)||n,s===n&&a.set(null,i),a.set(r,i),this.count++,n=Cc.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),s?s.parentNode.insertBefore(i,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var bl={$$typeof:Oi,Provider:null,Consumer:null,_currentValue:Vr,_currentValue2:Vr,_threadCount:0};function dI(t,e,a,n,i,s,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Mg(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mg(0),this.hiddenUpdates=Mg(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function e1(t,e,a,n,i,s,r,o,l,u,f,p){return t=new dI(t,e,a,r,l,u,f,p,o),e=1,s===!0&&(e|=24),s=_n(3,null,null,e),t.current=s,s.stateNode=t,e=_x(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:n,isDehydrated:a,cache:e},Tx(s),t}function t1(t){return t?(t=$o,t):$o}function a1(t,e,a,n,i,s){i=t1(i),n.context===null?n.context=i:n.pendingContext=i,n=er(e),n.payload={element:a},s=s===void 0?null:s,s!==null&&(n.callback=s),a=tr(t,n,e),a!==null&&(Mn(a,t,e),nc(a,t,e))}function eM(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function av(t,e){eM(t,e),(t=t.alternate)&&eM(t,e)}function n1(t){if(t.tag===13||t.tag===31){var e=so(t,67108864);e!==null&&Mn(e,t,67108864),av(t,67108864)}}function tM(t){if(t.tag===13||t.tag===31){var e=On();e=ux(e);var a=so(t,e);a!==null&&Mn(a,t,e),av(t,e)}}var Tl=!0;function hI(t,e,a,n){var i=Ke.T;Ke.T=null;var s=It.p;try{It.p=2,nv(t,e,a,n)}finally{It.p=s,Ke.T=i}}function pI(t,e,a,n){var i=Ke.T;Ke.T=null;var s=It.p;try{It.p=8,nv(t,e,a,n)}finally{It.p=s,Ke.T=i}}function nv(t,e,a,n){if(Tl){var i=ix(n);if(i===null)Wg(t,e,n,Sh,a),aM(t,n);else if(gI(i,t,e,a,n))n.stopPropagation();else if(aM(t,n),e&4&&-1<mI.indexOf(t)){for(;i!==null;){var s=Al(i);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=Fr(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Nn(r);o.entanglements[1]|=l,r&=~l}qi(s),(wt&6)===0&&(ph=Pn()+500,Bc(0,!1))}}break;case 31:case 13:o=so(s,2),o!==null&&Mn(o,s,2),Oh(),av(s,2)}if(s=ix(n),s===null&&Wg(t,e,n,Sh,a),s===i)break;i=s}i!==null&&n.stopPropagation()}else Wg(t,e,n,null,a)}}function ix(t){return t=dx(t),iv(t)}var Sh=null;function iv(t){if(Sh=null,t=Gr(t),t!==null){var e=Lc(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=lM(e),t!==null)return t;t=null}else if(a===31){if(t=uM(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Sh=t,null}function i1(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(wA()){case mM:return 2;case gM:return 8;case Kd:case IA:return 32;case xM:return 268435456;default:return 32}default:return 32}}var sx=!1,sr=null,rr=null,or=null,Ec=new Map,Ac=new Map,Ws=[],mI="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function aM(t,e){switch(t){case"focusin":case"focusout":sr=null;break;case"dragenter":case"dragleave":rr=null;break;case"mouseover":case"mouseout":or=null;break;case"pointerover":case"pointerout":Ec.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ac.delete(e.pointerId)}}function Xu(t,e,a,n,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:s,targetContainers:[i]},e!==null&&(e=Al(e),e!==null&&n1(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function gI(t,e,a,n,i){switch(e){case"focusin":return sr=Xu(sr,t,e,a,n,i),!0;case"dragenter":return rr=Xu(rr,t,e,a,n,i),!0;case"mouseover":return or=Xu(or,t,e,a,n,i),!0;case"pointerover":var s=i.pointerId;return Ec.set(s,Xu(Ec.get(s)||null,t,e,a,n,i)),!0;case"gotpointercapture":return s=i.pointerId,Ac.set(s,Xu(Ac.get(s)||null,t,e,a,n,i)),!0}return!1}function s1(t){var e=Gr(t.target);if(e!==null){var a=Lc(e);if(a!==null){if(e=a.tag,e===13){if(e=lM(a),e!==null){t.blockedOn=e,LS(t.priority,function(){tM(a)});return}}else if(e===31){if(e=uM(a),e!==null){t.blockedOn=e,LS(t.priority,function(){tM(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Wd(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=ix(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);l0=n,a.target.dispatchEvent(n),l0=null}else return e=Al(a),e!==null&&n1(e),t.blockedOn=a,!1;e.shift()}return!0}function nM(t,e,a){Wd(t)&&a.delete(e)}function xI(){sx=!1,sr!==null&&Wd(sr)&&(sr=null),rr!==null&&Wd(rr)&&(rr=null),or!==null&&Wd(or)&&(or=null),Ec.forEach(nM),Ac.forEach(nM)}function Cd(t,e){t.blockedOn===e&&(t.blockedOn=null,sx||(sx=!0,Ca.unstable_scheduleCallback(Ca.unstable_NormalPriority,xI)))}var Ed=null;function iM(t){Ed!==t&&(Ed=t,Ca.unstable_scheduleCallback(Ca.unstable_NormalPriority,function(){Ed===t&&(Ed=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],i=t[e+2];if(typeof n!="function"){if(iv(n||a)===null)continue;break}var s=Al(a);s!==null&&(t.splice(e,3),e-=3,T0(s,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function Cl(t){function e(l){return Cd(l,t)}sr!==null&&Cd(sr,t),rr!==null&&Cd(rr,t),or!==null&&Cd(or,t),Ec.forEach(e),Ac.forEach(e);for(var a=0;a<Ws.length;a++){var n=Ws[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<Ws.length&&(a=Ws[0],a.blockedOn===null);)s1(a),a.blockedOn===null&&Ws.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],s=a[n+1],r=i[Tn]||null;if(typeof s=="function")r||iM(a);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(i=s,r=s[Tn]||null)o=r.formAction;else if(iv(i)!==null)continue}else o=r.action;typeof o=="function"?a[n+1]=o:(a.splice(n,3),n-=3),iM(a)}}}function r1(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function sv(t){this._internalRoot=t}zh.prototype.render=sv.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ae(409));var a=e.current,n=On();a1(a,n,t,e,null,null)};zh.prototype.unmount=sv.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;a1(t.current,2,null,t,null,null),Oh(),e[El]=null}};function zh(t){this._internalRoot=t}zh.prototype.unstable_scheduleHydration=function(t){if(t){var e=bM();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Ws.length&&e!==0&&e<Ws[a].priority;a++);Ws.splice(a,0,t),a===0&&s1(t)}};var sM=rM.version;if(sM!=="19.3.1")throw Error(ae(527,sM,"19.3.1"));It.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ae(188)):(t=Object.keys(t).join(","),Error(ae(268,t)));return t=vA(e),t=t!==null?cM(t):null,t=t===null?null:t.stateNode,t};var vI={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ke,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Yu=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Yu.isDisabled&&Yu.supportsFiber))try{wc=Yu.inject(vI),Un=Yu}catch{}var Yu;Hh.createRoot=function(t,e){if(!oM(t))throw Error(ae(299));var a=!1,n="",i=Hb,s=Gb,r=kb;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=e1(t,1,!1,null,null,a,n,null,i,s,r,r1),t[El]=e.current,Jx(t),new sv(e)};Hh.hydrateRoot=function(t,e,a){if(!oM(t))throw Error(ae(299));var n=!1,i="",s=Hb,r=Gb,o=kb,l=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(s=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(l=a.formState)),e=e1(t,1,!0,e,a??null,n,i,l,s,r,o,r1),e.context=t1(null),a=e.current,n=On(),n=ux(n),i=er(n),i.callback=null,tr(a,i,n),a=n,e.current.lanes=a,Rc(e,a),qi(e),t[El]=e.current,Jx(t),new zh(e)};Hh.version="19.3.1"});var c1=Li((eN,u1)=>{"use strict";function l1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l1)}catch(t){console.error(t)}}l1(),u1.exports=o1()});var CE=Li(tg=>{"use strict";var kU=Symbol.for("react.transitional.element"),VU=Symbol.for("react.fragment");function TE(t,e,a){var n=null;if(a!==void 0&&(n=""+a),e.key!==void 0&&(n=""+e.key),"key"in e){a={};for(var i in e)i!=="key"&&(a[i]=e[i])}else a=e;return e=a.ref,{$$typeof:kU,type:t,key:n,ref:e!==void 0?e:null,props:a}}tg.Fragment=VU;tg.jsx=TE;tg.jsxs=TE});var Eo=Li((Lz,EE)=>{"use strict";EE.exports=CE()});var IE=wi(c1(),1);var _t=wi(Fo(),1);var kh=wi(Fo());var f1=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),yI=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,a,n)=>n?n.toUpperCase():a.toLowerCase()),rv=t=>{let e=yI(t);return e.charAt(0).toUpperCase()+e.slice(1)},Gh=(...t)=>t.filter((e,a,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===a).join(" ").trim(),d1=t=>{for(let e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var Hc=wi(Fo());var h1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var p1=(0,Hc.forwardRef)(({color:t="currentColor",size:e=24,strokeWidth:a=2,absoluteStrokeWidth:n,className:i="",children:s,iconNode:r,...o},l)=>(0,Hc.createElement)("svg",{ref:l,...h1,width:e,height:e,stroke:t,strokeWidth:n?Number(a)*24/Number(e):a,className:Gh("lucide",i),...!s&&!d1(o)&&{"aria-hidden":"true"},...o},[...r.map(([u,f])=>(0,Hc.createElement)(u,f)),...Array.isArray(s)?s:[s]]));var $a=(t,e)=>{let a=(0,kh.forwardRef)(({className:n,...i},s)=>(0,kh.createElement)(p1,{ref:s,iconNode:e,className:Gh(`lucide-${f1(rv(t))}`,`lucide-${t}`,n),...i}));return a.displayName=rv(t),a};var SI=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],Pl=$a("maximize-2",SI);var _I=[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]],Ul=$a("minimize-2",_I);var MI=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],Gc=$a("pause",MI);var bI=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],oo=$a("play",bI);var TI=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Nl=$a("rotate-ccw",TI);var CI=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Ol=$a("volume-2",CI);var EI=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],Bl=$a("volume-x",EI);var AI=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],kc=$a("zap",AI);var Vh=class{constructor(){this.ctx=null;this.muted=!1;this.engineOsc=null;this.engineSub=null;this.engineFilter=null;this.engineGain=null}setMuted(e){this.muted=e,this.engineGain&&this.ctx&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.04)}isMuted(){return this.muted}ensureContext(){if(this.muted||typeof window>"u")return null;if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}updateEngineHum(e,a,n){if(this.muted||!e){this.engineGain&&this.ctx&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.08);return}let i=this.ctx;if(!i||i.state!=="running")return;if(!this.engineOsc){let l=i.createOscillator(),u=i.createOscillator(),f=i.createBiquadFilter(),p=i.createGain();l.type="sawtooth",u.type="sine",f.type="lowpass",f.frequency.value=180,f.Q.value=2.5,p.gain.value=0,l.connect(f),u.connect(f),f.connect(p),p.connect(i.destination),l.start(),u.start(),this.engineOsc=l,this.engineSub=u,this.engineFilter=f,this.engineGain=p}let s=i.currentTime,r=Math.max(0,Math.min(1,(a-18)/28)),o=58+r*46+(n?22:0);this.engineOsc.frequency.setTargetAtTime(o*2,s,.08),this.engineSub?.frequency.setTargetAtTime(o,s,.08),this.engineFilter?.frequency.setTargetAtTime(190+r*280+(n?260:0),s,.08),this.engineGain?.gain.setTargetAtTime(n?.042:.026,s,.1)}playLaneShift(){let e=this.ensureContext();if(!e)return;let a=e.currentTime,n=.95+Math.random()*.1,i=e.createOscillator(),s=e.createBiquadFilter(),r=e.createGain();i.type="triangle",s.type="bandpass",s.frequency.setValueAtTime(620*n,a),s.Q.value=2,i.frequency.setValueAtTime(260*n,a),i.frequency.exponentialRampToValueAtTime(460*n,a+.055),r.gain.setValueAtTime(.075,a),r.gain.exponentialRampToValueAtTime(.001,a+.065),i.connect(s),s.connect(r),r.connect(e.destination),i.start(a),i.stop(a+.07)}playGravityFlip(e){let a=this.ensureContext();if(!a)return;let n=a.currentTime,i=a.createOscillator(),s=a.createOscillator(),r=a.createGain();i.type="sine",s.type="triangle";let o=e?175:480,l=e?580:150;i.frequency.setValueAtTime(o,n),i.frequency.exponentialRampToValueAtTime(l,n+.14),s.frequency.setValueAtTime(o*.5,n),s.frequency.exponentialRampToValueAtTime(l*.5,n+.14),r.gain.setValueAtTime(.11,n),r.gain.exponentialRampToValueAtTime(.001,n+.16),i.connect(r),s.connect(r),r.connect(a.destination),i.start(n),s.start(n),i.stop(n+.17),s.stop(n+.17)}playOrbPickup(e){let a=this.ensureContext();if(!a)return;let n=a.currentTime,i=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.5],s=i[Math.min(i.length-1,Math.max(0,e-1))];[1,1.5].forEach((r,o)=>{let l=a.createOscillator(),u=a.createGain();l.type=o===0?"sine":"triangle";let f=n+o*.025;l.frequency.setValueAtTime(s*r,f),l.frequency.exponentialRampToValueAtTime(s*r*1.18,f+.13),u.gain.setValueAtTime(o===0?.09:.045,f),u.gain.exponentialRampToValueAtTime(.001,f+.16),l.connect(u),u.connect(a.destination),l.start(f),l.stop(f+.17)})}playNearMiss(){let e=this.ensureContext();if(!e)return;let a=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(740,a),n.frequency.exponentialRampToValueAtTime(1240,a+.075),i.gain.setValueAtTime(.06,a),i.gain.exponentialRampToValueAtTime(.001,a+.09),n.connect(i),i.connect(e.destination),n.start(a),n.stop(a+.1)}playPulseSurge(){let e=this.ensureContext();if(!e)return;let a=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(165,a),n.frequency.exponentialRampToValueAtTime(34,a+.48),i.gain.setValueAtTime(.24,a),i.gain.exponentialRampToValueAtTime(.001,a+.5),n.connect(i),i.connect(e.destination),n.start(a),n.stop(a+.52),[330,440,659.25].forEach((s,r)=>{let o=e.createOscillator(),l=e.createGain();o.type="triangle";let u=a+r*.03;o.frequency.setValueAtTime(s,u),o.frequency.exponentialRampToValueAtTime(s*1.5,u+.3),l.gain.setValueAtTime(.055,u),l.gain.exponentialRampToValueAtTime(.001,u+.34),o.connect(l),l.connect(e.destination),o.start(u),o.stop(u+.36)})}playShatter(){let e=this.ensureContext();if(!e)return;let a=e.currentTime,n=e.createOscillator(),i=e.createBiquadFilter(),s=e.createGain();n.type="sawtooth",i.type="lowpass",i.frequency.setValueAtTime(1800,a),i.frequency.exponentialRampToValueAtTime(240,a+.13),n.frequency.setValueAtTime(360,a),n.frequency.exponentialRampToValueAtTime(88,a+.13),s.gain.setValueAtTime(.085,a),s.gain.exponentialRampToValueAtTime(.001,a+.14),n.connect(i),i.connect(s),s.connect(e.destination),n.start(a),n.stop(a+.15)}playHit(){let e=this.ensureContext();if(!e)return;let a=e.currentTime,n=e.createOscillator(),i=e.createOscillator(),s=e.createGain();n.type="sawtooth",i.type="sine",n.frequency.setValueAtTime(175,a),n.frequency.exponentialRampToValueAtTime(38,a+.25),i.frequency.setValueAtTime(92,a),i.frequency.exponentialRampToValueAtTime(28,a+.26),s.gain.setValueAtTime(.18,a),s.gain.exponentialRampToValueAtTime(.001,a+.28),n.connect(s),i.connect(s),s.connect(e.destination),n.start(a),i.start(a),n.stop(a+.29),i.stop(a+.29)}playGameOver(){let e=this.ensureContext();if(!e)return;let a=e.currentTime;[392,329.63,261.63,196].forEach((i,s)=>{let r=e.createOscillator(),o=e.createGain();r.type="triangle";let l=a+s*.09;r.frequency.setValueAtTime(i,l),o.gain.setValueAtTime(.09,l),o.gain.exponentialRampToValueAtTime(.001,l+.26),r.connect(o),o.connect(e.destination),r.start(l),r.stop(l+.28)})}dispose(){try{this.engineOsc?.stop(),this.engineSub?.stop()}catch{}this.engineOsc=null,this.engineSub=null,this.engineFilter=null,this.engineGain=null,this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null)}};var Fl=.008333333333333333,LI=.05,wI=8;function m1(t){return{accumulator:0,prev:{...t},curr:{...t},smoothedFps:120,frameCount:0}}function qh(t,e){t.accumulator=0,t.prev={...e},t.curr={...e}}function g1(t,e,a,n){let i=Math.min(Math.max(e,0),LI);t.accumulator+=i;let s=0;for(;t.accumulator>=Fl&&s<wI;){t.prev.playerX=t.curr.playerX,t.prev.playerY=t.curr.playerY,t.prev.rollAngle=t.curr.rollAngle,t.prev.squashX=t.curr.squashX,t.prev.squashY=t.curr.squashY,t.prev.speed=t.curr.speed,a(Fl);let o=n();t.curr.playerX=o.playerX,t.curr.playerY=o.playerY,t.curr.rollAngle=o.rollAngle,t.curr.squashX=o.squashX,t.curr.squashY=o.squashY,t.curr.speed=o.speed,t.accumulator-=Fl,s+=1}t.accumulator>Fl&&(t.accumulator=Fl);let r=Math.max(0,Math.min(1,t.accumulator/Fl));return{steps:s,alpha:r}}function x1(t,e,a,n){let i=Math.max(0,Math.min(1,a));return n.playerX=t.playerX+(e.playerX-t.playerX)*i,n.playerY=t.playerY+(e.playerY-t.playerY)*i,n.rollAngle=t.rollAngle+(e.rollAngle-t.rollAngle)*i,n.squashX=t.squashX+(e.squashX-t.squashX)*i,n.squashY=t.squashY+(e.squashY-t.squashY)*i,n.speed=t.speed+(e.speed-t.speed)*i,n}var v1="bhvsy_gravity_pulse_best_v1";function zl(t){return Math.max(-1,Math.min(1,t))*2.45}function lo(t){return t==="floor"?.72:4.28}function ov(){try{if(typeof window>"u"||!window.localStorage)return 0;let t=window.localStorage.getItem(v1),e=t?Number.parseInt(t,10):0;return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function II(t){try{if(typeof window>"u"||!window.localStorage)return;let e=Math.max(0,Math.round(t)),a=ov();e>a&&window.localStorage.setItem(v1,String(e))}catch{}}function Wh(t=0){return{phase:"title",elapsed:0,score:0,bestScore:Math.max(0,Math.round(t)),distance:0,speed:20,combo:1,maxCombo:1,comboTimer:0,shields:3,maxShields:3,invulnTimer:0,hitstopTimer:0,cameraTrauma:0,pulseCharge:35,pulseActiveTimer:0,pulseWaveZ:0,pulseWaveActive:!1,lane:0,playerX:0,playerY:.72,playerVy:0,surface:"floor",flipCooldown:0,flipBufferTimer:0,rollAngle:0,targetRollAngle:0,squashX:1,squashY:1,nextEntityId:1,spawnTimer:1.4,orbSpawnTimer:.9,obstacles:[],orbs:[],orbsCollected:0,obstaclesShattered:0}}function y1(t){let e=Wh(Math.max(t.bestScore,Math.round(t.score)));e.phase="playing";for(let a=0;a<3;a++)e.orbs.push({id:e.nextEntityId++,lane:0,x:0,surface:"floor",z:-22-a*4.5,collected:!1,spinOffset:a*.7});return e.obstacles.push({id:e.nextEntityId++,kind:"monolith",lane:1,x:zl(1),baseX:zl(1),surface:"floor",z:-44,phase:0,sweepSpeed:0,sweepAmp:0,telegraph:0,shattered:!1,nearMissed:!1,hit:!1}),e.spawnTimer=.85,e}function RI(t){let e=Math.max(0,t),a=Math.min(1,e/75),n=20+22*Math.pow(a,.85),i=Math.max(.56,1.38-a*.78);return{speed:n,spawnInterval:i,allowSweeper:e>=8,allowMine:e>=16,doubleObstacleChance:e<12?0:Math.min(.42,(e-12)/90)}}function S1(t,e,a){if(t.phase!=="playing")return!1;let n=Math.max(-1,Math.min(1,t.lane+e));return n===t.lane?!1:(t.lane=n,t.squashX=1.16,t.squashY=.88,a.push({type:"lane",x:t.playerX,y:t.playerY,z:0,value:n}),!0)}function lv(t,e){return t.phase!=="playing"?!1:t.flipCooldown>0?(t.flipBufferTimer=.14,!1):(t.surface=t.surface==="floor"?"ceiling":"floor",t.flipCooldown=.16,t.flipBufferTimer=0,t.targetRollAngle+=Math.PI,t.squashX=.82,t.squashY=1.24,t.cameraTrauma=Math.min(1,t.cameraTrauma+.18),e.push({type:"flip",x:t.playerX,y:t.playerY,z:0}),!0)}function _1(t,e){return t.phase!=="playing"||t.pulseCharge<100||t.pulseActiveTimer>0?!1:(t.pulseCharge=0,t.pulseActiveTimer=4.2,t.pulseWaveActive=!0,t.pulseWaveZ=0,t.invulnTimer=Math.max(t.invulnTimer,1.5),t.hitstopTimer=Math.max(t.hitstopTimer,.045),t.cameraTrauma=Math.min(1,t.cameraTrauma+.55),e.push({type:"surge",x:t.playerX,y:t.playerY,z:0}),!0)}function DI(t,e,a){let n=[-1,0,1],i=n[Math.floor(e()*n.length)],s=e()<.5?"floor":"ceiling",r="monolith",o=e();a.allowMine&&o>.72?r="mine":a.allowSweeper&&o>.44&&(r="sweeper");let l=zl(i);if(t.obstacles.push({id:t.nextEntityId++,kind:r,lane:i,x:l,baseX:l,surface:s,z:-88,phase:e()*Math.PI*2,sweepSpeed:r==="sweeper"?1.85+e()*.9:0,sweepAmp:r==="sweeper"?2.45*.92:0,telegraph:0,shattered:!1,nearMissed:!1,hit:!1}),r==="monolith"&&e()<a.doubleObstacleChance){let u=n.filter(h=>h!==i),f=u[Math.floor(e()*u.length)],p=e()<.65?s:s==="floor"?"ceiling":"floor",c=zl(f);t.obstacles.push({id:t.nextEntityId++,kind:"monolith",lane:f,x:c,baseX:c,surface:p,z:-88-(e()<.4?4:0),phase:0,sweepSpeed:0,sweepAmp:0,telegraph:0,shattered:!1,nearMissed:!1,hit:!1})}}function PI(t,e){let a=[-1,0,1],n=a[Math.floor(e()*a.length)],i=e()<.5?"floor":"ceiling",s=e()<.55?3:2,r=zl(n);for(let o=0;o<s;o++)t.orbs.push({id:t.nextEntityId++,lane:n,x:r,surface:i,z:-88-o*4.4,collected:!1,spinOffset:o*.7})}function M1(t,e,a=Math.random){let n=[],i=Math.min(Math.max(e,0),.05);if(t.phase!=="playing")return n;if(t.cameraTrauma=Math.max(0,t.cameraTrauma-i*1.85),t.hitstopTimer>0)return t.hitstopTimer=Math.max(0,t.hitstopTimer-i),n;t.elapsed+=i;let s=RI(t.elapsed),r=t.pulseActiveTimer>0?1.24:1;t.speed=s.speed*r,t.flipCooldown>0&&(t.flipCooldown=Math.max(0,t.flipCooldown-i)),t.flipBufferTimer>0&&(t.flipBufferTimer=Math.max(0,t.flipBufferTimer-i),t.flipCooldown<=0&&lv(t,n)),t.invulnTimer>0&&(t.invulnTimer=Math.max(0,t.invulnTimer-i)),t.pulseActiveTimer>0&&(t.pulseActiveTimer=Math.max(0,t.pulseActiveTimer-i)),t.comboTimer>0&&(t.comboTimer=Math.max(0,t.comboTimer-i),t.comboTimer<=0&&t.combo>1&&(t.combo=1));let o=zl(t.lane),l=lo(t.surface),u=1-Math.exp(-15*i),f=1-Math.exp(-14*i),p=1-Math.exp(-11*i),c=1-Math.exp(-12*i);t.playerX+=(o-t.playerX)*u;let h=t.playerY;t.playerY+=(l-t.playerY)*f,t.playerVy=i>0?(t.playerY-h)/i:0,t.rollAngle+=(t.targetRollAngle-t.rollAngle)*p,t.squashX+=(1-t.squashX)*c,t.squashY+=(1-t.squashY)*c;let x=t.speed*i;t.distance+=x;let _=t.combo*(t.pulseActiveTimer>0?2:1);t.score+=x*2.2*_,t.score>t.bestScore&&(t.bestScore=Math.round(t.score)),t.pulseWaveActive&&(t.pulseWaveZ-=i*78,t.pulseWaveZ<-94&&(t.pulseWaveActive=!1)),t.spawnTimer-=i,t.spawnTimer<=0&&t.elapsed>=.45&&(DI(t,a,s),t.spawnTimer=s.spawnInterval*(.88+a()*.24)),t.orbSpawnTimer-=i,t.orbSpawnTimer<=0&&(PI(t,a),t.orbSpawnTimer=1.65+a()*.9);for(let g=t.orbs.length-1;g>=0;g--){let d=t.orbs[g];if(d.z+=x,d.z>14||d.collected){t.orbs.splice(g,1);continue}let m=lo(d.surface),S=Math.abs(d.x-t.playerX),y=Math.abs(m-t.playerY),C=Math.abs(d.z);if(S<1.15&&y<1.15&&C<1.35){d.collected=!0,t.orbsCollected+=1,t.combo=Math.min(8,t.combo+1),t.maxCombo=Math.max(t.maxCombo,t.combo),t.comboTimer=4.5;let E=120*t.combo*(t.pulseActiveTimer>0?2:1);t.score+=E,t.pulseActiveTimer<=0&&(t.pulseCharge=Math.min(100,t.pulseCharge+14)),n.push({type:"orb",x:d.x,y:m,z:d.z,value:E}),t.orbs.splice(g,1)}}for(let g=t.obstacles.length-1;g>=0;g--){let d=t.obstacles[g];if(d.z+=x,d.phase+=i*(d.kind==="sweeper"?d.sweepSpeed:2.6),d.kind==="sweeper"&&(d.x=Math.sin(d.phase)*d.sweepAmp),d.telegraph=Math.max(0,Math.min(1,(d.z+34)/28)),t.pulseWaveActive&&!d.shattered&&d.z>=t.pulseWaveZ-4&&d.z<=4){d.shattered=!0,t.obstaclesShattered+=1;let w=250*t.combo;t.score+=w,n.push({type:"shatter",x:d.x,y:lo(d.surface),z:d.z,value:w}),t.obstacles.splice(g,1);continue}if(d.z>14){t.obstacles.splice(g,1);continue}if(d.shattered||d.hit)continue;let m=lo(d.surface),S=d.kind==="sweeper"?1.15:d.kind==="mine"?.82:.92,y=d.kind==="mine"?.95:1.05,C=d.kind==="sweeper"?.7:.85,E=Math.abs(d.x-t.playerX),v=Math.abs(m-t.playerY),M=Math.abs(d.z);if(t.elapsed>=2.2&&E<S&&v<y&&M<C){if(t.pulseActiveTimer>0){d.shattered=!0,t.obstaclesShattered+=1,t.score+=200*t.combo,t.cameraTrauma=Math.min(1,t.cameraTrauma+.25),n.push({type:"shatter",x:d.x,y:m,z:d.z,value:200*t.combo}),t.obstacles.splice(g,1);continue}if(t.invulnTimer<=0&&(d.hit=!0,t.shields=Math.max(0,t.shields-1),t.combo=1,t.comboTimer=0,t.invulnTimer=1.25,t.hitstopTimer=.055,t.cameraTrauma=Math.min(1,t.cameraTrauma+.72),n.push({type:"hit",x:t.playerX,y:t.playerY,z:0,value:t.shields}),t.shields<=0))return t.phase="gameover",t.bestScore=Math.max(t.bestScore,Math.round(t.score)),II(t.bestScore),n.push({type:"gameover",x:t.playerX,y:t.playerY,z:0,value:Math.round(t.score)}),n}else if(!d.nearMissed&&d.z>.6&&d.z<3.2){let w=E<S+1.35,A=v<y+1.4;if(w&&A){d.nearMissed=!0,t.pulseActiveTimer<=0&&(t.pulseCharge=Math.min(100,t.pulseCharge+8));let D=75*t.combo;t.score+=D,n.push({type:"nearmiss",x:t.playerX,y:t.playerY,z:0,value:D})}}}return n}function Xh(t){return{phase:t.phase,score:Math.round(t.score),bestScore:Math.max(t.bestScore,Math.round(t.score)),distance:Math.round(t.distance),speed:Math.round(t.speed*10),combo:t.combo,maxCombo:t.maxCombo,shields:t.shields,maxShields:t.maxShields,pulseCharge:Math.round(t.pulseCharge),pulseActive:t.pulseActiveTimer>0,pulseTimeLeft:Number(t.pulseActiveTimer.toFixed(1)),surface:t.surface,orbsCollected:t.orbsCollected,obstaclesShattered:t.obstaclesShattered,elapsed:Number(t.elapsed.toFixed(1))}}var eC=0,Xv=1,tC=2;var If=1,$p=2,mu=3,Rr=0,Za=1,xn=2,Es=0,gu=1,sn=2,Yv=3,Zv=4,aC=5;var _o=100,nC=101,iC=102,sC=103,rC=104,oC=200,lC=201,uC=202,cC=203,Kv=204,Jv=205,fC=206,dC=207,hC=208,pC=209,mC=210,gC=211,xC=212,vC=213,yC=214,vp=0,yp=1,Sp=2,tu=3,_p=4,Mp=5,bp=6,Tp=7,em=0,SC=1,_C=2,Ki=0,Rf=1,Df=2,Pf=3,Mo=4,Uf=5,Nf=6,Of=7;var Qv=300,bo=301,xu=302,tm=303,am=304,pn=1e3,Xi=1001,Cp=1002,za=1003,MC=1004;var Bf=1005;var mn=1006,nm=1007;var As=1008;var En=1009,jv=1010,$v=1011,vu=1012,im=1013,Ti=1014,fi=1015,Ka=1016,sm=1017,rm=1018,To=1020,ey=35902,ty=35899,ay=1021,ny=1022,Ci=1023,bs=1026,Ls=1027,om=1028,lm=1029,Dr=1030,um=1031;var cm=1033,Ff=33776,zf=33777,Hf=33778,Gf=33779,fm=35840,dm=35841,hm=35842,pm=35843,mm=36196,gm=37492,xm=37496,vm=37488,ym=37489,kf=37490,Sm=37491,_m=37808,Mm=37809,bm=37810,Tm=37811,Cm=37812,Em=37813,Am=37814,Lm=37815,wm=37816,Im=37817,Rm=37818,Dm=37819,Pm=37820,Um=37821,Nm=36492,Om=36494,Bm=36495,Fm=36283,zm=36284,Vf=36285,Hm=36286;var jc=2300,Ep=2301,gp=2302,Uv=2303,Nv=2400,Ov=2401,Bv=2402;var bC=3200;var qf=0,TC=1,ws="",Sa="srgb",$c="srgb-linear",ef="linear",Lt="srgb";var xp=7680;var CC=519,EC=512,AC=513,LC=514,iy=515,wC=516,IC=517,sy=518,ry=519,RC=35044;var oy="300 es",oi=2e3,au=2001;function UI(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function NI(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function tf(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function DC(){let t=tf("canvas");return t.style.display="block",t}var b1={},nu=null;function ly(...t){let e="THREE."+t.shift();nu?nu("log",e,...t):console.log(e,...t)}function PC(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let a=t[1];a&&a.isStackTrace?t[0]+=" "+a.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ye(...t){t=PC(t);let e="THREE."+t.shift();if(nu)nu("warn",e,...t);else{let a=t[0];a&&a.isStackTrace?console.warn(a.getError(e)):console.warn(e,...t)}}function Je(...t){t=PC(t);let e="THREE."+t.shift();if(nu)nu("error",e,...t);else{let a=t[0];a&&a.isStackTrace?console.error(a.getError(e)):console.error(e,...t)}}function mo(...t){let e=t.join(" ");e in b1||(b1[e]=!0,Ye(...t))}function UC(t,e,a){return new Promise(function(n,i){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:i();break;case t.TIMEOUT_EXPIRED:setTimeout(s,a);break;default:n()}}setTimeout(s,a)})}var NC={[vp]:vp,[Sp]:bp,[_p]:_p,[tu]:Mp,[yp]:yp,[bp]:Sp,[Tp]:Tp,[Mp]:tu},Yi=class{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(a)===-1&&n[e].push(a)}hasEventListener(e,a){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(a)!==-1}removeEventListener(e,a){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(a);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let a=this._listeners;if(a===void 0)return;let n=a[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uv=Math.PI/180,Ap=180/Math.PI;function yu(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[t&255]+en[t>>8&255]+en[t>>16&255]+en[t>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[a&63|128]+en[a>>8&255]+"-"+en[a>>16&255]+en[a>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function ft(t,e,a){return Math.max(e,Math.min(a,t))}function OI(t,e){return(t%e+e)%e}function cv(t,e,a){return(1-a)*t+a*e}function OC(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function uy(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function BI(t,e){if(e.constructor===Float32Array)return t;let a=uy(e);if(a===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/a,-1)}function FI(t,e){if(e.constructor===Float32Array)return t;let a=uy(e);if(a===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*a)}var my=class my{constructor(e=0,a=0){this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let a=this.x,n=this.y,i=e.elements;return this.x=i[0]*a+i[3]*n+i[6],this.y=i[1]*a+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=ft(this.x,e.x,a.x),this.y=ft(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=ft(this.x,e,a),this.y=ft(this.y,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y;return a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){let n=Math.cos(a),i=Math.sin(a),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};my.prototype.isVector2=!0;var ie=my,li=class{constructor(e=0,a=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=n,this._w=i}static slerpFlat(e,a,n,i,s,r,o){let l=n[i+0],u=n[i+1],f=n[i+2],p=n[i+3],c=s[r+0],h=s[r+1],x=s[r+2],_=s[r+3];if(p!==_||l!==c||u!==h||f!==x){let g=l*c+u*h+f*x+p*_;g<0&&(c=-c,h=-h,x=-x,_=-_,g=-g);let d=1-o;if(g<.9995){let m=Math.acos(g),S=Math.sin(m);d=Math.sin(d*m)/S,o=Math.sin(o*m)/S,l=l*d+c*o,u=u*d+h*o,f=f*d+x*o,p=p*d+_*o}else{l=l*d+c*o,u=u*d+h*o,f=f*d+x*o,p=p*d+_*o;let m=1/Math.sqrt(l*l+u*u+f*f+p*p);l*=m,u*=m,f*=m,p*=m}}e[a]=l,e[a+1]=u,e[a+2]=f,e[a+3]=p}static multiplyQuaternionsFlat(e,a,n,i,s,r){let o=n[i],l=n[i+1],u=n[i+2],f=n[i+3],p=s[r],c=s[r+1],h=s[r+2],x=s[r+3];return e[a]=o*x+f*p+l*h-u*c,e[a+1]=l*x+f*c+u*p-o*h,e[a+2]=u*x+f*h+o*c-l*p,e[a+3]=f*x-o*p-l*c-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,n,i){return this._x=e,this._y=a,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){let n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(n/2),f=o(i/2),p=o(s/2),c=l(n/2),h=l(i/2),x=l(s/2);switch(r){case"XYZ":this._x=c*f*p+u*h*x,this._y=u*h*p-c*f*x,this._z=u*f*x+c*h*p,this._w=u*f*p-c*h*x;break;case"YXZ":this._x=c*f*p+u*h*x,this._y=u*h*p-c*f*x,this._z=u*f*x-c*h*p,this._w=u*f*p+c*h*x;break;case"ZXY":this._x=c*f*p-u*h*x,this._y=u*h*p+c*f*x,this._z=u*f*x+c*h*p,this._w=u*f*p-c*h*x;break;case"ZYX":this._x=c*f*p-u*h*x,this._y=u*h*p+c*f*x,this._z=u*f*x-c*h*p,this._w=u*f*p+c*h*x;break;case"YZX":this._x=c*f*p+u*h*x,this._y=u*h*p+c*f*x,this._z=u*f*x-c*h*p,this._w=u*f*p-c*h*x;break;case"XZY":this._x=c*f*p-u*h*x,this._y=u*h*p-c*f*x,this._z=u*f*x+c*h*p,this._w=u*f*p+c*h*x;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){let n=a/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let a=e.elements,n=a[0],i=a[4],s=a[8],r=a[1],o=a[5],l=a[9],u=a[2],f=a[6],p=a[10],c=n+o+p;if(c>0){let h=.5/Math.sqrt(c+1);this._w=.25/h,this._x=(f-l)*h,this._y=(s-u)*h,this._z=(r-i)*h}else if(n>o&&n>p){let h=2*Math.sqrt(1+n-o-p);this._w=(f-l)/h,this._x=.25*h,this._y=(i+r)/h,this._z=(s+u)/h}else if(o>p){let h=2*Math.sqrt(1+o-n-p);this._w=(s-u)/h,this._x=(i+r)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+p-n-o);this._w=(r-i)/h,this._x=(s+u)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let n=e.dot(a)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,a){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,a/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=a._x,l=a._y,u=a._z,f=a._w;return this._x=n*f+r*o+i*u-s*l,this._y=i*f+r*l+s*o-n*u,this._z=s*f+r*u+n*l-i*o,this._w=r*f-n*o-i*l-s*u,this._onChangeCallback(),this}slerp(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,r=-r,o=-o);let l=1-a;if(o<.9995){let u=Math.acos(o),f=Math.sin(u);l=Math.sin(l*u)/f,a=Math.sin(a*u)/f,this._x=this._x*l+n*a,this._y=this._y*l+i*a,this._z=this._z*l+s*a,this._w=this._w*l+r*a,this._onChangeCallback()}else this._x=this._x*l+n*a,this._y=this._y*l+i*a,this._z=this._z*l+s*a,this._w=this._w*l+r*a,this.normalize();return this}slerpQuaternions(e,a,n){return this.copy(e).slerp(a,n)}random(){let e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(a),s*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gy=class gy{constructor(e=0,a=0,n=0){this.x=e,this.y=a,this.z=n}set(e,a,n){return n===void 0&&(n=this.z),this.x=e,this.y=a,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(T1.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(T1.setFromAxisAngle(e,a))}applyMatrix3(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[3]*n+s[6]*i,this.y=s[1]*a+s[4]*n+s[7]*i,this.z=s[2]*a+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*a+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*a+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*a+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*a+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let a=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*i-o*n),f=2*(o*a-s*i),p=2*(s*n-r*a);return this.x=a+l*u+r*p-o*f,this.y=n+l*f+o*u-s*p,this.z=i+l*p+s*f-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[4]*n+s[8]*i,this.y=s[1]*a+s[5]*n+s[9]*i,this.z=s[2]*a+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=ft(this.x,e.x,a.x),this.y=ft(this.y,e.y,a.y),this.z=ft(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=ft(this.x,e,a),this.y=ft(this.y,e,a),this.z=ft(this.z,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){let n=e.x,i=e.y,s=e.z,r=a.x,o=a.y,l=a.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){let a=e.lengthSq();if(a===0)return this.set(0,0,0);let n=e.dot(this)/a;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fv.copy(this).projectOnVector(e),this.sub(fv)}reflect(e){return this.sub(fv.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return a*a+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,n){let i=Math.sin(a)*e;return this.x=i*Math.sin(n),this.y=Math.cos(a)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,n){return this.x=e*Math.sin(a),this.y=n,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){let a=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=n,this.z=i,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,a=Math.random()*2-1,n=Math.sqrt(1-a*a);return this.x=n*Math.cos(e),this.y=a,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gy.prototype.isVector3=!0;var O=gy,fv=new O,T1=new li,xy=class xy{constructor(e,a,n,i,s,r,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u)}set(e,a,n,i,s,r,o,l,u){let f=this.elements;return f[0]=e,f[1]=i,f[2]=o,f[3]=a,f[4]=s,f[5]=l,f[6]=n,f[7]=r,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],this}extractBasis(e,a,n){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[3],l=n[6],u=n[1],f=n[4],p=n[7],c=n[2],h=n[5],x=n[8],_=i[0],g=i[3],d=i[6],m=i[1],S=i[4],y=i[7],C=i[2],E=i[5],v=i[8];return s[0]=r*_+o*m+l*C,s[3]=r*g+o*S+l*E,s[6]=r*d+o*y+l*v,s[1]=u*_+f*m+p*C,s[4]=u*g+f*S+p*E,s[7]=u*d+f*y+p*v,s[2]=c*_+h*m+x*C,s[5]=c*g+h*S+x*E,s[8]=c*d+h*y+x*v,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8];return a*r*f-a*o*u-n*s*f+n*o*l+i*s*u-i*r*l}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8],p=f*r-o*u,c=o*l-f*s,h=u*s-r*l,x=a*p+n*c+i*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=p*_,e[1]=(i*u-f*n)*_,e[2]=(o*n-i*r)*_,e[3]=c*_,e[4]=(f*a-i*l)*_,e[5]=(i*s-o*a)*_,e[6]=h*_,e[7]=(n*l-u*a)*_,e[8]=(r*a-n*s)*_,this}transpose(){let e,a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,n,i,s,r,o){let l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*r+u*o)+r+e,-i*u,i*l,-i*(-u*r+l*o)+o+a,0,0,1),this}scale(e,a){return mo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dv.makeScale(e,a)),this}rotate(e){return mo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dv.makeRotation(-e)),this}translate(e,a){return mo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dv.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,n,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<9;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<9;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};xy.prototype.isMatrix3=!0;var et=xy,dv=new et,C1=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),E1=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zI(){let t={enabled:!0,workingColorSpace:$c,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Lt&&(i.r=Ms(i.r),i.g=Ms(i.g),i.b=Ms(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Lt&&(i.r=eu(i.r),i.g=eu(i.g),i.b=eu(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ws?ef:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],n=[.3127,.329];return t.define({[$c]:{primaries:e,whitePoint:n,transfer:ef,toXYZ:C1,fromXYZ:E1,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Sa},outputColorSpaceConfig:{drawingBufferColorSpace:Sa}},[Sa]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:C1,fromXYZ:E1,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Sa}}}),t}var pt=zI();function Ms(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function eu(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Hl,Lp=class{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hl===void 0&&(Hl=tf("canvas")),Hl.width=e.width,Hl.height=e.height;let i=Hl.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Hl}return n.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let a=tf("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ms(s[r]/255)*255;return n.putImageData(i,0,0),a}else if(e.data){let a=e.data.slice(0);for(let n=0;n<a.length;n++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[n]=Math.floor(Ms(a[n]/255)*255):a[n]=Ms(a[n]);return{data:a,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},HI=0,iu=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:HI++}),this.uuid=yu(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):typeof VideoFrame<"u"&&a instanceof VideoFrame?e.set(a.displayWidth,a.displayHeight,0):a!==null?e.set(a.width||0,a.height||0,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(hv(i[r].image)):s.push(hv(i[r]))}else s=hv(i);n.url=s}return a||(e.images[this.uuid]=n),n}};function hv(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Lp.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var GI=0,pv=new O,gn=class t extends Yi{constructor(e=t.DEFAULT_IMAGE,a=t.DEFAULT_MAPPING,n=Xi,i=Xi,s=mn,r=As,o=Ci,l=En,u=t.DEFAULT_ANISOTROPY,f=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:GI++}),this.uuid=yu(),this.name="",this.source=new iu(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pv).x}get height(){return this.source.getSize(pv).y}get depth(){return this.source.getSize(pv).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let a in e){let n=e[a];if(n===void 0){Ye(`Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){Ye(`Texture.setValues(): property '${a}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),a||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pn:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case Cp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pn:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case Cp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Qv;gn.DEFAULT_ANISOTROPY=1;var vy=class vy{constructor(e=0,a=0,n=0,i=1){this.x=e,this.y=a,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,n,i){return this.x=e,this.y=a,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*a+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*a+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*a+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*a+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,n,i,s,l=e.elements,u=l[0],f=l[4],p=l[8],c=l[1],h=l[5],x=l[9],_=l[2],g=l[6],d=l[10];if(Math.abs(f-c)<.01&&Math.abs(p-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(f+c)<.1&&Math.abs(p+_)<.1&&Math.abs(x+g)<.1&&Math.abs(u+h+d-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;let S=(u+1)/2,y=(h+1)/2,C=(d+1)/2,E=(f+c)/4,v=(p+_)/4,M=(x+g)/4;return S>y&&S>C?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=E/n,s=v/n):y>C?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=E/i,s=M/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=v/s,i=M/s),this.set(n,i,s,a),this}let m=Math.sqrt((g-x)*(g-x)+(p-_)*(p-_)+(c-f)*(c-f));return Math.abs(m)<.001&&(m=1),this.x=(g-x)/m,this.y=(p-_)/m,this.z=(c-f)/m,this.w=Math.acos((u+h+d-1)/2),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=ft(this.x,e.x,a.x),this.y=ft(this.y,e.y,a.y),this.z=ft(this.z,e.z,a.z),this.w=ft(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=ft(this.x,e,a),this.y=ft(this.y,e,a),this.z=ft(this.z,e,a),this.w=ft(this.w,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this.w=e.w+(a.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vy.prototype.isVector4=!0;var na=vy,wp=class extends Yi{constructor(e=1,a=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=n.depth,this.scissor=new na(0,0,e,a),this.scissorTest=!1,this.viewport=new na(0,0,e,a),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new gn({width:e,height:a,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let a={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(a.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,n=1){if(this.width!==e||this.height!==a||this.depth!==n){this.width=e,this.height=a,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=a,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,n=e.textures.length;a<n;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;let i=Object.assign({},e.textures[a].image);this.textures[a].source=new iu(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let a=e.depthTexture.clone();a.renderTarget=null,this.depthTexture=a}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ea=class extends wp{constructor(e=1,a=1,n={}){super(e,a,n),this.isWebGLRenderTarget=!0}},af=class extends gn{constructor(e=null,a=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=za,this.minFilter=za,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ip=class extends gn{constructor(e=null,a=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=za,this.minFilter=za,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var jp=class jp{constructor(e,a,n,i,s,r,o,l,u,f,p,c,h,x,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u,f,p,c,h,x,_,g)}set(e,a,n,i,s,r,o,l,u,f,p,c,h,x,_,g){let d=this.elements;return d[0]=e,d[4]=a,d[8]=n,d[12]=i,d[1]=s,d[5]=r,d[9]=o,d[13]=l,d[2]=u,d[6]=f,d[10]=p,d[14]=c,d[3]=h,d[7]=x,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jp().fromArray(this.elements)}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],a[9]=n[9],a[10]=n[10],a[11]=n[11],a[12]=n[12],a[13]=n[13],a[14]=n[14],a[15]=n[15],this}copyPosition(e){let a=this.elements,n=e.elements;return a[12]=n[12],a[13]=n[13],a[14]=n[14],this}setFromMatrix3(e){let a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,n){return this.determinantAffine()===0?(e.set(1,0,0),a.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,a,n){return this.set(e.x,a.x,n.x,0,e.y,a.y,n.y,0,e.z,a.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let a=this.elements,n=e.elements,i=1/Gl.setFromMatrixColumn(e,0).length(),s=1/Gl.setFromMatrixColumn(e,1).length(),r=1/Gl.setFromMatrixColumn(e,2).length();return a[0]=n[0]*i,a[1]=n[1]*i,a[2]=n[2]*i,a[3]=0,a[4]=n[4]*s,a[5]=n[5]*s,a[6]=n[6]*s,a[7]=0,a[8]=n[8]*r,a[9]=n[9]*r,a[10]=n[10]*r,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){let a=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),f=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let c=r*f,h=r*p,x=o*f,_=o*p;a[0]=l*f,a[4]=-l*p,a[8]=u,a[1]=h+x*u,a[5]=c-_*u,a[9]=-o*l,a[2]=_-c*u,a[6]=x+h*u,a[10]=r*l}else if(e.order==="YXZ"){let c=l*f,h=l*p,x=u*f,_=u*p;a[0]=c+_*o,a[4]=x*o-h,a[8]=r*u,a[1]=r*p,a[5]=r*f,a[9]=-o,a[2]=h*o-x,a[6]=_+c*o,a[10]=r*l}else if(e.order==="ZXY"){let c=l*f,h=l*p,x=u*f,_=u*p;a[0]=c-_*o,a[4]=-r*p,a[8]=x+h*o,a[1]=h+x*o,a[5]=r*f,a[9]=_-c*o,a[2]=-r*u,a[6]=o,a[10]=r*l}else if(e.order==="ZYX"){let c=r*f,h=r*p,x=o*f,_=o*p;a[0]=l*f,a[4]=x*u-h,a[8]=c*u+_,a[1]=l*p,a[5]=_*u+c,a[9]=h*u-x,a[2]=-u,a[6]=o*l,a[10]=r*l}else if(e.order==="YZX"){let c=r*l,h=r*u,x=o*l,_=o*u;a[0]=l*f,a[4]=_-c*p,a[8]=x*p+h,a[1]=p,a[5]=r*f,a[9]=-o*f,a[2]=-u*f,a[6]=h*p+x,a[10]=c-_*p}else if(e.order==="XZY"){let c=r*l,h=r*u,x=o*l,_=o*u;a[0]=l*f,a[4]=-p,a[8]=u*f,a[1]=c*p+_,a[5]=r*f,a[9]=h*p-x,a[2]=x*p-h,a[6]=o*f,a[10]=_*p+c}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kI,e,VI)}lookAt(e,a,n){let i=this.elements;return zn.subVectors(e,a),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),mr.crossVectors(n,zn),mr.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),mr.crossVectors(n,zn)),mr.normalize(),Yh.crossVectors(zn,mr),i[0]=mr.x,i[4]=Yh.x,i[8]=zn.x,i[1]=mr.y,i[5]=Yh.y,i[9]=zn.y,i[2]=mr.z,i[6]=Yh.z,i[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[4],l=n[8],u=n[12],f=n[1],p=n[5],c=n[9],h=n[13],x=n[2],_=n[6],g=n[10],d=n[14],m=n[3],S=n[7],y=n[11],C=n[15],E=i[0],v=i[4],M=i[8],w=i[12],A=i[1],D=i[5],B=i[9],W=i[13],I=i[2],k=i[6],Y=i[10],V=i[14],se=i[3],X=i[7],F=i[11],N=i[15];return s[0]=r*E+o*A+l*I+u*se,s[4]=r*v+o*D+l*k+u*X,s[8]=r*M+o*B+l*Y+u*F,s[12]=r*w+o*W+l*V+u*N,s[1]=f*E+p*A+c*I+h*se,s[5]=f*v+p*D+c*k+h*X,s[9]=f*M+p*B+c*Y+h*F,s[13]=f*w+p*W+c*V+h*N,s[2]=x*E+_*A+g*I+d*se,s[6]=x*v+_*D+g*k+d*X,s[10]=x*M+_*B+g*Y+d*F,s[14]=x*w+_*W+g*V+d*N,s[3]=m*E+S*A+y*I+C*se,s[7]=m*v+S*D+y*k+C*X,s[11]=m*M+S*B+y*Y+C*F,s[15]=m*w+S*W+y*V+C*N,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],u=e[13],f=e[2],p=e[6],c=e[10],h=e[14],x=e[3],_=e[7],g=e[11],d=e[15],m=l*h-u*c,S=o*h-u*p,y=o*c-l*p,C=r*h-u*f,E=r*c-l*f,v=r*p-o*f;return a*(_*m-g*S+d*y)-n*(x*m-g*C+d*E)+i*(x*S-_*C+d*v)-s*(x*y-_*E+g*v)}determinantAffine(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],l=e[2],u=e[6],f=e[10];return a*(r*f-o*u)-n*(s*f-o*l)+i*(s*u-r*l)}transpose(){let e=this.elements,a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=a,i[14]=n),this}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8],p=e[9],c=e[10],h=e[11],x=e[12],_=e[13],g=e[14],d=e[15],m=a*o-n*r,S=a*l-i*r,y=a*u-s*r,C=n*l-i*o,E=n*u-s*o,v=i*u-s*l,M=f*_-p*x,w=f*g-c*x,A=f*d-h*x,D=p*g-c*_,B=p*d-h*_,W=c*d-h*g,I=m*W-S*B+y*D+C*A-E*w+v*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/I;return e[0]=(o*W-l*B+u*D)*k,e[1]=(i*B-n*W-s*D)*k,e[2]=(_*v-g*E+d*C)*k,e[3]=(c*E-p*v-h*C)*k,e[4]=(l*A-r*W-u*w)*k,e[5]=(a*W-i*A+s*w)*k,e[6]=(g*y-x*v-d*S)*k,e[7]=(f*v-c*y+h*S)*k,e[8]=(r*B-o*A+u*M)*k,e[9]=(n*A-a*B-s*M)*k,e[10]=(x*E-_*y+d*m)*k,e[11]=(p*y-f*E-h*m)*k,e[12]=(o*w-r*D-l*M)*k,e[13]=(a*D-n*w+i*M)*k,e[14]=(_*S-x*C-g*m)*k,e[15]=(f*C-p*S+c*m)*k,this}scale(e){let a=this.elements,n=e.x,i=e.y,s=e.z;return a[0]*=n,a[4]*=i,a[8]*=s,a[1]*=n,a[5]*=i,a[9]*=s,a[2]*=n,a[6]*=i,a[10]*=s,a[3]*=n,a[7]*=i,a[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,n,i))}makeTranslation(e,a,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,n,0,0,0,1),this}makeRotationX(e){let a=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,a,-n,0,0,n,a,0,0,0,0,1),this}makeRotationY(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,0,n,0,0,1,0,0,-n,0,a,0,0,0,0,1),this}makeRotationZ(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,0,n,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){let n=Math.cos(a),i=Math.sin(a),s=1-n,r=e.x,o=e.y,l=e.z,u=s*r,f=s*o;return this.set(u*r+n,u*o-i*l,u*l+i*o,0,u*o+i*l,f*o+n,f*l-i*r,0,u*l-i*o,f*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,a,n){return this.set(e,0,0,0,0,a,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,a,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,a,i,1,0,0,0,0,1),this}compose(e,a,n){let i=this.elements,s=a._x,r=a._y,o=a._z,l=a._w,u=s+s,f=r+r,p=o+o,c=s*u,h=s*f,x=s*p,_=r*f,g=r*p,d=o*p,m=l*u,S=l*f,y=l*p,C=n.x,E=n.y,v=n.z;return i[0]=(1-(_+d))*C,i[1]=(h+y)*C,i[2]=(x-S)*C,i[3]=0,i[4]=(h-y)*E,i[5]=(1-(c+d))*E,i[6]=(g+m)*E,i[7]=0,i[8]=(x+S)*v,i[9]=(g-m)*v,i[10]=(1-(c+_))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,a,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),a.identity(),this;let r=Gl.set(i[0],i[1],i[2]).length(),o=Gl.set(i[4],i[5],i[6]).length(),l=Gl.set(i[8],i[9],i[10]).length();s<0&&(r=-r),yi.copy(this);let u=1/r,f=1/o,p=1/l;return yi.elements[0]*=u,yi.elements[1]*=u,yi.elements[2]*=u,yi.elements[4]*=f,yi.elements[5]*=f,yi.elements[6]*=f,yi.elements[8]*=p,yi.elements[9]*=p,yi.elements[10]*=p,a.setFromRotationMatrix(yi),n.x=r,n.y=o,n.z=l,this}makePerspective(e,a,n,i,s,r,o=oi,l=!1){let u=this.elements,f=2*s/(a-e),p=2*s/(n-i),c=(a+e)/(a-e),h=(n+i)/(n-i),x,_;if(l)x=s/(r-s),_=r*s/(r-s);else if(o===oi)x=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===au)x=-r/(r-s),_=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=c,u[12]=0,u[1]=0,u[5]=p,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,a,n,i,s,r,o=oi,l=!1){let u=this.elements,f=2/(a-e),p=2/(n-i),c=-(a+e)/(a-e),h=-(n+i)/(n-i),x,_;if(l)x=1/(r-s),_=r/(r-s);else if(o===oi)x=-2/(r-s),_=-(r+s)/(r-s);else if(o===au)x=-1/(r-s),_=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=0,u[12]=c,u[1]=0,u[5]=p,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=x,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<16;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<16;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e[a+9]=n[9],e[a+10]=n[10],e[a+11]=n[11],e[a+12]=n[12],e[a+13]=n[13],e[a+14]=n[14],e[a+15]=n[15],e}};jp.prototype.isMatrix4=!0;var Nt=jp,Gl=new O,yi=new Nt,kI=new O(0,0,0),VI=new O(1,1,1),mr=new O,Yh=new O,zn=new O,A1=new Nt,L1=new li,ui=class t{constructor(e=0,a=0,n=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,n,i=this._order){return this._x=e,this._y=a,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],u=i[5],f=i[9],p=i[2],c=i[6],h=i[10];switch(a){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(c,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ft(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,h),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,n){return A1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(A1,a,n)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return L1.setFromEuler(this),this.setFromQuaternion(L1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var nf=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qI=0,w1=new O,kl=new li,xs=new Nt,Zh=new O,Vc=new O,WI=new O,XI=new li,I1=new O(1,0,0),R1=new O(0,1,0),D1=new O(0,0,1),P1={type:"added"},YI={type:"removed"},Vl={type:"childadded",child:null},mv={type:"childremoved",child:null},Ha=class t extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qI++}),this.uuid=yu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new O,a=new ui,n=new li,i=new O(1,1,1);function s(){n.setFromEuler(a,!1)}function r(){a.setFromQuaternion(n,void 0,!1)}a._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Nt},normalMatrix:{value:new et}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return kl.setFromAxisAngle(e,a),this.quaternion.multiply(kl),this}rotateOnWorldAxis(e,a){return kl.setFromAxisAngle(e,a),this.quaternion.premultiply(kl),this}rotateX(e){return this.rotateOnAxis(I1,e)}rotateY(e){return this.rotateOnAxis(R1,e)}rotateZ(e){return this.rotateOnAxis(D1,e)}translateOnAxis(e,a){return w1.copy(e).applyQuaternion(this.quaternion),this.position.add(w1.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(I1,e)}translateY(e){return this.translateOnAxis(R1,e)}translateZ(e){return this.translateOnAxis(D1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(e,a,n){e.isVector3?Zh.copy(e):Zh.set(e,a,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Vc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(Vc,Zh,this.up):xs.lookAt(Zh,Vc,this.up),this.quaternion.setFromRotationMatrix(xs),i&&(xs.extractRotation(i.matrixWorld),kl.setFromRotationMatrix(xs),this.quaternion.premultiply(kl.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(P1),Vl.child=e,this.dispatchEvent(Vl),Vl.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(YI),mv.child=e,this.dispatchEvent(mv),mv.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xs.multiply(e.parent.matrixWorld)),e.applyMatrix4(xs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(P1),Vl.child=e,this.dispatchEvent(Vl),Vl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,a);if(r!==void 0)return r}}getObjectsByProperty(e,a,n=[]){this[e]===a&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,a,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vc,e,WI),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vc,XI,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverseVisible(e)}traverseAncestors(e){let a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let a=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=a-s[0]*a-s[4]*n-s[8]*i,s[13]+=n-s[1]*a-s[5]*n-s[9]*i,s[14]+=i-s[2]*a-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].updateMatrixWorld(e)}updateWorldMatrix(e,a,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),a===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let a=e===void 0||typeof e=="string",n={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){let p=l[u];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(a){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),f=r(e.images),p=r(e.shapes),c=r(e.skeletons),h=r(e.animations),x=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),c.length>0&&(n.skeletons=c),h.length>0&&(n.animations=h),x.length>0&&(n.nodes=x)}return n.object=i,n;function r(o){let l=[];for(let u in o){let f=o[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ha.DEFAULT_UP=new O(0,1,0);Ha.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ha.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=class extends Ha{constructor(){super(),this.isGroup=!0,this.type="Group"}},ZI={type:"move"},su=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let a=this._hand;if(a)for(let n of e.hand.values())this._getHandJoint(a,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,n){let i=null,s=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let _ of e.hand.values()){let g=a.getJointPose(_,n),d=this._getHandJoint(u,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],c=f.position.distanceTo(p.position),h=.02,x=.005;u.inputState.pinching&&c>h+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&c<=h-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=a.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=a.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ZI)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){let n=new Gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[a.jointName]=n,e.add(n)}return e.joints[a.jointName]}},BC={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},Kh={h:0,s:0,l:0};function gv(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*6*(2/3-a):t}var Ue=class{constructor(e,a,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,n)}set(e,a,n){if(a===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,a,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=Sa){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,a),this}setRGB(e,a,n,i=pt.workingColorSpace){return this.r=e,this.g=a,this.b=n,pt.colorSpaceToWorking(this,i),this}setHSL(e,a,n,i=pt.workingColorSpace){if(e=OI(e,1),a=ft(a,0,1),n=ft(n,0,1),a===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+a):n+a-n*a,r=2*n-s;this.r=gv(r,s,e+1/3),this.g=gv(r,s,e),this.b=gv(r,s,e-1/3)}return pt.colorSpaceToWorking(this,i),this}setStyle(e,a=Sa){function n(s){s!==void 0&&parseFloat(s)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,a);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,a);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,a);break;default:Ye("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,a);if(r===6)return this.setHex(parseInt(s,16),a);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=Sa){let n=BC[e.toLowerCase()];return n!==void 0?this.setHex(n,a):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=eu(e.r),this.g=eu(e.g),this.b=eu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sa){return pt.workingToColorSpace(tn.copy(this),e),Math.round(ft(tn.r*255,0,255))*65536+Math.round(ft(tn.g*255,0,255))*256+Math.round(ft(tn.b*255,0,255))}getHexString(e=Sa){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=pt.workingColorSpace){pt.workingToColorSpace(tn.copy(this),a);let n=tn.r,i=tn.g,s=tn.b,r=Math.max(n,i,s),o=Math.min(n,i,s),l,u,f=(o+r)/2;if(o===r)l=0,u=0;else{let p=r-o;switch(u=f<=.5?p/(r+o):p/(2-r-o),r){case n:l=(i-s)/p+(i<s?6:0);break;case i:l=(s-n)/p+2;break;case s:l=(n-i)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,a=pt.workingColorSpace){return pt.workingToColorSpace(tn.copy(this),a),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Sa){pt.workingToColorSpace(tn.copy(this),e);let a=tn.r,n=tn.g,i=tn.b;return e!==Sa?`color(${e} ${a.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,a,n){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+a,gr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,n){return this.r=e.r+(a.r-e.r)*n,this.g=e.g+(a.g-e.g)*n,this.b=e.b+(a.b-e.b)*n,this}lerpHSL(e,a){this.getHSL(gr),e.getHSL(Kh);let n=cv(gr.h,Kh.h,a),i=cv(gr.s,Kh.s,a),s=cv(gr.l,Kh.l,a);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let a=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*a+s[3]*n+s[6]*i,this.g=s[1]*a+s[4]*n+s[7]*i,this.b=s[2]*a+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ue;Ue.NAMES=BC;var sf=class t{constructor(e,a=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=a}clone(){return new t(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var go=class extends Ha{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),a.object.backgroundBlurriness=this.backgroundBlurriness,a.object.backgroundIntensity=this.backgroundIntensity,a.object.backgroundRotation=this.backgroundRotation.toArray(),a.object.environmentIntensity=this.environmentIntensity,a.object.environmentRotation=this.environmentRotation.toArray(),a}},Si=new O,vs=new O,xv=new O,ys=new O,ql=new O,Wl=new O,U1=new O,vv=new O,yv=new O,Sv=new O,_v=new na,Mv=new na,bv=new na,Sr=class t{constructor(e=new O,a=new O,n=new O){this.a=e,this.b=a,this.c=n}static getNormal(e,a,n,i){i.subVectors(n,a),Si.subVectors(e,a),i.cross(Si);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,a,n,i,s){Si.subVectors(i,a),vs.subVectors(n,a),xv.subVectors(e,a);let r=Si.dot(Si),o=Si.dot(vs),l=Si.dot(xv),u=vs.dot(vs),f=vs.dot(xv),p=r*u-o*o;if(p===0)return s.set(0,0,0),null;let c=1/p,h=(u*l-o*f)*c,x=(r*f-o*l)*c;return s.set(1-h-x,x,h)}static containsPoint(e,a,n,i){return this.getBarycoord(e,a,n,i,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(e,a,n,i,s,r,o,l){return this.getBarycoord(e,a,n,i,ys)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ys.x),l.addScaledVector(r,ys.y),l.addScaledVector(o,ys.z),l)}static getInterpolatedAttribute(e,a,n,i,s,r){return _v.setScalar(0),Mv.setScalar(0),bv.setScalar(0),_v.fromBufferAttribute(e,a),Mv.fromBufferAttribute(e,n),bv.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(_v,s.x),r.addScaledVector(Mv,s.y),r.addScaledVector(bv,s.z),r}static isFrontFacing(e,a,n,i){return Si.subVectors(n,a),vs.subVectors(e,a),Si.cross(vs).dot(i)<0}set(e,a,n){return this.a.copy(e),this.b.copy(a),this.c.copy(n),this}setFromPointsAndIndices(e,a,n,i){return this.a.copy(e[a]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,a,n,i){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Si.cross(vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return t.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,n,i,s){return t.getInterpolation(e,this.a,this.b,this.c,a,n,i,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){let n=this.a,i=this.b,s=this.c,r,o;ql.subVectors(i,n),Wl.subVectors(s,n),vv.subVectors(e,n);let l=ql.dot(vv),u=Wl.dot(vv);if(l<=0&&u<=0)return a.copy(n);yv.subVectors(e,i);let f=ql.dot(yv),p=Wl.dot(yv);if(f>=0&&p<=f)return a.copy(i);let c=l*p-f*u;if(c<=0&&l>=0&&f<=0&&l-f>0)return r=l/(l-f),a.copy(n).addScaledVector(ql,r);Sv.subVectors(e,s);let h=ql.dot(Sv),x=Wl.dot(Sv);if(x>=0&&h<=x)return a.copy(s);let _=h*u-l*x;if(_<=0&&u>=0&&x<=0)return o=u/(u-x),a.copy(n).addScaledVector(Wl,o);let g=f*x-h*p;if(g<=0&&p-f>=0&&h-x>=0)return U1.subVectors(s,i),o=(p-f)/(p-f+(h-x)),a.copy(i).addScaledVector(U1,o);let d=1/(g+_+c);return r=_*d,o=c*d,a.copy(n).addScaledVector(ql,r).addScaledVector(Wl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zi=class{constructor(e=new O(1/0,1/0,1/0),a=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a+=3)this.expandByPoint(_i.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,n=e.count;a<n;a++)this.expandByPoint(_i.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){let n=_i.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(a===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,_i):_i.fromBufferAttribute(s,r),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jh.copy(n.boundingBox)),Jh.applyMatrix4(e.matrixWorld),this.union(Jh)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,n;return e.normal.x>0?(a=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),a<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qc),Qh.subVectors(this.max,qc),Xl.subVectors(e.a,qc),Yl.subVectors(e.b,qc),Zl.subVectors(e.c,qc),xr.subVectors(Yl,Xl),vr.subVectors(Zl,Yl),uo.subVectors(Xl,Zl);let a=[0,-xr.z,xr.y,0,-vr.z,vr.y,0,-uo.z,uo.y,xr.z,0,-xr.x,vr.z,0,-vr.x,uo.z,0,-uo.x,-xr.y,xr.x,0,-vr.y,vr.x,0,-uo.y,uo.x,0];return!Tv(a,Xl,Yl,Zl,Qh)||(a=[1,0,0,0,1,0,0,0,1],!Tv(a,Xl,Yl,Zl,Qh))?!1:(jh.crossVectors(xr,vr),a=[jh.x,jh.y,jh.z],Tv(a,Xl,Yl,Zl,Qh))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ss=[new O,new O,new O,new O,new O,new O,new O,new O],_i=new O,Jh=new Zi,Xl=new O,Yl=new O,Zl=new O,xr=new O,vr=new O,uo=new O,qc=new O,Qh=new O,jh=new O,co=new O;function Tv(t,e,a,n,i){for(let s=0,r=t.length-3;s<=r;s+=3){co.fromArray(t,s);let o=i.x*Math.abs(co.x)+i.y*Math.abs(co.y)+i.z*Math.abs(co.z),l=e.dot(co),u=a.dot(co),f=n.dot(co);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>o)return!1}return!0}var ya=new O,$h=new ie,KI=0,Cn=class extends Yi{constructor(e,a,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:KI++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=n,this.usage=RC,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=e!==void 0?uy(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,a,n){e*=this.itemSize,n*=a.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=a.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,n=this.count;a<n;a++)$h.fromBufferAttribute(this,a),$h.applyMatrix3(e),this.setXY(a,$h.x,$h.y);else if(this.itemSize===3)for(let a=0,n=this.count;a<n;a++)ya.fromBufferAttribute(this,a),ya.applyMatrix3(e),this.setXYZ(a,ya.x,ya.y,ya.z);return this}applyMatrix4(e){for(let a=0,n=this.count;a<n;a++)ya.fromBufferAttribute(this,a),ya.applyMatrix4(e),this.setXYZ(a,ya.x,ya.y,ya.z);return this}applyNormalMatrix(e){for(let a=0,n=this.count;a<n;a++)ya.fromBufferAttribute(this,a),ya.applyNormalMatrix(e),this.setXYZ(a,ya.x,ya.y,ya.z);return this}transformDirection(e){for(let a=0,n=this.count;a<n;a++)ya.fromBufferAttribute(this,a),ya.transformDirection(e),this.setXYZ(a,ya.x,ya.y,ya.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let n=this.array[e*this.itemSize+a];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,a,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+a]=n,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=this._denormalize(a)),a}setX(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=this._denormalize(a)),a}setY(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=this._denormalize(a)),a}setZ(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=this._denormalize(a)),a}setW(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,n){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),n=this._normalize(n)),this.array[e+0]=a,this.array[e+1]=n,this}setXYZ(e,a,n,i){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,a,n,i,s){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let a=this._normalizationScale;return a!==void 0?Math.max(e/a,-1):BI(e,this.array)}_normalize(e){let a=this._normalizationScale;return a!==void 0?Math.round(e*a):FI(e,this.array)}};var rf=class extends Cn{constructor(e,a,n){super(new Uint16Array(e),a,n)}};var of=class extends Cn{constructor(e,a,n){super(new Uint32Array(e),a,n)}};var St=class extends Cn{constructor(e,a,n){super(new Float32Array(e),a,n)}},JI=new Zi,Wc=new O,Cv=new O,_r=class{constructor(e=new O,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){let n=this.center;a!==void 0?n.copy(a):JI.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){let n=this.center.distanceToSquared(e);return a.copy(e),n>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wc.subVectors(e,this.center);let a=Wc.lengthSq();if(a>this.radius*this.radius){let n=Math.sqrt(a),i=(n-this.radius)*.5;this.center.addScaledVector(Wc,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cv.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wc.copy(e.center).add(Cv)),this.expandByPoint(Wc.copy(e.center).sub(Cv))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},QI=0,ri=new Nt,Ev=new Ha,Kl=new O,Hn=new Zi,Xc=new Zi,Fa=new O,Aa=class t extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:QI++}),this.uuid=yu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(UI(e)?of:rf)(e,1):this.index=e,this}setIndirect(e,a=0){return this.indirect=e,this.indirectOffset=a,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,n=0){this.groups.push({start:e,count:a,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,a,n){return ri.makeTranslation(e,a,n),this.applyMatrix4(ri),this}scale(e,a,n){return ri.makeScale(e,a,n),this.applyMatrix4(ri),this}lookAt(e){return Ev.lookAt(e),Ev.updateMatrix(),this.applyMatrix4(Ev.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kl).negate(),this.translate(Kl.x,Kl.y,Kl.z),this}setFromPoints(e){let a=this.getAttribute("position");if(a===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,a.count);for(let i=0;i<n;i++){let s=e[i];a.setXYZ(i,s.x,s.y,s.z||0)}e.length>a.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let n=0,i=a.length;n<i;n++){let s=a[n];Hn.setFromBufferAttribute(s),this.morphTargetsRelative?(Fa.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(Fa),Fa.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(Fa)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _r);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),a)for(let s=0,r=a.length;s<r;s++){let o=a[s];Xc.setFromBufferAttribute(o),this.morphTargetsRelative?(Fa.addVectors(Hn.min,Xc.min),Hn.expandByPoint(Fa),Fa.addVectors(Hn.max,Xc.max),Hn.expandByPoint(Fa)):(Hn.expandByPoint(Xc.min),Hn.expandByPoint(Xc.max))}Hn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Fa.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Fa));if(a)for(let s=0,r=a.length;s<r;s++){let o=a[s],l=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)Fa.fromBufferAttribute(o,u),l&&(Kl.fromBufferAttribute(e,u),Fa.add(Kl)),i=Math.max(i,n.distanceToSquared(Fa))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=a.position,i=a.normal,s=a.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],u=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new O,l[w]=new O;let f=new O,p=new O,c=new O,h=new ie,x=new ie,_=new ie,g=new O,d=new O;function m(w,A,D){u[w]=u[A]=u[D]=1,f.fromBufferAttribute(n,w),p.fromBufferAttribute(n,A),c.fromBufferAttribute(n,D),h.fromBufferAttribute(s,w),x.fromBufferAttribute(s,A),_.fromBufferAttribute(s,D),p.sub(f),c.sub(f),x.sub(h),_.sub(h);let B=1/(x.x*_.y-_.x*x.y);isFinite(B)&&(g.copy(p).multiplyScalar(_.y).addScaledVector(c,-x.y).multiplyScalar(B),d.copy(c).multiplyScalar(x.x).addScaledVector(p,-_.x).multiplyScalar(B),o[w].add(g),o[A].add(g),o[D].add(g),l[w].add(d),l[A].add(d),l[D].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let w=0,A=S.length;w<A;++w){let D=S[w],B=D.start,W=D.count;for(let I=B,k=B+W;I<k;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new O,C=new O,E=new O,v=new O;function M(w){E.fromBufferAttribute(i,w),v.copy(E);let A=o[w];y.copy(A),y.sub(E.multiplyScalar(E.dot(A))).normalize(),C.crossVectors(v,A);let B=C.dot(l[w])<0?-1:1;r.setXYZW(w,y.x,y.y,y.z,B)}for(let w=0,A=n.count;w<A;++w)u[w]&&M(w);this._transformed=!0}computeVertexNormals(){let e=this.index,a=this.getAttribute("position");if(a!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==a.count)n=new Cn(new Float32Array(a.count*3),3),this.setAttribute("normal",n);else for(let c=0,h=n.count;c<h;c++)n.setXYZ(c,0,0,0);let i=new O,s=new O,r=new O,o=new O,l=new O,u=new O,f=new O,p=new O;if(e)for(let c=0,h=e.count;c<h;c+=3){let x=e.getX(c+0),_=e.getX(c+1),g=e.getX(c+2);i.fromBufferAttribute(a,x),s.fromBufferAttribute(a,_),r.fromBufferAttribute(a,g),f.subVectors(r,s),p.subVectors(i,s),f.cross(p),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),u.fromBufferAttribute(n,g),o.add(f),l.add(f),u.add(f),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let c=0,h=a.count;c<h;c+=3)i.fromBufferAttribute(a,c+0),s.fromBufferAttribute(a,c+1),r.fromBufferAttribute(a,c+2),f.subVectors(r,s),p.subVectors(i,s),f.cross(p),n.setXYZ(c+0,f.x,f.y,f.z),n.setXYZ(c+1,f.x,f.y,f.z),n.setXYZ(c+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let a=0,n=e.count;a<n;a++)Fa.fromBufferAttribute(e,a),Fa.normalize(),e.setXYZ(a,Fa.x,Fa.y,Fa.z)}toNonIndexed(){function e(o,l){let u=o.array,f=o.itemSize,p=o.normalized,c=new u.constructor(l.length*f),h=0,x=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?h=l[_]*o.data.stride+o.offset:h=l[_]*f;for(let d=0;d<f;d++)c[x++]=u[h++]}return new Cn(c,f,p)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new t,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],u=e(l,n);a.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let f=0,p=u.length;f<p;f++){let c=u[f],h=e(c,n);l.push(h)}a.morphAttributes[o]=l}a.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];a.addGroup(u.start,u.count,u.materialIndex)}return a}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],f=[];for(let p=0,c=u.length;p<c;p++){let h=u[p];f.push(h.toJSON(e.data))}f.length>0&&(i[l]=f,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let f=i[u];this.setAttribute(u,f.clone(a))}let s=e.morphAttributes;for(let u in s){let f=[],p=s[u];for(let c=0,h=p.length;c<h;c++)f.push(p[c].clone(a));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,f=r.length;u<f;u++){let p=r[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Av=new O,jI=new O,$I=new et,Mi=class{constructor(e=new O(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,n,i){return this.normal.set(e,a,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,n){let i=Av.subVectors(n,a).cross(jI.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a,n=!0){let i=e.delta(Av),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:a.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let a=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return a<0&&n>0||n<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){let n=a||$I.getNormalMatrix(e),i=this.coplanarPoint(Av).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},eR=0,Ts=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eR++}),this.uuid=yu(),this.name="",this.type="Material",this.blending=gu,this.side=Rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kv,this.blendDst=Jv,this.blendEquation=_o,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=tu,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=CC,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xp,this.stencilZFail=xp,this.stencilZPass=xp,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let a in e){let n=e[a];if(n===void 0){Ye(`Material: parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){Ye(`Material: '${a}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(a){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,a){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=a[e.map]||null),e.matcap!==void 0&&(this.matcap=a[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=a[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=a[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=a[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=a[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=a[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=a[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=a[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=a[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=a[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=a[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=a[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=a[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=a[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=a[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=a[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=a[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=a[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=a[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=a[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=a[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=a[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=a[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=a[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=a[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=a[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let a=e.clippingPlanes,n=null;if(a!==null){let i=a.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=a[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var _s=new O,Lv=new O,ep=new O,tp=new O,Rp=class{constructor(e=new O,a=new O(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_s)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);let n=a.dot(this.direction);return n<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let a=_s.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(_s.copy(this.origin).addScaledVector(this.direction,a),_s.distanceToSquared(e))}distanceSqToSegment(e,a,n,i){Lv.copy(e).add(a).multiplyScalar(.5),ep.copy(a).sub(e).normalize(),tp.copy(this.origin).sub(Lv);let s=e.distanceTo(a)*.5,r=-this.direction.dot(ep),o=tp.dot(this.direction),l=-tp.dot(ep),u=tp.lengthSq(),f=Math.abs(1-r*r),p,c,h,x;if(f>0)if(p=r*l-o,c=r*o-l,x=s*f,p>=0)if(c>=-x)if(c<=x){let _=1/f;p*=_,c*=_,h=p*(p+r*c+2*o)+c*(r*p+c+2*l)+u}else c=s,p=Math.max(0,-(r*c+o)),h=-p*p+c*(c+2*l)+u;else c=-s,p=Math.max(0,-(r*c+o)),h=-p*p+c*(c+2*l)+u;else c<=-x?(p=Math.max(0,-(-r*s+o)),c=p>0?-s:Math.min(Math.max(-s,-l),s),h=-p*p+c*(c+2*l)+u):c<=x?(p=0,c=Math.min(Math.max(-s,-l),s),h=c*(c+2*l)+u):(p=Math.max(0,-(r*s+o)),c=p>0?s:Math.min(Math.max(-s,-l),s),h=-p*p+c*(c+2*l)+u);else c=r>0?-s:s,p=Math.max(0,-(r*c+o)),h=-p*p+c*(c+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(Lv).addScaledVector(ep,c),h}intersectSphere(e,a){if(e.radius<0)return null;_s.subVectors(e.center,this.origin);let n=_s.dot(this.direction),i=_s.dot(_s)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,a):this.at(o,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/a;return n>=0?n:null}intersectPlane(e,a){let n=this.distanceToPlane(e);return n===null?null:this.at(n,a)}intersectsPlane(e){let a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let n,i,s,r,o,l,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,c=this.origin;return u>=0?(n=(e.min.x-c.x)*u,i=(e.max.x-c.x)*u):(n=(e.max.x-c.x)*u,i=(e.min.x-c.x)*u),f>=0?(s=(e.min.y-c.y)*f,r=(e.max.y-c.y)*f):(s=(e.max.y-c.y)*f,r=(e.min.y-c.y)*f),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),p>=0?(o=(e.min.z-c.z)*p,l=(e.max.z-c.z)*p):(o=(e.max.z-c.z)*p,l=(e.min.z-c.z)*p),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,a)}intersectsBox(e){return this.intersectBox(e,_s)!==null}intersectTriangle(e,a,n,i,s){let r=this.origin,o=this.direction,l=o.x,u=o.y,f=o.z,p=e.x-r.x,c=e.y-r.y,h=e.z-r.z,x=a.x-r.x,_=a.y-r.y,g=a.z-r.z,d=n.x-r.x,m=n.y-r.y,S=n.z-r.z,y=Math.abs(l),C=Math.abs(u),E=Math.abs(f),v,M,w,A,D,B,W,I,k,Y,V,se;if(y>=C&&y>=E?(w=l,B=p,k=x,se=d,l>=0?(v=u,M=f,A=c,D=h,W=_,I=g,Y=m,V=S):(v=f,M=u,A=h,D=c,W=g,I=_,Y=S,V=m)):C>=E?(w=u,B=c,k=_,se=m,u>=0?(v=f,M=l,A=h,D=p,W=g,I=x,Y=S,V=d):(v=l,M=f,A=p,D=h,W=x,I=g,Y=d,V=S)):(w=f,B=h,k=g,se=S,f>=0?(v=l,M=u,A=p,D=c,W=x,I=_,Y=d,V=m):(v=u,M=l,A=c,D=p,W=_,I=x,Y=m,V=d)),w===0)return null;let X=v/w,F=M/w,N=1/w,fe=A-X*B,Le=D-F*B,J=W-X*k,Te=I-F*k,Ie=Y-X*se,Ge=V-F*se,he=Ie*Te-Ge*J,Ne=fe*Ge-Le*Ie,bt=J*Le-Te*fe;if(i){if(he<0||Ne<0||bt<0)return null}else if((he<0||Ne<0||bt<0)&&(he>0||Ne>0||bt>0))return null;let ke=he+Ne+bt;if(ke===0)return null;let Qe=N*(he*B+Ne*k+bt*se);return(ke>0?Qe<0:Qe>0)?null:this.at(Qe/ke,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kn=class extends Ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=em,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},N1=new Nt,fo=new Rp,ap=new _r,O1=new O,np=new O,ip=new O,sp=new O,wv=new O,rp=new O,B1=new O,op=new O,we=class extends Ha{constructor(e=new Aa,a=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,a){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;a.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){rp.set(0,0,0);for(let l=0,u=s.length;l<u;l++){let f=o[l],p=s[l];f!==0&&(wv.fromBufferAttribute(p,e),r?rp.addScaledVector(wv,f):rp.addScaledVector(wv.sub(a),f))}a.add(rp)}return a}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,a){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ap.copy(n.boundingSphere),ap.applyMatrix4(s),fo.copy(e.ray).recast(e.near),!(ap.containsPoint(fo.origin)===!1&&(fo.intersectSphere(ap,O1)===null||fo.origin.distanceToSquared(O1)>(e.far-e.near)**2))&&(N1.copy(s).invert(),fo.copy(e.ray).applyMatrix4(N1),!(n.boundingBox!==null&&fo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,a,fo)))}_computeIntersections(e,a,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,p=s.attributes.normal,c=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,_=c.length;x<_;x++){let g=c[x],d=r[g.materialIndex],m=Math.max(g.start,h.start),S=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let y=m,C=S;y<C;y+=3){let E=o.getX(y),v=o.getX(y+1),M=o.getX(y+2);i=lp(this,d,e,n,u,f,p,E,v,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,a.push(i))}}else{let x=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let g=x,d=_;g<d;g+=3){let m=o.getX(g),S=o.getX(g+1),y=o.getX(g+2);i=lp(this,r,e,n,u,f,p,m,S,y),i&&(i.faceIndex=Math.floor(g/3),a.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,_=c.length;x<_;x++){let g=c[x],d=r[g.materialIndex],m=Math.max(g.start,h.start),S=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let y=m,C=S;y<C;y+=3){let E=y,v=y+1,M=y+2;i=lp(this,d,e,n,u,f,p,E,v,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,a.push(i))}}else{let x=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let g=x,d=_;g<d;g+=3){let m=g,S=g+1,y=g+2;i=lp(this,r,e,n,u,f,p,m,S,y),i&&(i.faceIndex=Math.floor(g/3),a.push(i))}}}};function tR(t,e,a,n,i,s,r,o){let l;if(e.side===Za?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,e.side===Rr,o),l===null)return null;op.copy(o),op.applyMatrix4(t.matrixWorld);let u=a.ray.origin.distanceTo(op);return u<a.near||u>a.far?null:{distance:u,point:op.clone(),object:t}}function lp(t,e,a,n,i,s,r,o,l,u){t.getVertexPosition(o,np),t.getVertexPosition(l,ip),t.getVertexPosition(u,sp);let f=tR(t,e,a,n,np,ip,sp,B1);if(f){let p=new O;Sr.getBarycoord(B1,np,ip,sp,p),i&&(f.uv=Sr.getInterpolatedAttribute(i,o,l,u,p,new ie)),s&&(f.uv1=Sr.getInterpolatedAttribute(s,o,l,u,p,new ie)),r&&(f.normal=Sr.getInterpolatedAttribute(r,o,l,u,p,new O),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let c={a:o,b:l,c:u,normal:new O,materialIndex:0};Sr.getNormal(np,ip,sp,c.normal),f.face=c,f.barycoord=p}return f}var lf=class extends gn{constructor(e=null,a=1,n=1,i,s,r,o,l,u=za,f=za,p,c){super(null,r,o,l,u,f,i,s,p,c),this.isDataTexture=!0,this.image={data:e,width:a,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var uf=class extends Cn{constructor(e,a,n,i=1){super(e,a,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jl=new Nt,F1=new Nt,up=[],z1=new Zi,aR=new Nt,Yc=new we,Zc=new _r,ci=class extends we{constructor(e,a,n){super(e,a),this.isInstancedMesh=!0,this.instanceMatrix=new uf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,aR)}computeBoundingBox(){let e=this.geometry,a=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<a;n++)this.getMatrixAt(n,Jl),z1.copy(e.boundingBox).applyMatrix4(Jl),this.boundingBox.union(z1)}computeBoundingSphere(){let e=this.geometry,a=this.count;this.boundingSphere===null&&(this.boundingSphere=new _r),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<a;n++)this.getMatrixAt(n,Jl),Zc.copy(e.boundingSphere).applyMatrix4(Jl),this.boundingSphere.union(Zc)}copy(e,a){return super.copy(e,a),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,a){return this.instanceColor===null?a.setRGB(1,1,1):a.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,a){return a.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,a){let n=a.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,a){let n=this.matrixWorld,i=this.count;if(Yc.geometry=this.geometry,Yc.material=this.material,Yc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zc.copy(this.boundingSphere),Zc.applyMatrix4(n),e.ray.intersectsSphere(Zc)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Jl),F1.multiplyMatrices(n,Jl),Yc.matrixWorld=F1,Yc.raycast(e,up);for(let r=0,o=up.length;r<o;r++){let l=up[r];l.instanceId=s,l.object=this,a.push(l)}up.length=0}}setColorAt(e,a){return this.instanceColor===null&&(this.instanceColor=new uf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),a.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,a){return a.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,a){let n=a.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new lf(new Float32Array(i*this.count),i,this.count,om,fi));let s=this.morphTexture.source.data.data,r=0;for(let u=0;u<n.length;u++)r+=n[u];let o=this.geometry.morphTargetsRelative?1:1-r,l=i*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ho=new _r,nR=new ie(.5,.5),cp=new O,Mr=class{constructor(e=new Mi,a=new Mi,n=new Mi,i=new Mi,s=new Mi,r=new Mi){this.planes=[e,a,n,i,s,r]}set(e,a,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(a),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let a=this.planes;for(let n=0;n<6;n++)a[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,a=oi,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],u=s[3],f=s[4],p=s[5],c=s[6],h=s[7],x=s[8],_=s[9],g=s[10],d=s[11],m=s[12],S=s[13],y=s[14],C=s[15];if(i[0].setComponents(u-r,h-f,d-x,C-m).normalize(),i[1].setComponents(u+r,h+f,d+x,C+m).normalize(),i[2].setComponents(u+o,h+p,d+_,C+S).normalize(),i[3].setComponents(u-o,h-p,d-_,C-S).normalize(),n)i[4].setComponents(l,c,g,y).normalize(),i[5].setComponents(u-l,h-c,d-g,C-y).normalize();else if(i[4].setComponents(u-l,h-c,d-g,C-y).normalize(),a===oi)i[5].setComponents(u+l,h+c,d+g,C+y).normalize();else if(a===au)i[5].setComponents(l,c,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ho.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),ho.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ho)}intersectsSprite(e){ho.center.set(0,0,0);let a=nR.distanceTo(e.center);return ho.radius=.7071067811865476+a,ho.applyMatrix4(e.matrixWorld),this.intersectsSphere(ho)}intersectsSphere(e){let a=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let a=this.planes;for(let n=0;n<6;n++){let i=a[n];if(cp.x=i.normal.x>0?e.max.x:e.min.x,cp.y=i.normal.y>0?e.max.y:e.min.y,cp.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(cp)<0)return!1}return!0}containsPoint(e){let a=this.planes;for(let n=0;n<6;n++)if(a[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},H1=new Nt,Dp=class t{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let a=e.cameras,n=this._frustums;for(let i=0;i<a.length;i++){let s=a[i];H1.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Mr),n[i].setFromProjectionMatrix(H1,s.coordinateSystem,s.reversedDepth)}return this._count=a.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsBox(e))return!0;return!1}containsPoint(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let a=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)a[i]===void 0&&(a[i]=new Mr),a[i].copy(n[i]);return this._count=e._count,this}clone(){return new t().copy(this)}};var cf=class extends gn{constructor(e=[],a=bo,n,i,s,r,o,l,u,f){super(e,a,n,i,s,r,o,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bi=class extends gn{constructor(e,a,n,i,s,r,o,l,u){super(e,a,n,i,s,r,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Cs=class extends gn{constructor(e,a,n=Ti,i,s,r,o=za,l=za,u,f=bs,p=1){if(f!==bs&&f!==Ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:a,depth:p};super(c,i,s,r,o,l,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new iu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let a=super.toJSON(e);return a.compareFunction=this.compareFunction,a}},ff=class extends Cs{constructor(e,a=Ti,n=bo,i,s,r=za,o=za,l,u=bs){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,a,n,i,s,r,o,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},df=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},la=class t extends Aa{constructor(e=1,a=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],u=[],f=[],p=[],c=0,h=0;x("z","y","x",-1,-1,n,a,e,r,s,0),x("z","y","x",1,-1,n,a,-e,r,s,1),x("x","z","y",1,1,e,n,a,i,r,2),x("x","z","y",1,-1,e,n,-a,i,r,3),x("x","y","z",1,-1,e,a,n,i,s,4),x("x","y","z",-1,-1,e,a,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(p,2));function x(_,g,d,m,S,y,C,E,v,M,w){let A=y/v,D=C/M,B=y/2,W=C/2,I=E/2,k=v+1,Y=M+1,V=0,se=0,X=new O;for(let F=0;F<Y;F++){let N=F*D-W;for(let fe=0;fe<k;fe++){let Le=fe*A-B;X[_]=Le*m,X[g]=N*S,X[d]=I,u.push(X.x,X.y,X.z),X[_]=0,X[g]=0,X[d]=E>0?1:-1,f.push(X.x,X.y,X.z),p.push(fe/v),p.push(1-F/M),V+=1}}for(let F=0;F<M;F++)for(let N=0;N<v;N++){let fe=c+N+k*F,Le=c+N+k*(F+1),J=c+(N+1)+k*(F+1),Te=c+(N+1)+k*F;l.push(fe,Le,Te),l.push(Le,J,Te),se+=6}o.addGroup(h,se,w),h+=se,c+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var xo=class t extends Aa{constructor(e=1,a=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:a,thetaStart:n,thetaLength:i},a=Math.max(3,a);let s=[],r=[],o=[],l=[],u=new O,f=new ie;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,c=3;p<=a;p++,c+=3){let h=n+p/a*i;u.x=e*Math.cos(h),u.y=e*Math.sin(h),r.push(u.x,u.y,u.z),o.push(0,0,1),f.x=(r[c]/e+1)/2,f.y=(r[c+1]/e+1)/2,l.push(f.x,f.y)}for(let p=1;p<=a;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(o,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.segments,e.thetaStart,e.thetaLength)}},br=class t extends Aa{constructor(e=1,a=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:a,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let u=this;i=Math.floor(i),s=Math.floor(s);let f=[],p=[],c=[],h=[],x=0,_=[],g=n/2,d=0;m(),r===!1&&(e>0&&S(!0),a>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new St(p,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(h,2));function m(){let y=new O,C=new O,E=0,v=(a-e)/n;for(let M=0;M<=s;M++){let w=[],A=M/s,D=A*(a-e)+e;for(let B=0;B<=i;B++){let W=B/i,I=W*l+o,k=Math.sin(I),Y=Math.cos(I);C.x=D*k,C.y=-A*n+g,C.z=D*Y,p.push(C.x,C.y,C.z),y.set(k,v,Y).normalize(),c.push(y.x,y.y,y.z),h.push(W,1-A),w.push(x++)}_.push(w)}for(let M=0;M<i;M++)for(let w=0;w<s;w++){let A=_[w][M],D=_[w+1][M],B=_[w+1][M+1],W=_[w][M+1];(e>0||w!==0)&&(f.push(A,D,W),E+=3),(a>0||w!==s-1)&&(f.push(D,B,W),E+=3)}u.addGroup(d,E,0),d+=E}function S(y){let C=x,E=new ie,v=new O,M=0,w=y===!0?e:a,A=y===!0?1:-1;for(let B=1;B<=i;B++)p.push(0,g*A,0),c.push(0,A,0),h.push(.5,.5),x++;let D=x;for(let B=0;B<=i;B++){let I=B/i*l+o,k=Math.cos(I),Y=Math.sin(I);v.x=w*Y,v.y=g*A,v.z=w*k,p.push(v.x,v.y,v.z),c.push(0,A,0),E.x=k*.5+.5,E.y=Y*.5*A+.5,h.push(E.x,E.y),x++}for(let B=0;B<i;B++){let W=C+B,I=D+B;y===!0?f.push(I,I+1,W):f.push(I+1,I,W),M+=3}u.addGroup(d,M,y===!0?1:2),d+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ru=class t extends br{constructor(e=1,a=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(0,e,a,n,i,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:a,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hf=class t extends Aa{constructor(e=[],a=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:a,radius:n,detail:i};let s=[],r=[];o(i),u(n),f(),this.setAttribute("position",new St(s,3)),this.setAttribute("normal",new St(s.slice(),3)),this.setAttribute("uv",new St(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(m){let S=new O,y=new O,C=new O;for(let E=0;E<a.length;E+=3)h(a[E+0],S),h(a[E+1],y),h(a[E+2],C),l(S,y,C,m)}function l(m,S,y,C){let E=C+1,v=[];for(let M=0;M<=E;M++){v[M]=[];let w=m.clone().lerp(y,M/E),A=S.clone().lerp(y,M/E),D=E-M;for(let B=0;B<=D;B++)B===0&&M===E?v[M][B]=w:v[M][B]=w.clone().lerp(A,B/D)}for(let M=0;M<E;M++)for(let w=0;w<2*(E-M)-1;w++){let A=Math.floor(w/2);w%2===0?(c(v[M][A+1]),c(v[M+1][A]),c(v[M][A])):(c(v[M][A+1]),c(v[M+1][A+1]),c(v[M+1][A]))}}function u(m){let S=new O;for(let y=0;y<s.length;y+=3)S.x=s[y+0],S.y=s[y+1],S.z=s[y+2],S.normalize().multiplyScalar(m),s[y+0]=S.x,s[y+1]=S.y,s[y+2]=S.z}function f(){let m=new O;for(let S=0;S<s.length;S+=3){m.x=s[S+0],m.y=s[S+1],m.z=s[S+2];let y=g(m)/2/Math.PI+.5,C=d(m)/Math.PI+.5;r.push(y,1-C)}x(),p()}function p(){for(let m=0;m<r.length;m+=6){let S=r[m+0],y=r[m+2],C=r[m+4],E=Math.max(S,y,C),v=Math.min(S,y,C);E>.9&&v<.1&&(S<.2&&(r[m+0]+=1),y<.2&&(r[m+2]+=1),C<.2&&(r[m+4]+=1))}}function c(m){s.push(m.x,m.y,m.z)}function h(m,S){let y=m*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function x(){let m=new O,S=new O,y=new O,C=new O,E=new ie,v=new ie,M=new ie;for(let w=0,A=0;w<s.length;w+=9,A+=6){m.set(s[w+0],s[w+1],s[w+2]),S.set(s[w+3],s[w+4],s[w+5]),y.set(s[w+6],s[w+7],s[w+8]),E.set(r[A+0],r[A+1]),v.set(r[A+2],r[A+3]),M.set(r[A+4],r[A+5]),C.copy(m).add(S).add(y).divideScalar(3);let D=g(C);_(E,A+0,m,D),_(v,A+2,S,D),_(M,A+4,y,D)}}function _(m,S,y,C){C<0&&m.x===1&&(r[S]=m.x-1),y.x===0&&y.z===0&&(r[S]=C/2/Math.PI+.5)}function g(m){return Math.atan2(m.z,-m.x)}function d(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.detail)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,a){let n=this.getUtoTmapping(e);return this.getPoint(n,a)}getPoints(e=5){let a=[];for(let n=0;n<=e;n++)a.push(this.getPoint(n/e));return a}getSpacedPoints(e=5){let a=[];for(let n=0;n<=e;n++)a.push(this.getPointAt(n/e));return a}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let a=[],n,i=this.getPoint(0),s=0;a.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),a.push(s),i=n;return this.cacheArcLengths=a,a}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,a=null){let n=this.getLengths(),i=0,s=n.length,r;a?r=a:r=e*n[s-1];let o=0,l=s-1,u;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),u=n[i]-r,u<0)o=i+1;else if(u>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);let f=n[i],c=n[i+1]-f,h=(r-f)/c;return(i+h)/(s-1)}getTangent(e,a){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),l=a||(r.isVector2?new ie:new O);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,a){let n=this.getUtoTmapping(e);return this.getTangent(n,a)}computeFrenetFrames(e,a=!1){let n=new O,i=[],s=[],r=[],o=new O,l=new Nt;for(let h=0;h<=e;h++){let x=h/e;i[h]=this.getTangentAt(x,new O)}s[0]=new O,r[0]=new O;let u=Number.MAX_VALUE,f=Math.abs(i[0].x),p=Math.abs(i[0].y),c=Math.abs(i[0].z);f<=u&&(u=f,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),c<=u&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),o.crossVectors(i[h-1],i[h]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ft(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(o,x))}r[h].crossVectors(i[h],s[h])}if(a===!0){let h=Math.acos(ft(s[0].dot(s[e]),-1,1));h/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(i[x],h*x)),r[x].crossVectors(i[x],s[x])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ou=class extends Vn{constructor(e=0,a=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=a,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,a=new ie){let n=a,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),c=l-this.aX,h=u-this.aY;l=c*f-h*p+this.aX,u=c*p+h*f+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pp=class extends ou{constructor(e,a,n,i,s,r){super(e,a,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function cy(){let t=0,e=0,a=0,n=0;function i(s,r,o,l){t=s,e=o,a=-3*s+3*r-2*o-l,n=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,u){i(r,o,u*(o-s),u*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,u,f,p){let c=(r-s)/u-(o-s)/(u+f)+(o-r)/f,h=(o-r)/f-(l-r)/(f+p)+(l-o)/p;c*=f,h*=f,i(r,o,c,h)},calc:function(s){let r=s*s,o=r*s;return t+e*s+a*r+n*o}}}var G1=new O,k1=new O,Iv=new cy,Rv=new cy,Dv=new cy,Up=class extends Vn{constructor(e=[],a=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=a,this.curveType=n,this.tension=i}getPoint(e,a=new O){let n=a,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let u,f;this.closed||o>0?u=i[(o-1)%s]:(k1.subVectors(i[0],i[1]).add(i[0]),u=k1);let p=i[o%s],c=i[(o+1)%s];if(this.closed||o+2<s?f=i[(o+2)%s]:(G1.subVectors(i[s-1],i[s-2]).add(i[s-1]),f=G1),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,x=Math.pow(u.distanceToSquared(p),h),_=Math.pow(p.distanceToSquared(c),h),g=Math.pow(c.distanceToSquared(f),h);_<1e-4&&(_=1),x<1e-4&&(x=_),g<1e-4&&(g=_),Iv.initNonuniformCatmullRom(u.x,p.x,c.x,f.x,x,_,g),Rv.initNonuniformCatmullRom(u.y,p.y,c.y,f.y,x,_,g),Dv.initNonuniformCatmullRom(u.z,p.z,c.z,f.z,x,_,g)}else this.curveType==="catmullrom"&&(Iv.initCatmullRom(u.x,p.x,c.x,f.x,this.tension),Rv.initCatmullRom(u.y,p.y,c.y,f.y,this.tension),Dv.initCatmullRom(u.z,p.z,c.z,f.z,this.tension));return n.set(Iv.calc(l),Rv.calc(l),Dv.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let i=e.points[a];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let a=0,n=this.points.length;a<n;a++){let i=this.points[a];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let i=e.points[a];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function V1(t,e,a,n,i){let s=(n-e)*.5,r=(i-a)*.5,o=t*t,l=t*o;return(2*a-2*n+s+r)*l+(-3*a+3*n-2*s-r)*o+s*t+a}function iR(t,e){let a=1-t;return a*a*e}function sR(t,e){return 2*(1-t)*t*e}function rR(t,e){return t*t*e}function Jc(t,e,a,n){return iR(t,e)+sR(t,a)+rR(t,n)}function oR(t,e){let a=1-t;return a*a*a*e}function lR(t,e){let a=1-t;return 3*a*a*t*e}function uR(t,e){return 3*(1-t)*t*t*e}function cR(t,e){return t*t*t*e}function Qc(t,e,a,n,i){return oR(t,e)+lR(t,a)+uR(t,n)+cR(t,i)}var pf=class extends Vn{constructor(e=new ie,a=new ie,n=new ie,i=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=a,this.v2=n,this.v3=i}getPoint(e,a=new ie){let n=a,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Qc(e,i.x,s.x,r.x,o.x),Qc(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Np=class extends Vn{constructor(e=new O,a=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=a,this.v2=n,this.v3=i}getPoint(e,a=new O){let n=a,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Qc(e,i.x,s.x,r.x,o.x),Qc(e,i.y,s.y,r.y,o.y),Qc(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mf=class extends Vn{constructor(e=new ie,a=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=a}getPoint(e,a=new ie){let n=a;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,a){return this.getPoint(e,a)}getTangent(e,a=new ie){return a.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,a){return this.getTangent(e,a)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Op=class extends Vn{constructor(e=new O,a=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=a}getPoint(e,a=new O){let n=a;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,a){return this.getPoint(e,a)}getTangent(e,a=new O){return a.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,a){return this.getTangent(e,a)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gf=class extends Vn{constructor(e=new ie,a=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=a,this.v2=n}getPoint(e,a=new ie){let n=a,i=this.v0,s=this.v1,r=this.v2;return n.set(Jc(e,i.x,s.x,r.x),Jc(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bp=class extends Vn{constructor(e=new O,a=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=a,this.v2=n}getPoint(e,a=new O){let n=a,i=this.v0,s=this.v1,r=this.v2;return n.set(Jc(e,i.x,s.x,r.x),Jc(e,i.y,s.y,r.y),Jc(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xf=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,a=new ie){let n=a,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,l=i[r===0?r:r-1],u=i[r],f=i[r>i.length-2?i.length-1:r+1],p=i[r>i.length-3?i.length-1:r+2];return n.set(V1(o,l.x,u.x,f.x,p.x),V1(o,l.y,u.y,f.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let i=e.points[a];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let a=0,n=this.points.length;a<n;a++){let i=this.points[a];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let i=e.points[a];this.points.push(new ie().fromArray(i))}return this}},Fv=Object.freeze({__proto__:null,ArcCurve:Pp,CatmullRomCurve3:Up,CubicBezierCurve:pf,CubicBezierCurve3:Np,EllipseCurve:ou,LineCurve:mf,LineCurve3:Op,QuadraticBezierCurve:gf,QuadraticBezierCurve3:Bp,SplineCurve:xf}),Fp=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),a=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(a)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fv[n](a,e))}return this}getPoint(e,a){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],l=o.getLength(),u=l===0?0:1-r/l;return o.getPointAt(u,a)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],a=0;for(let n=0,i=this.curves.length;n<i;n++)a+=this.curves[n].getLength(),e.push(a);return this.cacheLengths=e,e}getSpacedPoints(e=40){let a=[];for(let n=0;n<=e;n++)a.push(this.getPoint(n/e));return this.autoClose&&a.push(a[0]),a}getPoints(e=12){let a=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let u=0;u<l.length;u++){let f=l[u];n&&n.equals(f)||(a.push(f),n=f)}}return this.autoClose&&a.length>1&&!a[a.length-1].equals(a[0])&&a.push(a[0]),a}copy(e){super.copy(e),this.curves=[];for(let a=0,n=e.curves.length;a<n;a++){let i=e.curves[a];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let a=0,n=this.curves.length;a<n;a++){let i=this.curves[a];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let a=0,n=e.curves.length;a<n;a++){let i=e.curves[a];this.curves.push(new Fv[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},vf=class extends Fp{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let a=1,n=e.length;a<n;a++)this.lineTo(e[a].x,e[a].y);return this}moveTo(e,a){return this.currentPoint.set(e,a),this}lineTo(e,a){let n=new mf(this.currentPoint.clone(),new ie(e,a));return this.curves.push(n),this.currentPoint.set(e,a),this}quadraticCurveTo(e,a,n,i){let s=new gf(this.currentPoint.clone(),new ie(e,a),new ie(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,a,n,i,s,r){let o=new pf(this.currentPoint.clone(),new ie(e,a),new ie(n,i),new ie(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let a=[this.currentPoint.clone()].concat(e),n=new xf(a);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,a,n,i,s,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,a+l,n,i,s,r),this}absarc(e,a,n,i,s,r){return this.absellipse(e,a,n,n,i,s,r),this}ellipse(e,a,n,i,s,r,o,l){let u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+u,a+f,n,i,s,r,o,l),this}absellipse(e,a,n,i,s,r,o,l){let u=new ou(e,a,n,i,s,r,o,l);if(this.curves.length>0){let p=u.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(u);let f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vo=class extends vf{constructor(e){super(e),this.uuid=yu(),this.type="Shape",this.holes=[]}getPointsHoles(e){let a=[];for(let n=0,i=this.holes.length;n<i;n++)a[n]=this.holes[n].getPoints(e);return a}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let a=0,n=e.holes.length;a<n;a++){let i=e.holes[a];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let a=0,n=this.holes.length;a<n;a++){let i=this.holes[a];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let a=0,n=e.holes.length;a<n;a++){let i=e.holes[a];this.holes.push(new vf().fromJSON(i))}return this}};function fR(t,e,a=2){let n=e&&e.length,i=n?e[0]*a:t.length,s=FC(t,0,i,a,!0),r=[];if(!s||s.next===s.prev)return r;let o,l,u;if(n&&(s=gR(t,e,s,a)),t.length>80*a){o=t[0],l=t[1];let f=o,p=l;for(let c=a;c<i;c+=a){let h=t[c],x=t[c+1];h<o&&(o=h),x<l&&(l=x),h>f&&(f=h),x>p&&(p=x)}u=Math.max(f-o,p-l),u=u!==0?32767/u:0}return yf(s,r,a,o,l,u,0),r}function FC(t,e,a,n,i){let s;if(i===AR(t,e,a,n)>0)for(let r=e;r<a;r+=n)s=q1(r/n|0,t[r],t[r+1],s);else for(let r=a-n;r>=e;r-=n)s=q1(r/n|0,t[r],t[r+1],s);return s&&lu(s,s.next)&&(_f(s),s=s.next),s}function yo(t,e){if(!t)return t;e||(e=t);let a=t,n;do if(n=!1,!a.steiner&&(lu(a,a.next)||oa(a.prev,a,a.next)===0)){if(_f(a),a=e=a.prev,a===a.next)break;n=!0}else a=a.next;while(n||a!==e);return e}function yf(t,e,a,n,i,s,r){if(!t)return;!r&&s&&_R(t,n,i,s);let o=t;for(;t.prev!==t.next;){let l=t.prev,u=t.next;if(s?hR(t,n,i,s):dR(t)){e.push(l.i,t.i,u.i),_f(t),t=u.next,o=u.next;continue}if(t=u,t===o){r?r===1?(t=pR(yo(t),e),yf(t,e,a,n,i,s,2)):r===2&&mR(t,e,a,n,i,s):yf(yo(t),e,a,n,i,s,1);break}}}function dR(t){let e=t.prev,a=t,n=t.next;if(oa(e,a,n)>=0)return!1;let i=e.x,s=a.x,r=n.x,o=e.y,l=a.y,u=n.y,f=Math.min(i,s,r),p=Math.min(o,l,u),c=Math.max(i,s,r),h=Math.max(o,l,u),x=n.next;for(;x!==e;){if(x.x>=f&&x.x<=c&&x.y>=p&&x.y<=h&&Kc(i,o,s,l,r,u,x.x,x.y)&&oa(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function hR(t,e,a,n){let i=t.prev,s=t,r=t.next;if(oa(i,s,r)>=0)return!1;let o=i.x,l=s.x,u=r.x,f=i.y,p=s.y,c=r.y,h=Math.min(o,l,u),x=Math.min(f,p,c),_=Math.max(o,l,u),g=Math.max(f,p,c),d=zv(h,x,e,a,n),m=zv(_,g,e,a,n),S=t.prevZ,y=t.nextZ;for(;S&&S.z>=d&&y&&y.z<=m;){if(S.x>=h&&S.x<=_&&S.y>=x&&S.y<=g&&S!==i&&S!==r&&Kc(o,f,l,p,u,c,S.x,S.y)&&oa(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=h&&y.x<=_&&y.y>=x&&y.y<=g&&y!==i&&y!==r&&Kc(o,f,l,p,u,c,y.x,y.y)&&oa(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=d;){if(S.x>=h&&S.x<=_&&S.y>=x&&S.y<=g&&S!==i&&S!==r&&Kc(o,f,l,p,u,c,S.x,S.y)&&oa(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=m;){if(y.x>=h&&y.x<=_&&y.y>=x&&y.y<=g&&y!==i&&y!==r&&Kc(o,f,l,p,u,c,y.x,y.y)&&oa(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function pR(t,e){let a=t;do{let n=a.prev,i=a.next.next;!lu(n,i)&&HC(n,a,a.next,i)&&Sf(n,i)&&Sf(i,n)&&(e.push(n.i,a.i,i.i),_f(a),_f(a.next),a=t=i),a=a.next}while(a!==t);return yo(a)}function mR(t,e,a,n,i,s){let r=t;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&TR(r,o)){let l=GC(r,o);r=yo(r,r.next),l=yo(l,l.next),yf(r,e,a,n,i,s,0),yf(l,e,a,n,i,s,0);return}o=o.next}r=r.next}while(r!==t)}function gR(t,e,a,n){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*n,l=s<r-1?e[s+1]*n:t.length,u=FC(t,o,l,n,!1);u===u.next&&(u.steiner=!0),i.push(bR(u))}i.sort(xR);for(let s=0;s<i.length;s++)a=vR(i[s],a);return a}function xR(t,e){let a=t.x-e.x;if(a===0&&(a=t.y-e.y,a===0)){let n=(t.next.y-t.y)/(t.next.x-t.x),i=(e.next.y-e.y)/(e.next.x-e.x);a=n-i}return a}function vR(t,e){let a=yR(t,e);if(!a)return e;let n=GC(a,t);return yo(n,n.next),yo(a,a.next)}function yR(t,e){let a=e,n=t.x,i=t.y,s=-1/0,r;if(lu(t,a))return a;do{if(lu(t,a.next))return a.next;if(i<=a.y&&i>=a.next.y&&a.next.y!==a.y){let p=a.x+(i-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(p<=n&&p>s&&(s=p,r=a.x<a.next.x?a:a.next,p===n))return r}a=a.next}while(a!==e);if(!r)return null;let o=r,l=r.x,u=r.y,f=1/0;a=r;do{if(n>=a.x&&a.x>=l&&n!==a.x&&zC(i<u?n:s,i,l,u,i<u?s:n,i,a.x,a.y)){let p=Math.abs(i-a.y)/(n-a.x);Sf(a,t)&&(p<f||p===f&&(a.x>r.x||a.x===r.x&&SR(r,a)))&&(r=a,f=p)}a=a.next}while(a!==o);return r}function SR(t,e){return oa(t.prev,t,e.prev)<0&&oa(e.next,t,t.next)<0}function _R(t,e,a,n){let i=t;do i.z===0&&(i.z=zv(i.x,i.y,e,a,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==t);i.prevZ.nextZ=null,i.prevZ=null,MR(i)}function MR(t){let e,a=1;do{let n=t,i;t=null;let s=null;for(e=0;n;){e++;let r=n,o=0;for(let u=0;u<a&&(o++,r=r.nextZ,!!r);u++);let l=a;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,o--):(i=r,r=r.nextZ,l--),s?s.nextZ=i:t=i,i.prevZ=s,s=i;n=r}s.nextZ=null,a*=2}while(e>1);return t}function zv(t,e,a,n,i){return t=(t-a)*i|0,e=(e-n)*i|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function bR(t){let e=t,a=t;do(e.x<a.x||e.x===a.x&&e.y<a.y)&&(a=e),e=e.next;while(e!==t);return a}function zC(t,e,a,n,i,s,r,o){return(i-r)*(e-o)>=(t-r)*(s-o)&&(t-r)*(n-o)>=(a-r)*(e-o)&&(a-r)*(s-o)>=(i-r)*(n-o)}function Kc(t,e,a,n,i,s,r,o){return!(t===r&&e===o)&&zC(t,e,a,n,i,s,r,o)}function TR(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!CR(t,e)&&(Sf(t,e)&&Sf(e,t)&&ER(t,e)&&(oa(t.prev,t,e.prev)||oa(t,e.prev,e))||lu(t,e)&&oa(t.prev,t,t.next)>0&&oa(e.prev,e,e.next)>0)}function oa(t,e,a){return(e.y-t.y)*(a.x-e.x)-(e.x-t.x)*(a.y-e.y)}function lu(t,e){return t.x===e.x&&t.y===e.y}function HC(t,e,a,n){let i=dp(oa(t,e,a)),s=dp(oa(t,e,n)),r=dp(oa(a,n,t)),o=dp(oa(a,n,e));return!!(i!==s&&r!==o||i===0&&fp(t,a,e)||s===0&&fp(t,n,e)||r===0&&fp(a,t,n)||o===0&&fp(a,e,n))}function fp(t,e,a){return e.x<=Math.max(t.x,a.x)&&e.x>=Math.min(t.x,a.x)&&e.y<=Math.max(t.y,a.y)&&e.y>=Math.min(t.y,a.y)}function dp(t){return t>0?1:t<0?-1:0}function CR(t,e){let a=t;do{if(a.i!==t.i&&a.next.i!==t.i&&a.i!==e.i&&a.next.i!==e.i&&HC(a,a.next,t,e))return!0;a=a.next}while(a!==t);return!1}function Sf(t,e){return oa(t.prev,t,t.next)<0?oa(t,e,t.next)>=0&&oa(t,t.prev,e)>=0:oa(t,e,t.prev)<0||oa(t,t.next,e)<0}function ER(t,e){let a=t,n=!1,i=(t.x+e.x)/2,s=(t.y+e.y)/2;do a.y>s!=a.next.y>s&&a.next.y!==a.y&&i<(a.next.x-a.x)*(s-a.y)/(a.next.y-a.y)+a.x&&(n=!n),a=a.next;while(a!==t);return n}function GC(t,e){let a=Hv(t.i,t.x,t.y),n=Hv(e.i,e.x,e.y),i=t.next,s=e.prev;return t.next=e,e.prev=t,a.next=i,i.prev=a,n.next=a,a.prev=n,s.next=n,n.prev=s,n}function q1(t,e,a,n){let i=Hv(t,e,a);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function _f(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Hv(t,e,a){return{i:t,x:e,y:a,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function AR(t,e,a,n){let i=0;for(let s=e,r=a-n;s<a;s+=n)i+=(t[r]-t[s])*(t[s+1]+t[r+1]),r=s;return i}var Gv=class{static triangulate(e,a,n=2){return fR(e,a,n)}},po=class t{static area(e){let a=e.length,n=0;for(let i=a-1,s=0;s<a;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,a){let n=[],i=[],s=[];W1(e),X1(n,e);let r=e.length;a.forEach(W1);for(let l=0;l<a.length;l++)i.push(r),r+=a[l].length,X1(n,a[l]);let o=Gv.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function W1(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function X1(t,e){for(let a=0;a<e.length;a++)t.push(e[a].x),t.push(e[a].y)}var uu=class t extends Aa{constructor(e=new vo([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),a={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:a},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];r(u)}this.setAttribute("position",new St(i,3)),this.setAttribute("uv",new St(s,2)),this.computeVertexNormals();function r(o){let l=[],u=a.curveSegments!==void 0?a.curveSegments:12,f=a.steps!==void 0?a.steps:1,p=a.depth!==void 0?a.depth:1,c=a.bevelEnabled!==void 0?a.bevelEnabled:!0,h=a.bevelThickness!==void 0?a.bevelThickness:.2,x=a.bevelSize!==void 0?a.bevelSize:h-.1,_=a.bevelOffset!==void 0?a.bevelOffset:0,g=a.bevelSegments!==void 0?a.bevelSegments:3,d=a.extrudePath,m=a.UVGenerator!==void 0?a.UVGenerator:LR,S,y=!1,C,E,v,M;if(d){S=d.getSpacedPoints(f),y=!0,c=!1;let ee=d.isCatmullRomCurve3?d.closed:!1;C=d.computeFrenetFrames(f,ee),E=new O,v=new O,M=new O}c||(g=0,h=0,x=0,_=0);let w=o.extractPoints(u),A=w.shape,D=w.holes;if(!po.isClockWise(A)){A=A.reverse();for(let ee=0,oe=D.length;ee<oe;ee++){let le=D[ee];po.isClockWise(le)&&(D[ee]=le.reverse())}}function W(ee){let le=10000000000000001e-36,_e=ee[0];for(let ne=1;ne<=ee.length;ne++){let We=ne%ee.length,Be=ee[We],Oe=Be.x-_e.x,Ze=Be.y-_e.y,dt=Oe*Oe+Ze*Ze,P=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(_e.x),Math.abs(_e.y)),yt=le*P*P;if(dt<=yt){ee.splice(We,1),ne--;continue}_e=Be}}W(A),D.forEach(W);let I=D.length,k=A;for(let ee=0;ee<I;ee++){let oe=D[ee];A=A.concat(oe)}function Y(ee,oe,le){return oe||Je("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(oe,le)}let V=A.length;function se(ee,oe,le){let _e,ne,We,Be=ee.x-oe.x,Oe=ee.y-oe.y,Ze=le.x-ee.x,dt=le.y-ee.y,P=Be*Be+Oe*Oe,yt=Be*dt-Oe*Ze;if(Math.abs(yt)>Number.EPSILON){let at=Math.sqrt(P),Rt=Math.sqrt(Ze*Ze+dt*dt),Me=oe.x-Oe/at,Kt=oe.y+Be/at,Ve=le.x-dt/Rt,Xe=le.y+Ze/Rt,L=((Ve-Me)*dt-(Xe-Kt)*Ze)/(Be*dt-Oe*Ze);_e=Me+Be*L-ee.x,ne=Kt+Oe*L-ee.y;let b=_e*_e+ne*ne;if(b<=2)return new ie(_e,ne);We=Math.sqrt(b/2)}else{let at=!1;Be>Number.EPSILON?Ze>Number.EPSILON&&(at=!0):Be<-Number.EPSILON?Ze<-Number.EPSILON&&(at=!0):Math.sign(Oe)===Math.sign(dt)&&(at=!0),at?(_e=-Oe,ne=Be,We=Math.sqrt(P)):(_e=Be,ne=Oe,We=Math.sqrt(P/2))}return new ie(_e/We,ne/We)}let X=[];for(let ee=0,oe=k.length,le=oe-1,_e=ee+1;ee<oe;ee++,le++,_e++)le===oe&&(le=0),_e===oe&&(_e=0),X[ee]=se(k[ee],k[le],k[_e]);let F=[],N,fe=X.concat();for(let ee=0,oe=I;ee<oe;ee++){let le=D[ee];N=[];for(let _e=0,ne=le.length,We=ne-1,Be=_e+1;_e<ne;_e++,We++,Be++)We===ne&&(We=0),Be===ne&&(Be=0),N[_e]=se(le[_e],le[We],le[Be]);F.push(N),fe=fe.concat(N)}let Le;if(g===0)Le=po.triangulateShape(k,D);else{let ee=[],oe=[];for(let le=0;le<g;le++){let _e=le/g,ne=h*Math.cos(_e*Math.PI/2),We=x*Math.sin(_e*Math.PI/2)+_;for(let Be=0,Oe=k.length;Be<Oe;Be++){let Ze=Y(k[Be],X[Be],We);Ne(Ze.x,Ze.y,-ne),_e===0&&ee.push(Ze)}for(let Be=0,Oe=I;Be<Oe;Be++){let Ze=D[Be];N=F[Be];let dt=[];for(let P=0,yt=Ze.length;P<yt;P++){let at=Y(Ze[P],N[P],We);Ne(at.x,at.y,-ne),_e===0&&dt.push(at)}_e===0&&oe.push(dt)}}Le=po.triangulateShape(ee,oe)}let J=Le.length,Te=x+_;for(let ee=0;ee<V;ee++){let oe=c?Y(A[ee],fe[ee],Te):A[ee];y?(v.copy(C.normals[0]).multiplyScalar(oe.x),E.copy(C.binormals[0]).multiplyScalar(oe.y),M.copy(S[0]).add(v).add(E),Ne(M.x,M.y,M.z)):Ne(oe.x,oe.y,0)}for(let ee=1;ee<=f;ee++)for(let oe=0;oe<V;oe++){let le=c?Y(A[oe],fe[oe],Te):A[oe];y?(v.copy(C.normals[ee]).multiplyScalar(le.x),E.copy(C.binormals[ee]).multiplyScalar(le.y),M.copy(S[ee]).add(v).add(E),Ne(M.x,M.y,M.z)):Ne(le.x,le.y,p/f*ee)}for(let ee=g-1;ee>=0;ee--){let oe=ee/g,le=h*Math.cos(oe*Math.PI/2),_e=x*Math.sin(oe*Math.PI/2)+_;for(let ne=0,We=k.length;ne<We;ne++){let Be=Y(k[ne],X[ne],_e);Ne(Be.x,Be.y,p+le)}for(let ne=0,We=D.length;ne<We;ne++){let Be=D[ne];N=F[ne];for(let Oe=0,Ze=Be.length;Oe<Ze;Oe++){let dt=Y(Be[Oe],N[Oe],_e);y?Ne(dt.x,dt.y+S[f-1].y,S[f-1].x+le):Ne(dt.x,dt.y,p+le)}}}Ie(),Ge();function Ie(){let ee=i.length/3;if(c){let oe=0,le=V*oe;for(let _e=0;_e<J;_e++){let ne=Le[_e];bt(ne[2]+le,ne[1]+le,ne[0]+le)}oe=f+g*2,le=V*oe;for(let _e=0;_e<J;_e++){let ne=Le[_e];bt(ne[0]+le,ne[1]+le,ne[2]+le)}}else{for(let oe=0;oe<J;oe++){let le=Le[oe];bt(le[2],le[1],le[0])}for(let oe=0;oe<J;oe++){let le=Le[oe];bt(le[0]+V*f,le[1]+V*f,le[2]+V*f)}}n.addGroup(ee,i.length/3-ee,0)}function Ge(){let ee=i.length/3,oe=0;he(k,oe),oe+=k.length;for(let le=0,_e=D.length;le<_e;le++){let ne=D[le];he(ne,oe),oe+=ne.length}n.addGroup(ee,i.length/3-ee,1)}function he(ee,oe){let le=ee.length;for(;--le>=0;){let _e=le,ne=le-1;ne<0&&(ne=ee.length-1);for(let We=0,Be=f+g*2;We<Be;We++){let Oe=V*We,Ze=V*(We+1),dt=oe+_e+Oe,P=oe+ne+Oe,yt=oe+ne+Ze,at=oe+_e+Ze;ke(dt,P,yt,at)}}}function Ne(ee,oe,le){l.push(ee),l.push(oe),l.push(le)}function bt(ee,oe,le){Qe(ee),Qe(oe),Qe(le);let _e=i.length/3,ne=m.generateTopUV(n,i,_e-3,_e-2,_e-1);tt(ne[0]),tt(ne[1]),tt(ne[2])}function ke(ee,oe,le,_e){Qe(ee),Qe(oe),Qe(_e),Qe(oe),Qe(le),Qe(_e);let ne=i.length/3,We=m.generateSideWallUV(n,i,ne-6,ne-3,ne-2,ne-1);tt(We[0]),tt(We[1]),tt(We[3]),tt(We[1]),tt(We[2]),tt(We[3])}function Qe(ee){i.push(l[ee*3+0]),i.push(l[ee*3+1]),i.push(l[ee*3+2])}function tt(ee){s.push(ee.x),s.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),a=this.parameters.shapes,n=this.parameters.options;return wR(a,n,e)}static fromJSON(e,a){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=a[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Fv[i.type]().fromJSON(i)),new t(n,e.options)}},LR={generateTopUV:function(t,e,a,n,i){let s=e[a*3],r=e[a*3+1],o=e[n*3],l=e[n*3+1],u=e[i*3],f=e[i*3+1];return[new ie(s,r),new ie(o,l),new ie(u,f)]},generateSideWallUV:function(t,e,a,n,i,s){let r=e[a*3],o=e[a*3+1],l=e[a*3+2],u=e[n*3],f=e[n*3+1],p=e[n*3+2],c=e[i*3],h=e[i*3+1],x=e[i*3+2],_=e[s*3],g=e[s*3+1],d=e[s*3+2];return Math.abs(o-f)<Math.abs(r-u)?[new ie(r,1-l),new ie(u,1-p),new ie(c,1-x),new ie(_,1-d)]:[new ie(o,1-l),new ie(f,1-p),new ie(h,1-x),new ie(g,1-d)]}};function wR(t,e,a){if(a.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){let s=t[n];a.shapes.push(s.uuid)}else a.shapes.push(t.uuid);return a.options=Object.assign({},e),e.extrudePath!==void 0&&(a.options.extrudePath=e.extrudePath.toJSON()),a}var Mf=class t extends hf{constructor(e=1,a=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,a),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:a}}static fromJSON(e){return new t(e.radius,e.detail)}},bf=class t extends Aa{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],a=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:a,phiStart:n,phiLength:i},a=Math.floor(a),i=ft(i,0,Math.PI*2);let s=[],r=[],o=[],l=[],u=[],f=1/a,p=new O,c=new ie,h=new O,x=new O,_=new O,g=0,d=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:g=e[m+1].x-e[m].x,d=e[m+1].y-e[m].y,h.x=d*1,h.y=-g,h.z=d*0,_.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[m+1].x-e[m].x,d=e[m+1].y-e[m].y,h.x=d*1,h.y=-g,h.z=d*0,x.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),l.push(h.x,h.y,h.z),_.copy(x)}for(let m=0;m<=a;m++){let S=n+m*f*i,y=Math.sin(S),C=Math.cos(S);for(let E=0;E<=e.length-1;E++){p.x=e[E].x*y,p.y=e[E].y,p.z=e[E].x*C,r.push(p.x,p.y,p.z),c.x=m/a,c.y=E/(e.length-1),o.push(c.x,c.y);let v=l[3*E+0]*y,M=l[3*E+1],w=l[3*E+0]*C;u.push(v,M,w)}}for(let m=0;m<a;m++)for(let S=0;S<e.length-1;S++){let y=S+m*e.length,C=y,E=y+e.length,v=y+e.length+1,M=y+1;s.push(C,E,M),s.push(v,M,E)}this.setIndex(s),this.setAttribute("position",new St(r,3)),this.setAttribute("uv",new St(o,2)),this.setAttribute("normal",new St(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.points,e.segments,e.phiStart,e.phiLength)}},Tr=class t extends hf{constructor(e=1,a=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,a),this.type="OctahedronGeometry",this.parameters={radius:e,detail:a}}static fromJSON(e){return new t(e.radius,e.detail)}},Cr=class t extends Aa{constructor(e=1,a=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:n,heightSegments:i};let s=e/2,r=a/2,o=Math.floor(n),l=Math.floor(i),u=o+1,f=l+1,p=e/o,c=a/l,h=[],x=[],_=[],g=[];for(let d=0;d<f;d++){let m=d*c-r;for(let S=0;S<u;S++){let y=S*p-s;x.push(y,-m,0),_.push(0,0,1),g.push(S/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let m=0;m<o;m++){let S=m+u*d,y=m+u*(d+1),C=m+1+u*(d+1),E=m+1+u*d;h.push(S,y,E),h.push(y,C,E)}this.setIndex(h),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var cu=class t extends Aa{constructor(e=1,a=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:a,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},a=Math.max(3,Math.floor(a)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),u=0,f=[],p=new O,c=new O,h=[],x=[],_=[],g=[];for(let d=0;d<=n;d++){let m=[],S=d/n,y=r+S*o,C=e*Math.cos(y),E=Math.sqrt(e*e-C*C),v=0;d===0&&r===0?v=.5/a:d===n&&l===Math.PI&&(v=-.5/a);for(let M=0;M<=a;M++){let w=M/a,A=i+w*s;p.x=-E*Math.cos(A),p.y=C,p.z=E*Math.sin(A),x.push(p.x,p.y,p.z),c.copy(p).normalize(),_.push(c.x,c.y,c.z),g.push(w+v,1-S),m.push(u++)}f.push(m)}for(let d=0;d<n;d++)for(let m=0;m<a;m++){let S=f[d][m+1],y=f[d][m],C=f[d+1][m],E=f[d+1][m+1];(d!==0||r>0)&&h.push(S,y,E),(d!==n-1||l<Math.PI)&&h.push(y,C,E)}this.setIndex(h),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qn=class t extends Aa{constructor(e=1,a=.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:a,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],u=[],f=[],p=[],c=new O,h=new O,x=new O;for(let _=0;_<=n;_++){let g=r+_/n*o;for(let d=0;d<=i;d++){let m=d/i*s;h.x=(e+a*Math.cos(g))*Math.cos(m),h.y=(e+a*Math.cos(g))*Math.sin(m),h.z=a*Math.sin(g),u.push(h.x,h.y,h.z),c.x=e*Math.cos(m),c.y=e*Math.sin(m),x.subVectors(h,c).normalize(),f.push(x.x,x.y,x.z),p.push(d/i),p.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=i;g++){let d=(i+1)*_+g-1,m=(i+1)*(_-1)+g-1,S=(i+1)*(_-1)+g,y=(i+1)*_+g;l.push(d,m,y),l.push(m,S,y)}this.setIndex(l),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Co(t){let e={};for(let a in t){e[a]={};for(let n in t[a]){let i=t[a][n];if(Y1(i))i.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][n]=null):e[a][n]=i.clone();else if(Array.isArray(i))if(Y1(i[0])){let s=[];for(let r=0,o=i.length;r<o;r++)s[r]=i[r].clone();e[a][n]=s}else e[a][n]=i.slice();else e[a][n]=i}}return e}function rn(t){let e={};for(let a=0;a<t.length;a++){let n=Co(t[a]);for(let i in n)e[i]=n[i]}return e}function Y1(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function IR(t){let e=[];for(let a=0;a<t.length;a++)e.push(t[a].clone());return e}function fy(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Is={clone:Co,merge:rn},RR=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,DR=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ia=class extends Ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=RR,this.fragmentShader=DR,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Co(e.uniforms),this.uniformsGroups=IR(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?a.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?a.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?a.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?a.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?a.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?a.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?a.uniforms[i]={type:"m4",value:r.toArray()}:a.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(a.extensions=n),a}fromJSON(e,a){if(super.fromJSON(e,a),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=a[i.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(i.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new na().fromArray(i.value);break;case"m3":this.uniforms[n].value=new et().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Nt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fu=class extends ia{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nn=class extends Ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qf,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Er=class extends nn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(a){this.ior=(1+.4*a)/(1-.4*a)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Tf=class extends Ts{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qf,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=em,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zp=class extends Ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bC,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hp=class extends Ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ql(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function hp(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var Ar=class{constructor(e,a,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new a.constructor(n),this.sampleValues=a,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let a=this.parameterPositions,n=this._cachedIndex,i=a[n],s=a[n-1];e:{t:{let r;a:{n:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break n;return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=a[++n],e<i)break t}r=a.length;break a}if(!(e>=s)){let o=a[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=a[--n-1],e>=s)break t}r=n,n=0;break a}break e}for(;n<r;){let o=n+r>>>1;e<a[o]?r=o:n=o+1}if(i=a[n],s=a[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let a=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)a[r]=n[s+r];return a}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gp=class extends Ar{constructor(e,a,n,i){super(e,a,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nv,endingEnd:Nv}}intervalChanged_(e,a,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ov:s=e,o=2*a-n;break;case Bv:s=i.length-2,o=a+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ov:r=e,l=2*n-a;break;case Bv:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=a}let u=(n-a)*.5,f=this.valueSize;this._weightPrev=u/(a-o),this._weightNext=u/(l-n),this._offsetPrev=s*f,this._offsetNext=r*f}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=this._offsetPrev,p=this._offsetNext,c=this._weightPrev,h=this._weightNext,x=(n-a)/(i-a),_=x*x,g=_*x,d=-c*g+2*c*_-c*x,m=(1+c)*g+(-1.5-2*c)*_+(-.5+c)*x+1,S=(-1-h)*g+(1.5+h)*_+.5*x,y=h*g-h*_;for(let C=0;C!==o;++C)s[C]=d*r[f+C]+m*r[u+C]+S*r[l+C]+y*r[p+C];return s}},kp=class extends Ar{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=(n-a)/(i-a),p=1-f;for(let c=0;c!==o;++c)s[c]=r[u+c]*p+r[l+c]*f;return s}},Vp=class extends Ar{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},qp=class extends Ar{interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let x=(n-a)/(i-a),_=1-x;for(let g=0;g!==o;++g)s[g]=r[u+g]*_+r[l+g]*x;return s}let c=o*2,h=e-1;for(let x=0;x!==o;++x){let _=r[u+x],g=r[l+x],d=h*c+x*2,m=p[d],S=p[d+1],y=e*c+x*2,C=f[y],E=f[y+1],v=UR(n,a,m,C,i);s[x]=kC(v,_,S,E,g)}return s}};function kC(t,e,a,n,i){let s=1-t;return s*s*s*e+3*s*s*t*a+3*s*t*t*n+t*t*t*i}function PR(t,e,a,n,i){let s=1-t;return 3*s*s*(a-e)+6*s*t*(n-a)+3*t*t*(i-n)}function UR(t,e,a,n,i){let s=(t-e)/(i-e);for(let r=0;r<8;r++){let o=kC(s,e,a,n,i)-t;if(Math.abs(o)<1e-10)break;let l=PR(s,e,a,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Wn=class{constructor(e,a,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(a===void 0||a.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ql(a,this.TimeBufferType),this.values=Ql(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let a=e.constructor,n;if(a.toJSON!==this.toJSON)n=a.toJSON(e);else{n={name:e.name,times:Ql(e.times,Array),values:Ql(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),hp(e.settings)&&(n.settings={inTangents:Ql(e.settings.inTangents,Array),outTangents:Ql(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let a=new qp(this.times,this.values,this.getValueSize(),e);return this.settings&&(a.inTangents=this.settings.inTangents,a.outTangents=this.settings.outTangents),a}setInterpolation(e){let a;switch(e){case jc:a=this.InterpolantFactoryMethodDiscrete;break;case Ep:a=this.InterpolantFactoryMethodLinear;break;case gp:a=this.InterpolantFactoryMethodSmooth;break;case Uv:a=this.InterpolantFactoryMethodBezier;break}if(a===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=a,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jc;case this.InterpolantFactoryMethodLinear:return Ep;case this.InterpolantFactoryMethodSmooth:return gp;case this.InterpolantFactoryMethodBezier:return Uv}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]+=e;hp(this.settings)&&(Z1(this.settings.inTangents,e),Z1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]*=e;hp(this.settings)&&(K1(this.settings.inTangents,e),K1(this.settings.outTangents,e))}return this}trim(e,a){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>a;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,a=this.getValueSize();a-Math.floor(a)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Je("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&NI(i))for(let o=0,l=i.length;o!==l;++o){let u=i[o];if(isNaN(u)){Je("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),a=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===gp,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,u=e[o],f=e[o+1];if(u!==f&&(o!==1||u!==e[0]))if(i)l=!0;else{let p=o*n,c=p-n,h=p+n;for(let x=0;x!==n;++x){let _=a[p+x];if(_!==a[c+x]||_!==a[h+x]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let p=o*n,c=r*n;for(let h=0;h!==n;++h)a[c+h]=a[p+h]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,u=0;u!==n;++u)a[l+u]=a[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=a.slice(0,r*n)):(this.times=e,this.values=a),this}clone(){let e=this.times.slice(),a=this.values.slice(),n=this.constructor,i=new n(this.name,e,a);return i.createInterpolant=this.createInterpolant,hp(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Z1(t,e){for(let a=0,n=t.length;a!==n;a+=2)t[a]+=e}function K1(t,e){for(let a=0,n=t.length;a!==n;a+=2)t[a]*=e}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Ep;var Lr=class extends Wn{constructor(e,a,n){super(e,a,n)}};Lr.prototype.ValueTypeName="bool";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=jc;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wp=class extends Wn{constructor(e,a,n,i){super(e,a,n,i)}};Wp.prototype.ValueTypeName="color";var Xp=class extends Wn{constructor(e,a,n,i){super(e,a,n,i)}};Xp.prototype.ValueTypeName="number";var Yp=class extends Ar{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-a)/(i-a),u=e*o;for(let f=u+o;u!==f;u+=4)li.slerpFlat(s,0,r,u-o,r,u,l);return s}},Cf=class extends Wn{constructor(e,a,n,i){super(e,a,n,i)}InterpolantFactoryMethodLinear(e){return new Yp(this.times,this.values,this.getValueSize(),e)}};Cf.prototype.ValueTypeName="quaternion";Cf.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends Wn{constructor(e,a,n){super(e,a,n)}};wr.prototype.ValueTypeName="string";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=jc;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zp=class extends Wn{constructor(e,a,n,i){super(e,a,n,i)}};Zp.prototype.ValueTypeName="vector";var Kp=class{constructor(e,a,n){let i=this,s=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=a,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,s===!1&&i.onStart!==void 0&&i.onStart(f,r,o),s=!0},this.itemEnd=function(f){r++,i.onProgress!==void 0&&i.onProgress(f,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);return p!==-1&&u.splice(p,2),this},this.getHandler=function(f){for(let p=0,c=u.length;p<c;p+=2){let h=u[p],x=u[p+1];if(h.global&&(h.lastIndex=0),h.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},VC=new Kp,Jp=class{constructor(e){this.manager=e!==void 0?e:VC,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,a){let n=this;return new Promise(function(i,s){n.load(e,i,a,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Jp.DEFAULT_MATERIAL_NAME="__DEFAULT";var du=class extends Ha{static registerNode(e){this.prototype._lightNode=e}constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=a}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,a}},Ef=class extends du{constructor(e,a,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ha.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(a)}copy(e,a){return super.copy(e,a),this.groundColor.copy(e.groundColor),this}toJSON(e){let a=super.toJSON(e);return a.object.groundColor=this.groundColor.getHex(),a}},Pv=new Nt,J1=new O,Q1=new O,Af=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new na(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let a=this.camera;J1.setFromMatrixPosition(e.matrixWorld),a.position.copy(J1),Q1.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(Q1),a.updateMatrixWorld(),this._updateMatrix(a,this.matrix,this._frustum)}_updateMatrix(e,a,n,i){Pv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Pv,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,u=i?i.y/s.y:0;e.coordinateSystem===au||e.reversedDepth?a.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):a.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),a.multiply(Pv)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pp=new O,mp=new li,Wi=new O,Lf=class extends Ha{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pp,mp,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pp,mp,Wi.set(1,1,1)).invert()}updateWorldMatrix(e,a,n=!1){super.updateWorldMatrix(e,a,n),this.matrixWorld.decompose(pp,mp,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pp,mp,Wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yr=new O,j1=new ie,$1=new ie,an=class extends Lf{constructor(e=50,a=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let a=.5*this.getFilmHeight()/e;this.fov=Ap*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uv*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ap*2*Math.atan(Math.tan(uv*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,n){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,a){return this.getViewBounds(e,j1,$1),a.subVectors($1,j1)}setViewOffset(e,a,n,i,s,r){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,a=e*Math.tan(uv*.5*this.fov)/this.zoom,n=2*a,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*i/l,a-=r.offsetY*n/u,i*=r.width/l,n*=r.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,a,a-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}};var kv=class extends Af{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},Ir=class extends du{constructor(e,a,n=0,i=2){super(e,a),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new kv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,a){return super.copy(e,a),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let a=super.toJSON(e);return a.object.distance=this.distance,a.object.decay=this.decay,a.object.shadow=this.shadow.toJSON(),a}},So=class extends Lf{constructor(e=-1,a=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+a,l=i-a;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}},Vv=class extends Af{constructor(){super(new So(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hu=class extends du{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ha.DEFAULT_UP),this.updateMatrix(),this.target=new Ha,this.shadow=new Vv}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let a=super.toJSON(e);return a.object.shadow=this.shadow.toJSON(),a.object.target=this.target.uuid,a}};var jl=-90,$l=1,pu=class extends Ha{constructor(e,a,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new an(jl,$l,e,a);i.layers=this.layers,this.add(i);let s=new an(jl,$l,e,a);s.layers=this.layers,this.add(s);let r=new an(jl,$l,e,a);r.layers=this.layers,this.add(r);let o=new an(jl,$l,e,a);o.layers=this.layers,this.add(o);let l=new an(jl,$l,e,a);l.layers=this.layers,this.add(l);let u=new an(jl,$l,e,a);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,a=this.children.concat(),[n,i,s,r,o,l]=a;for(let u of a)this.remove(u);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===au)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of a)this.add(u),u.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,u,f]=this.children,p=e.getRenderTarget(),c=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(a,s),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(a,r),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(a,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(a,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(a,u),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(a,f),e.setRenderTarget(p,c,h),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Qp=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},wf=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=NR.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function NR(){this._document.hidden===!1&&this.reset()}var dy="\\[\\]\\.:\\/",OR=new RegExp("["+dy+"]","g"),hy="[^"+dy+"]",BR="[^"+dy.replace("\\.","")+"]",FR=/((?:WC+[\/:])*)/.source.replace("WC",hy),zR=/(WCOD+)?/.source.replace("WCOD",BR),HR=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hy),GR=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hy),kR=new RegExp("^"+FR+zR+HR+GR+"$"),VR=["material","materials","bones","map"],qv=class{constructor(e,a,n){let i=n||Qt.parseTrackName(a);this._targetGroup=e,this._bindings=e.subscribe_(a,i)}getValue(e,a){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,a)}setValue(e,a){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,a)}bind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].bind()}unbind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].unbind()}},Qt=class t{constructor(e,a,n){this.path=a,this.parsedPath=n||t.parseTrackName(a),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,a,n){return e&&e.isAnimationObjectGroup?new t.Composite(e,a,n):new t(e,a,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(OR,"")}static parseTrackName(e){let a=kR.exec(e);if(a===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);VR.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,a){if(a===void 0||a===""||a==="."||a===-1||a===e.name||a===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(a);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===a||o.uuid===a)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,a){e[a]=this.targetObject[this.propertyName]}_getValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[a++]=n[i]}_getValue_arrayElement(e,a){e[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,a){this.resolvedProperty.toArray(e,a)}_setValue_direct(e,a){this.targetObject[this.propertyName]=e[a]}_setValue_direct_setNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++]}_setValue_array_setNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,a){this.resolvedProperty[this.propertyIndex]=e[a]}_setValue_arrayElement_setNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,a){this.resolvedProperty.fromArray(e,a)}_setValue_fromArray_setNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,a){this.bind(),this.getValue(e,a)}_setValue_unbound(e,a){this.bind(),this.setValue(e,a)}bind(){let e=this.node,a=this.parsedPath,n=a.objectName,i=a.propertyName,s=a.propertyIndex;if(e||(e=t.findNode(this.rootNode,a.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=a.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===u){u=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[i];if(r===void 0){let u=a.nodeName;Je("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=qv;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BN=new Float32Array(1);var yy=class yy{constructor(e,a,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,a,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,a=0){for(let n=0;n<4;n++)this.elements[n]=e[n+a];return this}set(e,a,n,i){let s=this.elements;return s[0]=e,s[2]=a,s[1]=n,s[3]=i,this}};yy.prototype.isMatrix2=!0;var Wv=yy;function py(t,e,a,n){let i=qR(n);switch(a){case ay:return t*e;case om:return t*e/i.components*i.byteLength;case lm:return t*e/i.components*i.byteLength;case Dr:return t*e*2/i.components*i.byteLength;case um:return t*e*2/i.components*i.byteLength;case ny:return t*e*3/i.components*i.byteLength;case Ci:return t*e*4/i.components*i.byteLength;case cm:return t*e*4/i.components*i.byteLength;case Ff:case zf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Hf:case Gf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case dm:case pm:return Math.max(t,16)*Math.max(e,8)/4;case fm:case hm:return Math.max(t,8)*Math.max(e,8)/2;case mm:case gm:case vm:case ym:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case xm:case kf:case Sm:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case _m:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Mm:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case bm:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Tm:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Cm:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Em:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Am:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Lm:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case wm:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Im:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Rm:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Dm:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Pm:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Um:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Nm:case Om:case Bm:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Fm:case zm:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Vf:case Hm:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function qR(t){switch(t){case En:case jv:return{byteLength:1,components:1};case vu:case $v:case Ka:return{byteLength:2,components:1};case sm:case rm:return{byteLength:2,components:4};case Ti:case im:case fi:return{byteLength:4,components:1};case ey:case ty:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function fE(){let t=null,e=!1,a=null,n=null;function i(s,r){n=t.requestAnimationFrame(i),a(s,r)}return{start:function(){e!==!0&&a!==null&&t!==null&&(n=t.requestAnimationFrame(i),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){a=s},setContext:function(s){t=s}}}function XR(t){let e=new WeakMap;function a(o,l){let u=o.array,f=o.usage,p=u.byteLength,c=t.createBuffer();t.bindBuffer(l,c),t.bufferData(l,u,f),o.onUploadCallback();let h;if(u instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=t.SHORT;else if(u instanceof Uint32Array)h=t.UNSIGNED_INT;else if(u instanceof Int32Array)h=t.INT;else if(u instanceof Int8Array)h=t.BYTE;else if(u instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,u){let f=l.array,p=l.updateRanges;if(t.bindBuffer(u,o),p.length===0)t.bufferSubData(u,0,f);else{p.sort((h,x)=>h.start-x.start);let c=0;for(let h=1;h<p.length;h++){let x=p[c],_=p[h];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++c,p[c]=_)}p.length=c+1;for(let h=0,x=p.length;h<x;h++){let _=p[h];t.bufferSubData(u,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,a(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:i,remove:s,update:r}}var YR=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZR=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,KR=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,JR=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QR=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jR=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$R=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,e2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,a2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,r2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,o2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,l2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,u2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,h2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,p2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,m2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,g2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,x2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,v2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M2="gl_FragColor = linearToOutputTexel( gl_FragColor );",b2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,C2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,E2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,A2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,w2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,U2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,F2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,z2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,q2=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,W2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,X2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Y2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z2=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,K2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,a3=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r3=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l3=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,u3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,f3=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,d3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,m3=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,g3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_3=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,M3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L3=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,w3=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,I3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,R3=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,D3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P3=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,U3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N3=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,O3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z3=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,H3=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,G3=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,k3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,V3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,q3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,W3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y3=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K3=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$3=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,eD=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,tD=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,aD=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nD=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iD=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sD=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rD=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,oD=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lD=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uD=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cD=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,fD=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dD=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,hD=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,pD=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mD=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gD=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,xD=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vD=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yD=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,SD=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_D=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,MD=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bD=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,TD=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,CD=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ut={alphahash_fragment:YR,alphahash_pars_fragment:ZR,alphamap_fragment:KR,alphamap_pars_fragment:JR,alphatest_fragment:QR,alphatest_pars_fragment:jR,aomap_fragment:$R,aomap_pars_fragment:e2,batching_pars_vertex:t2,batching_vertex:a2,begin_vertex:n2,beginnormal_vertex:i2,bsdfs:s2,iridescence_fragment:r2,bumpmap_pars_fragment:o2,clipping_planes_fragment:l2,clipping_planes_pars_fragment:u2,clipping_planes_pars_vertex:c2,clipping_planes_vertex:f2,color_fragment:d2,color_pars_fragment:h2,color_pars_vertex:p2,color_vertex:m2,common:g2,defaultnormal_vertex:x2,displacementmap_pars_vertex:v2,displacementmap_vertex:y2,emissivemap_fragment:S2,emissivemap_pars_fragment:_2,colorspace_fragment:M2,colorspace_pars_fragment:b2,envmap_fragment:T2,envmap_common_pars_fragment:C2,envmap_pars_fragment:E2,envmap_pars_vertex:A2,envmap_physical_pars_fragment:F2,envmap_vertex:L2,fog_vertex:w2,fog_pars_vertex:I2,fog_fragment:R2,fog_pars_fragment:D2,gradientmap_pars_fragment:P2,lightmap_pars_fragment:U2,lights_lambert_fragment:N2,lights_lambert_pars_fragment:O2,lights_pars_begin:B2,lights_toon_fragment:z2,lights_toon_pars_fragment:H2,lights_phong_fragment:G2,lights_phong_pars_fragment:k2,lights_physical_fragment:V2,lights_physical_pars_fragment:q2,lights_fragment_begin:W2,lights_fragment_maps:X2,lights_fragment_end:Y2,lightprobes_pars_fragment:Z2,logdepthbuf_fragment:K2,logdepthbuf_pars_fragment:J2,logdepthbuf_pars_vertex:Q2,logdepthbuf_vertex:j2,map_fragment:$2,map_pars_fragment:e3,map_particle_fragment:t3,map_particle_pars_fragment:a3,metalnessmap_fragment:n3,metalnessmap_pars_fragment:i3,morphinstance_vertex:s3,morphcolor_vertex:r3,morphnormal_vertex:o3,morphtarget_pars_vertex:l3,morphtarget_vertex:u3,normal_fragment_begin:c3,normal_fragment_maps:f3,normal_pars_fragment:d3,normal_pars_vertex:h3,normal_vertex:p3,normalmap_pars_fragment:m3,clearcoat_normal_fragment_begin:g3,clearcoat_normal_fragment_maps:x3,clearcoat_pars_fragment:v3,iridescence_pars_fragment:y3,opaque_fragment:S3,packing:_3,premultiplied_alpha_fragment:M3,project_vertex:b3,dithering_fragment:T3,dithering_pars_fragment:C3,roughnessmap_fragment:E3,roughnessmap_pars_fragment:A3,shadowmap_pars_fragment:L3,shadowmap_pars_vertex:w3,shadowmap_vertex:I3,shadowmask_pars_fragment:R3,skinbase_vertex:D3,skinning_pars_vertex:P3,skinning_vertex:U3,skinnormal_vertex:N3,specularmap_fragment:O3,specularmap_pars_fragment:B3,tonemapping_fragment:F3,tonemapping_pars_fragment:z3,transmission_fragment:H3,transmission_pars_fragment:G3,uv_pars_fragment:k3,uv_pars_vertex:V3,uv_vertex:q3,worldpos_vertex:W3,background_vert:X3,background_frag:Y3,backgroundCube_vert:Z3,backgroundCube_frag:K3,cube_vert:J3,cube_frag:Q3,depth_vert:j3,depth_frag:$3,distance_vert:eD,distance_frag:tD,equirect_vert:aD,equirect_frag:nD,linedashed_vert:iD,linedashed_frag:sD,meshbasic_vert:rD,meshbasic_frag:oD,meshlambert_vert:lD,meshlambert_frag:uD,meshmatcap_vert:cD,meshmatcap_frag:fD,meshnormal_vert:dD,meshnormal_frag:hD,meshphong_vert:pD,meshphong_frag:mD,meshphysical_vert:gD,meshphysical_frag:xD,meshtoon_vert:vD,meshtoon_frag:yD,points_vert:SD,points_frag:_D,shadow_vert:MD,shadow_frag:bD,sprite_vert:TD,sprite_frag:CD},Ae={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Qi={basic:{uniforms:rn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:rn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:rn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:rn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:rn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:rn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:rn([Ae.points,Ae.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:rn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:rn([Ae.common,Ae.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:rn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:rn([Ae.sprite,Ae.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:rn([Ae.common,Ae.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:rn([Ae.lights,Ae.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Qi.physical={uniforms:rn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Gm={r:0,b:0,g:0},ED=new Nt,dE=new et;dE.set(-1,0,0,0,1,0,0,0,1);function AD(t,e,a,n,i,s){let r=new Ue(0),o=i===!0?0:1,l,u,f=null,p=0,c=null;function h(m){let S=m.isScene===!0?m.background:null;if(S&&S.isTexture){let y=m.backgroundBlurriness>0;S=e.get(S,y)}return S}function x(m){let S=!1,y=h(m);y===null?g(r,o):y&&y.isColor&&(g(y,1),S=!0);let C=t.xr.getEnvironmentBlendMode();C==="additive"?a.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,s),(t.autoClear||S)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function _(m,S){let y=h(S);y&&y.isCubeTexture?(u===void 0&&(u=new we(new la(1,1,1),new ia({name:"BackgroundCubeMaterial",uniforms:Co(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Za,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ED.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(dE),u.material.toneMapped=pt.getTransfer(y.colorSpace)!==Lt,(f!==y||p!==y.version||c!==t.toneMapping)&&(u.material.needsUpdate=!0,f=y,p=y.version,c=t.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new we(new Cr(2,2),new ia({name:"BackgroundMaterial",uniforms:Co(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=pt.getTransfer(y.colorSpace)!==Lt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||p!==y.version||c!==t.toneMapping)&&(l.material.needsUpdate=!0,f=y,p=y.version,c=t.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,S){m.getRGB(Gm,fy(t)),a.buffers.color.setClear(Gm.r,Gm.g,Gm.b,S,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,S=1){r.set(m),o=S,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:x,addToRenderList:_,dispose:d}}function LD(t,e){let a=t.getParameter(t.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,r=!1;function o(D,B,W,I,k){let Y=!1,V=p(D,I,W,B);s!==V&&(s=V,u(s.object)),Y=h(D,I,W,k),Y&&x(D,I,W,k),k!==null&&e.update(k,t.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,y(D,B,W,I),k!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return t.createVertexArray()}function u(D){return t.bindVertexArray(D)}function f(D){return t.deleteVertexArray(D)}function p(D,B,W,I){let k=I.wireframe===!0,Y=n[B.id];Y===void 0&&(Y={},n[B.id]=Y);let V=D.isInstancedMesh===!0?D.id:0,se=Y[V];se===void 0&&(se={},Y[V]=se);let X=se[W.id];X===void 0&&(X={},se[W.id]=X);let F=X[k];return F===void 0&&(F=c(l()),X[k]=F),F}function c(D){let B=[],W=[],I=[];for(let k=0;k<a;k++)B[k]=0,W[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:W,attributeDivisors:I,object:D,attributes:{},index:null}}function h(D,B,W,I){let k=s.attributes,Y=B.attributes,V=0,se=W.getAttributes();for(let X in se)if(se[X].location>=0){let N=k[X],fe=Y[X];if(fe===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(fe=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(fe=D.instanceColor)),N===void 0||N.attribute!==fe||fe&&N.data!==fe.data)return!0;V++}return s.attributesNum!==V||s.index!==I}function x(D,B,W,I){let k={},Y=B.attributes,V=0,se=W.getAttributes();for(let X in se)if(se[X].location>=0){let N=Y[X];N===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(N=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(N=D.instanceColor));let fe={};fe.attribute=N,N&&N.data&&(fe.data=N.data),k[X]=fe,V++}s.attributes=k,s.attributesNum=V,s.index=I}function _(){let D=s.newAttributes;for(let B=0,W=D.length;B<W;B++)D[B]=0}function g(D){d(D,0)}function d(D,B){let W=s.newAttributes,I=s.enabledAttributes,k=s.attributeDivisors;W[D]=1,I[D]===0&&(t.enableVertexAttribArray(D),I[D]=1),k[D]!==B&&(t.vertexAttribDivisor(D,B),k[D]=B)}function m(){let D=s.newAttributes,B=s.enabledAttributes;for(let W=0,I=B.length;W<I;W++)B[W]!==D[W]&&(t.disableVertexAttribArray(W),B[W]=0)}function S(D,B,W,I,k,Y,V){V===!0?t.vertexAttribIPointer(D,B,W,k,Y):t.vertexAttribPointer(D,B,W,I,k,Y)}function y(D,B,W,I){_();let k=I.attributes,Y=W.getAttributes(),V=B.defaultAttributeValues;for(let se in Y){let X=Y[se];if(X.location>=0){let F=k[se];if(F===void 0&&(se==="instanceMatrix"&&D.instanceMatrix&&(F=D.instanceMatrix),se==="instanceColor"&&D.instanceColor&&(F=D.instanceColor)),F!==void 0){let N=F.normalized,fe=F.itemSize,Le=e.get(F);if(Le===void 0)continue;let J=Le.buffer,Te=Le.type,Ie=Le.bytesPerElement,Ge=Te===t.INT||Te===t.UNSIGNED_INT||F.gpuType===im;if(F.isInterleavedBufferAttribute){let he=F.data,Ne=he.isInterleavedBuffer===!0?he.stride:he.itemSize,bt=F.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let ke=0;ke<X.locationSize;ke++)d(X.location+ke,he.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ke=0;ke<X.locationSize;ke++)g(X.location+ke);t.bindBuffer(t.ARRAY_BUFFER,J);for(let ke=0;ke<X.locationSize;ke++)S(X.location+ke,fe/X.locationSize,Te,N,Ne*Ie,(bt+fe/X.locationSize*ke)*Ie,Ge)}else{if(F.isInstancedBufferAttribute){for(let he=0;he<X.locationSize;he++)d(X.location+he,F.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let he=0;he<X.locationSize;he++)g(X.location+he);t.bindBuffer(t.ARRAY_BUFFER,J);for(let he=0;he<X.locationSize;he++)S(X.location+he,fe/X.locationSize,Te,N,fe*Ie,fe/X.locationSize*he*Ie,Ge)}}else if(V!==void 0){let N=V[se];if(N!==void 0)switch(N.length){case 2:t.vertexAttrib2fv(X.location,N);break;case 3:t.vertexAttrib3fv(X.location,N);break;case 4:t.vertexAttrib4fv(X.location,N);break;default:t.vertexAttrib1fv(X.location,N)}}}}m()}function C(){w();for(let D in n){let B=n[D];for(let W in B){let I=B[W];for(let k in I){let Y=I[k];for(let V in Y)f(Y[V].object),delete Y[V];delete I[k]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let B=n[D.id];for(let W in B){let I=B[W];for(let k in I){let Y=I[k];for(let V in Y)f(Y[V].object),delete Y[V];delete I[k]}}delete n[D.id]}function v(D){for(let B in n){let W=n[B];for(let I in W){let k=W[I];if(k[D.id]===void 0)continue;let Y=k[D.id];for(let V in Y)f(Y[V].object),delete Y[V];delete k[D.id]}}}function M(D){for(let B in n){let W=n[B],I=D.isInstancedMesh===!0?D.id:0,k=W[I];if(k!==void 0){for(let Y in k){let V=k[Y];for(let se in V)f(V[se].object),delete V[se];delete k[Y]}delete W[I],Object.keys(W).length===0&&delete n[B]}}}function w(){A(),r=!0,s!==i&&(s=i,u(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:w,resetDefaultState:A,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:g,disableUnusedAttributes:m}}function wD(t,e,a){let n;function i(l){n=l}function s(l,u){t.drawArrays(n,l,u),a.update(u,n,1)}function r(l,u,f){f!==0&&(t.drawArraysInstanced(n,l,u,f),a.update(u,n,f))}function o(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let c=0;for(let h=0;h<f;h++)c+=u[h];a.update(c,n,1)}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function ID(t,e,a,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(v){return!(v!==Ci&&n.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===Ka&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==En&&v!==fi&&!M&&n.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=a.precision!==void 0?a.precision:"highp",f=l(u);f!==u&&(Ye("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let p=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=a.logarithmicDepthBuffer===!0&&p===!1;a.reversedDepthBuffer===!0&&p===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),a.logarithmicDepthBuffer===!0&&p===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),C=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:m,maxVaryings:S,maxFragmentUniforms:y,maxSamples:C,samples:E}}function RD(t){let e=this,a=null,n=0,i=!1,s=!1,r=new Mi,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,c){let h=p.length!==0||c||n!==0||i;return i=c,n=p.length,h},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,c){a=f(p,c,0)},this.setState=function(p,c,h){let x=p.clippingPlanes,_=p.clipIntersection,g=p.clipShadows,d=t.get(p);if(!i||x===null||x.length===0||s&&!g)s?f(null):u();else{let m=s?0:n,S=m*4,y=d.clippingState||null;l.value=y,y=f(x,c,S,h);for(let C=0;C!==S;++C)y[C]=a[C];d.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==a&&(l.value=a,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(p,c,h,x){let _=p!==null?p.length:0,g=null;if(_!==0){if(g=l.value,x!==!0||g===null){let d=h+_*4,m=c.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<d)&&(g=new Float32Array(d));for(let S=0,y=h;S!==_;++S,y+=4)r.copy(p[S]).applyMatrix4(m,o),r.normal.toArray(g,y),g[y+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Yf=class extends Ea{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new cf(i),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new la(5,5,5),s=new ia({name:"CubemapFromEquirect",uniforms:Co(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Za,blending:Es});s.uniforms.tEquirect.value=a;let r=new we(i,s),o=a.minFilter;return a.minFilter===As&&(a.minFilter=mn),new pu(1,10,this).update(e,r),a.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,a=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(a,n,i);e.setRenderTarget(s)}},qC=256,DD=3,PD=20,hE=256,pE=16,UD=3,ND=new O,OD=new Ue,_u=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pu(1,10,null),this._boxMesh=new we(new la(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,a=0,n=.1,i=100,s={}){let{size:r=256,position:o=ND}=s,l=this._renderer;this._setSize(r);let u=this._allocateTarget(),f=this._getSourceTarget(!0);a>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,c=l.autoClearColor,h=l.autoClearDepth,x=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(OD));let g=new pu(n,i,f);return g.position.copy(o),g.update(l,e),l.autoClear=p,l.autoClearColor=c,l.autoClearDepth=h,l.autoClearStencil=x,e.background=_,a>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,a)),this._applyPMREM(u),u}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=YC(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=XC(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,a){return a>0?1-Math.sqrt(1-e/a):0}_setSize(e){this._cubeSize=Math.max(qC,OC(e))}_fromTexture(e,a){e.mapping===bo||e.mapping===xu?this._setSize(e.image.length===0?qC:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=a||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,a=WC(e,!1,!1),n=Math.log2(e)-DD;for(let i=0;i<=n;i++)a.texture.mipmaps.push({width:e>>i,height:e>>i});return a.texture.name="PMREM",a.texture.isPMREMTexture=!0,a}_getSourceTarget(e=!1){let a=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==a||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=WC(a,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,a,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=a;let r=e.width>>a;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let a;e.mapping===bo||e.mapping===xu?(this._cubemapMaterial===null&&(this._cubemapMaterial=YC()),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=XC()),a=this._equirectMaterial),a.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,a)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=BD(),this._integrationMaterial=FD());let a=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(a/pE);for(let r=0;r<=n;r++){let o=t.lodToRoughness(r,n);if(r>n-UD)s.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(a)+.5*Math.log2(6/(hE*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,a){this._blurMaterial===null&&(this._blurMaterial=zD());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(a,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}};function WC(t,e,a){return new Yf(t,{minFilter:As,generateMipmaps:e,type:Ka,colorSpace:$c,depthBuffer:a})}function Zf(t,e,a){return new ia({name:t,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:a,side:Za,blending:Es,depthTest:!1,depthWrite:!1})}function BD(){return Zf("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hE}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function FD(){return Zf("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pE}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zD(){return Zf("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${PD}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function XC(){return Zf("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function YC(){return Zf("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function HD(t){let e=new WeakMap,a=new WeakMap,n=null;function i(c,h=!1){return c==null?null:h?r(c):s(c)}function s(c){if(c&&c.isTexture){let h=c.mapping;if(h===tm||h===am)if(e.has(c)){let x=e.get(c).texture;return o(x,c.mapping)}else{let x=c.image;if(x&&x.height>0){let _=new Yf(x.height);return _.fromEquirectangularTexture(t,c),e.set(c,_),c.addEventListener("dispose",u),o(_.texture,c.mapping)}else return null}}return c}function r(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,x=h===tm||h===am,_=h===bo||h===xu;if(x||_){let g=a.get(c),d=g!==void 0?g.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new _u(t)),g=x?n.fromEquirectangular(c,g):n.fromCubemap(c,g),g.texture.pmremVersion=c.pmremVersion,a.set(c,g),g.texture;if(g!==void 0)return g.texture;{let m=c.image;return x&&m&&m.height>0||_&&m&&l(m)?(n===null&&(n=new _u(t)),g=x?n.fromEquirectangular(c):n.fromCubemap(c),g.texture.pmremVersion=c.pmremVersion,a.set(c,g),c.addEventListener("dispose",f),g.texture):null}}}return c}function o(c,h){return h===tm?c.mapping=bo:h===am&&(c.mapping=xu),c}function l(c){let h=0,x=6;for(let _=0;_<x;_++)c[_]!==void 0&&h++;return h===x}function u(c){let h=c.target;h.removeEventListener("dispose",u);let x=e.get(h);x!==void 0&&(e.delete(h),x.dispose())}function f(c){let h=c.target;h.removeEventListener("dispose",f);let x=a.get(h);x!==void 0&&(a.delete(h),x.dispose())}function p(){e=new WeakMap,a=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:p}}function GD(t){let e={};function a(n){if(e[n]!==void 0)return e[n];let i=t.getExtension(n);return e[n]=i,i}return{has:function(n){return a(n)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(n){let i=a(n);return i===null&&mo("WebGLRenderer: "+n+" extension not supported."),i}}}function kD(t,e,a,n){let i={},s=new WeakMap,r=new FinalizationRegistry(x=>delete i[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete i[x.id],r.unregister(x);let _=s.get(x);_&&(e.remove(_),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function u(x,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),r.register(_,_.id,_),a.memory.geometries++),_}function f(x){let _=x.attributes;for(let g in _)e.update(_[g],t.ARRAY_BUFFER)}function p(x){let _=x.index,g=x.attributes.position,d=0;if(g===void 0)return;let m=_!==null?_.array.length:g.array.length/3-1,S=g.count>=65535?of:rf,y=new S(Math.ceil(m/3)*6,1),C=y.array;if(_!==null){let v=_.array;d=_.version;for(let M=0,w=0;M<m;M+=3){let A=v[M+0],D=v[M+1],B=v[M+2];C[w++]=A,C[w++]=D,C[w++]=D,C[w++]=B,C[w++]=B,C[w++]=A}}else{d=g.version;for(let v=0,M=0;v<m;v+=3){let w=v+0,A=v+1,D=v+2;C[M++]=w,C[M++]=A,C[M++]=A,C[M++]=D,C[M++]=D,C[M++]=w}}y.version=d;let E=s.get(x);E&&e.remove(E),s.set(x,y)}function c(x){let _=s.get(x);if(_){let g=x.index;g!==null&&_.version<g.version&&p(x)}else p(x);return s.get(x)}function h(){for(let x in i){let _=i[x].deref();_!==void 0&&l(_)}}return{get:u,update:f,getWireframeAttribute:c,dispose:h}}function VD(t,e,a){let n;function i(p){n=p}let s,r;function o(p){s=p.type,r=p.bytesPerElement}function l(p,c){t.drawElements(n,c,s,p*r),a.update(c,n,1)}function u(p,c,h){h!==0&&(t.drawElementsInstanced(n,c,s,p*r,h),a.update(c,n,h))}function f(p,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,s,p,0,h);let _=0;for(let g=0;g<h;g++)_+=c[g];a.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function qD(t){let e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(a.calls++,r){case t.TRIANGLES:a.triangles+=o*(s/3);break;case t.LINES:a.lines+=o*(s/2);break;case t.LINE_STRIP:a.lines+=o*(s-1);break;case t.LINE_LOOP:a.lines+=o*s;break;case t.POINTS:a.points+=o*s;break;default:Je("WebGLInfo: Unknown draw mode:",r);break}}function i(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:i,update:n}}function WD(t,e,a){let n=new WeakMap,i=new na;function s(r,o,l){let u=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,c=n.get(o);if(c===void 0||c.count!==p){let w=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",w)};c!==void 0&&c.texture.dispose();let h=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],S=0;h===!0&&(S=1),x===!0&&(S=2),_===!0&&(S=3);let y=o.attributes.position.count*S,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*C*4*p),v=new af(E,y,C,p);v.type=fi,v.needsUpdate=!0;let M=S*4;for(let A=0;A<p;A++){let D=g[A],B=d[A],W=m[A],I=y*C*4*A;for(let k=0;k<D.count;k++){let Y=k*M;h===!0&&(i.fromBufferAttribute(D,k),E[I+Y+0]=i.x,E[I+Y+1]=i.y,E[I+Y+2]=i.z,E[I+Y+3]=0),x===!0&&(i.fromBufferAttribute(B,k),E[I+Y+4]=i.x,E[I+Y+5]=i.y,E[I+Y+6]=i.z,E[I+Y+7]=0),_===!0&&(i.fromBufferAttribute(W,k),E[I+Y+8]=i.x,E[I+Y+9]=i.y,E[I+Y+10]=i.z,E[I+Y+11]=W.itemSize===4?i.w:1)}}c={count:p,texture:v,size:new ie(y,C)},n.set(o,c),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,a);else{let h=0;for(let _=0;_<u.length;_++)h+=u[_];let x=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",c.texture,a),l.getUniforms().setValue(t,"morphTargetsTextureSize",c.size)}return{update:s}}function XD(t,e,a,n,i){let s=new WeakMap;function r(u){let f=i.render.frame,p=u.geometry,c=e.get(u,p);if(s.get(c)!==f&&(e.update(c),s.set(c,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==f&&(a.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&a.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){let h=u.skeleton;s.get(h)!==f&&(h.update(),s.set(h,f))}return c}function o(){s=new WeakMap}function l(u){let f=u.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),a.remove(f.instanceMatrix),f.instanceColor!==null&&a.remove(f.instanceColor)}return{update:r,dispose:o}}var YD={[Rf]:"LINEAR_TONE_MAPPING",[Df]:"REINHARD_TONE_MAPPING",[Pf]:"CINEON_TONE_MAPPING",[Mo]:"ACES_FILMIC_TONE_MAPPING",[Nf]:"AGX_TONE_MAPPING",[Of]:"NEUTRAL_TONE_MAPPING",[Uf]:"CUSTOM_TONE_MAPPING"};function ZD(t,e,a,n,i,s){let r=new Ea(e,a,{type:t,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,f=new Aa;f.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new St([0,2,0,0,2,0],2));let p=new fu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new we(f,p),h=new So(-1,1,1,-1,0,1),x=null,_=null,g=!1,d,m=null,S=[],y=!1;this.setSize=function(C,E){r.setSize(C,E),o!==null&&o.setSize(C,E),l!==null&&l.setSize(C,E);for(let v=0;v<S.length;v++){let M=S[v];M.setSize&&M.setSize(C,E)}},this.setEffects=function(C){S=C,y=S.length>0&&S[0].isRenderPass===!0;let E=r.width,v=r.height;S.length>0&&o===null&&(o=new Ea(E,v,{type:Ka,depthBuffer:!1,stencilBuffer:!1}),l=new Ea(E,v,{type:Ka,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&S.some(w=>w.needsDepthTexture===!0);M!==(r.depthTexture!==null)&&(M===!0&&u===null&&(u=new Cs(E,v),s===!0&&(u.format=Ls,u.type=To)),r.dispose(),r.depthTexture=M?u:null,r.resolveDepthBuffer=M,r.storeMultisampledDepthBuffer=M);for(let w=0;w<S.length;w++){let A=S[w];A.setSize&&A.setSize(E,v),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(u)}},this.begin=function(C,E){if(g||C.toneMapping===Ki&&S.length===0)return!1;if(m=E,E!==null){let v=E.width,M=E.height;(r.width!==v||r.height!==M)&&this.setSize(v,M)}return y===!1&&C.setRenderTarget(r),d=C.toneMapping,C.toneMapping=Ki,!0},this.hasRenderPass=function(){return y},this.end=function(C,E){C.toneMapping=d,g=!0;let v=r,M=o;for(let w=0;w<S.length;w++){let A=S[w];A.enabled!==!1&&(A.render(C,M,v,E),A.needsSwap!==!1&&(v=M,M=M===o?l:o))}if(x!==C.outputColorSpace||_!==C.toneMapping){x=C.outputColorSpace,_=C.toneMapping,p.defines={},pt.getTransfer(x)===Lt&&(p.defines.SRGB_TRANSFER="");let w=YD[_];w&&(p.defines[w]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,C.setRenderTarget(m),C.render(c,h),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}var mE=new gn,gE=new Cs(1,1),xE=new ff(1),vE=new af,yE=new Ip,SE=new cf,ZC=[],KC=[],JC=new Float32Array(16),QC=new Float32Array(9),jC=new Float32Array(4);function Mu(t,e,a){let n=t[0];if(n<=0||n>0)return t;let i=e*a,s=ZC[i];if(s===void 0&&(s=new Float32Array(i),ZC[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=a,t[r].toArray(s,o)}return s}function La(t,e){if(t.length!==e.length)return!1;for(let a=0,n=t.length;a<n;a++)if(t[a]!==e[a])return!1;return!0}function wa(t,e){for(let a=0,n=e.length;a<n;a++)t[a]=e[a]}function qm(t,e){let a=KC[e];a===void 0&&(a=new Int32Array(e),KC[e]=a);for(let n=0;n!==e;++n)a[n]=t.allocateTextureUnit();return a}function KD(t,e){let a=this.cache;a[0]!==e&&(t.uniform1f(this.addr,e),a[0]=e)}function JD(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(La(a,e))return;t.uniform2fv(this.addr,e),wa(a,e)}}function QD(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(La(a,e))return;t.uniform3fv(this.addr,e),wa(a,e)}}function jD(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(La(a,e))return;t.uniform4fv(this.addr,e),wa(a,e)}}function $D(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(La(a,e))return;t.uniformMatrix2fv(this.addr,!1,e),wa(a,e)}else{if(La(a,n))return;jC.set(n),t.uniformMatrix2fv(this.addr,!1,jC),wa(a,n)}}function eP(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(La(a,e))return;t.uniformMatrix3fv(this.addr,!1,e),wa(a,e)}else{if(La(a,n))return;QC.set(n),t.uniformMatrix3fv(this.addr,!1,QC),wa(a,n)}}function tP(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(La(a,e))return;t.uniformMatrix4fv(this.addr,!1,e),wa(a,e)}else{if(La(a,n))return;JC.set(n),t.uniformMatrix4fv(this.addr,!1,JC),wa(a,n)}}function aP(t,e){let a=this.cache;a[0]!==e&&(t.uniform1i(this.addr,e),a[0]=e)}function nP(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(La(a,e))return;t.uniform2iv(this.addr,e),wa(a,e)}}function iP(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(La(a,e))return;t.uniform3iv(this.addr,e),wa(a,e)}}function sP(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(La(a,e))return;t.uniform4iv(this.addr,e),wa(a,e)}}function rP(t,e){let a=this.cache;a[0]!==e&&(t.uniform1ui(this.addr,e),a[0]=e)}function oP(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(La(a,e))return;t.uniform2uiv(this.addr,e),wa(a,e)}}function lP(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(La(a,e))return;t.uniform3uiv(this.addr,e),wa(a,e)}}function uP(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(La(a,e))return;t.uniform4uiv(this.addr,e),wa(a,e)}}function Wm(t){return t.version===0&&(t.compareFunction=ry,t.needsUpdate=!0),t}function cP(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_2D_SHADOW?s=Wm(gE):s=mE,a.setTexture2D(e||s,i)}function fP(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture3D(e||yE,i)}function dP(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Wm(xE):s=SE,a.setTextureCube(e||s,i)}function hP(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture2DArray(e||vE,i)}function pP(t){switch(t){case 5126:return KD;case 35664:return JD;case 35665:return QD;case 35666:return jD;case 35674:return $D;case 35675:return eP;case 35676:return tP;case 5124:case 35670:return aP;case 35667:case 35671:return nP;case 35668:case 35672:return iP;case 35669:case 35673:return sP;case 5125:return rP;case 36294:return oP;case 36295:return lP;case 36296:return uP;case 35678:case 36198:case 36298:case 36306:case 35682:return cP;case 35679:case 36299:case 36307:return fP;case 35680:case 36300:case 36308:case 36293:return dP;case 36289:case 36303:case 36311:case 36292:return hP}}function mP(t,e){t.uniform1fv(this.addr,e)}function gP(t,e){let a=Mu(e,this.size,2);t.uniform2fv(this.addr,a)}function xP(t,e){let a=Mu(e,this.size,3);t.uniform3fv(this.addr,a)}function vP(t,e){let a=Mu(e,this.size,4);t.uniform4fv(this.addr,a)}function yP(t,e){let a=Mu(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,a)}function SP(t,e){let a=Mu(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,a)}function _P(t,e){let a=Mu(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,a)}function MP(t,e){t.uniform1iv(this.addr,e)}function bP(t,e){t.uniform2iv(this.addr,e)}function TP(t,e){t.uniform3iv(this.addr,e)}function CP(t,e){t.uniform4iv(this.addr,e)}function EP(t,e){t.uniform1uiv(this.addr,e)}function AP(t,e){t.uniform2uiv(this.addr,e)}function LP(t,e){t.uniform3uiv(this.addr,e)}function wP(t,e){t.uniform4uiv(this.addr,e)}function IP(t,e,a){let n=this.cache,i=e.length,s=qm(a,i);La(n,s)||(t.uniform1iv(this.addr,s),wa(n,s));let r;this.type===t.SAMPLER_2D_SHADOW?r=Wm(gE):r=mE;for(let o=0;o!==i;++o)a.setTexture2D(e[o]||r,s[o])}function RP(t,e,a){let n=this.cache,i=e.length,s=qm(a,i);La(n,s)||(t.uniform1iv(this.addr,s),wa(n,s));for(let r=0;r!==i;++r)a.setTexture3D(e[r]||yE,s[r])}function DP(t,e,a){let n=this.cache,i=e.length,s=qm(a,i);La(n,s)||(t.uniform1iv(this.addr,s),wa(n,s));let r;this.type===t.SAMPLER_CUBE_SHADOW?r=Wm(xE):r=SE;for(let o=0;o!==i;++o)a.setTextureCube(e[o]||r,s[o])}function PP(t,e,a){let n=this.cache,i=e.length,s=qm(a,i);La(n,s)||(t.uniform1iv(this.addr,s),wa(n,s));for(let r=0;r!==i;++r)a.setTexture2DArray(e[r]||vE,s[r])}function UP(t){switch(t){case 5126:return mP;case 35664:return gP;case 35665:return xP;case 35666:return vP;case 35674:return yP;case 35675:return SP;case 35676:return _P;case 5124:case 35670:return MP;case 35667:case 35671:return bP;case 35668:case 35672:return TP;case 35669:case 35673:return CP;case 5125:return EP;case 36294:return AP;case 36295:return LP;case 36296:return wP;case 35678:case 36198:case 36298:case 36306:case 35682:return IP;case 35679:case 36299:case 36307:return RP;case 35680:case 36300:case 36308:case 36293:return DP;case 36289:case 36303:case 36311:case 36292:return PP}}var My=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.setValue=pP(a.type)}},by=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=UP(a.type)}},Ty=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,a[o.id],n)}}},Sy=/(\w+)(\])?(\[|\.)?/g;function $C(t,e){t.seq.push(e),t.map[e.id]=e}function NP(t,e,a){let n=t.name,i=n.length;for(Sy.lastIndex=0;;){let s=Sy.exec(n),r=Sy.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===i){$C(a,u===void 0?new My(o,t,e):new by(o,t,e));break}else{let p=a.map[o];p===void 0&&(p=new Ty(o),$C(a,p)),a=p}}}var Su=class{constructor(e,a){this.seq=[],this.map={};let n=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(a,r),l=e.getUniformLocation(a,o.name);NP(o,l,this)}let i=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):s.push(r);i.length>0&&(this.seq=i.concat(s))}setValue(e,a,n,i){let s=this.map[a];s!==void 0&&s.setValue(e,n,i)}setOptional(e,a,n){let i=a[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,a,n,i){for(let s=0,r=a.length;s!==r;++s){let o=a[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,a){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in a&&n.push(r)}return n}};function eE(t,e,a){let n=t.createShader(e);return t.shaderSource(n,a),t.compileShader(n),n}var OP=37297,BP=0;function FP(t,e){let a=t.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,a.length);for(let r=i;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${a[r]}`)}return n.join(`
`)}var tE=new et;function zP(t){pt._getMatrix(tE,pt.workingColorSpace,t);let e=`mat3( ${tE.elements.map(a=>a.toFixed(4))} )`;switch(pt.getTransfer(t)){case ef:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function aE(t,e,a){let n=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return a.toUpperCase()+`

`+s+`

`+FP(t.getShaderSource(e),o)}else return s}function HP(t,e){let a=zP(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${a[1]}( vec4( ${a[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var GP={[Rf]:"Linear",[Df]:"Reinhard",[Pf]:"Cineon",[Mo]:"ACESFilmic",[Nf]:"AgX",[Of]:"Neutral",[Uf]:"Custom"};function kP(t,e){let a=GP[e];return a===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}var km=new O;function VP(){pt.getLuminanceCoefficients(km);let t=km.x.toFixed(4),e=km.y.toFixed(4),a=km.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qP(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xf).join(`
`)}function WP(t){let e=[];for(let a in t){let n=t[a];n!==!1&&e.push("#define "+a+" "+n)}return e.join(`
`)}function XP(t,e){let a={},n=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=t.getActiveAttrib(e,i),r=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),a[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:o}}return a}function Xf(t){return t!==""}function nE(t,e){let a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function iE(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var YP=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cy(t){return t.replace(YP,ZP)}function ZP(t,e){let a=ut[e];if(a===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cy(a)}var KP=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sE(t){return t.replace(KP,JP)}function JP(t,e,a,n){let i="";for(let s=parseInt(e);s<parseInt(a);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function rE(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var QP={[If]:"SHADOWMAP_TYPE_PCF",[mu]:"SHADOWMAP_TYPE_VSM"};function jP(t){return QP[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $P={[xu]:"ENVMAP_MODE_REFRACTION"};function eU(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":$P[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tU={[em]:"ENVMAP_BLENDING_MULTIPLY",[SC]:"ENVMAP_BLENDING_MIX",[_C]:"ENVMAP_BLENDING_ADD"};function aU(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":tU[t.combine]||"ENVMAP_BLENDING_NONE"}function nU(t,e,a,n){let i=t.getContext(),s=a.defines,r=a.vertexShader,o=a.fragmentShader,l=jP(a),u=a.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=eU(a),p=aU(a),c=qP(a),h=WP(s),x=i.createProgram(),_,g,d=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(_=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h].filter(Xf).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h].filter(Xf).join(`
`),g.length>0&&(g+=`
`)):(_=[rE(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+f:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+a.diffuseRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexNormals?"#define HAS_NORMAL":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xf).join(`
`),g=[rE(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+u:"",a.envMap?"#define "+f:"",a.envMap?"#define "+p:"",a.envMapPMREM?"#define ENVMAP_MAX_LOD "+a.envMapMaxLod+".0":"",a.envMapPMREM?"#define ENVMAP_SIZE "+a.envMapSize+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.retroreflection?"#define USE_RETROREFLECTION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor?"#define USE_COLOR":"",a.vertexAlphas||a.batchingColor?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==Ki?"#define TONE_MAPPING":"",a.toneMapping!==Ki?ut.tonemapping_pars_fragment:"",a.toneMapping!==Ki?kP("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,HP("linearToOutputTexel",a.outputColorSpace),VP(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(Xf).join(`
`)),r=Cy(r),r=nE(r,a),r=iE(r,a),o=Cy(o),o=nE(o,a),o=iE(o,a),r=sE(r),o=sE(o),a.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",a.glslVersion===oy?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===oy?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let m=d+_+r,S=d+g+o,y=eE(i,i.VERTEX_SHADER,m),C=eE(i,i.FRAGMENT_SHADER,S);i.attachShader(x,y),i.attachShader(x,C),a.index0AttributeName!==void 0?i.bindAttribLocation(x,0,a.index0AttributeName):a.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(A){if(t.debug.checkShaderErrors){let D=i.getProgramInfoLog(x)||"",B=i.getShaderInfoLog(y)||"",W=i.getShaderInfoLog(C)||"",I=D.trim(),k=B.trim(),Y=W.trim(),V=!0,se=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(V=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,x,y,C);else{let X=aE(i,y,"vertex"),F=aE(i,C,"fragment");Je("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+X+`
`+F)}else I!==""?Ye("WebGLProgram: Program Info Log:",I):(k===""||Y==="")&&(se=!1);se&&(A.diagnostics={runnable:V,programLog:I,vertexShader:{log:k,prefix:_},fragmentShader:{log:Y,prefix:g}})}i.deleteShader(y),i.deleteShader(C),v=new Su(i,x),M=XP(i,x)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let w=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,OP)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=BP++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=C,this}var iU=0,Ey=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,a,n){let i=this._getShaderCacheForMaterial(e);return i.has(a)===!1&&(i.add(a),a.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let a=this.materialCache.get(e);for(let n of a)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let a=this.materialCache,n=a.get(e);return n===void 0&&(n=new Set,a.set(e,n)),n}_getShaderStage(e){let a=this.shaderCache,n=a.get(e);return n===void 0&&(n=new Ay(e),a.set(e,n)),n}},Ay=class{constructor(e){this.id=iU++,this.code=e,this.usedTimes=0}};function sU(t){return t===Dr||t===kf||t===Vf}function rU(t,e,a,n,i,s){let r=new nf,o=new Ey,l=new Set,u=[],f=new Map,p=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,M,w,A,D,B){let W=A.fog,I=D.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=e.get(v.envMap||k,Y),se=c[v.type],X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&Ye("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let F=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,N=F!==void 0?F.length:0,fe=0;I.morphAttributes.position!==void 0&&(fe=1),I.morphAttributes.normal!==void 0&&(fe=2),I.morphAttributes.color!==void 0&&(fe=3);let Le,J,Te,Ie;if(se){let Ce=Qi[se];Le=Ce.vertexShader,J=Ce.fragmentShader}else{Le=v.vertexShader,J=v.fragmentShader;let Ce=o.getVertexShaderStage(v),Tt=o.getFragmentShaderStage(v);o.update(v,Ce,Tt),Te=Ce.id,Ie=Tt.id}let Ge=t.getRenderTarget(),he=t.state.buffers.depth.getReversed(),Ne=D.isInstancedMesh===!0,bt=D.isBatchedMesh===!0,ke=!!v.map,Qe=!!v.matcap,tt=!!V,ee=tt&&V.isPMREMTexture===!0,oe=!!v.aoMap,le=!!v.lightMap,_e=!!v.bumpMap&&v.wireframe===!1,ne=!!v.normalMap,We=!!v.displacementMap,Be=!!v.emissiveMap,Oe=!!v.metalnessMap,Ze=!!v.roughnessMap,dt=v.anisotropy>0,P=v.clearcoat>0,yt=v.diffuseRoughness>0,at=v.dispersion>0,Rt=v.retroreflectivity>0,Me=v.iridescence>0,Kt=v.sheen>0,Ve=v.transmission>0,Xe=dt&&!!v.anisotropyMap,L=P&&!!v.clearcoatMap,b=P&&!!v.clearcoatNormalMap,H=P&&!!v.clearcoatRoughnessMap,re=yt&&!!v.diffuseRoughnessMap,te=Me&&!!v.iridescenceMap,me=Me&&!!v.iridescenceThicknessMap,ve=Kt&&!!v.sheenColorMap,Q=Kt&&!!v.sheenRoughnessMap,j=!!v.specularMap,xe=!!v.specularColorMap,R=!!v.specularIntensityMap,$=Ve&&!!v.transmissionMap,K=Ve&&!!v.thicknessMap,ye=!!v.gradientMap,de=!!v.alphaMap,ge=v.alphaTest>0,He=!!v.alphaHash,je=!!v.extensions,ue=Ki;v.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(ue=t.toneMapping);let qe=ee?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,nt={shaderID:se,shaderType:v.type,shaderName:v.name,vertexShader:Le,fragmentShader:J,defines:v.defines,customVertexShaderID:Te,customFragmentShaderID:Ie,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:bt,batchingColor:bt&&D._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&D.instanceColor!==null,instancingMorph:Ne&&D.morphTexture!==null,outputColorSpace:Ge===null?t.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ke,matcap:Qe,envMap:tt,envMapMode:tt&&V.mapping,envMapPMREM:ee,envMapMaxLod:ee?qe.length-1:null,envMapSize:ee?qe[0].width:null,aoMap:oe,lightMap:le,bumpMap:_e,normalMap:ne,displacementMap:We,emissiveMap:Be,normalMapObjectSpace:ne&&v.normalMapType===TC,normalMapTangentSpace:ne&&v.normalMapType===qf,packedNormalMap:ne&&v.normalMapType===qf&&sU(v.normalMap.format),metalnessMap:Oe,roughnessMap:Ze,anisotropy:dt,anisotropyMap:Xe,clearcoat:P,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:yt,diffuseRoughnessMap:re,dispersion:at,retroreflection:Rt,iridescence:Me,iridescenceMap:te,iridescenceThicknessMap:me,sheen:Kt,sheenColorMap:ve,sheenRoughnessMap:Q,specularMap:j,specularColorMap:xe,specularIntensityMap:R,transmission:Ve,transmissionMap:$,thicknessMap:K,gradientMap:ye,opaque:v.transparent===!1&&v.blending===gu&&v.alphaToCoverage===!1,alphaMap:de,alphaTest:ge,alphaHash:He,combine:v.combine,mapUv:ke&&h(v.map.channel),aoMapUv:oe&&h(v.aoMap.channel),lightMapUv:le&&h(v.lightMap.channel),bumpMapUv:_e&&h(v.bumpMap.channel),normalMapUv:ne&&h(v.normalMap.channel),displacementMapUv:We&&h(v.displacementMap.channel),emissiveMapUv:Be&&h(v.emissiveMap.channel),metalnessMapUv:Oe&&h(v.metalnessMap.channel),roughnessMapUv:Ze&&h(v.roughnessMap.channel),anisotropyMapUv:Xe&&h(v.anisotropyMap.channel),clearcoatMapUv:L&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:me&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&h(v.sheenRoughnessMap.channel),specularMapUv:j&&h(v.specularMap.channel),specularColorMapUv:xe&&h(v.specularColorMap.channel),specularIntensityMapUv:R&&h(v.specularIntensityMap.channel),transmissionMapUv:$&&h(v.transmissionMap.channel),thicknessMapUv:K&&h(v.thicknessMap.channel),alphaMapUv:de&&h(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ne||dt),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(ke||de),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&ne===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:he,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:fe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:B.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&w.length>0,shadowMapType:t.shadowMap.type,toneMapping:ue,decodeVideoTexture:ke&&v.map.isVideoTexture===!0&&pt.getTransfer(v.map.colorSpace)===Lt,decodeVideoTextureEmissive:Be&&v.emissiveMap.isVideoTexture===!0&&pt.getTransfer(v.emissiveMap.colorSpace)===Lt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===xn,flipSided:v.side===Za,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:je&&v.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&v.extensions.multiDraw===!0||bt)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function _(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let w in v.defines)M.push(w),M.push(v.defines[w]);return v.isRawShaderMaterial===!1&&(g(M,v),d(M,v),M.push(t.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function g(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function d(v,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.diffuseRoughness&&r.enable(25),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function m(v){let M=c[v.type],w;if(M){let A=Qi[M];w=Is.clone(A.uniforms)}else w=v.uniforms;return w}function S(v,M){let w=f.get(M);return w!==void 0?++w.usedTimes:(w=new nU(t,M,v,i),u.push(w),f.set(M,w)),w}function y(v){if(--v.usedTimes===0){let M=u.indexOf(v);u[M]=u[u.length-1],u.pop(),f.delete(v.cacheKey),v.destroy()}}function C(v){o.remove(v)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:m,acquireProgram:S,releaseProgram:y,releaseShaderCache:C,programs:u,dispose:E}}function oU(){let t=new WeakMap;function e(r){return t.has(r)}function a(r){let o=t.get(r);return o===void 0&&(o={},t.set(r,o)),o}function n(r){t.delete(r)}function i(r,o,l){t.get(r)[o]=l}function s(){t=new WeakMap}return{has:e,get:a,remove:n,update:i,dispose:s}}function lU(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function oE(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function lE(){let t=[],e=0,a=[],n=[],i=[];function s(){e=0,a.length=0,n.length=0,i.length=0}function r(c){let h=0;return c.isInstancedMesh&&(h+=2),c.isSkinnedMesh&&(h+=1),h}function o(c,h,x,_,g,d){let m=t[e];return m===void 0?(m={id:c.id,object:c,geometry:h,material:x,materialVariant:r(c),groupOrder:_,renderOrder:c.renderOrder,z:g,group:d},t[e]=m):(m.id=c.id,m.object=c,m.geometry=h,m.material=x,m.materialVariant=r(c),m.groupOrder=_,m.renderOrder=c.renderOrder,m.z=g,m.group=d),e++,m}function l(c,h,x,_,g,d,m){m.reversedDepth===!0&&(g=-g);let S=o(c,h,x,_,g,d);x.transmission>0?n.push(S):x.transparent===!0?i.push(S):a.push(S)}function u(c,h,x,_,g,d){let m=o(c,h,x,_,g,d);x.transmission>0?n.unshift(m):x.transparent===!0?i.unshift(m):a.unshift(m)}function f(c,h){a.length>1&&a.sort(c||lU),n.length>1&&n.sort(h||oE),i.length>1&&i.sort(h||oE)}function p(){for(let c=e,h=t.length;c<h;c++){let x=t[c];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:a,transmissive:n,transparent:i,init:s,push:l,unshift:u,finish:p,sort:f}}function uU(){let t=new WeakMap;function e(n,i){let s=t.get(n),r;return s===void 0?(r=new lE,t.set(n,[r])):i>=s.length?(r=new lE,s.push(r)):r=s[i],r}function a(){t=new WeakMap}return{get:e,dispose:a}}function cU(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"SunLight":case"DirectionalLight":a={direction:new O,color:new Ue};break;case"SpotLight":a={position:new O,direction:new O,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new O,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":a={direction:new O,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":a={color:new Ue,position:new O,halfWidth:new O,halfHeight:new O};break}return t[e.id]=a,a}}}function fU(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"SunLight":case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=a,a}}}var dU=0;function hU(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function pU(t){let e=new cU,a=fU(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new O);let i=new O,s=new Nt,r=new Nt;function o(u){let f=0,p=0,c=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let h=0,x=0,_=0,g=0,d=0,m=0,S=0,y=0,C=0,E=0,v=0,M=0,w=0,A=0;u.sort(hU);for(let B=0,W=u.length;B<W;B++){let I=u[B],k=I.color,Y=I.intensity,V=I.distance,se=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Dr?se=I.shadow.map.texture:se=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=k.r*Y,p+=k.g*Y,c+=k.b*Y;else if(I.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(I.sh.coefficients[X],Y);A++}else if(I.isSunLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let F=I.shadow,N=a.get(I);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[x]=N,n.sunShadowMap[x]=se;let fe=F.getViewportCount();for(let Le=0;Le<fe;Le++)n.sunShadowMatrix[_+Le]=F.getMatrix(Le),n.sunShadowCascade[_+Le]=F._cascadeData[Le];_+=fe,x++}n.sun[h]=X,h++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let F=I.shadow,N=a.get(I);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,n.directionalShadow[g]=N,n.directionalShadowMap[g]=se,n.directionalShadowMatrix[g]=I.shadow.matrix,C++}n.directional[g]=X,g++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(k).multiplyScalar(Y),X.distance=V,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[m]=X;let F=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,F.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[m]=F.matrix,I.castShadow){let N=a.get(I);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,n.spotShadow[m]=N,n.spotShadowMap[m]=se,v++}m++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(k).multiplyScalar(Y),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=X,S++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let F=I.shadow,N=a.get(I);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,N.shadowCameraNear=F.camera.near,N.shadowCameraFar=F.camera.far,n.pointShadow[d]=N,n.pointShadowMap[d]=se,n.pointShadowMatrix[d]=I.shadow.matrix,E++}n.point[d]=X,d++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(Y),X.groundColor.copy(I.groundColor).multiplyScalar(Y),n.hemi[y]=X,y++}}S>0&&(t.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=c;let D=n.hash;(D.sunLength!==h||D.directionalLength!==g||D.pointLength!==d||D.spotLength!==m||D.rectAreaLength!==S||D.hemiLength!==y||D.numSunShadows!==x||D.numDirectionalShadows!==C||D.numPointShadows!==E||D.numSpotShadows!==v||D.numSpotMaps!==M||D.numLightProbes!==A)&&(n.sun.length=h,n.directional.length=g,n.spot.length=m,n.rectArea.length=S,n.point.length=d,n.hemi.length=y,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,D.sunLength=h,D.directionalLength=g,D.pointLength=d,D.spotLength=m,D.rectAreaLength=S,D.hemiLength=y,D.numSunShadows=x,D.numDirectionalShadows=C,D.numPointShadows=E,D.numSpotShadows=v,D.numSpotMaps=M,D.numLightProbes=A,n.version=dU++)}function l(u,f){let p=0,c=0,h=0,x=0,_=0,g=0,d=f.matrixWorldInverse;for(let m=0,S=u.length;m<S;m++){let y=u[m];if(y.isSunLight){let C=n.sun[p];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(d),p++}else if(y.isDirectionalLight){let C=n.directional[c];C.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(d),c++}else if(y.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(d),C.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(d),x++}else if(y.isRectAreaLight){let C=n.rectArea[_];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(d),r.identity(),s.copy(y.matrixWorld),s.premultiply(d),r.extractRotation(s),C.halfWidth.set(y.width*.5,0,0),C.halfHeight.set(0,y.height*.5,0),C.halfWidth.applyMatrix4(r),C.halfHeight.applyMatrix4(r),_++}else if(y.isPointLight){let C=n.point[h];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(d),h++}else if(y.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(d),g++}}}return{setup:o,setupView:l,state:n}}function uE(t){let e=new pU(t),a=[],n=[],i=[];function s(p){f.camera=p,a.length=0,n.length=0,i.length=0}function r(p){p.isLightProbeGrid?i.push(p):a.push(p)}function o(p){n.push(p)}function l(){e.setup(a),i.sort((p,c)=>p.priority-c.priority||p.id-c.id)}function u(p){e.setupView(a,p)}let f={lightsArray:a,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:u,pushLight:r,pushShadow:o}}function mU(t){let e=new WeakMap;function a(i,s=0){let r=e.get(i),o;return r===void 0?(o=new uE(t),e.set(i,[o])):s>=r.length?(o=new uE(t),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:a,dispose:n}}var gU=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xU=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,vU=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],yU=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],cE=new Nt,Wf=new O,_y=new O;function SU(t,e,a){let n=new Mr,i=new ie,s=new ie,r=new na,o=new zp,l=new Hp,u={},f=a.maxTextureSize,p={[Rr]:Za,[Za]:Rr,[xn]:xn},c=new ia({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:gU,fragmentShader:xU}),h=c.clone();h.defines.HORIZONTAL_PASS=1;let x=new Aa;x.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new we(x,c),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=If;let d=this.type;this.render=function(E,v,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===$p&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=If);let w=t.getRenderTarget(),A=t.getActiveCubeFace(),D=t.getActiveMipmapLevel(),B=t.state;B.setBlending(Es),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let W=d!==this.type;W&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(k=>k.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,k=E.length;I<k;I++){let Y=E[I],V=Y.shadow;if(V===void 0){Ye("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let se=V.getFrameExtents();i.multiply(se),s.copy(V.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/se.x),i.x=s.x*se.x,V.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/se.y),i.y=s.y*se.y,V.mapSize.y=s.y));let X=t.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||W===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===mu){if(Y.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Ea(i.x,i.y,{format:Dr,type:Ka,minFilter:mn,magFilter:mn,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new Cs(i.x,i.y,fi),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=bs,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=za,V.map.depthTexture.magFilter=za}else Y.isPointLight?(V.map=new Yf(i.x),V.map.depthTexture=new ff(i.x,Ti)):(V.map=new Ea(i.x,i.y),V.map.depthTexture=new Cs(i.x,i.y,Ti)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=bs,this.type===If?(V.map.depthTexture.compareFunction=X?sy:iy,V.map.depthTexture.minFilter=mn,V.map.depthTexture.magFilter=mn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=za,V.map.depthTexture.magFilter=za);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==i.x||V.map.height!==i.y)&&V.map.setSize(i.x,i.y);let F=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,M);let N=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let fe=0;fe<F;fe++){let Le=V.getCamera(fe);if(Y.isPointLight){let J=V.camera,Te=V.matrix,Ie=Y.distance||J.far;Ie!==J.far&&(J.far=Ie,J.updateProjectionMatrix()),Wf.setFromMatrixPosition(Y.matrixWorld),J.position.copy(Wf),_y.copy(J.position),_y.add(vU[fe]),J.up.copy(yU[fe]),J.lookAt(_y),J.updateMatrixWorld(),Te.makeTranslation(-Wf.x,-Wf.y,-Wf.z),cE.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),V._frustum.setFromProjectionMatrix(cE,J.coordinateSystem,J.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)t.setRenderTarget(V.map,fe),t.clear();else{fe===0&&(t.setRenderTarget(V.map),t.clear());let J=V.getViewport(fe);r.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),B.viewport(r)}n=V.getFrustum(fe),y(v,M,Le,Y,N,this.type)}V.isPointLightShadow!==!0&&this.type===mu&&m(V,M),V.needsUpdate=!1}d=this.type,g.needsUpdate=!1,t.setRenderTarget(w,A,D)};function m(E,v){let M=e.update(_);c.defines.VSM_SAMPLES!==E.blurSamples&&(c.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,c.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ea(i.x,i.y,{format:Dr,type:Ka}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),c.uniforms.shadow_pass.value=E.map.depthTexture,c.uniforms.resolution.value.set(E.map.width,E.map.height),c.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(v,null,M,c,_,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(v,null,M,h,_,null)}function S(E,v,M,w){let A=null,D=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)A=D;else if(A=M.isPointLight===!0?l:o,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=A.uuid,W=v.uuid,I=u[B];I===void 0&&(I={},u[B]=I);let k=I[W];k===void 0&&(k=A.clone(),I[W]=k,v.addEventListener("dispose",C)),A=k}if(A.visible=v.visible,A.wireframe=v.wireframe,w===mu?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:p[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=t.properties.get(A);B.light=M}return A}function y(E,v,M,w,A,D){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===mu)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let I=e.update(E),k=E.material;if(Array.isArray(k)){let Y=I.groups;for(let V=0,se=Y.length;V<se;V++){let X=Y[V],F=k[X.materialIndex];if(F&&F.visible){let N=S(E,F,w,D);E.onBeforeShadow(t,E,v,M,I,N,X),t.renderBufferDirect(M,null,I,N,E,X),E.onAfterShadow(t,E,v,M,I,N,X)}}}else if(k.visible){let Y=S(E,k,w,D);E.onBeforeShadow(t,E,v,M,I,Y,null),t.renderBufferDirect(M,null,I,Y,E,null),E.onAfterShadow(t,E,v,M,I,Y,null)}}let W=E.children;for(let I=0,k=W.length;I<k;I++)y(W[I],v,M,w,A,D)}function C(E){E.target.removeEventListener("dispose",C);for(let M in u){let w=u[M],A=E.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}function _U(t,e){function a(){let R=!1,$=new na,K=null,ye=new na(0,0,0,0);return{setMask:function(de){K!==de&&!R&&(t.colorMask(de,de,de,de),K=de)},setLocked:function(de){R=de},setClear:function(de,ge,He,je,ue){ue===!0&&(de*=je,ge*=je,He*=je),$.set(de,ge,He,je),ye.equals($)===!1&&(t.clearColor(de,ge,He,je),ye.copy($))},reset:function(){R=!1,K=null,ye.set(-1,0,0,0)}}}function n(){let R=!1,$=!1,K=null,ye=null,de=null;return{setReversed:function(ge){if($!==ge){let He=e.get("EXT_clip_control");ge?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),$=ge;let je=de;de=null,this.setClear(je)}},getReversed:function(){return $},setTest:function(ge){ge?he(t.DEPTH_TEST):Ne(t.DEPTH_TEST)},setMask:function(ge){K!==ge&&!R&&(t.depthMask(ge),K=ge)},setFunc:function(ge){if($&&(ge=NC[ge]),ye!==ge){switch(ge){case vp:t.depthFunc(t.NEVER);break;case yp:t.depthFunc(t.ALWAYS);break;case Sp:t.depthFunc(t.LESS);break;case tu:t.depthFunc(t.LEQUAL);break;case _p:t.depthFunc(t.EQUAL);break;case Mp:t.depthFunc(t.GEQUAL);break;case bp:t.depthFunc(t.GREATER);break;case Tp:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ye=ge}},setLocked:function(ge){R=ge},setClear:function(ge){de!==ge&&(de=ge,$&&(ge=1-ge),t.clearDepth(ge))},reset:function(){R=!1,K=null,ye=null,de=null,$=!1}}}function i(){let R=!1,$=null,K=null,ye=null,de=null,ge=null,He=null,je=null,ue=null;return{setTest:function(qe){R||(qe?he(t.STENCIL_TEST):Ne(t.STENCIL_TEST))},setMask:function(qe){$!==qe&&!R&&(t.stencilMask(qe),$=qe)},setFunc:function(qe,nt,Ce){(K!==qe||ye!==nt||de!==Ce)&&(t.stencilFunc(qe,nt,Ce),K=qe,ye=nt,de=Ce)},setOp:function(qe,nt,Ce){(ge!==qe||He!==nt||je!==Ce)&&(t.stencilOp(qe,nt,Ce),ge=qe,He=nt,je=Ce)},setLocked:function(qe){R=qe},setClear:function(qe){ue!==qe&&(t.clearStencil(qe),ue=qe)},reset:function(){R=!1,$=null,K=null,ye=null,de=null,ge=null,He=null,je=null,ue=null}}}let s=new a,r=new n,o=new i,l={},u=new WeakMap,f={},p={},c={},h=new WeakMap,x=[],_=null,g=!1,d=null,m=null,S=null,y=null,C=null,E=null,v=null,M=new Ue(0,0,0),w=0,A=!1,D=null,B=null,W=null,I=null,k=null,Y=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,se=0,X=t.getParameter(t.VERSION);X.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=se>=1):X.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=se>=2);let F=null,N={},fe=t.getParameter(t.SCISSOR_BOX),Le=t.getParameter(t.VIEWPORT),J=new na().fromArray(fe),Te=new na().fromArray(Le);function Ie(R,$,K,ye){let de=new Uint8Array(4),ge=t.createTexture();t.bindTexture(R,ge),t.texParameteri(R,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(R,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let He=0;He<K;He++)R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY?t.texImage3D($,0,t.RGBA,1,1,ye,0,t.RGBA,t.UNSIGNED_BYTE,de):t.texImage2D($+He,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,de);return ge}let Ge={};Ge[t.TEXTURE_2D]=Ie(t.TEXTURE_2D,t.TEXTURE_2D,1),Ge[t.TEXTURE_CUBE_MAP]=Ie(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[t.TEXTURE_2D_ARRAY]=Ie(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ge[t.TEXTURE_3D]=Ie(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),he(t.DEPTH_TEST),r.setFunc(tu),_e(!1),ne(Xv),he(t.CULL_FACE),oe(Es);function he(R){f[R]!==!0&&(t.enable(R),f[R]=!0)}function Ne(R){f[R]!==!1&&(t.disable(R),f[R]=!1)}function bt(R,$){return c[R]!==$?(t.bindFramebuffer(R,$),c[R]=$,R===t.DRAW_FRAMEBUFFER&&(c[t.FRAMEBUFFER]=$),R===t.FRAMEBUFFER&&(c[t.DRAW_FRAMEBUFFER]=$),!0):!1}function ke(R,$){let K=x,ye=!1;if(R){K=h.get($),K===void 0&&(K=[],h.set($,K));let de=R.textures;if(K.length!==de.length||K[0]!==t.COLOR_ATTACHMENT0){for(let ge=0,He=de.length;ge<He;ge++)K[ge]=t.COLOR_ATTACHMENT0+ge;K.length=de.length,ye=!0}}else K[0]!==t.BACK&&(K[0]=t.BACK,ye=!0);ye&&t.drawBuffers(K)}function Qe(R){return _!==R?(t.useProgram(R),_=R,!0):!1}let tt={[_o]:t.FUNC_ADD,[nC]:t.FUNC_SUBTRACT,[iC]:t.FUNC_REVERSE_SUBTRACT};tt[sC]=t.MIN,tt[rC]=t.MAX;let ee={[oC]:t.ZERO,[lC]:t.ONE,[uC]:t.SRC_COLOR,[Kv]:t.SRC_ALPHA,[mC]:t.SRC_ALPHA_SATURATE,[hC]:t.DST_COLOR,[fC]:t.DST_ALPHA,[cC]:t.ONE_MINUS_SRC_COLOR,[Jv]:t.ONE_MINUS_SRC_ALPHA,[pC]:t.ONE_MINUS_DST_COLOR,[dC]:t.ONE_MINUS_DST_ALPHA,[gC]:t.CONSTANT_COLOR,[xC]:t.ONE_MINUS_CONSTANT_COLOR,[vC]:t.CONSTANT_ALPHA,[yC]:t.ONE_MINUS_CONSTANT_ALPHA};function oe(R,$,K,ye,de,ge,He,je,ue,qe){if(R===Es){g===!0&&(Ne(t.BLEND),g=!1);return}if(g===!1&&(he(t.BLEND),g=!0),R!==aC){if(R!==d||qe!==A){if((m!==_o||C!==_o)&&(t.blendEquation(t.FUNC_ADD),m=_o,C=_o),qe)switch(R){case gu:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case sn:t.blendFunc(t.ONE,t.ONE);break;case Yv:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Zv:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Je("WebGLState: Invalid blending: ",R);break}else switch(R){case gu:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case sn:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Yv:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zv:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",R);break}S=null,y=null,E=null,v=null,M.set(0,0,0),w=0,d=R,A=qe}return}de=de||$,ge=ge||K,He=He||ye,($!==m||de!==C)&&(t.blendEquationSeparate(tt[$],tt[de]),m=$,C=de),(K!==S||ye!==y||ge!==E||He!==v)&&(t.blendFuncSeparate(ee[K],ee[ye],ee[ge],ee[He]),S=K,y=ye,E=ge,v=He),(je.equals(M)===!1||ue!==w)&&(t.blendColor(je.r,je.g,je.b,ue),M.copy(je),w=ue),d=R,A=!1}function le(R,$){R.side===xn?Ne(t.CULL_FACE):he(t.CULL_FACE);let K=R.side===Za;$&&(K=!K),_e(K),R.blending===gu&&R.transparent===!1?oe(Es):oe(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),r.setFunc(R.depthFunc),r.setTest(R.depthTest),r.setMask(R.depthWrite),s.setMask(R.colorWrite);let ye=R.stencilWrite;o.setTest(ye),ye&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Be(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?he(t.SAMPLE_ALPHA_TO_COVERAGE):Ne(t.SAMPLE_ALPHA_TO_COVERAGE)}function _e(R){D!==R&&(R?t.frontFace(t.CW):t.frontFace(t.CCW),D=R)}function ne(R){R!==eC?(he(t.CULL_FACE),R!==B&&(R===Xv?t.cullFace(t.BACK):R===tC?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ne(t.CULL_FACE),B=R}function We(R){R!==W&&(V&&t.lineWidth(R),W=R)}function Be(R,$,K){R?(he(t.POLYGON_OFFSET_FILL),(I!==$||k!==K)&&(I=$,k=K,r.getReversed()&&($=-$,K=-K),t.polygonOffset($,K))):Ne(t.POLYGON_OFFSET_FILL)}function Oe(R){R?he(t.SCISSOR_TEST):Ne(t.SCISSOR_TEST)}function Ze(R){R===void 0&&(R=t.TEXTURE0+Y-1),F!==R&&(t.activeTexture(R),F=R)}function dt(R,$,K){K===void 0&&(F===null?K=t.TEXTURE0+Y-1:K=F);let ye=N[K];ye===void 0&&(ye={type:void 0,texture:void 0},N[K]=ye),(ye.type!==R||ye.texture!==$)&&(F!==K&&(t.activeTexture(K),F=K),t.bindTexture(R,$||Ge[R]),ye.type=R,ye.texture=$)}function P(){let R=N[F];R!==void 0&&R.type!==void 0&&(t.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function yt(){try{t.compressedTexImage2D(...arguments)}catch(R){Je("WebGLState:",R)}}function at(){try{t.compressedTexImage3D(...arguments)}catch(R){Je("WebGLState:",R)}}function Rt(){try{t.texSubImage2D(...arguments)}catch(R){Je("WebGLState:",R)}}function Me(){try{t.texSubImage3D(...arguments)}catch(R){Je("WebGLState:",R)}}function Kt(){try{t.compressedTexSubImage2D(...arguments)}catch(R){Je("WebGLState:",R)}}function Ve(){try{t.compressedTexSubImage3D(...arguments)}catch(R){Je("WebGLState:",R)}}function Xe(){try{t.texStorage2D(...arguments)}catch(R){Je("WebGLState:",R)}}function L(){try{t.texStorage3D(...arguments)}catch(R){Je("WebGLState:",R)}}function b(){try{t.texImage2D(...arguments)}catch(R){Je("WebGLState:",R)}}function H(){try{t.texImage3D(...arguments)}catch(R){Je("WebGLState:",R)}}function re(R){return p[R]!==void 0?p[R]:t.getParameter(R)}function te(R,$){p[R]!==$&&(t.pixelStorei(R,$),p[R]=$)}function me(R){J.equals(R)===!1&&(t.scissor(R.x,R.y,R.z,R.w),J.copy(R))}function ve(R){Te.equals(R)===!1&&(t.viewport(R.x,R.y,R.z,R.w),Te.copy(R))}function Q(R,$){let K=u.get($);K===void 0&&(K=new WeakMap,u.set($,K));let ye=K.get(R);ye===void 0&&(ye=t.getUniformBlockIndex($,R.name),t.uniformBlockBinding($,ye,ye),K.set(R,ye))}function j(R,$,K){let de=u.get($).get(R);l[de]!==K&&(t.bindBufferBase(t.UNIFORM_BUFFER,de,K),l[de]=K)}function xe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},p={},F=null,N={},c={},l={},h=new WeakMap,x=[],_=null,g=!1,d=null,m=null,S=null,y=null,C=null,E=null,v=null,M=new Ue(0,0,0),w=0,A=!1,D=null,B=null,W=null,I=null,k=null,J.set(0,0,t.canvas.width,t.canvas.height),Te.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:he,disable:Ne,bindFramebuffer:bt,drawBuffers:ke,useProgram:Qe,setBlending:oe,setMaterial:le,setFlipSided:_e,setCullFace:ne,setLineWidth:We,setPolygonOffset:Be,setScissorTest:Oe,activeTexture:Ze,bindTexture:dt,unbindTexture:P,compressedTexImage2D:yt,compressedTexImage3D:at,texImage2D:b,texImage3D:H,pixelStorei:te,getParameter:re,updateUBOMapping:Q,uniformBlockBinding:j,texStorage2D:Xe,texStorage3D:L,texSubImage2D:Rt,texSubImage3D:Me,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Ve,scissor:me,viewport:ve,reset:xe}}function MU(t,e,a,n,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ie,f=new WeakMap,p=new Set,c,h=new WeakMap,x=new Set,_=new FinalizationRegistry(L=>x.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,b){return g?new OffscreenCanvas(L,b):tf("canvas")}function m(L,b,H){let re=1,te=Xe(L);if((te.width>H||te.height>H)&&(re=H/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let me=Math.floor(re*te.width),ve=Math.floor(re*te.height);c===void 0&&(c=d(me,ve));let Q=b?d(me,ve):c;return Q.width=me,Q.height=ve,Q.getContext("2d").drawImage(L,0,0,me,ve),Ye("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+me+"x"+ve+")."),Q}else return"data"in L&&Ye("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),L;return L}function S(L){return L.generateMipmaps}function y(L){t.generateMipmap(L)}function C(L){return L.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?t.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(L,b,H,re,te,me=!1){if(L!==null){if(t[L]!==void 0)return t[L];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ve;re&&(ve=e.get("EXT_texture_norm16"),ve||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===t.RED&&(H===t.FLOAT&&(Q=t.R32F),H===t.HALF_FLOAT&&(Q=t.R16F),H===t.UNSIGNED_BYTE&&(Q=t.R8),H===t.UNSIGNED_SHORT&&ve&&(Q=ve.R16_EXT),H===t.SHORT&&ve&&(Q=ve.R16_SNORM_EXT)),b===t.RED_INTEGER&&(H===t.UNSIGNED_BYTE&&(Q=t.R8UI),H===t.UNSIGNED_SHORT&&(Q=t.R16UI),H===t.UNSIGNED_INT&&(Q=t.R32UI),H===t.BYTE&&(Q=t.R8I),H===t.SHORT&&(Q=t.R16I),H===t.INT&&(Q=t.R32I)),b===t.RG&&(H===t.FLOAT&&(Q=t.RG32F),H===t.HALF_FLOAT&&(Q=t.RG16F),H===t.UNSIGNED_BYTE&&(Q=t.RG8),H===t.UNSIGNED_SHORT&&ve&&(Q=ve.RG16_EXT),H===t.SHORT&&ve&&(Q=ve.RG16_SNORM_EXT)),b===t.RG_INTEGER&&(H===t.UNSIGNED_BYTE&&(Q=t.RG8UI),H===t.UNSIGNED_SHORT&&(Q=t.RG16UI),H===t.UNSIGNED_INT&&(Q=t.RG32UI),H===t.BYTE&&(Q=t.RG8I),H===t.SHORT&&(Q=t.RG16I),H===t.INT&&(Q=t.RG32I)),b===t.RGB_INTEGER&&(H===t.UNSIGNED_BYTE&&(Q=t.RGB8UI),H===t.UNSIGNED_SHORT&&(Q=t.RGB16UI),H===t.UNSIGNED_INT&&(Q=t.RGB32UI),H===t.BYTE&&(Q=t.RGB8I),H===t.SHORT&&(Q=t.RGB16I),H===t.INT&&(Q=t.RGB32I)),b===t.RGBA_INTEGER&&(H===t.UNSIGNED_BYTE&&(Q=t.RGBA8UI),H===t.UNSIGNED_SHORT&&(Q=t.RGBA16UI),H===t.UNSIGNED_INT&&(Q=t.RGBA32UI),H===t.BYTE&&(Q=t.RGBA8I),H===t.SHORT&&(Q=t.RGBA16I),H===t.INT&&(Q=t.RGBA32I)),b===t.RGB&&(H===t.UNSIGNED_SHORT&&ve&&(Q=ve.RGB16_EXT),H===t.SHORT&&ve&&(Q=ve.RGB16_SNORM_EXT),H===t.UNSIGNED_INT_5_9_9_9_REV&&(Q=t.RGB9_E5),H===t.UNSIGNED_INT_10F_11F_11F_REV&&(Q=t.R11F_G11F_B10F)),b===t.RGBA){let j=me?ef:pt.getTransfer(te);H===t.FLOAT&&(Q=t.RGBA32F),H===t.HALF_FLOAT&&(Q=t.RGBA16F),H===t.UNSIGNED_BYTE&&(Q=j===Lt?t.SRGB8_ALPHA8:t.RGBA8),H===t.UNSIGNED_SHORT&&ve&&(Q=ve.RGBA16_EXT),H===t.SHORT&&ve&&(Q=ve.RGBA16_SNORM_EXT),H===t.UNSIGNED_SHORT_4_4_4_4&&(Q=t.RGBA4),H===t.UNSIGNED_SHORT_5_5_5_1&&(Q=t.RGB5_A1)}return(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(L,b){let H;return L?b===null||b===Ti||b===To?H=t.DEPTH24_STENCIL8:b===fi?H=t.DEPTH32F_STENCIL8:b===vu&&(H=t.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ti||b===To?H=t.DEPTH_COMPONENT24:b===fi?H=t.DEPTH_COMPONENT32F:b===vu&&(H=t.DEPTH_COMPONENT16),H}function M(L,b){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==za&&L.minFilter!==mn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function w(L){let b=new WeakRef(L);n.get(L).__ref=b,x.add(b),_.register(L,b,b)}function A(L){let b=n.get(L).__ref;b!==void 0&&(x.delete(b),_.unregister(b))}function D(L){W(L.target)}function B(L){I(L.target)}function W(L){L.removeEventListener("dispose",D),A(L),Y(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&p.delete(L)}function I(L){L.removeEventListener("dispose",B),A(L),se(L)}function k(){for(let L of x){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):W(b))}x.clear(),p.clear()}function Y(L){let b=n.get(L);if(b.__webglInit===void 0)return;let H=L.source,re=h.get(H);if(re){let te=re[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&V(L),Object.keys(re).length===0&&h.delete(H)}n.remove(L)}function V(L){let b=n.get(L);t.deleteTexture(b.__webglTexture);let H=L.source,re=h.get(H);delete re[b.__cacheKey],r.memory.textures--}function se(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let H=L.depthTexture;if(H&&H.renderTarget===L&&W(H),L.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(b.__webglFramebuffer[te]))for(let me=0;me<b.__webglFramebuffer[te].length;me++)t.deleteFramebuffer(b.__webglFramebuffer[te][me]);else t.deleteFramebuffer(b.__webglFramebuffer[te]);b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer[te])}else{if(Array.isArray(b.__webglFramebuffer))for(let te=0;te<b.__webglFramebuffer.length;te++)t.deleteFramebuffer(b.__webglFramebuffer[te]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&t.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let te=0;te<b.__webglColorRenderbuffer.length;te++)b.__webglColorRenderbuffer[te]&&t.deleteRenderbuffer(b.__webglColorRenderbuffer[te]);b.__webglDepthRenderbuffer&&t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let re=L.textures;for(let te=0,me=re.length;te<me;te++){let ve=n.get(re[te]);ve.__webglTexture&&(t.deleteTexture(ve.__webglTexture),r.memory.textures--),n.remove(re[te])}n.remove(L)}let X=0;function F(){X=0}function N(){return X}function fe(L){X=L}function Le(){let L=X;return L>=i.maxTextures&&Ye("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,L}function J(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function Te(L,b){let H=n.get(L);if(L.isVideoTexture&&Kt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){let re=L.image;if(re===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{le(H,L,b);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);a.bindTexture(t.TEXTURE_2D,H.__webglTexture,t.TEXTURE0+b)}function Ie(L,b){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){le(H,L,b);return}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);a.bindTexture(t.TEXTURE_2D_ARRAY,H.__webglTexture,t.TEXTURE0+b)}function Ge(L,b){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){le(H,L,b);return}a.bindTexture(t.TEXTURE_3D,H.__webglTexture,t.TEXTURE0+b)}function he(L,b){let H=n.get(L);if(L.version>0&&H.__version!==L.version){_e(H,L,b);return}a.bindTexture(t.TEXTURE_CUBE_MAP,H.__webglTexture,t.TEXTURE0+b)}let Ne={[pn]:t.REPEAT,[Xi]:t.CLAMP_TO_EDGE,[Cp]:t.MIRRORED_REPEAT},bt={[za]:t.NEAREST,[MC]:t.NEAREST_MIPMAP_NEAREST,[Bf]:t.NEAREST_MIPMAP_LINEAR,[mn]:t.LINEAR,[nm]:t.LINEAR_MIPMAP_NEAREST,[As]:t.LINEAR_MIPMAP_LINEAR},ke={[EC]:t.NEVER,[ry]:t.ALWAYS,[AC]:t.LESS,[iy]:t.LEQUAL,[LC]:t.EQUAL,[sy]:t.GEQUAL,[wC]:t.GREATER,[IC]:t.NOTEQUAL};function Qe(L,b){if(b.type===fi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===mn||b.magFilter===nm||b.magFilter===Bf||b.magFilter===As||b.minFilter===mn||b.minFilter===nm||b.minFilter===Bf||b.minFilter===As)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(L,t.TEXTURE_WRAP_S,Ne[b.wrapS]),t.texParameteri(L,t.TEXTURE_WRAP_T,Ne[b.wrapT]),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,Ne[b.wrapR]),t.texParameteri(L,t.TEXTURE_MAG_FILTER,bt[b.magFilter]),t.texParameteri(L,t.TEXTURE_MIN_FILTER,bt[b.minFilter]),b.compareFunction&&(t.texParameteri(L,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(L,t.TEXTURE_COMPARE_FUNC,ke[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===za||b.minFilter!==Bf&&b.minFilter!==As||b.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");t.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function tt(L,b){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",D),w(b));let re=b.source,te=h.get(re);te===void 0&&(te={},h.set(re,te));let me=J(b);if(me!==L.__cacheKey){te[me]===void 0&&(te[me]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,H=!0),te[me].usedTimes++;let ve=te[L.__cacheKey];ve!==void 0&&(te[L.__cacheKey].usedTimes--,ve.usedTimes===0&&V(b)),L.__cacheKey=me,L.__webglTexture=te[me].texture}return H}function ee(L,b,H){return Math.floor(Math.floor(L/H)/b)}function oe(L,b,H,re){let me=L.updateRanges;if(me.length===0)a.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,H,re,b.data);else{me.sort((R,$)=>R.start-$.start);let ve=0;for(let R=1;R<me.length;R++){let $=me[ve],K=me[R],ye=$.start+$.count,de=ee(K.start,b.width,4),ge=ee($.start,b.width,4);K.start<=ye+1&&de===ge&&ee(K.start+K.count-1,b.width,4)===de?$.count=Math.max($.count,K.start+K.count-$.start):(++ve,me[ve]=K)}me.length=ve+1;let Q=a.getParameter(t.UNPACK_ROW_LENGTH),j=a.getParameter(t.UNPACK_SKIP_PIXELS),xe=a.getParameter(t.UNPACK_SKIP_ROWS);a.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let R=0,$=me.length;R<$;R++){let K=me[R],ye=Math.floor(K.start/4),de=Math.ceil(K.count/4),ge=ye%b.width,He=Math.floor(ye/b.width),je=de,ue=1;a.pixelStorei(t.UNPACK_SKIP_PIXELS,ge),a.pixelStorei(t.UNPACK_SKIP_ROWS,He),a.texSubImage2D(t.TEXTURE_2D,0,ge,He,je,ue,H,re,b.data)}L.clearUpdateRanges(),a.pixelStorei(t.UNPACK_ROW_LENGTH,Q),a.pixelStorei(t.UNPACK_SKIP_PIXELS,j),a.pixelStorei(t.UNPACK_SKIP_ROWS,xe)}}function le(L,b,H){let re=t.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(re=t.TEXTURE_2D_ARRAY),b.isData3DTexture&&(re=t.TEXTURE_3D);let te=tt(L,b),me=b.source;a.bindTexture(re,L.__webglTexture,t.TEXTURE0+H);let ve=n.get(me);if(me.version!==ve.__version||te===!0){if(a.activeTexture(t.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ue=pt.getPrimaries(pt.workingColorSpace),qe=b.colorSpace===ws?null:pt.getPrimaries(b.colorSpace),nt=b.colorSpace===ws||ue===qe?t.NONE:t.BROWSER_DEFAULT_WEBGL;a.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),a.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),a.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}a.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment);let j=m(b.image,!1,i.maxTextureSize);j=Ve(b,j);let xe=s.convert(b.format,b.colorSpace),R=s.convert(b.type),$=E(b.internalFormat,xe,R,b.normalized,b.colorSpace,b.isVideoTexture);Qe(re,b);let K,ye=b.mipmaps,de=b.isVideoTexture!==!0,ge=ve.__version===void 0||te===!0,He=me.dataReady,je=M(b,j);if(b.isDepthTexture)$=v(b.format===Ls,b.type),ge&&(de?a.texStorage2D(t.TEXTURE_2D,1,$,j.width,j.height):a.texImage2D(t.TEXTURE_2D,0,$,j.width,j.height,0,xe,R,null));else if(b.isDataTexture)if(ye.length>0){de&&ge&&a.texStorage2D(t.TEXTURE_2D,je,$,ye[0].width,ye[0].height);for(let ue=0,qe=ye.length;ue<qe;ue++)K=ye[ue],de?He&&a.texSubImage2D(t.TEXTURE_2D,ue,0,0,K.width,K.height,xe,R,K.data):a.texImage2D(t.TEXTURE_2D,ue,$,K.width,K.height,0,xe,R,K.data);b.generateMipmaps=!1}else de?(ge&&a.texStorage2D(t.TEXTURE_2D,je,$,j.width,j.height),He&&oe(b,j,xe,R)):a.texImage2D(t.TEXTURE_2D,0,$,j.width,j.height,0,xe,R,j.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){de&&ge&&a.texStorage3D(t.TEXTURE_2D_ARRAY,je,$,ye[0].width,ye[0].height,j.depth);for(let ue=0,qe=ye.length;ue<qe;ue++)if(K=ye[ue],b.format!==Ci)if(xe!==null)if(de){if(He)if(b.layerUpdates.size>0){let nt=py(K.width,K.height,b.format,b.type);for(let Ce of b.layerUpdates){let Tt=K.data.subarray(Ce*nt/K.data.BYTES_PER_ELEMENT,(Ce+1)*nt/K.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,Ce,K.width,K.height,1,xe,Tt)}}else a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,K.width,K.height,j.depth,xe,K.data)}else a.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ue,$,K.width,K.height,j.depth,0,K.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?He&&a.texSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,K.width,K.height,j.depth,xe,R,K.data):a.texImage3D(t.TEXTURE_2D_ARRAY,ue,$,K.width,K.height,j.depth,0,xe,R,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{de&&ge&&a.texStorage2D(t.TEXTURE_2D,je,$,ye[0].width,ye[0].height);for(let ue=0,qe=ye.length;ue<qe;ue++)K=ye[ue],b.format!==Ci?xe!==null?de?He&&a.compressedTexSubImage2D(t.TEXTURE_2D,ue,0,0,K.width,K.height,xe,K.data):a.compressedTexImage2D(t.TEXTURE_2D,ue,$,K.width,K.height,0,K.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?He&&a.texSubImage2D(t.TEXTURE_2D,ue,0,0,K.width,K.height,xe,R,K.data):a.texImage2D(t.TEXTURE_2D,ue,$,K.width,K.height,0,xe,R,K.data)}else if(b.isDataArrayTexture)if(de){if(ge&&a.texStorage3D(t.TEXTURE_2D_ARRAY,je,$,j.width,j.height,j.depth),He)if(b.layerUpdates.size>0){let ue=py(j.width,j.height,b.format,b.type);for(let qe of b.layerUpdates){let nt=j.data.subarray(qe*ue/j.data.BYTES_PER_ELEMENT,(qe+1)*ue/j.data.BYTES_PER_ELEMENT);a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,qe,j.width,j.height,1,xe,R,nt)}b.clearLayerUpdates()}else a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,xe,R,j.data)}else a.texImage3D(t.TEXTURE_2D_ARRAY,0,$,j.width,j.height,j.depth,0,xe,R,j.data);else if(b.isData3DTexture)de?(ge&&a.texStorage3D(t.TEXTURE_3D,je,$,j.width,j.height,j.depth),He&&a.texSubImage3D(t.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,xe,R,j.data)):a.texImage3D(t.TEXTURE_3D,0,$,j.width,j.height,j.depth,0,xe,R,j.data);else if(b.isFramebufferTexture){if(ge)if(de)a.texStorage2D(t.TEXTURE_2D,je,$,j.width,j.height);else{let ue=j.width,qe=j.height;for(let nt=0;nt<je;nt++)a.texImage2D(t.TEXTURE_2D,nt,$,ue,qe,0,xe,R,null),ue>>=1,qe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in t){let ue=t.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),j.parentNode!==ue){ue.appendChild(j),p.add(b),ue.onpaint=qe=>{let nt=qe.changedElements;for(let Ce of p)nt.includes(Ce.image)&&(Ce.needsUpdate=!0)},ue.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,j);else{let nt=t.RGBA,Ce=t.RGBA,Tt=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,nt,Ce,Tt,j)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ye.length>0){if(de&&ge){let ue=Xe(ye[0]);a.texStorage2D(t.TEXTURE_2D,je,$,ue.width,ue.height)}for(let ue=0,qe=ye.length;ue<qe;ue++)K=ye[ue],de?He&&a.texSubImage2D(t.TEXTURE_2D,ue,0,0,xe,R,K):a.texImage2D(t.TEXTURE_2D,ue,$,xe,R,K);b.generateMipmaps=!1}else if(de){if(ge){let ue=Xe(j);a.texStorage2D(t.TEXTURE_2D,je,$,ue.width,ue.height)}He&&a.texSubImage2D(t.TEXTURE_2D,0,0,0,xe,R,j)}else a.texImage2D(t.TEXTURE_2D,0,$,xe,R,j);S(b)&&b.mipmapsAutoUpdate===!0&&y(re),ve.__version=me.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function _e(L,b,H){if(b.image.length!==6)return;let re=tt(L,b),te=b.source;a.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+H);let me=n.get(te);if(te.version!==me.__version||re===!0){a.activeTexture(t.TEXTURE0+H);let ve=pt.getPrimaries(pt.workingColorSpace),Q=b.colorSpace===ws?null:pt.getPrimaries(b.colorSpace),j=b.colorSpace===ws||ve===Q?t.NONE:t.BROWSER_DEFAULT_WEBGL;a.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),a.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),a.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),a.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let xe=b.isCompressedTexture||b.image[0].isCompressedTexture,R=b.image[0]&&b.image[0].isDataTexture,$=[];for(let Ce=0;Ce<6;Ce++)!xe&&!R?$[Ce]=m(b.image[Ce],!0,i.maxCubemapSize):$[Ce]=R?b.image[Ce].image:b.image[Ce],$[Ce]=Ve(b,$[Ce]);let K=$[0],ye=s.convert(b.format,b.colorSpace),de=s.convert(b.type),ge=E(b.internalFormat,ye,de,b.normalized,b.colorSpace),He=b.isVideoTexture!==!0,je=me.__version===void 0||re===!0,ue=te.dataReady,qe=M(b,K);Qe(t.TEXTURE_CUBE_MAP,b);let nt;if(b.isDepthTexture){if(ge=v(b.format===Ls,b.type),je)if(He)a.texStorage2D(t.TEXTURE_CUBE_MAP,1,ge,K.width,K.height);else for(let Ce=0;Ce<6;Ce++)a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ge,K.width,K.height,0,ye,de,null)}else if(xe){He&&je&&a.texStorage2D(t.TEXTURE_CUBE_MAP,qe,ge,K.width,K.height);for(let Ce=0;Ce<6;Ce++){nt=$[Ce].mipmaps;for(let Tt=0;Tt<nt.length;Tt++){let fa=nt[Tt];b.format!==Ci?ye!==null?He?ue&&a.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Tt,0,0,fa.width,fa.height,ye,fa.data):a.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Tt,ge,fa.width,fa.height,0,fa.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?ue&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Tt,0,0,fa.width,fa.height,ye,de,fa.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Tt,ge,fa.width,fa.height,0,ye,de,fa.data)}}}else{if(nt=b.mipmaps,He&&je){nt.length>0&&qe++;let Ce=Xe($[0]);a.texStorage2D(t.TEXTURE_CUBE_MAP,qe,ge,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(R){He?ue&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,$[Ce].width,$[Ce].height,ye,de,$[Ce].data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ge,$[Ce].width,$[Ce].height,0,ye,de,$[Ce].data);for(let Tt=0;Tt<nt.length;Tt++){let di=nt[Tt].image[Ce].image;He?ue&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Tt+1,0,0,di.width,di.height,ye,de,di.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Tt+1,ge,di.width,di.height,0,ye,de,di.data)}}else{He?ue&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ye,de,$[Ce]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ge,ye,de,$[Ce]);for(let Tt=0;Tt<nt.length;Tt++){let fa=nt[Tt];He?ue&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Tt+1,0,0,ye,de,fa.image[Ce]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Tt+1,ge,ye,de,fa.image[Ce])}}}S(b)&&b.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),me.__version=te.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function ne(L,b,H,re,te,me){let ve=s.convert(H.format,H.colorSpace),Q=s.convert(H.type),j=E(H.internalFormat,ve,Q,H.normalized,H.colorSpace),xe=n.get(b),R=n.get(H);if(R.__renderTarget=b,!xe.__hasExternalTextures){let $=Math.max(1,b.width>>me),K=Math.max(1,b.height>>me);te===t.TEXTURE_3D||te===t.TEXTURE_2D_ARRAY?a.texImage3D(te,me,j,$,K,b.depth,0,ve,Q,null):a.texImage2D(te,me,j,$,K,0,ve,Q,null)}a.bindFramebuffer(t.FRAMEBUFFER,L),Me(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,te,R.__webglTexture,0,Rt(b)):(te===t.TEXTURE_2D||te>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,re,te,R.__webglTexture,me),a.bindFramebuffer(t.FRAMEBUFFER,null)}function We(L,b,H){if(t.bindRenderbuffer(t.RENDERBUFFER,L),b.depthBuffer){let re=b.depthTexture,te=re&&re.isDepthTexture?re.type:null,me=v(b.stencilBuffer,te),ve=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Me(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Rt(b),me,b.width,b.height):H?t.renderbufferStorageMultisample(t.RENDERBUFFER,Rt(b),me,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,me,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ve,t.RENDERBUFFER,L)}else{let re=b.textures;for(let te=0;te<re.length;te++){let me=re[te],ve=s.convert(me.format,me.colorSpace),Q=s.convert(me.type),j=E(me.internalFormat,ve,Q,me.normalized,me.colorSpace);Me(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Rt(b),j,b.width,b.height):H?t.renderbufferStorageMultisample(t.RENDERBUFFER,Rt(b),j,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,j,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Be(L,b,H){let re=b.isWebGLCubeRenderTarget===!0;if(a.bindFramebuffer(t.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(b.depthTexture);te.__renderTarget=b;let me=re?b.depthTexture.image[0]:b.depthTexture.image;(!te.__webglTexture||me.width!==b.width||me.height!==b.height)&&(me.width=b.width,me.height=b.height,b.depthTexture.needsUpdate=!0),re?he(b.depthTexture,0):Te(b.depthTexture,0);let ve=te.__webglTexture,Q=Rt(b),j=re?t.TEXTURE_CUBE_MAP_POSITIVE_X+H:t.TEXTURE_2D,xe=b.depthTexture.format===Ls?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(b.depthTexture.format===bs)Me(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,xe,j,ve,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,xe,j,ve,0);else if(b.depthTexture.format===Ls)Me(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,xe,j,ve,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,xe,j,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(L){let b=n.get(L),H=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let re=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),re){let te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),b.__depthDisposeCallback=te}b.__boundDepthTexture=re}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let re=0;re<6;re++)Be(b.__webglFramebuffer[re],L,re);else L.texture.mipmaps.length>0?Be(b.__webglFramebuffer[0],L,0):Be(b.__webglFramebuffer,L,0);else if(H){b.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(a.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[re]),b.__webglDepthbuffer[re]===void 0)b.__webglDepthbuffer[re]=t.createRenderbuffer(),We(b.__webglDepthbuffer[re],L,!1);else{let te=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer[re];t.bindRenderbuffer(t.RENDERBUFFER,me),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,me)}}else if(L.texture.mipmaps.length>0?a.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]):a.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),We(b.__webglDepthbuffer,L,!1);else{let te=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,me),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,me)}a.bindFramebuffer(t.FRAMEBUFFER,null)}function Ze(L,b,H){let re=n.get(L);b!==void 0&&ne(re.__webglFramebuffer,L,L.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),H!==void 0&&Oe(L)}function dt(L){let b=L.texture,H=n.get(L),re=n.get(b);L.addEventListener("dispose",B),w(L);let te=L.textures,me=L.isWebGLCubeRenderTarget===!0,ve=te.length>1;if(ve||(re.__webglTexture===void 0&&(re.__webglTexture=t.createTexture()),re.__version=b.version,r.memory.textures++),me){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let j=0;j<b.mipmaps.length;j++)H.__webglFramebuffer[Q][j]=t.createFramebuffer()}else H.__webglFramebuffer[Q]=t.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)H.__webglFramebuffer[Q]=t.createFramebuffer()}else H.__webglFramebuffer=t.createFramebuffer();if(ve)for(let Q=0,j=te.length;Q<j;Q++){let xe=n.get(te[Q]);xe.__webglTexture===void 0&&(xe.__webglTexture=t.createTexture(),r.memory.textures++)}if(L.samples>0&&Me(L)===!1){H.__webglMultisampledFramebuffer=t.createFramebuffer(),H.__webglColorRenderbuffer=[],a.bindFramebuffer(t.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<te.length;Q++){let j=te[Q];H.__webglColorRenderbuffer[Q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);let xe=s.convert(j.format,j.colorSpace),R=s.convert(j.type),$=E(j.internalFormat,xe,R,j.normalized,j.colorSpace,L.isXRRenderTarget===!0),K=Rt(L);t.renderbufferStorageMultisample(t.RENDERBUFFER,K,$,L.width,L.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Q,t.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}t.bindRenderbuffer(t.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=t.createRenderbuffer(),We(H.__webglDepthRenderbuffer,L,!0)),a.bindFramebuffer(t.FRAMEBUFFER,null)}}if(me){a.bindTexture(t.TEXTURE_CUBE_MAP,re.__webglTexture),Qe(t.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)ne(H.__webglFramebuffer[Q][j],L,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else ne(H.__webglFramebuffer[Q],L,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(b)?y(t.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),a.unbindTexture()}else if(ve){for(let Q=0,j=te.length;Q<j;Q++){let xe=te[Q],R=n.get(xe),$=t.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&($=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture($,R.__webglTexture),Qe($,xe),ne(H.__webglFramebuffer,L,xe,t.COLOR_ATTACHMENT0+Q,$,0),S(xe)&&y($)}a.unbindTexture()}else{let Q=t.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(Q,re.__webglTexture),Qe(Q,b),b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)ne(H.__webglFramebuffer[j],L,b,t.COLOR_ATTACHMENT0,Q,j);else ne(H.__webglFramebuffer,L,b,t.COLOR_ATTACHMENT0,Q,0);S(b)?y(Q):b.mipmaps.length>0&&t.texParameteri(Q,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),a.unbindTexture()}L.depthBuffer&&Oe(L)}function P(L){let b=L.textures;for(let H=0,re=b.length;H<re;H++){let te=b[H];if(S(te)&&te.mipmapsAutoUpdate===!0){let me=C(L),ve=n.get(te).__webglTexture;a.bindTexture(me,ve),y(me),a.unbindTexture()}}}let yt=[];function at(L){if(L.samples>0){if(Me(L)===!1){let b=L.textures,H=L.width,re=L.height,te=t.COLOR_BUFFER_BIT,me=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ve=n.get(L),Q=b.length>1;if(Q)for(let xe=0;xe<b.length;xe++)a.bindFramebuffer(t.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,null),a.bindFramebuffer(t.FRAMEBUFFER,ve.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.TEXTURE_2D,null,0);a.bindFramebuffer(t.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?a.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):a.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let xe=0;xe<b.length;xe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(te|=t.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(te|=t.STENCIL_BUFFER_BIT)),Q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let R=n.get(b[xe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,R,0)}t.blitFramebuffer(0,0,H,re,0,0,H,re,te,t.NEAREST),l===!0&&(yt.length=0,yt.push(t.COLOR_ATTACHMENT0+xe),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&yt.push(me),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,yt))}if(a.bindFramebuffer(t.READ_FRAMEBUFFER,null),a.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Q)for(let xe=0;xe<b.length;xe++){a.bindFramebuffer(t.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let R=n.get(b[xe]).__webglTexture;a.bindFramebuffer(t.FRAMEBUFFER,ve.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.TEXTURE_2D,R,0)}a.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let b=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function Rt(L){return Math.min(i.maxSamples,L.samples)}function Me(L){let b=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Kt(L){let b=r.render.frame;f.get(L)!==b&&(f.set(L,b),L.update())}function Ve(L,b){let H=L.colorSpace,re=L.format,te=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==$c&&H!==ws&&(pt.getTransfer(H)===Lt?(re!==Ci||te!==En)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",H)),b}function Xe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=Le,this.resetTextureUnits=F,this.getTextureUnits=N,this.setTextureUnits=fe,this.setTexture2D=Te,this.setTexture2DArray=Ie,this.setTexture3D=Ge,this.setTextureCube=he,this.rebindTextures=Ze,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Me,this.dispose=k}function bU(t,e){function a(n,i=ws){let s,r=pt.getTransfer(i);if(n===En)return t.UNSIGNED_BYTE;if(n===sm)return t.UNSIGNED_SHORT_4_4_4_4;if(n===rm)return t.UNSIGNED_SHORT_5_5_5_1;if(n===ey)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===ty)return t.UNSIGNED_INT_10F_11F_11F_REV;if(n===jv)return t.BYTE;if(n===$v)return t.SHORT;if(n===vu)return t.UNSIGNED_SHORT;if(n===im)return t.INT;if(n===Ti)return t.UNSIGNED_INT;if(n===fi)return t.FLOAT;if(n===Ka)return t.HALF_FLOAT;if(n===ay)return t.ALPHA;if(n===ny)return t.RGB;if(n===Ci)return t.RGBA;if(n===bs)return t.DEPTH_COMPONENT;if(n===Ls)return t.DEPTH_STENCIL;if(n===om)return t.RED;if(n===lm)return t.RED_INTEGER;if(n===Dr)return t.RG;if(n===um)return t.RG_INTEGER;if(n===cm)return t.RGBA_INTEGER;if(n===Ff||n===zf||n===Hf||n===Gf)if(r===Lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ff)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zf)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hf)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gf)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ff)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zf)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hf)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gf)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fm||n===dm||n===hm||n===pm)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===fm)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dm)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hm)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pm)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mm||n===gm||n===xm||n===vm||n===ym||n===kf||n===Sm)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===mm||n===gm)return r===Lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===xm)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===vm)return s.COMPRESSED_R11_EAC;if(n===ym)return s.COMPRESSED_SIGNED_R11_EAC;if(n===kf)return s.COMPRESSED_RG11_EAC;if(n===Sm)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_m||n===Mm||n===bm||n===Tm||n===Cm||n===Em||n===Am||n===Lm||n===wm||n===Im||n===Rm||n===Dm||n===Pm||n===Um)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===_m)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mm)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bm)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tm)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cm)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Em)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Am)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lm)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wm)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Im)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rm)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dm)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pm)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Um)return r===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nm||n===Om||n===Bm)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Nm)return r===Lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Om)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bm)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fm||n===zm||n===Vf||n===Hm)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Fm)return s.COMPRESSED_RED_RGTC1_EXT;if(n===zm)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hm)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===To?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}return{convert:a}}var TU=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CU=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ly=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){let n=new df(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let a=e.cameras[0].viewport,n=new ia({vertexShader:TU,fragmentShader:CU,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new we(new Cr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wy=class extends Yi{constructor(e,a){super();let n=this,i=null,s=1,r=null,o="local-floor",l=1,u=null,f=null,p=null,c=null,h=null,x=null,_=typeof XRWebGLBinding<"u",g=new Ly,d={},m=a.getContextAttributes(),S=null,y=null,C=[],E=[],v=new ie,M=null,w=null,A=new an;A.viewport=new na;let D=new an;D.viewport=new na;let B=[A,D],W=new Qp,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Te=C[J];return Te===void 0&&(Te=new su,C[J]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(J){let Te=C[J];return Te===void 0&&(Te=new su,C[J]=Te),Te.getGripSpace()},this.getHand=function(J){let Te=C[J];return Te===void 0&&(Te=new su,C[J]=Te),Te.getHandSpace()};function Y(J){let Te=E.indexOf(J.inputSource);if(Te===-1)return;let Ie=C[Te];Ie!==void 0&&(Ie.update(J.inputSource,J.frame,u||r),Ie.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",se);for(let J=0;J<C.length;J++){let Te=E[J];Te!==null&&(E[J]=null,C[J].disconnect(Te))}I=null,k=null,g.reset();for(let J in d)delete d[J];if(e.setRenderTarget(S),h=null,c=null,p=null,i=null,y=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),w!==null){let J=w.camera;J.fov=w.fov,J.zoom=w.zoom,J.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return c!==null?c:h},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(i,a)),p},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",V),i.addEventListener("inputsourceschange",se),m.xrCompatible!==!0&&await a.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Ge=null,he=null;m.depth&&(he=m.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,Ie=m.stencil?Ls:bs,Ge=m.stencil?To:Ti);let Ne={colorFormat:a.RGBA8,depthFormat:he,scaleFactor:s};p=this.getBinding(),c=p.createProjectionLayer(Ne),i.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),y=new Ea(c.textureWidth,c.textureHeight,{format:Ci,type:En,depthTexture:new Cs(c.textureWidth,c.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let Ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,a,Ie),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Ea(h.framebufferWidth,h.framebufferHeight,{format:Ci,type:En,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await i.requestReferenceSpace(o),Le.setContext(i),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function se(J){for(let Te=0;Te<J.removed.length;Te++){let Ie=J.removed[Te],Ge=E.indexOf(Ie);Ge>=0&&(E[Ge]=null,C[Ge].disconnect(Ie))}for(let Te=0;Te<J.added.length;Te++){let Ie=J.added[Te],Ge=E.indexOf(Ie);if(Ge===-1){for(let Ne=0;Ne<C.length;Ne++)if(Ne>=E.length){E.push(Ie),Ge=Ne;break}else if(E[Ne]===null){E[Ne]=Ie,Ge=Ne;break}if(Ge===-1)break}let he=C[Ge];he&&he.connect(Ie)}}function X(J,Te){Te===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Te.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let Te=J.near,Ie=J.far;g.texture!==null&&(g.depthNear>0&&(Te=g.depthNear),g.depthFar>0&&(Ie=g.depthFar)),W.near=D.near=A.near=Te,W.far=D.far=A.far=Ie,(I!==W.near||k!==W.far)&&(i.updateRenderState({depthNear:W.near,depthFar:W.far}),I=W.near,k=W.far),W.layers.mask=J.layers.mask|6,A.layers.mask=W.layers.mask&-5,D.layers.mask=W.layers.mask&-3;let Ge=J.parent,he=W.cameras;X(W,Ge);for(let Ne=0;Ne<he.length;Ne++)X(he[Ne],Ge);W.projectionMatrix.copy(A.projectionMatrix),W.projectionMatrixInverse.copy(A.projectionMatrixInverse),w===null&&J.isPerspectiveCamera&&(w={camera:J,fov:J.fov,zoom:J.zoom}),F(J,W,Ge)};function F(J,Te,Ie){Ie===null?J.matrix.copy(Te.matrixWorld):(J.matrix.copy(Ie.matrixWorld),J.matrix.invert(),J.matrix.multiply(Te.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Te.projectionMatrix),J.projectionMatrixInverse.copy(Te.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ap*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(c===null&&h===null))return l},this.setFoveation=function(J){l=J,c!==null&&(c.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(J){return d[J]};let N=null;function fe(J,Te){if(f=Te.getViewerPose(u||r),x=Te,f!==null){let Ie=f.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let Ge=!1;Ie.length!==W.cameras.length&&(W.cameras.length=0,Ge=!0);for(let ke=0;ke<Ie.length;ke++){let Qe=Ie[ke],tt=null;if(h!==null)tt=h.getViewport(Qe);else{let oe=p.getViewSubImage(c,Qe);tt=oe.viewport,ke===0&&(e.setRenderTargetTextures(y,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(y))}let ee=B[ke];ee===void 0&&(ee=new an,ee.layers.enable(ke),ee.viewport=new na,B[ke]=ee),ee.matrix.fromArray(Qe.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Qe.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(tt.x,tt.y,tt.width,tt.height),ke===0&&(W.matrix.copy(ee.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Ge===!0&&W.cameras.push(ee)}let he=i.enabledFeatures;if(he&&he.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){p=n.getBinding();let ke=p.getDepthInformation(Ie[0]);ke&&ke.isValid&&ke.texture&&g.init(ke,i.renderState)}if(he&&he.includes("camera-access")&&_){e.state.unbindTexture(),p=n.getBinding();for(let ke=0;ke<Ie.length;ke++){let Qe=Ie[ke].camera;if(Qe){let tt=d[Qe];tt||(tt=new df,d[Qe]=tt);let ee=p.getCameraImage(Qe);tt.sourceTexture=ee}}}}for(let Ie=0;Ie<C.length;Ie++){let Ge=E[Ie],he=C[Ie];Ge!==null&&he!==void 0&&he.update(Ge,Te,u||r)}N&&N(J,Te),Te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Te}),x=null}let Le=new fE;Le.setAnimationLoop(fe),this.setAnimationLoop=function(J){N=J},this.dispose=function(){}}},EU=new Nt,_E=new et;_E.set(-1,0,0,0,1,0,0,0,1);function AU(t,e){function a(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,fy(t)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function i(g,d,m,S,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(g,d):d.isMeshLambertMaterial?(s(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(g,d),p(g,d)):d.isMeshPhongMaterial?(s(g,d),f(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(g,d),c(g,d),d.isMeshPhysicalMaterial&&h(g,d,y)):d.isMeshMatcapMaterial?(s(g,d),x(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),_(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(r(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,m,S):d.isSpriteMaterial?u(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,a(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,a(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,a(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Za&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,a(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Za&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,a(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,a(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,a(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let m=e.get(d),S=m.envMap,y=m.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(EU.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(_E),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,a(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,a(d.aoMap,g.aoMapTransform))}function r(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,a(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,m,S){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*m,g.scale.value=S*.5,d.map&&(g.map.value=d.map,a(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,a(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,a(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,a(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function f(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function p(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function c(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,a(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,a(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function h(g,d,m){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,a(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,a(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,a(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,a(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,a(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,a(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Za&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,a(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,a(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,a(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,a(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,a(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,a(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,a(d.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){let m=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function LU(t,e,a,n){let i={},s={};function r(m,S){let y=S.program;n.uniformBlockBinding(m,y,i[m.id])}function o(m,S){let y=i[m.id];y===void 0&&(x(m),y=l(m),i[m.id]=y,m.addEventListener("dispose",g));let C=S.program;n.updateUBOMapping(m,C);let E=e.render.frame;s[m.id]!==E&&(u(m),s[m.id]=E)}function l(m){let S=t.createBuffer(),y=m.__size,C=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,y,C),t.bindBuffer(t.UNIFORM_BUFFER,null),S}function u(m){let S=i[m.id],y=m.uniforms,C=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let E=0,v=y.length;E<v;E++){let M=y[E];if(Array.isArray(M))for(let w=0,A=M.length;w<A;w++)f(M[w],E,w,C);else f(M,E,0,C)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(m,S,y,C){if(c(m,S,y,C)===!0){let E=m.__offset,v=m.value;if(Array.isArray(v)){let M=0;for(let w=0;w<v.length;w++){let A=v[w],D=_(A,!0);p(A,m.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,m.__data)}}function p(m,S,y){typeof m=="number"||typeof m=="boolean"?S[y]=m:m.isMatrix3?(S[y]=m.elements[0],S[y+1]=m.elements[1],S[y+2]=m.elements[2],S[y+3]=0,S[y+4]=m.elements[3],S[y+5]=m.elements[4],S[y+6]=m.elements[5],S[y+7]=0,S[y+8]=m.elements[6],S[y+9]=m.elements[7],S[y+10]=m.elements[8],S[y+11]=0):ArrayBuffer.isView(m)?S.set(m.subarray(0,S.length-y),y):m.toArray(S,y)}function c(m,S,y,C){let E=m.value,v=S+"_"+y;if(Array.isArray(E)){C[v]===void 0&&(C[v]=[]);let M=C[v],w=!1;for(let A=0;A<E.length;A++)h(E[A],M,A)===!0&&(w=!0);return w}return h(E,C,v)}function h(m,S,y){if(S[y]===void 0)return typeof m=="number"||typeof m=="boolean"?S[y]=m:ArrayBuffer.isView(m)?S[y]=m.slice():S[y]=m.clone(),!0;{let C=S[y];if(typeof m=="number"||typeof m=="boolean"){if(C!==m)return S[y]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(C.equals(m)===!1)return C.copy(m),!0}}return!1}function x(m){let S=m.uniforms,y=0,C=16;for(let v=0,M=S.length;v<M;v++){let w=Array.isArray(S[v])?S[v]:[S[v]];for(let A=0,D=w.length;A<D;A++){let B=w[A],W=Array.isArray(B.value)?B.value:[B.value],I=Array.isArray(S[v])||Array.isArray(B.value),k=y;for(let V=0,se=W.length;V<se;V++){let X=W[V],F=_(X,I),N=y%C,fe=N%F.boundary,Le=N+fe;y+=fe,Le!==0&&C-Le<F.storage&&(y+=C-Le),V===0&&(k=y),y+=F.storage}let Y=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Y((y-k)/Float32Array.BYTES_PER_ELEMENT),B.__offset=k}}let E=y%C;return E>0&&(y+=C-E),m.__size=y,m.__cache={},this}function _(m,S){let y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=16,y.storage=48):m.isMatrix4?(y.boundary=16,y.storage=64):m.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(y.boundary=16,y.storage=m.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",m),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(m){let S=m.target;S.removeEventListener("dispose",g),t.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function d(){for(let m in i)t.deleteBuffer(i[m]);i={},s={}}return{bind:r,update:o,dispose:d}}var wU=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function IU(){return Ji===null&&(Ji=new lf(wU,16,16,Dr,Ka),Ji.name="DFG_LUT",Ji.minFilter=mn,Ji.magFilter=mn,Ji.wrapS=Xi,Ji.wrapT=Xi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Vm=class{constructor(e={}){let{canvas:a=DC(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:c=!1,outputBufferType:h=En}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=r;let _=h,g=new Set([cm,um,lm]),d=new Set([En,Ti,vu,To,sm,rm]),m=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},C=null,E=null,v=[],M=[],w=null;this.domElement=a,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,B=null,W=null,I=null,k=null;this._outputColorSpace=Sa;let Y=0,V=0,se=null,X=-1,F=null,N=new na,fe=new na,Le=null,J=new Ue(0),Te=0,Ie=a.width,Ge=a.height,he=1,Ne=null,bt=null,ke=new na(0,0,Ie,Ge),Qe=new na(0,0,Ie,Ge),tt=!1,ee=new Mr,oe=new Dp,le=!1,_e=!1,ne=new Nt,We=new O,Be=new na,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function dt(){return se===null?he:1}let P=n;function yt(T,U){return a.getContext(T,U)}let at,Rt,Me,Kt,Ve,Xe,L,b,H,re,te,me,ve,Q,j,xe,R,$,K,ye,de,ge,He;try{let T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${"187"}`),a.addEventListener("webglcontextlost",qe,!1),a.addEventListener("webglcontextrestored",nt,!1),a.addEventListener("webglcontextcreationerror",Ce,!1),P===null){let U="webgl2";if(P=yt(U,T),P===null)throw yt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(T){throw a.removeEventListener("webglcontextlost",qe,!1),a.removeEventListener("webglcontextrestored",nt,!1),a.removeEventListener("webglcontextcreationerror",Ce,!1),Je("WebGLRenderer: "+T.message),T}function je(){at=new GD(P),at.init(),de=new bU(P,at),Rt=new ID(P,at,e,de),Me=new _U(P,at),Rt.reversedDepthBuffer&&c&&Me.buffers.depth.setReversed(!0),W=P.createFramebuffer(),I=P.createFramebuffer(),k=P.createFramebuffer(),Kt=new qD(P),Ve=new oU,Xe=new MU(P,at,Me,Ve,Rt,de,Kt),L=new HD(A),b=new XR(P),ge=new LD(P,b),H=new kD(P,b,Kt,ge),re=new XD(P,H,b,ge,Kt),$=new WD(P,Rt,Xe),j=new RD(Ve),te=new rU(A,L,at,Rt,ge,j),me=new AU(A,Ve),ve=new uU,Q=new mU(at),R=new AD(A,L,Me,re,x,l),xe=new SU(A,re,Rt),He=new LU(P,Kt,Rt,Me),K=new wD(P,at,Kt),ye=new VD(P,at,Kt),Kt.programs=te.programs,A.capabilities=Rt,A.extensions=at,A.properties=Ve,A.renderLists=ve,A.shadowMap=xe,A.state=Me,A.info=Kt}_!==En&&(w=new ZD(_,a.width,a.height,o,i,s));let ue=new wy(A,P);this.xr=ue,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=at.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=at.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(T){T!==void 0&&(he=T,this.setSize(Ie,Ge,!1))},this.getSize=function(T){return T.set(Ie,Ge)},this.setSize=function(T,U,q=!0){if(ue.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=T,Ge=U,a.width=Math.floor(T*he),a.height=Math.floor(U*he),q===!0&&(a.style.width=T+"px",a.style.height=U+"px"),w!==null&&w.setSize(a.width,a.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(Ie*he,Ge*he).floor()},this.setDrawingBufferSize=function(T,U,q){Ie=T,Ge=U,he=q,a.width=Math.floor(T*q),a.height=Math.floor(U*q),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(_===En){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(N)},this.getViewport=function(T){return T.copy(ke)},this.setViewport=function(T,U,q,z){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,U,q,z),Me.viewport(N.copy(ke).multiplyScalar(dt()).round())},this.getScissor=function(T){return T.copy(Qe)},this.setScissor=function(T,U,q,z){T.isVector4?Qe.set(T.x,T.y,T.z,T.w):Qe.set(T,U,q,z),Me.scissor(fe.copy(Qe).multiplyScalar(dt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(T){Me.setScissorTest(tt=T)},this.setOpaqueSort=function(T){Ne=T},this.setTransparentSort=function(T){bt=T},this.getClearColor=function(T){return T.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,q=!0){let z=0;if(T){let G=!1;if(se!==null){let be=se.texture.format;G=g.has(be)}if(G){let be=se.texture.type,Pe=d.has(be),Se=R.getClearColor(),Ee=R.getClearAlpha(),Fe=Se.r,$e=Se.g,st=Se.b;Pe?(m[0]=Fe,m[1]=$e,m[2]=st,m[3]=Ee,P.clearBufferuiv(P.COLOR,0,m)):(S[0]=Fe,S[1]=$e,S[2]=st,S[3]=Ee,P.clearBufferiv(P.COLOR,0,S))}else z|=P.COLOR_BUFFER_BIT}U&&(z|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&P.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){a.removeEventListener("webglcontextlost",qe,!1),a.removeEventListener("webglcontextrestored",nt,!1),a.removeEventListener("webglcontextcreationerror",Ce,!1),R.dispose(),ve.dispose(),Q.dispose(),Xe.dispose(),Ve.dispose(),L.dispose(),re.dispose(),H.dispose(),ge.dispose(),He.dispose(),te.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",ji),ue.removeEventListener("sessionend",Ps),Ai.stop()};function qe(T){T.preventDefault(),ly("WebGLRenderer: Context Lost."),D=!0}function nt(){ly("WebGLRenderer: Context Restored."),D=!1;let T=Kt.autoReset,U=xe.enabled,q=xe.autoUpdate,z=xe.needsUpdate,G=xe.type;je(),Kt.autoReset=T,xe.enabled=U,xe.autoUpdate=q,xe.needsUpdate=z,xe.type=G}function Ce(T){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Tt(T){let U=T.target;U.removeEventListener("dispose",Tt),fa(U)}function fa(T){di(T),Ve.remove(T)}function di(T){let U=Ve.get(T).programs;U!==void 0&&(U.forEach(function(q){te.releaseProgram(q)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,q,z,G,be){U===null&&(U=Oe);let Pe=G.isMesh&&G.matrixWorld.determinantAffine()<0,Se=Pu(T,U,q,z,G);Me.setMaterial(z,Pe);let Ee=q.index,Fe=1;if(z.wireframe===!0){if(Ee=H.getWireframeAttribute(q),Ee===void 0)return;Fe=2}let $e=q.drawRange,st=q.attributes.position,Re=$e.start*Fe,ot=($e.start+$e.count)*Fe;be!==null&&(Re=Math.max(Re,be.start*Fe),ot=Math.min(ot,(be.start+be.count)*Fe)),Ee!==null?(Re=Math.max(Re,0),ot=Math.min(ot,Ee.count)):st!=null&&(Re=Math.max(Re,0),ot=Math.min(ot,st.count));let sa=ot-Re;if(sa<0||sa===1/0)return;ge.setup(G,z,Se,q,Ee);let Dt,Ct=K;if(Ee!==null&&(Dt=b.get(Ee),Ct=ye,Ct.setIndex(Dt)),G.isMesh)z.wireframe===!0?(Me.setLineWidth(z.wireframeLinewidth*dt()),Ct.setMode(P.LINES)):Ct.setMode(P.TRIANGLES);else if(G.isLine){let zt=z.linewidth;zt===void 0&&(zt=1),Me.setLineWidth(zt*dt()),G.isLineSegments?Ct.setMode(P.LINES):G.isLineLoop?Ct.setMode(P.LINE_LOOP):Ct.setMode(P.LINE_STRIP)}else G.isPoints?Ct.setMode(P.POINTS):G.isSprite&&Ct.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(at.get("WEBGL_multi_draw"))Ct.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let zt=G._multiDrawStarts,De=G._multiDrawCounts,Da=G._multiDrawCount,Mt=Ee?b.get(Ee).bytesPerElement:1,da=Ve.get(z).currentProgram.getUniforms();for(let _a=0;_a<Da;_a++)da.setValue(P,"_gl_DrawID",_a),Ct.render(zt[_a]/Mt,De[_a])}else if(G.isInstancedMesh)Ct.renderInstances(Re,sa,G.count);else if(q.isInstancedBufferGeometry){let zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,De=Math.min(q.instanceCount,zt);Ct.renderInstances(Re,sa,De)}else Ct.render(Re,sa)};function Rs(T,U,q,z){B!==null&&T.isNodeMaterial&&B.setObject(z,T),le===!0&&j.setState(T,q,!1),T.transparent===!0&&T.side===xn&&T.forceSinglePass===!1?(T.side=Za,T.needsUpdate=!0,Us(T,U,z),T.side=Rr,T.needsUpdate=!0,Us(T,U,z),T.side=xn):Us(T,U,z)}this.compile=function(T,U,q=null){q===null&&(q=T),B!==null&&B.renderStart(T,U,q),E=Q.get(q),E.init(U),M.push(E),q.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),T!==q&&T.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),_e=this.localClippingEnabled,le=j.init(this.clippingPlanes,_e),le===!0&&j.setGlobalState(this.clippingPlanes,U),B!==null&&xe.render(E.state.shadowsArray,q,U);let z=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let be=G.material;if(be)if(Array.isArray(be))for(let Pe=0;Pe<be.length;Pe++){let Se=be[Pe];Rs(Se,q,U,G),z.add(Se)}else Rs(be,q,U,G),z.add(be)}),E=M.pop(),B!==null&&B.renderEnd(),z},this.compileAsync=function(T,U,q=null){let z=this.compile(T,U,q);return new Promise(G=>{function be(){if(z.forEach(function(Pe){let Ee=Ve.get(Pe).currentProgram;(Ee===void 0||Ee.isReady())&&z.delete(Pe)}),z.size===0){G(T);return}setTimeout(be,10)}at.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Lu=null;function Ds(T){Lu&&Lu(T)}function ji(){Ai.stop()}function Ps(){Ai.start()}let Ai=new fE;Ai.setAnimationLoop(Ds),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(T){Lu=T,ue.setAnimationLoop(T),T===null?Ai.stop():Ai.start()},ue.addEventListener("sessionstart",ji),ue.addEventListener("sessionend",Ps),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(T,U);let q=ue.enabled===!0&&ue.isPresenting===!0,z=w!==null&&(se===null||q)&&w.begin(A,se);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(U),U=ue.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,U,se),E=Q.get(T,M.length),E.init(U),E.state.textureUnits=Xe.getTextureUnits(),M.push(E),ne.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?oe.setFromArrayCamera(U):ee.setFromProjectionMatrix(ne,oi,U.reversedDepth),_e=this.localClippingEnabled,le=j.init(this.clippingPlanes,_e),C=ve.get(T,v.length),C.init(),v.push(C),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Pe=A.xr.getDepthSensingMesh();Pe!==null&&Ao(Pe,U,-1/0,A.sortObjects)}Ao(T,U,0,A.sortObjects),C.finish(),B!==null&&B.updateLights(E.state.lightsArray),A.sortObjects===!0&&C.sort(Ne,bt),Ze=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Ze&&R.addToRenderList(C,T),this.info.autoReset===!0&&this.info.reset(),le===!0&&j.beginShadows();let G=E.state.shadowsArray;if(xe.render(G,T,U),le===!0&&j.endShadows(),(z&&w.hasRenderPass())===!1){let Pe=C.opaque,Se=C.transmissive;if(E.setupLights(),U.isArrayCamera){let Ee=U.cameras;if(Se.length>0)for(let Fe=0,$e=Ee.length;Fe<$e;Fe++){let st=Ee[Fe];wo(Pe,Se,T,st)}Ze&&R.render(T);for(let Fe=0,$e=Ee.length;Fe<$e;Fe++){let st=Ee[Fe];Lo(C,T,st,st.viewport)}}else Se.length>0&&wo(Pe,Se,T,U),Ze&&R.render(T),Lo(C,T,U)}se!==null&&V===0&&(Xe.updateMultisampleRenderTarget(se),Xe.updateRenderTargetMipmap(se)),z&&w.end(A),T.isScene===!0&&T.onAfterRender(A,T,U),ge.resetDefaultState(),X=-1,F=null,M.pop(),M.length>0?(E=M[M.length-1],Xe.setTextureUnits(E.state.textureUnits),le===!0&&j.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?C=v[v.length-1]:C=null,B!==null&&B.renderEnd()};function Ao(T,U,q,z){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let Pe=U.isArrayCamera?oe:ee;if(!T.frustumCulled||T.intersectsFrustum(Pe)){z&&Be.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ne);let Se=re.update(T),Ee=T.material;Ee.visible&&C.push(T,Se,Ee,q,Be.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Pe=U.isArrayCamera?oe:ee;if(!T.frustumCulled||T.intersectsFrustum(Pe)){let Se=re.update(T),Ee=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Be.copy(T.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Be.copy(Se.boundingSphere.center)),Be.applyMatrix4(T.matrixWorld).applyMatrix4(ne)),Array.isArray(Ee)){let Fe=Se.groups;for(let $e=0,st=Fe.length;$e<st;$e++){let Re=Fe[$e],ot=Ee[Re.materialIndex];ot&&ot.visible&&C.push(T,Se,ot,q,Be.z,Re,U)}}else Ee.visible&&C.push(T,Se,Ee,q,Be.z,null,U)}}}let be=T.children;for(let Pe=0,Se=be.length;Pe<Se;Pe++)Ao(be[Pe],U,q,z)}function Lo(T,U,q,z){let{opaque:G,transmissive:be,transparent:Pe}=T;E.setupLightsView(q),le===!0&&j.setGlobalState(A.clippingPlanes,q),z&&Me.viewport(N.copy(z)),G.length>0&&An(G,U,q),be.length>0&&An(be,U,q),Pe.length>0&&An(Pe,U,q),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function wo(T,U,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let Re=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new Ea(1,1,{generateMipmaps:!0,type:Re?Ka:En,minFilter:As,samples:Math.max(4,Rt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let be=E.state.transmissionRenderTarget[z.id],Pe=z.viewport||N;be.setSize(Pe.z*A.transmissionResolutionScale,Pe.w*A.transmissionResolutionScale);let Se=A.getRenderTarget(),Ee=A.getActiveCubeFace(),Fe=A.getActiveMipmapLevel();A.setRenderTarget(be),A.getClearColor(J),Te=A.getClearAlpha(),Te<1&&A.setClearColor(16777215,.5),A.clear(),Ze&&R.render(q);let $e=A.toneMapping;A.toneMapping=Ki;let st=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),le===!0&&j.setGlobalState(A.clippingPlanes,z),An(T,q,z),Xe.updateMultisampleRenderTarget(be),Xe.updateRenderTargetMipmap(be),at.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let ot=0,sa=U.length;ot<sa;ot++){let Dt=U[ot],{object:Ct,geometry:zt,material:De,group:Da}=Dt;if(De.side===xn&&Ct.layers.test(z.layers)){let Mt=De.side;De.side=Za,De.needsUpdate=!0,wu(Ct,q,z,zt,De,Da),De.side=Mt,De.needsUpdate=!0,Re=!0}}Re===!0&&(Xe.updateMultisampleRenderTarget(be),Xe.updateRenderTargetMipmap(be))}A.setRenderTarget(Se,Ee,Fe),A.setClearColor(J,Te),st!==void 0&&(z.viewport=st),A.toneMapping=$e}function An(T,U,q){let z=U.isScene===!0?U.overrideMaterial:null;for(let G=0,be=T.length;G<be;G++){let Pe=T[G],{object:Se,geometry:Ee,group:Fe}=Pe,$e=Pe.material;$e.allowOverride===!0&&z!==null&&($e=z),Se.layers.test(q.layers)&&wu(Se,U,q,Ee,$e,Fe)}}function wu(T,U,q,z,G,be){B!==null&&G.isNodeMaterial&&B.setObject(T,G),T.onBeforeRender(A,U,q,z,G,be),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(A,U,q,z,T,be),G.transparent===!0&&G.side===xn&&G.forceSinglePass===!1?(G.side=Za,G.needsUpdate=!0,A.renderBufferDirect(q,U,z,G,T,be),G.side=Rr,G.needsUpdate=!0,A.renderBufferDirect(q,U,z,G,T,be),G.side=xn):A.renderBufferDirect(q,U,z,G,T,be),T.onAfterRender(A,U,q,z,G,be)}function Iu(T){let U=0;for(let q of T)q.texture!==null&&U++;return U}function Us(T,U,q){U.isScene!==!0&&(U=Oe);let z=Ve.get(T),G=E.state.lights,be=E.state.shadowsArray,Pe=G.state.version,Se=te.getParameters(T,G.state,be,U,q,E.state.lightProbeGridArray),Ee=te.getProgramCacheKey(Se),Fe=z.programs;z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;let $e=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;z.envMap=L.get(T.envMap||z.environment,$e),z.envMapRotation=z.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Fe===void 0&&(T.addEventListener("dispose",Tt),Fe=new Map,z.programs=Fe,z.programVariants=new Map);let st=Fe.get(Ee);if(st!==void 0){if(z.currentProgram===st&&z.lightsStateVersion===Pe)return Du(T,Se),st}else Se.uniforms=te.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,q,Se),T.onBeforeCompile(Se,A),st=te.acquireProgram(Se,Ee),Fe.set(Ee,st),z.uniforms=Se.uniforms;let Re=z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Re.clippingPlanes=j.uniform),Du(T,Se),z.needsLights=Io(T),z.lightsStateVersion=Pe,z.needsLights&&(Re.ambientLightColor.value=G.state.ambient,Re.lightProbe.value=G.state.probe,Re.sunLights.value=G.state.sun,Re.sunLightShadows.value=G.state.sunShadow,Re.directionalLights.value=G.state.directional,Re.directionalLightShadows.value=G.state.directionalShadow,Re.spotLights.value=G.state.spot,Re.spotLightShadows.value=G.state.spotShadow,Re.rectAreaLights.value=G.state.rectArea,Re.ltc_1.value=G.state.rectAreaLTC1,Re.ltc_2.value=G.state.rectAreaLTC2,Re.pointLights.value=G.state.point,Re.pointLightShadows.value=G.state.pointShadow,Re.hemisphereLights.value=G.state.hemi,Re.sunShadowMatrix.value=G.state.sunShadowMatrix,Re.sunShadowCascade.value=G.state.sunShadowCascade,Re.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Re.spotLightMatrix.value=G.state.spotLightMatrix,Re.spotLightMap.value=G.state.spotLightMap,Re.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=Iu(E.state.lightProbeGridArray),z.currentProgram=st,z.uniformsList=null,st}function jf(T,U,q,z,G){let be=Ve.get(T),Pe=be.currentProgram.id+","+z+","+G,Se=be.programVariants.get(Pe);return Se===void 0?(Se=Us(T,U,q),be.programVariants.set(Pe,Se)):(be.currentProgram=Se,be.uniformsList=null,be.outputColorSpace=z,be.toneMapping=G),Se}function Ru(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Su.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Du(T,U){let q=Ve.get(T);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Pu(T,U,q,z,G){U.isScene!==!0&&(U=Oe),Xe.resetTextureUnits();let be=U.fog,Pe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,Se=se===null?A.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:pt.workingColorSpace,Ee=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Fe=L.get(z.envMap||Pe,Ee),$e=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,st=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Re=!!q.morphAttributes.position,ot=!!q.morphAttributes.normal,sa=!!q.morphAttributes.color,Dt=Ki;z.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Dt=A.toneMapping);let Ct=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,zt=Ct!==void 0?Ct.length:0,De=Ve.get(z),Da=E.state.lights;if(le===!0&&(_e===!0||T!==F)){let Pt=T===F&&z.id===X;j.setState(z,T,Pt)}let Mt=!1,da=!1;z.version===De.__version?De.needsLights&&De.lightsStateVersion!==Da.state.version||G.isBatchedMesh&&De.batching===!1||!G.isBatchedMesh&&De.batching===!0||G.isBatchedMesh&&De.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&De.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&De.instancing===!1||!G.isInstancedMesh&&De.instancing===!0||G.isSkinnedMesh&&De.skinning===!1||!G.isSkinnedMesh&&De.skinning===!0||G.isInstancedMesh&&De.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&De.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&De.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&De.instancingMorph===!1&&G.morphTexture!==null||De.envMap!==Fe||z.fog===!0&&De.fog!==be||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==j.numPlanes||De.numIntersection!==j.numIntersection)||De.vertexAlphas!==$e||De.vertexTangents!==st||De.morphTargets!==Re||De.morphNormals!==ot||De.morphColors!==sa||De.morphTargetsCount!==zt||De.numLightProbeGrids!==Iu(E.state.lightProbeGridArray)?Mt=!0:(De.outputColorSpace!==Se||De.toneMapping!==Dt)&&(da=!0):(Mt=!0,De.__version=z.version);let _a=De.currentProgram;(Mt===!0||da===!0)&&(_a=da===!0?jf(z,U,G,Se,Dt):Us(z,U,G),B&&z.isNodeMaterial&&B.onUpdateProgram(z,_a,De));let Ns=!1,ln=!1,Zn=!1,mt=_a.getUniforms(),jt=De.uniforms;if(Me.useProgram(_a.program)&&(Ns=!0,ln=!0,Zn=!0),z.id!==X&&(X=z.id,ln=!0),Ns||F!==T){Me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),mt.setValue(P,"projectionMatrix",T.projectionMatrix),mt.setValue(P,"viewMatrix",T.matrixWorldInverse);let $t=mt.map.cameraPosition;$t!==void 0&&$t.setValue(P,We.setFromMatrixPosition(T.matrixWorld)),Rt.logarithmicDepthBuffer&&mt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&mt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),F!==T&&(F=T,ln=!0,Zn=!0)}if(De.needsLights&&(Da.state.sunShadowMap.length>0&&mt.setValue(P,"sunShadowMap",Da.state.sunShadowMap,Xe),Da.state.directionalShadowMap.length>0&&mt.setValue(P,"directionalShadowMap",Da.state.directionalShadowMap,Xe),Da.state.spotShadowMap.length>0&&mt.setValue(P,"spotShadowMap",Da.state.spotShadowMap,Xe),Da.state.pointShadowMap.length>0&&mt.setValue(P,"pointShadowMap",Da.state.pointShadowMap,Xe)),G.isSkinnedMesh){mt.setOptional(P,G,"bindMatrix"),mt.setOptional(P,G,"bindMatrixInverse");let Pt=G.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),mt.setValue(P,"boneTexture",Pt.boneTexture,Xe))}G.isBatchedMesh&&(mt.setOptional(P,G,"batchingTexture"),mt.setValue(P,"batchingTexture",G._matricesTexture,Xe),mt.setOptional(P,G,"batchingIdTexture"),mt.setValue(P,"batchingIdTexture",G._indirectTexture,Xe),mt.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&mt.setValue(P,"batchingColorTexture",G._colorsTexture,Xe));let Pa=q.morphAttributes;if((Pa.position!==void 0||Pa.normal!==void 0||Pa.color!==void 0)&&$.update(G,q,_a),(ln||De.receiveShadow!==G.receiveShadow)&&(De.receiveShadow=G.receiveShadow,mt.setValue(P,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(jt.envMapIntensity.value=U.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=IU()),ln){if(mt.setValue(P,"toneMappingExposure",A.toneMappingExposure),De.needsLights&&Uu(jt,Zn),be&&z.fog===!0&&me.refreshFogUniforms(jt,be),me.refreshMaterialUniforms(jt,z,he,Ge,E.state.transmissionRenderTarget[T.id]),De.needsLights&&De.numLightProbeGrids>0){let Pt=y,$t=0;for(let ha of E.state.lightProbeGridArray)ha.texture!==null&&(Pt.textures[$t]=ha.texture,Pt.min[$t]=ha.boundingBox.min,Pt.max[$t]=ha.boundingBox.max,Pt.resolution[$t]=ha.resolution,$t++);for(let ha in Pt)Pt[ha].length=$t;jt.probesSH.value=Pt.textures,jt.probesMin.value=Pt.min,jt.probesMax.value=Pt.max,jt.probesResolution.value=Pt.resolution}Su.upload(P,Ru(De),jt,Xe)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Su.upload(P,Ru(De),jt,Xe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&mt.setValue(P,"center",G.center),mt.setValue(P,"modelViewMatrix",G.modelViewMatrix),mt.setValue(P,"normalMatrix",G.normalMatrix),mt.setValue(P,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Pt=z.uniformsGroups;for(let $t=0,ha=Pt.length;$t<ha;$t++){let Os=Pt[$t];He.update(Os,_a),He.bind(Os,_a)}}return _a}function Uu(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Io(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(T,U,q){let z=Ve.get(T);z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ve.get(T.texture).__webglTexture=U,Ve.get(T.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let q=Ve.get(T);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,q=0){se=T,Y=U,V=q;let z=null,G=!1,be=!1;if(T){let Se=Ve.get(T);if(Se.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(P.FRAMEBUFFER,Se.__webglFramebuffer),N.copy(T.viewport),fe.copy(T.scissor),Le=T.scissorTest,Me.viewport(N),Me.scissor(fe),Me.setScissorTest(Le),X=-1;return}else if(Se.__webglFramebuffer===void 0)Xe.setupRenderTarget(T);else if(Se.__hasExternalTextures)Xe.rebindTextures(T,Ve.get(T.texture).__webglTexture,Ve.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let $e=T.depthTexture;if(Se.__boundDepthTexture!==$e){if($e!==null&&Ve.has($e)&&(T.width!==$e.image.width||T.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(T)}}let Ee=T.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(be=!0);let Fe=Ve.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?z=Fe[U][q]:z=Fe[U],G=!0):T.samples>0&&Xe.useMultisampledRTT(T)===!1?z=Ve.get(T).__webglMultisampledFramebuffer:Array.isArray(Fe)?z=Fe[q]:z=Fe,N.copy(T.viewport),fe.copy(T.scissor),Le=T.scissorTest}else N.copy(ke).multiplyScalar(he).floor(),fe.copy(Qe).multiplyScalar(he).floor(),Le=tt;if(q!==0&&(z=W),Me.bindFramebuffer(P.FRAMEBUFFER,z)&&Me.drawBuffers(T,z),Me.viewport(N),Me.scissor(fe),Me.setScissorTest(Le),G){let Se=Ve.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,Se.__webglTexture,q)}else if(be){let Se=U;for(let Ee=0;Ee<T.textures.length;Ee++){let Fe=Ve.get(T.textures[Ee]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ee,Fe.__webglTexture,q,Se)}}else if(T!==null&&q!==0){let Se=Ve.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Se.__webglTexture,q)}X=-1};function Ro(T){let U=Ve.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=Rt.textureFormatReadable(T.format),U.__typeReadable=Rt.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,q,z,G,be,Pe,Se=0){if(!(T&&T.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ee=Ee[Pe],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){Me.bindFramebuffer(P.FRAMEBUFFER,Ee);try{let Fe=T.textures[Se],$e=Fe.format,st=Fe.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Se);let Re=Ro(Fe);if(Re.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-z&&q>=0&&q<=T.height-G&&P.readPixels(U,q,z,G,de.convert($e),de.convert(st),be)}finally{let Fe=se!==null?Ve.get(se).__webglFramebuffer:null;Me.bindFramebuffer(P.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(T,U,q,z,G,be,Pe,Se=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ee=Ee[Pe],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(U>=0&&U<=T.width-z&&q>=0&&q<=T.height-G){Me.bindFramebuffer(P.FRAMEBUFFER,Ee);let Fe=T.textures[Se],$e=Fe.format,st=Fe.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Se);let Re=Ro(Fe);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ot),P.bufferData(P.PIXEL_PACK_BUFFER,be.byteLength,P.STREAM_READ),P.readPixels(U,q,z,G,de.convert($e),de.convert(st),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let sa=se!==null?Ve.get(se).__webglFramebuffer:null;Me.bindFramebuffer(P.FRAMEBUFFER,sa);let Dt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await UC(P,Dt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ot),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,be),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(ot),P.deleteSync(Dt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,q=0){let z=Math.pow(2,-q),G=Math.floor(T.image.width*z),be=Math.floor(T.image.height*z),Pe=U!==null?U.x:0,Se=U!==null?U.y:0;Xe.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,Pe,Se,G,be),Me.unbindTexture()},this.copyTextureToTexture=function(T,U,q=null,z=null,G=0,be=0){let Pe,Se,Ee,Fe,$e,st,Re,ot,sa,Dt=T.isCompressedTexture?T.mipmaps[be]:T.image;if(q!==null)Pe=q.max.x-q.min.x,Se=q.max.y-q.min.y,Ee=q.isBox3?q.max.z-q.min.z:1,Fe=q.min.x,$e=q.min.y,st=q.isBox3?q.min.z:0;else{let mt=Math.pow(2,-G);Pe=Math.floor(Dt.width*mt),Se=Math.floor(Dt.height*mt),T.isDataArrayTexture?Ee=Dt.depth:T.isData3DTexture?Ee=Math.floor(Dt.depth*mt):Ee=1,Fe=0,$e=0,st=0}z!==null?(Re=z.x,ot=z.y,sa=z.z):(Re=0,ot=0,sa=0);let Ct=de.convert(U.format),zt=de.convert(U.type),De;U.isData3DTexture?(Xe.setTexture3D(U,0),De=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Xe.setTexture2DArray(U,0),De=P.TEXTURE_2D_ARRAY):(Xe.setTexture2D(U,0),De=P.TEXTURE_2D),Me.activeTexture(P.TEXTURE0),Me.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),Me.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Me.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let Da=Me.getParameter(P.UNPACK_ROW_LENGTH),Mt=Me.getParameter(P.UNPACK_IMAGE_HEIGHT),da=Me.getParameter(P.UNPACK_SKIP_PIXELS),_a=Me.getParameter(P.UNPACK_SKIP_ROWS),Ns=Me.getParameter(P.UNPACK_SKIP_IMAGES);Me.pixelStorei(P.UNPACK_ROW_LENGTH,Dt.width),Me.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Dt.height),Me.pixelStorei(P.UNPACK_SKIP_PIXELS,Fe),Me.pixelStorei(P.UNPACK_SKIP_ROWS,$e),Me.pixelStorei(P.UNPACK_SKIP_IMAGES,st);let ln=T.isDataArrayTexture||T.isData3DTexture,Zn=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let mt=Ve.get(T),jt=Ve.get(U),Pa=Ve.get(mt.__renderTarget),Pt=Ve.get(jt.__renderTarget);Me.bindFramebuffer(P.READ_FRAMEBUFFER,Pa.__webglFramebuffer),Me.bindFramebuffer(P.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let $t=0;$t<Ee;$t++)ln&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ve.get(T).__webglTexture,G,st+$t),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ve.get(U).__webglTexture,be,sa+$t)),P.blitFramebuffer(Fe,$e,Fe+Pe,$e+Se,Re,ot,Re+Pe,ot+Se,P.DEPTH_BUFFER_BIT,P.NEAREST);Me.bindFramebuffer(P.READ_FRAMEBUFFER,null),Me.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||Ve.has(T)){let mt=Ve.get(T),jt=Ve.get(U);Me.bindFramebuffer(P.READ_FRAMEBUFFER,I),Me.bindFramebuffer(P.DRAW_FRAMEBUFFER,k);for(let Pa=0;Pa<Ee;Pa++)ln?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,mt.__webglTexture,G,st+Pa):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mt.__webglTexture,G),Zn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,jt.__webglTexture,be,sa+Pa):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,jt.__webglTexture,be),G!==0?P.blitFramebuffer(Fe,$e,Fe+Pe,$e+Se,Re,ot,Re+Pe,ot+Se,P.COLOR_BUFFER_BIT,P.NEAREST):Zn?P.copyTexSubImage3D(De,be,Re,ot,sa+Pa,Fe,$e,Pe,Se):P.copyTexSubImage2D(De,be,Re,ot,Fe,$e,Pe,Se);Me.bindFramebuffer(P.READ_FRAMEBUFFER,null),Me.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Zn?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(De,be,Re,ot,sa,Pe,Se,Ee,Ct,zt,Dt.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(De,be,Re,ot,sa,Pe,Se,Ee,Ct,Dt.data):P.texSubImage3D(De,be,Re,ot,sa,Pe,Se,Ee,Ct,zt,Dt):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,be,Re,ot,Pe,Se,Ct,zt,Dt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,be,Re,ot,Dt.width,Dt.height,Ct,Dt.data):P.texSubImage2D(P.TEXTURE_2D,be,Re,ot,Pe,Se,Ct,zt,Dt);Me.pixelStorei(P.UNPACK_ROW_LENGTH,Da),Me.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Mt),Me.pixelStorei(P.UNPACK_SKIP_PIXELS,da),Me.pixelStorei(P.UNPACK_SKIP_ROWS,_a),Me.pixelStorei(P.UNPACK_SKIP_IMAGES,Ns),be===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&P.generateMipmap(De),Me.unbindTexture()},this.initRenderTarget=function(T){Ve.get(T).__webglFramebuffer===void 0&&Xe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xe.setTextureCube(T,0):T.isData3DTexture?Xe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xe.setTexture2DArray(T,0):Xe.setTexture2D(T,0),Me.unbindTexture()},this.resetState=function(){Y=0,V=0,se=null,Me.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let a=this.getContext();a.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),a.unpackColorSpace=pt._getUnpackColorSpace()}};var Xm=class extends go{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new la;e.deleteAttribute("uv");let a=new nn({side:Za}),n=new nn,i=new Ir(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new we(e,a);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new ci(e,n,6),o=new Ha;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let l=new we(e,bu(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let u=new we(e,bu(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let f=new we(e,bu(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let p=new we(e,bu(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let c=new we(e,bu(20));c.position.set(3.235,11.486,-12.541),c.scale.set(2.5,2,.1),this.add(c);let h=new we(e,bu(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(a=>{a.isMesh&&(e.add(a.geometry),e.add(a.material))});for(let a of e)a.dispose()}};function bu(t){return new Tf({color:0,emissive:16777215,emissiveIntensity:t})}var Tu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},DU=new So(-1,1,1,-1,0,1),Iy=class extends Aa{constructor(){super(),this.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new St([0,2,0,0,2,0],2))}},PU=new Iy,Pr=class{constructor(e){this._mesh=new we(PU,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,DU)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ym=class extends Xn{constructor(e,a="tDiffuse"){super(),this.textureID=a,this.uniforms=null,this.material=null,e instanceof ia?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Is.clone(e.uniforms),this.material=new ia({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Pr(this.material)}render(e,a,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Kf=class extends Xn{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},Zm=class extends Xn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Km=class{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){let n=e.getSize(new ie);this._width=n.width,this._height=n.height,a=new Ea(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ka}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ym(Tu),this.copyPass.material.blending=Es,this.timer=new wf}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let a=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Kf!==void 0&&(r instanceof Kf?n=!0:r instanceof Zm&&(n=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){let a=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Jm=class extends Xn{constructor(e,a,n=null,i=null,s=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ue}render(e,a,n){let i=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}};var ME={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Cu=class t extends Xn{constructor(e,a=1,n,i){super(),this.strength=a,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new Ue(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ea(s,r,{type:Ka,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let p=new Ea(s,r,{type:Ka,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+f,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let c=new Ea(s,r,{type:Ka,depthBuffer:!1});c.texture.name="UnrealBloomPass.v"+f,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),s=Math.round(s/2),r=Math.round(r/2)}let o=ME;this.highPassUniforms=Is.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ia({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ie(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Is.clone(Tu.uniforms),this.blendMaterial=new ia({uniforms:this.copyUniforms,vertexShader:Tu.vertexShader,fragmentShader:Tu.fragmentShader,premultipliedAlpha:!0,blending:sn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ue,this._oldClearAlpha=1,this._basic=new kn,this._fsQuad=new Pr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,a){let n=Math.round(e/2),i=Math.round(a/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ie(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,a,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let a=[],n=e/3;for(let r=0;r<e;r++)a.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let i=[],s=[];for(let r=1;r<e;r+=2){let o=a[r],l=r+1<e?a[r+1]:0,u=o+l;i.push((r*o+(r+1)*l)/u),s.push(u)}return new ia({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},centerWeight:{value:a[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new ia({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Cu.BlurDirectionX=new ie(1,0);Cu.BlurDirectionY=new ie(0,1);var Jf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Qm=class extends Xn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Is.clone(Jf.uniforms),this.material=new fu({name:Jf.name,uniforms:this.uniforms,vertexShader:Jf.vertexShader,fragmentShader:Jf.fragmentShader}),this._fsQuad=new Pr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===Lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Rf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Df?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Pf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Mo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Of?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Uf&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var kt=new Nt,on=new O,Ia=new li,Ra=new O,Eu=new ui,Ry=new Ue,$m=new Ue,Yn=new Ue(2275558),UU=new Ue(2275558),NU=new Ue(14259230),OU=new Ue(6514417);function BU(){try{let t=document.createElement("canvas"),e=t.getContext("webgl2")||t.getContext("webgl");if(!e)return!0;let a=e.getExtension("WEBGL_debug_renderer_info"),n=a?a.UNMASKED_RENDERER_WEBGL:e.RENDERER,i=String(e.getParameter(n)||"");return e.getExtension("WEBGL_lose_context")?.loseContext(),/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(i)}catch{return!0}}function FU(t){let a=Math.min(16,t),n=document.createElement("canvas");n.width=1024,n.height=1024;let i=n.getContext("2d");i.fillStyle="#090e18",i.fillRect(0,0,1024,1024);for(let d=0;d<240;d++){let m=d/240*1024;i.fillStyle=d%2===0?"rgba(255,255,255,0.016)":"rgba(0,0,0,0.06)",i.fillRect(m,0,2,1024)}for(let d=0;d<1024;d+=128)i.fillStyle=d%256===0?"rgba(148, 163, 184, 0.045)":"rgba(2, 6, 23, 0.25)",i.fillRect(0,d+4,1024,120),i.fillStyle="rgba(0, 0, 0, 0.72)",i.fillRect(0,d,1024,4),i.fillStyle="rgba(148, 163, 184, 0.16)",i.fillRect(0,d+4,1024,2);let s=[1024*.23,1024*.5,1024*.77];s.forEach(d=>{i.fillStyle="rgba(15, 23, 42, 0.65)",i.fillRect(d-54,0,108,1024),i.fillStyle="rgba(148, 163, 184, 0.16)",i.fillRect(d-54,0,2,1024),i.fillRect(d+52,0,2,1024)});let r=[1024*.1,1024*.365,1024*.635,1024*.9];r.forEach((d,m)=>{let S=m===0||m===r.length-1;i.fillStyle=S?"rgba(186, 230, 253, 0.52)":"rgba(148, 163, 184, 0.24)",i.fillRect(d-(S?5:2),0,S?10:4,1024)}),i.strokeStyle="rgba(125, 211, 252, 0.26)",i.lineWidth=5,s.forEach(d=>{for(let m=64;m<1024;m+=256)i.beginPath(),i.moveTo(d-26,m+18),i.lineTo(d,m-10),i.lineTo(d+26,m+18),i.stroke()});let o=new bi(n);o.colorSpace=Sa,o.wrapS=pn,o.wrapT=pn,o.repeat.set(1,13),o.anisotropy=a;let l=document.createElement("canvas");l.width=512,l.height=512;let u=l.getContext("2d");u.fillStyle="#b4b4b4",u.fillRect(0,0,512,512),[512*.23,512*.5,512*.77].forEach(d=>{u.fillStyle="#424242",u.fillRect(d-26,0,52,512)});for(let d=0;d<512;d+=64)u.fillStyle="#dcdcdc",u.fillRect(0,d,512,3);let f=new bi(l);f.wrapS=pn,f.wrapT=pn,f.repeat.set(1,13),f.anisotropy=a;let p=document.createElement("canvas");p.width=512,p.height=512;let c=p.getContext("2d");c.fillStyle="#808080",c.fillRect(0,0,512,512);for(let d=0;d<512;d+=64)c.fillStyle="#242424",c.fillRect(0,d,512,3),c.fillStyle="#c8c8c8",c.fillRect(0,d+3,512,2);[512*.1,512*.365,512*.635,512*.9].forEach(d=>{c.fillStyle="#303030",c.fillRect(d-2,0,4,512)});let h=new bi(p);h.wrapS=pn,h.wrapT=pn,h.repeat.set(1,13),h.anisotropy=a;let x=document.createElement("canvas");x.width=512,x.height=512;let _=x.getContext("2d");_.fillStyle="#000000",_.fillRect(0,0,512,512),_.fillStyle="#ffffff",_.fillRect(512*.1-3,0,6,512),_.fillRect(512*.9-3,0,6,512),_.fillStyle="#666666",_.fillRect(512*.365-1,0,2,512),_.fillRect(512*.635-1,0,2,512),_.strokeStyle="#bbbbbb",_.lineWidth=3,[512*.23,512*.5,512*.77].forEach(d=>{for(let m=32;m<512;m+=128)_.beginPath(),_.moveTo(d-13,m+9),_.lineTo(d,m-5),_.lineTo(d+13,m+9),_.stroke()});let g=new bi(x);return g.colorSpace=Sa,g.wrapS=pn,g.wrapT=pn,g.repeat.set(1,13),g.anisotropy=a,{albedo:o,roughness:f,bump:h,emissive:g}}function zU(){let t=document.createElement("canvas");t.width=256,t.height=64;let e=t.getContext("2d");e.fillStyle="#180c05",e.fillRect(0,0,256,64),e.fillStyle="#ff9900";for(let n=-64;n<320;n+=32)e.beginPath(),e.moveTo(n,64),e.lineTo(n+16,64),e.lineTo(n+36,0),e.lineTo(n+20,0),e.closePath(),e.fill();let a=new bi(t);return a.colorSpace=Sa,a.wrapS=pn,a.wrapT=pn,a}function HU(){let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d"),a=e.createRadialGradient(64,64,2,64,64,62);a.addColorStop(0,"rgba(255, 255, 255, 0.95)"),a.addColorStop(.3,"rgba(125, 211, 252, 0.45)"),a.addColorStop(.7,"rgba(56, 189, 248, 0.12)"),a.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=a,e.fillRect(0,0,128,128);let n=new bi(t);return n.colorSpace=Sa,n}function GU(){let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d"),a=e.createRadialGradient(64,64,6,64,64,60);a.addColorStop(0,"rgba(0, 0, 0, 0.82)"),a.addColorStop(.5,"rgba(0, 0, 0, 0.36)"),a.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=a,e.fillRect(0,0,128,128);let n=new bi(t);return n.colorSpace=Sa,n}var eg=class{constructor(e,a){this.segments=e,this.history=new Float32Array(e*3),this.positions=new Float32Array(e*2*3);let n=new Float32Array(e*2*2),i=[];for(let s=0;s<e;s++){let r=s/(e-1);if(n[s*4]=r,n[s*4+1]=0,n[s*4+2]=r,n[s*4+3]=1,s<e-1){let o=s*2,l=o+1,u=o+2,f=o+3;i.push(o,l,u,l,f,u)}}this.geometry=new Aa,this.geometry.setAttribute("position",new Cn(this.positions,3)),this.geometry.setAttribute("uv",new Cn(n,2)),this.geometry.setIndex(i),this.material=new ia({uniforms:{uColor:{value:new Ue(2275558)},uOpacity:{value:.46}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float fadeLength = pow(1.0 - vUv.x, 1.85);
          float edgeSoft = sin(vUv.y * 3.14159265);
          float core = pow(edgeSoft, 0.65);
          vec3 col = mix(uColor, vec3(1.0), core * 0.45 * fadeLength);
          gl_FragColor = vec4(col, fadeLength * core * uOpacity);
        }
      `,transparent:!0,depthWrite:!1,blending:sn,side:xn}),this.mesh=new we(this.geometry,this.material),this.mesh.frustumCulled=!1,this.halfWidth=a}reset(e,a,n){for(let i=0;i<this.segments;i++)this.history[i*3]=e,this.history[i*3+1]=a,this.history[i*3+2]=n+i*.25;this.rebuildVertices()}update(e,a,n,i,s){let r=i*s;for(let o=this.segments-1;o>0;o--){let l=o*3,u=(o-1)*3;this.history[l]=this.history[u],this.history[l+1]=this.history[u+1],this.history[l+2]=this.history[u+2]+r}this.history[0]=e,this.history[1]=a,this.history[2]=n,this.rebuildVertices()}rebuildVertices(){for(let e=0;e<this.segments;e++){let a=1-e/(this.segments-1),n=this.halfWidth*(.2+.8*a),i=this.history[e*3],s=this.history[e*3+1],r=this.history[e*3+2],o=e*6;this.positions[o]=i,this.positions[o+1]=s-n,this.positions[o+2]=r,this.positions[o+3]=i,this.positions[o+4]=s+n,this.positions[o+5]=r}this.geometry.attributes.position.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function bE(t){let e=BU(),a=Math.max(t.clientWidth,320),n=Math.max(t.clientHeight,240),i=new Vm({antialias:!e,powerPreference:"high-performance",alpha:!1,stencil:!1});i.outputColorSpace=Sa,i.toneMapping=Mo,i.toneMappingExposure=.92,i.setPixelRatio(e?1:Math.min(window.devicePixelRatio,2)),i.setSize(a,n),i.shadowMap.enabled=!e,i.shadowMap.type=$p,i.domElement.style.display="block",i.domElement.style.width="100%",i.domElement.style.height="100%",t.appendChild(i.domElement);let s=new go;s.background=new Ue(263952),s.fog=new sf(263952,.0145);let r=new _u(i),o=r.fromScene(new Xm,.04).texture;s.environment=o,s.environmentIntensity=.65,r.dispose();let l=new an(58,a/n,.1,160);l.position.set(0,2.7,7.4),l.lookAt(0,2.1,-18);let u=null,f=null;e||(u=new Km(i),u.addPass(new Jm(s,l)),f=new Cu(new ie(Math.max(1,a*.5),Math.max(1,n*.5)),.28,.38,.86),u.addPass(f),u.addPass(new Qm));let p=new Ef(7252184,725021,.62);s.add(p);let c=new hu(16115408,1.45);c.position.set(8,15,11),e||(c.castShadow=!0,c.shadow.mapSize.set(1024,1024),c.shadow.camera.near=1,c.shadow.camera.far=52,c.shadow.camera.left=-10,c.shadow.camera.right=10,c.shadow.camera.top=10,c.shadow.camera.bottom=-10,c.shadow.bias=-5e-4,c.shadow.normalBias=.02),s.add(c);let h=new hu(2275558,.92);h.position.set(-10,4.5,-24),s.add(h);let x=new Ir(2275558,1.75,13,1.7);x.position.set(0,.72,.3),s.add(x);let _=new Ir(2275558,2.6,36,1.5);_.position.set(0,2.5,-82),s.add(_);let g=FU(i.capabilities.getMaxAnisotropy()),d=zU(),m=HU(),S=GU(),y=new nn({color:16777215,map:g.albedo,roughnessMap:g.roughness,bumpMap:g.bump,bumpScale:.04,emissive:new Ue(2275558),emissiveMap:g.emissive,emissiveIntensity:.36,roughness:.86,metalness:.24}),C=new Er({color:15134714,metalness:.88,roughness:.2,clearcoat:e?0:1,clearcoatRoughness:.1}),E=new Er({color:661807,metalness:.25,roughness:.06,clearcoat:e?0:1,clearcoatRoughness:.05,iridescence:e?0:.9,iridescenceIOR:1.35}),v=new nn({color:1120036,roughness:.78,metalness:.22}),M=new Er({color:16172115,metalness:.92,roughness:.22,clearcoat:e?0:.4}),w=new nn({color:5399162,roughness:.34,metalness:.86}),A=new nn({color:3718648,emissive:new Ue(2275558),emissiveIntensity:1.15,roughness:.2,metalness:.18}),D=new nn({color:1120295,roughness:.56,metalness:.58}),B=new nn({color:1994655,emissive:new Ue(1608120),emissiveIntensity:.72,roughness:.28,metalness:.22}),W=new nn({color:16777215,map:d,emissive:new Ue(14247936),emissiveMap:d,emissiveIntensity:1.05,roughness:.34,metalness:.25}),I=new nn({color:16007006,emissive:14753096,emissiveIntensity:1.35,roughness:.22,metalness:.14}),k=new Er({color:8246268,emissive:959977,emissiveIntensity:1.25,roughness:.12,metalness:.22,clearcoat:e?0:.85}),Y=new Cr(2.45*3.7,145,1,1),V=new we(Y,y);V.rotation.x=-Math.PI/2,V.position.set(0,0,-52),V.receiveShadow=!e,s.add(V);let se=new we(Y,y);se.rotation.x=Math.PI/2,se.position.set(0,5,-52),s.add(se);let X=new la(.16,.13,145);[[-2.45*1.68,.085],[2.45*1.68,.085],[-2.45*1.68,4.915],[2.45*1.68,4.915]].forEach(([pe,ht])=>{let ze=new we(X,B);ze.position.set(pe,ht,-52),s.add(ze)});let N=20,fe=6.4,Le=new Float32Array(N);for(let pe=0;pe<N;pe++)Le[pe]=10-pe*fe;let J=new la(.44,5.3,.56),Te=new la(.26,1.45,.48),Ie=new la(2.45*4,.32,.52),Ge=new la(.09,2.8,.22),he=new ci(J,D,N*2),Ne=new ci(Te,w,N*4),bt=new ci(Ie,D,N*2),ke=new ci(Ge,B,N*2);[he,Ne,bt,ke].forEach(pe=>{pe.frustumCulled=!1,s.add(pe)});function Qe(){let pe=2.45*1.88,ht=2.45*1.66;for(let ze=0;ze<N;ze++){let Et=Le[ze];Ia.identity(),Ra.set(1,1,1),kt.compose(on.set(-pe,2.5,Et),Ia,Ra),he.setMatrixAt(ze*2,kt),kt.compose(on.set(pe,2.5,Et),Ia,Ra),he.setMatrixAt(ze*2+1,kt),kt.compose(on.set(0,5.22,Et),Ia,Ra),bt.setMatrixAt(ze*2,kt),kt.compose(on.set(0,-.22,Et),Ia,Ra),bt.setMatrixAt(ze*2+1,kt),kt.compose(on.set(-ht,2.5,Et),Ia,Ra),ke.setMatrixAt(ze*2,kt),kt.compose(on.set(ht,2.5,Et),Ia,Ra),ke.setMatrixAt(ze*2+1,kt),Eu.set(0,0,-.62),Ia.setFromEuler(Eu),kt.compose(on.set(-pe+.52,4.42,Et),Ia,Ra),Ne.setMatrixAt(ze*4,kt),kt.compose(on.set(pe-.52,.58,Et),Ia,Ra),Ne.setMatrixAt(ze*4+1,kt),Eu.set(0,0,.62),Ia.setFromEuler(Eu),kt.compose(on.set(pe-.52,4.42,Et),Ia,Ra),Ne.setMatrixAt(ze*4+2,kt),kt.compose(on.set(-pe+.52,.58,Et),Ia,Ra),Ne.setMatrixAt(ze*4+3,kt)}he.instanceMatrix.needsUpdate=!0,Ne.instanceMatrix.needsUpdate=!0,bt.instanceMatrix.needsUpdate=!0,ke.instanceMatrix.needsUpdate=!0}Qe();let tt=new Gn;tt.position.set(0,2.5,-104);let ee=new xo(7.2,48),oe=new ia({uniforms:{uTime:{value:0},uColor:{value:new Ue(58879)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        float angle = atan(p.y, p.x);
        float rings = sin(r * 14.0 - uTime * 4.5) * 0.5 + 0.5;
        float swirl = sin(angle * 6.0 + r * 6.0 - uTime * 2.5) * 0.5 + 0.5;
        float core = exp(-r * 2.8);
        float ringGlow = exp(-abs(r - 0.62) * 14.0) * 1.15;
        float alpha = clamp((core + ringGlow + rings * swirl * 0.25) * smoothstep(1.0, 0.15, r), 0.0, 1.0);
        vec3 col = mix(uColor, vec3(0.85, 0.94, 1.0), core * 0.55 + ringGlow * 0.35);
        gl_FragColor = vec4(col * 0.9, alpha * 0.68);
      }
    `,transparent:!0,depthWrite:!1,blending:sn,fog:!1}),le=new we(ee,oe);tt.add(le);let _e=new qn(4.8,.14,12,48),ne=new we(_e,B),We=new qn(3.4,.09,10,36),Be=new we(We,M);tt.add(ne,Be),s.add(tt);let Oe=new Gn,Ze=new vo;Ze.moveTo(0,.42),Ze.lineTo(.48,.22),Ze.lineTo(.56,-.14),Ze.lineTo(.28,-.38),Ze.lineTo(-.28,-.38),Ze.lineTo(-.56,-.14),Ze.lineTo(-.48,.22),Ze.closePath();let dt=new uu(Ze,{depth:.92,bevelEnabled:!0,bevelThickness:.12,bevelSize:.08,bevelSegments:3});dt.center();let P=new we(dt,C);P.castShadow=!e,Oe.add(P);let yt=new cu(.36,20,14,0,Math.PI*2,0,Math.PI*.58);yt.scale(1.05,.72,1.75);let at=new we(yt,E);at.position.set(0,.24,-.04),Oe.add(at);let Rt=new la(.52,.24,1.18),Me=new we(Rt,v);Me.position.set(0,-.24,.02),Oe.add(Me);let Kt=new Tr(.28,0),Ve=new we(Kt,A);Ve.position.set(0,.02,-.56),Oe.add(Ve);let Xe=new qn(.84,.048,12,36),L=new we(Xe,C);Oe.add(L);let b=new qn(.68,.036,10,30),H=new we(b,M);H.rotation.x=Math.PI/2,Oe.add(H);let re=new vo;re.moveTo(0,0),re.lineTo(.84,-.14),re.lineTo(.76,.08),re.lineTo(.12,.16),re.closePath();let te=new uu(re,{depth:.44,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2});te.center();let me=new we(te,v);me.position.set(.78,-.02,.14);let ve=new we(te,v);ve.scale.x=-1,ve.position.set(-.78,-.02,.14),Oe.add(me,ve);let Q=new la(.08,.08,.52),j=new we(Q,A);j.position.set(1.18,-.08,.18);let xe=new we(Q,A);xe.position.set(-1.18,-.08,.18);let R=new la(.05,.34,.38),$=new we(R,C);$.position.set(1.14,.08,.2),$.rotation.z=-.22;let K=new we(R,C);K.position.set(-1.14,.08,.2),K.rotation.z=.22,Oe.add(j,xe,$,K);let ye=[new ie(.11,0),new ie(.21,.12),new ie(.16,.3)],de=new bf(ye,18);de.rotateX(Math.PI/2);let ge=new we(de,w);ge.position.set(-.24,-.04,.48);let He=new we(de,w);He.position.set(.24,-.04,.48),Oe.add(ge,He);let je=new ru(.15,.85,16,1,!0);je.rotateX(Math.PI/2),je.translate(0,0,.42);let ue=new ia({uniforms:{uTime:{value:0},uColor:{value:new Ue(58879)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        float flicker = 0.82 + 0.18 * sin(uTime * 48.0 + vUv.y * 18.0);
        float taper = pow(1.0 - vUv.y, 1.45);
        vec3 col = mix(uColor, vec3(1.0, 1.0, 1.0), pow(taper, 1.6) * 0.75);
        gl_FragColor = vec4(col * 1.6, taper * flicker * 0.92);
      }
    `,transparent:!0,depthWrite:!1,blending:sn,side:xn}),qe=new we(je,ue);qe.position.set(-.24,-.04,.56);let nt=new we(je,ue);nt.position.set(.24,-.04,.56);let Ce=new xo(.125,16),Tt=new we(Ce,A);Tt.position.set(-.24,-.04,.61);let fa=new we(Ce,A);fa.position.set(.24,-.04,.61),Oe.add(qe,nt,Tt,fa);let di=new cu(1.05,24,18),Rs=new ia({uniforms:{uColor:{value:new Ue(3718648)},uIntensity:{value:.22},uTime:{value:0}},vertexShader:`
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        float fresnel = pow(1.0 - abs(dot(normalize(vViewPos), normalize(vNormal))), 3.0);
        float scan = 0.85 + 0.15 * sin(vNormal.y * 20.0 - uTime * 6.0);
        float alpha = fresnel * uIntensity * scan;
        gl_FragColor = vec4(uColor * 1.45, alpha);
      }
    `,transparent:!0,depthWrite:!1,blending:sn}),Lu=new we(di,Rs);Oe.add(Lu),Oe.position.set(0,.72,0),s.add(Oe);let Ds=new eg(24,.085),ji=new eg(24,.085);Ds.reset(-1.18,.72,.25),ji.reset(1.18,.72,.25),s.add(Ds.mesh,ji.mesh);let Ps=new we(new xo(1.3,28),new kn({map:S,transparent:!0,opacity:.56,depthWrite:!1,side:xn}));Ps.rotation.x=-Math.PI/2,Ps.position.set(0,.022,0),s.add(Ps);let Ai=new qn(4,.14,14,48),Ao=new qn(3.2,.08,12,42),Lo=new kn({color:3718648,transparent:!0,opacity:0,blending:sn,depthWrite:!1}),wo=new kn({color:16498468,transparent:!0,opacity:0,blending:sn,depthWrite:!1}),An=new Gn,wu=new we(Ai,Lo),Iu=new we(Ao,wo);An.add(wu,Iu),An.position.set(0,2.5,0),An.visible=!1,s.add(An);let Us=new la(1.5,1.84,1.16),jf=new la(1.92,.26,1.48),Ru=new la(1.66,.2,1.24),Du=new la(1.38,.34,.12),Pu=new la(.08,1.72,1.2),Uu=new br(.15,.2,1.72,12),Io=new qn(.24,.055,8,18),Ro=new br(.12,.12,2.08,12);Ro.rotateZ(Math.PI/2);let T=new br(.055,.055,2.08,10);T.rotateZ(Math.PI/2);let U=new ia({uniforms:{uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        float pulse = 0.72 + 0.28 * sin(vUv.y * 24.0 - uTime * 18.0);
        vec3 base = vec3(1.0, 0.16, 0.36);
        vec3 hot = vec3(1.0, 0.85, 0.9);
        vec3 col = mix(base, hot, pulse * 0.55);
        gl_FragColor = vec4(col * 1.8, 0.92);
      }
    `,transparent:!0,blending:sn,depthWrite:!1}),q=new Mf(.58,1),z=new ru(.14,.48,8),G=new qn(.96,.048,10,28),be=new Tr(.38,0),Pe=new qn(.6,.042,10,24),Se=new Cr(1.75,1.75),Ee=new kn({map:m,color:3718648,transparent:!0,opacity:.42,blending:sn,depthWrite:!1,side:xn});function Fe(pe){let ht=new Gn;if(pe==="monolith"){let ze=new we(jf,w);ze.position.y=-.82;let Et=new we(Us,v);Et.castShadow=!e;let ea=new we(Ru,C);ea.position.y=.84;let ma=new we(Du,W);ma.position.set(0,.4,.56);let Ma=new we(Pu,I);Ma.position.set(-.76,0,0);let Ht=new we(Pu,I);Ht.position.set(.76,0,0),ht.add(ze,Et,ea,ma,Ma,Ht)}else if(pe==="sweeper"){let ze=new we(Uu,C);ze.position.x=-1.04;let Et=new we(Uu,C);Et.position.x=1.04;let ea=new we(Io,M);ea.position.x=-1.04,ea.rotation.x=Math.PI/2;let ma=new we(Io,M);ma.position.x=1.04,ma.rotation.x=Math.PI/2;let Ma=new we(Ro,U),Ht=new we(T,I),$i=new we(Io,I);$i.name="spinRing",ht.add(ze,Et,ea,ma,Ma,Ht,$i)}else{let ze=new we(q,v),Et=new we(new Tr(.42,0),I);[[0,.72,0,0,0,0],[0,-.72,0,Math.PI,0,0],[.72,0,0,0,0,-Math.PI/2],[-.72,0,0,0,0,Math.PI/2],[0,0,.72,Math.PI/2,0,0],[0,0,-.72,-Math.PI/2,0,0]].forEach(([Ht,$i,Ur,Nr,$f,es])=>{let Nu=new we(z,C);Nu.position.set(Ht,$i,Ur),Nu.rotation.set(Nr,$f,es),ht.add(Nu)});let ma=new we(G,W);ma.name="telegraphHaloA";let Ma=new we(G,I);Ma.rotation.x=Math.PI/2,Ma.name="telegraphHaloB",ht.add(ze,Et,ma,Ma)}return ht}function $e(){let pe=new Gn,ht=new we(be,k),ze=new we(Pe,M);ze.rotation.x=Math.PI/3;let Et=new we(Pe,A);Et.rotation.y=Math.PI/3,Et.scale.setScalar(.84);let ea=new we(Se,Ee);return pe.add(ht,ze,Et,ea),pe}let st=new Map,Re=new Map,ot=96,sa=new la(.035,.035,2.2),Dt=new kn({color:3718648,transparent:!0,opacity:.34,blending:sn,depthWrite:!1}),Ct=new ci(sa,Dt,ot);Ct.frustumCulled=!1;let zt=new Float32Array(ot*4);for(let pe=0;pe<ot;pe++){let ht=pe%2===0?-1:1;zt[pe*4]=ht*(2.45*1.48+Math.random()*.55),zt[pe*4+1]=.25+Math.random()*4.5,zt[pe*4+2]=-Math.random()*110+10,zt[pe*4+3]=.9+Math.random()*.7}s.add(Ct);let De=260,Da=new Tr(.105,0),Mt=new kn({color:16777215,blending:sn,transparent:!0,opacity:.92,depthWrite:!1}),da=new ci(Da,Mt,De);da.frustumCulled=!1;let _a=Array.from({length:De},()=>({active:!1,life:0,maxLife:.45,x:0,y:0,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,vrx:0,vry:0,size:1,colorHex:3718648})),Ns=0;Ra.set(0,0,0),kt.compose(on.set(0,-60,0),Ia.identity(),Ra);for(let pe=0;pe<De;pe++)da.setMatrixAt(pe,kt),da.setColorAt(pe,Ry.setHex(3718648));da.instanceMatrix.needsUpdate=!0,da.instanceColor&&(da.instanceColor.needsUpdate=!0),s.add(da);function ln(pe,ht,ze,Et,ea,ma=8.5){for(let Ma=0;Ma<Et;Ma++){let Ht=_a[Ns];Ns=(Ns+1)%De,Ht.active=!0,Ht.maxLife=.32+Math.random()*.38,Ht.life=Ht.maxLife,Ht.x=pe,Ht.y=ht,Ht.z=ze;let $i=Math.random()*Math.PI*2,Ur=(Math.random()-.5)*Math.PI,Nr=ma*(.45+Math.random()*.9);Ht.vx=Math.cos($i)*Math.cos(Ur)*Nr,Ht.vy=Math.sin(Ur)*Nr,Ht.vz=Math.sin($i)*Math.cos(Ur)*Nr,Ht.rx=Math.random()*6,Ht.ry=Math.random()*6,Ht.rz=Math.random()*6,Ht.vrx=(Math.random()-.5)*16,Ht.vry=(Math.random()-.5)*16,Ht.size=.65+Math.random()*1.25,Ht.colorHex=ea}}let Zn=0,mt=0,jt=0,Pa=2.65,Pt=0,$t=0,ha=0,Os=0,Py=!1;e||i.compile(s,l);function DE(pe,ht,ze,Et,ea){let ma=pe.phase==="playing",Ma=ea?ea.playerX:pe.playerX,Ht=ea?ea.playerY:pe.playerY,$i=ea?ea.rollAngle:pe.rollAngle,Ur=ea?ea.squashX:pe.squashX,Nr=ea?ea.squashY:pe.squashY,$f=ea?ea.speed:pe.speed,es=ma?$f:9.5;ma&&!Py&&(Ds.reset(Ma-1.18,Ht,.25),ji.reset(Ma+1.18,Ht,.25)),Py=ma;for(let lt=0;lt<Et.length;lt++){let ce=Et[lt];if(ce.type==="flip"){let Jt=pe.surface==="ceiling"?16498468:58879;ln(ce.x,ce.y,ce.z,18,Jt,7.5),ha=Math.min(.55,ha+.24)}else ce.type==="orb"?(ln(ce.x,ce.y,ce.z,18,16498468,7.8),ha=Math.min(.55,ha+.14)):ce.type==="nearmiss"?ln(ce.x,ce.y,ce.z,10,8246268,6.2):ce.type==="shatter"?(ln(ce.x,ce.y,ce.z,32,16096779,13.5),ha=Math.min(.65,ha+.22)):ce.type==="surge"?(ln(ce.x,ce.y,ce.z,40,8490232,15),ha=.65,Os=1):(ce.type==="hit"||ce.type==="gameover")&&(ln(ce.x,ce.y,ce.z,36,16478597,12),Os=1,ha=.45)}pe.pulseActiveTimer>0?$m.copy(OU):ma&&pe.surface==="ceiling"?$m.copy(NU):$m.copy(UU);let Nu=1-Math.exp(-6.5*ht);Yn.lerp($m,Nu),y.emissive.copy(Yn),B.emissive.copy(Yn),A.emissive.copy(Yn),h.color.copy(Yn),x.color.copy(Yn),_.color.copy(Yn),oe.uniforms.uColor.value.copy(Yn),ue.uniforms.uColor.value.copy(Yn),Ds.material.uniforms.uColor.value.copy(Yn),ji.material.uniforms.uColor.value.copy(Yn),Dt.color.copy(Yn),oe.uniforms.uTime.value=ze,ue.uniforms.uTime.value=ze,U.uniforms.uTime.value=ze,Rs.uniforms.uTime.value=ze,ha=Math.max(0,ha-ht*1.5),Os=Math.max(0,Os-ht*2.6),f&&(f.strength=.28+Math.min(.24,ha)+(pe.pulseActiveTimer>0?.12:0)),$t+=es*ht*.095,g.albedo.offset.y=-$t,g.roughness.offset.y=-$t,g.bump.offset.y=-$t,g.emissive.offset.y=-$t;let BE=N*fe;for(let lt=0;lt<N;lt++)Le[lt]+=es*ht,Le[lt]>12&&(Le[lt]-=BE);Qe(),ne.rotation.z=ze*.45,Be.rotation.z=-ze*.85;let FE=.65+es/22*1.15+(pe.pulseActiveTimer>0?.95:0);Ia.identity();for(let lt=0;lt<ot;lt++){let ce=lt*4;zt[ce+2]+=es*ht*zt[ce+3]*1.35,zt[ce+2]>11&&(zt[ce+2]-=114),on.set(zt[ce],zt[ce+1],zt[ce+2]),Ra.set(1,1,FE),kt.compose(on,Ia,Ra),Ct.setMatrixAt(lt,kt)}Ct.instanceMatrix.needsUpdate=!0;let zE=Math.sin(ze*2.8)*.09,Do=ma?Ma:Zn*.72,Ou=ma?Ht:.72+.92+zE;Oe.position.set(Do,Ou,0);let HE=ma?(pe.lane*2.45-Ma)*-.25:-Zn*.28,ag=$i+HE;Oe.rotation.z=ag,Oe.rotation.x=ma?Math.max(-.28,Math.min(.28,pe.playerVy*.032)):mt*.14,Oe.scale.set(Ur,Nr,1),L.rotation.z=ze*(pe.pulseActiveTimer>0?6.2:2.3),L.rotation.x=Math.sin(ze*1.6)*.35,H.rotation.y=-ze*3.4,Ve.rotation.y=ze*2.8,Ve.rotation.x=ze*1.7;let Uy=.92+Math.sin(ze*34)*.16+(pe.pulseActiveTimer>0?.75:0);qe.scale.set(1,1,Uy),nt.scale.set(1,1,Uy),Rs.uniforms.uColor.value.copy(pe.invulnTimer>0&&pe.pulseActiveTimer<=0?Ry.setHex(16478597):Yn),Rs.uniforms.uIntensity.value=pe.pulseActiveTimer>0?.68:.16+Os*.75;let Ny=Math.cos(ag),Oy=Math.sin(ag),ed=1.18;Ds.update(Do-ed*Ny,Ou-ed*Oy,.22,es,ht),ji.update(Do+ed*Ny,Ou+ed*Oy,.22,es,ht);let GE=pe.invulnTimer<=0||Math.floor(ze*24)%2===0;Oe.visible=GE,x.position.set(Do,Ou,.5),Ps.position.set(Do,pe.surface==="floor"?.022:4.978,0);let kE=Math.abs(Ou-(pe.surface==="floor"?0:5)),By=Math.max(.42,1.2-kE*.16);if(Ps.scale.set(By,By,1),pe.pulseWaveActive){An.visible=!0,An.position.z=pe.pulseWaveZ;let lt=1+Math.abs(pe.pulseWaveZ)*.017;An.scale.set(lt,lt*.66,1),wu.rotation.z=ze*4,Iu.rotation.z=-ze*6;let ce=Math.max(0,.95-Math.abs(pe.pulseWaveZ)/96);Lo.opacity=ce,wo.opacity=ce*.85}else An.visible=!1;let Fy=new Set;for(let lt=0;lt<pe.obstacles.length;lt++){let ce=pe.obstacles[lt];Fy.add(ce.id);let Jt=st.get(ce.id);Jt||(Jt=Fe(ce.kind),s.add(Jt),st.set(ce.id,Jt));let Bs=lo(ce.surface);if(Jt.position.set(ce.x,ce.kind==="monolith"?ce.surface==="floor"?.94:4.06:Bs,ce.z),ce.kind==="monolith")Jt.rotation.z=ce.surface==="ceiling"?Math.PI:0;else if(ce.kind==="sweeper"){let Kn=Jt.getObjectByName("spinRing");Kn&&(Kn.rotation.x=ze*5.4)}else if(ce.kind==="mine"){Jt.rotation.y=ze*2.2+ce.phase,Jt.rotation.x=ze*1.4;let Kn=Jt.getObjectByName("telegraphHaloA"),Bu=Jt.getObjectByName("telegraphHaloB"),ky=1+ce.telegraph*.36+Math.sin(ze*14)*.07;Kn&&Kn.scale.setScalar(ky),Bu&&(Bu.scale.setScalar(ky*.92),Bu.rotation.y=ze*3.2)}}st.forEach((lt,ce)=>{Fy.has(ce)||(s.remove(lt),st.delete(ce))});let zy=new Set;for(let lt=0;lt<pe.orbs.length;lt++){let ce=pe.orbs[lt];zy.add(ce.id);let Jt=Re.get(ce.id);Jt||(Jt=$e(),s.add(Jt),Re.set(ce.id,Jt));let Bs=lo(ce.surface)+Math.sin(ze*4.8+ce.spinOffset)*.15;Jt.position.set(ce.x,Bs,ce.z),Jt.rotation.y=ze*3.2+ce.spinOffset}Re.forEach((lt,ce)=>{zy.has(ce)||(s.remove(lt),Re.delete(ce))});let Hy=!1;for(let lt=0;lt<De;lt++){let ce=_a[lt];if(!ce.active)continue;if(Hy=!0,ce.life-=ht,ce.life<=0){ce.active=!1,Ra.set(0,0,0),kt.compose(on.set(0,-60,0),Ia.identity(),Ra),da.setMatrixAt(lt,kt);continue}let Jt=Math.exp(-1.6*ht);ce.vx*=Jt,ce.vy*=Jt,ce.x+=ce.vx*ht,ce.y+=ce.vy*ht,ce.z+=(ce.vz+es*.42)*ht,ce.rx+=ce.vrx*ht,ce.ry+=ce.vry*ht;let Bs=ce.life/ce.maxLife,Kn=ce.size*Bs;on.set(ce.x,ce.y,ce.z),Eu.set(ce.rx,ce.ry,ce.rz),Ia.setFromEuler(Eu),Ra.set(Kn,Kn,Kn),kt.compose(on,Ia,Ra),da.setMatrixAt(lt,kt),da.setColorAt(lt,Ry.setHex(ce.colorHex))}Hy&&(da.instanceMatrix.needsUpdate=!0,da.instanceColor&&(da.instanceColor.needsUpdate=!0));let Po=1-Math.exp(-8.5*ht);if(pe.phase==="title"){let lt=Math.sin(ze*.48)*1.2+Zn*.68,ce=2.48+Math.cos(ze*.36)*.24+mt*.3;jt+=(lt-jt)*Po,Pa+=(ce-Pa)*Po,Pt+=(0-Pt)*Po,l.position.set(jt,Pa,6),l.lookAt(Do*.35,1.95,-16),l.rotation.z=Pt}else{let lt=Ma*.5,ce=pe.surface==="floor"?2.3:2.78,Jt=(pe.lane*2.45-Ma)*-.028+(pe.surface==="ceiling"?.045:-.045);jt+=(lt-jt)*Po,Pa+=(ce-Pa)*Po,Pt+=(Jt-Pt)*Po;let Bs=pe.cameraTrauma*pe.cameraTrauma,Kn=Math.sin(ze*64)*.28*Bs,Bu=Math.cos(ze*71)*.22*Bs;l.position.set(jt+Kn,Pa+Bu,7.45),l.lookAt(Ma*.34,2.5,-18),l.rotation.z=Pt+Kn*.14}let Gy=pe.phase==="playing"?58+($f-20)*.42+(pe.pulseActiveTimer>0?8.5:0):55;Math.abs(l.fov-Gy)>.04&&(l.fov+=(Gy-l.fov)*(1-Math.exp(-6.5*ht)),l.updateProjectionMatrix())}function PE(){u&&!e?u.render():i.render(s,l)}function UE(pe,ht){let ze=Math.max(1,pe),Et=Math.max(1,ht);l.aspect=ze/Et,l.updateProjectionMatrix(),i.setSize(ze,Et),u&&u.setSize(ze,Et),f&&f.resolution.set(Math.max(1,ze*.5),Math.max(1,Et*.5))}function NE(pe,ht){Zn=Math.max(-1,Math.min(1,pe)),mt=Math.max(-1,Math.min(1,ht))}function OE(){st.forEach(pe=>s.remove(pe)),Re.forEach(pe=>s.remove(pe)),st.clear(),Re.clear(),Ds.dispose(),ji.dispose(),[Y,X,J,Te,Ie,Ge,ee,_e,We,dt,yt,Rt,Kt,Xe,b,te,Q,R,de,je,Ce,di,Ai,Ao,Us,jf,Ru,Du,Pu,Uu,Io,Ro,T,q,z,G,be,Pe,Se,sa,Da].forEach(pe=>pe.dispose()),[y,C,E,v,M,w,A,D,B,W,I,k,oe,ue,Rs,U,Ee,Lo,wo,Dt,Mt].forEach(pe=>pe.dispose()),g.albedo.dispose(),g.roughness.dispose(),g.bump.dispose(),g.emissive.dispose(),d.dispose(),m.dispose(),S.dispose(),o.dispose(),u?.dispose(),i.dispose(),i.domElement.parentNode===t&&t.removeChild(i.domElement)}return{syncFromState:DE,renderFrame:PE,resize:UE,setPointerOffset:NE,isSoftwareGl:e,renderer:i,dispose:OE}}var Z=wi(Eo(),1);function qU({state:t}){return(0,Z.jsxs)("svg",{viewBox:"0 0 24 24",className:"gp-shield-svg","aria-hidden":"true",children:[(0,Z.jsx)("path",{d:"M12 2.2L4.2 5.4v5.9c0 4.9 3.2 9.1 7.8 10.5 4.6-1.4 7.8-5.6 7.8-10.5V5.4L12 2.2z",fill:t==="full"?"#0ea5e9":"rgba(15, 23, 42, 0.72)",stroke:t==="full"?"#bae6fd":"rgba(148, 163, 184, 0.3)",strokeWidth:"1.6"}),t==="full"&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("path",{d:"M12 4.8l-4.8 2v4.3c0 3.1 2 5.8 4.8 7V4.8z",fill:"rgba(255,255,255,0.34)"}),(0,Z.jsx)("circle",{cx:"12",cy:"11.2",r:"2.2",fill:"#e0f2fe"})]})]})}function WU(){return(0,Z.jsxs)("svg",{viewBox:"0 0 436 96",className:"gp-emblem-svg",role:"img","aria-label":"Gravity Pulse",children:[(0,Z.jsxs)("g",{fill:"none",stroke:"#38bdf8",strokeWidth:"1.4",opacity:"0.65",children:[(0,Z.jsx)("circle",{cx:"46",cy:"48",r:"32",strokeDasharray:"7 4"}),(0,Z.jsx)("ellipse",{cx:"46",cy:"48",rx:"38",ry:"13",transform:"rotate(-26 46 48)"}),(0,Z.jsx)("ellipse",{cx:"46",cy:"48",rx:"38",ry:"13",stroke:"#fbbf24",opacity:"0.7",transform:"rotate(26 46 48)"})]}),(0,Z.jsx)("polygon",{points:"46,22 65,48 46,74 27,48",fill:"#081326",stroke:"#38bdf8",strokeWidth:"2.2"}),(0,Z.jsx)("polygon",{points:"46,31 56,48 46,65 36,48",fill:"#38bdf8"}),(0,Z.jsx)("polygon",{points:"46,38 51,48 46,58 41,48",fill:"#e0f2fe"}),(0,Z.jsx)("text",{x:"100",y:"48",fill:"#f8fafc",fontFamily:"Space Grotesk, sans-serif",fontSize:"38",fontWeight:"700",letterSpacing:"-0.9",children:"GRAVITY"}),(0,Z.jsx)("text",{x:"102",y:"76",fill:"#38bdf8",fontFamily:"JetBrains Mono, monospace",fontSize:"15.5",fontWeight:"600",letterSpacing:"6.2",children:"PULSE \xB7 3D CONDUIT"})]})}function Au(t){return{playerX:t.playerX,playerY:t.playerY,rollAngle:t.rollAngle,squashX:t.squashX,squashY:t.squashY,speed:t.speed}}var AE=()=>{let t=(0,_t.useRef)(null),e=(0,_t.useRef)(null),a=(0,_t.useRef)(null),n=(0,_t.useRef)(null),i=(0,_t.useRef)(Wh(ov())),s=(0,_t.useRef)(m1(Au(i.current))),r=(0,_t.useRef)(Au(i.current)),o=(0,_t.useRef)(!0),l=(0,_t.useRef)(!1),u=(0,_t.useRef)(null),f=(0,_t.useRef)(0),p=(0,_t.useRef)(0),[c,h]=(0,_t.useState)(()=>Xh(i.current)),[x,_]=(0,_t.useState)(null),[g,d]=(0,_t.useState)(!1),[m,S]=(0,_t.useState)(!1),[y,C]=(0,_t.useState)(!1),E=(0,_t.useCallback)((F,N)=>{p.current+=1,_({id:p.current,text:F,tone:N}),window.clearTimeout(f.current),f.current=window.setTimeout(()=>{_(null)},900)},[]),v=(0,_t.useCallback)(F=>{document.body.dataset.state=F},[]),M=(0,_t.useCallback)(()=>{let F=Xh(i.current);h(F),v(F.phase)},[v]),w=(0,_t.useCallback)(()=>{document.activeElement instanceof HTMLElement&&document.activeElement.blur(),i.current=y1(i.current),qh(s.current,Au(i.current)),_(null),n.current?.playGravityFlip(!1),M()},[M]),A=(0,_t.useCallback)(()=>{let F=i.current;F.phase==="playing"?(F.phase="paused",n.current?.updateEngineHum(!1,F.speed,!1),M()):F.phase==="paused"&&(F.phase="playing",qh(s.current,Au(F)),M())},[M]),D=(0,_t.useCallback)(()=>{let F=Math.max(i.current.bestScore,Math.round(i.current.score));i.current=Wh(F),qh(s.current,Au(i.current)),n.current?.updateEngineHum(!1,20,!1),_(null),M()},[M]),B=(0,_t.useCallback)(()=>{d(F=>{let N=!F;return n.current?.setMuted(N),N})},[]),W=(0,_t.useCallback)(()=>{let F=[];_1(i.current,F)&&(n.current?.playPulseSurge(),E("PULSE OVERDRIVE","gold"),M())},[M,E]),I=(0,_t.useCallback)(F=>{let N=[];S1(i.current,F,N)&&n.current?.playLaneShift()},[]),k=(0,_t.useCallback)(()=>{let F=[];lv(i.current,F)&&(n.current?.playGravityFlip(i.current.surface==="ceiling"),M())},[M]);(0,_t.useEffect)(()=>{new URLSearchParams(window.location.search).get("autostart")==="1"?w():v("title")},[w,v]),(0,_t.useEffect)(()=>{l.current=m,document.body.classList.toggle("gp-fullscreen-active",m);let F=e.current,N=a.current,fe=0;return F&&N&&(fe=requestAnimationFrame(()=>{N.resize(F.clientWidth,F.clientHeight),N.renderFrame()})),()=>{fe&&cancelAnimationFrame(fe),document.body.classList.remove("gp-fullscreen-active")}},[m]),(0,_t.useEffect)(()=>{let F=e.current;if(!F)return;let N=new Vh;n.current=N;let fe;try{fe=bE(F),a.current=fe}catch{C(!0);return}let Le=fe.renderer.domElement,J=oe=>{oe.preventDefault(),C(!0)},Te=()=>{C(!1)};Le.addEventListener("webglcontextlost",J),Le.addEventListener("webglcontextrestored",Te);let Ie=new ResizeObserver(oe=>{for(let le of oe){let{width:_e,height:ne}=le.contentRect;_e>0&&ne>0&&fe.resize(_e,ne)}});Ie.observe(F);let Ge=new IntersectionObserver(oe=>{o.current=oe[0]?.isIntersecting??!0},{threshold:.05});t.current&&Ge.observe(t.current);let he=0,Ne=!1,bt=performance.now(),ke=0,Qe=0;function tt(oe){let le=fe.renderer.getContext(),_e=le.fenceSync?.(le.SYNC_GPU_COMMANDS_COMPLETE,0);le.flush();let ne=0,We=()=>{if(Ne)return;if(ne+=1,(_e?le.getSyncParameter(_e,le.SYNC_STATUS):le.SIGNALED)===le.UNSIGNALED&&ne<10)he=window.setTimeout(We,5);else{_e&&le.deleteSync(_e);let Oe=i.current.phase==="playing"?120:160;he=window.setTimeout(oe,Oe)}};he=window.setTimeout(We,5)}function ee(){if(Ne)return;let oe=performance.now(),le=(oe-bt)/1e3;bt=oe;let _e=Math.min(Math.max(le,0),.05),ne=i.current,We=ne.phase==="playing";if(We||l.current||o.current){ne.phase!=="paused"&&(ke+=_e);let Oe=[],Ze;if(We){let{alpha:dt}=g1(s.current,_e,P=>{let yt=M1(ne,P);for(let at=0;at<yt.length;at++)Oe.push(yt[at])},()=>Au(ne));Ze=x1(s.current.prev,s.current.curr,dt,r.current),N.updateEngineHum(ne.phase==="playing",ne.speed,ne.pulseActiveTimer>0);for(let P=0;P<Oe.length;P++){let yt=Oe[P];yt.type==="orb"?(N.playOrbPickup(ne.combo),ne.combo>=4&&E(`${ne.combo}X RESONANCE`,"gold")):yt.type==="nearmiss"?(N.playNearMiss(),E(`NEAR MISS +${yt.value??75}`,"cyan")):yt.type==="shatter"?(N.playShatter(),E(`SHATTERED +${yt.value??200}`,"gold")):yt.type==="hit"?(N.playHit(),E("SHIELD IMPACT","crimson")):yt.type==="gameover"&&(N.playGameOver(),N.updateEngineHum(!1,ne.speed,!1))}if(Qe+=_e,Qe>=.08||Oe.some(P=>P.type==="hit"||P.type==="gameover"||P.type==="orb"||P.type==="surge")){Qe=0;let P=Xh(ne);h(P),document.body.dataset.state=P.phase}}else N.updateEngineHum(!1,ne.speed,!1);fe.syncFromState(ne,ne.phase==="paused"?0:_e,ke,Oe,Ze),fe.renderFrame(),fe.isSoftwareGl?tt(ee):he=requestAnimationFrame(ee)}else he=window.setTimeout(ee,220)}return fe.syncFromState(i.current,.0083,.1,[]),fe.renderFrame(),fe.isSoftwareGl?tt(ee):he=requestAnimationFrame(ee),()=>{Ne=!0,window.clearTimeout(f.current),cancelAnimationFrame(he),clearTimeout(he),Ie.disconnect(),Ge.disconnect(),Le.removeEventListener("webglcontextlost",J),Le.removeEventListener("webglcontextrestored",Te),fe.dispose(),N.dispose(),a.current=null,n.current=null}},[E]),(0,_t.useEffect)(()=>{let F=N=>{let fe=N.target;if(fe&&(fe.tagName==="INPUT"||fe.tagName==="TEXTAREA"||fe.isContentEditable)||document.getElementById("cmdBackdrop")?.classList.contains("open"))return;let Le=i.current;if(N.key==="m"||N.key==="M"){B();return}Le.phase==="playing"?N.key==="ArrowLeft"||N.key==="a"||N.key==="A"?(N.preventDefault(),N.repeat||I(-1)):N.key==="ArrowRight"||N.key==="d"||N.key==="D"?(N.preventDefault(),N.repeat||I(1)):N.code==="Space"||N.key==="ArrowUp"||N.key==="w"||N.key==="W"?(N.preventDefault(),N.repeat||k()):N.key==="Shift"||N.key==="e"||N.key==="E"?(N.preventDefault(),N.repeat||W()):N.key==="p"||N.key==="P"||N.key==="Escape"?(N.preventDefault(),A()):(N.key==="r"||N.key==="R")&&(N.preventDefault(),w()):Le.phase==="paused"?N.key==="p"||N.key==="P"||N.key==="Escape"?(N.preventDefault(),A()):(N.key==="r"||N.key==="R")&&(N.preventDefault(),w()):Le.phase==="gameover"?N.key==="r"||N.key==="R"||N.key==="Enter"?(N.preventDefault(),w()):N.key==="Escape"&&l.current&&(N.preventDefault(),S(!1)):Le.phase==="title"&&((N.key==="Enter"||N.code==="Space")&&l.current?(N.preventDefault(),w()):N.key==="Escape"&&l.current&&(N.preventDefault(),S(!1)))};return window.addEventListener("keydown",F),()=>window.removeEventListener("keydown",F)},[k,I,A,W,w,B]);let Y=F=>{let N=F.currentTarget.getBoundingClientRect(),fe=(F.clientX-N.left)/N.width*2-1,Le=-((F.clientY-N.top)/N.height*2-1);a.current?.setPointerOffset(fe,Le)},V=F=>{let N=F.touches[0];N&&(u.current={x:N.clientX,y:N.clientY,time:performance.now()})},se=F=>{if(i.current.phase!=="playing")return;let N=u.current,fe=F.changedTouches[0];if(u.current=null,!N||!fe)return;let Le=fe.clientX-N.x,J=fe.clientY-N.y;Math.abs(Le)>36&&Math.abs(Le)>Math.abs(J)?I(Le>0?1:-1):k()},X=c.pulseCharge>=100&&!c.pulseActive;return(0,Z.jsxs)("div",{ref:t,"data-testid":"gravity-pulse-viewport",onPointerMove:Y,onTouchStart:V,onTouchEnd:se,className:m?"gp-viewport gp-viewport--expanded":"gp-viewport",children:[(0,Z.jsx)("div",{ref:e,"data-testid":"gravity-pulse-canvas-mount",className:"gp-canvas-mount"}),y&&(0,Z.jsx)("div",{className:"gp-modal-backdrop",children:(0,Z.jsxs)("div",{className:"gp-modal-card",children:[(0,Z.jsx)("h3",{className:"gp-modal-title",children:"WebGL Viewport Unavailable"}),(0,Z.jsx)("p",{className:"gp-modal-stat-lbl",style:{marginTop:10},children:"Your browser temporarily suspended the 3D graphics context. Reload to restore Gravity Pulse."})]})}),c.phase==="title"&&!y&&(0,Z.jsxs)("div",{className:"gp-overlay-layer",children:[(0,Z.jsx)("div",{"aria-hidden":"true",className:"gp-scrim-left"}),(0,Z.jsx)("div",{"aria-hidden":"true",className:"gp-scrim-bottom"}),(0,Z.jsxs)("div",{className:"gp-row-between",children:[(0,Z.jsxs)("div",{className:"gp-kicker-line",children:[(0,Z.jsx)("span",{children:"120Hz PBR \xB7 HDR Bloom Engine"}),(0,Z.jsx)("span",{className:"gp-kicker-sep","aria-hidden":"true",children:"\xB7"}),(0,Z.jsxs)("span",{className:"gp-kicker-best",children:["Best ",c.bestScore.toLocaleString()]})]}),(0,Z.jsxs)("div",{className:"gp-icon-row",children:[(0,Z.jsx)("button",{type:"button",tabIndex:-1,onClick:F=>{F.currentTarget.blur(),B()},"aria-label":g?"Unmute game audio":"Mute game audio",className:"gp-icon-btn",children:g?(0,Z.jsx)(Bl,{size:16}):(0,Z.jsx)(Ol,{size:16})}),(0,Z.jsx)("button",{type:"button",tabIndex:-1,onClick:F=>{F.currentTarget.blur(),S(N=>!N)},"aria-label":m?"Exit fullscreen":"Expand game to fullscreen",className:"gp-icon-btn",children:m?(0,Z.jsx)(Ul,{size:16}):(0,Z.jsx)(Pl,{size:16})})]})]}),(0,Z.jsxs)("div",{className:"gp-title-center",children:[(0,Z.jsx)(WU,{}),(0,Z.jsxs)("div",{className:"gp-cta-row",children:[(0,Z.jsxs)("button",{type:"button","data-start":"true",onClick:w,className:"gp-btn-start",children:[(0,Z.jsx)(oo,{size:15,fill:"currentColor"}),"Launch Gravity Pulse"]}),(0,Z.jsx)("button",{type:"button",onClick:()=>S(F=>!F),className:"gp-btn-secondary",children:m?"Windowed View":"Cinema Fullscreen"})]})]}),(0,Z.jsx)("div",{className:"gp-hint-line",children:"A / D or Arrows Steer \xB7 Space / W Flip Gravity \xB7 Shift Pulse Surge \xB7 P Pause"})]}),(c.phase==="playing"||c.phase==="paused")&&!y&&(0,Z.jsxs)("div",{className:"gp-hud-layer",children:[(0,Z.jsxs)("div",{className:"gp-row-between",children:[(0,Z.jsxs)("div",{className:"gp-hud-box",children:[(0,Z.jsxs)("div",{className:"gp-hud-score-row",children:[(0,Z.jsxs)("div",{children:[(0,Z.jsx)("div",{className:"gp-hud-label",children:"Score"}),(0,Z.jsx)("div",{"data-testid":"hud-score",className:"gp-hud-score",children:c.score.toLocaleString()})]}),c.combo>1&&(0,Z.jsxs)("div",{className:"gp-hud-combo",children:[c.combo,"x"]})]}),(0,Z.jsxs)("div",{className:"gp-hud-sub",children:[(0,Z.jsxs)("span",{children:["Best ",c.bestScore.toLocaleString()]}),(0,Z.jsx)("span",{"aria-hidden":"true",children:"\xB7"}),(0,Z.jsxs)("span",{children:[c.distance,"m"]}),(0,Z.jsx)("span",{"aria-hidden":"true",children:"\xB7"}),(0,Z.jsxs)("span",{"data-testid":"hud-speed",className:"gp-hud-speed",children:[c.speed," KM/H"]})]})]}),(0,Z.jsxs)("div",{className:"gp-center-stack",children:[(0,Z.jsxs)("div",{className:c.surface==="ceiling"?"gp-vector-box gp-vector-box--ceiling":"gp-vector-box",children:[(0,Z.jsx)("div",{className:"gp-hud-label",children:"Gravity Vector"}),(0,Z.jsx)("div",{"data-testid":"hud-surface",className:c.surface==="ceiling"?"gp-vector-val gp-vector-val--ceiling":"gp-vector-val",children:c.surface==="ceiling"?"Inverted Ceiling":"Lower Floor"})]}),x&&(0,Z.jsx)("div",{className:`gp-callout gp-callout--${x.tone}`,children:x.text},x.id)]}),(0,Z.jsxs)("div",{style:{display:"flex",alignItems:"flex-start",gap:10},children:[(0,Z.jsxs)("div",{className:"gp-hud-box",children:[(0,Z.jsxs)("div",{className:"gp-shields-top",children:[(0,Z.jsx)("span",{className:"gp-hud-label",children:"Shields"}),(0,Z.jsxs)("span",{"data-testid":"hud-shields",className:"gp-shields-count",children:[c.shields,"/",c.maxShields]})]}),(0,Z.jsx)("div",{className:"gp-shields-pips",children:Array.from({length:c.maxShields}).map((F,N)=>(0,Z.jsx)(qU,{state:N<c.shields?"full":"empty"},N))})]}),(0,Z.jsxs)("div",{className:"gp-icon-row",children:[(0,Z.jsx)("button",{type:"button",tabIndex:-1,onClick:F=>{F.currentTarget.blur(),B()},"aria-label":g?"Unmute audio":"Mute audio",className:"gp-icon-btn",children:g?(0,Z.jsx)(Bl,{size:16}):(0,Z.jsx)(Ol,{size:16})}),(0,Z.jsx)("button",{type:"button",tabIndex:-1,onClick:F=>{F.currentTarget.blur(),A()},"aria-label":c.phase==="paused"?"Resume game":"Pause game",className:"gp-icon-btn",children:c.phase==="paused"?(0,Z.jsx)(oo,{size:16}):(0,Z.jsx)(Gc,{size:16})}),(0,Z.jsx)("button",{type:"button",tabIndex:-1,onClick:F=>{F.currentTarget.blur(),S(N=>!N)},"aria-label":m?"Exit fullscreen":"Fullscreen",className:"gp-icon-btn",children:m?(0,Z.jsx)(Ul,{size:16}):(0,Z.jsx)(Pl,{size:16})})]})]})]}),(0,Z.jsxs)("div",{className:"gp-row-bottom",children:[(0,Z.jsxs)("div",{className:"gp-hud-box gp-pulse-box",children:[(0,Z.jsxs)("div",{className:"gp-pulse-head",children:[(0,Z.jsx)("span",{style:{color:"#94a3b8"},children:c.pulseActive?"Surge Active":"Pulse Charge"}),(0,Z.jsx)("span",{style:{color:c.pulseActive||c.pulseCharge>=100?"#fcd34d":"#7dd3fc",fontWeight:700},children:c.pulseActive?`${c.pulseTimeLeft}s`:`${c.pulseCharge}%`})]}),(0,Z.jsx)("div",{className:"gp-pulse-track",children:(0,Z.jsx)("div",{className:c.pulseActive||c.pulseCharge>=100?"gp-pulse-fill gp-pulse-fill--ready":"gp-pulse-fill",style:{transform:`scaleX(${c.pulseActive?Math.min(1,c.pulseTimeLeft/4.2):c.pulseCharge/100})`}})})]}),(0,Z.jsxs)("div",{className:"gp-action-bar",children:[(0,Z.jsx)("button",{type:"button",tabIndex:-1,onClick:F=>{F.currentTarget.blur(),I(-1)},"aria-label":"Move left",className:"gp-ctrl-btn gp-ctrl-btn--mobile-only",children:"Left"}),(0,Z.jsx)("button",{type:"button",tabIndex:-1,onClick:F=>{F.currentTarget.blur(),k()},className:"gp-ctrl-btn",children:"Flip Gravity [Space]"}),(0,Z.jsxs)("button",{type:"button",tabIndex:-1,disabled:!X,onClick:F=>{F.currentTarget.blur(),W()},className:X?"gp-ctrl-btn gp-ctrl-btn--surge-ready":"gp-ctrl-btn gp-ctrl-btn--disabled",children:[(0,Z.jsx)(kc,{size:14}),"Pulse Surge [Shift]"]}),(0,Z.jsx)("button",{type:"button",tabIndex:-1,onClick:F=>{F.currentTarget.blur(),I(1)},"aria-label":"Move right",className:"gp-ctrl-btn gp-ctrl-btn--mobile-only",children:"Right"})]})]})]}),c.phase==="paused"&&(0,Z.jsx)("div",{className:"gp-modal-backdrop",children:(0,Z.jsxs)("div",{role:"dialog","aria-modal":"true","aria-labelledby":"gp-pause-title",className:"gp-modal-card",children:[(0,Z.jsx)("p",{className:"gp-modal-kicker",children:"Conduit Suspended"}),(0,Z.jsx)("h3",{id:"gp-pause-title",className:"gp-modal-title",children:"Paused"}),(0,Z.jsxs)("div",{className:"gp-modal-stats gp-modal-stats--two",children:[(0,Z.jsxs)("div",{children:[(0,Z.jsx)("div",{className:"gp-modal-stat-lbl",children:"Score"}),(0,Z.jsx)("div",{className:"gp-modal-stat-val",children:c.score.toLocaleString()})]}),(0,Z.jsxs)("div",{children:[(0,Z.jsx)("div",{className:"gp-modal-stat-lbl",children:"Distance"}),(0,Z.jsxs)("div",{className:"gp-modal-stat-val",children:[c.distance,"m"]})]})]}),(0,Z.jsxs)("div",{className:"gp-modal-actions",children:[(0,Z.jsxs)("button",{type:"button",onClick:A,className:"gp-btn-start",style:{width:"100%"},children:[(0,Z.jsx)(oo,{size:15,fill:"currentColor"}),"Resume"]}),(0,Z.jsxs)("div",{className:"gp-modal-grid2",children:[(0,Z.jsxs)("button",{type:"button",onClick:w,className:"gp-btn-secondary",children:[(0,Z.jsx)(Nl,{size:14}),"Restart"]}),(0,Z.jsx)("button",{type:"button",onClick:D,className:"gp-btn-secondary",children:"Title"})]})]})]})}),c.phase==="gameover"&&(0,Z.jsx)("div",{className:"gp-modal-backdrop",children:(0,Z.jsxs)("div",{role:"dialog","aria-modal":"true","aria-labelledby":"gp-gameover-title",className:"gp-modal-card",children:[(0,Z.jsx)("p",{className:"gp-modal-kicker gp-modal-kicker--amber",children:"Shields Depleted"}),(0,Z.jsx)("h3",{id:"gp-gameover-title",className:"gp-modal-title",children:"Run Complete"}),(0,Z.jsxs)("div",{className:"gp-modal-stats",children:[(0,Z.jsxs)("div",{children:[(0,Z.jsx)("div",{className:"gp-modal-stat-lbl",children:"Final Score"}),(0,Z.jsx)("div",{className:"gp-modal-stat-val gp-modal-stat-val--sky",children:c.score.toLocaleString()})]}),(0,Z.jsxs)("div",{children:[(0,Z.jsx)("div",{className:"gp-modal-stat-lbl",children:"Best"}),(0,Z.jsx)("div",{className:"gp-modal-stat-val",children:c.bestScore.toLocaleString()})]}),(0,Z.jsxs)("div",{children:[(0,Z.jsx)("div",{className:"gp-modal-stat-lbl",children:"Distance"}),(0,Z.jsxs)("div",{className:"gp-modal-stat-val",children:[c.distance,"m"]})]})]}),(0,Z.jsxs)("div",{className:"gp-modal-meta",children:[(0,Z.jsxs)("span",{children:["Orbs ",c.orbsCollected]}),(0,Z.jsx)("span",{"aria-hidden":"true",children:"\xB7"}),(0,Z.jsxs)("span",{children:["Shattered ",c.obstaclesShattered]}),(0,Z.jsx)("span",{"aria-hidden":"true",children:"\xB7"}),(0,Z.jsxs)("span",{children:["Max Combo ",c.maxCombo,"x"]})]}),(0,Z.jsx)("div",{className:"gp-modal-actions",children:(0,Z.jsxs)("div",{className:"gp-modal-actions-row",children:[(0,Z.jsxs)("button",{type:"button","data-start":"true",onClick:w,className:"gp-btn-start",children:[(0,Z.jsx)(Nl,{size:15}),"Try Again"]}),(0,Z.jsx)("button",{type:"button",onClick:D,className:"gp-btn-secondary",children:"Title Screen"})]})})]})})]})};var LE=wi(Eo(),1);function Dy(){return(0,LE.jsx)(AE,{})}var RE=wi(Eo(),1),wE=document.getElementById("gravity-pulse-root")??document.getElementById("root");wE&&(0,IE.createRoot)(wE).render((0,RE.jsx)(Dy,{}));})();
/*! Bundled license information:

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/maximize-2.js:
lucide-react/dist/esm/icons/minimize-2.js:
lucide-react/dist/esm/icons/pause.js:
lucide-react/dist/esm/icons/play.js:
lucide-react/dist/esm/icons/rotate-ccw.js:
lucide-react/dist/esm/icons/volume-2.js:
lucide-react/dist/esm/icons/volume-x.js:
lucide-react/dist/esm/icons/zap.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.546.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
