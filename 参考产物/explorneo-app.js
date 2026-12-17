const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/CompleteShelfLandingPage-BcdPsS6h.js","assets/CompleteShelfLandingPage-3oQNExGJ.css","assets/BuildersPreview-Lh2j5x_S.js","assets/BuildersPreview-D_hDXSoT.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function i(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function a(o){if(o.ep)return;o.ep=!0;const c=i(o);fetch(o.href,c)}})();function Pb(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var kh={exports:{}},fc={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var u_;function Ob(){if(u_)return fc;u_=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(a,o,c){var u=null;if(c!==void 0&&(u=""+c),o.key!==void 0&&(u=""+o.key),"key"in o){c={};for(var p in o)p!=="key"&&(c[p]=o[p])}else c=o;return o=c.ref,{$$typeof:s,type:a,key:u,ref:o!==void 0?o:null,props:c}}return fc.Fragment=e,fc.jsx=i,fc.jsxs=i,fc}var f_;function Ib(){return f_||(f_=1,kh.exports=Ob()),kh.exports}var W=Ib(),Xh={exports:{}},Rt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var d_;function Fb(){if(d_)return Rt;d_=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),u=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),_=Symbol.iterator;function y(P){return P===null||typeof P!="object"?null:(P=_&&P[_]||P["@@iterator"],typeof P=="function"?P:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},R=Object.assign,S={};function x(P,O,ie){this.props=P,this.context=O,this.refs=S,this.updater=ie||M}x.prototype.isReactComponent={},x.prototype.setState=function(P,O){if(typeof P!="object"&&typeof P!="function"&&P!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,P,O,"setState")},x.prototype.forceUpdate=function(P){this.updater.enqueueForceUpdate(this,P,"forceUpdate")};function N(){}N.prototype=x.prototype;function A(P,O,ie){this.props=P,this.context=O,this.refs=S,this.updater=ie||M}var w=A.prototype=new N;w.constructor=A,R(w,x.prototype),w.isPureReactComponent=!0;var F=Array.isArray;function L(){}var B={H:null,A:null,T:null,S:null},E=Object.prototype.hasOwnProperty;function I(P,O,ie){var ce=ie.ref;return{$$typeof:s,type:P,key:O,ref:ce!==void 0?ce:null,props:ie}}function Y(P,O){return I(P.type,O,P.props)}function k(P){return typeof P=="object"&&P!==null&&P.$$typeof===s}function X(P){var O={"=":"=0",":":"=2"};return"$"+P.replace(/[=:]/g,function(ie){return O[ie]})}var ne=/\/+/g;function le(P,O){return typeof P=="object"&&P!==null&&P.key!=null?X(""+P.key):O.toString(36)}function Q(P){switch(P.status){case"fulfilled":return P.value;case"rejected":throw P.reason;default:switch(typeof P.status=="string"?P.then(L,L):(P.status="pending",P.then(function(O){P.status==="pending"&&(P.status="fulfilled",P.value=O)},function(O){P.status==="pending"&&(P.status="rejected",P.reason=O)})),P.status){case"fulfilled":return P.value;case"rejected":throw P.reason}}throw P}function C(P,O,ie,ce,ye){var G=typeof P;(G==="undefined"||G==="boolean")&&(P=null);var ee=!1;if(P===null)ee=!0;else switch(G){case"bigint":case"string":case"number":ee=!0;break;case"object":switch(P.$$typeof){case s:case e:ee=!0;break;case g:return ee=P._init,C(ee(P._payload),O,ie,ce,ye)}}if(ee)return ye=ye(P),ee=ce===""?"."+le(P,0):ce,F(ye)?(ie="",ee!=null&&(ie=ee.replace(ne,"$&/")+"/"),C(ye,O,ie,"",function(Ze){return Ze})):ye!=null&&(k(ye)&&(ye=Y(ye,ie+(ye.key==null||P&&P.key===ye.key?"":(""+ye.key).replace(ne,"$&/")+"/")+ee)),O.push(ye)),1;ee=0;var he=ce===""?".":ce+":";if(F(P))for(var Ue=0;Ue<P.length;Ue++)ce=P[Ue],G=he+le(ce,Ue),ee+=C(ce,O,ie,G,ye);else if(Ue=y(P),typeof Ue=="function")for(P=Ue.call(P),Ue=0;!(ce=P.next()).done;)ce=ce.value,G=he+le(ce,Ue++),ee+=C(ce,O,ie,G,ye);else if(G==="object"){if(typeof P.then=="function")return C(Q(P),O,ie,ce,ye);throw O=String(P),Error("Objects are not valid as a React child (found: "+(O==="[object Object]"?"object with keys {"+Object.keys(P).join(", ")+"}":O)+"). If you meant to render a collection of children, use an array instead.")}return ee}function z(P,O,ie){if(P==null)return P;var ce=[],ye=0;return C(P,ce,"","",function(G){return O.call(ie,G,ye++)}),ce}function Z(P){if(P._status===-1){var O=P._result;O=O(),O.then(function(ie){(P._status===0||P._status===-1)&&(P._status=1,P._result=ie)},function(ie){(P._status===0||P._status===-1)&&(P._status=2,P._result=ie)}),P._status===-1&&(P._status=0,P._result=O)}if(P._status===1)return P._result.default;throw P._result}var H=typeof reportError=="function"?reportError:function(P){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var O=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof P=="object"&&P!==null&&typeof P.message=="string"?String(P.message):String(P),error:P});if(!window.dispatchEvent(O))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",P);return}console.error(P)},K={map:z,forEach:function(P,O,ie){z(P,function(){O.apply(this,arguments)},ie)},count:function(P){var O=0;return z(P,function(){O++}),O},toArray:function(P){return z(P,function(O){return O})||[]},only:function(P){if(!k(P))throw Error("React.Children.only expected to receive a single React element child.");return P}};return Rt.Activity=v,Rt.Children=K,Rt.Component=x,Rt.Fragment=i,Rt.Profiler=o,Rt.PureComponent=A,Rt.StrictMode=a,Rt.Suspense=m,Rt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,Rt.__COMPILER_RUNTIME={__proto__:null,c:function(P){return B.H.useMemoCache(P)}},Rt.cache=function(P){return function(){return P.apply(null,arguments)}},Rt.cacheSignal=function(){return null},Rt.cloneElement=function(P,O,ie){if(P==null)throw Error("The argument must be a React element, but you passed "+P+".");var ce=R({},P.props),ye=P.key;if(O!=null)for(G in O.key!==void 0&&(ye=""+O.key),O)!E.call(O,G)||G==="key"||G==="__self"||G==="__source"||G==="ref"&&O.ref===void 0||(ce[G]=O[G]);var G=arguments.length-2;if(G===1)ce.children=ie;else if(1<G){for(var ee=Array(G),he=0;he<G;he++)ee[he]=arguments[he+2];ce.children=ee}return I(P.type,ye,ce)},Rt.createContext=function(P){return P={$$typeof:u,_currentValue:P,_currentValue2:P,_threadCount:0,Provider:null,Consumer:null},P.Provider=P,P.Consumer={$$typeof:c,_context:P},P},Rt.createElement=function(P,O,ie){var ce,ye={},G=null;if(O!=null)for(ce in O.key!==void 0&&(G=""+O.key),O)E.call(O,ce)&&ce!=="key"&&ce!=="__self"&&ce!=="__source"&&(ye[ce]=O[ce]);var ee=arguments.length-2;if(ee===1)ye.children=ie;else if(1<ee){for(var he=Array(ee),Ue=0;Ue<ee;Ue++)he[Ue]=arguments[Ue+2];ye.children=he}if(P&&P.defaultProps)for(ce in ee=P.defaultProps,ee)ye[ce]===void 0&&(ye[ce]=ee[ce]);return I(P,G,ye)},Rt.createRef=function(){return{current:null}},Rt.forwardRef=function(P){return{$$typeof:p,render:P}},Rt.isValidElement=k,Rt.lazy=function(P){return{$$typeof:g,_payload:{_status:-1,_result:P},_init:Z}},Rt.memo=function(P,O){return{$$typeof:d,type:P,compare:O===void 0?null:O}},Rt.startTransition=function(P){var O=B.T,ie={};B.T=ie;try{var ce=P(),ye=B.S;ye!==null&&ye(ie,ce),typeof ce=="object"&&ce!==null&&typeof ce.then=="function"&&ce.then(L,H)}catch(G){H(G)}finally{O!==null&&ie.types!==null&&(O.types=ie.types),B.T=O}},Rt.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},Rt.use=function(P){return B.H.use(P)},Rt.useActionState=function(P,O,ie){return B.H.useActionState(P,O,ie)},Rt.useCallback=function(P,O){return B.H.useCallback(P,O)},Rt.useContext=function(P){return B.H.useContext(P)},Rt.useDebugValue=function(){},Rt.useDeferredValue=function(P,O){return B.H.useDeferredValue(P,O)},Rt.useEffect=function(P,O){return B.H.useEffect(P,O)},Rt.useEffectEvent=function(P){return B.H.useEffectEvent(P)},Rt.useId=function(){return B.H.useId()},Rt.useImperativeHandle=function(P,O,ie){return B.H.useImperativeHandle(P,O,ie)},Rt.useInsertionEffect=function(P,O){return B.H.useInsertionEffect(P,O)},Rt.useLayoutEffect=function(P,O){return B.H.useLayoutEffect(P,O)},Rt.useMemo=function(P,O){return B.H.useMemo(P,O)},Rt.useOptimistic=function(P,O){return B.H.useOptimistic(P,O)},Rt.useReducer=function(P,O,ie){return B.H.useReducer(P,O,ie)},Rt.useRef=function(P){return B.H.useRef(P)},Rt.useState=function(P){return B.H.useState(P)},Rt.useSyncExternalStore=function(P,O,ie){return B.H.useSyncExternalStore(P,O,ie)},Rt.useTransition=function(){return B.H.useTransition()},Rt.version="19.2.0",Rt}var h_;function Lm(){return h_||(h_=1,Xh.exports=Fb()),Xh.exports}var Ce=Lm();const Nm=Pb(Ce);var Wh={exports:{}},dc={},Yh={exports:{}},qh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p_;function zb(){return p_||(p_=1,(function(s){function e(C,z){var Z=C.length;C.push(z);e:for(;0<Z;){var H=Z-1>>>1,K=C[H];if(0<o(K,z))C[H]=z,C[Z]=K,Z=H;else break e}}function i(C){return C.length===0?null:C[0]}function a(C){if(C.length===0)return null;var z=C[0],Z=C.pop();if(Z!==z){C[0]=Z;e:for(var H=0,K=C.length,P=K>>>1;H<P;){var O=2*(H+1)-1,ie=C[O],ce=O+1,ye=C[ce];if(0>o(ie,Z))ce<K&&0>o(ye,ie)?(C[H]=ye,C[ce]=Z,H=ce):(C[H]=ie,C[O]=Z,H=O);else if(ce<K&&0>o(ye,Z))C[H]=ye,C[ce]=Z,H=ce;else break e}}return z}function o(C,z){var Z=C.sortIndex-z.sortIndex;return Z!==0?Z:C.id-z.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var u=Date,p=u.now();s.unstable_now=function(){return u.now()-p}}var m=[],d=[],g=1,v=null,_=3,y=!1,M=!1,R=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,A=typeof setImmediate<"u"?setImmediate:null;function w(C){for(var z=i(d);z!==null;){if(z.callback===null)a(d);else if(z.startTime<=C)a(d),z.sortIndex=z.expirationTime,e(m,z);else break;z=i(d)}}function F(C){if(R=!1,w(C),!M)if(i(m)!==null)M=!0,L||(L=!0,X());else{var z=i(d);z!==null&&Q(F,z.startTime-C)}}var L=!1,B=-1,E=5,I=-1;function Y(){return S?!0:!(s.unstable_now()-I<E)}function k(){if(S=!1,L){var C=s.unstable_now();I=C;var z=!0;try{e:{M=!1,R&&(R=!1,N(B),B=-1),y=!0;var Z=_;try{t:{for(w(C),v=i(m);v!==null&&!(v.expirationTime>C&&Y());){var H=v.callback;if(typeof H=="function"){v.callback=null,_=v.priorityLevel;var K=H(v.expirationTime<=C);if(C=s.unstable_now(),typeof K=="function"){v.callback=K,w(C),z=!0;break t}v===i(m)&&a(m),w(C)}else a(m);v=i(m)}if(v!==null)z=!0;else{var P=i(d);P!==null&&Q(F,P.startTime-C),z=!1}}break e}finally{v=null,_=Z,y=!1}z=void 0}}finally{z?X():L=!1}}}var X;if(typeof A=="function")X=function(){A(k)};else if(typeof MessageChannel<"u"){var ne=new MessageChannel,le=ne.port2;ne.port1.onmessage=k,X=function(){le.postMessage(null)}}else X=function(){x(k,0)};function Q(C,z){B=x(function(){C(s.unstable_now())},z)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(C){C.callback=null},s.unstable_forceFrameRate=function(C){0>C||125<C?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<C?Math.floor(1e3/C):5},s.unstable_getCurrentPriorityLevel=function(){return _},s.unstable_next=function(C){switch(_){case 1:case 2:case 3:var z=3;break;default:z=_}var Z=_;_=z;try{return C()}finally{_=Z}},s.unstable_requestPaint=function(){S=!0},s.unstable_runWithPriority=function(C,z){switch(C){case 1:case 2:case 3:case 4:case 5:break;default:C=3}var Z=_;_=C;try{return z()}finally{_=Z}},s.unstable_scheduleCallback=function(C,z,Z){var H=s.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?H+Z:H):Z=H,C){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=Z+K,C={id:g++,callback:z,priorityLevel:C,startTime:Z,expirationTime:K,sortIndex:-1},Z>H?(C.sortIndex=Z,e(d,C),i(m)===null&&C===i(d)&&(R?(N(B),B=-1):R=!0,Q(F,Z-H))):(C.sortIndex=K,e(m,C),M||y||(M=!0,L||(L=!0,X()))),C},s.unstable_shouldYield=Y,s.unstable_wrapCallback=function(C){var z=_;return function(){var Z=_;_=z;try{return C.apply(this,arguments)}finally{_=Z}}}})(qh)),qh}var m_;function Bb(){return m_||(m_=1,Yh.exports=zb()),Yh.exports}var jh={exports:{}},Ai={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g_;function Hb(){if(g_)return Ai;g_=1;var s=Lm();function e(m){var d="https://react.dev/errors/"+m;if(1<arguments.length){d+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)d+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+m+"; visit "+d+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var a={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for("react.portal");function c(m,d,g){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:v==null?null:""+v,children:m,containerInfo:d,implementation:g}}var u=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(m,d){if(m==="font")return"";if(typeof d=="string")return d==="use-credentials"?d:""}return Ai.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Ai.createPortal=function(m,d){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!d||d.nodeType!==1&&d.nodeType!==9&&d.nodeType!==11)throw Error(e(299));return c(m,d,null,g)},Ai.flushSync=function(m){var d=u.T,g=a.p;try{if(u.T=null,a.p=2,m)return m()}finally{u.T=d,a.p=g,a.d.f()}},Ai.preconnect=function(m,d){typeof m=="string"&&(d?(d=d.crossOrigin,d=typeof d=="string"?d==="use-credentials"?d:"":void 0):d=null,a.d.C(m,d))},Ai.prefetchDNS=function(m){typeof m=="string"&&a.d.D(m)},Ai.preinit=function(m,d){if(typeof m=="string"&&d&&typeof d.as=="string"){var g=d.as,v=p(g,d.crossOrigin),_=typeof d.integrity=="string"?d.integrity:void 0,y=typeof d.fetchPriority=="string"?d.fetchPriority:void 0;g==="style"?a.d.S(m,typeof d.precedence=="string"?d.precedence:void 0,{crossOrigin:v,integrity:_,fetchPriority:y}):g==="script"&&a.d.X(m,{crossOrigin:v,integrity:_,fetchPriority:y,nonce:typeof d.nonce=="string"?d.nonce:void 0})}},Ai.preinitModule=function(m,d){if(typeof m=="string")if(typeof d=="object"&&d!==null){if(d.as==null||d.as==="script"){var g=p(d.as,d.crossOrigin);a.d.M(m,{crossOrigin:g,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0})}}else d==null&&a.d.M(m)},Ai.preload=function(m,d){if(typeof m=="string"&&typeof d=="object"&&d!==null&&typeof d.as=="string"){var g=d.as,v=p(g,d.crossOrigin);a.d.L(m,g,{crossOrigin:v,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0,type:typeof d.type=="string"?d.type:void 0,fetchPriority:typeof d.fetchPriority=="string"?d.fetchPriority:void 0,referrerPolicy:typeof d.referrerPolicy=="string"?d.referrerPolicy:void 0,imageSrcSet:typeof d.imageSrcSet=="string"?d.imageSrcSet:void 0,imageSizes:typeof d.imageSizes=="string"?d.imageSizes:void 0,media:typeof d.media=="string"?d.media:void 0})}},Ai.preloadModule=function(m,d){if(typeof m=="string")if(d){var g=p(d.as,d.crossOrigin);a.d.m(m,{as:typeof d.as=="string"&&d.as!=="script"?d.as:void 0,crossOrigin:g,integrity:typeof d.integrity=="string"?d.integrity:void 0})}else a.d.m(m)},Ai.requestFormReset=function(m){a.d.r(m)},Ai.unstable_batchedUpdates=function(m,d){return m(d)},Ai.useFormState=function(m,d,g){return u.H.useFormState(m,d,g)},Ai.useFormStatus=function(){return u.H.useHostTransitionStatus()},Ai.version="19.2.0",Ai}var __;function ux(){if(__)return jh.exports;__=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),jh.exports=Hb(),jh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v_;function Gb(){if(v_)return dc;v_=1;var s=Bb(),e=Lm(),i=ux();function a(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)n+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,r=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(r=n.return),t=n.return;while(t)}return n.tag===3?r:null}function u(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(a(188))}function d(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(a(188));return n!==t?null:t}for(var r=t,l=n;;){var f=r.return;if(f===null)break;var h=f.alternate;if(h===null){if(l=f.return,l!==null){r=l;continue}break}if(f.child===h.child){for(h=f.child;h;){if(h===r)return m(f),t;if(h===l)return m(f),n;h=h.sibling}throw Error(a(188))}if(r.return!==l.return)r=f,l=h;else{for(var b=!1,U=f.child;U;){if(U===r){b=!0,r=f,l=h;break}if(U===l){b=!0,l=f,r=h;break}U=U.sibling}if(!b){for(U=h.child;U;){if(U===r){b=!0,r=h,l=f;break}if(U===l){b=!0,l=h,r=f;break}U=U.sibling}if(!b)throw Error(a(189))}}if(r.alternate!==l)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?t:n}function g(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=g(t),n!==null)return n;t=t.sibling}return null}var v=Object.assign,_=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),M=Symbol.for("react.portal"),R=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),N=Symbol.for("react.consumer"),A=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),L=Symbol.for("react.suspense_list"),B=Symbol.for("react.memo"),E=Symbol.for("react.lazy"),I=Symbol.for("react.activity"),Y=Symbol.for("react.memo_cache_sentinel"),k=Symbol.iterator;function X(t){return t===null||typeof t!="object"?null:(t=k&&t[k]||t["@@iterator"],typeof t=="function"?t:null)}var ne=Symbol.for("react.client.reference");function le(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===ne?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case R:return"Fragment";case x:return"Profiler";case S:return"StrictMode";case F:return"Suspense";case L:return"SuspenseList";case I:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case M:return"Portal";case A:return t.displayName||"Context";case N:return(t._context.displayName||"Context")+".Consumer";case w:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case B:return n=t.displayName||null,n!==null?n:le(t.type)||"Memo";case E:n=t._payload,t=t._init;try{return le(t(n))}catch{}}return null}var Q=Array.isArray,C=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,z=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z={pending:!1,data:null,method:null,action:null},H=[],K=-1;function P(t){return{current:t}}function O(t){0>K||(t.current=H[K],H[K]=null,K--)}function ie(t,n){K++,H[K]=t.current,t.current=n}var ce=P(null),ye=P(null),G=P(null),ee=P(null);function he(t,n){switch(ie(G,n),ie(ye,t),ie(ce,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?U1(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=U1(n),t=P1(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}O(ce),ie(ce,t)}function Ue(){O(ce),O(ye),O(G)}function Ze(t){t.memoizedState!==null&&ie(ee,t);var n=ce.current,r=P1(n,t.type);n!==r&&(ie(ye,t),ie(ce,r))}function ke(t){ye.current===t&&(O(ce),O(ye)),ee.current===t&&(O(ee),oc._currentValue=Z)}var mt,ot;function Ne(t){if(mt===void 0)try{throw Error()}catch(r){var n=r.stack.trim().match(/\n( *(at )?)/);mt=n&&n[1]||"",ot=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+mt+t+ot}var Le=!1;function ft(t,n){if(!t||Le)return"";Le=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(n){var Re=function(){throw Error()};if(Object.defineProperty(Re.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Re,[])}catch(be){var _e=be}Reflect.construct(t,[],Re)}else{try{Re.call()}catch(be){_e=be}t.call(Re.prototype)}}else{try{throw Error()}catch(be){_e=be}(Re=t())&&typeof Re.catch=="function"&&Re.catch(function(){})}}catch(be){if(be&&_e&&typeof be.stack=="string")return[be.stack,_e.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var f=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");f&&f.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=l.DetermineComponentFrameRoot(),b=h[0],U=h[1];if(b&&U){var q=b.split(`
`),ge=U.split(`
`);for(f=l=0;l<q.length&&!q[l].includes("DetermineComponentFrameRoot");)l++;for(;f<ge.length&&!ge[f].includes("DetermineComponentFrameRoot");)f++;if(l===q.length||f===ge.length)for(l=q.length-1,f=ge.length-1;1<=l&&0<=f&&q[l]!==ge[f];)f--;for(;1<=l&&0<=f;l--,f--)if(q[l]!==ge[f]){if(l!==1||f!==1)do if(l--,f--,0>f||q[l]!==ge[f]){var Te=`
`+q[l].replace(" at new "," at ");return t.displayName&&Te.includes("<anonymous>")&&(Te=Te.replace("<anonymous>",t.displayName)),Te}while(1<=l&&0<=f);break}}}finally{Le=!1,Error.prepareStackTrace=r}return(r=t?t.displayName||t.name:"")?Ne(r):""}function Wt(t,n){switch(t.tag){case 26:case 27:case 5:return Ne(t.type);case 16:return Ne("Lazy");case 13:return t.child!==n&&n!==null?Ne("Suspense Fallback"):Ne("Suspense");case 19:return Ne("SuspenseList");case 0:case 15:return ft(t.type,!1);case 11:return ft(t.type.render,!1);case 1:return ft(t.type,!0);case 31:return Ne("Activity");default:return""}}function It(t){try{var n="",r=null;do n+=Wt(t,r),r=t,t=t.return;while(t);return n}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var tt=Object.prototype.hasOwnProperty,nt=s.unstable_scheduleCallback,it=s.unstable_cancelCallback,vt=s.unstable_shouldYield,j=s.unstable_requestPaint,at=s.unstable_now,Ut=s.unstable_getCurrentPriorityLevel,V=s.unstable_ImmediatePriority,T=s.unstable_UserBlockingPriority,se=s.unstable_NormalPriority,ue=s.unstable_LowPriority,xe=s.unstable_IdlePriority,Ae=s.log,Pe=s.unstable_setDisableYieldValue,Me=null,Se=null;function Ie(t){if(typeof Ae=="function"&&Pe(t),Se&&typeof Se.setStrictMode=="function")try{Se.setStrictMode(Me,t)}catch{}}var Ke=Math.clz32?Math.clz32:ht,ze=Math.log,Be=Math.LN2;function ht(t){return t>>>=0,t===0?32:31-(ze(t)/Be|0)|0}var pt=256,Mt=262144,$=4194304;function Fe(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ee(t,n,r){var l=t.pendingLanes;if(l===0)return 0;var f=0,h=t.suspendedLanes,b=t.pingedLanes;t=t.warmLanes;var U=l&134217727;return U!==0?(l=U&~h,l!==0?f=Fe(l):(b&=U,b!==0?f=Fe(b):r||(r=U&~t,r!==0&&(f=Fe(r))))):(U=l&~h,U!==0?f=Fe(U):b!==0?f=Fe(b):r||(r=l&~t,r!==0&&(f=Fe(r)))),f===0?0:n!==0&&n!==f&&(n&h)===0&&(h=f&-f,r=n&-n,h>=r||h===32&&(r&4194048)!==0)?n:f}function Oe(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function We(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function De(){var t=$;return $<<=1,($&62914560)===0&&($=4194304),t}function rt(t){for(var n=[],r=0;31>r;r++)n.push(t);return n}function Ye(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function gn(t,n,r,l,f,h){var b=t.pendingLanes;t.pendingLanes=r,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=r,t.entangledLanes&=r,t.errorRecoveryDisabledLanes&=r,t.shellSuspendCounter=0;var U=t.entanglements,q=t.expirationTimes,ge=t.hiddenUpdates;for(r=b&~r;0<r;){var Te=31-Ke(r),Re=1<<Te;U[Te]=0,q[Te]=-1;var _e=ge[Te];if(_e!==null)for(ge[Te]=null,Te=0;Te<_e.length;Te++){var be=_e[Te];be!==null&&(be.lane&=-536870913)}r&=~Re}l!==0&&Yt(t,l,0),h!==0&&f===0&&t.tag!==0&&(t.suspendedLanes|=h&~(b&~n))}function Yt(t,n,r){t.pendingLanes|=n,t.suspendedLanes&=~n;var l=31-Ke(n);t.entangledLanes|=n,t.entanglements[l]=t.entanglements[l]|1073741824|r&261930}function ii(t,n){var r=t.entangledLanes|=n;for(t=t.entanglements;r;){var l=31-Ke(r),f=1<<l;f&n|t[l]&n&&(t[l]|=n),r&=~f}}function An(t,n){var r=n&-n;return r=(r&42)!==0?1:Un(r),(r&(t.suspendedLanes|n))!==0?0:r}function Un(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function xs(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Pr(){var t=z.p;return t!==0?t:(t=window.event,t===void 0?32:i_(t.type))}function tr(t,n){var r=z.p;try{return z.p=t,n()}finally{z.p=r}}var Si=Math.random().toString(36).slice(2),Sn="__reactFiber$"+Si,ai="__reactProps$"+Si,Mi="__reactContainer$"+Si,za="__reactEvents$"+Si,ys="__reactListeners$"+Si,Ta="__reactHandles$"+Si,Zi="__reactResources$"+Si,zi="__reactMarker$"+Si;function Li(t){delete t[Sn],delete t[ai],delete t[za],delete t[ys],delete t[Ta]}function Ei(t){var n=t[Sn];if(n)return n;for(var r=t.parentNode;r;){if(n=r[Mi]||r[Sn]){if(r=n.alternate,n.child!==null||r!==null&&r.child!==null)for(t=G1(t);t!==null;){if(r=t[Sn])return r;t=G1(t)}return n}t=r,r=t.parentNode}return null}function sa(t){if(t=t[Sn]||t[Mi]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ba(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(a(33))}function cn(t){var n=t[Zi];return n||(n=t[Zi]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Rn(t){t[zi]=!0}var nr=new Set,D={};function te(t,n){me(t,n),me(t+"Capture",n)}function me(t,n){for(D[t]=n,t=0;t<n.length;t++)nr.add(n[t])}var fe=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),de={},He={};function $e(t){return tt.call(He,t)?!0:tt.call(de,t)?!1:fe.test(t)?He[t]=!0:(de[t]=!0,!1)}function Ge(t,n,r){if($e(n))if(r===null)t.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var l=n.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+r)}}function et(t,n,r){if(r===null)t.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+r)}}function Xe(t,n,r,l){if(l===null)t.removeAttribute(r);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(r);return}t.setAttributeNS(n,r,""+l)}}function dt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Tt(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ct(t,n,r){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var f=l.get,h=l.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return f.call(this)},set:function(b){r=""+b,h.call(this,b)}}),Object.defineProperty(t,n,{enumerable:l.enumerable}),{getValue:function(){return r},setValue:function(b){r=""+b},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Kt(t){if(!t._valueTracker){var n=Tt(t)?"checked":"value";t._valueTracker=ct(t,n,""+t[n])}}function un(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var r=n.getValue(),l="";return t&&(l=Tt(t)?t.checked?"true":"false":t.value),t=l,t!==r?(n.setValue(t),!0):!1}function nn(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var an=/[\n"\\]/g;function xt(t){return t.replace(an,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Je(t,n,r,l,f,h,b,U){t.name="",b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.type=b:t.removeAttribute("type"),n!=null?b==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+dt(n)):t.value!==""+dt(n)&&(t.value=""+dt(n)):b!=="submit"&&b!=="reset"||t.removeAttribute("value"),n!=null?Et(t,b,dt(n)):r!=null?Et(t,b,dt(r)):l!=null&&t.removeAttribute("value"),f==null&&h!=null&&(t.defaultChecked=!!h),f!=null&&(t.checked=f&&typeof f!="function"&&typeof f!="symbol"),U!=null&&typeof U!="function"&&typeof U!="symbol"&&typeof U!="boolean"?t.name=""+dt(U):t.removeAttribute("name")}function _n(t,n,r,l,f,h,b,U){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(t.type=h),n!=null||r!=null){if(!(h!=="submit"&&h!=="reset"||n!=null)){Kt(t);return}r=r!=null?""+dt(r):"",n=n!=null?""+dt(n):r,U||n===t.value||(t.value=n),t.defaultValue=n}l=l??f,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=U?t.checked:!!l,t.defaultChecked=!!l,b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"&&(t.name=b),Kt(t)}function Et(t,n,r){n==="number"&&nn(t.ownerDocument)===t||t.defaultValue===""+r||(t.defaultValue=""+r)}function rn(t,n,r,l){if(t=t.options,n){n={};for(var f=0;f<r.length;f++)n["$"+r[f]]=!0;for(r=0;r<t.length;r++)f=n.hasOwnProperty("$"+t[r].value),t[r].selected!==f&&(t[r].selected=f),f&&l&&(t[r].defaultSelected=!0)}else{for(r=""+dt(r),n=null,f=0;f<t.length;f++){if(t[f].value===r){t[f].selected=!0,l&&(t[f].defaultSelected=!0);return}n!==null||t[f].disabled||(n=t[f])}n!==null&&(n.selected=!0)}}function ci(t,n,r){if(n!=null&&(n=""+dt(n),n!==t.value&&(t.value=n),r==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=r!=null?""+dt(r):""}function mi(t,n,r,l){if(n==null){if(l!=null){if(r!=null)throw Error(a(92));if(Q(l)){if(1<l.length)throw Error(a(93));l=l[0]}r=l}r==null&&(r=""),n=r}r=dt(n),t.defaultValue=r,l=t.textContent,l===r&&l!==""&&l!==null&&(t.value=l),Kt(t)}function Yn(t,n){if(n){var r=t.firstChild;if(r&&r===t.lastChild&&r.nodeType===3){r.nodeValue=n;return}}t.textContent=n}var Pt=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Mn(t,n,r){var l=n.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?l?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":l?t.setProperty(n,r):typeof r!="number"||r===0||Pt.has(n)?n==="float"?t.cssFloat=r:t[n]=(""+r).trim():t[n]=r+"px"}function Gn(t,n,r){if(n!=null&&typeof n!="object")throw Error(a(62));if(t=t.style,r!=null){for(var l in r)!r.hasOwnProperty(l)||n!=null&&n.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="");for(var f in n)l=n[f],n.hasOwnProperty(f)&&r[f]!==l&&Mn(t,f,l)}else for(var h in n)n.hasOwnProperty(h)&&Mn(t,h,n[h])}function qt(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ki=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Aa=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function wa(t){return Aa.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ra(){}var ir=null;function oo(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ar=null,Ha=null;function bs(t){var n=sa(t);if(n&&(t=n.stateNode)){var r=t[ai]||null;e:switch(t=n.stateNode,n.type){case"input":if(Je(t,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),n=r.name,r.type==="radio"&&n!=null){for(r=t;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+xt(""+n)+'"][type="radio"]'),n=0;n<r.length;n++){var l=r[n];if(l!==t&&l.form===t.form){var f=l[ai]||null;if(!f)throw Error(a(90));Je(l,f.value,f.defaultValue,f.defaultValue,f.checked,f.defaultChecked,f.type,f.name)}}for(n=0;n<r.length;n++)l=r[n],l.form===t.form&&un(l)}break e;case"textarea":ci(t,r.value,r.defaultValue);break e;case"select":n=r.value,n!=null&&rn(t,!!r.multiple,n,!1)}}}var Ss=!1;function yl(t,n,r){if(Ss)return t(n,r);Ss=!0;try{var l=t(n);return l}finally{if(Ss=!1,(ar!==null||Ha!==null)&&(Su(),ar&&(n=ar,t=Ha,Ha=ar=null,bs(n),t)))for(n=0;n<t.length;n++)bs(t[n])}}function rr(t,n){var r=t.stateNode;if(r===null)return null;var l=r[ai]||null;if(l===null)return null;r=l[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break e;default:t=!1}if(t)return null;if(r&&typeof r!="function")throw Error(a(231,n,typeof r));return r}var oa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ms=!1;if(oa)try{var Es={};Object.defineProperty(Es,"passive",{get:function(){Ms=!0}}),window.addEventListener("test",Es,Es),window.removeEventListener("test",Es,Es)}catch{Ms=!1}var la=null,Ts=null,Ga=null;function sr(){if(Ga)return Ga;var t,n=Ts,r=n.length,l,f="value"in la?la.value:la.textContent,h=f.length;for(t=0;t<r&&n[t]===f[t];t++);var b=r-t;for(l=1;l<=b&&n[r-l]===f[h-l];l++);return Ga=f.slice(t,1<l?1-l:void 0)}function As(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Or(){return!0}function lo(){return!1}function ui(t){function n(r,l,f,h,b){this._reactName=r,this._targetInst=f,this.type=l,this.nativeEvent=h,this.target=b,this.currentTarget=null;for(var U in t)t.hasOwnProperty(U)&&(r=t[U],this[U]=r?r(h):h[U]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?Or:lo,this.isPropagationStopped=lo,this}return v(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Or)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Or)},persist:function(){},isPersistent:Or}),n}var Va={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},co=ui(Va),Ir=v({},Va,{view:0,detail:0}),Oc=ui(Ir),bl,uo,Pn,or=v({},Ir,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wl,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Pn&&(Pn&&t.type==="mousemove"?(bl=t.screenX-Pn.screenX,uo=t.screenY-Pn.screenY):uo=bl=0,Pn=t),bl)},movementY:function(t){return"movementY"in t?t.movementY:uo}}),qn=ui(or),Qi=v({},or,{dataTransfer:0}),fi=ui(Qi),fo=v({},Ir,{relatedTarget:0}),Sl=ui(fo),Ic=v({},Va,{animationName:0,elapsedTime:0,pseudoElement:0}),Ml=ui(Ic),ho=v({},Va,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Fc=ui(ho),Zf=v({},Va,{data:0}),El=ui(Zf),zc={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Bc={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Tl={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Al(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Tl[t])?!!n[t]:!1}function wl(){return Al}var Kf=v({},Ir,{key:function(t){if(t.key){var n=zc[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=As(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Bc[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wl,charCode:function(t){return t.type==="keypress"?As(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?As(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),e0=ui(Kf),Hc=v({},or,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Rl=ui(Hc),Gc=v({},Ir,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wl}),re=ui(Gc),ve=v({},Va,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ve=ui(ve),yt=v({},or,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),qe=ui(yt),At=v({},Va,{newState:0,oldState:0}),lt=ui(At),gt=[9,13,27,32],sn=oa&&"CompositionEvent"in window,zt=null;oa&&"documentMode"in document&&(zt=document.documentMode);var wt=oa&&"TextEvent"in window&&!zt,On=oa&&(!sn||zt&&8<zt&&11>=zt),ri=" ",Vn=!1;function En(t,n){switch(t){case"keyup":return gt.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Bt(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ln=!1;function wn(t,n){switch(t){case"compositionend":return Bt(n);case"keypress":return n.which!==32?null:(Vn=!0,ri);case"textInput":return t=n.data,t===ri&&Vn?null:t;default:return null}}function Vt(t,n){if(ln)return t==="compositionend"||!sn&&En(t,n)?(t=sr(),Ga=Ts=la=null,ln=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return On&&n.locale!=="ko"?null:n.data;default:return null}}var jn={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dt(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!jn[t.type]:n==="textarea"}function vn(t,n,r,l){ar?Ha?Ha.push(l):Ha=[l]:ar=l,n=Cu(n,"onChange"),0<n.length&&(r=new co("onChange","change",null,r,l),t.push({event:r,listeners:n}))}var kn=null,In=null;function Ti(t){w1(t,0)}function Zn(t){var n=Ba(t);if(un(n))return t}function gi(t,n){if(t==="change")return n}var Ln=!1;if(oa){var fn;if(oa){var Kn="oninput"in document;if(!Kn){var Ni=document.createElement("div");Ni.setAttribute("oninput","return;"),Kn=typeof Ni.oninput=="function"}fn=Kn}else fn=!1;Ln=fn&&(!document.documentMode||9<document.documentMode)}function ka(){kn&&(kn.detachEvent("onpropertychange",ca),In=kn=null)}function ca(t){if(t.propertyName==="value"&&Zn(In)){var n=[];vn(n,In,t,oo(t)),yl(Ti,n)}}function Fr(t,n,r){t==="focusin"?(ka(),kn=n,In=r,kn.attachEvent("onpropertychange",ca)):t==="focusout"&&ka()}function lr(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Zn(In)}function Cl(t,n){if(t==="click")return Zn(n)}function Dl(t,n){if(t==="input"||t==="change")return Zn(n)}function Qf(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Ui=typeof Object.is=="function"?Object.is:Qf;function ws(t,n){if(Ui(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var r=Object.keys(t),l=Object.keys(n);if(r.length!==l.length)return!1;for(l=0;l<r.length;l++){var f=r[l];if(!tt.call(n,f)||!Ui(t[f],n[f]))return!1}return!0}function Rs(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ll(t,n){var r=Rs(t);t=0;for(var l;r;){if(r.nodeType===3){if(l=t+r.textContent.length,t<=n&&l>=n)return{node:r,offset:n-t};t=l}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=Rs(r)}}function ua(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?ua(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Cs(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=nn(t.document);n instanceof t.HTMLIFrameElement;){try{var r=typeof n.contentWindow.location.href=="string"}catch{r=!1}if(r)t=n.contentWindow;else break;n=nn(t.document)}return n}function Ds(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Jf=oa&&"documentMode"in document&&11>=document.documentMode,po=null,$f=null,Nl=null,ed=!1;function t0(t,n,r){var l=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;ed||po==null||po!==nn(l)||(l=po,"selectionStart"in l&&Ds(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Nl&&ws(Nl,l)||(Nl=l,l=Cu($f,"onSelect"),0<l.length&&(n=new co("onSelect","select",null,n,r),t.push({event:n,listeners:l}),n.target=po)))}function Ls(t,n){var r={};return r[t.toLowerCase()]=n.toLowerCase(),r["Webkit"+t]="webkit"+n,r["Moz"+t]="moz"+n,r}var mo={animationend:Ls("Animation","AnimationEnd"),animationiteration:Ls("Animation","AnimationIteration"),animationstart:Ls("Animation","AnimationStart"),transitionrun:Ls("Transition","TransitionRun"),transitionstart:Ls("Transition","TransitionStart"),transitioncancel:Ls("Transition","TransitionCancel"),transitionend:Ls("Transition","TransitionEnd")},td={},n0={};oa&&(n0=document.createElement("div").style,"AnimationEvent"in window||(delete mo.animationend.animation,delete mo.animationiteration.animation,delete mo.animationstart.animation),"TransitionEvent"in window||delete mo.transitionend.transition);function Ns(t){if(td[t])return td[t];if(!mo[t])return t;var n=mo[t],r;for(r in n)if(n.hasOwnProperty(r)&&r in n0)return td[t]=n[r];return t}var i0=Ns("animationend"),a0=Ns("animationiteration"),r0=Ns("animationstart"),py=Ns("transitionrun"),my=Ns("transitionstart"),gy=Ns("transitioncancel"),s0=Ns("transitionend"),o0=new Map,nd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");nd.push("scrollEnd");function Ca(t,n){o0.set(t,n),te(n,[t])}var Vc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},fa=[],go=0,id=0;function kc(){for(var t=go,n=id=go=0;n<t;){var r=fa[n];fa[n++]=null;var l=fa[n];fa[n++]=null;var f=fa[n];fa[n++]=null;var h=fa[n];if(fa[n++]=null,l!==null&&f!==null){var b=l.pending;b===null?f.next=f:(f.next=b.next,b.next=f),l.pending=f}h!==0&&l0(r,f,h)}}function Xc(t,n,r,l){fa[go++]=t,fa[go++]=n,fa[go++]=r,fa[go++]=l,id|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function ad(t,n,r,l){return Xc(t,n,r,l),Wc(t)}function Us(t,n){return Xc(t,null,null,n),Wc(t)}function l0(t,n,r){t.lanes|=r;var l=t.alternate;l!==null&&(l.lanes|=r);for(var f=!1,h=t.return;h!==null;)h.childLanes|=r,l=h.alternate,l!==null&&(l.childLanes|=r),h.tag===22&&(t=h.stateNode,t===null||t._visibility&1||(f=!0)),t=h,h=h.return;return t.tag===3?(h=t.stateNode,f&&n!==null&&(f=31-Ke(r),t=h.hiddenUpdates,l=t[f],l===null?t[f]=[n]:l.push(n),n.lane=r|536870912),h):null}function Wc(t){if(50<ec)throw ec=0,hh=null,Error(a(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var _o={};function _y(t,n,r,l){this.tag=t,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ji(t,n,r,l){return new _y(t,n,r,l)}function rd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function cr(t,n){var r=t.alternate;return r===null?(r=Ji(t.tag,n,t.key,t.mode),r.elementType=t.elementType,r.type=t.type,r.stateNode=t.stateNode,r.alternate=t,t.alternate=r):(r.pendingProps=n,r.type=t.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=t.flags&65011712,r.childLanes=t.childLanes,r.lanes=t.lanes,r.child=t.child,r.memoizedProps=t.memoizedProps,r.memoizedState=t.memoizedState,r.updateQueue=t.updateQueue,n=t.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=t.sibling,r.index=t.index,r.ref=t.ref,r.refCleanup=t.refCleanup,r}function c0(t,n){t.flags&=65011714;var r=t.alternate;return r===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=r.childLanes,t.lanes=r.lanes,t.child=r.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=r.memoizedProps,t.memoizedState=r.memoizedState,t.updateQueue=r.updateQueue,t.type=r.type,n=r.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Yc(t,n,r,l,f,h){var b=0;if(l=t,typeof t=="function")rd(t)&&(b=1);else if(typeof t=="string")b=Sb(t,r,ce.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case I:return t=Ji(31,r,n,f),t.elementType=I,t.lanes=h,t;case R:return Ps(r.children,f,h,n);case S:b=8,f|=24;break;case x:return t=Ji(12,r,n,f|2),t.elementType=x,t.lanes=h,t;case F:return t=Ji(13,r,n,f),t.elementType=F,t.lanes=h,t;case L:return t=Ji(19,r,n,f),t.elementType=L,t.lanes=h,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case A:b=10;break e;case N:b=9;break e;case w:b=11;break e;case B:b=14;break e;case E:b=16,l=null;break e}b=29,r=Error(a(130,t===null?"null":typeof t,"")),l=null}return n=Ji(b,r,n,f),n.elementType=t,n.type=l,n.lanes=h,n}function Ps(t,n,r,l){return t=Ji(7,t,l,n),t.lanes=r,t}function sd(t,n,r){return t=Ji(6,t,null,n),t.lanes=r,t}function u0(t){var n=Ji(18,null,null,0);return n.stateNode=t,n}function od(t,n,r){return n=Ji(4,t.children!==null?t.children:[],t.key,n),n.lanes=r,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var f0=new WeakMap;function da(t,n){if(typeof t=="object"&&t!==null){var r=f0.get(t);return r!==void 0?r:(n={value:t,source:n,stack:It(n)},f0.set(t,n),n)}return{value:t,source:n,stack:It(n)}}var vo=[],xo=0,qc=null,Ul=0,ha=[],pa=0,zr=null,Xa=1,Wa="";function ur(t,n){vo[xo++]=Ul,vo[xo++]=qc,qc=t,Ul=n}function d0(t,n,r){ha[pa++]=Xa,ha[pa++]=Wa,ha[pa++]=zr,zr=t;var l=Xa;t=Wa;var f=32-Ke(l)-1;l&=~(1<<f),r+=1;var h=32-Ke(n)+f;if(30<h){var b=f-f%5;h=(l&(1<<b)-1).toString(32),l>>=b,f-=b,Xa=1<<32-Ke(n)+f|r<<f|l,Wa=h+t}else Xa=1<<h|r<<f|l,Wa=t}function ld(t){t.return!==null&&(ur(t,1),d0(t,1,0))}function cd(t){for(;t===qc;)qc=vo[--xo],vo[xo]=null,Ul=vo[--xo],vo[xo]=null;for(;t===zr;)zr=ha[--pa],ha[pa]=null,Wa=ha[--pa],ha[pa]=null,Xa=ha[--pa],ha[pa]=null}function h0(t,n){ha[pa++]=Xa,ha[pa++]=Wa,ha[pa++]=zr,Xa=n.id,Wa=n.overflow,zr=t}var _i=null,Cn=null,Qt=!1,Br=null,ma=!1,ud=Error(a(519));function Hr(t){var n=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Pl(da(n,t)),ud}function p0(t){var n=t.stateNode,r=t.type,l=t.memoizedProps;switch(n[Sn]=t,n[ai]=l,r){case"dialog":Xt("cancel",n),Xt("close",n);break;case"iframe":case"object":case"embed":Xt("load",n);break;case"video":case"audio":for(r=0;r<nc.length;r++)Xt(nc[r],n);break;case"source":Xt("error",n);break;case"img":case"image":case"link":Xt("error",n),Xt("load",n);break;case"details":Xt("toggle",n);break;case"input":Xt("invalid",n),_n(n,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":Xt("invalid",n);break;case"textarea":Xt("invalid",n),mi(n,l.value,l.defaultValue,l.children)}r=l.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||n.textContent===""+r||l.suppressHydrationWarning===!0||L1(n.textContent,r)?(l.popover!=null&&(Xt("beforetoggle",n),Xt("toggle",n)),l.onScroll!=null&&Xt("scroll",n),l.onScrollEnd!=null&&Xt("scrollend",n),l.onClick!=null&&(n.onclick=Ra),n=!0):n=!1,n||Hr(t,!0)}function m0(t){for(_i=t.return;_i;)switch(_i.tag){case 5:case 31:case 13:ma=!1;return;case 27:case 3:ma=!0;return;default:_i=_i.return}}function yo(t){if(t!==_i)return!1;if(!Qt)return m0(t),Qt=!0,!1;var n=t.tag,r;if((r=n!==3&&n!==27)&&((r=n===5)&&(r=t.type,r=!(r!=="form"&&r!=="button")||Rh(t.type,t.memoizedProps)),r=!r),r&&Cn&&Hr(t),m0(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));Cn=H1(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));Cn=H1(t)}else n===27?(n=Cn,es(t.type)?(t=Uh,Uh=null,Cn=t):Cn=n):Cn=_i?_a(t.stateNode.nextSibling):null;return!0}function Os(){Cn=_i=null,Qt=!1}function fd(){var t=Br;return t!==null&&(Vi===null?Vi=t:Vi.push.apply(Vi,t),Br=null),t}function Pl(t){Br===null?Br=[t]:Br.push(t)}var dd=P(null),Is=null,fr=null;function Gr(t,n,r){ie(dd,n._currentValue),n._currentValue=r}function dr(t){t._currentValue=dd.current,O(dd)}function hd(t,n,r){for(;t!==null;){var l=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,l!==null&&(l.childLanes|=n)):l!==null&&(l.childLanes&n)!==n&&(l.childLanes|=n),t===r)break;t=t.return}}function pd(t,n,r,l){var f=t.child;for(f!==null&&(f.return=t);f!==null;){var h=f.dependencies;if(h!==null){var b=f.child;h=h.firstContext;e:for(;h!==null;){var U=h;h=f;for(var q=0;q<n.length;q++)if(U.context===n[q]){h.lanes|=r,U=h.alternate,U!==null&&(U.lanes|=r),hd(h.return,r,t),l||(b=null);break e}h=U.next}}else if(f.tag===18){if(b=f.return,b===null)throw Error(a(341));b.lanes|=r,h=b.alternate,h!==null&&(h.lanes|=r),hd(b,r,t),b=null}else b=f.child;if(b!==null)b.return=f;else for(b=f;b!==null;){if(b===t){b=null;break}if(f=b.sibling,f!==null){f.return=b.return,b=f;break}b=b.return}f=b}}function bo(t,n,r,l){t=null;for(var f=n,h=!1;f!==null;){if(!h){if((f.flags&524288)!==0)h=!0;else if((f.flags&262144)!==0)break}if(f.tag===10){var b=f.alternate;if(b===null)throw Error(a(387));if(b=b.memoizedProps,b!==null){var U=f.type;Ui(f.pendingProps.value,b.value)||(t!==null?t.push(U):t=[U])}}else if(f===ee.current){if(b=f.alternate,b===null)throw Error(a(387));b.memoizedState.memoizedState!==f.memoizedState.memoizedState&&(t!==null?t.push(oc):t=[oc])}f=f.return}t!==null&&pd(n,t,r,l),n.flags|=262144}function jc(t){for(t=t.firstContext;t!==null;){if(!Ui(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Fs(t){Is=t,fr=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function vi(t){return g0(Is,t)}function Zc(t,n){return Is===null&&Fs(t),g0(t,n)}function g0(t,n){var r=n._currentValue;if(n={context:n,memoizedValue:r,next:null},fr===null){if(t===null)throw Error(a(308));fr=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else fr=fr.next=n;return r}var vy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(r,l){t.push(l)}};this.abort=function(){n.aborted=!0,t.forEach(function(r){return r()})}},xy=s.unstable_scheduleCallback,yy=s.unstable_NormalPriority,Qn={$$typeof:A,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function md(){return{controller:new vy,data:new Map,refCount:0}}function Ol(t){t.refCount--,t.refCount===0&&xy(yy,function(){t.controller.abort()})}var Il=null,gd=0,So=0,Mo=null;function by(t,n){if(Il===null){var r=Il=[];gd=0,So=xh(),Mo={status:"pending",value:void 0,then:function(l){r.push(l)}}}return gd++,n.then(_0,_0),n}function _0(){if(--gd===0&&Il!==null){Mo!==null&&(Mo.status="fulfilled");var t=Il;Il=null,So=0,Mo=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Sy(t,n){var r=[],l={status:"pending",value:null,reason:null,then:function(f){r.push(f)}};return t.then(function(){l.status="fulfilled",l.value=n;for(var f=0;f<r.length;f++)(0,r[f])(n)},function(f){for(l.status="rejected",l.reason=f,f=0;f<r.length;f++)(0,r[f])(void 0)}),l}var v0=C.S;C.S=function(t,n){t1=at(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&by(t,n),v0!==null&&v0(t,n)};var zs=P(null);function _d(){var t=zs.current;return t!==null?t:Tn.pooledCache}function Kc(t,n){n===null?ie(zs,zs.current):ie(zs,n.pool)}function x0(){var t=_d();return t===null?null:{parent:Qn._currentValue,pool:t}}var Eo=Error(a(460)),vd=Error(a(474)),Qc=Error(a(542)),Jc={then:function(){}};function y0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function b0(t,n,r){switch(r=t[r],r===void 0?t.push(n):r!==n&&(n.then(Ra,Ra),n=r),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,M0(t),t;default:if(typeof n.status=="string")n.then(Ra,Ra);else{if(t=Tn,t!==null&&100<t.shellSuspendCounter)throw Error(a(482));t=n,t.status="pending",t.then(function(l){if(n.status==="pending"){var f=n;f.status="fulfilled",f.value=l}},function(l){if(n.status==="pending"){var f=n;f.status="rejected",f.reason=l}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,M0(t),t}throw Hs=n,Eo}}function Bs(t){try{var n=t._init;return n(t._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(Hs=r,Eo):r}}var Hs=null;function S0(){if(Hs===null)throw Error(a(459));var t=Hs;return Hs=null,t}function M0(t){if(t===Eo||t===Qc)throw Error(a(483))}var To=null,Fl=0;function $c(t){var n=Fl;return Fl+=1,To===null&&(To=[]),b0(To,t,n)}function zl(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function eu(t,n){throw n.$$typeof===_?Error(a(525)):(t=Object.prototype.toString.call(n),Error(a(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function E0(t){function n(oe,J){if(t){var pe=oe.deletions;pe===null?(oe.deletions=[J],oe.flags|=16):pe.push(J)}}function r(oe,J){if(!t)return null;for(;J!==null;)n(oe,J),J=J.sibling;return null}function l(oe){for(var J=new Map;oe!==null;)oe.key!==null?J.set(oe.key,oe):J.set(oe.index,oe),oe=oe.sibling;return J}function f(oe,J){return oe=cr(oe,J),oe.index=0,oe.sibling=null,oe}function h(oe,J,pe){return oe.index=pe,t?(pe=oe.alternate,pe!==null?(pe=pe.index,pe<J?(oe.flags|=67108866,J):pe):(oe.flags|=67108866,J)):(oe.flags|=1048576,J)}function b(oe){return t&&oe.alternate===null&&(oe.flags|=67108866),oe}function U(oe,J,pe,we){return J===null||J.tag!==6?(J=sd(pe,oe.mode,we),J.return=oe,J):(J=f(J,pe),J.return=oe,J)}function q(oe,J,pe,we){var _t=pe.type;return _t===R?Te(oe,J,pe.props.children,we,pe.key):J!==null&&(J.elementType===_t||typeof _t=="object"&&_t!==null&&_t.$$typeof===E&&Bs(_t)===J.type)?(J=f(J,pe.props),zl(J,pe),J.return=oe,J):(J=Yc(pe.type,pe.key,pe.props,null,oe.mode,we),zl(J,pe),J.return=oe,J)}function ge(oe,J,pe,we){return J===null||J.tag!==4||J.stateNode.containerInfo!==pe.containerInfo||J.stateNode.implementation!==pe.implementation?(J=od(pe,oe.mode,we),J.return=oe,J):(J=f(J,pe.children||[]),J.return=oe,J)}function Te(oe,J,pe,we,_t){return J===null||J.tag!==7?(J=Ps(pe,oe.mode,we,_t),J.return=oe,J):(J=f(J,pe),J.return=oe,J)}function Re(oe,J,pe){if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return J=sd(""+J,oe.mode,pe),J.return=oe,J;if(typeof J=="object"&&J!==null){switch(J.$$typeof){case y:return pe=Yc(J.type,J.key,J.props,null,oe.mode,pe),zl(pe,J),pe.return=oe,pe;case M:return J=od(J,oe.mode,pe),J.return=oe,J;case E:return J=Bs(J),Re(oe,J,pe)}if(Q(J)||X(J))return J=Ps(J,oe.mode,pe,null),J.return=oe,J;if(typeof J.then=="function")return Re(oe,$c(J),pe);if(J.$$typeof===A)return Re(oe,Zc(oe,J),pe);eu(oe,J)}return null}function _e(oe,J,pe,we){var _t=J!==null?J.key:null;if(typeof pe=="string"&&pe!==""||typeof pe=="number"||typeof pe=="bigint")return _t!==null?null:U(oe,J,""+pe,we);if(typeof pe=="object"&&pe!==null){switch(pe.$$typeof){case y:return pe.key===_t?q(oe,J,pe,we):null;case M:return pe.key===_t?ge(oe,J,pe,we):null;case E:return pe=Bs(pe),_e(oe,J,pe,we)}if(Q(pe)||X(pe))return _t!==null?null:Te(oe,J,pe,we,null);if(typeof pe.then=="function")return _e(oe,J,$c(pe),we);if(pe.$$typeof===A)return _e(oe,J,Zc(oe,pe),we);eu(oe,pe)}return null}function be(oe,J,pe,we,_t){if(typeof we=="string"&&we!==""||typeof we=="number"||typeof we=="bigint")return oe=oe.get(pe)||null,U(J,oe,""+we,_t);if(typeof we=="object"&&we!==null){switch(we.$$typeof){case y:return oe=oe.get(we.key===null?pe:we.key)||null,q(J,oe,we,_t);case M:return oe=oe.get(we.key===null?pe:we.key)||null,ge(J,oe,we,_t);case E:return we=Bs(we),be(oe,J,pe,we,_t)}if(Q(we)||X(we))return oe=oe.get(pe)||null,Te(J,oe,we,_t,null);if(typeof we.then=="function")return be(oe,J,pe,$c(we),_t);if(we.$$typeof===A)return be(oe,J,pe,Zc(J,we),_t);eu(J,we)}return null}function st(oe,J,pe,we){for(var _t=null,en=null,ut=J,Nt=J=0,Zt=null;ut!==null&&Nt<pe.length;Nt++){ut.index>Nt?(Zt=ut,ut=null):Zt=ut.sibling;var tn=_e(oe,ut,pe[Nt],we);if(tn===null){ut===null&&(ut=Zt);break}t&&ut&&tn.alternate===null&&n(oe,ut),J=h(tn,J,Nt),en===null?_t=tn:en.sibling=tn,en=tn,ut=Zt}if(Nt===pe.length)return r(oe,ut),Qt&&ur(oe,Nt),_t;if(ut===null){for(;Nt<pe.length;Nt++)ut=Re(oe,pe[Nt],we),ut!==null&&(J=h(ut,J,Nt),en===null?_t=ut:en.sibling=ut,en=ut);return Qt&&ur(oe,Nt),_t}for(ut=l(ut);Nt<pe.length;Nt++)Zt=be(ut,oe,Nt,pe[Nt],we),Zt!==null&&(t&&Zt.alternate!==null&&ut.delete(Zt.key===null?Nt:Zt.key),J=h(Zt,J,Nt),en===null?_t=Zt:en.sibling=Zt,en=Zt);return t&&ut.forEach(function(rs){return n(oe,rs)}),Qt&&ur(oe,Nt),_t}function bt(oe,J,pe,we){if(pe==null)throw Error(a(151));for(var _t=null,en=null,ut=J,Nt=J=0,Zt=null,tn=pe.next();ut!==null&&!tn.done;Nt++,tn=pe.next()){ut.index>Nt?(Zt=ut,ut=null):Zt=ut.sibling;var rs=_e(oe,ut,tn.value,we);if(rs===null){ut===null&&(ut=Zt);break}t&&ut&&rs.alternate===null&&n(oe,ut),J=h(rs,J,Nt),en===null?_t=rs:en.sibling=rs,en=rs,ut=Zt}if(tn.done)return r(oe,ut),Qt&&ur(oe,Nt),_t;if(ut===null){for(;!tn.done;Nt++,tn=pe.next())tn=Re(oe,tn.value,we),tn!==null&&(J=h(tn,J,Nt),en===null?_t=tn:en.sibling=tn,en=tn);return Qt&&ur(oe,Nt),_t}for(ut=l(ut);!tn.done;Nt++,tn=pe.next())tn=be(ut,oe,Nt,tn.value,we),tn!==null&&(t&&tn.alternate!==null&&ut.delete(tn.key===null?Nt:tn.key),J=h(tn,J,Nt),en===null?_t=tn:en.sibling=tn,en=tn);return t&&ut.forEach(function(Ub){return n(oe,Ub)}),Qt&&ur(oe,Nt),_t}function bn(oe,J,pe,we){if(typeof pe=="object"&&pe!==null&&pe.type===R&&pe.key===null&&(pe=pe.props.children),typeof pe=="object"&&pe!==null){switch(pe.$$typeof){case y:e:{for(var _t=pe.key;J!==null;){if(J.key===_t){if(_t=pe.type,_t===R){if(J.tag===7){r(oe,J.sibling),we=f(J,pe.props.children),we.return=oe,oe=we;break e}}else if(J.elementType===_t||typeof _t=="object"&&_t!==null&&_t.$$typeof===E&&Bs(_t)===J.type){r(oe,J.sibling),we=f(J,pe.props),zl(we,pe),we.return=oe,oe=we;break e}r(oe,J);break}else n(oe,J);J=J.sibling}pe.type===R?(we=Ps(pe.props.children,oe.mode,we,pe.key),we.return=oe,oe=we):(we=Yc(pe.type,pe.key,pe.props,null,oe.mode,we),zl(we,pe),we.return=oe,oe=we)}return b(oe);case M:e:{for(_t=pe.key;J!==null;){if(J.key===_t)if(J.tag===4&&J.stateNode.containerInfo===pe.containerInfo&&J.stateNode.implementation===pe.implementation){r(oe,J.sibling),we=f(J,pe.children||[]),we.return=oe,oe=we;break e}else{r(oe,J);break}else n(oe,J);J=J.sibling}we=od(pe,oe.mode,we),we.return=oe,oe=we}return b(oe);case E:return pe=Bs(pe),bn(oe,J,pe,we)}if(Q(pe))return st(oe,J,pe,we);if(X(pe)){if(_t=X(pe),typeof _t!="function")throw Error(a(150));return pe=_t.call(pe),bt(oe,J,pe,we)}if(typeof pe.then=="function")return bn(oe,J,$c(pe),we);if(pe.$$typeof===A)return bn(oe,J,Zc(oe,pe),we);eu(oe,pe)}return typeof pe=="string"&&pe!==""||typeof pe=="number"||typeof pe=="bigint"?(pe=""+pe,J!==null&&J.tag===6?(r(oe,J.sibling),we=f(J,pe),we.return=oe,oe=we):(r(oe,J),we=sd(pe,oe.mode,we),we.return=oe,oe=we),b(oe)):r(oe,J)}return function(oe,J,pe,we){try{Fl=0;var _t=bn(oe,J,pe,we);return To=null,_t}catch(ut){if(ut===Eo||ut===Qc)throw ut;var en=Ji(29,ut,null,oe.mode);return en.lanes=we,en.return=oe,en}finally{}}}var Gs=E0(!0),T0=E0(!1),Vr=!1;function xd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function yd(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function kr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Xr(t,n,r){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(on&2)!==0){var f=l.pending;return f===null?n.next=n:(n.next=f.next,f.next=n),l.pending=n,n=Wc(t),l0(t,null,r),n}return Xc(t,l,n,r),Wc(t)}function Bl(t,n,r){if(n=n.updateQueue,n!==null&&(n=n.shared,(r&4194048)!==0)){var l=n.lanes;l&=t.pendingLanes,r|=l,n.lanes=r,ii(t,r)}}function bd(t,n){var r=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,r===l)){var f=null,h=null;if(r=r.firstBaseUpdate,r!==null){do{var b={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};h===null?f=h=b:h=h.next=b,r=r.next}while(r!==null);h===null?f=h=n:h=h.next=n}else f=h=n;r={baseState:l.baseState,firstBaseUpdate:f,lastBaseUpdate:h,shared:l.shared,callbacks:l.callbacks},t.updateQueue=r;return}t=r.lastBaseUpdate,t===null?r.firstBaseUpdate=n:t.next=n,r.lastBaseUpdate=n}var Sd=!1;function Hl(){if(Sd){var t=Mo;if(t!==null)throw t}}function Gl(t,n,r,l){Sd=!1;var f=t.updateQueue;Vr=!1;var h=f.firstBaseUpdate,b=f.lastBaseUpdate,U=f.shared.pending;if(U!==null){f.shared.pending=null;var q=U,ge=q.next;q.next=null,b===null?h=ge:b.next=ge,b=q;var Te=t.alternate;Te!==null&&(Te=Te.updateQueue,U=Te.lastBaseUpdate,U!==b&&(U===null?Te.firstBaseUpdate=ge:U.next=ge,Te.lastBaseUpdate=q))}if(h!==null){var Re=f.baseState;b=0,Te=ge=q=null,U=h;do{var _e=U.lane&-536870913,be=_e!==U.lane;if(be?(jt&_e)===_e:(l&_e)===_e){_e!==0&&_e===So&&(Sd=!0),Te!==null&&(Te=Te.next={lane:0,tag:U.tag,payload:U.payload,callback:null,next:null});e:{var st=t,bt=U;_e=n;var bn=r;switch(bt.tag){case 1:if(st=bt.payload,typeof st=="function"){Re=st.call(bn,Re,_e);break e}Re=st;break e;case 3:st.flags=st.flags&-65537|128;case 0:if(st=bt.payload,_e=typeof st=="function"?st.call(bn,Re,_e):st,_e==null)break e;Re=v({},Re,_e);break e;case 2:Vr=!0}}_e=U.callback,_e!==null&&(t.flags|=64,be&&(t.flags|=8192),be=f.callbacks,be===null?f.callbacks=[_e]:be.push(_e))}else be={lane:_e,tag:U.tag,payload:U.payload,callback:U.callback,next:null},Te===null?(ge=Te=be,q=Re):Te=Te.next=be,b|=_e;if(U=U.next,U===null){if(U=f.shared.pending,U===null)break;be=U,U=be.next,be.next=null,f.lastBaseUpdate=be,f.shared.pending=null}}while(!0);Te===null&&(q=Re),f.baseState=q,f.firstBaseUpdate=ge,f.lastBaseUpdate=Te,h===null&&(f.shared.lanes=0),Zr|=b,t.lanes=b,t.memoizedState=Re}}function A0(t,n){if(typeof t!="function")throw Error(a(191,t));t.call(n)}function w0(t,n){var r=t.callbacks;if(r!==null)for(t.callbacks=null,t=0;t<r.length;t++)A0(r[t],n)}var Ao=P(null),tu=P(0);function R0(t,n){t=br,ie(tu,t),ie(Ao,n),br=t|n.baseLanes}function Md(){ie(tu,br),ie(Ao,Ao.current)}function Ed(){br=tu.current,O(Ao),O(tu)}var $i=P(null),ga=null;function Wr(t){var n=t.alternate;ie(Xn,Xn.current&1),ie($i,t),ga===null&&(n===null||Ao.current!==null||n.memoizedState!==null)&&(ga=t)}function Td(t){ie(Xn,Xn.current),ie($i,t),ga===null&&(ga=t)}function C0(t){t.tag===22?(ie(Xn,Xn.current),ie($i,t),ga===null&&(ga=t)):Yr()}function Yr(){ie(Xn,Xn.current),ie($i,$i.current)}function ea(t){O($i),ga===t&&(ga=null),O(Xn)}var Xn=P(0);function nu(t){for(var n=t;n!==null;){if(n.tag===13){var r=n.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||Lh(r)||Nh(r)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var hr=0,Lt=null,xn=null,Jn=null,iu=!1,wo=!1,Vs=!1,au=0,Vl=0,Ro=null,My=0;function Fn(){throw Error(a(321))}function Ad(t,n){if(n===null)return!1;for(var r=0;r<n.length&&r<t.length;r++)if(!Ui(t[r],n[r]))return!1;return!0}function wd(t,n,r,l,f,h){return hr=h,Lt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,C.H=t===null||t.memoizedState===null?dg:Vd,Vs=!1,h=r(l,f),Vs=!1,wo&&(h=L0(n,r,l,f)),D0(t),h}function D0(t){C.H=Wl;var n=xn!==null&&xn.next!==null;if(hr=0,Jn=xn=Lt=null,iu=!1,Vl=0,Ro=null,n)throw Error(a(300));t===null||$n||(t=t.dependencies,t!==null&&jc(t)&&($n=!0))}function L0(t,n,r,l){Lt=t;var f=0;do{if(wo&&(Ro=null),Vl=0,wo=!1,25<=f)throw Error(a(301));if(f+=1,Jn=xn=null,t.updateQueue!=null){var h=t.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}C.H=hg,h=n(r,l)}while(wo);return h}function Ey(){var t=C.H,n=t.useState()[0];return n=typeof n.then=="function"?kl(n):n,t=t.useState()[0],(xn!==null?xn.memoizedState:null)!==t&&(Lt.flags|=1024),n}function Rd(){var t=au!==0;return au=0,t}function Cd(t,n,r){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~r}function Dd(t){if(iu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}iu=!1}hr=0,Jn=xn=Lt=null,wo=!1,Vl=au=0,Ro=null}function Pi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Jn===null?Lt.memoizedState=Jn=t:Jn=Jn.next=t,Jn}function Wn(){if(xn===null){var t=Lt.alternate;t=t!==null?t.memoizedState:null}else t=xn.next;var n=Jn===null?Lt.memoizedState:Jn.next;if(n!==null)Jn=n,xn=t;else{if(t===null)throw Lt.alternate===null?Error(a(467)):Error(a(310));xn=t,t={memoizedState:xn.memoizedState,baseState:xn.baseState,baseQueue:xn.baseQueue,queue:xn.queue,next:null},Jn===null?Lt.memoizedState=Jn=t:Jn=Jn.next=t}return Jn}function ru(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function kl(t){var n=Vl;return Vl+=1,Ro===null&&(Ro=[]),t=b0(Ro,t,n),n=Lt,(Jn===null?n.memoizedState:Jn.next)===null&&(n=n.alternate,C.H=n===null||n.memoizedState===null?dg:Vd),t}function su(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return kl(t);if(t.$$typeof===A)return vi(t)}throw Error(a(438,String(t)))}function Ld(t){var n=null,r=Lt.updateQueue;if(r!==null&&(n=r.memoCache),n==null){var l=Lt.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(n={data:l.data.map(function(f){return f.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),r===null&&(r=ru(),Lt.updateQueue=r),r.memoCache=n,r=n.data[n.index],r===void 0)for(r=n.data[n.index]=Array(t),l=0;l<t;l++)r[l]=Y;return n.index++,r}function pr(t,n){return typeof n=="function"?n(t):n}function ou(t){var n=Wn();return Nd(n,xn,t)}function Nd(t,n,r){var l=t.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=r;var f=t.baseQueue,h=l.pending;if(h!==null){if(f!==null){var b=f.next;f.next=h.next,h.next=b}n.baseQueue=f=h,l.pending=null}if(h=t.baseState,f===null)t.memoizedState=h;else{n=f.next;var U=b=null,q=null,ge=n,Te=!1;do{var Re=ge.lane&-536870913;if(Re!==ge.lane?(jt&Re)===Re:(hr&Re)===Re){var _e=ge.revertLane;if(_e===0)q!==null&&(q=q.next={lane:0,revertLane:0,gesture:null,action:ge.action,hasEagerState:ge.hasEagerState,eagerState:ge.eagerState,next:null}),Re===So&&(Te=!0);else if((hr&_e)===_e){ge=ge.next,_e===So&&(Te=!0);continue}else Re={lane:0,revertLane:ge.revertLane,gesture:null,action:ge.action,hasEagerState:ge.hasEagerState,eagerState:ge.eagerState,next:null},q===null?(U=q=Re,b=h):q=q.next=Re,Lt.lanes|=_e,Zr|=_e;Re=ge.action,Vs&&r(h,Re),h=ge.hasEagerState?ge.eagerState:r(h,Re)}else _e={lane:Re,revertLane:ge.revertLane,gesture:ge.gesture,action:ge.action,hasEagerState:ge.hasEagerState,eagerState:ge.eagerState,next:null},q===null?(U=q=_e,b=h):q=q.next=_e,Lt.lanes|=Re,Zr|=Re;ge=ge.next}while(ge!==null&&ge!==n);if(q===null?b=h:q.next=U,!Ui(h,t.memoizedState)&&($n=!0,Te&&(r=Mo,r!==null)))throw r;t.memoizedState=h,t.baseState=b,t.baseQueue=q,l.lastRenderedState=h}return f===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function Ud(t){var n=Wn(),r=n.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=t;var l=r.dispatch,f=r.pending,h=n.memoizedState;if(f!==null){r.pending=null;var b=f=f.next;do h=t(h,b.action),b=b.next;while(b!==f);Ui(h,n.memoizedState)||($n=!0),n.memoizedState=h,n.baseQueue===null&&(n.baseState=h),r.lastRenderedState=h}return[h,l]}function N0(t,n,r){var l=Lt,f=Wn(),h=Qt;if(h){if(r===void 0)throw Error(a(407));r=r()}else r=n();var b=!Ui((xn||f).memoizedState,r);if(b&&(f.memoizedState=r,$n=!0),f=f.queue,Id(O0.bind(null,l,f,t),[t]),f.getSnapshot!==n||b||Jn!==null&&Jn.memoizedState.tag&1){if(l.flags|=2048,Co(9,{destroy:void 0},P0.bind(null,l,f,r,n),null),Tn===null)throw Error(a(349));h||(hr&127)!==0||U0(l,n,r)}return r}function U0(t,n,r){t.flags|=16384,t={getSnapshot:n,value:r},n=Lt.updateQueue,n===null?(n=ru(),Lt.updateQueue=n,n.stores=[t]):(r=n.stores,r===null?n.stores=[t]:r.push(t))}function P0(t,n,r,l){n.value=r,n.getSnapshot=l,I0(n)&&F0(t)}function O0(t,n,r){return r(function(){I0(n)&&F0(t)})}function I0(t){var n=t.getSnapshot;t=t.value;try{var r=n();return!Ui(t,r)}catch{return!0}}function F0(t){var n=Us(t,2);n!==null&&ki(n,t,2)}function Pd(t){var n=Pi();if(typeof t=="function"){var r=t;if(t=r(),Vs){Ie(!0);try{r()}finally{Ie(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pr,lastRenderedState:t},n}function z0(t,n,r,l){return t.baseState=r,Nd(t,xn,typeof l=="function"?l:pr)}function Ty(t,n,r,l,f){if(uu(t))throw Error(a(485));if(t=n.action,t!==null){var h={payload:f,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(b){h.listeners.push(b)}};C.T!==null?r(!0):h.isTransition=!1,l(h),r=n.pending,r===null?(h.next=n.pending=h,B0(n,h)):(h.next=r.next,n.pending=r.next=h)}}function B0(t,n){var r=n.action,l=n.payload,f=t.state;if(n.isTransition){var h=C.T,b={};C.T=b;try{var U=r(f,l),q=C.S;q!==null&&q(b,U),H0(t,n,U)}catch(ge){Od(t,n,ge)}finally{h!==null&&b.types!==null&&(h.types=b.types),C.T=h}}else try{h=r(f,l),H0(t,n,h)}catch(ge){Od(t,n,ge)}}function H0(t,n,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(l){G0(t,n,l)},function(l){return Od(t,n,l)}):G0(t,n,r)}function G0(t,n,r){n.status="fulfilled",n.value=r,V0(n),t.state=r,n=t.pending,n!==null&&(r=n.next,r===n?t.pending=null:(r=r.next,n.next=r,B0(t,r)))}function Od(t,n,r){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do n.status="rejected",n.reason=r,V0(n),n=n.next;while(n!==l)}t.action=null}function V0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function k0(t,n){return n}function X0(t,n){if(Qt){var r=Tn.formState;if(r!==null){e:{var l=Lt;if(Qt){if(Cn){t:{for(var f=Cn,h=ma;f.nodeType!==8;){if(!h){f=null;break t}if(f=_a(f.nextSibling),f===null){f=null;break t}}h=f.data,f=h==="F!"||h==="F"?f:null}if(f){Cn=_a(f.nextSibling),l=f.data==="F!";break e}}Hr(l)}l=!1}l&&(n=r[0])}}return r=Pi(),r.memoizedState=r.baseState=n,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:k0,lastRenderedState:n},r.queue=l,r=cg.bind(null,Lt,l),l.dispatch=r,l=Pd(!1),h=Gd.bind(null,Lt,!1,l.queue),l=Pi(),f={state:n,dispatch:null,action:t,pending:null},l.queue=f,r=Ty.bind(null,Lt,f,h,r),f.dispatch=r,l.memoizedState=t,[n,r,!1]}function W0(t){var n=Wn();return Y0(n,xn,t)}function Y0(t,n,r){if(n=Nd(t,n,k0)[0],t=ou(pr)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var l=kl(n)}catch(b){throw b===Eo?Qc:b}else l=n;n=Wn();var f=n.queue,h=f.dispatch;return r!==n.memoizedState&&(Lt.flags|=2048,Co(9,{destroy:void 0},Ay.bind(null,f,r),null)),[l,h,t]}function Ay(t,n){t.action=n}function q0(t){var n=Wn(),r=xn;if(r!==null)return Y0(n,r,t);Wn(),n=n.memoizedState,r=Wn();var l=r.queue.dispatch;return r.memoizedState=t,[n,l,!1]}function Co(t,n,r,l){return t={tag:t,create:r,deps:l,inst:n,next:null},n=Lt.updateQueue,n===null&&(n=ru(),Lt.updateQueue=n),r=n.lastEffect,r===null?n.lastEffect=t.next=t:(l=r.next,r.next=t,t.next=l,n.lastEffect=t),t}function j0(){return Wn().memoizedState}function lu(t,n,r,l){var f=Pi();Lt.flags|=t,f.memoizedState=Co(1|n,{destroy:void 0},r,l===void 0?null:l)}function cu(t,n,r,l){var f=Wn();l=l===void 0?null:l;var h=f.memoizedState.inst;xn!==null&&l!==null&&Ad(l,xn.memoizedState.deps)?f.memoizedState=Co(n,h,r,l):(Lt.flags|=t,f.memoizedState=Co(1|n,h,r,l))}function Z0(t,n){lu(8390656,8,t,n)}function Id(t,n){cu(2048,8,t,n)}function wy(t){Lt.flags|=4;var n=Lt.updateQueue;if(n===null)n=ru(),Lt.updateQueue=n,n.events=[t];else{var r=n.events;r===null?n.events=[t]:r.push(t)}}function K0(t){var n=Wn().memoizedState;return wy({ref:n,nextImpl:t}),function(){if((on&2)!==0)throw Error(a(440));return n.impl.apply(void 0,arguments)}}function Q0(t,n){return cu(4,2,t,n)}function J0(t,n){return cu(4,4,t,n)}function $0(t,n){if(typeof n=="function"){t=t();var r=n(t);return function(){typeof r=="function"?r():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function eg(t,n,r){r=r!=null?r.concat([t]):null,cu(4,4,$0.bind(null,n,t),r)}function Fd(){}function tg(t,n){var r=Wn();n=n===void 0?null:n;var l=r.memoizedState;return n!==null&&Ad(n,l[1])?l[0]:(r.memoizedState=[t,n],t)}function ng(t,n){var r=Wn();n=n===void 0?null:n;var l=r.memoizedState;if(n!==null&&Ad(n,l[1]))return l[0];if(l=t(),Vs){Ie(!0);try{t()}finally{Ie(!1)}}return r.memoizedState=[l,n],l}function zd(t,n,r){return r===void 0||(hr&1073741824)!==0&&(jt&261930)===0?t.memoizedState=n:(t.memoizedState=r,t=i1(),Lt.lanes|=t,Zr|=t,r)}function ig(t,n,r,l){return Ui(r,n)?r:Ao.current!==null?(t=zd(t,r,l),Ui(t,n)||($n=!0),t):(hr&42)===0||(hr&1073741824)!==0&&(jt&261930)===0?($n=!0,t.memoizedState=r):(t=i1(),Lt.lanes|=t,Zr|=t,n)}function ag(t,n,r,l,f){var h=z.p;z.p=h!==0&&8>h?h:8;var b=C.T,U={};C.T=U,Gd(t,!1,n,r);try{var q=f(),ge=C.S;if(ge!==null&&ge(U,q),q!==null&&typeof q=="object"&&typeof q.then=="function"){var Te=Sy(q,l);Xl(t,n,Te,ia(t))}else Xl(t,n,l,ia(t))}catch(Re){Xl(t,n,{then:function(){},status:"rejected",reason:Re},ia())}finally{z.p=h,b!==null&&U.types!==null&&(b.types=U.types),C.T=b}}function Ry(){}function Bd(t,n,r,l){if(t.tag!==5)throw Error(a(476));var f=rg(t).queue;ag(t,f,n,Z,r===null?Ry:function(){return sg(t),r(l)})}function rg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Z,baseState:Z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pr,lastRenderedState:Z},next:null};var r={};return n.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pr,lastRenderedState:r},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function sg(t){var n=rg(t);n.next===null&&(n=t.alternate.memoizedState),Xl(t,n.next.queue,{},ia())}function Hd(){return vi(oc)}function og(){return Wn().memoizedState}function lg(){return Wn().memoizedState}function Cy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var r=ia();t=kr(r);var l=Xr(n,t,r);l!==null&&(ki(l,n,r),Bl(l,n,r)),n={cache:md()},t.payload=n;return}n=n.return}}function Dy(t,n,r){var l=ia();r={lane:l,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},uu(t)?ug(n,r):(r=ad(t,n,r,l),r!==null&&(ki(r,t,l),fg(r,n,l)))}function cg(t,n,r){var l=ia();Xl(t,n,r,l)}function Xl(t,n,r,l){var f={lane:l,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(uu(t))ug(n,f);else{var h=t.alternate;if(t.lanes===0&&(h===null||h.lanes===0)&&(h=n.lastRenderedReducer,h!==null))try{var b=n.lastRenderedState,U=h(b,r);if(f.hasEagerState=!0,f.eagerState=U,Ui(U,b))return Xc(t,n,f,0),Tn===null&&kc(),!1}catch{}finally{}if(r=ad(t,n,f,l),r!==null)return ki(r,t,l),fg(r,n,l),!0}return!1}function Gd(t,n,r,l){if(l={lane:2,revertLane:xh(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},uu(t)){if(n)throw Error(a(479))}else n=ad(t,r,l,2),n!==null&&ki(n,t,2)}function uu(t){var n=t.alternate;return t===Lt||n!==null&&n===Lt}function ug(t,n){wo=iu=!0;var r=t.pending;r===null?n.next=n:(n.next=r.next,r.next=n),t.pending=n}function fg(t,n,r){if((r&4194048)!==0){var l=n.lanes;l&=t.pendingLanes,r|=l,n.lanes=r,ii(t,r)}}var Wl={readContext:vi,use:su,useCallback:Fn,useContext:Fn,useEffect:Fn,useImperativeHandle:Fn,useLayoutEffect:Fn,useInsertionEffect:Fn,useMemo:Fn,useReducer:Fn,useRef:Fn,useState:Fn,useDebugValue:Fn,useDeferredValue:Fn,useTransition:Fn,useSyncExternalStore:Fn,useId:Fn,useHostTransitionStatus:Fn,useFormState:Fn,useActionState:Fn,useOptimistic:Fn,useMemoCache:Fn,useCacheRefresh:Fn};Wl.useEffectEvent=Fn;var dg={readContext:vi,use:su,useCallback:function(t,n){return Pi().memoizedState=[t,n===void 0?null:n],t},useContext:vi,useEffect:Z0,useImperativeHandle:function(t,n,r){r=r!=null?r.concat([t]):null,lu(4194308,4,$0.bind(null,n,t),r)},useLayoutEffect:function(t,n){return lu(4194308,4,t,n)},useInsertionEffect:function(t,n){lu(4,2,t,n)},useMemo:function(t,n){var r=Pi();n=n===void 0?null:n;var l=t();if(Vs){Ie(!0);try{t()}finally{Ie(!1)}}return r.memoizedState=[l,n],l},useReducer:function(t,n,r){var l=Pi();if(r!==void 0){var f=r(n);if(Vs){Ie(!0);try{r(n)}finally{Ie(!1)}}}else f=n;return l.memoizedState=l.baseState=f,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:f},l.queue=t,t=t.dispatch=Dy.bind(null,Lt,t),[l.memoizedState,t]},useRef:function(t){var n=Pi();return t={current:t},n.memoizedState=t},useState:function(t){t=Pd(t);var n=t.queue,r=cg.bind(null,Lt,n);return n.dispatch=r,[t.memoizedState,r]},useDebugValue:Fd,useDeferredValue:function(t,n){var r=Pi();return zd(r,t,n)},useTransition:function(){var t=Pd(!1);return t=ag.bind(null,Lt,t.queue,!0,!1),Pi().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,r){var l=Lt,f=Pi();if(Qt){if(r===void 0)throw Error(a(407));r=r()}else{if(r=n(),Tn===null)throw Error(a(349));(jt&127)!==0||U0(l,n,r)}f.memoizedState=r;var h={value:r,getSnapshot:n};return f.queue=h,Z0(O0.bind(null,l,h,t),[t]),l.flags|=2048,Co(9,{destroy:void 0},P0.bind(null,l,h,r,n),null),r},useId:function(){var t=Pi(),n=Tn.identifierPrefix;if(Qt){var r=Wa,l=Xa;r=(l&~(1<<32-Ke(l)-1)).toString(32)+r,n="_"+n+"R_"+r,r=au++,0<r&&(n+="H"+r.toString(32)),n+="_"}else r=My++,n="_"+n+"r_"+r.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Hd,useFormState:X0,useActionState:X0,useOptimistic:function(t){var n=Pi();n.memoizedState=n.baseState=t;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=r,n=Gd.bind(null,Lt,!0,r),r.dispatch=n,[t,n]},useMemoCache:Ld,useCacheRefresh:function(){return Pi().memoizedState=Cy.bind(null,Lt)},useEffectEvent:function(t){var n=Pi(),r={impl:t};return n.memoizedState=r,function(){if((on&2)!==0)throw Error(a(440));return r.impl.apply(void 0,arguments)}}},Vd={readContext:vi,use:su,useCallback:tg,useContext:vi,useEffect:Id,useImperativeHandle:eg,useInsertionEffect:Q0,useLayoutEffect:J0,useMemo:ng,useReducer:ou,useRef:j0,useState:function(){return ou(pr)},useDebugValue:Fd,useDeferredValue:function(t,n){var r=Wn();return ig(r,xn.memoizedState,t,n)},useTransition:function(){var t=ou(pr)[0],n=Wn().memoizedState;return[typeof t=="boolean"?t:kl(t),n]},useSyncExternalStore:N0,useId:og,useHostTransitionStatus:Hd,useFormState:W0,useActionState:W0,useOptimistic:function(t,n){var r=Wn();return z0(r,xn,t,n)},useMemoCache:Ld,useCacheRefresh:lg};Vd.useEffectEvent=K0;var hg={readContext:vi,use:su,useCallback:tg,useContext:vi,useEffect:Id,useImperativeHandle:eg,useInsertionEffect:Q0,useLayoutEffect:J0,useMemo:ng,useReducer:Ud,useRef:j0,useState:function(){return Ud(pr)},useDebugValue:Fd,useDeferredValue:function(t,n){var r=Wn();return xn===null?zd(r,t,n):ig(r,xn.memoizedState,t,n)},useTransition:function(){var t=Ud(pr)[0],n=Wn().memoizedState;return[typeof t=="boolean"?t:kl(t),n]},useSyncExternalStore:N0,useId:og,useHostTransitionStatus:Hd,useFormState:q0,useActionState:q0,useOptimistic:function(t,n){var r=Wn();return xn!==null?z0(r,xn,t,n):(r.baseState=t,[t,r.queue.dispatch])},useMemoCache:Ld,useCacheRefresh:lg};hg.useEffectEvent=K0;function kd(t,n,r,l){n=t.memoizedState,r=r(l,n),r=r==null?n:v({},n,r),t.memoizedState=r,t.lanes===0&&(t.updateQueue.baseState=r)}var Xd={enqueueSetState:function(t,n,r){t=t._reactInternals;var l=ia(),f=kr(l);f.payload=n,r!=null&&(f.callback=r),n=Xr(t,f,l),n!==null&&(ki(n,t,l),Bl(n,t,l))},enqueueReplaceState:function(t,n,r){t=t._reactInternals;var l=ia(),f=kr(l);f.tag=1,f.payload=n,r!=null&&(f.callback=r),n=Xr(t,f,l),n!==null&&(ki(n,t,l),Bl(n,t,l))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var r=ia(),l=kr(r);l.tag=2,n!=null&&(l.callback=n),n=Xr(t,l,r),n!==null&&(ki(n,t,r),Bl(n,t,r))}};function pg(t,n,r,l,f,h,b){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,h,b):n.prototype&&n.prototype.isPureReactComponent?!ws(r,l)||!ws(f,h):!0}function mg(t,n,r,l){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(r,l),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(r,l),n.state!==t&&Xd.enqueueReplaceState(n,n.state,null)}function ks(t,n){var r=n;if("ref"in n){r={};for(var l in n)l!=="ref"&&(r[l]=n[l])}if(t=t.defaultProps){r===n&&(r=v({},r));for(var f in t)r[f]===void 0&&(r[f]=t[f])}return r}function gg(t){Vc(t)}function _g(t){console.error(t)}function vg(t){Vc(t)}function fu(t,n){try{var r=t.onUncaughtError;r(n.value,{componentStack:n.stack})}catch(l){setTimeout(function(){throw l})}}function xg(t,n,r){try{var l=t.onCaughtError;l(r.value,{componentStack:r.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(f){setTimeout(function(){throw f})}}function Wd(t,n,r){return r=kr(r),r.tag=3,r.payload={element:null},r.callback=function(){fu(t,n)},r}function yg(t){return t=kr(t),t.tag=3,t}function bg(t,n,r,l){var f=r.type.getDerivedStateFromError;if(typeof f=="function"){var h=l.value;t.payload=function(){return f(h)},t.callback=function(){xg(n,r,l)}}var b=r.stateNode;b!==null&&typeof b.componentDidCatch=="function"&&(t.callback=function(){xg(n,r,l),typeof f!="function"&&(Kr===null?Kr=new Set([this]):Kr.add(this));var U=l.stack;this.componentDidCatch(l.value,{componentStack:U!==null?U:""})})}function Ly(t,n,r,l,f){if(r.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(n=r.alternate,n!==null&&bo(n,r,f,!0),r=$i.current,r!==null){switch(r.tag){case 31:case 13:return ga===null?Mu():r.alternate===null&&zn===0&&(zn=3),r.flags&=-257,r.flags|=65536,r.lanes=f,l===Jc?r.flags|=16384:(n=r.updateQueue,n===null?r.updateQueue=new Set([l]):n.add(l),gh(t,l,f)),!1;case 22:return r.flags|=65536,l===Jc?r.flags|=16384:(n=r.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([l])},r.updateQueue=n):(r=n.retryQueue,r===null?n.retryQueue=new Set([l]):r.add(l)),gh(t,l,f)),!1}throw Error(a(435,r.tag))}return gh(t,l,f),Mu(),!1}if(Qt)return n=$i.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=f,l!==ud&&(t=Error(a(422),{cause:l}),Pl(da(t,r)))):(l!==ud&&(n=Error(a(423),{cause:l}),Pl(da(n,r))),t=t.current.alternate,t.flags|=65536,f&=-f,t.lanes|=f,l=da(l,r),f=Wd(t.stateNode,l,f),bd(t,f),zn!==4&&(zn=2)),!1;var h=Error(a(520),{cause:l});if(h=da(h,r),$l===null?$l=[h]:$l.push(h),zn!==4&&(zn=2),n===null)return!0;l=da(l,r),r=n;do{switch(r.tag){case 3:return r.flags|=65536,t=f&-f,r.lanes|=t,t=Wd(r.stateNode,l,t),bd(r,t),!1;case 1:if(n=r.type,h=r.stateNode,(r.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Kr===null||!Kr.has(h))))return r.flags|=65536,f&=-f,r.lanes|=f,f=yg(f),bg(f,t,r,l),bd(r,f),!1}r=r.return}while(r!==null);return!1}var Yd=Error(a(461)),$n=!1;function xi(t,n,r,l){n.child=t===null?T0(n,null,r,l):Gs(n,t.child,r,l)}function Sg(t,n,r,l,f){r=r.render;var h=n.ref;if("ref"in l){var b={};for(var U in l)U!=="ref"&&(b[U]=l[U])}else b=l;return Fs(n),l=wd(t,n,r,b,h,f),U=Rd(),t!==null&&!$n?(Cd(t,n,f),mr(t,n,f)):(Qt&&U&&ld(n),n.flags|=1,xi(t,n,l,f),n.child)}function Mg(t,n,r,l,f){if(t===null){var h=r.type;return typeof h=="function"&&!rd(h)&&h.defaultProps===void 0&&r.compare===null?(n.tag=15,n.type=h,Eg(t,n,h,l,f)):(t=Yc(r.type,null,l,n,n.mode,f),t.ref=n.ref,t.return=n,n.child=t)}if(h=t.child,!eh(t,f)){var b=h.memoizedProps;if(r=r.compare,r=r!==null?r:ws,r(b,l)&&t.ref===n.ref)return mr(t,n,f)}return n.flags|=1,t=cr(h,l),t.ref=n.ref,t.return=n,n.child=t}function Eg(t,n,r,l,f){if(t!==null){var h=t.memoizedProps;if(ws(h,l)&&t.ref===n.ref)if($n=!1,n.pendingProps=l=h,eh(t,f))(t.flags&131072)!==0&&($n=!0);else return n.lanes=t.lanes,mr(t,n,f)}return qd(t,n,r,l,f)}function Tg(t,n,r,l){var f=l.children,h=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((n.flags&128)!==0){if(h=h!==null?h.baseLanes|r:r,t!==null){for(l=n.child=t.child,f=0;l!==null;)f=f|l.lanes|l.childLanes,l=l.sibling;l=f&~h}else l=0,n.child=null;return Ag(t,n,h,r,l)}if((r&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Kc(n,h!==null?h.cachePool:null),h!==null?R0(n,h):Md(),C0(n);else return l=n.lanes=536870912,Ag(t,n,h!==null?h.baseLanes|r:r,r,l)}else h!==null?(Kc(n,h.cachePool),R0(n,h),Yr(),n.memoizedState=null):(t!==null&&Kc(n,null),Md(),Yr());return xi(t,n,f,r),n.child}function Yl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Ag(t,n,r,l,f){var h=_d();return h=h===null?null:{parent:Qn._currentValue,pool:h},n.memoizedState={baseLanes:r,cachePool:h},t!==null&&Kc(n,null),Md(),C0(n),t!==null&&bo(t,n,l,!0),n.childLanes=f,null}function du(t,n){return n=pu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function wg(t,n,r){return Gs(n,t.child,null,r),t=du(n,n.pendingProps),t.flags|=2,ea(n),n.memoizedState=null,t}function Ny(t,n,r){var l=n.pendingProps,f=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Qt){if(l.mode==="hidden")return t=du(n,l),n.lanes=536870912,Yl(null,t);if(Td(n),(t=Cn)?(t=B1(t,ma),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:zr!==null?{id:Xa,overflow:Wa}:null,retryLane:536870912,hydrationErrors:null},r=u0(t),r.return=n,n.child=r,_i=n,Cn=null)):t=null,t===null)throw Hr(n);return n.lanes=536870912,null}return du(n,l)}var h=t.memoizedState;if(h!==null){var b=h.dehydrated;if(Td(n),f)if(n.flags&256)n.flags&=-257,n=wg(t,n,r);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(a(558));else if($n||bo(t,n,r,!1),f=(r&t.childLanes)!==0,$n||f){if(l=Tn,l!==null&&(b=An(l,r),b!==0&&b!==h.retryLane))throw h.retryLane=b,Us(t,b),ki(l,t,b),Yd;Mu(),n=wg(t,n,r)}else t=h.treeContext,Cn=_a(b.nextSibling),_i=n,Qt=!0,Br=null,ma=!1,t!==null&&h0(n,t),n=du(n,l),n.flags|=4096;return n}return t=cr(t.child,{mode:l.mode,children:l.children}),t.ref=n.ref,n.child=t,t.return=n,t}function hu(t,n){var r=n.ref;if(r===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(a(284));(t===null||t.ref!==r)&&(n.flags|=4194816)}}function qd(t,n,r,l,f){return Fs(n),r=wd(t,n,r,l,void 0,f),l=Rd(),t!==null&&!$n?(Cd(t,n,f),mr(t,n,f)):(Qt&&l&&ld(n),n.flags|=1,xi(t,n,r,f),n.child)}function Rg(t,n,r,l,f,h){return Fs(n),n.updateQueue=null,r=L0(n,l,r,f),D0(t),l=Rd(),t!==null&&!$n?(Cd(t,n,h),mr(t,n,h)):(Qt&&l&&ld(n),n.flags|=1,xi(t,n,r,h),n.child)}function Cg(t,n,r,l,f){if(Fs(n),n.stateNode===null){var h=_o,b=r.contextType;typeof b=="object"&&b!==null&&(h=vi(b)),h=new r(l,h),n.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=Xd,n.stateNode=h,h._reactInternals=n,h=n.stateNode,h.props=l,h.state=n.memoizedState,h.refs={},xd(n),b=r.contextType,h.context=typeof b=="object"&&b!==null?vi(b):_o,h.state=n.memoizedState,b=r.getDerivedStateFromProps,typeof b=="function"&&(kd(n,r,b,l),h.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(b=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),b!==h.state&&Xd.enqueueReplaceState(h,h.state,null),Gl(n,l,h,f),Hl(),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308),l=!0}else if(t===null){h=n.stateNode;var U=n.memoizedProps,q=ks(r,U);h.props=q;var ge=h.context,Te=r.contextType;b=_o,typeof Te=="object"&&Te!==null&&(b=vi(Te));var Re=r.getDerivedStateFromProps;Te=typeof Re=="function"||typeof h.getSnapshotBeforeUpdate=="function",U=n.pendingProps!==U,Te||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(U||ge!==b)&&mg(n,h,l,b),Vr=!1;var _e=n.memoizedState;h.state=_e,Gl(n,l,h,f),Hl(),ge=n.memoizedState,U||_e!==ge||Vr?(typeof Re=="function"&&(kd(n,r,Re,l),ge=n.memoizedState),(q=Vr||pg(n,r,q,l,_e,ge,b))?(Te||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(n.flags|=4194308)):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=l,n.memoizedState=ge),h.props=l,h.state=ge,h.context=b,l=q):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),l=!1)}else{h=n.stateNode,yd(t,n),b=n.memoizedProps,Te=ks(r,b),h.props=Te,Re=n.pendingProps,_e=h.context,ge=r.contextType,q=_o,typeof ge=="object"&&ge!==null&&(q=vi(ge)),U=r.getDerivedStateFromProps,(ge=typeof U=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(b!==Re||_e!==q)&&mg(n,h,l,q),Vr=!1,_e=n.memoizedState,h.state=_e,Gl(n,l,h,f),Hl();var be=n.memoizedState;b!==Re||_e!==be||Vr||t!==null&&t.dependencies!==null&&jc(t.dependencies)?(typeof U=="function"&&(kd(n,r,U,l),be=n.memoizedState),(Te=Vr||pg(n,r,Te,l,_e,be,q)||t!==null&&t.dependencies!==null&&jc(t.dependencies))?(ge||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(l,be,q),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(l,be,q)),typeof h.componentDidUpdate=="function"&&(n.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof h.componentDidUpdate!="function"||b===t.memoizedProps&&_e===t.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&_e===t.memoizedState||(n.flags|=1024),n.memoizedProps=l,n.memoizedState=be),h.props=l,h.state=be,h.context=q,l=Te):(typeof h.componentDidUpdate!="function"||b===t.memoizedProps&&_e===t.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&_e===t.memoizedState||(n.flags|=1024),l=!1)}return h=l,hu(t,n),l=(n.flags&128)!==0,h||l?(h=n.stateNode,r=l&&typeof r.getDerivedStateFromError!="function"?null:h.render(),n.flags|=1,t!==null&&l?(n.child=Gs(n,t.child,null,f),n.child=Gs(n,null,r,f)):xi(t,n,r,f),n.memoizedState=h.state,t=n.child):t=mr(t,n,f),t}function Dg(t,n,r,l){return Os(),n.flags|=256,xi(t,n,r,l),n.child}var jd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Zd(t){return{baseLanes:t,cachePool:x0()}}function Kd(t,n,r){return t=t!==null?t.childLanes&~r:0,n&&(t|=na),t}function Lg(t,n,r){var l=n.pendingProps,f=!1,h=(n.flags&128)!==0,b;if((b=h)||(b=t!==null&&t.memoizedState===null?!1:(Xn.current&2)!==0),b&&(f=!0,n.flags&=-129),b=(n.flags&32)!==0,n.flags&=-33,t===null){if(Qt){if(f?Wr(n):Yr(),(t=Cn)?(t=B1(t,ma),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:zr!==null?{id:Xa,overflow:Wa}:null,retryLane:536870912,hydrationErrors:null},r=u0(t),r.return=n,n.child=r,_i=n,Cn=null)):t=null,t===null)throw Hr(n);return Nh(t)?n.lanes=32:n.lanes=536870912,null}var U=l.children;return l=l.fallback,f?(Yr(),f=n.mode,U=pu({mode:"hidden",children:U},f),l=Ps(l,f,r,null),U.return=n,l.return=n,U.sibling=l,n.child=U,l=n.child,l.memoizedState=Zd(r),l.childLanes=Kd(t,b,r),n.memoizedState=jd,Yl(null,l)):(Wr(n),Qd(n,U))}var q=t.memoizedState;if(q!==null&&(U=q.dehydrated,U!==null)){if(h)n.flags&256?(Wr(n),n.flags&=-257,n=Jd(t,n,r)):n.memoizedState!==null?(Yr(),n.child=t.child,n.flags|=128,n=null):(Yr(),U=l.fallback,f=n.mode,l=pu({mode:"visible",children:l.children},f),U=Ps(U,f,r,null),U.flags|=2,l.return=n,U.return=n,l.sibling=U,n.child=l,Gs(n,t.child,null,r),l=n.child,l.memoizedState=Zd(r),l.childLanes=Kd(t,b,r),n.memoizedState=jd,n=Yl(null,l));else if(Wr(n),Nh(U)){if(b=U.nextSibling&&U.nextSibling.dataset,b)var ge=b.dgst;b=ge,l=Error(a(419)),l.stack="",l.digest=b,Pl({value:l,source:null,stack:null}),n=Jd(t,n,r)}else if($n||bo(t,n,r,!1),b=(r&t.childLanes)!==0,$n||b){if(b=Tn,b!==null&&(l=An(b,r),l!==0&&l!==q.retryLane))throw q.retryLane=l,Us(t,l),ki(b,t,l),Yd;Lh(U)||Mu(),n=Jd(t,n,r)}else Lh(U)?(n.flags|=192,n.child=t.child,n=null):(t=q.treeContext,Cn=_a(U.nextSibling),_i=n,Qt=!0,Br=null,ma=!1,t!==null&&h0(n,t),n=Qd(n,l.children),n.flags|=4096);return n}return f?(Yr(),U=l.fallback,f=n.mode,q=t.child,ge=q.sibling,l=cr(q,{mode:"hidden",children:l.children}),l.subtreeFlags=q.subtreeFlags&65011712,ge!==null?U=cr(ge,U):(U=Ps(U,f,r,null),U.flags|=2),U.return=n,l.return=n,l.sibling=U,n.child=l,Yl(null,l),l=n.child,U=t.child.memoizedState,U===null?U=Zd(r):(f=U.cachePool,f!==null?(q=Qn._currentValue,f=f.parent!==q?{parent:q,pool:q}:f):f=x0(),U={baseLanes:U.baseLanes|r,cachePool:f}),l.memoizedState=U,l.childLanes=Kd(t,b,r),n.memoizedState=jd,Yl(t.child,l)):(Wr(n),r=t.child,t=r.sibling,r=cr(r,{mode:"visible",children:l.children}),r.return=n,r.sibling=null,t!==null&&(b=n.deletions,b===null?(n.deletions=[t],n.flags|=16):b.push(t)),n.child=r,n.memoizedState=null,r)}function Qd(t,n){return n=pu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function pu(t,n){return t=Ji(22,t,null,n),t.lanes=0,t}function Jd(t,n,r){return Gs(n,t.child,null,r),t=Qd(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Ng(t,n,r){t.lanes|=n;var l=t.alternate;l!==null&&(l.lanes|=n),hd(t.return,n,r)}function $d(t,n,r,l,f,h){var b=t.memoizedState;b===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:l,tail:r,tailMode:f,treeForkCount:h}:(b.isBackwards=n,b.rendering=null,b.renderingStartTime=0,b.last=l,b.tail=r,b.tailMode=f,b.treeForkCount=h)}function Ug(t,n,r){var l=n.pendingProps,f=l.revealOrder,h=l.tail;l=l.children;var b=Xn.current,U=(b&2)!==0;if(U?(b=b&1|2,n.flags|=128):b&=1,ie(Xn,b),xi(t,n,l,r),l=Qt?Ul:0,!U&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Ng(t,r,n);else if(t.tag===19)Ng(t,r,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(f){case"forwards":for(r=n.child,f=null;r!==null;)t=r.alternate,t!==null&&nu(t)===null&&(f=r),r=r.sibling;r=f,r===null?(f=n.child,n.child=null):(f=r.sibling,r.sibling=null),$d(n,!1,f,r,h,l);break;case"backwards":case"unstable_legacy-backwards":for(r=null,f=n.child,n.child=null;f!==null;){if(t=f.alternate,t!==null&&nu(t)===null){n.child=f;break}t=f.sibling,f.sibling=r,r=f,f=t}$d(n,!0,r,null,h,l);break;case"together":$d(n,!1,null,null,void 0,l);break;default:n.memoizedState=null}return n.child}function mr(t,n,r){if(t!==null&&(n.dependencies=t.dependencies),Zr|=n.lanes,(r&n.childLanes)===0)if(t!==null){if(bo(t,n,r,!1),(r&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(a(153));if(n.child!==null){for(t=n.child,r=cr(t,t.pendingProps),n.child=r,r.return=n;t.sibling!==null;)t=t.sibling,r=r.sibling=cr(t,t.pendingProps),r.return=n;r.sibling=null}return n.child}function eh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&jc(t)))}function Uy(t,n,r){switch(n.tag){case 3:he(n,n.stateNode.containerInfo),Gr(n,Qn,t.memoizedState.cache),Os();break;case 27:case 5:Ze(n);break;case 4:he(n,n.stateNode.containerInfo);break;case 10:Gr(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Td(n),null;break;case 13:var l=n.memoizedState;if(l!==null)return l.dehydrated!==null?(Wr(n),n.flags|=128,null):(r&n.child.childLanes)!==0?Lg(t,n,r):(Wr(n),t=mr(t,n,r),t!==null?t.sibling:null);Wr(n);break;case 19:var f=(t.flags&128)!==0;if(l=(r&n.childLanes)!==0,l||(bo(t,n,r,!1),l=(r&n.childLanes)!==0),f){if(l)return Ug(t,n,r);n.flags|=128}if(f=n.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),ie(Xn,Xn.current),l)break;return null;case 22:return n.lanes=0,Tg(t,n,r,n.pendingProps);case 24:Gr(n,Qn,t.memoizedState.cache)}return mr(t,n,r)}function Pg(t,n,r){if(t!==null)if(t.memoizedProps!==n.pendingProps)$n=!0;else{if(!eh(t,r)&&(n.flags&128)===0)return $n=!1,Uy(t,n,r);$n=(t.flags&131072)!==0}else $n=!1,Qt&&(n.flags&1048576)!==0&&d0(n,Ul,n.index);switch(n.lanes=0,n.tag){case 16:e:{var l=n.pendingProps;if(t=Bs(n.elementType),n.type=t,typeof t=="function")rd(t)?(l=ks(t,l),n.tag=1,n=Cg(null,n,t,l,r)):(n.tag=0,n=qd(null,n,t,l,r));else{if(t!=null){var f=t.$$typeof;if(f===w){n.tag=11,n=Sg(null,n,t,l,r);break e}else if(f===B){n.tag=14,n=Mg(null,n,t,l,r);break e}}throw n=le(t)||t,Error(a(306,n,""))}}return n;case 0:return qd(t,n,n.type,n.pendingProps,r);case 1:return l=n.type,f=ks(l,n.pendingProps),Cg(t,n,l,f,r);case 3:e:{if(he(n,n.stateNode.containerInfo),t===null)throw Error(a(387));l=n.pendingProps;var h=n.memoizedState;f=h.element,yd(t,n),Gl(n,l,null,r);var b=n.memoizedState;if(l=b.cache,Gr(n,Qn,l),l!==h.cache&&pd(n,[Qn],r,!0),Hl(),l=b.element,h.isDehydrated)if(h={element:l,isDehydrated:!1,cache:b.cache},n.updateQueue.baseState=h,n.memoizedState=h,n.flags&256){n=Dg(t,n,l,r);break e}else if(l!==f){f=da(Error(a(424)),n),Pl(f),n=Dg(t,n,l,r);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Cn=_a(t.firstChild),_i=n,Qt=!0,Br=null,ma=!0,r=T0(n,null,l,r),n.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling}else{if(Os(),l===f){n=mr(t,n,r);break e}xi(t,n,l,r)}n=n.child}return n;case 26:return hu(t,n),t===null?(r=W1(n.type,null,n.pendingProps,null))?n.memoizedState=r:Qt||(r=n.type,t=n.pendingProps,l=Du(G.current).createElement(r),l[Sn]=n,l[ai]=t,yi(l,r,t),Rn(l),n.stateNode=l):n.memoizedState=W1(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Ze(n),t===null&&Qt&&(l=n.stateNode=V1(n.type,n.pendingProps,G.current),_i=n,ma=!0,f=Cn,es(n.type)?(Uh=f,Cn=_a(l.firstChild)):Cn=f),xi(t,n,n.pendingProps.children,r),hu(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Qt&&((f=l=Cn)&&(l=cb(l,n.type,n.pendingProps,ma),l!==null?(n.stateNode=l,_i=n,Cn=_a(l.firstChild),ma=!1,f=!0):f=!1),f||Hr(n)),Ze(n),f=n.type,h=n.pendingProps,b=t!==null?t.memoizedProps:null,l=h.children,Rh(f,h)?l=null:b!==null&&Rh(f,b)&&(n.flags|=32),n.memoizedState!==null&&(f=wd(t,n,Ey,null,null,r),oc._currentValue=f),hu(t,n),xi(t,n,l,r),n.child;case 6:return t===null&&Qt&&((t=r=Cn)&&(r=ub(r,n.pendingProps,ma),r!==null?(n.stateNode=r,_i=n,Cn=null,t=!0):t=!1),t||Hr(n)),null;case 13:return Lg(t,n,r);case 4:return he(n,n.stateNode.containerInfo),l=n.pendingProps,t===null?n.child=Gs(n,null,l,r):xi(t,n,l,r),n.child;case 11:return Sg(t,n,n.type,n.pendingProps,r);case 7:return xi(t,n,n.pendingProps,r),n.child;case 8:return xi(t,n,n.pendingProps.children,r),n.child;case 12:return xi(t,n,n.pendingProps.children,r),n.child;case 10:return l=n.pendingProps,Gr(n,n.type,l.value),xi(t,n,l.children,r),n.child;case 9:return f=n.type._context,l=n.pendingProps.children,Fs(n),f=vi(f),l=l(f),n.flags|=1,xi(t,n,l,r),n.child;case 14:return Mg(t,n,n.type,n.pendingProps,r);case 15:return Eg(t,n,n.type,n.pendingProps,r);case 19:return Ug(t,n,r);case 31:return Ny(t,n,r);case 22:return Tg(t,n,r,n.pendingProps);case 24:return Fs(n),l=vi(Qn),t===null?(f=_d(),f===null&&(f=Tn,h=md(),f.pooledCache=h,h.refCount++,h!==null&&(f.pooledCacheLanes|=r),f=h),n.memoizedState={parent:l,cache:f},xd(n),Gr(n,Qn,f)):((t.lanes&r)!==0&&(yd(t,n),Gl(n,null,null,r),Hl()),f=t.memoizedState,h=n.memoizedState,f.parent!==l?(f={parent:l,cache:l},n.memoizedState=f,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=f),Gr(n,Qn,l)):(l=h.cache,Gr(n,Qn,l),l!==f.cache&&pd(n,[Qn],r,!0))),xi(t,n,n.pendingProps.children,r),n.child;case 29:throw n.pendingProps}throw Error(a(156,n.tag))}function gr(t){t.flags|=4}function th(t,n,r,l,f){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(f&335544128)===f)if(t.stateNode.complete)t.flags|=8192;else if(o1())t.flags|=8192;else throw Hs=Jc,vd}else t.flags&=-16777217}function Og(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!K1(n))if(o1())t.flags|=8192;else throw Hs=Jc,vd}function mu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?De():536870912,t.lanes|=n,Uo|=n)}function ql(t,n){if(!Qt)switch(t.tailMode){case"hidden":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t.tail=null:r.sibling=null;break;case"collapsed":r=t.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function Dn(t){var n=t.alternate!==null&&t.alternate.child===t.child,r=0,l=0;if(n)for(var f=t.child;f!==null;)r|=f.lanes|f.childLanes,l|=f.subtreeFlags&65011712,l|=f.flags&65011712,f.return=t,f=f.sibling;else for(f=t.child;f!==null;)r|=f.lanes|f.childLanes,l|=f.subtreeFlags,l|=f.flags,f.return=t,f=f.sibling;return t.subtreeFlags|=l,t.childLanes=r,n}function Py(t,n,r){var l=n.pendingProps;switch(cd(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Dn(n),null;case 1:return Dn(n),null;case 3:return r=n.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),n.memoizedState.cache!==l&&(n.flags|=2048),dr(Qn),Ue(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(yo(n)?gr(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,fd())),Dn(n),null;case 26:var f=n.type,h=n.memoizedState;return t===null?(gr(n),h!==null?(Dn(n),Og(n,h)):(Dn(n),th(n,f,null,l,r))):h?h!==t.memoizedState?(gr(n),Dn(n),Og(n,h)):(Dn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==l&&gr(n),Dn(n),th(n,f,t,l,r)),null;case 27:if(ke(n),r=G.current,f=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==l&&gr(n);else{if(!l){if(n.stateNode===null)throw Error(a(166));return Dn(n),null}t=ce.current,yo(n)?p0(n):(t=V1(f,l,r),n.stateNode=t,gr(n))}return Dn(n),null;case 5:if(ke(n),f=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==l&&gr(n);else{if(!l){if(n.stateNode===null)throw Error(a(166));return Dn(n),null}if(h=ce.current,yo(n))p0(n);else{var b=Du(G.current);switch(h){case 1:h=b.createElementNS("http://www.w3.org/2000/svg",f);break;case 2:h=b.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;default:switch(f){case"svg":h=b.createElementNS("http://www.w3.org/2000/svg",f);break;case"math":h=b.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;case"script":h=b.createElement("div"),h.innerHTML="<script><\/script>",h=h.removeChild(h.firstChild);break;case"select":h=typeof l.is=="string"?b.createElement("select",{is:l.is}):b.createElement("select"),l.multiple?h.multiple=!0:l.size&&(h.size=l.size);break;default:h=typeof l.is=="string"?b.createElement(f,{is:l.is}):b.createElement(f)}}h[Sn]=n,h[ai]=l;e:for(b=n.child;b!==null;){if(b.tag===5||b.tag===6)h.appendChild(b.stateNode);else if(b.tag!==4&&b.tag!==27&&b.child!==null){b.child.return=b,b=b.child;continue}if(b===n)break e;for(;b.sibling===null;){if(b.return===null||b.return===n)break e;b=b.return}b.sibling.return=b.return,b=b.sibling}n.stateNode=h;e:switch(yi(h,f,l),f){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&gr(n)}}return Dn(n),th(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,r),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==l&&gr(n);else{if(typeof l!="string"&&n.stateNode===null)throw Error(a(166));if(t=G.current,yo(n)){if(t=n.stateNode,r=n.memoizedProps,l=null,f=_i,f!==null)switch(f.tag){case 27:case 5:l=f.memoizedProps}t[Sn]=n,t=!!(t.nodeValue===r||l!==null&&l.suppressHydrationWarning===!0||L1(t.nodeValue,r)),t||Hr(n,!0)}else t=Du(t).createTextNode(l),t[Sn]=n,n.stateNode=t}return Dn(n),null;case 31:if(r=n.memoizedState,t===null||t.memoizedState!==null){if(l=yo(n),r!==null){if(t===null){if(!l)throw Error(a(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(557));t[Sn]=n}else Os(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Dn(n),t=!1}else r=fd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=r),t=!0;if(!t)return n.flags&256?(ea(n),n):(ea(n),null);if((n.flags&128)!==0)throw Error(a(558))}return Dn(n),null;case 13:if(l=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(f=yo(n),l!==null&&l.dehydrated!==null){if(t===null){if(!f)throw Error(a(318));if(f=n.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(a(317));f[Sn]=n}else Os(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Dn(n),f=!1}else f=fd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=f),f=!0;if(!f)return n.flags&256?(ea(n),n):(ea(n),null)}return ea(n),(n.flags&128)!==0?(n.lanes=r,n):(r=l!==null,t=t!==null&&t.memoizedState!==null,r&&(l=n.child,f=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(f=l.alternate.memoizedState.cachePool.pool),h=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(h=l.memoizedState.cachePool.pool),h!==f&&(l.flags|=2048)),r!==t&&r&&(n.child.flags|=8192),mu(n,n.updateQueue),Dn(n),null);case 4:return Ue(),t===null&&Mh(n.stateNode.containerInfo),Dn(n),null;case 10:return dr(n.type),Dn(n),null;case 19:if(O(Xn),l=n.memoizedState,l===null)return Dn(n),null;if(f=(n.flags&128)!==0,h=l.rendering,h===null)if(f)ql(l,!1);else{if(zn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(h=nu(t),h!==null){for(n.flags|=128,ql(l,!1),t=h.updateQueue,n.updateQueue=t,mu(n,t),n.subtreeFlags=0,t=r,r=n.child;r!==null;)c0(r,t),r=r.sibling;return ie(Xn,Xn.current&1|2),Qt&&ur(n,l.treeForkCount),n.child}t=t.sibling}l.tail!==null&&at()>yu&&(n.flags|=128,f=!0,ql(l,!1),n.lanes=4194304)}else{if(!f)if(t=nu(h),t!==null){if(n.flags|=128,f=!0,t=t.updateQueue,n.updateQueue=t,mu(n,t),ql(l,!0),l.tail===null&&l.tailMode==="hidden"&&!h.alternate&&!Qt)return Dn(n),null}else 2*at()-l.renderingStartTime>yu&&r!==536870912&&(n.flags|=128,f=!0,ql(l,!1),n.lanes=4194304);l.isBackwards?(h.sibling=n.child,n.child=h):(t=l.last,t!==null?t.sibling=h:n.child=h,l.last=h)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=at(),t.sibling=null,r=Xn.current,ie(Xn,f?r&1|2:r&1),Qt&&ur(n,l.treeForkCount),t):(Dn(n),null);case 22:case 23:return ea(n),Ed(),l=n.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(n.flags|=8192):l&&(n.flags|=8192),l?(r&536870912)!==0&&(n.flags&128)===0&&(Dn(n),n.subtreeFlags&6&&(n.flags|=8192)):Dn(n),r=n.updateQueue,r!==null&&mu(n,r.retryQueue),r=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),l=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),l!==r&&(n.flags|=2048),t!==null&&O(zs),null;case 24:return r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),dr(Qn),Dn(n),null;case 25:return null;case 30:return null}throw Error(a(156,n.tag))}function Oy(t,n){switch(cd(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return dr(Qn),Ue(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return ke(n),null;case 31:if(n.memoizedState!==null){if(ea(n),n.alternate===null)throw Error(a(340));Os()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ea(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(a(340));Os()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return O(Xn),null;case 4:return Ue(),null;case 10:return dr(n.type),null;case 22:case 23:return ea(n),Ed(),t!==null&&O(zs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return dr(Qn),null;case 25:return null;default:return null}}function Ig(t,n){switch(cd(n),n.tag){case 3:dr(Qn),Ue();break;case 26:case 27:case 5:ke(n);break;case 4:Ue();break;case 31:n.memoizedState!==null&&ea(n);break;case 13:ea(n);break;case 19:O(Xn);break;case 10:dr(n.type);break;case 22:case 23:ea(n),Ed(),t!==null&&O(zs);break;case 24:dr(Qn)}}function jl(t,n){try{var r=n.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var f=l.next;r=f;do{if((r.tag&t)===t){l=void 0;var h=r.create,b=r.inst;l=h(),b.destroy=l}r=r.next}while(r!==f)}}catch(U){hn(n,n.return,U)}}function qr(t,n,r){try{var l=n.updateQueue,f=l!==null?l.lastEffect:null;if(f!==null){var h=f.next;l=h;do{if((l.tag&t)===t){var b=l.inst,U=b.destroy;if(U!==void 0){b.destroy=void 0,f=n;var q=r,ge=U;try{ge()}catch(Te){hn(f,q,Te)}}}l=l.next}while(l!==h)}}catch(Te){hn(n,n.return,Te)}}function Fg(t){var n=t.updateQueue;if(n!==null){var r=t.stateNode;try{w0(n,r)}catch(l){hn(t,t.return,l)}}}function zg(t,n,r){r.props=ks(t.type,t.memoizedProps),r.state=t.memoizedState;try{r.componentWillUnmount()}catch(l){hn(t,n,l)}}function Zl(t,n){try{var r=t.ref;if(r!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:l=t.stateNode;break;default:l=t.stateNode}typeof r=="function"?t.refCleanup=r(l):r.current=l}}catch(f){hn(t,n,f)}}function Ya(t,n){var r=t.ref,l=t.refCleanup;if(r!==null)if(typeof l=="function")try{l()}catch(f){hn(t,n,f)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(f){hn(t,n,f)}else r.current=null}function Bg(t){var n=t.type,r=t.memoizedProps,l=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":r.autoFocus&&l.focus();break e;case"img":r.src?l.src=r.src:r.srcSet&&(l.srcset=r.srcSet)}}catch(f){hn(t,t.return,f)}}function nh(t,n,r){try{var l=t.stateNode;ib(l,t.type,r,n),l[ai]=n}catch(f){hn(t,t.return,f)}}function Hg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&es(t.type)||t.tag===4}function ih(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Hg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&es(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ah(t,n,r){var l=t.tag;if(l===5||l===6)t=t.stateNode,n?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(t,n):(n=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,n.appendChild(t),r=r._reactRootContainer,r!=null||n.onclick!==null||(n.onclick=Ra));else if(l!==4&&(l===27&&es(t.type)&&(r=t.stateNode,n=null),t=t.child,t!==null))for(ah(t,n,r),t=t.sibling;t!==null;)ah(t,n,r),t=t.sibling}function gu(t,n,r){var l=t.tag;if(l===5||l===6)t=t.stateNode,n?r.insertBefore(t,n):r.appendChild(t);else if(l!==4&&(l===27&&es(t.type)&&(r=t.stateNode),t=t.child,t!==null))for(gu(t,n,r),t=t.sibling;t!==null;)gu(t,n,r),t=t.sibling}function Gg(t){var n=t.stateNode,r=t.memoizedProps;try{for(var l=t.type,f=n.attributes;f.length;)n.removeAttributeNode(f[0]);yi(n,l,r),n[Sn]=t,n[ai]=r}catch(h){hn(t,t.return,h)}}var _r=!1,ei=!1,rh=!1,Vg=typeof WeakSet=="function"?WeakSet:Set,di=null;function Iy(t,n){if(t=t.containerInfo,Ah=Fu,t=Cs(t),Ds(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else e:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var f=l.anchorOffset,h=l.focusNode;l=l.focusOffset;try{r.nodeType,h.nodeType}catch{r=null;break e}var b=0,U=-1,q=-1,ge=0,Te=0,Re=t,_e=null;t:for(;;){for(var be;Re!==r||f!==0&&Re.nodeType!==3||(U=b+f),Re!==h||l!==0&&Re.nodeType!==3||(q=b+l),Re.nodeType===3&&(b+=Re.nodeValue.length),(be=Re.firstChild)!==null;)_e=Re,Re=be;for(;;){if(Re===t)break t;if(_e===r&&++ge===f&&(U=b),_e===h&&++Te===l&&(q=b),(be=Re.nextSibling)!==null)break;Re=_e,_e=Re.parentNode}Re=be}r=U===-1||q===-1?null:{start:U,end:q}}else r=null}r=r||{start:0,end:0}}else r=null;for(wh={focusedElem:t,selectionRange:r},Fu=!1,di=n;di!==null;)if(n=di,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,di=t;else for(;di!==null;){switch(n=di,h=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(r=0;r<t.length;r++)f=t[r],f.ref.impl=f.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&h!==null){t=void 0,r=n,f=h.memoizedProps,h=h.memoizedState,l=r.stateNode;try{var st=ks(r.type,f);t=l.getSnapshotBeforeUpdate(st,h),l.__reactInternalSnapshotBeforeUpdate=t}catch(bt){hn(r,r.return,bt)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,r=t.nodeType,r===9)Dh(t);else if(r===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Dh(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(a(163))}if(t=n.sibling,t!==null){t.return=n.return,di=t;break}di=n.return}}function kg(t,n,r){var l=r.flags;switch(r.tag){case 0:case 11:case 15:xr(t,r),l&4&&jl(5,r);break;case 1:if(xr(t,r),l&4)if(t=r.stateNode,n===null)try{t.componentDidMount()}catch(b){hn(r,r.return,b)}else{var f=ks(r.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(f,n,t.__reactInternalSnapshotBeforeUpdate)}catch(b){hn(r,r.return,b)}}l&64&&Fg(r),l&512&&Zl(r,r.return);break;case 3:if(xr(t,r),l&64&&(t=r.updateQueue,t!==null)){if(n=null,r.child!==null)switch(r.child.tag){case 27:case 5:n=r.child.stateNode;break;case 1:n=r.child.stateNode}try{w0(t,n)}catch(b){hn(r,r.return,b)}}break;case 27:n===null&&l&4&&Gg(r);case 26:case 5:xr(t,r),n===null&&l&4&&Bg(r),l&512&&Zl(r,r.return);break;case 12:xr(t,r);break;case 31:xr(t,r),l&4&&Yg(t,r);break;case 13:xr(t,r),l&4&&qg(t,r),l&64&&(t=r.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(r=Wy.bind(null,r),fb(t,r))));break;case 22:if(l=r.memoizedState!==null||_r,!l){n=n!==null&&n.memoizedState!==null||ei,f=_r;var h=ei;_r=l,(ei=n)&&!h?yr(t,r,(r.subtreeFlags&8772)!==0):xr(t,r),_r=f,ei=h}break;case 30:break;default:xr(t,r)}}function Xg(t){var n=t.alternate;n!==null&&(t.alternate=null,Xg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Li(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Nn=null,Bi=!1;function vr(t,n,r){for(r=r.child;r!==null;)Wg(t,n,r),r=r.sibling}function Wg(t,n,r){if(Se&&typeof Se.onCommitFiberUnmount=="function")try{Se.onCommitFiberUnmount(Me,r)}catch{}switch(r.tag){case 26:ei||Ya(r,n),vr(t,n,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:ei||Ya(r,n);var l=Nn,f=Bi;es(r.type)&&(Nn=r.stateNode,Bi=!1),vr(t,n,r),ac(r.stateNode),Nn=l,Bi=f;break;case 5:ei||Ya(r,n);case 6:if(l=Nn,f=Bi,Nn=null,vr(t,n,r),Nn=l,Bi=f,Nn!==null)if(Bi)try{(Nn.nodeType===9?Nn.body:Nn.nodeName==="HTML"?Nn.ownerDocument.body:Nn).removeChild(r.stateNode)}catch(h){hn(r,n,h)}else try{Nn.removeChild(r.stateNode)}catch(h){hn(r,n,h)}break;case 18:Nn!==null&&(Bi?(t=Nn,F1(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,r.stateNode),Go(t)):F1(Nn,r.stateNode));break;case 4:l=Nn,f=Bi,Nn=r.stateNode.containerInfo,Bi=!0,vr(t,n,r),Nn=l,Bi=f;break;case 0:case 11:case 14:case 15:qr(2,r,n),ei||qr(4,r,n),vr(t,n,r);break;case 1:ei||(Ya(r,n),l=r.stateNode,typeof l.componentWillUnmount=="function"&&zg(r,n,l)),vr(t,n,r);break;case 21:vr(t,n,r);break;case 22:ei=(l=ei)||r.memoizedState!==null,vr(t,n,r),ei=l;break;default:vr(t,n,r)}}function Yg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Go(t)}catch(r){hn(n,n.return,r)}}}function qg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Go(t)}catch(r){hn(n,n.return,r)}}function Fy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Vg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Vg),n;default:throw Error(a(435,t.tag))}}function _u(t,n){var r=Fy(t);n.forEach(function(l){if(!r.has(l)){r.add(l);var f=Yy.bind(null,t,l);l.then(f,f)}})}function Hi(t,n){var r=n.deletions;if(r!==null)for(var l=0;l<r.length;l++){var f=r[l],h=t,b=n,U=b;e:for(;U!==null;){switch(U.tag){case 27:if(es(U.type)){Nn=U.stateNode,Bi=!1;break e}break;case 5:Nn=U.stateNode,Bi=!1;break e;case 3:case 4:Nn=U.stateNode.containerInfo,Bi=!0;break e}U=U.return}if(Nn===null)throw Error(a(160));Wg(h,b,f),Nn=null,Bi=!1,h=f.alternate,h!==null&&(h.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)jg(n,t),n=n.sibling}var Da=null;function jg(t,n){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Hi(n,t),Gi(t),l&4&&(qr(3,t,t.return),jl(3,t),qr(5,t,t.return));break;case 1:Hi(n,t),Gi(t),l&512&&(ei||r===null||Ya(r,r.return)),l&64&&_r&&(t=t.updateQueue,t!==null&&(l=t.callbacks,l!==null&&(r=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=r===null?l:r.concat(l))));break;case 26:var f=Da;if(Hi(n,t),Gi(t),l&512&&(ei||r===null||Ya(r,r.return)),l&4){var h=r!==null?r.memoizedState:null;if(l=t.memoizedState,r===null)if(l===null)if(t.stateNode===null){e:{l=t.type,r=t.memoizedProps,f=f.ownerDocument||f;t:switch(l){case"title":h=f.getElementsByTagName("title")[0],(!h||h[zi]||h[Sn]||h.namespaceURI==="http://www.w3.org/2000/svg"||h.hasAttribute("itemprop"))&&(h=f.createElement(l),f.head.insertBefore(h,f.querySelector("head > title"))),yi(h,l,r),h[Sn]=t,Rn(h),l=h;break e;case"link":var b=j1("link","href",f).get(l+(r.href||""));if(b){for(var U=0;U<b.length;U++)if(h=b[U],h.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&h.getAttribute("rel")===(r.rel==null?null:r.rel)&&h.getAttribute("title")===(r.title==null?null:r.title)&&h.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){b.splice(U,1);break t}}h=f.createElement(l),yi(h,l,r),f.head.appendChild(h);break;case"meta":if(b=j1("meta","content",f).get(l+(r.content||""))){for(U=0;U<b.length;U++)if(h=b[U],h.getAttribute("content")===(r.content==null?null:""+r.content)&&h.getAttribute("name")===(r.name==null?null:r.name)&&h.getAttribute("property")===(r.property==null?null:r.property)&&h.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&h.getAttribute("charset")===(r.charSet==null?null:r.charSet)){b.splice(U,1);break t}}h=f.createElement(l),yi(h,l,r),f.head.appendChild(h);break;default:throw Error(a(468,l))}h[Sn]=t,Rn(h),l=h}t.stateNode=l}else Z1(f,t.type,t.stateNode);else t.stateNode=q1(f,l,t.memoizedProps);else h!==l?(h===null?r.stateNode!==null&&(r=r.stateNode,r.parentNode.removeChild(r)):h.count--,l===null?Z1(f,t.type,t.stateNode):q1(f,l,t.memoizedProps)):l===null&&t.stateNode!==null&&nh(t,t.memoizedProps,r.memoizedProps)}break;case 27:Hi(n,t),Gi(t),l&512&&(ei||r===null||Ya(r,r.return)),r!==null&&l&4&&nh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(Hi(n,t),Gi(t),l&512&&(ei||r===null||Ya(r,r.return)),t.flags&32){f=t.stateNode;try{Yn(f,"")}catch(st){hn(t,t.return,st)}}l&4&&t.stateNode!=null&&(f=t.memoizedProps,nh(t,f,r!==null?r.memoizedProps:f)),l&1024&&(rh=!0);break;case 6:if(Hi(n,t),Gi(t),l&4){if(t.stateNode===null)throw Error(a(162));l=t.memoizedProps,r=t.stateNode;try{r.nodeValue=l}catch(st){hn(t,t.return,st)}}break;case 3:if(Uu=null,f=Da,Da=Lu(n.containerInfo),Hi(n,t),Da=f,Gi(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Go(n.containerInfo)}catch(st){hn(t,t.return,st)}rh&&(rh=!1,Zg(t));break;case 4:l=Da,Da=Lu(t.stateNode.containerInfo),Hi(n,t),Gi(t),Da=l;break;case 12:Hi(n,t),Gi(t);break;case 31:Hi(n,t),Gi(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,_u(t,l)));break;case 13:Hi(n,t),Gi(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(xu=at()),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,_u(t,l)));break;case 22:f=t.memoizedState!==null;var q=r!==null&&r.memoizedState!==null,ge=_r,Te=ei;if(_r=ge||f,ei=Te||q,Hi(n,t),ei=Te,_r=ge,Gi(t),l&8192)e:for(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,f&&(r===null||q||_r||ei||Xs(t)),r=null,n=t;;){if(n.tag===5||n.tag===26){if(r===null){q=r=n;try{if(h=q.stateNode,f)b=h.style,typeof b.setProperty=="function"?b.setProperty("display","none","important"):b.display="none";else{U=q.stateNode;var Re=q.memoizedProps.style,_e=Re!=null&&Re.hasOwnProperty("display")?Re.display:null;U.style.display=_e==null||typeof _e=="boolean"?"":(""+_e).trim()}}catch(st){hn(q,q.return,st)}}}else if(n.tag===6){if(r===null){q=n;try{q.stateNode.nodeValue=f?"":q.memoizedProps}catch(st){hn(q,q.return,st)}}}else if(n.tag===18){if(r===null){q=n;try{var be=q.stateNode;f?z1(be,!0):z1(q.stateNode,!1)}catch(st){hn(q,q.return,st)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;r===n&&(r=null),n=n.return}r===n&&(r=null),n.sibling.return=n.return,n=n.sibling}l&4&&(l=t.updateQueue,l!==null&&(r=l.retryQueue,r!==null&&(l.retryQueue=null,_u(t,r))));break;case 19:Hi(n,t),Gi(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,_u(t,l)));break;case 30:break;case 21:break;default:Hi(n,t),Gi(t)}}function Gi(t){var n=t.flags;if(n&2){try{for(var r,l=t.return;l!==null;){if(Hg(l)){r=l;break}l=l.return}if(r==null)throw Error(a(160));switch(r.tag){case 27:var f=r.stateNode,h=ih(t);gu(t,h,f);break;case 5:var b=r.stateNode;r.flags&32&&(Yn(b,""),r.flags&=-33);var U=ih(t);gu(t,U,b);break;case 3:case 4:var q=r.stateNode.containerInfo,ge=ih(t);ah(t,ge,q);break;default:throw Error(a(161))}}catch(Te){hn(t,t.return,Te)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Zg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Zg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function xr(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)kg(t,n.alternate,n),n=n.sibling}function Xs(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:qr(4,n,n.return),Xs(n);break;case 1:Ya(n,n.return);var r=n.stateNode;typeof r.componentWillUnmount=="function"&&zg(n,n.return,r),Xs(n);break;case 27:ac(n.stateNode);case 26:case 5:Ya(n,n.return),Xs(n);break;case 22:n.memoizedState===null&&Xs(n);break;case 30:Xs(n);break;default:Xs(n)}t=t.sibling}}function yr(t,n,r){for(r=r&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var l=n.alternate,f=t,h=n,b=h.flags;switch(h.tag){case 0:case 11:case 15:yr(f,h,r),jl(4,h);break;case 1:if(yr(f,h,r),l=h,f=l.stateNode,typeof f.componentDidMount=="function")try{f.componentDidMount()}catch(ge){hn(l,l.return,ge)}if(l=h,f=l.updateQueue,f!==null){var U=l.stateNode;try{var q=f.shared.hiddenCallbacks;if(q!==null)for(f.shared.hiddenCallbacks=null,f=0;f<q.length;f++)A0(q[f],U)}catch(ge){hn(l,l.return,ge)}}r&&b&64&&Fg(h),Zl(h,h.return);break;case 27:Gg(h);case 26:case 5:yr(f,h,r),r&&l===null&&b&4&&Bg(h),Zl(h,h.return);break;case 12:yr(f,h,r);break;case 31:yr(f,h,r),r&&b&4&&Yg(f,h);break;case 13:yr(f,h,r),r&&b&4&&qg(f,h);break;case 22:h.memoizedState===null&&yr(f,h,r),Zl(h,h.return);break;case 30:break;default:yr(f,h,r)}n=n.sibling}}function sh(t,n){var r=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==r&&(t!=null&&t.refCount++,r!=null&&Ol(r))}function oh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Ol(t))}function La(t,n,r,l){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Kg(t,n,r,l),n=n.sibling}function Kg(t,n,r,l){var f=n.flags;switch(n.tag){case 0:case 11:case 15:La(t,n,r,l),f&2048&&jl(9,n);break;case 1:La(t,n,r,l);break;case 3:La(t,n,r,l),f&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Ol(t)));break;case 12:if(f&2048){La(t,n,r,l),t=n.stateNode;try{var h=n.memoizedProps,b=h.id,U=h.onPostCommit;typeof U=="function"&&U(b,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(q){hn(n,n.return,q)}}else La(t,n,r,l);break;case 31:La(t,n,r,l);break;case 13:La(t,n,r,l);break;case 23:break;case 22:h=n.stateNode,b=n.alternate,n.memoizedState!==null?h._visibility&2?La(t,n,r,l):Kl(t,n):h._visibility&2?La(t,n,r,l):(h._visibility|=2,Do(t,n,r,l,(n.subtreeFlags&10256)!==0||!1)),f&2048&&sh(b,n);break;case 24:La(t,n,r,l),f&2048&&oh(n.alternate,n);break;default:La(t,n,r,l)}}function Do(t,n,r,l,f){for(f=f&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var h=t,b=n,U=r,q=l,ge=b.flags;switch(b.tag){case 0:case 11:case 15:Do(h,b,U,q,f),jl(8,b);break;case 23:break;case 22:var Te=b.stateNode;b.memoizedState!==null?Te._visibility&2?Do(h,b,U,q,f):Kl(h,b):(Te._visibility|=2,Do(h,b,U,q,f)),f&&ge&2048&&sh(b.alternate,b);break;case 24:Do(h,b,U,q,f),f&&ge&2048&&oh(b.alternate,b);break;default:Do(h,b,U,q,f)}n=n.sibling}}function Kl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var r=t,l=n,f=l.flags;switch(l.tag){case 22:Kl(r,l),f&2048&&sh(l.alternate,l);break;case 24:Kl(r,l),f&2048&&oh(l.alternate,l);break;default:Kl(r,l)}n=n.sibling}}var Ql=8192;function Lo(t,n,r){if(t.subtreeFlags&Ql)for(t=t.child;t!==null;)Qg(t,n,r),t=t.sibling}function Qg(t,n,r){switch(t.tag){case 26:Lo(t,n,r),t.flags&Ql&&t.memoizedState!==null&&Mb(r,Da,t.memoizedState,t.memoizedProps);break;case 5:Lo(t,n,r);break;case 3:case 4:var l=Da;Da=Lu(t.stateNode.containerInfo),Lo(t,n,r),Da=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=Ql,Ql=16777216,Lo(t,n,r),Ql=l):Lo(t,n,r));break;default:Lo(t,n,r)}}function Jg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Jl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];di=l,e1(l,t)}Jg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)$g(t),t=t.sibling}function $g(t){switch(t.tag){case 0:case 11:case 15:Jl(t),t.flags&2048&&qr(9,t,t.return);break;case 3:Jl(t);break;case 12:Jl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,vu(t)):Jl(t);break;default:Jl(t)}}function vu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];di=l,e1(l,t)}Jg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:qr(8,n,n.return),vu(n);break;case 22:r=n.stateNode,r._visibility&2&&(r._visibility&=-3,vu(n));break;default:vu(n)}t=t.sibling}}function e1(t,n){for(;di!==null;){var r=di;switch(r.tag){case 0:case 11:case 15:qr(8,r,n);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var l=r.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Ol(r.memoizedState.cache)}if(l=r.child,l!==null)l.return=r,di=l;else e:for(r=t;di!==null;){l=di;var f=l.sibling,h=l.return;if(Xg(l),l===r){di=null;break e}if(f!==null){f.return=h,di=f;break e}di=h}}}var zy={getCacheForType:function(t){var n=vi(Qn),r=n.data.get(t);return r===void 0&&(r=t(),n.data.set(t,r)),r},cacheSignal:function(){return vi(Qn).controller.signal}},By=typeof WeakMap=="function"?WeakMap:Map,on=0,Tn=null,kt=null,jt=0,dn=0,ta=null,jr=!1,No=!1,lh=!1,br=0,zn=0,Zr=0,Ws=0,ch=0,na=0,Uo=0,$l=null,Vi=null,uh=!1,xu=0,t1=0,yu=1/0,bu=null,Kr=null,si=0,Qr=null,Po=null,Sr=0,fh=0,dh=null,n1=null,ec=0,hh=null;function ia(){return(on&2)!==0&&jt!==0?jt&-jt:C.T!==null?xh():Pr()}function i1(){if(na===0)if((jt&536870912)===0||Qt){var t=Mt;Mt<<=1,(Mt&3932160)===0&&(Mt=262144),na=t}else na=536870912;return t=$i.current,t!==null&&(t.flags|=32),na}function ki(t,n,r){(t===Tn&&(dn===2||dn===9)||t.cancelPendingCommit!==null)&&(Oo(t,0),Jr(t,jt,na,!1)),Ye(t,r),((on&2)===0||t!==Tn)&&(t===Tn&&((on&2)===0&&(Ws|=r),zn===4&&Jr(t,jt,na,!1)),qa(t))}function a1(t,n,r){if((on&6)!==0)throw Error(a(327));var l=!r&&(n&127)===0&&(n&t.expiredLanes)===0||Oe(t,n),f=l?Vy(t,n):mh(t,n,!0),h=l;do{if(f===0){No&&!l&&Jr(t,n,0,!1);break}else{if(r=t.current.alternate,h&&!Hy(r)){f=mh(t,n,!1),h=!1;continue}if(f===2){if(h=n,t.errorRecoveryDisabledLanes&h)var b=0;else b=t.pendingLanes&-536870913,b=b!==0?b:b&536870912?536870912:0;if(b!==0){n=b;e:{var U=t;f=$l;var q=U.current.memoizedState.isDehydrated;if(q&&(Oo(U,b).flags|=256),b=mh(U,b,!1),b!==2){if(lh&&!q){U.errorRecoveryDisabledLanes|=h,Ws|=h,f=4;break e}h=Vi,Vi=f,h!==null&&(Vi===null?Vi=h:Vi.push.apply(Vi,h))}f=b}if(h=!1,f!==2)continue}}if(f===1){Oo(t,0),Jr(t,n,0,!0);break}e:{switch(l=t,h=f,h){case 0:case 1:throw Error(a(345));case 4:if((n&4194048)!==n)break;case 6:Jr(l,n,na,!jr);break e;case 2:Vi=null;break;case 3:case 5:break;default:throw Error(a(329))}if((n&62914560)===n&&(f=xu+300-at(),10<f)){if(Jr(l,n,na,!jr),Ee(l,0,!0)!==0)break e;Sr=n,l.timeoutHandle=O1(r1.bind(null,l,r,Vi,bu,uh,n,na,Ws,Uo,jr,h,"Throttled",-0,0),f);break e}r1(l,r,Vi,bu,uh,n,na,Ws,Uo,jr,h,null,-0,0)}}break}while(!0);qa(t)}function r1(t,n,r,l,f,h,b,U,q,ge,Te,Re,_e,be){if(t.timeoutHandle=-1,Re=n.subtreeFlags,Re&8192||(Re&16785408)===16785408){Re={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ra},Qg(n,h,Re);var st=(h&62914560)===h?xu-at():(h&4194048)===h?t1-at():0;if(st=Eb(Re,st),st!==null){Sr=h,t.cancelPendingCommit=st(h1.bind(null,t,n,h,r,l,f,b,U,q,Te,Re,null,_e,be)),Jr(t,h,b,!ge);return}}h1(t,n,h,r,l,f,b,U,q)}function Hy(t){for(var n=t;;){var r=n.tag;if((r===0||r===11||r===15)&&n.flags&16384&&(r=n.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var l=0;l<r.length;l++){var f=r[l],h=f.getSnapshot;f=f.value;try{if(!Ui(h(),f))return!1}catch{return!1}}if(r=n.child,n.subtreeFlags&16384&&r!==null)r.return=n,n=r;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Jr(t,n,r,l){n&=~ch,n&=~Ws,t.suspendedLanes|=n,t.pingedLanes&=~n,l&&(t.warmLanes|=n),l=t.expirationTimes;for(var f=n;0<f;){var h=31-Ke(f),b=1<<h;l[h]=-1,f&=~b}r!==0&&Yt(t,r,n)}function Su(){return(on&6)===0?(tc(0),!1):!0}function ph(){if(kt!==null){if(dn===0)var t=kt.return;else t=kt,fr=Is=null,Dd(t),To=null,Fl=0,t=kt;for(;t!==null;)Ig(t.alternate,t),t=t.return;kt=null}}function Oo(t,n){var r=t.timeoutHandle;r!==-1&&(t.timeoutHandle=-1,sb(r)),r=t.cancelPendingCommit,r!==null&&(t.cancelPendingCommit=null,r()),Sr=0,ph(),Tn=t,kt=r=cr(t.current,null),jt=n,dn=0,ta=null,jr=!1,No=Oe(t,n),lh=!1,Uo=na=ch=Ws=Zr=zn=0,Vi=$l=null,uh=!1,(n&8)!==0&&(n|=n&32);var l=t.entangledLanes;if(l!==0)for(t=t.entanglements,l&=n;0<l;){var f=31-Ke(l),h=1<<f;n|=t[f],l&=~h}return br=n,kc(),r}function s1(t,n){Lt=null,C.H=Wl,n===Eo||n===Qc?(n=S0(),dn=3):n===vd?(n=S0(),dn=4):dn=n===Yd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ta=n,kt===null&&(zn=1,fu(t,da(n,t.current)))}function o1(){var t=$i.current;return t===null?!0:(jt&4194048)===jt?ga===null:(jt&62914560)===jt||(jt&536870912)!==0?t===ga:!1}function l1(){var t=C.H;return C.H=Wl,t===null?Wl:t}function c1(){var t=C.A;return C.A=zy,t}function Mu(){zn=4,jr||(jt&4194048)!==jt&&$i.current!==null||(No=!0),(Zr&134217727)===0&&(Ws&134217727)===0||Tn===null||Jr(Tn,jt,na,!1)}function mh(t,n,r){var l=on;on|=2;var f=l1(),h=c1();(Tn!==t||jt!==n)&&(bu=null,Oo(t,n)),n=!1;var b=zn;e:do try{if(dn!==0&&kt!==null){var U=kt,q=ta;switch(dn){case 8:ph(),b=6;break e;case 3:case 2:case 9:case 6:$i.current===null&&(n=!0);var ge=dn;if(dn=0,ta=null,Io(t,U,q,ge),r&&No){b=0;break e}break;default:ge=dn,dn=0,ta=null,Io(t,U,q,ge)}}Gy(),b=zn;break}catch(Te){s1(t,Te)}while(!0);return n&&t.shellSuspendCounter++,fr=Is=null,on=l,C.H=f,C.A=h,kt===null&&(Tn=null,jt=0,kc()),b}function Gy(){for(;kt!==null;)u1(kt)}function Vy(t,n){var r=on;on|=2;var l=l1(),f=c1();Tn!==t||jt!==n?(bu=null,yu=at()+500,Oo(t,n)):No=Oe(t,n);e:do try{if(dn!==0&&kt!==null){n=kt;var h=ta;t:switch(dn){case 1:dn=0,ta=null,Io(t,n,h,1);break;case 2:case 9:if(y0(h)){dn=0,ta=null,f1(n);break}n=function(){dn!==2&&dn!==9||Tn!==t||(dn=7),qa(t)},h.then(n,n);break e;case 3:dn=7;break e;case 4:dn=5;break e;case 7:y0(h)?(dn=0,ta=null,f1(n)):(dn=0,ta=null,Io(t,n,h,7));break;case 5:var b=null;switch(kt.tag){case 26:b=kt.memoizedState;case 5:case 27:var U=kt;if(b?K1(b):U.stateNode.complete){dn=0,ta=null;var q=U.sibling;if(q!==null)kt=q;else{var ge=U.return;ge!==null?(kt=ge,Eu(ge)):kt=null}break t}}dn=0,ta=null,Io(t,n,h,5);break;case 6:dn=0,ta=null,Io(t,n,h,6);break;case 8:ph(),zn=6;break e;default:throw Error(a(462))}}ky();break}catch(Te){s1(t,Te)}while(!0);return fr=Is=null,C.H=l,C.A=f,on=r,kt!==null?0:(Tn=null,jt=0,kc(),zn)}function ky(){for(;kt!==null&&!vt();)u1(kt)}function u1(t){var n=Pg(t.alternate,t,br);t.memoizedProps=t.pendingProps,n===null?Eu(t):kt=n}function f1(t){var n=t,r=n.alternate;switch(n.tag){case 15:case 0:n=Rg(r,n,n.pendingProps,n.type,void 0,jt);break;case 11:n=Rg(r,n,n.pendingProps,n.type.render,n.ref,jt);break;case 5:Dd(n);default:Ig(r,n),n=kt=c0(n,br),n=Pg(r,n,br)}t.memoizedProps=t.pendingProps,n===null?Eu(t):kt=n}function Io(t,n,r,l){fr=Is=null,Dd(n),To=null,Fl=0;var f=n.return;try{if(Ly(t,f,n,r,jt)){zn=1,fu(t,da(r,t.current)),kt=null;return}}catch(h){if(f!==null)throw kt=f,h;zn=1,fu(t,da(r,t.current)),kt=null;return}n.flags&32768?(Qt||l===1?t=!0:No||(jt&536870912)!==0?t=!1:(jr=t=!0,(l===2||l===9||l===3||l===6)&&(l=$i.current,l!==null&&l.tag===13&&(l.flags|=16384))),d1(n,t)):Eu(n)}function Eu(t){var n=t;do{if((n.flags&32768)!==0){d1(n,jr);return}t=n.return;var r=Py(n.alternate,n,br);if(r!==null){kt=r;return}if(n=n.sibling,n!==null){kt=n;return}kt=n=t}while(n!==null);zn===0&&(zn=5)}function d1(t,n){do{var r=Oy(t.alternate,t);if(r!==null){r.flags&=32767,kt=r;return}if(r=t.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!n&&(t=t.sibling,t!==null)){kt=t;return}kt=t=r}while(t!==null);zn=6,kt=null}function h1(t,n,r,l,f,h,b,U,q){t.cancelPendingCommit=null;do Tu();while(si!==0);if((on&6)!==0)throw Error(a(327));if(n!==null){if(n===t.current)throw Error(a(177));if(h=n.lanes|n.childLanes,h|=id,gn(t,r,h,b,U,q),t===Tn&&(kt=Tn=null,jt=0),Po=n,Qr=t,Sr=r,fh=h,dh=f,n1=l,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,qy(se,function(){return v1(),null})):(t.callbackNode=null,t.callbackPriority=0),l=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||l){l=C.T,C.T=null,f=z.p,z.p=2,b=on,on|=4;try{Iy(t,n,r)}finally{on=b,z.p=f,C.T=l}}si=1,p1(),m1(),g1()}}function p1(){if(si===1){si=0;var t=Qr,n=Po,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=C.T,C.T=null;var l=z.p;z.p=2;var f=on;on|=4;try{jg(n,t);var h=wh,b=Cs(t.containerInfo),U=h.focusedElem,q=h.selectionRange;if(b!==U&&U&&U.ownerDocument&&ua(U.ownerDocument.documentElement,U)){if(q!==null&&Ds(U)){var ge=q.start,Te=q.end;if(Te===void 0&&(Te=ge),"selectionStart"in U)U.selectionStart=ge,U.selectionEnd=Math.min(Te,U.value.length);else{var Re=U.ownerDocument||document,_e=Re&&Re.defaultView||window;if(_e.getSelection){var be=_e.getSelection(),st=U.textContent.length,bt=Math.min(q.start,st),bn=q.end===void 0?bt:Math.min(q.end,st);!be.extend&&bt>bn&&(b=bn,bn=bt,bt=b);var oe=Ll(U,bt),J=Ll(U,bn);if(oe&&J&&(be.rangeCount!==1||be.anchorNode!==oe.node||be.anchorOffset!==oe.offset||be.focusNode!==J.node||be.focusOffset!==J.offset)){var pe=Re.createRange();pe.setStart(oe.node,oe.offset),be.removeAllRanges(),bt>bn?(be.addRange(pe),be.extend(J.node,J.offset)):(pe.setEnd(J.node,J.offset),be.addRange(pe))}}}}for(Re=[],be=U;be=be.parentNode;)be.nodeType===1&&Re.push({element:be,left:be.scrollLeft,top:be.scrollTop});for(typeof U.focus=="function"&&U.focus(),U=0;U<Re.length;U++){var we=Re[U];we.element.scrollLeft=we.left,we.element.scrollTop=we.top}}Fu=!!Ah,wh=Ah=null}finally{on=f,z.p=l,C.T=r}}t.current=n,si=2}}function m1(){if(si===2){si=0;var t=Qr,n=Po,r=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||r){r=C.T,C.T=null;var l=z.p;z.p=2;var f=on;on|=4;try{kg(t,n.alternate,n)}finally{on=f,z.p=l,C.T=r}}si=3}}function g1(){if(si===4||si===3){si=0,j();var t=Qr,n=Po,r=Sr,l=n1;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?si=5:(si=0,Po=Qr=null,_1(t,t.pendingLanes));var f=t.pendingLanes;if(f===0&&(Kr=null),xs(r),n=n.stateNode,Se&&typeof Se.onCommitFiberRoot=="function")try{Se.onCommitFiberRoot(Me,n,void 0,(n.current.flags&128)===128)}catch{}if(l!==null){n=C.T,f=z.p,z.p=2,C.T=null;try{for(var h=t.onRecoverableError,b=0;b<l.length;b++){var U=l[b];h(U.value,{componentStack:U.stack})}}finally{C.T=n,z.p=f}}(Sr&3)!==0&&Tu(),qa(t),f=t.pendingLanes,(r&261930)!==0&&(f&42)!==0?t===hh?ec++:(ec=0,hh=t):ec=0,tc(0)}}function _1(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Ol(n)))}function Tu(){return p1(),m1(),g1(),v1()}function v1(){if(si!==5)return!1;var t=Qr,n=fh;fh=0;var r=xs(Sr),l=C.T,f=z.p;try{z.p=32>r?32:r,C.T=null,r=dh,dh=null;var h=Qr,b=Sr;if(si=0,Po=Qr=null,Sr=0,(on&6)!==0)throw Error(a(331));var U=on;if(on|=4,$g(h.current),Kg(h,h.current,b,r),on=U,tc(0,!1),Se&&typeof Se.onPostCommitFiberRoot=="function")try{Se.onPostCommitFiberRoot(Me,h)}catch{}return!0}finally{z.p=f,C.T=l,_1(t,n)}}function x1(t,n,r){n=da(r,n),n=Wd(t.stateNode,n,2),t=Xr(t,n,2),t!==null&&(Ye(t,2),qa(t))}function hn(t,n,r){if(t.tag===3)x1(t,t,r);else for(;n!==null;){if(n.tag===3){x1(n,t,r);break}else if(n.tag===1){var l=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Kr===null||!Kr.has(l))){t=da(r,t),r=yg(2),l=Xr(n,r,2),l!==null&&(bg(r,l,n,t),Ye(l,2),qa(l));break}}n=n.return}}function gh(t,n,r){var l=t.pingCache;if(l===null){l=t.pingCache=new By;var f=new Set;l.set(n,f)}else f=l.get(n),f===void 0&&(f=new Set,l.set(n,f));f.has(r)||(lh=!0,f.add(r),t=Xy.bind(null,t,n,r),n.then(t,t))}function Xy(t,n,r){var l=t.pingCache;l!==null&&l.delete(n),t.pingedLanes|=t.suspendedLanes&r,t.warmLanes&=~r,Tn===t&&(jt&r)===r&&(zn===4||zn===3&&(jt&62914560)===jt&&300>at()-xu?(on&2)===0&&Oo(t,0):ch|=r,Uo===jt&&(Uo=0)),qa(t)}function y1(t,n){n===0&&(n=De()),t=Us(t,n),t!==null&&(Ye(t,n),qa(t))}function Wy(t){var n=t.memoizedState,r=0;n!==null&&(r=n.retryLane),y1(t,r)}function Yy(t,n){var r=0;switch(t.tag){case 31:case 13:var l=t.stateNode,f=t.memoizedState;f!==null&&(r=f.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(a(314))}l!==null&&l.delete(n),y1(t,r)}function qy(t,n){return nt(t,n)}var Au=null,Fo=null,_h=!1,wu=!1,vh=!1,$r=0;function qa(t){t!==Fo&&t.next===null&&(Fo===null?Au=Fo=t:Fo=Fo.next=t),wu=!0,_h||(_h=!0,Zy())}function tc(t,n){if(!vh&&wu){vh=!0;do for(var r=!1,l=Au;l!==null;){if(t!==0){var f=l.pendingLanes;if(f===0)var h=0;else{var b=l.suspendedLanes,U=l.pingedLanes;h=(1<<31-Ke(42|t)+1)-1,h&=f&~(b&~U),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(r=!0,E1(l,h))}else h=jt,h=Ee(l,l===Tn?h:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(h&3)===0||Oe(l,h)||(r=!0,E1(l,h));l=l.next}while(r);vh=!1}}function jy(){b1()}function b1(){wu=_h=!1;var t=0;$r!==0&&rb()&&(t=$r);for(var n=at(),r=null,l=Au;l!==null;){var f=l.next,h=S1(l,n);h===0?(l.next=null,r===null?Au=f:r.next=f,f===null&&(Fo=r)):(r=l,(t!==0||(h&3)!==0)&&(wu=!0)),l=f}si!==0&&si!==5||tc(t),$r!==0&&($r=0)}function S1(t,n){for(var r=t.suspendedLanes,l=t.pingedLanes,f=t.expirationTimes,h=t.pendingLanes&-62914561;0<h;){var b=31-Ke(h),U=1<<b,q=f[b];q===-1?((U&r)===0||(U&l)!==0)&&(f[b]=We(U,n)):q<=n&&(t.expiredLanes|=U),h&=~U}if(n=Tn,r=jt,r=Ee(t,t===n?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,r===0||t===n&&(dn===2||dn===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&it(l),t.callbackNode=null,t.callbackPriority=0;if((r&3)===0||Oe(t,r)){if(n=r&-r,n===t.callbackPriority)return n;switch(l!==null&&it(l),xs(r)){case 2:case 8:r=T;break;case 32:r=se;break;case 268435456:r=xe;break;default:r=se}return l=M1.bind(null,t),r=nt(r,l),t.callbackPriority=n,t.callbackNode=r,n}return l!==null&&l!==null&&it(l),t.callbackPriority=2,t.callbackNode=null,2}function M1(t,n){if(si!==0&&si!==5)return t.callbackNode=null,t.callbackPriority=0,null;var r=t.callbackNode;if(Tu()&&t.callbackNode!==r)return null;var l=jt;return l=Ee(t,t===Tn?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(a1(t,l,n),S1(t,at()),t.callbackNode!=null&&t.callbackNode===r?M1.bind(null,t):null)}function E1(t,n){if(Tu())return null;a1(t,n,!0)}function Zy(){ob(function(){(on&6)!==0?nt(V,jy):b1()})}function xh(){if($r===0){var t=So;t===0&&(t=pt,pt<<=1,(pt&261888)===0&&(pt=256)),$r=t}return $r}function T1(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:wa(""+t)}function A1(t,n){var r=n.ownerDocument.createElement("input");return r.name=n.name,r.value=n.value,t.id&&r.setAttribute("form",t.id),n.parentNode.insertBefore(r,n),t=new FormData(t),r.parentNode.removeChild(r),t}function Ky(t,n,r,l,f){if(n==="submit"&&r&&r.stateNode===f){var h=T1((f[ai]||null).action),b=l.submitter;b&&(n=(n=b[ai]||null)?T1(n.formAction):b.getAttribute("formAction"),n!==null&&(h=n,b=null));var U=new co("action","action",null,l,f);t.push({event:U,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if($r!==0){var q=b?A1(f,b):new FormData(f);Bd(r,{pending:!0,data:q,method:f.method,action:h},null,q)}}else typeof h=="function"&&(U.preventDefault(),q=b?A1(f,b):new FormData(f),Bd(r,{pending:!0,data:q,method:f.method,action:h},h,q))},currentTarget:f}]})}}for(var yh=0;yh<nd.length;yh++){var bh=nd[yh],Qy=bh.toLowerCase(),Jy=bh[0].toUpperCase()+bh.slice(1);Ca(Qy,"on"+Jy)}Ca(i0,"onAnimationEnd"),Ca(a0,"onAnimationIteration"),Ca(r0,"onAnimationStart"),Ca("dblclick","onDoubleClick"),Ca("focusin","onFocus"),Ca("focusout","onBlur"),Ca(py,"onTransitionRun"),Ca(my,"onTransitionStart"),Ca(gy,"onTransitionCancel"),Ca(s0,"onTransitionEnd"),me("onMouseEnter",["mouseout","mouseover"]),me("onMouseLeave",["mouseout","mouseover"]),me("onPointerEnter",["pointerout","pointerover"]),me("onPointerLeave",["pointerout","pointerover"]),te("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),te("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),te("onBeforeInput",["compositionend","keypress","textInput","paste"]),te("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),te("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),te("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var nc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),$y=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(nc));function w1(t,n){n=(n&4)!==0;for(var r=0;r<t.length;r++){var l=t[r],f=l.event;l=l.listeners;e:{var h=void 0;if(n)for(var b=l.length-1;0<=b;b--){var U=l[b],q=U.instance,ge=U.currentTarget;if(U=U.listener,q!==h&&f.isPropagationStopped())break e;h=U,f.currentTarget=ge;try{h(f)}catch(Te){Vc(Te)}f.currentTarget=null,h=q}else for(b=0;b<l.length;b++){if(U=l[b],q=U.instance,ge=U.currentTarget,U=U.listener,q!==h&&f.isPropagationStopped())break e;h=U,f.currentTarget=ge;try{h(f)}catch(Te){Vc(Te)}f.currentTarget=null,h=q}}}}function Xt(t,n){var r=n[za];r===void 0&&(r=n[za]=new Set);var l=t+"__bubble";r.has(l)||(R1(n,t,2,!1),r.add(l))}function Sh(t,n,r){var l=0;n&&(l|=4),R1(r,t,l,n)}var Ru="_reactListening"+Math.random().toString(36).slice(2);function Mh(t){if(!t[Ru]){t[Ru]=!0,nr.forEach(function(r){r!=="selectionchange"&&($y.has(r)||Sh(r,!1,t),Sh(r,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Ru]||(n[Ru]=!0,Sh("selectionchange",!1,n))}}function R1(t,n,r,l){switch(i_(n)){case 2:var f=wb;break;case 8:f=Rb;break;default:f=zh}r=f.bind(null,n,r,t),f=void 0,!Ms||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(f=!0),l?f!==void 0?t.addEventListener(n,r,{capture:!0,passive:f}):t.addEventListener(n,r,!0):f!==void 0?t.addEventListener(n,r,{passive:f}):t.addEventListener(n,r,!1)}function Eh(t,n,r,l,f){var h=l;if((n&1)===0&&(n&2)===0&&l!==null)e:for(;;){if(l===null)return;var b=l.tag;if(b===3||b===4){var U=l.stateNode.containerInfo;if(U===f)break;if(b===4)for(b=l.return;b!==null;){var q=b.tag;if((q===3||q===4)&&b.stateNode.containerInfo===f)return;b=b.return}for(;U!==null;){if(b=Ei(U),b===null)return;if(q=b.tag,q===5||q===6||q===26||q===27){l=h=b;continue e}U=U.parentNode}}l=l.return}yl(function(){var ge=h,Te=oo(r),Re=[];e:{var _e=o0.get(t);if(_e!==void 0){var be=co,st=t;switch(t){case"keypress":if(As(r)===0)break e;case"keydown":case"keyup":be=e0;break;case"focusin":st="focus",be=Sl;break;case"focusout":st="blur",be=Sl;break;case"beforeblur":case"afterblur":be=Sl;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":be=qn;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":be=fi;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":be=re;break;case i0:case a0:case r0:be=Ml;break;case s0:be=Ve;break;case"scroll":case"scrollend":be=Oc;break;case"wheel":be=qe;break;case"copy":case"cut":case"paste":be=Fc;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":be=Rl;break;case"toggle":case"beforetoggle":be=lt}var bt=(n&4)!==0,bn=!bt&&(t==="scroll"||t==="scrollend"),oe=bt?_e!==null?_e+"Capture":null:_e;bt=[];for(var J=ge,pe;J!==null;){var we=J;if(pe=we.stateNode,we=we.tag,we!==5&&we!==26&&we!==27||pe===null||oe===null||(we=rr(J,oe),we!=null&&bt.push(ic(J,we,pe))),bn)break;J=J.return}0<bt.length&&(_e=new be(_e,st,null,r,Te),Re.push({event:_e,listeners:bt}))}}if((n&7)===0){e:{if(_e=t==="mouseover"||t==="pointerover",be=t==="mouseout"||t==="pointerout",_e&&r!==ir&&(st=r.relatedTarget||r.fromElement)&&(Ei(st)||st[Mi]))break e;if((be||_e)&&(_e=Te.window===Te?Te:(_e=Te.ownerDocument)?_e.defaultView||_e.parentWindow:window,be?(st=r.relatedTarget||r.toElement,be=ge,st=st?Ei(st):null,st!==null&&(bn=c(st),bt=st.tag,st!==bn||bt!==5&&bt!==27&&bt!==6)&&(st=null)):(be=null,st=ge),be!==st)){if(bt=qn,we="onMouseLeave",oe="onMouseEnter",J="mouse",(t==="pointerout"||t==="pointerover")&&(bt=Rl,we="onPointerLeave",oe="onPointerEnter",J="pointer"),bn=be==null?_e:Ba(be),pe=st==null?_e:Ba(st),_e=new bt(we,J+"leave",be,r,Te),_e.target=bn,_e.relatedTarget=pe,we=null,Ei(Te)===ge&&(bt=new bt(oe,J+"enter",st,r,Te),bt.target=pe,bt.relatedTarget=bn,we=bt),bn=we,be&&st)t:{for(bt=eb,oe=be,J=st,pe=0,we=oe;we;we=bt(we))pe++;we=0;for(var _t=J;_t;_t=bt(_t))we++;for(;0<pe-we;)oe=bt(oe),pe--;for(;0<we-pe;)J=bt(J),we--;for(;pe--;){if(oe===J||J!==null&&oe===J.alternate){bt=oe;break t}oe=bt(oe),J=bt(J)}bt=null}else bt=null;be!==null&&C1(Re,_e,be,bt,!1),st!==null&&bn!==null&&C1(Re,bn,st,bt,!0)}}e:{if(_e=ge?Ba(ge):window,be=_e.nodeName&&_e.nodeName.toLowerCase(),be==="select"||be==="input"&&_e.type==="file")var en=gi;else if(Dt(_e))if(Ln)en=Dl;else{en=lr;var ut=Fr}else be=_e.nodeName,!be||be.toLowerCase()!=="input"||_e.type!=="checkbox"&&_e.type!=="radio"?ge&&qt(ge.elementType)&&(en=gi):en=Cl;if(en&&(en=en(t,ge))){vn(Re,en,r,Te);break e}ut&&ut(t,_e,ge),t==="focusout"&&ge&&_e.type==="number"&&ge.memoizedProps.value!=null&&Et(_e,"number",_e.value)}switch(ut=ge?Ba(ge):window,t){case"focusin":(Dt(ut)||ut.contentEditable==="true")&&(po=ut,$f=ge,Nl=null);break;case"focusout":Nl=$f=po=null;break;case"mousedown":ed=!0;break;case"contextmenu":case"mouseup":case"dragend":ed=!1,t0(Re,r,Te);break;case"selectionchange":if(Jf)break;case"keydown":case"keyup":t0(Re,r,Te)}var Nt;if(sn)e:{switch(t){case"compositionstart":var Zt="onCompositionStart";break e;case"compositionend":Zt="onCompositionEnd";break e;case"compositionupdate":Zt="onCompositionUpdate";break e}Zt=void 0}else ln?En(t,r)&&(Zt="onCompositionEnd"):t==="keydown"&&r.keyCode===229&&(Zt="onCompositionStart");Zt&&(On&&r.locale!=="ko"&&(ln||Zt!=="onCompositionStart"?Zt==="onCompositionEnd"&&ln&&(Nt=sr()):(la=Te,Ts="value"in la?la.value:la.textContent,ln=!0)),ut=Cu(ge,Zt),0<ut.length&&(Zt=new El(Zt,t,null,r,Te),Re.push({event:Zt,listeners:ut}),Nt?Zt.data=Nt:(Nt=Bt(r),Nt!==null&&(Zt.data=Nt)))),(Nt=wt?wn(t,r):Vt(t,r))&&(Zt=Cu(ge,"onBeforeInput"),0<Zt.length&&(ut=new El("onBeforeInput","beforeinput",null,r,Te),Re.push({event:ut,listeners:Zt}),ut.data=Nt)),Ky(Re,t,ge,r,Te)}w1(Re,n)})}function ic(t,n,r){return{instance:t,listener:n,currentTarget:r}}function Cu(t,n){for(var r=n+"Capture",l=[];t!==null;){var f=t,h=f.stateNode;if(f=f.tag,f!==5&&f!==26&&f!==27||h===null||(f=rr(t,r),f!=null&&l.unshift(ic(t,f,h)),f=rr(t,n),f!=null&&l.push(ic(t,f,h))),t.tag===3)return l;t=t.return}return[]}function eb(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function C1(t,n,r,l,f){for(var h=n._reactName,b=[];r!==null&&r!==l;){var U=r,q=U.alternate,ge=U.stateNode;if(U=U.tag,q!==null&&q===l)break;U!==5&&U!==26&&U!==27||ge===null||(q=ge,f?(ge=rr(r,h),ge!=null&&b.unshift(ic(r,ge,q))):f||(ge=rr(r,h),ge!=null&&b.push(ic(r,ge,q)))),r=r.return}b.length!==0&&t.push({event:n,listeners:b})}var tb=/\r\n?/g,nb=/\u0000|\uFFFD/g;function D1(t){return(typeof t=="string"?t:""+t).replace(tb,`
`).replace(nb,"")}function L1(t,n){return n=D1(n),D1(t)===n}function yn(t,n,r,l,f,h){switch(r){case"children":typeof l=="string"?n==="body"||n==="textarea"&&l===""||Yn(t,l):(typeof l=="number"||typeof l=="bigint")&&n!=="body"&&Yn(t,""+l);break;case"className":et(t,"class",l);break;case"tabIndex":et(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":et(t,r,l);break;case"style":Gn(t,l,h);break;case"data":if(n!=="object"){et(t,"data",l);break}case"src":case"href":if(l===""&&(n!=="a"||r!=="href")){t.removeAttribute(r);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(r);break}l=wa(""+l),t.setAttribute(r,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(r==="formAction"?(n!=="input"&&yn(t,n,"name",f.name,f,null),yn(t,n,"formEncType",f.formEncType,f,null),yn(t,n,"formMethod",f.formMethod,f,null),yn(t,n,"formTarget",f.formTarget,f,null)):(yn(t,n,"encType",f.encType,f,null),yn(t,n,"method",f.method,f,null),yn(t,n,"target",f.target,f,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(r);break}l=wa(""+l),t.setAttribute(r,l);break;case"onClick":l!=null&&(t.onclick=Ra);break;case"onScroll":l!=null&&Xt("scroll",t);break;case"onScrollEnd":l!=null&&Xt("scrollend",t);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(r=l.__html,r!=null){if(f.children!=null)throw Error(a(60));t.innerHTML=r}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}r=wa(""+l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(r,""+l):t.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(r,""):t.removeAttribute(r);break;case"capture":case"download":l===!0?t.setAttribute(r,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(r,l):t.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(r,l):t.removeAttribute(r);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(r):t.setAttribute(r,l);break;case"popover":Xt("beforetoggle",t),Xt("toggle",t),Ge(t,"popover",l);break;case"xlinkActuate":Xe(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Xe(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Xe(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Xe(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Xe(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Xe(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Xe(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Xe(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Xe(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Ge(t,"is",l);break;case"innerText":case"textContent":break;default:(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(r=Ki.get(r)||r,Ge(t,r,l))}}function Th(t,n,r,l,f,h){switch(r){case"style":Gn(t,l,h);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(r=l.__html,r!=null){if(f.children!=null)throw Error(a(60));t.innerHTML=r}}break;case"children":typeof l=="string"?Yn(t,l):(typeof l=="number"||typeof l=="bigint")&&Yn(t,""+l);break;case"onScroll":l!=null&&Xt("scroll",t);break;case"onScrollEnd":l!=null&&Xt("scrollend",t);break;case"onClick":l!=null&&(t.onclick=Ra);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!D.hasOwnProperty(r))e:{if(r[0]==="o"&&r[1]==="n"&&(f=r.endsWith("Capture"),n=r.slice(2,f?r.length-7:void 0),h=t[ai]||null,h=h!=null?h[r]:null,typeof h=="function"&&t.removeEventListener(n,h,f),typeof l=="function")){typeof h!="function"&&h!==null&&(r in t?t[r]=null:t.hasAttribute(r)&&t.removeAttribute(r)),t.addEventListener(n,l,f);break e}r in t?t[r]=l:l===!0?t.setAttribute(r,""):Ge(t,r,l)}}}function yi(t,n,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Xt("error",t),Xt("load",t);var l=!1,f=!1,h;for(h in r)if(r.hasOwnProperty(h)){var b=r[h];if(b!=null)switch(h){case"src":l=!0;break;case"srcSet":f=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,n));default:yn(t,n,h,b,r,null)}}f&&yn(t,n,"srcSet",r.srcSet,r,null),l&&yn(t,n,"src",r.src,r,null);return;case"input":Xt("invalid",t);var U=h=b=f=null,q=null,ge=null;for(l in r)if(r.hasOwnProperty(l)){var Te=r[l];if(Te!=null)switch(l){case"name":f=Te;break;case"type":b=Te;break;case"checked":q=Te;break;case"defaultChecked":ge=Te;break;case"value":h=Te;break;case"defaultValue":U=Te;break;case"children":case"dangerouslySetInnerHTML":if(Te!=null)throw Error(a(137,n));break;default:yn(t,n,l,Te,r,null)}}_n(t,h,U,q,ge,b,f,!1);return;case"select":Xt("invalid",t),l=b=h=null;for(f in r)if(r.hasOwnProperty(f)&&(U=r[f],U!=null))switch(f){case"value":h=U;break;case"defaultValue":b=U;break;case"multiple":l=U;default:yn(t,n,f,U,r,null)}n=h,r=b,t.multiple=!!l,n!=null?rn(t,!!l,n,!1):r!=null&&rn(t,!!l,r,!0);return;case"textarea":Xt("invalid",t),h=f=l=null;for(b in r)if(r.hasOwnProperty(b)&&(U=r[b],U!=null))switch(b){case"value":l=U;break;case"defaultValue":f=U;break;case"children":h=U;break;case"dangerouslySetInnerHTML":if(U!=null)throw Error(a(91));break;default:yn(t,n,b,U,r,null)}mi(t,l,f,h);return;case"option":for(q in r)if(r.hasOwnProperty(q)&&(l=r[q],l!=null))switch(q){case"selected":t.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:yn(t,n,q,l,r,null)}return;case"dialog":Xt("beforetoggle",t),Xt("toggle",t),Xt("cancel",t),Xt("close",t);break;case"iframe":case"object":Xt("load",t);break;case"video":case"audio":for(l=0;l<nc.length;l++)Xt(nc[l],t);break;case"image":Xt("error",t),Xt("load",t);break;case"details":Xt("toggle",t);break;case"embed":case"source":case"link":Xt("error",t),Xt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ge in r)if(r.hasOwnProperty(ge)&&(l=r[ge],l!=null))switch(ge){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,n));default:yn(t,n,ge,l,r,null)}return;default:if(qt(n)){for(Te in r)r.hasOwnProperty(Te)&&(l=r[Te],l!==void 0&&Th(t,n,Te,l,r,void 0));return}}for(U in r)r.hasOwnProperty(U)&&(l=r[U],l!=null&&yn(t,n,U,l,r,null))}function ib(t,n,r,l){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var f=null,h=null,b=null,U=null,q=null,ge=null,Te=null;for(be in r){var Re=r[be];if(r.hasOwnProperty(be)&&Re!=null)switch(be){case"checked":break;case"value":break;case"defaultValue":q=Re;default:l.hasOwnProperty(be)||yn(t,n,be,null,l,Re)}}for(var _e in l){var be=l[_e];if(Re=r[_e],l.hasOwnProperty(_e)&&(be!=null||Re!=null))switch(_e){case"type":h=be;break;case"name":f=be;break;case"checked":ge=be;break;case"defaultChecked":Te=be;break;case"value":b=be;break;case"defaultValue":U=be;break;case"children":case"dangerouslySetInnerHTML":if(be!=null)throw Error(a(137,n));break;default:be!==Re&&yn(t,n,_e,be,l,Re)}}Je(t,b,U,q,ge,Te,h,f);return;case"select":be=b=U=_e=null;for(h in r)if(q=r[h],r.hasOwnProperty(h)&&q!=null)switch(h){case"value":break;case"multiple":be=q;default:l.hasOwnProperty(h)||yn(t,n,h,null,l,q)}for(f in l)if(h=l[f],q=r[f],l.hasOwnProperty(f)&&(h!=null||q!=null))switch(f){case"value":_e=h;break;case"defaultValue":U=h;break;case"multiple":b=h;default:h!==q&&yn(t,n,f,h,l,q)}n=U,r=b,l=be,_e!=null?rn(t,!!r,_e,!1):!!l!=!!r&&(n!=null?rn(t,!!r,n,!0):rn(t,!!r,r?[]:"",!1));return;case"textarea":be=_e=null;for(U in r)if(f=r[U],r.hasOwnProperty(U)&&f!=null&&!l.hasOwnProperty(U))switch(U){case"value":break;case"children":break;default:yn(t,n,U,null,l,f)}for(b in l)if(f=l[b],h=r[b],l.hasOwnProperty(b)&&(f!=null||h!=null))switch(b){case"value":_e=f;break;case"defaultValue":be=f;break;case"children":break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(a(91));break;default:f!==h&&yn(t,n,b,f,l,h)}ci(t,_e,be);return;case"option":for(var st in r)if(_e=r[st],r.hasOwnProperty(st)&&_e!=null&&!l.hasOwnProperty(st))switch(st){case"selected":t.selected=!1;break;default:yn(t,n,st,null,l,_e)}for(q in l)if(_e=l[q],be=r[q],l.hasOwnProperty(q)&&_e!==be&&(_e!=null||be!=null))switch(q){case"selected":t.selected=_e&&typeof _e!="function"&&typeof _e!="symbol";break;default:yn(t,n,q,_e,l,be)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var bt in r)_e=r[bt],r.hasOwnProperty(bt)&&_e!=null&&!l.hasOwnProperty(bt)&&yn(t,n,bt,null,l,_e);for(ge in l)if(_e=l[ge],be=r[ge],l.hasOwnProperty(ge)&&_e!==be&&(_e!=null||be!=null))switch(ge){case"children":case"dangerouslySetInnerHTML":if(_e!=null)throw Error(a(137,n));break;default:yn(t,n,ge,_e,l,be)}return;default:if(qt(n)){for(var bn in r)_e=r[bn],r.hasOwnProperty(bn)&&_e!==void 0&&!l.hasOwnProperty(bn)&&Th(t,n,bn,void 0,l,_e);for(Te in l)_e=l[Te],be=r[Te],!l.hasOwnProperty(Te)||_e===be||_e===void 0&&be===void 0||Th(t,n,Te,_e,l,be);return}}for(var oe in r)_e=r[oe],r.hasOwnProperty(oe)&&_e!=null&&!l.hasOwnProperty(oe)&&yn(t,n,oe,null,l,_e);for(Re in l)_e=l[Re],be=r[Re],!l.hasOwnProperty(Re)||_e===be||_e==null&&be==null||yn(t,n,Re,_e,l,be)}function N1(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ab(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,r=performance.getEntriesByType("resource"),l=0;l<r.length;l++){var f=r[l],h=f.transferSize,b=f.initiatorType,U=f.duration;if(h&&U&&N1(b)){for(b=0,U=f.responseEnd,l+=1;l<r.length;l++){var q=r[l],ge=q.startTime;if(ge>U)break;var Te=q.transferSize,Re=q.initiatorType;Te&&N1(Re)&&(q=q.responseEnd,b+=Te*(q<U?1:(U-ge)/(q-ge)))}if(--l,n+=8*(h+b)/(f.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Ah=null,wh=null;function Du(t){return t.nodeType===9?t:t.ownerDocument}function U1(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function P1(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Rh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Ch=null;function rb(){var t=window.event;return t&&t.type==="popstate"?t===Ch?!1:(Ch=t,!0):(Ch=null,!1)}var O1=typeof setTimeout=="function"?setTimeout:void 0,sb=typeof clearTimeout=="function"?clearTimeout:void 0,I1=typeof Promise=="function"?Promise:void 0,ob=typeof queueMicrotask=="function"?queueMicrotask:typeof I1<"u"?function(t){return I1.resolve(null).then(t).catch(lb)}:O1;function lb(t){setTimeout(function(){throw t})}function es(t){return t==="head"}function F1(t,n){var r=n,l=0;do{var f=r.nextSibling;if(t.removeChild(r),f&&f.nodeType===8)if(r=f.data,r==="/$"||r==="/&"){if(l===0){t.removeChild(f),Go(n);return}l--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")l++;else if(r==="html")ac(t.ownerDocument.documentElement);else if(r==="head"){r=t.ownerDocument.head,ac(r);for(var h=r.firstChild;h;){var b=h.nextSibling,U=h.nodeName;h[zi]||U==="SCRIPT"||U==="STYLE"||U==="LINK"&&h.rel.toLowerCase()==="stylesheet"||r.removeChild(h),h=b}}else r==="body"&&ac(t.ownerDocument.body);r=f}while(r);Go(n)}function z1(t,n){var r=t;t=0;do{var l=r.nextSibling;if(r.nodeType===1?n?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(n?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),l&&l.nodeType===8)if(r=l.data,r==="/$"){if(t===0)break;t--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||t++;r=l}while(r)}function Dh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var r=n;switch(n=n.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":Dh(r),Li(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}t.removeChild(r)}}function cb(t,n,r,l){for(;t.nodeType===1;){var f=r;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[zi])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(h=t.getAttribute("rel"),h==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(h!==f.rel||t.getAttribute("href")!==(f.href==null||f.href===""?null:f.href)||t.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin)||t.getAttribute("title")!==(f.title==null?null:f.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(h=t.getAttribute("src"),(h!==(f.src==null?null:f.src)||t.getAttribute("type")!==(f.type==null?null:f.type)||t.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin))&&h&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var h=f.name==null?null:""+f.name;if(f.type==="hidden"&&t.getAttribute("name")===h)return t}else return t;if(t=_a(t.nextSibling),t===null)break}return null}function ub(t,n,r){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!r||(t=_a(t.nextSibling),t===null))return null;return t}function B1(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=_a(t.nextSibling),t===null))return null;return t}function Lh(t){return t.data==="$?"||t.data==="$~"}function Nh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function fb(t,n){var r=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||r.readyState!=="loading")n();else{var l=function(){n(),r.removeEventListener("DOMContentLoaded",l)};r.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function _a(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Uh=null;function H1(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var r=t.data;if(r==="/$"||r==="/&"){if(n===0)return _a(t.nextSibling);n--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||n++}t=t.nextSibling}return null}function G1(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var r=t.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(n===0)return t;n--}else r!=="/$"&&r!=="/&"||n++}t=t.previousSibling}return null}function V1(t,n,r){switch(n=Du(r),t){case"html":if(t=n.documentElement,!t)throw Error(a(452));return t;case"head":if(t=n.head,!t)throw Error(a(453));return t;case"body":if(t=n.body,!t)throw Error(a(454));return t;default:throw Error(a(451))}}function ac(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Li(t)}var va=new Map,k1=new Set;function Lu(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Mr=z.d;z.d={f:db,r:hb,D:pb,C:mb,L:gb,m:_b,X:xb,S:vb,M:yb};function db(){var t=Mr.f(),n=Su();return t||n}function hb(t){var n=sa(t);n!==null&&n.tag===5&&n.type==="form"?sg(n):Mr.r(t)}var zo=typeof document>"u"?null:document;function X1(t,n,r){var l=zo;if(l&&typeof n=="string"&&n){var f=xt(n);f='link[rel="'+t+'"][href="'+f+'"]',typeof r=="string"&&(f+='[crossorigin="'+r+'"]'),k1.has(f)||(k1.add(f),t={rel:t,crossOrigin:r,href:n},l.querySelector(f)===null&&(n=l.createElement("link"),yi(n,"link",t),Rn(n),l.head.appendChild(n)))}}function pb(t){Mr.D(t),X1("dns-prefetch",t,null)}function mb(t,n){Mr.C(t,n),X1("preconnect",t,n)}function gb(t,n,r){Mr.L(t,n,r);var l=zo;if(l&&t&&n){var f='link[rel="preload"][as="'+xt(n)+'"]';n==="image"&&r&&r.imageSrcSet?(f+='[imagesrcset="'+xt(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(f+='[imagesizes="'+xt(r.imageSizes)+'"]')):f+='[href="'+xt(t)+'"]';var h=f;switch(n){case"style":h=Bo(t);break;case"script":h=Ho(t)}va.has(h)||(t=v({rel:"preload",href:n==="image"&&r&&r.imageSrcSet?void 0:t,as:n},r),va.set(h,t),l.querySelector(f)!==null||n==="style"&&l.querySelector(rc(h))||n==="script"&&l.querySelector(sc(h))||(n=l.createElement("link"),yi(n,"link",t),Rn(n),l.head.appendChild(n)))}}function _b(t,n){Mr.m(t,n);var r=zo;if(r&&t){var l=n&&typeof n.as=="string"?n.as:"script",f='link[rel="modulepreload"][as="'+xt(l)+'"][href="'+xt(t)+'"]',h=f;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=Ho(t)}if(!va.has(h)&&(t=v({rel:"modulepreload",href:t},n),va.set(h,t),r.querySelector(f)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(sc(h)))return}l=r.createElement("link"),yi(l,"link",t),Rn(l),r.head.appendChild(l)}}}function vb(t,n,r){Mr.S(t,n,r);var l=zo;if(l&&t){var f=cn(l).hoistableStyles,h=Bo(t);n=n||"default";var b=f.get(h);if(!b){var U={loading:0,preload:null};if(b=l.querySelector(rc(h)))U.loading=5;else{t=v({rel:"stylesheet",href:t,"data-precedence":n},r),(r=va.get(h))&&Ph(t,r);var q=b=l.createElement("link");Rn(q),yi(q,"link",t),q._p=new Promise(function(ge,Te){q.onload=ge,q.onerror=Te}),q.addEventListener("load",function(){U.loading|=1}),q.addEventListener("error",function(){U.loading|=2}),U.loading|=4,Nu(b,n,l)}b={type:"stylesheet",instance:b,count:1,state:U},f.set(h,b)}}}function xb(t,n){Mr.X(t,n);var r=zo;if(r&&t){var l=cn(r).hoistableScripts,f=Ho(t),h=l.get(f);h||(h=r.querySelector(sc(f)),h||(t=v({src:t,async:!0},n),(n=va.get(f))&&Oh(t,n),h=r.createElement("script"),Rn(h),yi(h,"link",t),r.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},l.set(f,h))}}function yb(t,n){Mr.M(t,n);var r=zo;if(r&&t){var l=cn(r).hoistableScripts,f=Ho(t),h=l.get(f);h||(h=r.querySelector(sc(f)),h||(t=v({src:t,async:!0,type:"module"},n),(n=va.get(f))&&Oh(t,n),h=r.createElement("script"),Rn(h),yi(h,"link",t),r.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},l.set(f,h))}}function W1(t,n,r,l){var f=(f=G.current)?Lu(f):null;if(!f)throw Error(a(446));switch(t){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(n=Bo(r.href),r=cn(f).hoistableStyles,l=r.get(n),l||(l={type:"style",instance:null,count:0,state:null},r.set(n,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){t=Bo(r.href);var h=cn(f).hoistableStyles,b=h.get(t);if(b||(f=f.ownerDocument||f,b={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(t,b),(h=f.querySelector(rc(t)))&&!h._p&&(b.instance=h,b.state.loading=5),va.has(t)||(r={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},va.set(t,r),h||bb(f,t,r,b.state))),n&&l===null)throw Error(a(528,""));return b}if(n&&l!==null)throw Error(a(529,""));return null;case"script":return n=r.async,r=r.src,typeof r=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=Ho(r),r=cn(f).hoistableScripts,l=r.get(n),l||(l={type:"script",instance:null,count:0,state:null},r.set(n,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,t))}}function Bo(t){return'href="'+xt(t)+'"'}function rc(t){return'link[rel="stylesheet"]['+t+"]"}function Y1(t){return v({},t,{"data-precedence":t.precedence,precedence:null})}function bb(t,n,r,l){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?l.loading=1:(n=t.createElement("link"),l.preload=n,n.addEventListener("load",function(){return l.loading|=1}),n.addEventListener("error",function(){return l.loading|=2}),yi(n,"link",r),Rn(n),t.head.appendChild(n))}function Ho(t){return'[src="'+xt(t)+'"]'}function sc(t){return"script[async]"+t}function q1(t,n,r){if(n.count++,n.instance===null)switch(n.type){case"style":var l=t.querySelector('style[data-href~="'+xt(r.href)+'"]');if(l)return n.instance=l,Rn(l),l;var f=v({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),Rn(l),yi(l,"style",f),Nu(l,r.precedence,t),n.instance=l;case"stylesheet":f=Bo(r.href);var h=t.querySelector(rc(f));if(h)return n.state.loading|=4,n.instance=h,Rn(h),h;l=Y1(r),(f=va.get(f))&&Ph(l,f),h=(t.ownerDocument||t).createElement("link"),Rn(h);var b=h;return b._p=new Promise(function(U,q){b.onload=U,b.onerror=q}),yi(h,"link",l),n.state.loading|=4,Nu(h,r.precedence,t),n.instance=h;case"script":return h=Ho(r.src),(f=t.querySelector(sc(h)))?(n.instance=f,Rn(f),f):(l=r,(f=va.get(h))&&(l=v({},r),Oh(l,f)),t=t.ownerDocument||t,f=t.createElement("script"),Rn(f),yi(f,"link",l),t.head.appendChild(f),n.instance=f);case"void":return null;default:throw Error(a(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(l=n.instance,n.state.loading|=4,Nu(l,r.precedence,t));return n.instance}function Nu(t,n,r){for(var l=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),f=l.length?l[l.length-1]:null,h=f,b=0;b<l.length;b++){var U=l[b];if(U.dataset.precedence===n)h=U;else if(h!==f)break}h?h.parentNode.insertBefore(t,h.nextSibling):(n=r.nodeType===9?r.head:r,n.insertBefore(t,n.firstChild))}function Ph(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Oh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Uu=null;function j1(t,n,r){if(Uu===null){var l=new Map,f=Uu=new Map;f.set(r,l)}else f=Uu,l=f.get(r),l||(l=new Map,f.set(r,l));if(l.has(t))return l;for(l.set(t,null),r=r.getElementsByTagName(t),f=0;f<r.length;f++){var h=r[f];if(!(h[zi]||h[Sn]||t==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var b=h.getAttribute(n)||"";b=t+b;var U=l.get(b);U?U.push(h):l.set(b,[h])}}return l}function Z1(t,n,r){t=t.ownerDocument||t,t.head.insertBefore(r,n==="title"?t.querySelector("head > title"):null)}function Sb(t,n,r){if(r===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function K1(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Mb(t,n,r,l){if(r.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var f=Bo(l.href),h=n.querySelector(rc(f));if(h){n=h._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Pu.bind(t),n.then(t,t)),r.state.loading|=4,r.instance=h,Rn(h);return}h=n.ownerDocument||n,l=Y1(l),(f=va.get(f))&&Ph(l,f),h=h.createElement("link"),Rn(h);var b=h;b._p=new Promise(function(U,q){b.onload=U,b.onerror=q}),yi(h,"link",l),r.instance=h}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(r,n),(n=r.state.preload)&&(r.state.loading&3)===0&&(t.count++,r=Pu.bind(t),n.addEventListener("load",r),n.addEventListener("error",r))}}var Ih=0;function Eb(t,n){return t.stylesheets&&t.count===0&&Iu(t,t.stylesheets),0<t.count||0<t.imgCount?function(r){var l=setTimeout(function(){if(t.stylesheets&&Iu(t,t.stylesheets),t.unsuspend){var h=t.unsuspend;t.unsuspend=null,h()}},6e4+n);0<t.imgBytes&&Ih===0&&(Ih=62500*ab());var f=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Iu(t,t.stylesheets),t.unsuspend)){var h=t.unsuspend;t.unsuspend=null,h()}},(t.imgBytes>Ih?50:800)+n);return t.unsuspend=r,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(f)}}:null}function Pu(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Iu(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Ou=null;function Iu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Ou=new Map,n.forEach(Tb,t),Ou=null,Pu.call(t))}function Tb(t,n){if(!(n.state.loading&4)){var r=Ou.get(t);if(r)var l=r.get(null);else{r=new Map,Ou.set(t,r);for(var f=t.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<f.length;h++){var b=f[h];(b.nodeName==="LINK"||b.getAttribute("media")!=="not all")&&(r.set(b.dataset.precedence,b),l=b)}l&&r.set(null,l)}f=n.instance,b=f.getAttribute("data-precedence"),h=r.get(b)||l,h===l&&r.set(null,f),r.set(b,f),this.count++,l=Pu.bind(this),f.addEventListener("load",l),f.addEventListener("error",l),h?h.parentNode.insertBefore(f,h.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(f,t.firstChild)),n.state.loading|=4}}var oc={$$typeof:A,Provider:null,Consumer:null,_currentValue:Z,_currentValue2:Z,_threadCount:0};function Ab(t,n,r,l,f,h,b,U,q){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=rt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rt(0),this.hiddenUpdates=rt(null),this.identifierPrefix=l,this.onUncaughtError=f,this.onCaughtError=h,this.onRecoverableError=b,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=q,this.incompleteTransitions=new Map}function Q1(t,n,r,l,f,h,b,U,q,ge,Te,Re){return t=new Ab(t,n,r,b,q,ge,Te,Re,U),n=1,h===!0&&(n|=24),h=Ji(3,null,null,n),t.current=h,h.stateNode=t,n=md(),n.refCount++,t.pooledCache=n,n.refCount++,h.memoizedState={element:l,isDehydrated:r,cache:n},xd(h),t}function J1(t){return t?(t=_o,t):_o}function $1(t,n,r,l,f,h){f=J1(f),l.context===null?l.context=f:l.pendingContext=f,l=kr(n),l.payload={element:r},h=h===void 0?null:h,h!==null&&(l.callback=h),r=Xr(t,l,n),r!==null&&(ki(r,t,n),Bl(r,t,n))}function e_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var r=t.retryLane;t.retryLane=r!==0&&r<n?r:n}}function Fh(t,n){e_(t,n),(t=t.alternate)&&e_(t,n)}function t_(t){if(t.tag===13||t.tag===31){var n=Us(t,67108864);n!==null&&ki(n,t,67108864),Fh(t,67108864)}}function n_(t){if(t.tag===13||t.tag===31){var n=ia();n=Un(n);var r=Us(t,n);r!==null&&ki(r,t,n),Fh(t,n)}}var Fu=!0;function wb(t,n,r,l){var f=C.T;C.T=null;var h=z.p;try{z.p=2,zh(t,n,r,l)}finally{z.p=h,C.T=f}}function Rb(t,n,r,l){var f=C.T;C.T=null;var h=z.p;try{z.p=8,zh(t,n,r,l)}finally{z.p=h,C.T=f}}function zh(t,n,r,l){if(Fu){var f=Bh(l);if(f===null)Eh(t,n,l,zu,r),a_(t,l);else if(Db(f,t,n,r,l))l.stopPropagation();else if(a_(t,l),n&4&&-1<Cb.indexOf(t)){for(;f!==null;){var h=sa(f);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var b=Fe(h.pendingLanes);if(b!==0){var U=h;for(U.pendingLanes|=2,U.entangledLanes|=2;b;){var q=1<<31-Ke(b);U.entanglements[1]|=q,b&=~q}qa(h),(on&6)===0&&(yu=at()+500,tc(0))}}break;case 31:case 13:U=Us(h,2),U!==null&&ki(U,h,2),Su(),Fh(h,2)}if(h=Bh(l),h===null&&Eh(t,n,l,zu,r),h===f)break;f=h}f!==null&&l.stopPropagation()}else Eh(t,n,l,null,r)}}function Bh(t){return t=oo(t),Hh(t)}var zu=null;function Hh(t){if(zu=null,t=Ei(t),t!==null){var n=c(t);if(n===null)t=null;else{var r=n.tag;if(r===13){if(t=u(n),t!==null)return t;t=null}else if(r===31){if(t=p(n),t!==null)return t;t=null}else if(r===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return zu=t,null}function i_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ut()){case V:return 2;case T:return 8;case se:case ue:return 32;case xe:return 268435456;default:return 32}default:return 32}}var Gh=!1,ts=null,ns=null,is=null,lc=new Map,cc=new Map,as=[],Cb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function a_(t,n){switch(t){case"focusin":case"focusout":ts=null;break;case"dragenter":case"dragleave":ns=null;break;case"mouseover":case"mouseout":is=null;break;case"pointerover":case"pointerout":lc.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":cc.delete(n.pointerId)}}function uc(t,n,r,l,f,h){return t===null||t.nativeEvent!==h?(t={blockedOn:n,domEventName:r,eventSystemFlags:l,nativeEvent:h,targetContainers:[f]},n!==null&&(n=sa(n),n!==null&&t_(n)),t):(t.eventSystemFlags|=l,n=t.targetContainers,f!==null&&n.indexOf(f)===-1&&n.push(f),t)}function Db(t,n,r,l,f){switch(n){case"focusin":return ts=uc(ts,t,n,r,l,f),!0;case"dragenter":return ns=uc(ns,t,n,r,l,f),!0;case"mouseover":return is=uc(is,t,n,r,l,f),!0;case"pointerover":var h=f.pointerId;return lc.set(h,uc(lc.get(h)||null,t,n,r,l,f)),!0;case"gotpointercapture":return h=f.pointerId,cc.set(h,uc(cc.get(h)||null,t,n,r,l,f)),!0}return!1}function r_(t){var n=Ei(t.target);if(n!==null){var r=c(n);if(r!==null){if(n=r.tag,n===13){if(n=u(r),n!==null){t.blockedOn=n,tr(t.priority,function(){n_(r)});return}}else if(n===31){if(n=p(r),n!==null){t.blockedOn=n,tr(t.priority,function(){n_(r)});return}}else if(n===3&&r.stateNode.current.memoizedState.isDehydrated){t.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Bu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var r=Bh(t.nativeEvent);if(r===null){r=t.nativeEvent;var l=new r.constructor(r.type,r);ir=l,r.target.dispatchEvent(l),ir=null}else return n=sa(r),n!==null&&t_(n),t.blockedOn=r,!1;n.shift()}return!0}function s_(t,n,r){Bu(t)&&r.delete(n)}function Lb(){Gh=!1,ts!==null&&Bu(ts)&&(ts=null),ns!==null&&Bu(ns)&&(ns=null),is!==null&&Bu(is)&&(is=null),lc.forEach(s_),cc.forEach(s_)}function Hu(t,n){t.blockedOn===n&&(t.blockedOn=null,Gh||(Gh=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,Lb)))}var Gu=null;function o_(t){Gu!==t&&(Gu=t,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){Gu===t&&(Gu=null);for(var n=0;n<t.length;n+=3){var r=t[n],l=t[n+1],f=t[n+2];if(typeof l!="function"){if(Hh(l||r)===null)continue;break}var h=sa(r);h!==null&&(t.splice(n,3),n-=3,Bd(h,{pending:!0,data:f,method:r.method,action:l},l,f))}}))}function Go(t){function n(q){return Hu(q,t)}ts!==null&&Hu(ts,t),ns!==null&&Hu(ns,t),is!==null&&Hu(is,t),lc.forEach(n),cc.forEach(n);for(var r=0;r<as.length;r++){var l=as[r];l.blockedOn===t&&(l.blockedOn=null)}for(;0<as.length&&(r=as[0],r.blockedOn===null);)r_(r),r.blockedOn===null&&as.shift();if(r=(t.ownerDocument||t).$$reactFormReplay,r!=null)for(l=0;l<r.length;l+=3){var f=r[l],h=r[l+1],b=f[ai]||null;if(typeof h=="function")b||o_(r);else if(b){var U=null;if(h&&h.hasAttribute("formAction")){if(f=h,b=h[ai]||null)U=b.formAction;else if(Hh(f)!==null)continue}else U=b.action;typeof U=="function"?r[l+1]=U:(r.splice(l,3),l-=3),o_(r)}}}function l_(){function t(h){h.canIntercept&&h.info==="react-transition"&&h.intercept({handler:function(){return new Promise(function(b){return f=b})},focusReset:"manual",scroll:"manual"})}function n(){f!==null&&(f(),f=null),l||setTimeout(r,20)}function r(){if(!l&&!navigation.transition){var h=navigation.currentEntry;h&&h.url!=null&&navigation.navigate(h.url,{state:h.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,f=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(r,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),f!==null&&(f(),f=null)}}}function Vh(t){this._internalRoot=t}Vu.prototype.render=Vh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(a(409));var r=n.current,l=ia();$1(r,l,t,n,null,null)},Vu.prototype.unmount=Vh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;$1(t.current,2,null,t,null,null),Su(),n[Mi]=null}};function Vu(t){this._internalRoot=t}Vu.prototype.unstable_scheduleHydration=function(t){if(t){var n=Pr();t={blockedOn:null,target:t,priority:n};for(var r=0;r<as.length&&n!==0&&n<as[r].priority;r++);as.splice(r,0,t),r===0&&r_(t)}};var c_=e.version;if(c_!=="19.2.0")throw Error(a(527,c_,"19.2.0"));z.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(a(188)):(t=Object.keys(t).join(","),Error(a(268,t)));return t=d(n),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var Nb={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:C,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ku=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ku.isDisabled&&ku.supportsFiber)try{Me=ku.inject(Nb),Se=ku}catch{}}return dc.createRoot=function(t,n){if(!o(t))throw Error(a(299));var r=!1,l="",f=gg,h=_g,b=vg;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(f=n.onUncaughtError),n.onCaughtError!==void 0&&(h=n.onCaughtError),n.onRecoverableError!==void 0&&(b=n.onRecoverableError)),n=Q1(t,1,!1,null,null,r,l,null,f,h,b,l_),t[Mi]=n.current,Mh(t),new Vh(n)},dc.hydrateRoot=function(t,n,r){if(!o(t))throw Error(a(299));var l=!1,f="",h=gg,b=_g,U=vg,q=null;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(f=r.identifierPrefix),r.onUncaughtError!==void 0&&(h=r.onUncaughtError),r.onCaughtError!==void 0&&(b=r.onCaughtError),r.onRecoverableError!==void 0&&(U=r.onRecoverableError),r.formState!==void 0&&(q=r.formState)),n=Q1(t,1,!0,n,r??null,l,f,q,h,b,U,l_),n.context=J1(null),r=n.current,l=ia(),l=Un(l),f=kr(l),f.callback=null,Xr(r,f,l),r=l,n.current.lanes=r,Ye(n,r),qa(n),t[Mi]=n.current,Mh(t),new Vu(n)},dc.version="19.2.0",dc}var x_;function Vb(){if(x_)return Wh.exports;x_=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Wh.exports=Gb(),Wh.exports}var kb=Vb();const Xb="modulepreload",Wb=function(s){return"/"+s},y_={},Um=function(e,i,a){let o=Promise.resolve();if(i&&i.length>0){let u=function(d){return Promise.all(d.map(g=>Promise.resolve(g).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};document.getElementsByTagName("link");const p=document.querySelector("meta[property=csp-nonce]"),m=(p==null?void 0:p.nonce)||(p==null?void 0:p.getAttribute("nonce"));o=u(i.map(d=>{if(d=Wb(d),d in y_)return;y_[d]=!0;const g=d.endsWith(".css"),v=g?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${v}`))return;const _=document.createElement("link");if(_.rel=g?"stylesheet":Xb,g||(_.as="script"),_.crossOrigin="",_.href=d,m&&_.setAttribute("nonce",m),document.head.appendChild(_),g)return new Promise((y,M)=>{_.addEventListener("load",y),_.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${d}`)))})}))}function c(u){const p=new Event("vite:preloadError",{cancelable:!0});if(p.payload=u,window.dispatchEvent(p),!p.defaultPrevented)throw u}return o.then(u=>{for(const p of u||[])p.status==="rejected"&&c(p.reason);return e().catch(c)})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pm="185",Yb=0,b_=1,qb=2,bf=1,jb=2,Mc=3,_s=0,Yi=1,Sa=2,Dr=0,rl=1,S_=2,M_=3,E_=4,Zb=5,Qs=100,Kb=101,Qb=102,Jb=103,$b=104,e2=200,t2=201,n2=202,i2=203,Bp=204,Hp=205,a2=206,r2=207,s2=208,o2=209,l2=210,c2=211,u2=212,f2=213,d2=214,Gp=0,Vp=1,kp=2,fl=3,Xp=4,Wp=5,Yp=6,qp=7,fx=0,h2=1,p2=2,$a=0,dx=1,hx=2,px=3,mx=4,gx=5,_x=6,vx=7,xx=300,io=301,dl=302,Zh=303,Kh=304,Gf=306,$s=1e3,Cr=1001,jp=1002,bi=1003,m2=1004,Xu=1005,ni=1006,Qh=1007,eo=1008,Ma=1009,yx=1010,bx=1011,Cc=1012,Om=1013,er=1014,Qa=1015,Nr=1016,Im=1017,Fm=1018,Dc=1020,Sx=35902,Mx=35899,Ex=1021,Tx=1022,Oa=1023,Ur=1026,to=1027,Ax=1028,zm=1029,ao=1030,Bm=1031,Hm=1033,Sf=33776,Mf=33777,Ef=33778,Tf=33779,Zp=35840,Kp=35841,Qp=35842,Jp=35843,$p=36196,em=37492,tm=37496,nm=37488,im=37489,Rf=37490,am=37491,rm=37808,sm=37809,om=37810,lm=37811,cm=37812,um=37813,fm=37814,dm=37815,hm=37816,pm=37817,mm=37818,gm=37819,_m=37820,vm=37821,xm=36492,ym=36494,bm=36495,Sm=36283,Mm=36284,Cf=36285,Em=36286,g2=3200,T_=0,_2=1,ps="",ya="srgb",Df="srgb-linear",Lf="linear",mn="srgb",Vo=7680,A_=519,v2=512,x2=513,y2=514,Gm=515,b2=516,S2=517,Vm=518,M2=519,w_=35044,R_=35048,C_="300 es",Ja=2e3,Nf=2001;function E2(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Uf(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function T2(){const s=Uf("canvas");return s.style.display="block",s}const D_={};function L_(...s){const e="THREE."+s.shift();console.log(e,...s)}function wx(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=s[1];i&&i.isStackTrace?s[0]+=" "+i.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function St(...s){s=wx(s);const e="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...s)}}function $t(...s){s=wx(s);const e="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...s)}}function sl(...s){const e=s.join(" ");e in D_||(D_[e]=!0,St(...s))}function A2(s,e,i){return new Promise(function(a,o){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:a()}}setTimeout(c,i)})}const w2={[Gp]:Vp,[kp]:Yp,[Xp]:qp,[fl]:Wp,[Vp]:Gp,[Yp]:kp,[qp]:Xp,[Wp]:fl};class so{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(i)===-1&&a[e].push(i)}hasEventListener(e,i){const a=this._listeners;return a===void 0?!1:a[e]!==void 0&&a[e].indexOf(i)!==-1}removeEventListener(e,i){const a=this._listeners;if(a===void 0)return;const o=a[e];if(o!==void 0){const c=o.indexOf(i);c!==-1&&o.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const a=i[e.type];if(a!==void 0){e.target=this;const o=a.slice(0);for(let c=0,u=o.length;c<u;c++)o[c].call(this,e);e.target=null}}}const wi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let N_=1234567;const ol=Math.PI/180,Lc=180/Math.PI;function gl(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(wi[s&255]+wi[s>>8&255]+wi[s>>16&255]+wi[s>>24&255]+"-"+wi[e&255]+wi[e>>8&255]+"-"+wi[e>>16&15|64]+wi[e>>24&255]+"-"+wi[i&63|128]+wi[i>>8&255]+"-"+wi[i>>16&255]+wi[i>>24&255]+wi[a&255]+wi[a>>8&255]+wi[a>>16&255]+wi[a>>24&255]).toLowerCase()}function Ht(s,e,i){return Math.max(e,Math.min(i,s))}function km(s,e){return(s%e+e)%e}function R2(s,e,i,a,o){return a+(s-e)*(o-a)/(i-e)}function C2(s,e,i){return s!==e?(i-s)/(e-s):0}function Tc(s,e,i){return(1-i)*s+i*e}function D2(s,e,i,a){return Tc(s,e,1-Math.exp(-i*a))}function L2(s,e=1){return e-Math.abs(km(s,e*2)-e)}function N2(s,e,i){return s<=e?0:s>=i?1:(s=(s-e)/(i-e),s*s*(3-2*s))}function U2(s,e,i){return s<=e?0:s>=i?1:(s=(s-e)/(i-e),s*s*s*(s*(s*6-15)+10))}function P2(s,e){return s+Math.floor(Math.random()*(e-s+1))}function O2(s,e){return s+Math.random()*(e-s)}function I2(s){return s*(.5-Math.random())}function F2(s){s!==void 0&&(N_=s);let e=N_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function z2(s){return s*ol}function B2(s){return s*Lc}function H2(s){return(s&s-1)===0&&s!==0}function G2(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function V2(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function k2(s,e,i,a,o){const c=Math.cos,u=Math.sin,p=c(i/2),m=u(i/2),d=c((e+a)/2),g=u((e+a)/2),v=c((e-a)/2),_=u((e-a)/2),y=c((a-e)/2),M=u((a-e)/2);switch(o){case"XYX":s.set(p*g,m*v,m*_,p*d);break;case"YZY":s.set(m*_,p*g,m*v,p*d);break;case"ZXZ":s.set(m*v,m*_,p*g,p*d);break;case"XZX":s.set(p*g,m*M,m*y,p*d);break;case"YXY":s.set(m*y,p*g,m*M,p*d);break;case"ZYZ":s.set(m*M,m*y,p*g,p*d);break;default:St("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function al(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Oi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const je={DEG2RAD:ol,RAD2DEG:Lc,generateUUID:gl,clamp:Ht,euclideanModulo:km,mapLinear:R2,inverseLerp:C2,lerp:Tc,damp:D2,pingpong:L2,smoothstep:N2,smootherstep:U2,randInt:P2,randFloat:O2,randFloatSpread:I2,seededRandom:F2,degToRad:z2,radToDeg:B2,isPowerOfTwo:H2,ceilPowerOfTwo:G2,floorPowerOfTwo:V2,setQuaternionFromProperEuler:k2,normalize:Oi,denormalize:al},Zm=class Zm{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,a=this.y,o=e.elements;return this.x=o[0]*i+o[3]*a+o[6],this.y=o[1]*i+o[4]*a+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ht(this.x,e.x,i.x),this.y=Ht(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ht(this.x,e,i),this.y=Ht(this.y,e,i),this}clampLength(e,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Ht(a,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const a=this.dot(e)/i;return Math.acos(Ht(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,a=this.y-e.y;return i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,a){return this.x=e.x+(i.x-e.x)*a,this.y=e.y+(i.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const a=Math.cos(i),o=Math.sin(i),c=this.x-e.x,u=this.y-e.y;return this.x=c*a-u*o+e.x,this.y=c*o+u*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zm.prototype.isVector2=!0;let Ft=Zm;class _l{constructor(e=0,i=0,a=0,o=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=a,this._w=o}static slerpFlat(e,i,a,o,c,u,p){let m=a[o+0],d=a[o+1],g=a[o+2],v=a[o+3],_=c[u+0],y=c[u+1],M=c[u+2],R=c[u+3];if(v!==R||m!==_||d!==y||g!==M){let S=m*_+d*y+g*M+v*R;S<0&&(_=-_,y=-y,M=-M,R=-R,S=-S);let x=1-p;if(S<.9995){const N=Math.acos(S),A=Math.sin(N);x=Math.sin(x*N)/A,p=Math.sin(p*N)/A,m=m*x+_*p,d=d*x+y*p,g=g*x+M*p,v=v*x+R*p}else{m=m*x+_*p,d=d*x+y*p,g=g*x+M*p,v=v*x+R*p;const N=1/Math.sqrt(m*m+d*d+g*g+v*v);m*=N,d*=N,g*=N,v*=N}}e[i]=m,e[i+1]=d,e[i+2]=g,e[i+3]=v}static multiplyQuaternionsFlat(e,i,a,o,c,u){const p=a[o],m=a[o+1],d=a[o+2],g=a[o+3],v=c[u],_=c[u+1],y=c[u+2],M=c[u+3];return e[i]=p*M+g*v+m*y-d*_,e[i+1]=m*M+g*_+d*v-p*y,e[i+2]=d*M+g*y+p*_-m*v,e[i+3]=g*M-p*v-m*_-d*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,a,o){return this._x=e,this._y=i,this._z=a,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const a=e._x,o=e._y,c=e._z,u=e._order,p=Math.cos,m=Math.sin,d=p(a/2),g=p(o/2),v=p(c/2),_=m(a/2),y=m(o/2),M=m(c/2);switch(u){case"XYZ":this._x=_*g*v+d*y*M,this._y=d*y*v-_*g*M,this._z=d*g*M+_*y*v,this._w=d*g*v-_*y*M;break;case"YXZ":this._x=_*g*v+d*y*M,this._y=d*y*v-_*g*M,this._z=d*g*M-_*y*v,this._w=d*g*v+_*y*M;break;case"ZXY":this._x=_*g*v-d*y*M,this._y=d*y*v+_*g*M,this._z=d*g*M+_*y*v,this._w=d*g*v-_*y*M;break;case"ZYX":this._x=_*g*v-d*y*M,this._y=d*y*v+_*g*M,this._z=d*g*M-_*y*v,this._w=d*g*v+_*y*M;break;case"YZX":this._x=_*g*v+d*y*M,this._y=d*y*v+_*g*M,this._z=d*g*M-_*y*v,this._w=d*g*v-_*y*M;break;case"XZY":this._x=_*g*v-d*y*M,this._y=d*y*v-_*g*M,this._z=d*g*M+_*y*v,this._w=d*g*v+_*y*M;break;default:St("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const a=i/2,o=Math.sin(a);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,a=i[0],o=i[4],c=i[8],u=i[1],p=i[5],m=i[9],d=i[2],g=i[6],v=i[10],_=a+p+v;if(_>0){const y=.5/Math.sqrt(_+1);this._w=.25/y,this._x=(g-m)*y,this._y=(c-d)*y,this._z=(u-o)*y}else if(a>p&&a>v){const y=2*Math.sqrt(1+a-p-v);this._w=(g-m)/y,this._x=.25*y,this._y=(o+u)/y,this._z=(c+d)/y}else if(p>v){const y=2*Math.sqrt(1+p-a-v);this._w=(c-d)/y,this._x=(o+u)/y,this._y=.25*y,this._z=(m+g)/y}else{const y=2*Math.sqrt(1+v-a-p);this._w=(u-o)/y,this._x=(c+d)/y,this._y=(m+g)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let a=e.dot(i)+1;return a<1e-8?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,i){const a=this.angleTo(e);if(a===0)return this;const o=Math.min(1,i/a);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const a=e._x,o=e._y,c=e._z,u=e._w,p=i._x,m=i._y,d=i._z,g=i._w;return this._x=a*g+u*p+o*d-c*m,this._y=o*g+u*m+c*p-a*d,this._z=c*g+u*d+a*m-o*p,this._w=u*g-a*p-o*m-c*d,this._onChangeCallback(),this}slerp(e,i){let a=e._x,o=e._y,c=e._z,u=e._w,p=this.dot(e);p<0&&(a=-a,o=-o,c=-c,u=-u,p=-p);let m=1-i;if(p<.9995){const d=Math.acos(p),g=Math.sin(d);m=Math.sin(m*d)/g,i=Math.sin(i*d)/g,this._x=this._x*m+a*i,this._y=this._y*m+o*i,this._z=this._z*m+c*i,this._w=this._w*m+u*i,this._onChangeCallback()}else this._x=this._x*m+a*i,this._y=this._y*m+o*i,this._z=this._z*m+c*i,this._w=this._w*m+u*i,this.normalize();return this}slerpQuaternions(e,i,a){return this.copy(e).slerp(i,a)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),a=Math.random(),o=Math.sqrt(1-a),c=Math.sqrt(a);return this.set(o*Math.sin(e),o*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Km=class Km{constructor(e=0,i=0,a=0){this.x=e,this.y=i,this.z=a}set(e,i,a){return a===void 0&&(a=this.z),this.x=e,this.y=i,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(U_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(U_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,a=this.y,o=this.z,c=e.elements;return this.x=c[0]*i+c[3]*a+c[6]*o,this.y=c[1]*i+c[4]*a+c[7]*o,this.z=c[2]*i+c[5]*a+c[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,a=this.y,o=this.z,c=e.elements,u=1/(c[3]*i+c[7]*a+c[11]*o+c[15]);return this.x=(c[0]*i+c[4]*a+c[8]*o+c[12])*u,this.y=(c[1]*i+c[5]*a+c[9]*o+c[13])*u,this.z=(c[2]*i+c[6]*a+c[10]*o+c[14])*u,this}applyQuaternion(e){const i=this.x,a=this.y,o=this.z,c=e.x,u=e.y,p=e.z,m=e.w,d=2*(u*o-p*a),g=2*(p*i-c*o),v=2*(c*a-u*i);return this.x=i+m*d+u*v-p*g,this.y=a+m*g+p*d-c*v,this.z=o+m*v+c*g-u*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,a=this.y,o=this.z,c=e.elements;return this.x=c[0]*i+c[4]*a+c[8]*o,this.y=c[1]*i+c[5]*a+c[9]*o,this.z=c[2]*i+c[6]*a+c[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ht(this.x,e.x,i.x),this.y=Ht(this.y,e.y,i.y),this.z=Ht(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ht(this.x,e,i),this.y=Ht(this.y,e,i),this.z=Ht(this.z,e,i),this}clampLength(e,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Ht(a,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,a){return this.x=e.x+(i.x-e.x)*a,this.y=e.y+(i.y-e.y)*a,this.z=e.z+(i.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const a=e.x,o=e.y,c=e.z,u=i.x,p=i.y,m=i.z;return this.x=o*m-c*p,this.y=c*u-a*m,this.z=a*p-o*u,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const a=e.dot(this)/i;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return Jh.copy(this).projectOnVector(e),this.sub(Jh)}reflect(e){return this.sub(Jh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const a=this.dot(e)/i;return Math.acos(Ht(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,a=this.y-e.y,o=this.z-e.z;return i*i+a*a+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,a){const o=Math.sin(i)*e;return this.x=o*Math.sin(a),this.y=Math.cos(i)*e,this.z=o*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,a){return this.x=e*Math.sin(i),this.y=a,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=a,this.z=o,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,a=Math.sqrt(1-i*i);return this.x=a*Math.cos(e),this.y=i,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Km.prototype.isVector3=!0;let ae=Km;const Jh=new ae,U_=new _l,Qm=class Qm{constructor(e,i,a,o,c,u,p,m,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,a,o,c,u,p,m,d)}set(e,i,a,o,c,u,p,m,d){const g=this.elements;return g[0]=e,g[1]=o,g[2]=p,g[3]=i,g[4]=c,g[5]=m,g[6]=a,g[7]=u,g[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,a=e.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],this}extractBasis(e,i,a){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const a=e.elements,o=i.elements,c=this.elements,u=a[0],p=a[3],m=a[6],d=a[1],g=a[4],v=a[7],_=a[2],y=a[5],M=a[8],R=o[0],S=o[3],x=o[6],N=o[1],A=o[4],w=o[7],F=o[2],L=o[5],B=o[8];return c[0]=u*R+p*N+m*F,c[3]=u*S+p*A+m*L,c[6]=u*x+p*w+m*B,c[1]=d*R+g*N+v*F,c[4]=d*S+g*A+v*L,c[7]=d*x+g*w+v*B,c[2]=_*R+y*N+M*F,c[5]=_*S+y*A+M*L,c[8]=_*x+y*w+M*B,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],a=e[1],o=e[2],c=e[3],u=e[4],p=e[5],m=e[6],d=e[7],g=e[8];return i*u*g-i*p*d-a*c*g+a*p*m+o*c*d-o*u*m}invert(){const e=this.elements,i=e[0],a=e[1],o=e[2],c=e[3],u=e[4],p=e[5],m=e[6],d=e[7],g=e[8],v=g*u-p*d,_=p*m-g*c,y=d*c-u*m,M=i*v+a*_+o*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/M;return e[0]=v*R,e[1]=(o*d-g*a)*R,e[2]=(p*a-o*u)*R,e[3]=_*R,e[4]=(g*i-o*m)*R,e[5]=(o*c-p*i)*R,e[6]=y*R,e[7]=(a*m-d*i)*R,e[8]=(u*i-a*c)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,a,o,c,u,p){const m=Math.cos(c),d=Math.sin(c);return this.set(a*m,a*d,-a*(m*u+d*p)+u+e,-o*d,o*m,-o*(-d*u+m*p)+p+i,0,0,1),this}scale(e,i){return sl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($h.makeScale(e,i)),this}rotate(e){return sl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($h.makeRotation(-e)),this}translate(e,i){return sl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($h.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),a=Math.sin(e);return this.set(i,-a,0,a,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,a=e.elements;for(let o=0;o<9;o++)if(i[o]!==a[o])return!1;return!0}fromArray(e,i=0){for(let a=0;a<9;a++)this.elements[a]=e[a+i];return this}toArray(e=[],i=0){const a=this.elements;return e[i]=a[0],e[i+1]=a[1],e[i+2]=a[2],e[i+3]=a[3],e[i+4]=a[4],e[i+5]=a[5],e[i+6]=a[6],e[i+7]=a[7],e[i+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Qm.prototype.isMatrix3=!0;let Ct=Qm;const $h=new Ct,P_=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),O_=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X2(){const s={enabled:!0,workingColorSpace:Df,spaces:{},convert:function(o,c,u){return this.enabled===!1||c===u||!c||!u||(this.spaces[c].transfer===mn&&(o.r=Lr(o.r),o.g=Lr(o.g),o.b=Lr(o.b)),this.spaces[c].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[c].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===mn&&(o.r=ll(o.r),o.g=ll(o.g),o.b=ll(o.b))),o},workingToColorSpace:function(o,c){return this.convert(o,this.workingColorSpace,c)},colorSpaceToWorking:function(o,c){return this.convert(o,c,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ps?Lf:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,c=this.workingColorSpace){return o.fromArray(this.spaces[c].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,c,u){return o.copy(this.spaces[c].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,c){return sl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(o,c)},toWorkingColorSpace:function(o,c){return sl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(o,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],a=[.3127,.329];return s.define({[Df]:{primaries:e,whitePoint:a,transfer:Lf,toXYZ:P_,fromXYZ:O_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ya},outputColorSpaceConfig:{drawingBufferColorSpace:ya}},[ya]:{primaries:e,whitePoint:a,transfer:mn,toXYZ:P_,fromXYZ:O_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ya}}}),s}const Jt=X2();function Lr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ll(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ko;class W2{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{ko===void 0&&(ko=Uf("canvas")),ko.width=e.width,ko.height=e.height;const o=ko.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),a=ko}return a.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Uf("canvas");i.width=e.width,i.height=e.height;const a=i.getContext("2d");a.drawImage(e,0,0,e.width,e.height);const o=a.getImageData(0,0,e.width,e.height),c=o.data;for(let u=0;u<c.length;u++)c[u]=Lr(c[u]/255)*255;return a.putImageData(o,0,0),i}else if(e.data){const i=e.data.slice(0);for(let a=0;a<i.length;a++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[a]=Math.floor(Lr(i[a]/255)*255):i[a]=Lr(i[a]);return{data:i,width:e.width,height:e.height}}else return St("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Y2=0;class Xm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Y2++}),this.uuid=gl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const a={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let u=0,p=o.length;u<p;u++)o[u].isDataTexture?c.push(ep(o[u].image)):c.push(ep(o[u]))}else c=ep(o);a.url=c}return i||(e.images[this.uuid]=a),a}}function ep(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?W2.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(St("Texture: Unable to serialize Texture."),{})}let q2=0;const tp=new ae;class Ci extends so{constructor(e=Ci.DEFAULT_IMAGE,i=Ci.DEFAULT_MAPPING,a=Cr,o=Cr,c=ni,u=eo,p=Oa,m=Ma,d=Ci.DEFAULT_ANISOTROPY,g=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q2++}),this.uuid=gl(),this.name="",this.source=new Xm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=a,this.wrapT=o,this.magFilter=c,this.minFilter=u,this.anisotropy=d,this.format=p,this.internalFormat=null,this.type=m,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(tp).x}get height(){return this.source.getSize(tp).y}get depth(){return this.source.getSize(tp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const a=e[i];if(a===void 0){St(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const o=this[i];if(o===void 0){St(`Texture.setValues(): property '${i}' does not exist.`);continue}o&&a&&o.isVector2&&a.isVector2||o&&a&&o.isVector3&&a.isVector3||o&&a&&o.isMatrix3&&a.isMatrix3?o.copy(a):this[i]=a}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),i||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $s:e.x=e.x-Math.floor(e.x);break;case Cr:e.x=e.x<0?0:1;break;case jp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $s:e.y=e.y-Math.floor(e.y);break;case Cr:e.y=e.y<0?0:1;break;case jp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ci.DEFAULT_IMAGE=null;Ci.DEFAULT_MAPPING=xx;Ci.DEFAULT_ANISOTROPY=1;const Jm=class Jm{constructor(e=0,i=0,a=0,o=1){this.x=e,this.y=i,this.z=a,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,a,o){return this.x=e,this.y=i,this.z=a,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,a=this.y,o=this.z,c=this.w,u=e.elements;return this.x=u[0]*i+u[4]*a+u[8]*o+u[12]*c,this.y=u[1]*i+u[5]*a+u[9]*o+u[13]*c,this.z=u[2]*i+u[6]*a+u[10]*o+u[14]*c,this.w=u[3]*i+u[7]*a+u[11]*o+u[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,a,o,c;const m=e.elements,d=m[0],g=m[4],v=m[8],_=m[1],y=m[5],M=m[9],R=m[2],S=m[6],x=m[10];if(Math.abs(g-_)<.01&&Math.abs(v-R)<.01&&Math.abs(M-S)<.01){if(Math.abs(g+_)<.1&&Math.abs(v+R)<.1&&Math.abs(M+S)<.1&&Math.abs(d+y+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const A=(d+1)/2,w=(y+1)/2,F=(x+1)/2,L=(g+_)/4,B=(v+R)/4,E=(M+S)/4;return A>w&&A>F?A<.01?(a=0,o=.707106781,c=.707106781):(a=Math.sqrt(A),o=L/a,c=B/a):w>F?w<.01?(a=.707106781,o=0,c=.707106781):(o=Math.sqrt(w),a=L/o,c=E/o):F<.01?(a=.707106781,o=.707106781,c=0):(c=Math.sqrt(F),a=B/c,o=E/c),this.set(a,o,c,i),this}let N=Math.sqrt((S-M)*(S-M)+(v-R)*(v-R)+(_-g)*(_-g));return Math.abs(N)<.001&&(N=1),this.x=(S-M)/N,this.y=(v-R)/N,this.z=(_-g)/N,this.w=Math.acos((d+y+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ht(this.x,e.x,i.x),this.y=Ht(this.y,e.y,i.y),this.z=Ht(this.z,e.z,i.z),this.w=Ht(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ht(this.x,e,i),this.y=Ht(this.y,e,i),this.z=Ht(this.z,e,i),this.w=Ht(this.w,e,i),this}clampLength(e,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Ht(a,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,a){return this.x=e.x+(i.x-e.x)*a,this.y=e.y+(i.y-e.y)*a,this.z=e.z+(i.z-e.z)*a,this.w=e.w+(i.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jm.prototype.isVector4=!0;let Bn=Jm;class j2 extends so{constructor(e=1,i=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=a.depth,this.scissor=new Bn(0,0,e,i),this.scissorTest=!1,this.viewport=new Bn(0,0,e,i),this.textures=[];const o={width:e,height:i,depth:a.depth},c=new Ci(o),u=a.count;for(let p=0;p<u;p++)this.textures[p]=c.clone(),this.textures[p].isRenderTargetTexture=!0,this.textures[p].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,a=1){if(this.width!==e||this.height!==i||this.depth!==a){this.width=e,this.height=i,this.depth=a;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=e,this.textures[o].image.height=i,this.textures[o].image.depth=a,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,a=e.textures.length;i<a;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const o=Object.assign({},e.textures[i].image);this.textures[i].source=new Xm(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ia extends j2{constructor(e=1,i=1,a={}){super(e,i,a),this.isWebGLRenderTarget=!0}}class Rx extends Ci{constructor(e=null,i=1,a=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:a,depth:o},this.magFilter=bi,this.minFilter=bi,this.wrapR=Cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Z2 extends Ci{constructor(e=null,i=1,a=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:a,depth:o},this.magFilter=bi,this.minFilter=bi,this.wrapR=Cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Hf=class Hf{constructor(e,i,a,o,c,u,p,m,d,g,v,_,y,M,R,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,a,o,c,u,p,m,d,g,v,_,y,M,R,S)}set(e,i,a,o,c,u,p,m,d,g,v,_,y,M,R,S){const x=this.elements;return x[0]=e,x[4]=i,x[8]=a,x[12]=o,x[1]=c,x[5]=u,x[9]=p,x[13]=m,x[2]=d,x[6]=g,x[10]=v,x[14]=_,x[3]=y,x[7]=M,x[11]=R,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hf().fromArray(this.elements)}copy(e){const i=this.elements,a=e.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],i[9]=a[9],i[10]=a[10],i[11]=a[11],i[12]=a[12],i[13]=a[13],i[14]=a[14],i[15]=a[15],this}copyPosition(e){const i=this.elements,a=e.elements;return i[12]=a[12],i[13]=a[13],i[14]=a[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,a){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),a.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(e,i,a){return this.set(e.x,i.x,a.x,0,e.y,i.y,a.y,0,e.z,i.z,a.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,a=e.elements,o=1/Xo.setFromMatrixColumn(e,0).length(),c=1/Xo.setFromMatrixColumn(e,1).length(),u=1/Xo.setFromMatrixColumn(e,2).length();return i[0]=a[0]*o,i[1]=a[1]*o,i[2]=a[2]*o,i[3]=0,i[4]=a[4]*c,i[5]=a[5]*c,i[6]=a[6]*c,i[7]=0,i[8]=a[8]*u,i[9]=a[9]*u,i[10]=a[10]*u,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,a=e.x,o=e.y,c=e.z,u=Math.cos(a),p=Math.sin(a),m=Math.cos(o),d=Math.sin(o),g=Math.cos(c),v=Math.sin(c);if(e.order==="XYZ"){const _=u*g,y=u*v,M=p*g,R=p*v;i[0]=m*g,i[4]=-m*v,i[8]=d,i[1]=y+M*d,i[5]=_-R*d,i[9]=-p*m,i[2]=R-_*d,i[6]=M+y*d,i[10]=u*m}else if(e.order==="YXZ"){const _=m*g,y=m*v,M=d*g,R=d*v;i[0]=_+R*p,i[4]=M*p-y,i[8]=u*d,i[1]=u*v,i[5]=u*g,i[9]=-p,i[2]=y*p-M,i[6]=R+_*p,i[10]=u*m}else if(e.order==="ZXY"){const _=m*g,y=m*v,M=d*g,R=d*v;i[0]=_-R*p,i[4]=-u*v,i[8]=M+y*p,i[1]=y+M*p,i[5]=u*g,i[9]=R-_*p,i[2]=-u*d,i[6]=p,i[10]=u*m}else if(e.order==="ZYX"){const _=u*g,y=u*v,M=p*g,R=p*v;i[0]=m*g,i[4]=M*d-y,i[8]=_*d+R,i[1]=m*v,i[5]=R*d+_,i[9]=y*d-M,i[2]=-d,i[6]=p*m,i[10]=u*m}else if(e.order==="YZX"){const _=u*m,y=u*d,M=p*m,R=p*d;i[0]=m*g,i[4]=R-_*v,i[8]=M*v+y,i[1]=v,i[5]=u*g,i[9]=-p*g,i[2]=-d*g,i[6]=y*v+M,i[10]=_-R*v}else if(e.order==="XZY"){const _=u*m,y=u*d,M=p*m,R=p*d;i[0]=m*g,i[4]=-v,i[8]=d*g,i[1]=_*v+R,i[5]=u*g,i[9]=y*v-M,i[2]=M*v-y,i[6]=p*g,i[10]=R*v+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(K2,e,Q2)}lookAt(e,i,a){const o=this.elements;return aa.subVectors(e,i),aa.lengthSq()===0&&(aa.z=1),aa.normalize(),ss.crossVectors(a,aa),ss.lengthSq()===0&&(Math.abs(a.z)===1?aa.x+=1e-4:aa.z+=1e-4,aa.normalize(),ss.crossVectors(a,aa)),ss.normalize(),Wu.crossVectors(aa,ss),o[0]=ss.x,o[4]=Wu.x,o[8]=aa.x,o[1]=ss.y,o[5]=Wu.y,o[9]=aa.y,o[2]=ss.z,o[6]=Wu.z,o[10]=aa.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const a=e.elements,o=i.elements,c=this.elements,u=a[0],p=a[4],m=a[8],d=a[12],g=a[1],v=a[5],_=a[9],y=a[13],M=a[2],R=a[6],S=a[10],x=a[14],N=a[3],A=a[7],w=a[11],F=a[15],L=o[0],B=o[4],E=o[8],I=o[12],Y=o[1],k=o[5],X=o[9],ne=o[13],le=o[2],Q=o[6],C=o[10],z=o[14],Z=o[3],H=o[7],K=o[11],P=o[15];return c[0]=u*L+p*Y+m*le+d*Z,c[4]=u*B+p*k+m*Q+d*H,c[8]=u*E+p*X+m*C+d*K,c[12]=u*I+p*ne+m*z+d*P,c[1]=g*L+v*Y+_*le+y*Z,c[5]=g*B+v*k+_*Q+y*H,c[9]=g*E+v*X+_*C+y*K,c[13]=g*I+v*ne+_*z+y*P,c[2]=M*L+R*Y+S*le+x*Z,c[6]=M*B+R*k+S*Q+x*H,c[10]=M*E+R*X+S*C+x*K,c[14]=M*I+R*ne+S*z+x*P,c[3]=N*L+A*Y+w*le+F*Z,c[7]=N*B+A*k+w*Q+F*H,c[11]=N*E+A*X+w*C+F*K,c[15]=N*I+A*ne+w*z+F*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],a=e[4],o=e[8],c=e[12],u=e[1],p=e[5],m=e[9],d=e[13],g=e[2],v=e[6],_=e[10],y=e[14],M=e[3],R=e[7],S=e[11],x=e[15],N=m*y-d*_,A=p*y-d*v,w=p*_-m*v,F=u*y-d*g,L=u*_-m*g,B=u*v-p*g;return i*(R*N-S*A+x*w)-a*(M*N-S*F+x*L)+o*(M*A-R*F+x*B)-c*(M*w-R*L+S*B)}determinantAffine(){const e=this.elements,i=e[0],a=e[4],o=e[8],c=e[1],u=e[5],p=e[9],m=e[2],d=e[6],g=e[10];return i*(u*g-p*d)-a*(c*g-p*m)+o*(c*d-u*m)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,a){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=i,o[14]=a),this}invert(){const e=this.elements,i=e[0],a=e[1],o=e[2],c=e[3],u=e[4],p=e[5],m=e[6],d=e[7],g=e[8],v=e[9],_=e[10],y=e[11],M=e[12],R=e[13],S=e[14],x=e[15],N=i*p-a*u,A=i*m-o*u,w=i*d-c*u,F=a*m-o*p,L=a*d-c*p,B=o*d-c*m,E=g*R-v*M,I=g*S-_*M,Y=g*x-y*M,k=v*S-_*R,X=v*x-y*R,ne=_*x-y*S,le=N*ne-A*X+w*k+F*Y-L*I+B*E;if(le===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Q=1/le;return e[0]=(p*ne-m*X+d*k)*Q,e[1]=(o*X-a*ne-c*k)*Q,e[2]=(R*B-S*L+x*F)*Q,e[3]=(_*L-v*B-y*F)*Q,e[4]=(m*Y-u*ne-d*I)*Q,e[5]=(i*ne-o*Y+c*I)*Q,e[6]=(S*w-M*B-x*A)*Q,e[7]=(g*B-_*w+y*A)*Q,e[8]=(u*X-p*Y+d*E)*Q,e[9]=(a*Y-i*X-c*E)*Q,e[10]=(M*L-R*w+x*N)*Q,e[11]=(v*w-g*L-y*N)*Q,e[12]=(p*I-u*k-m*E)*Q,e[13]=(i*k-a*I+o*E)*Q,e[14]=(R*A-M*F-S*N)*Q,e[15]=(g*F-v*A+_*N)*Q,this}scale(e){const i=this.elements,a=e.x,o=e.y,c=e.z;return i[0]*=a,i[4]*=o,i[8]*=c,i[1]*=a,i[5]*=o,i[9]*=c,i[2]*=a,i[6]*=o,i[10]*=c,i[3]*=a,i[7]*=o,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,a,o))}makeTranslation(e,i,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,a,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,i,-a,0,0,a,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),a=Math.sin(e);return this.set(i,0,a,0,0,1,0,0,-a,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),a=Math.sin(e);return this.set(i,-a,0,0,a,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const a=Math.cos(i),o=Math.sin(i),c=1-a,u=e.x,p=e.y,m=e.z,d=c*u,g=c*p;return this.set(d*u+a,d*p-o*m,d*m+o*p,0,d*p+o*m,g*p+a,g*m-o*u,0,d*m-o*p,g*m+o*u,c*m*m+a,0,0,0,0,1),this}makeScale(e,i,a){return this.set(e,0,0,0,0,i,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,i,a,o,c,u){return this.set(1,a,c,0,e,1,u,0,i,o,1,0,0,0,0,1),this}compose(e,i,a){const o=this.elements,c=i._x,u=i._y,p=i._z,m=i._w,d=c+c,g=u+u,v=p+p,_=c*d,y=c*g,M=c*v,R=u*g,S=u*v,x=p*v,N=m*d,A=m*g,w=m*v,F=a.x,L=a.y,B=a.z;return o[0]=(1-(R+x))*F,o[1]=(y+w)*F,o[2]=(M-A)*F,o[3]=0,o[4]=(y-w)*L,o[5]=(1-(_+x))*L,o[6]=(S+N)*L,o[7]=0,o[8]=(M+A)*B,o[9]=(S-N)*B,o[10]=(1-(_+R))*B,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,i,a){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const c=this.determinantAffine();if(c===0)return a.set(1,1,1),i.identity(),this;let u=Xo.set(o[0],o[1],o[2]).length();const p=Xo.set(o[4],o[5],o[6]).length(),m=Xo.set(o[8],o[9],o[10]).length();c<0&&(u=-u),Na.copy(this);const d=1/u,g=1/p,v=1/m;return Na.elements[0]*=d,Na.elements[1]*=d,Na.elements[2]*=d,Na.elements[4]*=g,Na.elements[5]*=g,Na.elements[6]*=g,Na.elements[8]*=v,Na.elements[9]*=v,Na.elements[10]*=v,i.setFromRotationMatrix(Na),a.x=u,a.y=p,a.z=m,this}makePerspective(e,i,a,o,c,u,p=Ja,m=!1){const d=this.elements,g=2*c/(i-e),v=2*c/(a-o),_=(i+e)/(i-e),y=(a+o)/(a-o);let M,R;if(m)M=c/(u-c),R=u*c/(u-c);else if(p===Ja)M=-(u+c)/(u-c),R=-2*u*c/(u-c);else if(p===Nf)M=-u/(u-c),R=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+p);return d[0]=g,d[4]=0,d[8]=_,d[12]=0,d[1]=0,d[5]=v,d[9]=y,d[13]=0,d[2]=0,d[6]=0,d[10]=M,d[14]=R,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,i,a,o,c,u,p=Ja,m=!1){const d=this.elements,g=2/(i-e),v=2/(a-o),_=-(i+e)/(i-e),y=-(a+o)/(a-o);let M,R;if(m)M=1/(u-c),R=u/(u-c);else if(p===Ja)M=-2/(u-c),R=-(u+c)/(u-c);else if(p===Nf)M=-1/(u-c),R=-c/(u-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+p);return d[0]=g,d[4]=0,d[8]=0,d[12]=_,d[1]=0,d[5]=v,d[9]=0,d[13]=y,d[2]=0,d[6]=0,d[10]=M,d[14]=R,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const i=this.elements,a=e.elements;for(let o=0;o<16;o++)if(i[o]!==a[o])return!1;return!0}fromArray(e,i=0){for(let a=0;a<16;a++)this.elements[a]=e[a+i];return this}toArray(e=[],i=0){const a=this.elements;return e[i]=a[0],e[i+1]=a[1],e[i+2]=a[2],e[i+3]=a[3],e[i+4]=a[4],e[i+5]=a[5],e[i+6]=a[6],e[i+7]=a[7],e[i+8]=a[8],e[i+9]=a[9],e[i+10]=a[10],e[i+11]=a[11],e[i+12]=a[12],e[i+13]=a[13],e[i+14]=a[14],e[i+15]=a[15],e}};Hf.prototype.isMatrix4=!0;let Hn=Hf;const Xo=new ae,Na=new Hn,K2=new ae(0,0,0),Q2=new ae(1,1,1),ss=new ae,Wu=new ae,aa=new ae,I_=new Hn,F_=new _l;class ro{constructor(e=0,i=0,a=0,o=ro.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=a,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,a,o=this._order){return this._x=e,this._y=i,this._z=a,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,a=!0){const o=e.elements,c=o[0],u=o[4],p=o[8],m=o[1],d=o[5],g=o[9],v=o[2],_=o[6],y=o[10];switch(i){case"XYZ":this._y=Math.asin(Ht(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,y),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(_,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(p,y),this._z=Math.atan2(m,d)):(this._y=Math.atan2(-v,c),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,y),this._z=Math.atan2(-u,d)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Ht(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,y),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-u,d));break;case"YZX":this._z=Math.asin(Ht(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-g,d),this._y=Math.atan2(-v,c)):(this._x=0,this._y=Math.atan2(p,y));break;case"XZY":this._z=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(_,d),this._y=Math.atan2(p,c)):(this._x=Math.atan2(-g,y),this._y=0);break;default:St("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,a){return I_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(I_,i,a)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return F_.setFromEuler(this),this.setFromQuaternion(F_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ro.DEFAULT_ORDER="XYZ";class Cx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let J2=0;const z_=new ae,Wo=new _l,Er=new Hn,Yu=new ae,hc=new ae,$2=new ae,eS=new _l,B_=new ae(1,0,0),H_=new ae(0,1,0),G_=new ae(0,0,1),V_={type:"added"},tS={type:"removed"},Yo={type:"childadded",child:null},np={type:"childremoved",child:null};class qi extends so{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J2++}),this.uuid=gl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qi.DEFAULT_UP.clone();const e=new ae,i=new ro,a=new _l,o=new ae(1,1,1);function c(){a.setFromEuler(i,!1)}function u(){i.setFromQuaternion(a,void 0,!1)}i._onChange(c),a._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Hn},normalMatrix:{value:new Ct}}),this.matrix=new Hn,this.matrixWorld=new Hn,this.matrixAutoUpdate=qi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Wo.setFromAxisAngle(e,i),this.quaternion.multiply(Wo),this}rotateOnWorldAxis(e,i){return Wo.setFromAxisAngle(e,i),this.quaternion.premultiply(Wo),this}rotateX(e){return this.rotateOnAxis(B_,e)}rotateY(e){return this.rotateOnAxis(H_,e)}rotateZ(e){return this.rotateOnAxis(G_,e)}translateOnAxis(e,i){return z_.copy(e).applyQuaternion(this.quaternion),this.position.add(z_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(B_,e)}translateY(e){return this.translateOnAxis(H_,e)}translateZ(e){return this.translateOnAxis(G_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Er.copy(this.matrixWorld).invert())}lookAt(e,i,a){e.isVector3?Yu.copy(e):Yu.set(e,i,a);const o=this.parent;this.updateWorldMatrix(!0,!1),hc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Er.lookAt(hc,Yu,this.up):Er.lookAt(Yu,hc,this.up),this.quaternion.setFromRotationMatrix(Er),o&&(Er.extractRotation(o.matrixWorld),Wo.setFromRotationMatrix(Er),this.quaternion.premultiply(Wo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?($t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(V_),Yo.child=e,this.dispatchEvent(Yo),Yo.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(tS),np.child=e,this.dispatchEvent(np),np.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Er.multiply(e.parent.matrixWorld)),e.applyMatrix4(Er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(V_),Yo.child=e,this.dispatchEvent(Yo),Yo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let a=0,o=this.children.length;a<o;a++){const u=this.children[a].getObjectByProperty(e,i);if(u!==void 0)return u}}getObjectsByProperty(e,i,a=[]){this[e]===i&&a.push(this);const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].getObjectsByProperty(e,i,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hc,e,$2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hc,eS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let a=0,o=i.length;a<o;a++)i[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let a=0,o=i.length;a<o;a++)i[a].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,a=e.y,o=e.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*a-c[8]*o,c[13]+=a-c[1]*i-c[5]*a-c[9]*o,c[14]+=o-c[2]*i-c[6]*a-c[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let a=0,o=i.length;a<o;a++)i[a].updateMatrixWorld(e)}updateWorldMatrix(e,i,a=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),i===!0){const c=this.children;for(let u=0,p=c.length;u<p;u++)c[u].updateWorldMatrix(!1,!0,a)}}toJSON(e){const i=e===void 0||typeof e=="string",a={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),this.static!==!1&&(o.static=this.static),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(p=>({...p,boundingBox:p.boundingBox?p.boundingBox.toJSON():void 0,boundingSphere:p.boundingSphere?p.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(p=>({...p})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function c(p,m){return p[m.uuid]===void 0&&(p[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(e.geometries,this.geometry);const p=this.geometry.parameters;if(p!==void 0&&p.shapes!==void 0){const m=p.shapes;if(Array.isArray(m))for(let d=0,g=m.length;d<g;d++){const v=m[d];c(e.shapes,v)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const p=[];for(let m=0,d=this.material.length;m<d;m++)p.push(c(e.materials,this.material[m]));o.material=p}else o.material=c(e.materials,this.material);if(this.children.length>0){o.children=[];for(let p=0;p<this.children.length;p++)o.children.push(this.children[p].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let p=0;p<this.animations.length;p++){const m=this.animations[p];o.animations.push(c(e.animations,m))}}if(i){const p=u(e.geometries),m=u(e.materials),d=u(e.textures),g=u(e.images),v=u(e.shapes),_=u(e.skeletons),y=u(e.animations),M=u(e.nodes);p.length>0&&(a.geometries=p),m.length>0&&(a.materials=m),d.length>0&&(a.textures=d),g.length>0&&(a.images=g),v.length>0&&(a.shapes=v),_.length>0&&(a.skeletons=_),y.length>0&&(a.animations=y),M.length>0&&(a.nodes=M)}return a.object=o,a;function u(p){const m=[];for(const d in p){const g=p[d];delete g.metadata,m.push(g)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let a=0;a<e.children.length;a++){const o=e.children[a];this.add(o.clone())}return this}}qi.DEFAULT_UP=new ae(0,1,0);qi.DEFAULT_MATRIX_AUTO_UPDATE=!0;qi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Wi extends qi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nS={type:"move"};class ip{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const a of e.hand.values())this._getHandJoint(i,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,a){let o=null,c=null,u=null;const p=this._targetRay,m=this._grip,d=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(d&&e.hand){u=!0;for(const R of e.hand.values()){const S=i.getJointPose(R,a),x=this._getHandJoint(d,R);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const g=d.joints["index-finger-tip"],v=d.joints["thumb-tip"],_=g.position.distanceTo(v.position),y=.02,M=.005;d.inputState.pinching&&_>y+M?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&_<=y-M&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,a),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));p!==null&&(o=i.getPose(e.targetRaySpace,a),o===null&&c!==null&&(o=c),o!==null&&(p.matrix.fromArray(o.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,o.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(o.linearVelocity)):p.hasLinearVelocity=!1,o.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(o.angularVelocity)):p.hasAngularVelocity=!1,this.dispatchEvent(nS)))}return p!==null&&(p.visible=o!==null),m!==null&&(m.visible=c!==null),d!==null&&(d.visible=u!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const a=new Wi;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[i.jointName]=a,e.add(a)}return e.joints[i.jointName]}}const Dx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},qu={h:0,s:0,l:0};function ap(s,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?s+(e-s)*6*i:i<1/2?e:i<2/3?s+(e-s)*6*(2/3-i):s}class Gt{constructor(e,i,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,a)}set(e,i,a){if(i===void 0&&a===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,i,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ya){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Jt.colorSpaceToWorking(this,i),this}setRGB(e,i,a,o=Jt.workingColorSpace){return this.r=e,this.g=i,this.b=a,Jt.colorSpaceToWorking(this,o),this}setHSL(e,i,a,o=Jt.workingColorSpace){if(e=km(e,1),i=Ht(i,0,1),a=Ht(a,0,1),i===0)this.r=this.g=this.b=a;else{const c=a<=.5?a*(1+i):a+i-a*i,u=2*a-c;this.r=ap(u,c,e+1/3),this.g=ap(u,c,e),this.b=ap(u,c,e-1/3)}return Jt.colorSpaceToWorking(this,o),this}setStyle(e,i=ya){function a(c){c!==void 0&&parseFloat(c)<1&&St("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const u=o[1],p=o[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return a(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return a(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return a(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:St("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=o[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(u===6)return this.setHex(parseInt(c,16),i);St("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ya){const a=Dx[e.toLowerCase()];return a!==void 0?this.setHex(a,i):St("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}copyLinearToSRGB(e){return this.r=ll(e.r),this.g=ll(e.g),this.b=ll(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ya){return Jt.workingToColorSpace(Ri.copy(this),e),Math.round(Ht(Ri.r*255,0,255))*65536+Math.round(Ht(Ri.g*255,0,255))*256+Math.round(Ht(Ri.b*255,0,255))}getHexString(e=ya){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Jt.workingColorSpace){Jt.workingToColorSpace(Ri.copy(this),i);const a=Ri.r,o=Ri.g,c=Ri.b,u=Math.max(a,o,c),p=Math.min(a,o,c);let m,d;const g=(p+u)/2;if(p===u)m=0,d=0;else{const v=u-p;switch(d=g<=.5?v/(u+p):v/(2-u-p),u){case a:m=(o-c)/v+(o<c?6:0);break;case o:m=(c-a)/v+2;break;case c:m=(a-o)/v+4;break}m/=6}return e.h=m,e.s=d,e.l=g,e}getRGB(e,i=Jt.workingColorSpace){return Jt.workingToColorSpace(Ri.copy(this),i),e.r=Ri.r,e.g=Ri.g,e.b=Ri.b,e}getStyle(e=ya){Jt.workingToColorSpace(Ri.copy(this),e);const i=Ri.r,a=Ri.g,o=Ri.b;return e!==ya?`color(${e} ${i.toFixed(3)} ${a.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(a*255)},${Math.round(o*255)})`}offsetHSL(e,i,a){return this.getHSL(os),this.setHSL(os.h+e,os.s+i,os.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,a){return this.r=e.r+(i.r-e.r)*a,this.g=e.g+(i.g-e.g)*a,this.b=e.b+(i.b-e.b)*a,this}lerpHSL(e,i){this.getHSL(os),e.getHSL(qu);const a=Tc(os.h,qu.h,i),o=Tc(os.s,qu.s,i),c=Tc(os.l,qu.l,i);return this.setHSL(a,o,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,a=this.g,o=this.b,c=e.elements;return this.r=c[0]*i+c[3]*a+c[6]*o,this.g=c[1]*i+c[4]*a+c[7]*o,this.b=c[2]*i+c[5]*a+c[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ri=new Gt;Gt.NAMES=Dx;class Wm{constructor(e,i=1,a=1e3){this.isFog=!0,this.name="",this.color=new Gt(e),this.near=i,this.far=a}clone(){return new Wm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class iS extends qi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ro,this.environmentIntensity=1,this.environmentRotation=new ro,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Ua=new ae,Tr=new ae,rp=new ae,Ar=new ae,qo=new ae,jo=new ae,k_=new ae,sp=new ae,op=new ae,lp=new ae,cp=new Bn,up=new Bn,fp=new Bn;class Ea{constructor(e=new ae,i=new ae,a=new ae){this.a=e,this.b=i,this.c=a}static getNormal(e,i,a,o){o.subVectors(a,i),Ua.subVectors(e,i),o.cross(Ua);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(e,i,a,o,c){Ua.subVectors(o,i),Tr.subVectors(a,i),rp.subVectors(e,i);const u=Ua.dot(Ua),p=Ua.dot(Tr),m=Ua.dot(rp),d=Tr.dot(Tr),g=Tr.dot(rp),v=u*d-p*p;if(v===0)return c.set(0,0,0),null;const _=1/v,y=(d*m-p*g)*_,M=(u*g-p*m)*_;return c.set(1-y-M,M,y)}static containsPoint(e,i,a,o){return this.getBarycoord(e,i,a,o,Ar)===null?!1:Ar.x>=0&&Ar.y>=0&&Ar.x+Ar.y<=1}static getInterpolation(e,i,a,o,c,u,p,m){return this.getBarycoord(e,i,a,o,Ar)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,Ar.x),m.addScaledVector(u,Ar.y),m.addScaledVector(p,Ar.z),m)}static getInterpolatedAttribute(e,i,a,o,c,u){return cp.setScalar(0),up.setScalar(0),fp.setScalar(0),cp.fromBufferAttribute(e,i),up.fromBufferAttribute(e,a),fp.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(cp,c.x),u.addScaledVector(up,c.y),u.addScaledVector(fp,c.z),u}static isFrontFacing(e,i,a,o){return Ua.subVectors(a,i),Tr.subVectors(e,i),Ua.cross(Tr).dot(o)<0}set(e,i,a){return this.a.copy(e),this.b.copy(i),this.c.copy(a),this}setFromPointsAndIndices(e,i,a,o){return this.a.copy(e[i]),this.b.copy(e[a]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,i,a,o){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ua.subVectors(this.c,this.b),Tr.subVectors(this.a,this.b),Ua.cross(Tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ea.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ea.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,a,o,c){return Ea.getInterpolation(e,this.a,this.b,this.c,i,a,o,c)}containsPoint(e){return Ea.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ea.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const a=this.a,o=this.b,c=this.c;let u,p;qo.subVectors(o,a),jo.subVectors(c,a),sp.subVectors(e,a);const m=qo.dot(sp),d=jo.dot(sp);if(m<=0&&d<=0)return i.copy(a);op.subVectors(e,o);const g=qo.dot(op),v=jo.dot(op);if(g>=0&&v<=g)return i.copy(o);const _=m*v-g*d;if(_<=0&&m>=0&&g<=0)return u=m/(m-g),i.copy(a).addScaledVector(qo,u);lp.subVectors(e,c);const y=qo.dot(lp),M=jo.dot(lp);if(M>=0&&y<=M)return i.copy(c);const R=y*d-m*M;if(R<=0&&d>=0&&M<=0)return p=d/(d-M),i.copy(a).addScaledVector(jo,p);const S=g*M-y*v;if(S<=0&&v-g>=0&&y-M>=0)return k_.subVectors(c,o),p=(v-g)/(v-g+(y-M)),i.copy(o).addScaledVector(k_,p);const x=1/(S+R+_);return u=R*x,p=_*x,i.copy(a).addScaledVector(qo,u).addScaledVector(jo,p)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Uc{constructor(e=new ae(1/0,1/0,1/0),i=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,a=e.length;i<a;i+=3)this.expandByPoint(Pa.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,a=e.count;i<a;i++)this.expandByPoint(Pa.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,a=e.length;i<a;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const a=Pa.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const a=e.geometry;if(a!==void 0){const c=a.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let u=0,p=c.count;u<p;u++)e.isMesh===!0?e.getVertexPosition(u,Pa):Pa.fromBufferAttribute(c,u),Pa.applyMatrix4(e.matrixWorld),this.expandByPoint(Pa);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ju.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),ju.copy(a.boundingBox)),ju.applyMatrix4(e.matrixWorld),this.union(ju)}const o=e.children;for(let c=0,u=o.length;c<u;c++)this.expandByObject(o[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pa),Pa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,a;return e.normal.x>0?(i=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),i<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pc),Zu.subVectors(this.max,pc),Zo.subVectors(e.a,pc),Ko.subVectors(e.b,pc),Qo.subVectors(e.c,pc),ls.subVectors(Ko,Zo),cs.subVectors(Qo,Ko),Ys.subVectors(Zo,Qo);let i=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ys.z,Ys.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ys.z,0,-Ys.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ys.y,Ys.x,0];return!dp(i,Zo,Ko,Qo,Zu)||(i=[1,0,0,0,1,0,0,0,1],!dp(i,Zo,Ko,Qo,Zu))?!1:(Ku.crossVectors(ls,cs),i=[Ku.x,Ku.y,Ku.z],dp(i,Zo,Ko,Qo,Zu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const wr=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],Pa=new ae,ju=new Uc,Zo=new ae,Ko=new ae,Qo=new ae,ls=new ae,cs=new ae,Ys=new ae,pc=new ae,Zu=new ae,Ku=new ae,qs=new ae;function dp(s,e,i,a,o){for(let c=0,u=s.length-3;c<=u;c+=3){qs.fromArray(s,c);const p=o.x*Math.abs(qs.x)+o.y*Math.abs(qs.y)+o.z*Math.abs(qs.z),m=e.dot(qs),d=i.dot(qs),g=a.dot(qs);if(Math.max(-Math.max(m,d,g),Math.min(m,d,g))>p)return!1}return!0}const ti=new ae,Qu=new Ft;let aS=0;class ji extends so{constructor(e,i,a=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:aS++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=a,this.usage=w_,this.updateRanges=[],this.gpuType=Qa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,a){e*=this.itemSize,a*=i.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[e+o]=i.array[a+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,a=this.count;i<a;i++)Qu.fromBufferAttribute(this,i),Qu.applyMatrix3(e),this.setXY(i,Qu.x,Qu.y);else if(this.itemSize===3)for(let i=0,a=this.count;i<a;i++)ti.fromBufferAttribute(this,i),ti.applyMatrix3(e),this.setXYZ(i,ti.x,ti.y,ti.z);return this}applyMatrix4(e){for(let i=0,a=this.count;i<a;i++)ti.fromBufferAttribute(this,i),ti.applyMatrix4(e),this.setXYZ(i,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let i=0,a=this.count;i<a;i++)ti.fromBufferAttribute(this,i),ti.applyNormalMatrix(e),this.setXYZ(i,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let i=0,a=this.count;i<a;i++)ti.fromBufferAttribute(this,i),ti.transformDirection(e),this.setXYZ(i,ti.x,ti.y,ti.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let a=this.array[e*this.itemSize+i];return this.normalized&&(a=al(a,this.array)),a}setComponent(e,i,a){return this.normalized&&(a=Oi(a,this.array)),this.array[e*this.itemSize+i]=a,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=al(i,this.array)),i}setX(e,i){return this.normalized&&(i=Oi(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=al(i,this.array)),i}setY(e,i){return this.normalized&&(i=Oi(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=al(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Oi(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=al(i,this.array)),i}setW(e,i){return this.normalized&&(i=Oi(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,a){return e*=this.itemSize,this.normalized&&(i=Oi(i,this.array),a=Oi(a,this.array)),this.array[e+0]=i,this.array[e+1]=a,this}setXYZ(e,i,a,o){return e*=this.itemSize,this.normalized&&(i=Oi(i,this.array),a=Oi(a,this.array),o=Oi(o,this.array)),this.array[e+0]=i,this.array[e+1]=a,this.array[e+2]=o,this}setXYZW(e,i,a,o,c){return e*=this.itemSize,this.normalized&&(i=Oi(i,this.array),a=Oi(a,this.array),o=Oi(o,this.array),c=Oi(c,this.array)),this.array[e+0]=i,this.array[e+1]=a,this.array[e+2]=o,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==w_&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Lx extends ji{constructor(e,i,a){super(new Uint16Array(e),i,a)}}class Nx extends ji{constructor(e,i,a){super(new Uint32Array(e),i,a)}}class Di extends ji{constructor(e,i,a){super(new Float32Array(e),i,a)}}const rS=new Uc,mc=new ae,hp=new ae;class Vf{constructor(e=new ae,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const a=this.center;i!==void 0?a.copy(i):rS.setFromPoints(e).getCenter(a);let o=0;for(let c=0,u=e.length;c<u;c++)o=Math.max(o,a.distanceToSquared(e[c]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const a=this.center.distanceToSquared(e);return i.copy(e),a>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mc.subVectors(e,this.center);const i=mc.lengthSq();if(i>this.radius*this.radius){const a=Math.sqrt(i),o=(a-this.radius)*.5;this.center.addScaledVector(mc,o/a),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mc.copy(e.center).add(hp)),this.expandByPoint(mc.copy(e.center).sub(hp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let sS=0;const xa=new Hn,pp=new qi,Jo=new ae,ra=new Uc,gc=new Uc,hi=new ae;class pi extends so{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sS++}),this.uuid=gl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(E2(e)?Nx:Lx)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,a=0){this.groups.push({start:e,count:i,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const c=new Ct().getNormalMatrix(e);a.applyNormalMatrix(c),a.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xa.makeRotationFromQuaternion(e),this.applyMatrix4(xa),this}rotateX(e){return xa.makeRotationX(e),this.applyMatrix4(xa),this}rotateY(e){return xa.makeRotationY(e),this.applyMatrix4(xa),this}rotateZ(e){return xa.makeRotationZ(e),this.applyMatrix4(xa),this}translate(e,i,a){return xa.makeTranslation(e,i,a),this.applyMatrix4(xa),this}scale(e,i,a){return xa.makeScale(e,i,a),this.applyMatrix4(xa),this}lookAt(e){return pp.lookAt(e),pp.updateMatrix(),this.applyMatrix4(pp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jo).negate(),this.translate(Jo.x,Jo.y,Jo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const a=[];for(let o=0,c=e.length;o<c;o++){const u=e[o];a.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Di(a,3))}else{const a=Math.min(e.length,i.count);for(let o=0;o<a;o++){const c=e[o];i.setXYZ(o,c.x,c.y,c.z||0)}e.length>i.count&&St("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Uc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let a=0,o=i.length;a<o;a++){const c=i[a];ra.setFromBufferAttribute(c),this.morphTargetsRelative?(hi.addVectors(this.boundingBox.min,ra.min),this.boundingBox.expandByPoint(hi),hi.addVectors(this.boundingBox.max,ra.max),this.boundingBox.expandByPoint(hi)):(this.boundingBox.expandByPoint(ra.min),this.boundingBox.expandByPoint(ra.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vf);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ae,1/0);return}if(e){const a=this.boundingSphere.center;if(ra.setFromBufferAttribute(e),i)for(let c=0,u=i.length;c<u;c++){const p=i[c];gc.setFromBufferAttribute(p),this.morphTargetsRelative?(hi.addVectors(ra.min,gc.min),ra.expandByPoint(hi),hi.addVectors(ra.max,gc.max),ra.expandByPoint(hi)):(ra.expandByPoint(gc.min),ra.expandByPoint(gc.max))}ra.getCenter(a);let o=0;for(let c=0,u=e.count;c<u;c++)hi.fromBufferAttribute(e,c),o=Math.max(o,a.distanceToSquared(hi));if(i)for(let c=0,u=i.length;c<u;c++){const p=i[c],m=this.morphTargetsRelative;for(let d=0,g=p.count;d<g;d++)hi.fromBufferAttribute(p,d),m&&(Jo.fromBufferAttribute(e,d),hi.add(Jo)),o=Math.max(o,a.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=i.position,o=i.normal,c=i.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==a.count)&&(u=new ji(new Float32Array(4*a.count),4),this.setAttribute("tangent",u));const p=[],m=[];for(let E=0;E<a.count;E++)p[E]=new ae,m[E]=new ae;const d=new ae,g=new ae,v=new ae,_=new Ft,y=new Ft,M=new Ft,R=new ae,S=new ae;function x(E,I,Y){d.fromBufferAttribute(a,E),g.fromBufferAttribute(a,I),v.fromBufferAttribute(a,Y),_.fromBufferAttribute(c,E),y.fromBufferAttribute(c,I),M.fromBufferAttribute(c,Y),g.sub(d),v.sub(d),y.sub(_),M.sub(_);const k=1/(y.x*M.y-M.x*y.y);isFinite(k)&&(R.copy(g).multiplyScalar(M.y).addScaledVector(v,-y.y).multiplyScalar(k),S.copy(v).multiplyScalar(y.x).addScaledVector(g,-M.x).multiplyScalar(k),p[E].add(R),p[I].add(R),p[Y].add(R),m[E].add(S),m[I].add(S),m[Y].add(S))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let E=0,I=N.length;E<I;++E){const Y=N[E],k=Y.start,X=Y.count;for(let ne=k,le=k+X;ne<le;ne+=3)x(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}const A=new ae,w=new ae,F=new ae,L=new ae;function B(E){F.fromBufferAttribute(o,E),L.copy(F);const I=p[E];A.copy(I),A.sub(F.multiplyScalar(F.dot(I))).normalize(),w.crossVectors(L,I);const k=w.dot(m[E])<0?-1:1;u.setXYZW(E,A.x,A.y,A.z,k)}for(let E=0,I=N.length;E<I;++E){const Y=N[E],k=Y.start,X=Y.count;for(let ne=k,le=k+X;ne<le;ne+=3)B(e.getX(ne+0)),B(e.getX(ne+1)),B(e.getX(ne+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==i.count)a=new ji(new Float32Array(i.count*3),3),this.setAttribute("normal",a);else for(let _=0,y=a.count;_<y;_++)a.setXYZ(_,0,0,0);const o=new ae,c=new ae,u=new ae,p=new ae,m=new ae,d=new ae,g=new ae,v=new ae;if(e)for(let _=0,y=e.count;_<y;_+=3){const M=e.getX(_+0),R=e.getX(_+1),S=e.getX(_+2);o.fromBufferAttribute(i,M),c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,S),g.subVectors(u,c),v.subVectors(o,c),g.cross(v),p.fromBufferAttribute(a,M),m.fromBufferAttribute(a,R),d.fromBufferAttribute(a,S),p.add(g),m.add(g),d.add(g),a.setXYZ(M,p.x,p.y,p.z),a.setXYZ(R,m.x,m.y,m.z),a.setXYZ(S,d.x,d.y,d.z)}else for(let _=0,y=i.count;_<y;_+=3)o.fromBufferAttribute(i,_+0),c.fromBufferAttribute(i,_+1),u.fromBufferAttribute(i,_+2),g.subVectors(u,c),v.subVectors(o,c),g.cross(v),a.setXYZ(_+0,g.x,g.y,g.z),a.setXYZ(_+1,g.x,g.y,g.z),a.setXYZ(_+2,g.x,g.y,g.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,a=e.count;i<a;i++)hi.fromBufferAttribute(e,i),hi.normalize(),e.setXYZ(i,hi.x,hi.y,hi.z)}toNonIndexed(){function e(p,m){const d=p.array,g=p.itemSize,v=p.normalized,_=new d.constructor(m.length*g);let y=0,M=0;for(let R=0,S=m.length;R<S;R++){p.isInterleavedBufferAttribute?y=m[R]*p.data.stride+p.offset:y=m[R]*g;for(let x=0;x<g;x++)_[M++]=d[y++]}return new ji(_,g,v)}if(this.index===null)return St("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new pi,a=this.index.array,o=this.attributes;for(const p in o){const m=o[p],d=e(m,a);i.setAttribute(p,d)}const c=this.morphAttributes;for(const p in c){const m=[],d=c[p];for(let g=0,v=d.length;g<v;g++){const _=d[g],y=e(_,a);m.push(y)}i.morphAttributes[p]=m}i.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let p=0,m=u.length;p<m;p++){const d=u[p];i.addGroup(d.start,d.count,d.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const d in m)m[d]!==void 0&&(e[d]=m[d]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const a=this.attributes;for(const m in a){const d=a[m];e.data.attributes[m]=d.toJSON(e.data)}const o={};let c=!1;for(const m in this.morphAttributes){const d=this.morphAttributes[m],g=[];for(let v=0,_=d.length;v<_;v++){const y=d[v];g.push(y.toJSON(e.data))}g.length>0&&(o[m]=g,c=!0)}c&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const p=this.boundingSphere;return p!==null&&(e.data.boundingSphere=p.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const a=e.index;a!==null&&this.setIndex(a.clone());const o=e.attributes;for(const d in o){const g=o[d];this.setAttribute(d,g.clone(i))}const c=e.morphAttributes;for(const d in c){const g=[],v=c[d];for(let _=0,y=v.length;_<y;_++)g.push(v[_].clone(i));this.morphAttributes[d]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let d=0,g=u.length;d<g;d++){const v=u[d];this.addGroup(v.start,v.count,v.materialIndex)}const p=e.boundingBox;p!==null&&(this.boundingBox=p.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let oS=0;class Pc extends so{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oS++}),this.uuid=gl(),this.name="",this.type="Material",this.blending=rl,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bp,this.blendDst=Hp,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=fl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=A_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const a=e[i];if(a===void 0){St(`Material: parameter '${i}' has value of undefined.`);continue}const o=this[i];if(o===void 0){St(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(a):o&&o.isVector2&&a&&a.isVector2||o&&o.isEuler&&a&&a.isEuler||o&&o.isVector3&&a&&a.isVector3?o.copy(a):this[i]=a}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==rl&&(a.blending=this.blending),this.side!==_s&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==Bp&&(a.blendSrc=this.blendSrc),this.blendDst!==Hp&&(a.blendDst=this.blendDst),this.blendEquation!==Qs&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==fl&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==A_&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vo&&(a.stencilFail=this.stencilFail),this.stencilZFail!==Vo&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==Vo&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.allowOverride===!1&&(a.allowOverride=!1),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function o(c){const u=[];for(const p in c){const m=c[p];delete m.metadata,u.push(m)}return u}if(i){const c=o(e.textures),u=o(e.images);c.length>0&&(a.textures=c),u.length>0&&(a.images=u)}return a}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let a=e.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new Ft().fromArray(a)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let a=null;if(i!==null){const o=i.length;a=new Array(o);for(let c=0;c!==o;++c)a[c]=i[c].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Rr=new ae,mp=new ae,Ju=new ae,us=new ae,gp=new ae,$u=new ae,_p=new ae;class Ux{constructor(e=new ae,i=new ae(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rr)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const a=i.dot(this.direction);return a<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Rr.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Rr.copy(this.origin).addScaledVector(this.direction,i),Rr.distanceToSquared(e))}distanceSqToSegment(e,i,a,o){mp.copy(e).add(i).multiplyScalar(.5),Ju.copy(i).sub(e).normalize(),us.copy(this.origin).sub(mp);const c=e.distanceTo(i)*.5,u=-this.direction.dot(Ju),p=us.dot(this.direction),m=-us.dot(Ju),d=us.lengthSq(),g=Math.abs(1-u*u);let v,_,y,M;if(g>0)if(v=u*m-p,_=u*p-m,M=c*g,v>=0)if(_>=-M)if(_<=M){const R=1/g;v*=R,_*=R,y=v*(v+u*_+2*p)+_*(u*v+_+2*m)+d}else _=c,v=Math.max(0,-(u*_+p)),y=-v*v+_*(_+2*m)+d;else _=-c,v=Math.max(0,-(u*_+p)),y=-v*v+_*(_+2*m)+d;else _<=-M?(v=Math.max(0,-(-u*c+p)),_=v>0?-c:Math.min(Math.max(-c,-m),c),y=-v*v+_*(_+2*m)+d):_<=M?(v=0,_=Math.min(Math.max(-c,-m),c),y=_*(_+2*m)+d):(v=Math.max(0,-(u*c+p)),_=v>0?c:Math.min(Math.max(-c,-m),c),y=-v*v+_*(_+2*m)+d);else _=u>0?-c:c,v=Math.max(0,-(u*_+p)),y=-v*v+_*(_+2*m)+d;return a&&a.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(mp).addScaledVector(Ju,_),y}intersectSphere(e,i){Rr.subVectors(e.center,this.origin);const a=Rr.dot(this.direction),o=Rr.dot(Rr)-a*a,c=e.radius*e.radius;if(o>c)return null;const u=Math.sqrt(c-o),p=a-u,m=a+u;return m<0?null:p<0?this.at(m,i):this.at(p,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(e.normal)+e.constant)/i;return a>=0?a:null}intersectPlane(e,i){const a=this.distanceToPlane(e);return a===null?null:this.at(a,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let a,o,c,u,p,m;const d=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,_=this.origin;return d>=0?(a=(e.min.x-_.x)*d,o=(e.max.x-_.x)*d):(a=(e.max.x-_.x)*d,o=(e.min.x-_.x)*d),g>=0?(c=(e.min.y-_.y)*g,u=(e.max.y-_.y)*g):(c=(e.max.y-_.y)*g,u=(e.min.y-_.y)*g),a>u||c>o||((c>a||isNaN(a))&&(a=c),(u<o||isNaN(o))&&(o=u),v>=0?(p=(e.min.z-_.z)*v,m=(e.max.z-_.z)*v):(p=(e.max.z-_.z)*v,m=(e.min.z-_.z)*v),a>m||p>o)||((p>a||a!==a)&&(a=p),(m<o||o!==o)&&(o=m),o<0)?null:this.at(a>=0?a:o,i)}intersectsBox(e){return this.intersectBox(e,Rr)!==null}intersectTriangle(e,i,a,o,c){gp.subVectors(i,e),$u.subVectors(a,e),_p.crossVectors(gp,$u);let u=this.direction.dot(_p),p;if(u>0){if(o)return null;p=1}else if(u<0)p=-1,u=-u;else return null;us.subVectors(this.origin,e);const m=p*this.direction.dot($u.crossVectors(us,$u));if(m<0)return null;const d=p*this.direction.dot(gp.cross(us));if(d<0||m+d>u)return null;const g=-p*us.dot(_p);return g<0?null:this.at(g/u,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ac extends Pc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ro,this.combine=fx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const X_=new Hn,js=new Ux,ef=new Vf,W_=new ae,tf=new ae,nf=new ae,af=new ae,vp=new ae,rf=new ae,Y_=new ae,sf=new ae;class Fi extends qi{constructor(e=new pi,i=new Ac){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){const o=i[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const p=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=c}}}}getVertexPosition(e,i){const a=this.geometry,o=a.attributes.position,c=a.morphAttributes.position,u=a.morphTargetsRelative;i.fromBufferAttribute(o,e);const p=this.morphTargetInfluences;if(c&&p){rf.set(0,0,0);for(let m=0,d=c.length;m<d;m++){const g=p[m],v=c[m];g!==0&&(vp.fromBufferAttribute(v,e),u?rf.addScaledVector(vp,g):rf.addScaledVector(vp.sub(i),g))}i.add(rf)}return i}raycast(e,i){const a=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),ef.copy(a.boundingSphere),ef.applyMatrix4(c),js.copy(e.ray).recast(e.near),!(ef.containsPoint(js.origin)===!1&&(js.intersectSphere(ef,W_)===null||js.origin.distanceToSquared(W_)>(e.far-e.near)**2))&&(X_.copy(c).invert(),js.copy(e.ray).applyMatrix4(X_),!(a.boundingBox!==null&&js.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(e,i,js)))}_computeIntersections(e,i,a){let o;const c=this.geometry,u=this.material,p=c.index,m=c.attributes.position,d=c.attributes.uv,g=c.attributes.uv1,v=c.attributes.normal,_=c.groups,y=c.drawRange;if(p!==null)if(Array.isArray(u))for(let M=0,R=_.length;M<R;M++){const S=_[M],x=u[S.materialIndex],N=Math.max(S.start,y.start),A=Math.min(p.count,Math.min(S.start+S.count,y.start+y.count));for(let w=N,F=A;w<F;w+=3){const L=p.getX(w),B=p.getX(w+1),E=p.getX(w+2);o=of(this,x,e,a,d,g,v,L,B,E),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=S.materialIndex,i.push(o))}}else{const M=Math.max(0,y.start),R=Math.min(p.count,y.start+y.count);for(let S=M,x=R;S<x;S+=3){const N=p.getX(S),A=p.getX(S+1),w=p.getX(S+2);o=of(this,u,e,a,d,g,v,N,A,w),o&&(o.faceIndex=Math.floor(S/3),i.push(o))}}else if(m!==void 0)if(Array.isArray(u))for(let M=0,R=_.length;M<R;M++){const S=_[M],x=u[S.materialIndex],N=Math.max(S.start,y.start),A=Math.min(m.count,Math.min(S.start+S.count,y.start+y.count));for(let w=N,F=A;w<F;w+=3){const L=w,B=w+1,E=w+2;o=of(this,x,e,a,d,g,v,L,B,E),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=S.materialIndex,i.push(o))}}else{const M=Math.max(0,y.start),R=Math.min(m.count,y.start+y.count);for(let S=M,x=R;S<x;S+=3){const N=S,A=S+1,w=S+2;o=of(this,u,e,a,d,g,v,N,A,w),o&&(o.faceIndex=Math.floor(S/3),i.push(o))}}}}function lS(s,e,i,a,o,c,u,p){let m;if(e.side===Yi?m=a.intersectTriangle(u,c,o,!0,p):m=a.intersectTriangle(o,c,u,e.side===_s,p),m===null)return null;sf.copy(p),sf.applyMatrix4(s.matrixWorld);const d=i.ray.origin.distanceTo(sf);return d<i.near||d>i.far?null:{distance:d,point:sf.clone(),object:s}}function of(s,e,i,a,o,c,u,p,m,d){s.getVertexPosition(p,tf),s.getVertexPosition(m,nf),s.getVertexPosition(d,af);const g=lS(s,e,i,a,tf,nf,af,Y_);if(g){const v=new ae;Ea.getBarycoord(Y_,tf,nf,af,v),o&&(g.uv=Ea.getInterpolatedAttribute(o,p,m,d,v,new Ft)),c&&(g.uv1=Ea.getInterpolatedAttribute(c,p,m,d,v,new Ft)),u&&(g.normal=Ea.getInterpolatedAttribute(u,p,m,d,v,new ae),g.normal.dot(a.direction)>0&&g.normal.multiplyScalar(-1));const _={a:p,b:m,c:d,normal:new ae,materialIndex:0};Ea.getNormal(tf,nf,af,_.normal),g.face=_,g.barycoord=v}return g}class cS extends Ci{constructor(e=null,i=1,a=1,o,c,u,p,m,d=bi,g=bi,v,_){super(null,u,p,m,d,g,o,c,v,_),this.isDataTexture=!0,this.image={data:e,width:i,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const xp=new ae,uS=new ae,fS=new Ct;class Ks{constructor(e=new ae(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,a,o){return this.normal.set(e,i,a),this.constant=o,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,a){const o=xp.subVectors(a,i).cross(uS.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,a=!0){const o=e.delta(xp),c=this.normal.dot(o);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/c;return a===!0&&(u<0||u>1)?null:i.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return i<0&&a>0||a<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const a=i||fS.getNormalMatrix(e),o=this.coplanarPoint(xp).applyMatrix4(e),c=this.normal.applyMatrix3(a).normalize();return this.constant=-o.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zs=new Vf,dS=new Ft(.5,.5),lf=new ae;class Px{constructor(e=new Ks,i=new Ks,a=new Ks,o=new Ks,c=new Ks,u=new Ks){this.planes=[e,i,a,o,c,u]}set(e,i,a,o,c,u){const p=this.planes;return p[0].copy(e),p[1].copy(i),p[2].copy(a),p[3].copy(o),p[4].copy(c),p[5].copy(u),this}copy(e){const i=this.planes;for(let a=0;a<6;a++)i[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,i=Ja,a=!1){const o=this.planes,c=e.elements,u=c[0],p=c[1],m=c[2],d=c[3],g=c[4],v=c[5],_=c[6],y=c[7],M=c[8],R=c[9],S=c[10],x=c[11],N=c[12],A=c[13],w=c[14],F=c[15];if(o[0].setComponents(d-u,y-g,x-M,F-N).normalize(),o[1].setComponents(d+u,y+g,x+M,F+N).normalize(),o[2].setComponents(d+p,y+v,x+R,F+A).normalize(),o[3].setComponents(d-p,y-v,x-R,F-A).normalize(),a)o[4].setComponents(m,_,S,w).normalize(),o[5].setComponents(d-m,y-_,x-S,F-w).normalize();else if(o[4].setComponents(d-m,y-_,x-S,F-w).normalize(),i===Ja)o[5].setComponents(d+m,y+_,x+S,F+w).normalize();else if(i===Nf)o[5].setComponents(m,_,S,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Zs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);const i=dS.distanceTo(e.center);return Zs.radius=.7071067811865476+i,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){const i=this.planes,a=e.center,o=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(a)<o)return!1;return!0}intersectsBox(e){const i=this.planes;for(let a=0;a<6;a++){const o=i[a];if(lf.x=o.normal.x>0?e.max.x:e.min.x,lf.y=o.normal.y>0?e.max.y:e.min.y,lf.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(lf)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let a=0;a<6;a++)if(i[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class no extends Pc{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Pf=new ae,Of=new ae,q_=new Hn,_c=new Ux,cf=new Vf,yp=new ae,j_=new ae;class Ym extends qi{constructor(e=new pi,i=new no){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,a=[0];for(let o=1,c=i.count;o<c;o++)Pf.fromBufferAttribute(i,o-1),Of.fromBufferAttribute(i,o),a[o]=a[o-1],a[o]+=Pf.distanceTo(Of);e.setAttribute("lineDistance",new Di(a,1))}else St("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const a=this.geometry,o=this.matrixWorld,c=e.params.Line.threshold,u=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),cf.copy(a.boundingSphere),cf.applyMatrix4(o),cf.radius+=c,e.ray.intersectsSphere(cf)===!1)return;q_.copy(o).invert(),_c.copy(e.ray).applyMatrix4(q_);const p=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=p*p,d=this.isLineSegments?2:1,g=a.index,_=a.attributes.position;if(g!==null){const y=Math.max(0,u.start),M=Math.min(g.count,u.start+u.count);for(let R=y,S=M-1;R<S;R+=d){const x=g.getX(R),N=g.getX(R+1),A=uf(this,e,_c,m,x,N,R);A&&i.push(A)}if(this.isLineLoop){const R=g.getX(M-1),S=g.getX(y),x=uf(this,e,_c,m,R,S,M-1);x&&i.push(x)}}else{const y=Math.max(0,u.start),M=Math.min(_.count,u.start+u.count);for(let R=y,S=M-1;R<S;R+=d){const x=uf(this,e,_c,m,R,R+1,R);x&&i.push(x)}if(this.isLineLoop){const R=uf(this,e,_c,m,M-1,y,M-1);R&&i.push(R)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){const o=i[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const p=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=c}}}}}function uf(s,e,i,a,o,c,u){const p=s.geometry.attributes.position;if(Pf.fromBufferAttribute(p,o),Of.fromBufferAttribute(p,c),i.distanceSqToSegment(Pf,Of,yp,j_)>a)return;yp.applyMatrix4(s.matrixWorld);const d=e.ray.origin.distanceTo(yp);if(!(d<e.near||d>e.far))return{distance:d,point:j_.clone().applyMatrix4(s.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:s}}const Z_=new ae,K_=new ae;class Nc extends Ym{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,a=[];for(let o=0,c=i.count;o<c;o+=2)Z_.fromBufferAttribute(i,o),K_.fromBufferAttribute(i,o+1),a[o]=o===0?0:a[o-1],a[o+1]=a[o]+Z_.distanceTo(K_);e.setAttribute("lineDistance",new Di(a,1))}else St("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ox extends Ci{constructor(e=[],i=io,a,o,c,u,p,m,d,g){super(e,i,a,o,c,u,p,m,d,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Q_ extends Ci{constructor(e,i,a,o,c,u,p,m,d){super(e,i,a,o,c,u,p,m,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hl extends Ci{constructor(e,i,a=er,o,c,u,p=bi,m=bi,d,g=Ur,v=1){if(g!==Ur&&g!==to)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:i,depth:v};super(_,o,c,u,p,m,g,a,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class hS extends hl{constructor(e,i=er,a=io,o,c,u=bi,p=bi,m,d=Ur){const g={width:e,height:e,depth:1},v=[g,g,g,g,g,g];super(e,e,i,a,o,c,u,p,m,d),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ix extends Ci{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vl extends pi{constructor(e=1,i=1,a=1,o=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:a,widthSegments:o,heightSegments:c,depthSegments:u};const p=this;o=Math.floor(o),c=Math.floor(c),u=Math.floor(u);const m=[],d=[],g=[],v=[];let _=0,y=0;M("z","y","x",-1,-1,a,i,e,u,c,0),M("z","y","x",1,-1,a,i,-e,u,c,1),M("x","z","y",1,1,e,a,i,o,u,2),M("x","z","y",1,-1,e,a,-i,o,u,3),M("x","y","z",1,-1,e,i,a,o,c,4),M("x","y","z",-1,-1,e,i,-a,o,c,5),this.setIndex(m),this.setAttribute("position",new Di(d,3)),this.setAttribute("normal",new Di(g,3)),this.setAttribute("uv",new Di(v,2));function M(R,S,x,N,A,w,F,L,B,E,I){const Y=w/B,k=F/E,X=w/2,ne=F/2,le=L/2,Q=B+1,C=E+1;let z=0,Z=0;const H=new ae;for(let K=0;K<C;K++){const P=K*k-ne;for(let O=0;O<Q;O++){const ie=O*Y-X;H[R]=ie*N,H[S]=P*A,H[x]=le,d.push(H.x,H.y,H.z),H[R]=0,H[S]=0,H[x]=L>0?1:-1,g.push(H.x,H.y,H.z),v.push(O/B),v.push(1-K/E),z+=1}}for(let K=0;K<E;K++)for(let P=0;P<B;P++){const O=_+P+Q*K,ie=_+P+Q*(K+1),ce=_+(P+1)+Q*(K+1),ye=_+(P+1)+Q*K;m.push(O,ie,ye),m.push(ie,ce,ye),Z+=6}p.addGroup(y,Z,I),y+=Z,_+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class If extends pi{constructor(e=1,i=1,a=1,o=32,c=1,u=!1,p=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:a,radialSegments:o,heightSegments:c,openEnded:u,thetaStart:p,thetaLength:m};const d=this;o=Math.floor(o),c=Math.floor(c);const g=[],v=[],_=[],y=[];let M=0;const R=[],S=a/2;let x=0;N(),u===!1&&(e>0&&A(!0),i>0&&A(!1)),this.setIndex(g),this.setAttribute("position",new Di(v,3)),this.setAttribute("normal",new Di(_,3)),this.setAttribute("uv",new Di(y,2));function N(){const w=new ae,F=new ae;let L=0;const B=(i-e)/a;for(let E=0;E<=c;E++){const I=[],Y=E/c,k=Y*(i-e)+e;for(let X=0;X<=o;X++){const ne=X/o,le=ne*m+p,Q=Math.sin(le),C=Math.cos(le);F.x=k*Q,F.y=-Y*a+S,F.z=k*C,v.push(F.x,F.y,F.z),w.set(Q,B,C).normalize(),_.push(w.x,w.y,w.z),y.push(ne,1-Y),I.push(M++)}R.push(I)}for(let E=0;E<o;E++)for(let I=0;I<c;I++){const Y=R[I][E],k=R[I+1][E],X=R[I+1][E+1],ne=R[I][E+1];(e>0||I!==0)&&(g.push(Y,k,ne),L+=3),(i>0||I!==c-1)&&(g.push(k,X,ne),L+=3)}d.addGroup(x,L,0),x+=L}function A(w){const F=M,L=new Ft,B=new ae;let E=0;const I=w===!0?e:i,Y=w===!0?1:-1;for(let X=1;X<=o;X++)v.push(0,S*Y,0),_.push(0,Y,0),y.push(.5,.5),M++;const k=M;for(let X=0;X<=o;X++){const le=X/o*m+p,Q=Math.cos(le),C=Math.sin(le);B.x=I*C,B.y=S*Y,B.z=I*Q,v.push(B.x,B.y,B.z),_.push(0,Y,0),L.x=Q*.5+.5,L.y=C*.5*Y+.5,y.push(L.x,L.y),M++}for(let X=0;X<o;X++){const ne=F+X,le=k+X;w===!0?g.push(le,le+1,ne):g.push(le+1,le,ne),E+=3}d.addGroup(x,E,w===!0?1:2),x+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new If(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const ff=new ae,df=new ae,bp=new ae,hf=new Ea;class pS extends pi{constructor(e=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:i},e!==null){const o=Math.pow(10,4),c=Math.cos(ol*i),u=e.getIndex(),p=e.getAttribute("position"),m=u?u.count:p.count,d=[0,0,0],g=["a","b","c"],v=new Array(3),_={},y=[];for(let M=0;M<m;M+=3){u?(d[0]=u.getX(M),d[1]=u.getX(M+1),d[2]=u.getX(M+2)):(d[0]=M,d[1]=M+1,d[2]=M+2);const{a:R,b:S,c:x}=hf;if(R.fromBufferAttribute(p,d[0]),S.fromBufferAttribute(p,d[1]),x.fromBufferAttribute(p,d[2]),hf.getNormal(bp),v[0]=`${Math.round(R.x*o)},${Math.round(R.y*o)},${Math.round(R.z*o)}`,v[1]=`${Math.round(S.x*o)},${Math.round(S.y*o)},${Math.round(S.z*o)}`,v[2]=`${Math.round(x.x*o)},${Math.round(x.y*o)},${Math.round(x.z*o)}`,!(v[0]===v[1]||v[1]===v[2]||v[2]===v[0]))for(let N=0;N<3;N++){const A=(N+1)%3,w=v[N],F=v[A],L=hf[g[N]],B=hf[g[A]],E=`${w}_${F}`,I=`${F}_${w}`;I in _&&_[I]?(bp.dot(_[I].normal)<=c&&(y.push(L.x,L.y,L.z),y.push(B.x,B.y,B.z)),_[I]=null):E in _||(_[E]={index0:d[N],index1:d[A],normal:bp.clone()})}}for(const M in _)if(_[M]){const{index0:R,index1:S}=_[M];ff.fromBufferAttribute(p,R),df.fromBufferAttribute(p,S),y.push(ff.x,ff.y,ff.z),y.push(df.x,df.y,df.z)}this.setAttribute("position",new Di(y,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class mS{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){St("Curve: .getPoint() not implemented.")}getPointAt(e,i){const a=this.getUtoTmapping(e);return this.getPoint(a,i)}getPoints(e=5){const i=[];for(let a=0;a<=e;a++)i.push(this.getPoint(a/e));return i}getSpacedPoints(e=5){const i=[];for(let a=0;a<=e;a++)i.push(this.getPointAt(a/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let a,o=this.getPoint(0),c=0;i.push(0);for(let u=1;u<=e;u++)a=this.getPoint(u/e),c+=a.distanceTo(o),i.push(c),o=a;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const a=this.getLengths();let o=0;const c=a.length;let u;i?u=i:u=e*a[c-1];let p=0,m=c-1,d;for(;p<=m;)if(o=Math.floor(p+(m-p)/2),d=a[o]-u,d<0)p=o+1;else if(d>0)m=o-1;else{m=o;break}if(o=m,a[o]===u)return o/(c-1);const g=a[o],_=a[o+1]-g,y=(u-g)/_;return(o+y)/(c-1)}getTangent(e,i){let o=e-1e-4,c=e+1e-4;o<0&&(o=0),c>1&&(c=1);const u=this.getPoint(o),p=this.getPoint(c),m=i||(u.isVector2?new Ft:new ae);return m.copy(p).sub(u).normalize(),m}getTangentAt(e,i){const a=this.getUtoTmapping(e);return this.getTangent(a,i)}computeFrenetFrames(e,i=!1){const a=new ae,o=[],c=[],u=[],p=new ae,m=new Hn;for(let y=0;y<=e;y++){const M=y/e;o[y]=this.getTangentAt(M,new ae)}c[0]=new ae,u[0]=new ae;let d=Number.MAX_VALUE;const g=Math.abs(o[0].x),v=Math.abs(o[0].y),_=Math.abs(o[0].z);g<=d&&(d=g,a.set(1,0,0)),v<=d&&(d=v,a.set(0,1,0)),_<=d&&a.set(0,0,1),p.crossVectors(o[0],a).normalize(),c[0].crossVectors(o[0],p),u[0].crossVectors(o[0],c[0]);for(let y=1;y<=e;y++){if(c[y]=c[y-1].clone(),u[y]=u[y-1].clone(),p.crossVectors(o[y-1],o[y]),p.length()>Number.EPSILON){p.normalize();const M=Math.acos(Ht(o[y-1].dot(o[y]),-1,1));c[y].applyMatrix4(m.makeRotationAxis(p,M))}u[y].crossVectors(o[y],c[y])}if(i===!0){let y=Math.acos(Ht(c[0].dot(c[e]),-1,1));y/=e,o[0].dot(p.crossVectors(c[0],c[e]))>0&&(y=-y);for(let M=1;M<=e;M++)c[M].applyMatrix4(m.makeRotationAxis(o[M],y*M)),u[M].crossVectors(o[M],c[M])}return{tangents:o,normals:c,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function gS(s,e){const i=1-s;return i*i*i*e}function _S(s,e){const i=1-s;return 3*i*i*s*e}function vS(s,e){return 3*(1-s)*s*s*e}function xS(s,e){return s*s*s*e}function Sp(s,e,i,a,o){return gS(s,e)+_S(s,i)+vS(s,a)+xS(s,o)}class yS extends mS{constructor(e=new ae,i=new ae,a=new ae,o=new ae){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=i,this.v2=a,this.v3=o}getPoint(e,i=new ae){const a=i,o=this.v0,c=this.v1,u=this.v2,p=this.v3;return a.set(Sp(e,o.x,c.x,u.x,p.x),Sp(e,o.y,c.y,u.y,p.y),Sp(e,o.z,c.z,u.z,p.z)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class kf extends pi{constructor(e=1,i=1,a=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:a,heightSegments:o};const c=e/2,u=i/2,p=Math.floor(a),m=Math.floor(o),d=p+1,g=m+1,v=e/p,_=i/m,y=[],M=[],R=[],S=[];for(let x=0;x<g;x++){const N=x*_-u;for(let A=0;A<d;A++){const w=A*v-c;M.push(w,-N,0),R.push(0,0,1),S.push(A/p),S.push(1-x/m)}}for(let x=0;x<m;x++)for(let N=0;N<p;N++){const A=N+d*x,w=N+d*(x+1),F=N+1+d*(x+1),L=N+1+d*x;y.push(A,w,L),y.push(w,F,L)}this.setIndex(y),this.setAttribute("position",new Di(M,3)),this.setAttribute("normal",new Di(R,3)),this.setAttribute("uv",new Di(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kf(e.width,e.height,e.widthSegments,e.heightSegments)}}function pl(s){const e={};for(const i in s){e[i]={};for(const a in s[i]){const o=s[i][a];if(J_(o))o.isRenderTargetTexture?(St("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][a]=null):e[i][a]=o.clone();else if(Array.isArray(o))if(J_(o[0])){const c=[];for(let u=0,p=o.length;u<p;u++)c[u]=o[u].clone();e[i][a]=c}else e[i][a]=o.slice();else e[i][a]=o}}return e}function Ii(s){const e={};for(let i=0;i<s.length;i++){const a=pl(s[i]);for(const o in a)e[o]=a[o]}return e}function J_(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function bS(s){const e=[];for(let i=0;i<s.length;i++)e.push(s[i].clone());return e}function Fx(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Jt.workingColorSpace}const SS={clone:pl,merge:Ii};var MS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ES=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fa extends Pc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=MS,this.fragmentShader=ES,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pl(e.uniforms),this.uniformsGroups=bS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?i.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?i.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?i.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?i.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?i.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?i.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?i.uniforms[o]={type:"m4",value:u.toArray()}:i.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const a={};for(const o in this.extensions)this.extensions[o]===!0&&(a[o]=!0);return Object.keys(a).length>0&&(i.extensions=a),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const a in e.uniforms){const o=e.uniforms[a];switch(this.uniforms[a]={},o.type){case"t":this.uniforms[a].value=i[o.value]||null;break;case"c":this.uniforms[a].value=new Gt().setHex(o.value);break;case"v2":this.uniforms[a].value=new Ft().fromArray(o.value);break;case"v3":this.uniforms[a].value=new ae().fromArray(o.value);break;case"v4":this.uniforms[a].value=new Bn().fromArray(o.value);break;case"m3":this.uniforms[a].value=new Ct().fromArray(o.value);break;case"m4":this.uniforms[a].value=new Hn().fromArray(o.value);break;default:this.uniforms[a].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const a in e.extensions)this.extensions[a]=e.extensions[a];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class TS extends Fa{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class AS extends Pc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=g2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wS extends Pc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const pf=new ae,mf=new _l,ja=new ae;class zx extends qi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Hn,this.projectionMatrix=new Hn,this.projectionMatrixInverse=new Hn,this.coordinateSystem=Ja,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pf,mf,ja),ja.x===1&&ja.y===1&&ja.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pf,mf,ja.set(1,1,1)).invert()}updateWorldMatrix(e,i,a=!1){super.updateWorldMatrix(e,i,a),this.matrixWorld.decompose(pf,mf,ja),ja.x===1&&ja.y===1&&ja.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pf,mf,ja.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const fs=new ae,$_=new Ft,ev=new Ft;class ba extends zx{constructor(e=50,i=1,a=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=o,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Lc*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ol*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lc*2*Math.atan(Math.tan(ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,a){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,i){return this.getViewBounds(e,$_,ev),i.subVectors(ev,$_)}setViewOffset(e,i,a,o,c,u){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(ol*.5*this.fov)/this.zoom,a=2*i,o=this.aspect*a,c=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const m=u.fullWidth,d=u.fullHeight;c+=u.offsetX*o/m,i-=u.offsetY*a/d,o*=u.width/m,a*=u.height/d}const p=this.filmOffset;p!==0&&(c+=e*p/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,i,i-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class Bx extends zx{constructor(e=-1,i=1,a=1,o=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=a,this.bottom=o,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,a,o,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=a-e,u=a+e,p=o+i,m=o-i;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=d*this.view.offsetX,u=c+d*this.view.width,p-=g*this.view.offsetY,m=p-g*this.view.height}this.projectionMatrix.makeOrthographic(c,u,p,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const $o=-90,el=1;class RS extends qi{constructor(e,i,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new ba($o,el,e,i);o.layers=this.layers,this.add(o);const c=new ba($o,el,e,i);c.layers=this.layers,this.add(c);const u=new ba($o,el,e,i);u.layers=this.layers,this.add(u);const p=new ba($o,el,e,i);p.layers=this.layers,this.add(p);const m=new ba($o,el,e,i);m.layers=this.layers,this.add(m);const d=new ba($o,el,e,i);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[a,o,c,u,p,m]=i;for(const d of i)this.remove(d);if(e===Ja)a.up.set(0,1,0),a.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),p.up.set(0,1,0),p.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Nf)a.up.set(0,-1,0),a.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),p.up.set(0,-1,0),p.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of i)this.add(d),d.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,u,p,m,d,g]=this.children,v=e.getRenderTarget(),_=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const R=a.texture.generateMipmaps;a.texture.generateMipmaps=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(a,0,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,c),e.setRenderTarget(a,1,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,u),e.setRenderTarget(a,2,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(a,3,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(a,4,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),a.texture.generateMipmaps=R,e.setRenderTarget(a,5,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,g),e.setRenderTarget(v,_,y),e.xr.enabled=M,a.texture.needsPMREMUpdate=!0}}class CS extends ba{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const $m=class $m{constructor(e,i,a,o){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,a,o)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let a=0;a<4;a++)this.elements[a]=e[a+i];return this}set(e,i,a,o){const c=this.elements;return c[0]=e,c[2]=i,c[1]=a,c[3]=o,this}};$m.prototype.isMatrix2=!0;let tv=$m;function nv(s,e,i,a){const o=DS(a);switch(i){case Ex:return s*e;case Ax:return s*e/o.components*o.byteLength;case zm:return s*e/o.components*o.byteLength;case ao:return s*e*2/o.components*o.byteLength;case Bm:return s*e*2/o.components*o.byteLength;case Tx:return s*e*3/o.components*o.byteLength;case Oa:return s*e*4/o.components*o.byteLength;case Hm:return s*e*4/o.components*o.byteLength;case Sf:case Mf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ef:case Tf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Kp:case Jp:return Math.max(s,16)*Math.max(e,8)/4;case Zp:case Qp:return Math.max(s,8)*Math.max(e,8)/2;case $p:case em:case nm:case im:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case tm:case Rf:case am:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rm:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sm:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case om:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case lm:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case cm:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case um:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case fm:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case dm:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case hm:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case pm:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case mm:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case gm:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case _m:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case vm:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case xm:case ym:case bm:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Sm:case Mm:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Cf:case Em:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function DS(s){switch(s){case Ma:case yx:return{byteLength:1,components:1};case Cc:case bx:case Nr:return{byteLength:2,components:1};case Im:case Fm:return{byteLength:2,components:4};case er:case Om:case Qa:return{byteLength:4,components:1};case Sx:case Mx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pm}}));typeof window<"u"&&(window.__THREE__?St("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hx(){let s=null,e=!1,i=null,a=null;function o(c,u){i(c,u),a=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&i!==null&&s!==null&&(a=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(a),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){s=c}}}function LS(s){const e=new WeakMap;function i(p,m){const d=p.array,g=p.usage,v=d.byteLength,_=s.createBuffer();s.bindBuffer(m,_),s.bufferData(m,d,g),p.onUploadCallback();let y;if(d instanceof Float32Array)y=s.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)y=s.HALF_FLOAT;else if(d instanceof Uint16Array)p.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=s.SHORT;else if(d instanceof Uint32Array)y=s.UNSIGNED_INT;else if(d instanceof Int32Array)y=s.INT;else if(d instanceof Int8Array)y=s.BYTE;else if(d instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:p.version,size:v}}function a(p,m,d){const g=m.array,v=m.updateRanges;if(s.bindBuffer(d,p),v.length===0)s.bufferSubData(d,0,g);else{v.sort((y,M)=>y.start-M.start);let _=0;for(let y=1;y<v.length;y++){const M=v[_],R=v[y];R.start<=M.start+M.count+1?M.count=Math.max(M.count,R.start+R.count-M.start):(++_,v[_]=R)}v.length=_+1;for(let y=0,M=v.length;y<M;y++){const R=v[y];s.bufferSubData(d,R.start*g.BYTES_PER_ELEMENT,g,R.start,R.count)}m.clearUpdateRanges()}m.onUploadCallback()}function o(p){return p.isInterleavedBufferAttribute&&(p=p.data),e.get(p)}function c(p){p.isInterleavedBufferAttribute&&(p=p.data);const m=e.get(p);m&&(s.deleteBuffer(m.buffer),e.delete(p))}function u(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const g=e.get(p);(!g||g.version<p.version)&&e.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const d=e.get(p);if(d===void 0)e.set(p,i(p,m));else if(d.version<p.version){if(d.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(d.buffer,p,m),d.version=p.version}}return{get:o,remove:c,update:u}}var NS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,US=`#ifdef USE_ALPHAHASH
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
#endif`,PS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,OS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,IS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,FS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zS=`#ifdef USE_AOMAP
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
#endif`,BS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,HS=`#ifdef USE_BATCHING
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
#endif`,GS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,VS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,XS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,WS=`#ifdef USE_IRIDESCENCE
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
#endif`,YS=`#ifdef USE_BUMPMAP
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
#endif`,qS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ZS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,KS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,QS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,JS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$S=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tM=`#define PI 3.141592653589793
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
} // validated`,nM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,iM=`vec3 transformedNormal = objectNormal;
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
#endif`,aM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lM="gl_FragColor = linearToOutputTexel( gl_FragColor );",cM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uM=`#ifdef USE_ENVMAP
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
#endif`,fM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,dM=`#ifdef USE_ENVMAP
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
#endif`,hM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pM=`#ifdef USE_ENVMAP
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
#endif`,mM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_M=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xM=`#ifdef USE_GRADIENTMAP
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
}`,yM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,SM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,MM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,EM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,TM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,AM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,RM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,DM=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,LM=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,NM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,UM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,PM=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,OM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,IM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,BM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,HM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,GM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,VM=`#if defined( USE_POINTS_UV )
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
#endif`,kM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,XM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,WM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,YM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jM=`#ifdef USE_MORPHTARGETS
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
#endif`,ZM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,QM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$M=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t3=`#ifdef USE_NORMALMAP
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
#endif`,n3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p3=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,m3=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,g3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,_3=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,v3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x3=`#ifdef USE_SKINNING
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
#endif`,y3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b3=`#ifdef USE_SKINNING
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
#endif`,S3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A3=`#ifdef USE_TRANSMISSION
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
#endif`,w3=`#ifdef USE_TRANSMISSION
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
#endif`,R3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const N3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U3=`uniform sampler2D t2D;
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
}`,P3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O3=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z3=`#include <common>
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
}`,B3=`#if DEPTH_PACKING == 3200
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
}`,H3=`#define DISTANCE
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
}`,G3=`#define DISTANCE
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
}`,V3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X3=`uniform float scale;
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
}`,W3=`uniform vec3 diffuse;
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
}`,Y3=`#include <common>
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
}`,q3=`uniform vec3 diffuse;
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
}`,j3=`#define LAMBERT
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
}`,Z3=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,K3=`#define MATCAP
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
}`,Q3=`#define MATCAP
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
}`,J3=`#define NORMAL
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
}`,$3=`#define NORMAL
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
}`,eE=`#define PHONG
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
}`,tE=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,nE=`#define STANDARD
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
}`,iE=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,aE=`#define TOON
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
}`,rE=`#define TOON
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
}`,sE=`uniform float size;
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
}`,oE=`uniform vec3 diffuse;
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
}`,lE=`#include <common>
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
}`,cE=`uniform vec3 color;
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
}`,uE=`uniform float rotation;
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
}`,fE=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:NS,alphahash_pars_fragment:US,alphamap_fragment:PS,alphamap_pars_fragment:OS,alphatest_fragment:IS,alphatest_pars_fragment:FS,aomap_fragment:zS,aomap_pars_fragment:BS,batching_pars_vertex:HS,batching_vertex:GS,begin_vertex:VS,beginnormal_vertex:kS,bsdfs:XS,iridescence_fragment:WS,bumpmap_pars_fragment:YS,clipping_planes_fragment:qS,clipping_planes_pars_fragment:jS,clipping_planes_pars_vertex:ZS,clipping_planes_vertex:KS,color_fragment:QS,color_pars_fragment:JS,color_pars_vertex:$S,color_vertex:eM,common:tM,cube_uv_reflection_fragment:nM,defaultnormal_vertex:iM,displacementmap_pars_vertex:aM,displacementmap_vertex:rM,emissivemap_fragment:sM,emissivemap_pars_fragment:oM,colorspace_fragment:lM,colorspace_pars_fragment:cM,envmap_fragment:uM,envmap_common_pars_fragment:fM,envmap_pars_fragment:dM,envmap_pars_vertex:hM,envmap_physical_pars_fragment:EM,envmap_vertex:pM,fog_vertex:mM,fog_pars_vertex:gM,fog_fragment:_M,fog_pars_fragment:vM,gradientmap_pars_fragment:xM,lightmap_pars_fragment:yM,lights_lambert_fragment:bM,lights_lambert_pars_fragment:SM,lights_pars_begin:MM,lights_toon_fragment:TM,lights_toon_pars_fragment:AM,lights_phong_fragment:wM,lights_phong_pars_fragment:RM,lights_physical_fragment:CM,lights_physical_pars_fragment:DM,lights_fragment_begin:LM,lights_fragment_maps:NM,lights_fragment_end:UM,lightprobes_pars_fragment:PM,logdepthbuf_fragment:OM,logdepthbuf_pars_fragment:IM,logdepthbuf_pars_vertex:FM,logdepthbuf_vertex:zM,map_fragment:BM,map_pars_fragment:HM,map_particle_fragment:GM,map_particle_pars_fragment:VM,metalnessmap_fragment:kM,metalnessmap_pars_fragment:XM,morphinstance_vertex:WM,morphcolor_vertex:YM,morphnormal_vertex:qM,morphtarget_pars_vertex:jM,morphtarget_vertex:ZM,normal_fragment_begin:KM,normal_fragment_maps:QM,normal_pars_fragment:JM,normal_pars_vertex:$M,normal_vertex:e3,normalmap_pars_fragment:t3,clearcoat_normal_fragment_begin:n3,clearcoat_normal_fragment_maps:i3,clearcoat_pars_fragment:a3,iridescence_pars_fragment:r3,opaque_fragment:s3,packing:o3,premultiplied_alpha_fragment:l3,project_vertex:c3,dithering_fragment:u3,dithering_pars_fragment:f3,roughnessmap_fragment:d3,roughnessmap_pars_fragment:h3,shadowmap_pars_fragment:p3,shadowmap_pars_vertex:m3,shadowmap_vertex:g3,shadowmask_pars_fragment:_3,skinbase_vertex:v3,skinning_pars_vertex:x3,skinning_vertex:y3,skinnormal_vertex:b3,specularmap_fragment:S3,specularmap_pars_fragment:M3,tonemapping_fragment:E3,tonemapping_pars_fragment:T3,transmission_fragment:A3,transmission_pars_fragment:w3,uv_pars_fragment:R3,uv_pars_vertex:C3,uv_vertex:D3,worldpos_vertex:L3,background_vert:N3,background_frag:U3,backgroundCube_vert:P3,backgroundCube_frag:O3,cube_vert:I3,cube_frag:F3,depth_vert:z3,depth_frag:B3,distance_vert:H3,distance_frag:G3,equirect_vert:V3,equirect_frag:k3,linedashed_vert:X3,linedashed_frag:W3,meshbasic_vert:Y3,meshbasic_frag:q3,meshlambert_vert:j3,meshlambert_frag:Z3,meshmatcap_vert:K3,meshmatcap_frag:Q3,meshnormal_vert:J3,meshnormal_frag:$3,meshphong_vert:eE,meshphong_frag:tE,meshphysical_vert:nE,meshphysical_frag:iE,meshtoon_vert:aE,meshtoon_frag:rE,points_vert:sE,points_frag:oE,shadow_vert:lE,shadow_frag:cE,sprite_vert:uE,sprite_frag:fE},Qe={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ae},probesMax:{value:new ae},probesResolution:{value:new ae}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},Ka={basic:{uniforms:Ii([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Ii([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Ii([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Ii([Qe.common,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.roughnessmap,Qe.metalnessmap,Qe.fog,Qe.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Ii([Qe.common,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.gradientmap,Qe.fog,Qe.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Ii([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Ii([Qe.points,Qe.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Ii([Qe.common,Qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Ii([Qe.common,Qe.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Ii([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Ii([Qe.sprite,Qe.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distance:{uniforms:Ii([Qe.common,Qe.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distance_vert,fragmentShader:Ot.distance_frag},shadow:{uniforms:Ii([Qe.lights,Qe.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Ka.physical={uniforms:Ii([Ka.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const gf={r:0,b:0,g:0},dE=new Hn,Gx=new Ct;Gx.set(-1,0,0,0,1,0,0,0,1);function hE(s,e,i,a,o,c){const u=new Gt(0);let p=o===!0?0:1,m,d,g=null,v=0,_=null;function y(N){let A=N.isScene===!0?N.background:null;if(A&&A.isTexture){const w=N.backgroundBlurriness>0;A=e.get(A,w)}return A}function M(N){let A=!1;const w=y(N);w===null?S(u,p):w&&w.isColor&&(S(w,1),A=!0);const F=s.xr.getEnvironmentBlendMode();F==="additive"?i.buffers.color.setClear(0,0,0,1,c):F==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(s.autoClear||A)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function R(N,A){const w=y(A);w&&(w.isCubeTexture||w.mapping===Gf)?(d===void 0&&(d=new Fi(new vl(1,1,1),new Fa({name:"BackgroundCubeMaterial",uniforms:pl(Ka.backgroundCube.uniforms),vertexShader:Ka.backgroundCube.vertexShader,fragmentShader:Ka.backgroundCube.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(F,L,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(d)),d.material.uniforms.envMap.value=w,d.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(dE.makeRotationFromEuler(A.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(Gx),d.material.toneMapped=Jt.getTransfer(w.colorSpace)!==mn,(g!==w||v!==w.version||_!==s.toneMapping)&&(d.material.needsUpdate=!0,g=w,v=w.version,_=s.toneMapping),d.layers.enableAll(),N.unshift(d,d.geometry,d.material,0,0,null)):w&&w.isTexture&&(m===void 0&&(m=new Fi(new kf(2,2),new Fa({name:"BackgroundMaterial",uniforms:pl(Ka.background.uniforms),vertexShader:Ka.background.vertexShader,fragmentShader:Ka.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(m)),m.material.uniforms.t2D.value=w,m.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,m.material.toneMapped=Jt.getTransfer(w.colorSpace)!==mn,w.matrixAutoUpdate===!0&&w.updateMatrix(),m.material.uniforms.uvTransform.value.copy(w.matrix),(g!==w||v!==w.version||_!==s.toneMapping)&&(m.material.needsUpdate=!0,g=w,v=w.version,_=s.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function S(N,A){N.getRGB(gf,Fx(s)),i.buffers.color.setClear(gf.r,gf.g,gf.b,A,c)}function x(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return u},setClearColor:function(N,A=1){u.set(N),p=A,S(u,p)},getClearAlpha:function(){return p},setClearAlpha:function(N){p=N,S(u,p)},render:M,addToRenderList:R,dispose:x}}function pE(s,e){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),a={},o=_(null);let c=o,u=!1;function p(k,X,ne,le,Q){let C=!1;const z=v(k,le,ne,X);c!==z&&(c=z,d(c.object)),C=y(k,le,ne,Q),C&&M(k,le,ne,Q),Q!==null&&e.update(Q,s.ELEMENT_ARRAY_BUFFER),(C||u)&&(u=!1,w(k,X,ne,le),Q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function m(){return s.createVertexArray()}function d(k){return s.bindVertexArray(k)}function g(k){return s.deleteVertexArray(k)}function v(k,X,ne,le){const Q=le.wireframe===!0;let C=a[X.id];C===void 0&&(C={},a[X.id]=C);const z=k.isInstancedMesh===!0?k.id:0;let Z=C[z];Z===void 0&&(Z={},C[z]=Z);let H=Z[ne.id];H===void 0&&(H={},Z[ne.id]=H);let K=H[Q];return K===void 0&&(K=_(m()),H[Q]=K),K}function _(k){const X=[],ne=[],le=[];for(let Q=0;Q<i;Q++)X[Q]=0,ne[Q]=0,le[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:ne,attributeDivisors:le,object:k,attributes:{},index:null}}function y(k,X,ne,le){const Q=c.attributes,C=X.attributes;let z=0;const Z=ne.getAttributes();for(const H in Z)if(Z[H].location>=0){const P=Q[H];let O=C[H];if(O===void 0&&(H==="instanceMatrix"&&k.instanceMatrix&&(O=k.instanceMatrix),H==="instanceColor"&&k.instanceColor&&(O=k.instanceColor)),P===void 0||P.attribute!==O||O&&P.data!==O.data)return!0;z++}return c.attributesNum!==z||c.index!==le}function M(k,X,ne,le){const Q={},C=X.attributes;let z=0;const Z=ne.getAttributes();for(const H in Z)if(Z[H].location>=0){let P=C[H];P===void 0&&(H==="instanceMatrix"&&k.instanceMatrix&&(P=k.instanceMatrix),H==="instanceColor"&&k.instanceColor&&(P=k.instanceColor));const O={};O.attribute=P,P&&P.data&&(O.data=P.data),Q[H]=O,z++}c.attributes=Q,c.attributesNum=z,c.index=le}function R(){const k=c.newAttributes;for(let X=0,ne=k.length;X<ne;X++)k[X]=0}function S(k){x(k,0)}function x(k,X){const ne=c.newAttributes,le=c.enabledAttributes,Q=c.attributeDivisors;ne[k]=1,le[k]===0&&(s.enableVertexAttribArray(k),le[k]=1),Q[k]!==X&&(s.vertexAttribDivisor(k,X),Q[k]=X)}function N(){const k=c.newAttributes,X=c.enabledAttributes;for(let ne=0,le=X.length;ne<le;ne++)X[ne]!==k[ne]&&(s.disableVertexAttribArray(ne),X[ne]=0)}function A(k,X,ne,le,Q,C,z){z===!0?s.vertexAttribIPointer(k,X,ne,Q,C):s.vertexAttribPointer(k,X,ne,le,Q,C)}function w(k,X,ne,le){R();const Q=le.attributes,C=ne.getAttributes(),z=X.defaultAttributeValues;for(const Z in C){const H=C[Z];if(H.location>=0){let K=Q[Z];if(K===void 0&&(Z==="instanceMatrix"&&k.instanceMatrix&&(K=k.instanceMatrix),Z==="instanceColor"&&k.instanceColor&&(K=k.instanceColor)),K!==void 0){const P=K.normalized,O=K.itemSize,ie=e.get(K);if(ie===void 0)continue;const ce=ie.buffer,ye=ie.type,G=ie.bytesPerElement,ee=ye===s.INT||ye===s.UNSIGNED_INT||K.gpuType===Om;if(K.isInterleavedBufferAttribute){const he=K.data,Ue=he.stride,Ze=K.offset;if(he.isInstancedInterleavedBuffer){for(let ke=0;ke<H.locationSize;ke++)x(H.location+ke,he.meshPerAttribute);k.isInstancedMesh!==!0&&le._maxInstanceCount===void 0&&(le._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ke=0;ke<H.locationSize;ke++)S(H.location+ke);s.bindBuffer(s.ARRAY_BUFFER,ce);for(let ke=0;ke<H.locationSize;ke++)A(H.location+ke,O/H.locationSize,ye,P,Ue*G,(Ze+O/H.locationSize*ke)*G,ee)}else{if(K.isInstancedBufferAttribute){for(let he=0;he<H.locationSize;he++)x(H.location+he,K.meshPerAttribute);k.isInstancedMesh!==!0&&le._maxInstanceCount===void 0&&(le._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let he=0;he<H.locationSize;he++)S(H.location+he);s.bindBuffer(s.ARRAY_BUFFER,ce);for(let he=0;he<H.locationSize;he++)A(H.location+he,O/H.locationSize,ye,P,O*G,O/H.locationSize*he*G,ee)}}else if(z!==void 0){const P=z[Z];if(P!==void 0)switch(P.length){case 2:s.vertexAttrib2fv(H.location,P);break;case 3:s.vertexAttrib3fv(H.location,P);break;case 4:s.vertexAttrib4fv(H.location,P);break;default:s.vertexAttrib1fv(H.location,P)}}}}N()}function F(){I();for(const k in a){const X=a[k];for(const ne in X){const le=X[ne];for(const Q in le){const C=le[Q];for(const z in C)g(C[z].object),delete C[z];delete le[Q]}}delete a[k]}}function L(k){if(a[k.id]===void 0)return;const X=a[k.id];for(const ne in X){const le=X[ne];for(const Q in le){const C=le[Q];for(const z in C)g(C[z].object),delete C[z];delete le[Q]}}delete a[k.id]}function B(k){for(const X in a){const ne=a[X];for(const le in ne){const Q=ne[le];if(Q[k.id]===void 0)continue;const C=Q[k.id];for(const z in C)g(C[z].object),delete C[z];delete Q[k.id]}}}function E(k){for(const X in a){const ne=a[X],le=k.isInstancedMesh===!0?k.id:0,Q=ne[le];if(Q!==void 0){for(const C in Q){const z=Q[C];for(const Z in z)g(z[Z].object),delete z[Z];delete Q[C]}delete ne[le],Object.keys(ne).length===0&&delete a[X]}}}function I(){Y(),u=!0,c!==o&&(c=o,d(c.object))}function Y(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:p,reset:I,resetDefaultState:Y,dispose:F,releaseStatesOfGeometry:L,releaseStatesOfObject:E,releaseStatesOfProgram:B,initAttributes:R,enableAttribute:S,disableUnusedAttributes:N}}function mE(s,e,i){let a;function o(m){a=m}function c(m,d){s.drawArrays(a,m,d),i.update(d,a,1)}function u(m,d,g){g!==0&&(s.drawArraysInstanced(a,m,d,g),i.update(d,a,g))}function p(m,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,m,0,d,0,g);let _=0;for(let y=0;y<g;y++)_+=d[y];i.update(_,a,1)}this.setMode=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=p}function gE(s,e,i,a){let o;function c(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(B){return!(B!==Oa&&a.convert(B)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(B){const E=B===Nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==Ma&&a.convert(B)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==Qa&&!E)}function m(B){if(B==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=i.precision!==void 0?i.precision:"highp";const g=m(d);g!==d&&(St("WebGLRenderer:",d,"not supported, using",g,"instead."),d=g);const v=i.logarithmicDepthBuffer===!0,_=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control");i.reversedDepthBuffer===!0&&_===!1&&St("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),N=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),F=s.getParameter(s.MAX_SAMPLES),L=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:u,textureTypeReadable:p,precision:d,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:y,maxVertexTextures:M,maxTextureSize:R,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:N,maxVaryings:A,maxFragmentUniforms:w,maxSamples:F,samples:L}}function _E(s){const e=this;let i=null,a=0,o=!1,c=!1;const u=new Ks,p=new Ct,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){const y=v.length!==0||_||a!==0||o;return o=_,a=v.length,y},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(v,_){i=g(v,_,0)},this.setState=function(v,_,y){const M=v.clippingPlanes,R=v.clipIntersection,S=v.clipShadows,x=s.get(v);if(!o||M===null||M.length===0||c&&!S)c?g(null):d();else{const N=c?0:a,A=N*4;let w=x.clippingState||null;m.value=w,w=g(M,_,A,y);for(let F=0;F!==A;++F)w[F]=i[F];x.clippingState=w,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=N}};function d(){m.value!==i&&(m.value=i,m.needsUpdate=a>0),e.numPlanes=a,e.numIntersection=0}function g(v,_,y,M){const R=v!==null?v.length:0;let S=null;if(R!==0){if(S=m.value,M!==!0||S===null){const x=y+R*4,N=_.matrixWorldInverse;p.getNormalMatrix(N),(S===null||S.length<x)&&(S=new Float32Array(x));for(let A=0,w=y;A!==R;++A,w+=4)u.copy(v[A]).applyMatrix4(N,p),u.normal.toArray(S,w),S[w+3]=u.constant}m.value=S,m.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,S}}const gs=4,iv=[.125,.215,.35,.446,.526,.582],Js=20,vE=256,vc=new Bx,av=new Gt;let Mp=null,Ep=0,Tp=0,Ap=!1;const xE=new ae;class rv{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,a=.1,o=100,c={}){const{size:u=256,position:p=xE}=c;Mp=this._renderer.getRenderTarget(),Ep=this._renderer.getActiveCubeFace(),Tp=this._renderer.getActiveMipmapLevel(),Ap=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,a,o,m,p),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ov(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Mp,Ep,Tp),this._renderer.xr.enabled=Ap,e.scissorTest=!1,tl(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===io||e.mapping===dl?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mp=this._renderer.getRenderTarget(),Ep=this._renderer.getActiveCubeFace(),Tp=this._renderer.getActiveMipmapLevel(),Ap=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=i||this._allocateTargets();return this._textureToCubeUV(e,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,a={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:Nr,format:Oa,colorSpace:Df,depthBuffer:!1},o=sv(e,i,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sv(e,i,a);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=yE(c)),this._blurMaterial=SE(c,e,i),this._ggxMaterial=bE(c,e,i)}return o}_compileMaterial(e){const i=new Fi(new pi,e);this._renderer.compile(i,vc)}_sceneToCubeUV(e,i,a,o,c){const m=new ba(90,1,i,a),d=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],v=this._renderer,_=v.autoClear,y=v.toneMapping;v.getClearColor(av),v.toneMapping=$a,v.autoClear=!1,v.state.buffers.depth.getReversed()&&(v.setRenderTarget(o),v.clearDepth(),v.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Fi(new vl,new Ac({name:"PMREM.Background",side:Yi,depthWrite:!1,depthTest:!1})));const R=this._backgroundBox,S=R.material;let x=!1;const N=e.background;N?N.isColor&&(S.color.copy(N),e.background=null,x=!0):(S.color.copy(av),x=!0);for(let A=0;A<6;A++){const w=A%3;w===0?(m.up.set(0,d[A],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+g[A],c.y,c.z)):w===1?(m.up.set(0,0,d[A]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+g[A],c.z)):(m.up.set(0,d[A],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+g[A]));const F=this._cubeSize;tl(o,w*F,A>2?F:0,F,F),v.setRenderTarget(o),x&&v.render(R,m),v.render(e,m)}v.toneMapping=y,v.autoClear=_,e.background=N}_textureToCubeUV(e,i){const a=this._renderer,o=e.mapping===io||e.mapping===dl;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=lv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ov());const c=o?this._cubemapMaterial:this._equirectMaterial,u=this._lodMeshes[0];u.material=c;const p=c.uniforms;p.envMap.value=e;const m=this._cubeSize;tl(i,0,0,3*m,2*m),a.setRenderTarget(i),a.render(u,vc)}_applyPMREM(e){const i=this._renderer,a=i.autoClear;i.autoClear=!1;const o=this._lodMeshes.length;for(let c=1;c<o;c++)this._applyGGXFilter(e,c-1,c);i.autoClear=a}_applyGGXFilter(e,i,a){const o=this._renderer,c=this._pingPongRenderTarget,u=this._ggxMaterial,p=this._lodMeshes[a];p.material=u;const m=u.uniforms,d=a/(this._lodMeshes.length-1),g=i/(this._lodMeshes.length-1),v=Math.sqrt(d*d-g*g),_=0+d*1.25,y=v*_,{_lodMax:M}=this,R=this._sizeLods[a],S=3*R*(a>M-gs?a-M+gs:0),x=4*(this._cubeSize-R);m.envMap.value=e.texture,m.roughness.value=y,m.mipInt.value=M-i,tl(c,S,x,3*R,2*R),o.setRenderTarget(c),o.render(p,vc),m.envMap.value=c.texture,m.roughness.value=0,m.mipInt.value=M-a,tl(e,S,x,3*R,2*R),o.setRenderTarget(e),o.render(p,vc)}_blur(e,i,a,o,c){const u=this._pingPongRenderTarget;this._halfBlur(e,u,i,a,o,"latitudinal",c),this._halfBlur(u,e,a,a,o,"longitudinal",c)}_halfBlur(e,i,a,o,c,u,p){const m=this._renderer,d=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&$t("blur direction must be either latitudinal or longitudinal!");const g=3,v=this._lodMeshes[o];v.material=d;const _=d.uniforms,y=this._sizeLods[a]-1,M=isFinite(c)?Math.PI/(2*y):2*Math.PI/(2*Js-1),R=c/M,S=isFinite(c)?1+Math.floor(g*R):Js;S>Js&&St(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Js}`);const x=[];let N=0;for(let B=0;B<Js;++B){const E=B/R,I=Math.exp(-E*E/2);x.push(I),B===0?N+=I:B<S&&(N+=2*I)}for(let B=0;B<x.length;B++)x[B]=x[B]/N;_.envMap.value=e.texture,_.samples.value=S,_.weights.value=x,_.latitudinal.value=u==="latitudinal",p&&(_.poleAxis.value=p);const{_lodMax:A}=this;_.dTheta.value=M,_.mipInt.value=A-a;const w=this._sizeLods[o],F=3*w*(o>A-gs?o-A+gs:0),L=4*(this._cubeSize-w);tl(i,F,L,3*w,2*w),m.setRenderTarget(i),m.render(v,vc)}}function yE(s){const e=[],i=[],a=[];let o=s;const c=s-gs+1+iv.length;for(let u=0;u<c;u++){const p=Math.pow(2,o);e.push(p);let m=1/p;u>s-gs?m=iv[u-s+gs-1]:u===0&&(m=0),i.push(m);const d=1/(p-2),g=-d,v=1+d,_=[g,g,v,g,v,v,g,g,v,v,g,v],y=6,M=6,R=3,S=2,x=1,N=new Float32Array(R*M*y),A=new Float32Array(S*M*y),w=new Float32Array(x*M*y);for(let L=0;L<y;L++){const B=L%3*2/3-1,E=L>2?0:-1,I=[B,E,0,B+2/3,E,0,B+2/3,E+1,0,B,E,0,B+2/3,E+1,0,B,E+1,0];N.set(I,R*M*L),A.set(_,S*M*L);const Y=[L,L,L,L,L,L];w.set(Y,x*M*L)}const F=new pi;F.setAttribute("position",new ji(N,R)),F.setAttribute("uv",new ji(A,S)),F.setAttribute("faceIndex",new ji(w,x)),a.push(new Fi(F,null)),o>gs&&o--}return{lodMeshes:a,sizeLods:e,sigmas:i}}function sv(s,e,i){const a=new Ia(s,e,i);return a.texture.mapping=Gf,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function tl(s,e,i,a,o){s.viewport.set(e,i,a,o),s.scissor.set(e,i,a,o)}function bE(s,e,i){return new Fa({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:vE,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Xf(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Dr,depthTest:!1,depthWrite:!1})}function SE(s,e,i){const a=new Float32Array(Js),o=new ae(0,1,0);return new Fa({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Dr,depthTest:!1,depthWrite:!1})}function ov(){return new Fa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Dr,depthTest:!1,depthWrite:!1})}function lv(){return new Fa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dr,depthTest:!1,depthWrite:!1})}function Xf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class Vx extends Ia{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const a={width:e,height:e,depth:1},o=[a,a,a,a,a,a];this.texture=new Ox(o),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new vl(5,5,5),c=new Fa({name:"CubemapFromEquirect",uniforms:pl(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:Yi,blending:Dr});c.uniforms.tEquirect.value=i;const u=new Fi(o,c),p=i.minFilter;return i.minFilter===eo&&(i.minFilter=ni),new RS(1,10,this).update(e,u),i.minFilter=p,u.geometry.dispose(),u.material.dispose(),this}clear(e,i=!0,a=!0,o=!0){const c=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(i,a,o);e.setRenderTarget(c)}}function ME(s){let e=new WeakMap,i=new WeakMap,a=null;function o(_,y=!1){return _==null?null:y?u(_):c(_)}function c(_){if(_&&_.isTexture){const y=_.mapping;if(y===Zh||y===Kh)if(e.has(_)){const M=e.get(_).texture;return p(M,_.mapping)}else{const M=_.image;if(M&&M.height>0){const R=new Vx(M.height);return R.fromEquirectangularTexture(s,_),e.set(_,R),_.addEventListener("dispose",d),p(R.texture,_.mapping)}else return null}}return _}function u(_){if(_&&_.isTexture){const y=_.mapping,M=y===Zh||y===Kh,R=y===io||y===dl;if(M||R){let S=i.get(_);const x=S!==void 0?S.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==x)return a===null&&(a=new rv(s)),S=M?a.fromEquirectangular(_,S):a.fromCubemap(_,S),S.texture.pmremVersion=_.pmremVersion,i.set(_,S),S.texture;if(S!==void 0)return S.texture;{const N=_.image;return M&&N&&N.height>0||R&&N&&m(N)?(a===null&&(a=new rv(s)),S=M?a.fromEquirectangular(_):a.fromCubemap(_),S.texture.pmremVersion=_.pmremVersion,i.set(_,S),_.addEventListener("dispose",g),S.texture):null}}}return _}function p(_,y){return y===Zh?_.mapping=io:y===Kh&&(_.mapping=dl),_}function m(_){let y=0;const M=6;for(let R=0;R<M;R++)_[R]!==void 0&&y++;return y===M}function d(_){const y=_.target;y.removeEventListener("dispose",d);const M=e.get(y);M!==void 0&&(e.delete(y),M.dispose())}function g(_){const y=_.target;y.removeEventListener("dispose",g);const M=i.get(y);M!==void 0&&(i.delete(y),M.dispose())}function v(){e=new WeakMap,i=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:o,dispose:v}}function EE(s){const e={};function i(a){if(e[a]!==void 0)return e[a];const o=s.getExtension(a);return e[a]=o,o}return{has:function(a){return i(a)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(a){const o=i(a);return o===null&&sl("WebGLRenderer: "+a+" extension not supported."),o}}}function TE(s,e,i,a){const o={},c=new WeakMap;function u(v){const _=v.target;_.index!==null&&e.remove(_.index);for(const M in _.attributes)e.remove(_.attributes[M]);_.removeEventListener("dispose",u),delete o[_.id];const y=c.get(_);y&&(e.remove(y),c.delete(_)),a.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function p(v,_){return o[_.id]===!0||(_.addEventListener("dispose",u),o[_.id]=!0,i.memory.geometries++),_}function m(v){const _=v.attributes;for(const y in _)e.update(_[y],s.ARRAY_BUFFER)}function d(v){const _=[],y=v.index,M=v.attributes.position;let R=0;if(M===void 0)return;if(y!==null){const N=y.array;R=y.version;for(let A=0,w=N.length;A<w;A+=3){const F=N[A+0],L=N[A+1],B=N[A+2];_.push(F,L,L,B,B,F)}}else{const N=M.array;R=M.version;for(let A=0,w=N.length/3-1;A<w;A+=3){const F=A+0,L=A+1,B=A+2;_.push(F,L,L,B,B,F)}}const S=new(M.count>=65535?Nx:Lx)(_,1);S.version=R;const x=c.get(v);x&&e.remove(x),c.set(v,S)}function g(v){const _=c.get(v);if(_){const y=v.index;y!==null&&_.version<y.version&&d(v)}else d(v);return c.get(v)}return{get:p,update:m,getWireframeAttribute:g}}function AE(s,e,i){let a;function o(v){a=v}let c,u;function p(v){c=v.type,u=v.bytesPerElement}function m(v,_){s.drawElements(a,_,c,v*u),i.update(_,a,1)}function d(v,_,y){y!==0&&(s.drawElementsInstanced(a,_,c,v*u,y),i.update(_,a,y))}function g(v,_,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,_,0,c,v,0,y);let R=0;for(let S=0;S<y;S++)R+=_[S];i.update(R,a,1)}this.setMode=o,this.setIndex=p,this.render=m,this.renderInstances=d,this.renderMultiDraw=g}function wE(s){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function a(c,u,p){switch(i.calls++,u){case s.TRIANGLES:i.triangles+=p*(c/3);break;case s.LINES:i.lines+=p*(c/2);break;case s.LINE_STRIP:i.lines+=p*(c-1);break;case s.LINE_LOOP:i.lines+=p*c;break;case s.POINTS:i.points+=p*c;break;default:$t("WebGLInfo: Unknown draw mode:",u);break}}function o(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:o,update:a}}function RE(s,e,i){const a=new WeakMap,o=new Bn;function c(u,p,m){const d=u.morphTargetInfluences,g=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,v=g!==void 0?g.length:0;let _=a.get(p);if(_===void 0||_.count!==v){let I=function(){B.dispose(),a.delete(p),p.removeEventListener("dispose",I)};_!==void 0&&_.texture.dispose();const y=p.morphAttributes.position!==void 0,M=p.morphAttributes.normal!==void 0,R=p.morphAttributes.color!==void 0,S=p.morphAttributes.position||[],x=p.morphAttributes.normal||[],N=p.morphAttributes.color||[];let A=0;y===!0&&(A=1),M===!0&&(A=2),R===!0&&(A=3);let w=p.attributes.position.count*A,F=1;w>e.maxTextureSize&&(F=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const L=new Float32Array(w*F*4*v),B=new Rx(L,w,F,v);B.type=Qa,B.needsUpdate=!0;const E=A*4;for(let Y=0;Y<v;Y++){const k=S[Y],X=x[Y],ne=N[Y],le=w*F*4*Y;for(let Q=0;Q<k.count;Q++){const C=Q*E;y===!0&&(o.fromBufferAttribute(k,Q),L[le+C+0]=o.x,L[le+C+1]=o.y,L[le+C+2]=o.z,L[le+C+3]=0),M===!0&&(o.fromBufferAttribute(X,Q),L[le+C+4]=o.x,L[le+C+5]=o.y,L[le+C+6]=o.z,L[le+C+7]=0),R===!0&&(o.fromBufferAttribute(ne,Q),L[le+C+8]=o.x,L[le+C+9]=o.y,L[le+C+10]=o.z,L[le+C+11]=ne.itemSize===4?o.w:1)}}_={count:v,texture:B,size:new Ft(w,F)},a.set(p,_),p.addEventListener("dispose",I)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",u.morphTexture,i);else{let y=0;for(let R=0;R<d.length;R++)y+=d[R];const M=p.morphTargetsRelative?1:1-y;m.getUniforms().setValue(s,"morphTargetBaseInfluence",M),m.getUniforms().setValue(s,"morphTargetInfluences",d)}m.getUniforms().setValue(s,"morphTargetsTexture",_.texture,i),m.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:c}}function CE(s,e,i,a,o){let c=new WeakMap;function u(d){const g=o.render.frame,v=d.geometry,_=e.get(d,v);if(c.get(_)!==g&&(e.update(_),c.set(_,g)),d.isInstancedMesh&&(d.hasEventListener("dispose",m)===!1&&d.addEventListener("dispose",m),c.get(d)!==g&&(i.update(d.instanceMatrix,s.ARRAY_BUFFER),d.instanceColor!==null&&i.update(d.instanceColor,s.ARRAY_BUFFER),c.set(d,g))),d.isSkinnedMesh){const y=d.skeleton;c.get(y)!==g&&(y.update(),c.set(y,g))}return _}function p(){c=new WeakMap}function m(d){const g=d.target;g.removeEventListener("dispose",m),a.releaseStatesOfObject(g),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:u,dispose:p}}const DE={[dx]:"LINEAR_TONE_MAPPING",[hx]:"REINHARD_TONE_MAPPING",[px]:"CINEON_TONE_MAPPING",[mx]:"ACES_FILMIC_TONE_MAPPING",[_x]:"AGX_TONE_MAPPING",[vx]:"NEUTRAL_TONE_MAPPING",[gx]:"CUSTOM_TONE_MAPPING"};function LE(s,e,i,a,o,c){const u=new Ia(e,i,{type:s,depthBuffer:o,stencilBuffer:c,samples:a?4:0,depthTexture:o?new hl(e,i):void 0}),p=new Ia(e,i,{type:Nr,depthBuffer:!1,stencilBuffer:!1}),m=new pi;m.setAttribute("position",new Di([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Di([0,2,0,0,2,0],2));const d=new TS({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Fi(m,d),v=new Bx(-1,1,1,-1,0,1);let _=null,y=null,M=!1,R,S=null,x=[],N=!1;this.setSize=function(A,w){u.setSize(A,w),p.setSize(A,w);for(let F=0;F<x.length;F++){const L=x[F];L.setSize&&L.setSize(A,w)}},this.setEffects=function(A){x=A,N=x.length>0&&x[0].isRenderPass===!0;const w=u.width,F=u.height;for(let L=0;L<x.length;L++){const B=x[L];B.setSize&&B.setSize(w,F)}},this.begin=function(A,w){if(M||A.toneMapping===$a&&x.length===0)return!1;if(S=w,w!==null){const F=w.width,L=w.height;(u.width!==F||u.height!==L)&&this.setSize(F,L)}return N===!1&&A.setRenderTarget(u),R=A.toneMapping,A.toneMapping=$a,!0},this.hasRenderPass=function(){return N},this.end=function(A,w){A.toneMapping=R,M=!0;let F=u,L=p;for(let B=0;B<x.length;B++){const E=x[B];if(E.enabled!==!1&&(E.render(A,L,F,w),E.needsSwap!==!1)){const I=F;F=L,L=I}}if(_!==A.outputColorSpace||y!==A.toneMapping){_=A.outputColorSpace,y=A.toneMapping,d.defines={},Jt.getTransfer(_)===mn&&(d.defines.SRGB_TRANSFER="");const B=DE[y];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=F.texture,A.setRenderTarget(S),A.render(g,v),S=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){u.depthTexture&&u.depthTexture.dispose(),u.dispose(),p.dispose(),m.dispose(),d.dispose()}}const kx=new Ci,Tm=new hl(1,1),Xx=new Rx,Wx=new Z2,Yx=new Ox,cv=[],uv=[],fv=new Float32Array(16),dv=new Float32Array(9),hv=new Float32Array(4);function xl(s,e,i){const a=s[0];if(a<=0||a>0)return s;const o=e*i;let c=cv[o];if(c===void 0&&(c=new Float32Array(o),cv[o]=c),e!==0){a.toArray(c,0);for(let u=1,p=0;u!==e;++u)p+=i,s[u].toArray(c,p)}return c}function oi(s,e){if(s.length!==e.length)return!1;for(let i=0,a=s.length;i<a;i++)if(s[i]!==e[i])return!1;return!0}function li(s,e){for(let i=0,a=e.length;i<a;i++)s[i]=e[i]}function Wf(s,e){let i=uv[e];i===void 0&&(i=new Int32Array(e),uv[e]=i);for(let a=0;a!==e;++a)i[a]=s.allocateTextureUnit();return i}function NE(s,e){const i=this.cache;i[0]!==e&&(s.uniform1f(this.addr,e),i[0]=e)}function UE(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(oi(i,e))return;s.uniform2fv(this.addr,e),li(i,e)}}function PE(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(oi(i,e))return;s.uniform3fv(this.addr,e),li(i,e)}}function OE(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(oi(i,e))return;s.uniform4fv(this.addr,e),li(i,e)}}function IE(s,e){const i=this.cache,a=e.elements;if(a===void 0){if(oi(i,e))return;s.uniformMatrix2fv(this.addr,!1,e),li(i,e)}else{if(oi(i,a))return;hv.set(a),s.uniformMatrix2fv(this.addr,!1,hv),li(i,a)}}function FE(s,e){const i=this.cache,a=e.elements;if(a===void 0){if(oi(i,e))return;s.uniformMatrix3fv(this.addr,!1,e),li(i,e)}else{if(oi(i,a))return;dv.set(a),s.uniformMatrix3fv(this.addr,!1,dv),li(i,a)}}function zE(s,e){const i=this.cache,a=e.elements;if(a===void 0){if(oi(i,e))return;s.uniformMatrix4fv(this.addr,!1,e),li(i,e)}else{if(oi(i,a))return;fv.set(a),s.uniformMatrix4fv(this.addr,!1,fv),li(i,a)}}function BE(s,e){const i=this.cache;i[0]!==e&&(s.uniform1i(this.addr,e),i[0]=e)}function HE(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(oi(i,e))return;s.uniform2iv(this.addr,e),li(i,e)}}function GE(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(oi(i,e))return;s.uniform3iv(this.addr,e),li(i,e)}}function VE(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(oi(i,e))return;s.uniform4iv(this.addr,e),li(i,e)}}function kE(s,e){const i=this.cache;i[0]!==e&&(s.uniform1ui(this.addr,e),i[0]=e)}function XE(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(oi(i,e))return;s.uniform2uiv(this.addr,e),li(i,e)}}function WE(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(oi(i,e))return;s.uniform3uiv(this.addr,e),li(i,e)}}function YE(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(oi(i,e))return;s.uniform4uiv(this.addr,e),li(i,e)}}function qE(s,e,i){const a=this.cache,o=i.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o);let c;this.type===s.SAMPLER_2D_SHADOW?(Tm.compareFunction=i.isReversedDepthBuffer()?Vm:Gm,c=Tm):c=kx,i.setTexture2D(e||c,o)}function jE(s,e,i){const a=this.cache,o=i.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o),i.setTexture3D(e||Wx,o)}function ZE(s,e,i){const a=this.cache,o=i.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o),i.setTextureCube(e||Yx,o)}function KE(s,e,i){const a=this.cache,o=i.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o),i.setTexture2DArray(e||Xx,o)}function QE(s){switch(s){case 5126:return NE;case 35664:return UE;case 35665:return PE;case 35666:return OE;case 35674:return IE;case 35675:return FE;case 35676:return zE;case 5124:case 35670:return BE;case 35667:case 35671:return HE;case 35668:case 35672:return GE;case 35669:case 35673:return VE;case 5125:return kE;case 36294:return XE;case 36295:return WE;case 36296:return YE;case 35678:case 36198:case 36298:case 36306:case 35682:return qE;case 35679:case 36299:case 36307:return jE;case 35680:case 36300:case 36308:case 36293:return ZE;case 36289:case 36303:case 36311:case 36292:return KE}}function JE(s,e){s.uniform1fv(this.addr,e)}function $E(s,e){const i=xl(e,this.size,2);s.uniform2fv(this.addr,i)}function eT(s,e){const i=xl(e,this.size,3);s.uniform3fv(this.addr,i)}function tT(s,e){const i=xl(e,this.size,4);s.uniform4fv(this.addr,i)}function nT(s,e){const i=xl(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,i)}function iT(s,e){const i=xl(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,i)}function aT(s,e){const i=xl(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,i)}function rT(s,e){s.uniform1iv(this.addr,e)}function sT(s,e){s.uniform2iv(this.addr,e)}function oT(s,e){s.uniform3iv(this.addr,e)}function lT(s,e){s.uniform4iv(this.addr,e)}function cT(s,e){s.uniform1uiv(this.addr,e)}function uT(s,e){s.uniform2uiv(this.addr,e)}function fT(s,e){s.uniform3uiv(this.addr,e)}function dT(s,e){s.uniform4uiv(this.addr,e)}function hT(s,e,i){const a=this.cache,o=e.length,c=Wf(i,o);oi(a,c)||(s.uniform1iv(this.addr,c),li(a,c));let u;this.type===s.SAMPLER_2D_SHADOW?u=Tm:u=kx;for(let p=0;p!==o;++p)i.setTexture2D(e[p]||u,c[p])}function pT(s,e,i){const a=this.cache,o=e.length,c=Wf(i,o);oi(a,c)||(s.uniform1iv(this.addr,c),li(a,c));for(let u=0;u!==o;++u)i.setTexture3D(e[u]||Wx,c[u])}function mT(s,e,i){const a=this.cache,o=e.length,c=Wf(i,o);oi(a,c)||(s.uniform1iv(this.addr,c),li(a,c));for(let u=0;u!==o;++u)i.setTextureCube(e[u]||Yx,c[u])}function gT(s,e,i){const a=this.cache,o=e.length,c=Wf(i,o);oi(a,c)||(s.uniform1iv(this.addr,c),li(a,c));for(let u=0;u!==o;++u)i.setTexture2DArray(e[u]||Xx,c[u])}function _T(s){switch(s){case 5126:return JE;case 35664:return $E;case 35665:return eT;case 35666:return tT;case 35674:return nT;case 35675:return iT;case 35676:return aT;case 5124:case 35670:return rT;case 35667:case 35671:return sT;case 35668:case 35672:return oT;case 35669:case 35673:return lT;case 5125:return cT;case 36294:return uT;case 36295:return fT;case 36296:return dT;case 35678:case 36198:case 36298:case 36306:case 35682:return hT;case 35679:case 36299:case 36307:return pT;case 35680:case 36300:case 36308:case 36293:return mT;case 36289:case 36303:case 36311:case 36292:return gT}}class vT{constructor(e,i,a){this.id=e,this.addr=a,this.cache=[],this.type=i.type,this.setValue=QE(i.type)}}class xT{constructor(e,i,a){this.id=e,this.addr=a,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=_T(i.type)}}class yT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,a){const o=this.seq;for(let c=0,u=o.length;c!==u;++c){const p=o[c];p.setValue(e,i[p.id],a)}}}const wp=/(\w+)(\])?(\[|\.)?/g;function pv(s,e){s.seq.push(e),s.map[e.id]=e}function bT(s,e,i){const a=s.name,o=a.length;for(wp.lastIndex=0;;){const c=wp.exec(a),u=wp.lastIndex;let p=c[1];const m=c[2]==="]",d=c[3];if(m&&(p=p|0),d===void 0||d==="["&&u+2===o){pv(i,d===void 0?new vT(p,s,e):new xT(p,s,e));break}else{let v=i.map[p];v===void 0&&(v=new yT(p),pv(i,v)),i=v}}}class Af{constructor(e,i){this.seq=[],this.map={};const a=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let u=0;u<a;++u){const p=e.getActiveUniform(i,u),m=e.getUniformLocation(i,p.name);bT(p,m,this)}const o=[],c=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):c.push(u);o.length>0&&(this.seq=o.concat(c))}setValue(e,i,a,o){const c=this.map[i];c!==void 0&&c.setValue(e,a,o)}setOptional(e,i,a){const o=i[a];o!==void 0&&this.setValue(e,a,o)}static upload(e,i,a,o){for(let c=0,u=i.length;c!==u;++c){const p=i[c],m=a[p.id];m.needsUpdate!==!1&&p.setValue(e,m.value,o)}}static seqWithValue(e,i){const a=[];for(let o=0,c=e.length;o!==c;++o){const u=e[o];u.id in i&&a.push(u)}return a}}function mv(s,e,i){const a=s.createShader(e);return s.shaderSource(a,i),s.compileShader(a),a}const ST=37297;let MT=0;function ET(s,e){const i=s.split(`
`),a=[],o=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let u=o;u<c;u++){const p=u+1;a.push(`${p===e?">":" "} ${p}: ${i[u]}`)}return a.join(`
`)}const gv=new Ct;function TT(s){Jt._getMatrix(gv,Jt.workingColorSpace,s);const e=`mat3( ${gv.elements.map(i=>i.toFixed(4))} )`;switch(Jt.getTransfer(s)){case Lf:return[e,"LinearTransferOETF"];case mn:return[e,"sRGBTransferOETF"];default:return St("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function _v(s,e,i){const a=s.getShaderParameter(e,s.COMPILE_STATUS),c=(s.getShaderInfoLog(e)||"").trim();if(a&&c==="")return"";const u=/ERROR: 0:(\d+)/.exec(c);if(u){const p=parseInt(u[1]);return i.toUpperCase()+`

`+c+`

`+ET(s.getShaderSource(e),p)}else return c}function AT(s,e){const i=TT(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const wT={[dx]:"Linear",[hx]:"Reinhard",[px]:"Cineon",[mx]:"ACESFilmic",[_x]:"AgX",[vx]:"Neutral",[gx]:"Custom"};function RT(s,e){const i=wT[e];return i===void 0?(St("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const _f=new ae;function CT(){Jt.getLuminanceCoefficients(_f);const s=_f.x.toFixed(4),e=_f.y.toFixed(4),i=_f.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DT(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ec).join(`
`)}function LT(s){const e=[];for(const i in s){const a=s[i];a!==!1&&e.push("#define "+i+" "+a)}return e.join(`
`)}function NT(s,e){const i={},a=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<a;o++){const c=s.getActiveAttrib(e,o),u=c.name;let p=1;c.type===s.FLOAT_MAT2&&(p=2),c.type===s.FLOAT_MAT3&&(p=3),c.type===s.FLOAT_MAT4&&(p=4),i[u]={type:c.type,location:s.getAttribLocation(e,u),locationSize:p}}return i}function Ec(s){return s!==""}function vv(s,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xv(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const UT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Am(s){return s.replace(UT,OT)}const PT=new Map;function OT(s,e){let i=Ot[e];if(i===void 0){const a=PT.get(e);if(a!==void 0)i=Ot[a],St('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,a);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Am(i)}const IT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yv(s){return s.replace(IT,FT)}function FT(s,e,i,a){let o="";for(let c=parseInt(e);c<parseInt(i);c++)o+=a.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function bv(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const zT={[bf]:"SHADOWMAP_TYPE_PCF",[Mc]:"SHADOWMAP_TYPE_VSM"};function BT(s){return zT[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const HT={[io]:"ENVMAP_TYPE_CUBE",[dl]:"ENVMAP_TYPE_CUBE",[Gf]:"ENVMAP_TYPE_CUBE_UV"};function GT(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":HT[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const VT={[dl]:"ENVMAP_MODE_REFRACTION"};function kT(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":VT[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const XT={[fx]:"ENVMAP_BLENDING_MULTIPLY",[h2]:"ENVMAP_BLENDING_MIX",[p2]:"ENVMAP_BLENDING_ADD"};function WT(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":XT[s.combine]||"ENVMAP_BLENDING_NONE"}function YT(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,a=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:a,maxMip:i}}function qT(s,e,i,a){const o=s.getContext(),c=i.defines;let u=i.vertexShader,p=i.fragmentShader;const m=BT(i),d=GT(i),g=kT(i),v=WT(i),_=YT(i),y=DT(i),M=LT(c),R=o.createProgram();let S,x,N=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(Ec).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(Ec).join(`
`),x.length>0&&(x+=`
`)):(S=[bv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ec).join(`
`),x=[bv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+d:"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==$a?"#define TONE_MAPPING":"",i.toneMapping!==$a?Ot.tonemapping_pars_fragment:"",i.toneMapping!==$a?RT("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,AT("linearToOutputTexel",i.outputColorSpace),CT(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ec).join(`
`)),u=Am(u),u=vv(u,i),u=xv(u,i),p=Am(p),p=vv(p,i),p=xv(p,i),u=yv(u),p=yv(p),i.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,S=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",i.glslVersion===C_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===C_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const A=N+S+u,w=N+x+p,F=mv(o,o.VERTEX_SHADER,A),L=mv(o,o.FRAGMENT_SHADER,w);o.attachShader(R,F),o.attachShader(R,L),i.index0AttributeName!==void 0?o.bindAttribLocation(R,0,i.index0AttributeName):i.hasPositionAttribute===!0&&o.bindAttribLocation(R,0,"position"),o.linkProgram(R);function B(k){if(s.debug.checkShaderErrors){const X=o.getProgramInfoLog(R)||"",ne=o.getShaderInfoLog(F)||"",le=o.getShaderInfoLog(L)||"",Q=X.trim(),C=ne.trim(),z=le.trim();let Z=!0,H=!0;if(o.getProgramParameter(R,o.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,R,F,L);else{const K=_v(o,F,"vertex"),P=_v(o,L,"fragment");$t("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(R,o.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+Q+`
`+K+`
`+P)}else Q!==""?St("WebGLProgram: Program Info Log:",Q):(C===""||z==="")&&(H=!1);H&&(k.diagnostics={runnable:Z,programLog:Q,vertexShader:{log:C,prefix:S},fragmentShader:{log:z,prefix:x}})}o.deleteShader(F),o.deleteShader(L),E=new Af(o,R),I=NT(o,R)}let E;this.getUniforms=function(){return E===void 0&&B(this),E};let I;this.getAttributes=function(){return I===void 0&&B(this),I};let Y=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=o.getProgramParameter(R,ST)),Y},this.destroy=function(){a.releaseStatesOfProgram(this),o.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=MT++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=F,this.fragmentShader=L,this}let jT=0;class ZT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,a){const o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const a of i)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let a=i.get(e);return a===void 0&&(a=new Set,i.set(e,a)),a}_getShaderStage(e){const i=this.shaderCache;let a=i.get(e);return a===void 0&&(a=new KT(e),i.set(e,a)),a}}class KT{constructor(e){this.id=jT++,this.code=e,this.usedTimes=0}}function QT(s){return s===ao||s===Rf||s===Cf}function JT(s,e,i,a,o,c){const u=new Cx,p=new ZT,m=new Set,d=[],g=new Map,v=a.logarithmicDepthBuffer;let _=a.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(E){return m.add(E),E===0?"uv":`uv${E}`}function R(E,I,Y,k,X,ne){const le=k.fog,Q=X.geometry,C=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,z=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,Z=e.get(E.envMap||C,z),H=Z&&Z.mapping===Gf?Z.image.height:null,K=y[E.type];E.precision!==null&&(_=a.getMaxPrecision(E.precision),_!==E.precision&&St("WebGLProgram.getParameters:",E.precision,"not supported, using",_,"instead."));const P=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,O=P!==void 0?P.length:0;let ie=0;Q.morphAttributes.position!==void 0&&(ie=1),Q.morphAttributes.normal!==void 0&&(ie=2),Q.morphAttributes.color!==void 0&&(ie=3);let ce,ye,G,ee;if(K){const Ye=Ka[K];ce=Ye.vertexShader,ye=Ye.fragmentShader}else{ce=E.vertexShader,ye=E.fragmentShader;const Ye=p.getVertexShaderStage(E),gn=p.getFragmentShaderStage(E);p.update(E,Ye,gn),G=Ye.id,ee=gn.id}const he=s.getRenderTarget(),Ue=s.state.buffers.depth.getReversed(),Ze=X.isInstancedMesh===!0,ke=X.isBatchedMesh===!0,mt=!!E.map,ot=!!E.matcap,Ne=!!Z,Le=!!E.aoMap,ft=!!E.lightMap,Wt=!!E.bumpMap&&E.wireframe===!1,It=!!E.normalMap,tt=!!E.displacementMap,nt=!!E.emissiveMap,it=!!E.metalnessMap,vt=!!E.roughnessMap,j=E.anisotropy>0,at=E.clearcoat>0,Ut=E.dispersion>0,V=E.iridescence>0,T=E.sheen>0,se=E.transmission>0,ue=j&&!!E.anisotropyMap,xe=at&&!!E.clearcoatMap,Ae=at&&!!E.clearcoatNormalMap,Pe=at&&!!E.clearcoatRoughnessMap,Me=V&&!!E.iridescenceMap,Se=V&&!!E.iridescenceThicknessMap,Ie=T&&!!E.sheenColorMap,Ke=T&&!!E.sheenRoughnessMap,ze=!!E.specularMap,Be=!!E.specularColorMap,ht=!!E.specularIntensityMap,pt=se&&!!E.transmissionMap,Mt=se&&!!E.thicknessMap,$=!!E.gradientMap,Fe=!!E.alphaMap,Ee=E.alphaTest>0,Oe=!!E.alphaHash,We=!!E.extensions;let De=$a;E.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(De=s.toneMapping);const rt={shaderID:K,shaderType:E.type,shaderName:E.name,vertexShader:ce,fragmentShader:ye,defines:E.defines,customVertexShaderID:G,customFragmentShaderID:ee,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:_,batching:ke,batchingColor:ke&&X._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&X.instanceColor!==null,instancingMorph:Ze&&X.morphTexture!==null,outputColorSpace:he===null?s.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:mt,matcap:ot,envMap:Ne,envMapMode:Ne&&Z.mapping,envMapCubeUVHeight:H,aoMap:Le,lightMap:ft,bumpMap:Wt,normalMap:It,displacementMap:tt,emissiveMap:nt,normalMapObjectSpace:It&&E.normalMapType===_2,normalMapTangentSpace:It&&E.normalMapType===T_,packedNormalMap:It&&E.normalMapType===T_&&QT(E.normalMap.format),metalnessMap:it,roughnessMap:vt,anisotropy:j,anisotropyMap:ue,clearcoat:at,clearcoatMap:xe,clearcoatNormalMap:Ae,clearcoatRoughnessMap:Pe,dispersion:Ut,iridescence:V,iridescenceMap:Me,iridescenceThicknessMap:Se,sheen:T,sheenColorMap:Ie,sheenRoughnessMap:Ke,specularMap:ze,specularColorMap:Be,specularIntensityMap:ht,transmission:se,transmissionMap:pt,thicknessMap:Mt,gradientMap:$,opaque:E.transparent===!1&&E.blending===rl&&E.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Ee,alphaHash:Oe,combine:E.combine,mapUv:mt&&M(E.map.channel),aoMapUv:Le&&M(E.aoMap.channel),lightMapUv:ft&&M(E.lightMap.channel),bumpMapUv:Wt&&M(E.bumpMap.channel),normalMapUv:It&&M(E.normalMap.channel),displacementMapUv:tt&&M(E.displacementMap.channel),emissiveMapUv:nt&&M(E.emissiveMap.channel),metalnessMapUv:it&&M(E.metalnessMap.channel),roughnessMapUv:vt&&M(E.roughnessMap.channel),anisotropyMapUv:ue&&M(E.anisotropyMap.channel),clearcoatMapUv:xe&&M(E.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&M(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&M(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&M(E.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&M(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&M(E.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&M(E.sheenRoughnessMap.channel),specularMapUv:ze&&M(E.specularMap.channel),specularColorMapUv:Be&&M(E.specularColorMap.channel),specularIntensityMapUv:ht&&M(E.specularIntensityMap.channel),transmissionMapUv:pt&&M(E.transmissionMap.channel),thicknessMapUv:Mt&&M(E.thicknessMap.channel),alphaMapUv:Fe&&M(E.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(It||j),vertexNormals:!!Q.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!Q.attributes.uv&&(mt||Fe),fog:!!le,useFog:E.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||Q.attributes.normal===void 0&&It===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Ue,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:ie,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numLightProbeGrids:ne.length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&Y.length>0,shadowMapType:s.shadowMap.type,toneMapping:De,decodeVideoTexture:mt&&E.map.isVideoTexture===!0&&Jt.getTransfer(E.map.colorSpace)===mn,decodeVideoTextureEmissive:nt&&E.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(E.emissiveMap.colorSpace)===mn,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Sa,flipSided:E.side===Yi,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:We&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&E.extensions.multiDraw===!0||ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return rt.vertexUv1s=m.has(1),rt.vertexUv2s=m.has(2),rt.vertexUv3s=m.has(3),m.clear(),rt}function S(E){const I=[];if(E.shaderID?I.push(E.shaderID):(I.push(E.customVertexShaderID),I.push(E.customFragmentShaderID)),E.defines!==void 0)for(const Y in E.defines)I.push(Y),I.push(E.defines[Y]);return E.isRawShaderMaterial===!1&&(x(I,E),N(I,E),I.push(s.outputColorSpace)),I.push(E.customProgramCacheKey),I.join()}function x(E,I){E.push(I.precision),E.push(I.outputColorSpace),E.push(I.envMapMode),E.push(I.envMapCubeUVHeight),E.push(I.mapUv),E.push(I.alphaMapUv),E.push(I.lightMapUv),E.push(I.aoMapUv),E.push(I.bumpMapUv),E.push(I.normalMapUv),E.push(I.displacementMapUv),E.push(I.emissiveMapUv),E.push(I.metalnessMapUv),E.push(I.roughnessMapUv),E.push(I.anisotropyMapUv),E.push(I.clearcoatMapUv),E.push(I.clearcoatNormalMapUv),E.push(I.clearcoatRoughnessMapUv),E.push(I.iridescenceMapUv),E.push(I.iridescenceThicknessMapUv),E.push(I.sheenColorMapUv),E.push(I.sheenRoughnessMapUv),E.push(I.specularMapUv),E.push(I.specularColorMapUv),E.push(I.specularIntensityMapUv),E.push(I.transmissionMapUv),E.push(I.thicknessMapUv),E.push(I.combine),E.push(I.fogExp2),E.push(I.sizeAttenuation),E.push(I.morphTargetsCount),E.push(I.morphAttributeCount),E.push(I.numDirLights),E.push(I.numPointLights),E.push(I.numSpotLights),E.push(I.numSpotLightMaps),E.push(I.numHemiLights),E.push(I.numRectAreaLights),E.push(I.numDirLightShadows),E.push(I.numPointLightShadows),E.push(I.numSpotLightShadows),E.push(I.numSpotLightShadowsWithMaps),E.push(I.numLightProbes),E.push(I.shadowMapType),E.push(I.toneMapping),E.push(I.numClippingPlanes),E.push(I.numClipIntersection),E.push(I.depthPacking)}function N(E,I){u.disableAll(),I.instancing&&u.enable(0),I.instancingColor&&u.enable(1),I.instancingMorph&&u.enable(2),I.matcap&&u.enable(3),I.envMap&&u.enable(4),I.normalMapObjectSpace&&u.enable(5),I.normalMapTangentSpace&&u.enable(6),I.clearcoat&&u.enable(7),I.iridescence&&u.enable(8),I.alphaTest&&u.enable(9),I.vertexColors&&u.enable(10),I.vertexAlphas&&u.enable(11),I.vertexUv1s&&u.enable(12),I.vertexUv2s&&u.enable(13),I.vertexUv3s&&u.enable(14),I.vertexTangents&&u.enable(15),I.anisotropy&&u.enable(16),I.alphaHash&&u.enable(17),I.batching&&u.enable(18),I.dispersion&&u.enable(19),I.batchingColor&&u.enable(20),I.gradientMap&&u.enable(21),I.packedNormalMap&&u.enable(22),I.vertexNormals&&u.enable(23),E.push(u.mask),u.disableAll(),I.fog&&u.enable(0),I.useFog&&u.enable(1),I.flatShading&&u.enable(2),I.logarithmicDepthBuffer&&u.enable(3),I.reversedDepthBuffer&&u.enable(4),I.skinning&&u.enable(5),I.morphTargets&&u.enable(6),I.morphNormals&&u.enable(7),I.morphColors&&u.enable(8),I.premultipliedAlpha&&u.enable(9),I.shadowMapEnabled&&u.enable(10),I.doubleSided&&u.enable(11),I.flipSided&&u.enable(12),I.useDepthPacking&&u.enable(13),I.dithering&&u.enable(14),I.transmission&&u.enable(15),I.sheen&&u.enable(16),I.opaque&&u.enable(17),I.pointsUvs&&u.enable(18),I.decodeVideoTexture&&u.enable(19),I.decodeVideoTextureEmissive&&u.enable(20),I.alphaToCoverage&&u.enable(21),I.numLightProbeGrids>0&&u.enable(22),I.hasPositionAttribute&&u.enable(23),E.push(u.mask)}function A(E){const I=y[E.type];let Y;if(I){const k=Ka[I];Y=SS.clone(k.uniforms)}else Y=E.uniforms;return Y}function w(E,I){let Y=g.get(I);return Y!==void 0?++Y.usedTimes:(Y=new qT(s,I,E,o),d.push(Y),g.set(I,Y)),Y}function F(E){if(--E.usedTimes===0){const I=d.indexOf(E);d[I]=d[d.length-1],d.pop(),g.delete(E.cacheKey),E.destroy()}}function L(E){p.remove(E)}function B(){p.dispose()}return{getParameters:R,getProgramCacheKey:S,getUniforms:A,acquireProgram:w,releaseProgram:F,releaseShaderCache:L,programs:d,dispose:B}}function $T(){let s=new WeakMap;function e(u){return s.has(u)}function i(u){let p=s.get(u);return p===void 0&&(p={},s.set(u,p)),p}function a(u){s.delete(u)}function o(u,p,m){s.get(u)[p]=m}function c(){s=new WeakMap}return{has:e,get:i,remove:a,update:o,dispose:c}}function eA(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Sv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Mv(){const s=[];let e=0;const i=[],a=[],o=[];function c(){e=0,i.length=0,a.length=0,o.length=0}function u(_){let y=0;return _.isInstancedMesh&&(y+=2),_.isSkinnedMesh&&(y+=1),y}function p(_,y,M,R,S,x){let N=s[e];return N===void 0?(N={id:_.id,object:_,geometry:y,material:M,materialVariant:u(_),groupOrder:R,renderOrder:_.renderOrder,z:S,group:x},s[e]=N):(N.id=_.id,N.object=_,N.geometry=y,N.material=M,N.materialVariant=u(_),N.groupOrder=R,N.renderOrder=_.renderOrder,N.z=S,N.group=x),e++,N}function m(_,y,M,R,S,x){const N=p(_,y,M,R,S,x);M.transmission>0?a.push(N):M.transparent===!0?o.push(N):i.push(N)}function d(_,y,M,R,S,x){const N=p(_,y,M,R,S,x);M.transmission>0?a.unshift(N):M.transparent===!0?o.unshift(N):i.unshift(N)}function g(_,y,M){i.length>1&&i.sort(_||eA),a.length>1&&a.sort(y||Sv),o.length>1&&o.sort(y||Sv),M&&(i.reverse(),a.reverse(),o.reverse())}function v(){for(let _=e,y=s.length;_<y;_++){const M=s[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:a,transparent:o,init:c,push:m,unshift:d,finish:v,sort:g}}function tA(){let s=new WeakMap;function e(a,o){const c=s.get(a);let u;return c===void 0?(u=new Mv,s.set(a,[u])):o>=c.length?(u=new Mv,c.push(u)):u=c[o],u}function i(){s=new WeakMap}return{get:e,dispose:i}}function nA(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new ae,color:new Gt};break;case"SpotLight":i={position:new ae,direction:new ae,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ae,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ae,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":i={color:new Gt,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return s[e.id]=i,i}}}function iA(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=i,i}}}let aA=0;function rA(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function sA(s){const e=new nA,i=iA(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)a.probe.push(new ae);const o=new ae,c=new Hn,u=new Hn;function p(d){let g=0,v=0,_=0;for(let I=0;I<9;I++)a.probe[I].set(0,0,0);let y=0,M=0,R=0,S=0,x=0,N=0,A=0,w=0,F=0,L=0,B=0;d.sort(rA);for(let I=0,Y=d.length;I<Y;I++){const k=d[I],X=k.color,ne=k.intensity,le=k.distance;let Q=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===ao?Q=k.shadow.map.texture:Q=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)g+=X.r*ne,v+=X.g*ne,_+=X.b*ne;else if(k.isLightProbe){for(let C=0;C<9;C++)a.probe[C].addScaledVector(k.sh.coefficients[C],ne);B++}else if(k.isDirectionalLight){const C=e.get(k);if(C.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const z=k.shadow,Z=i.get(k);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,a.directionalShadow[y]=Z,a.directionalShadowMap[y]=Q,a.directionalShadowMatrix[y]=k.shadow.matrix,N++}a.directional[y]=C,y++}else if(k.isSpotLight){const C=e.get(k);C.position.setFromMatrixPosition(k.matrixWorld),C.color.copy(X).multiplyScalar(ne),C.distance=le,C.coneCos=Math.cos(k.angle),C.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),C.decay=k.decay,a.spot[R]=C;const z=k.shadow;if(k.map&&(a.spotLightMap[F]=k.map,F++,z.updateMatrices(k),k.castShadow&&L++),a.spotLightMatrix[R]=z.matrix,k.castShadow){const Z=i.get(k);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,a.spotShadow[R]=Z,a.spotShadowMap[R]=Q,w++}R++}else if(k.isRectAreaLight){const C=e.get(k);C.color.copy(X).multiplyScalar(ne),C.halfWidth.set(k.width*.5,0,0),C.halfHeight.set(0,k.height*.5,0),a.rectArea[S]=C,S++}else if(k.isPointLight){const C=e.get(k);if(C.color.copy(k.color).multiplyScalar(k.intensity),C.distance=k.distance,C.decay=k.decay,k.castShadow){const z=k.shadow,Z=i.get(k);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,Z.shadowCameraNear=z.camera.near,Z.shadowCameraFar=z.camera.far,a.pointShadow[M]=Z,a.pointShadowMap[M]=Q,a.pointShadowMatrix[M]=k.shadow.matrix,A++}a.point[M]=C,M++}else if(k.isHemisphereLight){const C=e.get(k);C.skyColor.copy(k.color).multiplyScalar(ne),C.groundColor.copy(k.groundColor).multiplyScalar(ne),a.hemi[x]=C,x++}}S>0&&(s.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Qe.LTC_FLOAT_1,a.rectAreaLTC2=Qe.LTC_FLOAT_2):(a.rectAreaLTC1=Qe.LTC_HALF_1,a.rectAreaLTC2=Qe.LTC_HALF_2)),a.ambient[0]=g,a.ambient[1]=v,a.ambient[2]=_;const E=a.hash;(E.directionalLength!==y||E.pointLength!==M||E.spotLength!==R||E.rectAreaLength!==S||E.hemiLength!==x||E.numDirectionalShadows!==N||E.numPointShadows!==A||E.numSpotShadows!==w||E.numSpotMaps!==F||E.numLightProbes!==B)&&(a.directional.length=y,a.spot.length=R,a.rectArea.length=S,a.point.length=M,a.hemi.length=x,a.directionalShadow.length=N,a.directionalShadowMap.length=N,a.pointShadow.length=A,a.pointShadowMap.length=A,a.spotShadow.length=w,a.spotShadowMap.length=w,a.directionalShadowMatrix.length=N,a.pointShadowMatrix.length=A,a.spotLightMatrix.length=w+F-L,a.spotLightMap.length=F,a.numSpotLightShadowsWithMaps=L,a.numLightProbes=B,E.directionalLength=y,E.pointLength=M,E.spotLength=R,E.rectAreaLength=S,E.hemiLength=x,E.numDirectionalShadows=N,E.numPointShadows=A,E.numSpotShadows=w,E.numSpotMaps=F,E.numLightProbes=B,a.version=aA++)}function m(d,g){let v=0,_=0,y=0,M=0,R=0;const S=g.matrixWorldInverse;for(let x=0,N=d.length;x<N;x++){const A=d[x];if(A.isDirectionalLight){const w=a.directional[v];w.direction.setFromMatrixPosition(A.matrixWorld),o.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(S),v++}else if(A.isSpotLight){const w=a.spot[y];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(S),w.direction.setFromMatrixPosition(A.matrixWorld),o.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(S),y++}else if(A.isRectAreaLight){const w=a.rectArea[M];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(S),u.identity(),c.copy(A.matrixWorld),c.premultiply(S),u.extractRotation(c),w.halfWidth.set(A.width*.5,0,0),w.halfHeight.set(0,A.height*.5,0),w.halfWidth.applyMatrix4(u),w.halfHeight.applyMatrix4(u),M++}else if(A.isPointLight){const w=a.point[_];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(S),_++}else if(A.isHemisphereLight){const w=a.hemi[R];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(S),R++}}}return{setup:p,setupView:m,state:a}}function Ev(s){const e=new sA(s),i=[],a=[],o=[];function c(_){v.camera=_,i.length=0,a.length=0,o.length=0}function u(_){i.push(_)}function p(_){a.push(_)}function m(_){o.push(_)}function d(){e.setup(i)}function g(_){e.setupView(i,_)}const v={lightsArray:i,shadowsArray:a,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:v,setupLights:d,setupLightsView:g,pushLight:u,pushShadow:p,pushLightProbeGrid:m}}function oA(s){let e=new WeakMap;function i(o,c=0){const u=e.get(o);let p;return u===void 0?(p=new Ev(s),e.set(o,[p])):c>=u.length?(p=new Ev(s),u.push(p)):p=u[c],p}function a(){e=new WeakMap}return{get:i,dispose:a}}const lA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cA=`uniform sampler2D shadow_pass;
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
}`,uA=[new ae(1,0,0),new ae(-1,0,0),new ae(0,1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1)],fA=[new ae(0,-1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1),new ae(0,-1,0),new ae(0,-1,0)],Tv=new Hn,xc=new ae,Rp=new ae;function dA(s,e,i){let a=new Px;const o=new Ft,c=new Ft,u=new Bn,p=new AS,m=new wS,d={},g=i.maxTextureSize,v={[_s]:Yi,[Yi]:_s,[Sa]:Sa},_=new Fa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:lA,fragmentShader:cA}),y=_.clone();y.defines.HORIZONTAL_PASS=1;const M=new pi;M.setAttribute("position",new ji(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Fi(M,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bf;let x=this.type;this.render=function(L,B,E){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||L.length===0)return;this.type===jb&&(St("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=bf);const I=s.getRenderTarget(),Y=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),X=s.state;X.setBlending(Dr),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const ne=x!==this.type;ne&&B.traverse(function(le){le.material&&(Array.isArray(le.material)?le.material.forEach(Q=>Q.needsUpdate=!0):le.material.needsUpdate=!0)});for(let le=0,Q=L.length;le<Q;le++){const C=L[le],z=C.shadow;if(z===void 0){St("WebGLShadowMap:",C,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;o.copy(z.mapSize);const Z=z.getFrameExtents();o.multiply(Z),c.copy(z.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(c.x=Math.floor(g/Z.x),o.x=c.x*Z.x,z.mapSize.x=c.x),o.y>g&&(c.y=Math.floor(g/Z.y),o.y=c.y*Z.y,z.mapSize.y=c.y));const H=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=H,z.map===null||ne===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Mc){if(C.isPointLight){St("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ia(o.x,o.y,{format:ao,type:Nr,minFilter:ni,magFilter:ni,generateMipmaps:!1}),z.map.texture.name=C.name+".shadowMap",z.map.depthTexture=new hl(o.x,o.y,Qa),z.map.depthTexture.name=C.name+".shadowMapDepth",z.map.depthTexture.format=Ur,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=bi,z.map.depthTexture.magFilter=bi}else C.isPointLight?(z.map=new Vx(o.x),z.map.depthTexture=new hS(o.x,er)):(z.map=new Ia(o.x,o.y),z.map.depthTexture=new hl(o.x,o.y,er)),z.map.depthTexture.name=C.name+".shadowMap",z.map.depthTexture.format=Ur,this.type===bf?(z.map.depthTexture.compareFunction=H?Vm:Gm,z.map.depthTexture.minFilter=ni,z.map.depthTexture.magFilter=ni):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=bi,z.map.depthTexture.magFilter=bi);z.camera.updateProjectionMatrix()}const K=z.map.isWebGLCubeRenderTarget?6:1;for(let P=0;P<K;P++){if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,P),s.clear();else{P===0&&(s.setRenderTarget(z.map),s.clear());const O=z.getViewport(P);u.set(c.x*O.x,c.y*O.y,c.x*O.z,c.y*O.w),X.viewport(u)}if(C.isPointLight){const O=z.camera,ie=z.matrix,ce=C.distance||O.far;ce!==O.far&&(O.far=ce,O.updateProjectionMatrix()),xc.setFromMatrixPosition(C.matrixWorld),O.position.copy(xc),Rp.copy(O.position),Rp.add(uA[P]),O.up.copy(fA[P]),O.lookAt(Rp),O.updateMatrixWorld(),ie.makeTranslation(-xc.x,-xc.y,-xc.z),Tv.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Tv,O.coordinateSystem,O.reversedDepth)}else z.updateMatrices(C);a=z.getFrustum(),w(B,E,z.camera,C,this.type)}z.isPointLightShadow!==!0&&this.type===Mc&&N(z,E),z.needsUpdate=!1}x=this.type,S.needsUpdate=!1,s.setRenderTarget(I,Y,k)};function N(L,B){const E=e.update(R);_.defines.VSM_SAMPLES!==L.blurSamples&&(_.defines.VSM_SAMPLES=L.blurSamples,y.defines.VSM_SAMPLES=L.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Ia(o.x,o.y,{format:ao,type:Nr})),_.uniforms.shadow_pass.value=L.map.depthTexture,_.uniforms.resolution.value=L.mapSize,_.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(B,null,E,_,R,null),y.uniforms.shadow_pass.value=L.mapPass.texture,y.uniforms.resolution.value=L.mapSize,y.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(B,null,E,y,R,null)}function A(L,B,E,I){let Y=null;const k=E.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(k!==void 0)Y=k;else if(Y=E.isPointLight===!0?m:p,s.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const X=Y.uuid,ne=B.uuid;let le=d[X];le===void 0&&(le={},d[X]=le);let Q=le[ne];Q===void 0&&(Q=Y.clone(),le[ne]=Q,B.addEventListener("dispose",F)),Y=Q}if(Y.visible=B.visible,Y.wireframe=B.wireframe,I===Mc?Y.side=B.shadowSide!==null?B.shadowSide:B.side:Y.side=B.shadowSide!==null?B.shadowSide:v[B.side],Y.alphaMap=B.alphaMap,Y.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,Y.map=B.map,Y.clipShadows=B.clipShadows,Y.clippingPlanes=B.clippingPlanes,Y.clipIntersection=B.clipIntersection,Y.displacementMap=B.displacementMap,Y.displacementScale=B.displacementScale,Y.displacementBias=B.displacementBias,Y.wireframeLinewidth=B.wireframeLinewidth,Y.linewidth=B.linewidth,E.isPointLight===!0&&Y.isMeshDistanceMaterial===!0){const X=s.properties.get(Y);X.light=E}return Y}function w(L,B,E,I,Y){if(L.visible===!1)return;if(L.layers.test(B.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&Y===Mc)&&(!L.frustumCulled||a.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,L.matrixWorld);const ne=e.update(L),le=L.material;if(Array.isArray(le)){const Q=ne.groups;for(let C=0,z=Q.length;C<z;C++){const Z=Q[C],H=le[Z.materialIndex];if(H&&H.visible){const K=A(L,H,I,Y);L.onBeforeShadow(s,L,B,E,ne,K,Z),s.renderBufferDirect(E,null,ne,K,L,Z),L.onAfterShadow(s,L,B,E,ne,K,Z)}}}else if(le.visible){const Q=A(L,le,I,Y);L.onBeforeShadow(s,L,B,E,ne,Q,null),s.renderBufferDirect(E,null,ne,Q,L,null),L.onAfterShadow(s,L,B,E,ne,Q,null)}}const X=L.children;for(let ne=0,le=X.length;ne<le;ne++)w(X[ne],B,E,I,Y)}function F(L){L.target.removeEventListener("dispose",F);for(const E in d){const I=d[E],Y=L.target.uuid;Y in I&&(I[Y].dispose(),delete I[Y])}}}function hA(s,e){function i(){let $=!1;const Fe=new Bn;let Ee=null;const Oe=new Bn(0,0,0,0);return{setMask:function(We){Ee!==We&&!$&&(s.colorMask(We,We,We,We),Ee=We)},setLocked:function(We){$=We},setClear:function(We,De,rt,Ye,gn){gn===!0&&(We*=Ye,De*=Ye,rt*=Ye),Fe.set(We,De,rt,Ye),Oe.equals(Fe)===!1&&(s.clearColor(We,De,rt,Ye),Oe.copy(Fe))},reset:function(){$=!1,Ee=null,Oe.set(-1,0,0,0)}}}function a(){let $=!1,Fe=!1,Ee=null,Oe=null,We=null;return{setReversed:function(De){if(Fe!==De){const rt=e.get("EXT_clip_control");De?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),Fe=De;const Ye=We;We=null,this.setClear(Ye)}},getReversed:function(){return Fe},setTest:function(De){De?he(s.DEPTH_TEST):Ue(s.DEPTH_TEST)},setMask:function(De){Ee!==De&&!$&&(s.depthMask(De),Ee=De)},setFunc:function(De){if(Fe&&(De=w2[De]),Oe!==De){switch(De){case Gp:s.depthFunc(s.NEVER);break;case Vp:s.depthFunc(s.ALWAYS);break;case kp:s.depthFunc(s.LESS);break;case fl:s.depthFunc(s.LEQUAL);break;case Xp:s.depthFunc(s.EQUAL);break;case Wp:s.depthFunc(s.GEQUAL);break;case Yp:s.depthFunc(s.GREATER);break;case qp:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Oe=De}},setLocked:function(De){$=De},setClear:function(De){We!==De&&(We=De,Fe&&(De=1-De),s.clearDepth(De))},reset:function(){$=!1,Ee=null,Oe=null,We=null,Fe=!1}}}function o(){let $=!1,Fe=null,Ee=null,Oe=null,We=null,De=null,rt=null,Ye=null,gn=null;return{setTest:function(Yt){$||(Yt?he(s.STENCIL_TEST):Ue(s.STENCIL_TEST))},setMask:function(Yt){Fe!==Yt&&!$&&(s.stencilMask(Yt),Fe=Yt)},setFunc:function(Yt,ii,An){(Ee!==Yt||Oe!==ii||We!==An)&&(s.stencilFunc(Yt,ii,An),Ee=Yt,Oe=ii,We=An)},setOp:function(Yt,ii,An){(De!==Yt||rt!==ii||Ye!==An)&&(s.stencilOp(Yt,ii,An),De=Yt,rt=ii,Ye=An)},setLocked:function(Yt){$=Yt},setClear:function(Yt){gn!==Yt&&(s.clearStencil(Yt),gn=Yt)},reset:function(){$=!1,Fe=null,Ee=null,Oe=null,We=null,De=null,rt=null,Ye=null,gn=null}}}const c=new i,u=new a,p=new o,m=new WeakMap,d=new WeakMap;let g={},v={},_={},y=new WeakMap,M=[],R=null,S=!1,x=null,N=null,A=null,w=null,F=null,L=null,B=null,E=new Gt(0,0,0),I=0,Y=!1,k=null,X=null,ne=null,le=null,Q=null;const C=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Z=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=Z>=2);let K=null,P={};const O=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),ce=new Bn().fromArray(O),ye=new Bn().fromArray(ie);function G($,Fe,Ee,Oe){const We=new Uint8Array(4),De=s.createTexture();s.bindTexture($,De),s.texParameteri($,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri($,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let rt=0;rt<Ee;rt++)$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?s.texImage3D(Fe,0,s.RGBA,1,1,Oe,0,s.RGBA,s.UNSIGNED_BYTE,We):s.texImage2D(Fe+rt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,We);return De}const ee={};ee[s.TEXTURE_2D]=G(s.TEXTURE_2D,s.TEXTURE_2D,1),ee[s.TEXTURE_CUBE_MAP]=G(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[s.TEXTURE_2D_ARRAY]=G(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ee[s.TEXTURE_3D]=G(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),p.setClear(0),he(s.DEPTH_TEST),u.setFunc(fl),Wt(!1),It(b_),he(s.CULL_FACE),Le(Dr);function he($){g[$]!==!0&&(s.enable($),g[$]=!0)}function Ue($){g[$]!==!1&&(s.disable($),g[$]=!1)}function Ze($,Fe){return _[$]!==Fe?(s.bindFramebuffer($,Fe),_[$]=Fe,$===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=Fe),$===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=Fe),!0):!1}function ke($,Fe){let Ee=M,Oe=!1;if($){Ee=y.get(Fe),Ee===void 0&&(Ee=[],y.set(Fe,Ee));const We=$.textures;if(Ee.length!==We.length||Ee[0]!==s.COLOR_ATTACHMENT0){for(let De=0,rt=We.length;De<rt;De++)Ee[De]=s.COLOR_ATTACHMENT0+De;Ee.length=We.length,Oe=!0}}else Ee[0]!==s.BACK&&(Ee[0]=s.BACK,Oe=!0);Oe&&s.drawBuffers(Ee)}function mt($){return R!==$?(s.useProgram($),R=$,!0):!1}const ot={[Qs]:s.FUNC_ADD,[Kb]:s.FUNC_SUBTRACT,[Qb]:s.FUNC_REVERSE_SUBTRACT};ot[Jb]=s.MIN,ot[$b]=s.MAX;const Ne={[e2]:s.ZERO,[t2]:s.ONE,[n2]:s.SRC_COLOR,[Bp]:s.SRC_ALPHA,[l2]:s.SRC_ALPHA_SATURATE,[s2]:s.DST_COLOR,[a2]:s.DST_ALPHA,[i2]:s.ONE_MINUS_SRC_COLOR,[Hp]:s.ONE_MINUS_SRC_ALPHA,[o2]:s.ONE_MINUS_DST_COLOR,[r2]:s.ONE_MINUS_DST_ALPHA,[c2]:s.CONSTANT_COLOR,[u2]:s.ONE_MINUS_CONSTANT_COLOR,[f2]:s.CONSTANT_ALPHA,[d2]:s.ONE_MINUS_CONSTANT_ALPHA};function Le($,Fe,Ee,Oe,We,De,rt,Ye,gn,Yt){if($===Dr){S===!0&&(Ue(s.BLEND),S=!1);return}if(S===!1&&(he(s.BLEND),S=!0),$!==Zb){if($!==x||Yt!==Y){if((N!==Qs||F!==Qs)&&(s.blendEquation(s.FUNC_ADD),N=Qs,F=Qs),Yt)switch($){case rl:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case S_:s.blendFunc(s.ONE,s.ONE);break;case M_:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case E_:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:$t("WebGLState: Invalid blending: ",$);break}else switch($){case rl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case S_:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case M_:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case E_:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",$);break}A=null,w=null,L=null,B=null,E.set(0,0,0),I=0,x=$,Y=Yt}return}We=We||Fe,De=De||Ee,rt=rt||Oe,(Fe!==N||We!==F)&&(s.blendEquationSeparate(ot[Fe],ot[We]),N=Fe,F=We),(Ee!==A||Oe!==w||De!==L||rt!==B)&&(s.blendFuncSeparate(Ne[Ee],Ne[Oe],Ne[De],Ne[rt]),A=Ee,w=Oe,L=De,B=rt),(Ye.equals(E)===!1||gn!==I)&&(s.blendColor(Ye.r,Ye.g,Ye.b,gn),E.copy(Ye),I=gn),x=$,Y=!1}function ft($,Fe){$.side===Sa?Ue(s.CULL_FACE):he(s.CULL_FACE);let Ee=$.side===Yi;Fe&&(Ee=!Ee),Wt(Ee),$.blending===rl&&$.transparent===!1?Le(Dr):Le($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),u.setFunc($.depthFunc),u.setTest($.depthTest),u.setMask($.depthWrite),c.setMask($.colorWrite);const Oe=$.stencilWrite;p.setTest(Oe),Oe&&(p.setMask($.stencilWriteMask),p.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),p.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),nt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):Ue(s.SAMPLE_ALPHA_TO_COVERAGE)}function Wt($){k!==$&&($?s.frontFace(s.CW):s.frontFace(s.CCW),k=$)}function It($){$!==Yb?(he(s.CULL_FACE),$!==X&&($===b_?s.cullFace(s.BACK):$===qb?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ue(s.CULL_FACE),X=$}function tt($){$!==ne&&(z&&s.lineWidth($),ne=$)}function nt($,Fe,Ee){$?(he(s.POLYGON_OFFSET_FILL),(le!==Fe||Q!==Ee)&&(le=Fe,Q=Ee,u.getReversed()&&(Fe=-Fe),s.polygonOffset(Fe,Ee))):Ue(s.POLYGON_OFFSET_FILL)}function it($){$?he(s.SCISSOR_TEST):Ue(s.SCISSOR_TEST)}function vt($){$===void 0&&($=s.TEXTURE0+C-1),K!==$&&(s.activeTexture($),K=$)}function j($,Fe,Ee){Ee===void 0&&(K===null?Ee=s.TEXTURE0+C-1:Ee=K);let Oe=P[Ee];Oe===void 0&&(Oe={type:void 0,texture:void 0},P[Ee]=Oe),(Oe.type!==$||Oe.texture!==Fe)&&(K!==Ee&&(s.activeTexture(Ee),K=Ee),s.bindTexture($,Fe||ee[$]),Oe.type=$,Oe.texture=Fe)}function at(){const $=P[K];$!==void 0&&$.type!==void 0&&(s.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function Ut(){try{s.compressedTexImage2D(...arguments)}catch($){$t("WebGLState:",$)}}function V(){try{s.compressedTexImage3D(...arguments)}catch($){$t("WebGLState:",$)}}function T(){try{s.texSubImage2D(...arguments)}catch($){$t("WebGLState:",$)}}function se(){try{s.texSubImage3D(...arguments)}catch($){$t("WebGLState:",$)}}function ue(){try{s.compressedTexSubImage2D(...arguments)}catch($){$t("WebGLState:",$)}}function xe(){try{s.compressedTexSubImage3D(...arguments)}catch($){$t("WebGLState:",$)}}function Ae(){try{s.texStorage2D(...arguments)}catch($){$t("WebGLState:",$)}}function Pe(){try{s.texStorage3D(...arguments)}catch($){$t("WebGLState:",$)}}function Me(){try{s.texImage2D(...arguments)}catch($){$t("WebGLState:",$)}}function Se(){try{s.texImage3D(...arguments)}catch($){$t("WebGLState:",$)}}function Ie($){return v[$]!==void 0?v[$]:s.getParameter($)}function Ke($,Fe){v[$]!==Fe&&(s.pixelStorei($,Fe),v[$]=Fe)}function ze($){ce.equals($)===!1&&(s.scissor($.x,$.y,$.z,$.w),ce.copy($))}function Be($){ye.equals($)===!1&&(s.viewport($.x,$.y,$.z,$.w),ye.copy($))}function ht($,Fe){let Ee=d.get(Fe);Ee===void 0&&(Ee=new WeakMap,d.set(Fe,Ee));let Oe=Ee.get($);Oe===void 0&&(Oe=s.getUniformBlockIndex(Fe,$.name),Ee.set($,Oe))}function pt($,Fe){const Oe=d.get(Fe).get($);m.get(Fe)!==Oe&&(s.uniformBlockBinding(Fe,Oe,$.__bindingPointIndex),m.set(Fe,Oe))}function Mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),g={},v={},K=null,P={},_={},y=new WeakMap,M=[],R=null,S=!1,x=null,N=null,A=null,w=null,F=null,L=null,B=null,E=new Gt(0,0,0),I=0,Y=!1,k=null,X=null,ne=null,le=null,Q=null,ce.set(0,0,s.canvas.width,s.canvas.height),ye.set(0,0,s.canvas.width,s.canvas.height),c.reset(),u.reset(),p.reset()}return{buffers:{color:c,depth:u,stencil:p},enable:he,disable:Ue,bindFramebuffer:Ze,drawBuffers:ke,useProgram:mt,setBlending:Le,setMaterial:ft,setFlipSided:Wt,setCullFace:It,setLineWidth:tt,setPolygonOffset:nt,setScissorTest:it,activeTexture:vt,bindTexture:j,unbindTexture:at,compressedTexImage2D:Ut,compressedTexImage3D:V,texImage2D:Me,texImage3D:Se,pixelStorei:Ke,getParameter:Ie,updateUBOMapping:ht,uniformBlockBinding:pt,texStorage2D:Ae,texStorage3D:Pe,texSubImage2D:T,texSubImage3D:se,compressedTexSubImage2D:ue,compressedTexSubImage3D:xe,scissor:ze,viewport:Be,reset:Mt}}function pA(s,e,i,a,o,c,u){const p=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ft,g=new WeakMap,v=new Set;let _;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function R(V,T){return M?new OffscreenCanvas(V,T):Uf("canvas")}function S(V,T,se){let ue=1;const xe=Ut(V);if((xe.width>se||xe.height>se)&&(ue=se/Math.max(xe.width,xe.height)),ue<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){const Ae=Math.floor(ue*xe.width),Pe=Math.floor(ue*xe.height);_===void 0&&(_=R(Ae,Pe));const Me=T?R(Ae,Pe):_;return Me.width=Ae,Me.height=Pe,Me.getContext("2d").drawImage(V,0,0,Ae,Pe),St("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+Ae+"x"+Pe+")."),Me}else return"data"in V&&St("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),V;return V}function x(V){return V.generateMipmaps}function N(V){s.generateMipmap(V)}function A(V){return V.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?s.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(V,T,se,ue,xe,Ae=!1){if(V!==null){if(s[V]!==void 0)return s[V];St("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let Pe;ue&&(Pe=e.get("EXT_texture_norm16"),Pe||St("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Me=T;if(T===s.RED&&(se===s.FLOAT&&(Me=s.R32F),se===s.HALF_FLOAT&&(Me=s.R16F),se===s.UNSIGNED_BYTE&&(Me=s.R8),se===s.UNSIGNED_SHORT&&Pe&&(Me=Pe.R16_EXT),se===s.SHORT&&Pe&&(Me=Pe.R16_SNORM_EXT)),T===s.RED_INTEGER&&(se===s.UNSIGNED_BYTE&&(Me=s.R8UI),se===s.UNSIGNED_SHORT&&(Me=s.R16UI),se===s.UNSIGNED_INT&&(Me=s.R32UI),se===s.BYTE&&(Me=s.R8I),se===s.SHORT&&(Me=s.R16I),se===s.INT&&(Me=s.R32I)),T===s.RG&&(se===s.FLOAT&&(Me=s.RG32F),se===s.HALF_FLOAT&&(Me=s.RG16F),se===s.UNSIGNED_BYTE&&(Me=s.RG8),se===s.UNSIGNED_SHORT&&Pe&&(Me=Pe.RG16_EXT),se===s.SHORT&&Pe&&(Me=Pe.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(se===s.UNSIGNED_BYTE&&(Me=s.RG8UI),se===s.UNSIGNED_SHORT&&(Me=s.RG16UI),se===s.UNSIGNED_INT&&(Me=s.RG32UI),se===s.BYTE&&(Me=s.RG8I),se===s.SHORT&&(Me=s.RG16I),se===s.INT&&(Me=s.RG32I)),T===s.RGB_INTEGER&&(se===s.UNSIGNED_BYTE&&(Me=s.RGB8UI),se===s.UNSIGNED_SHORT&&(Me=s.RGB16UI),se===s.UNSIGNED_INT&&(Me=s.RGB32UI),se===s.BYTE&&(Me=s.RGB8I),se===s.SHORT&&(Me=s.RGB16I),se===s.INT&&(Me=s.RGB32I)),T===s.RGBA_INTEGER&&(se===s.UNSIGNED_BYTE&&(Me=s.RGBA8UI),se===s.UNSIGNED_SHORT&&(Me=s.RGBA16UI),se===s.UNSIGNED_INT&&(Me=s.RGBA32UI),se===s.BYTE&&(Me=s.RGBA8I),se===s.SHORT&&(Me=s.RGBA16I),se===s.INT&&(Me=s.RGBA32I)),T===s.RGB&&(se===s.UNSIGNED_SHORT&&Pe&&(Me=Pe.RGB16_EXT),se===s.SHORT&&Pe&&(Me=Pe.RGB16_SNORM_EXT),se===s.UNSIGNED_INT_5_9_9_9_REV&&(Me=s.RGB9_E5),se===s.UNSIGNED_INT_10F_11F_11F_REV&&(Me=s.R11F_G11F_B10F)),T===s.RGBA){const Se=Ae?Lf:Jt.getTransfer(xe);se===s.FLOAT&&(Me=s.RGBA32F),se===s.HALF_FLOAT&&(Me=s.RGBA16F),se===s.UNSIGNED_BYTE&&(Me=Se===mn?s.SRGB8_ALPHA8:s.RGBA8),se===s.UNSIGNED_SHORT&&Pe&&(Me=Pe.RGBA16_EXT),se===s.SHORT&&Pe&&(Me=Pe.RGBA16_SNORM_EXT),se===s.UNSIGNED_SHORT_4_4_4_4&&(Me=s.RGBA4),se===s.UNSIGNED_SHORT_5_5_5_1&&(Me=s.RGB5_A1)}return(Me===s.R16F||Me===s.R32F||Me===s.RG16F||Me===s.RG32F||Me===s.RGBA16F||Me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function F(V,T){let se;return V?T===null||T===er||T===Dc?se=s.DEPTH24_STENCIL8:T===Qa?se=s.DEPTH32F_STENCIL8:T===Cc&&(se=s.DEPTH24_STENCIL8,St("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===er||T===Dc?se=s.DEPTH_COMPONENT24:T===Qa?se=s.DEPTH_COMPONENT32F:T===Cc&&(se=s.DEPTH_COMPONENT16),se}function L(V,T){return x(V)===!0||V.isFramebufferTexture&&V.minFilter!==bi&&V.minFilter!==ni?Math.log2(Math.max(T.width,T.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?T.mipmaps.length:1}function B(V){const T=V.target;T.removeEventListener("dispose",B),I(T),T.isVideoTexture&&g.delete(T),T.isHTMLTexture&&v.delete(T)}function E(V){const T=V.target;T.removeEventListener("dispose",E),k(T)}function I(V){const T=a.get(V);if(T.__webglInit===void 0)return;const se=V.source,ue=y.get(se);if(ue){const xe=ue[T.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&Y(V),Object.keys(ue).length===0&&y.delete(se)}a.remove(V)}function Y(V){const T=a.get(V);s.deleteTexture(T.__webglTexture);const se=V.source,ue=y.get(se);delete ue[T.__cacheKey],u.memory.textures--}function k(V){const T=a.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),a.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(T.__webglFramebuffer[ue]))for(let xe=0;xe<T.__webglFramebuffer[ue].length;xe++)s.deleteFramebuffer(T.__webglFramebuffer[ue][xe]);else s.deleteFramebuffer(T.__webglFramebuffer[ue]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ue])}else{if(Array.isArray(T.__webglFramebuffer))for(let ue=0;ue<T.__webglFramebuffer.length;ue++)s.deleteFramebuffer(T.__webglFramebuffer[ue]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ue=0;ue<T.__webglColorRenderbuffer.length;ue++)T.__webglColorRenderbuffer[ue]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ue]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const se=V.textures;for(let ue=0,xe=se.length;ue<xe;ue++){const Ae=a.get(se[ue]);Ae.__webglTexture&&(s.deleteTexture(Ae.__webglTexture),u.memory.textures--),a.remove(se[ue])}a.remove(V)}let X=0;function ne(){X=0}function le(){return X}function Q(V){X=V}function C(){const V=X;return V>=o.maxTextures&&St("WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+o.maxTextures),X+=1,V}function z(V){const T=[];return T.push(V.wrapS),T.push(V.wrapT),T.push(V.wrapR||0),T.push(V.magFilter),T.push(V.minFilter),T.push(V.anisotropy),T.push(V.internalFormat),T.push(V.format),T.push(V.type),T.push(V.generateMipmaps),T.push(V.premultiplyAlpha),T.push(V.flipY),T.push(V.unpackAlignment),T.push(V.colorSpace),T.join()}function Z(V,T){const se=a.get(V);if(V.isVideoTexture&&j(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&se.__version!==V.version){const ue=V.image;if(ue===null)St("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)St("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(se,V,T);return}}else V.isExternalTexture&&(se.__webglTexture=V.sourceTexture?V.sourceTexture:null);i.bindTexture(s.TEXTURE_2D,se.__webglTexture,s.TEXTURE0+T)}function H(V,T){const se=a.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&se.__version!==V.version){Ue(se,V,T);return}else V.isExternalTexture&&(se.__webglTexture=V.sourceTexture?V.sourceTexture:null);i.bindTexture(s.TEXTURE_2D_ARRAY,se.__webglTexture,s.TEXTURE0+T)}function K(V,T){const se=a.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&se.__version!==V.version){Ue(se,V,T);return}i.bindTexture(s.TEXTURE_3D,se.__webglTexture,s.TEXTURE0+T)}function P(V,T){const se=a.get(V);if(V.isCubeDepthTexture!==!0&&V.version>0&&se.__version!==V.version){Ze(se,V,T);return}i.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture,s.TEXTURE0+T)}const O={[$s]:s.REPEAT,[Cr]:s.CLAMP_TO_EDGE,[jp]:s.MIRRORED_REPEAT},ie={[bi]:s.NEAREST,[m2]:s.NEAREST_MIPMAP_NEAREST,[Xu]:s.NEAREST_MIPMAP_LINEAR,[ni]:s.LINEAR,[Qh]:s.LINEAR_MIPMAP_NEAREST,[eo]:s.LINEAR_MIPMAP_LINEAR},ce={[v2]:s.NEVER,[M2]:s.ALWAYS,[x2]:s.LESS,[Gm]:s.LEQUAL,[y2]:s.EQUAL,[Vm]:s.GEQUAL,[b2]:s.GREATER,[S2]:s.NOTEQUAL};function ye(V,T){if(T.type===Qa&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ni||T.magFilter===Qh||T.magFilter===Xu||T.magFilter===eo||T.minFilter===ni||T.minFilter===Qh||T.minFilter===Xu||T.minFilter===eo)&&St("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(V,s.TEXTURE_WRAP_S,O[T.wrapS]),s.texParameteri(V,s.TEXTURE_WRAP_T,O[T.wrapT]),(V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY)&&s.texParameteri(V,s.TEXTURE_WRAP_R,O[T.wrapR]),s.texParameteri(V,s.TEXTURE_MAG_FILTER,ie[T.magFilter]),s.texParameteri(V,s.TEXTURE_MIN_FILTER,ie[T.minFilter]),T.compareFunction&&(s.texParameteri(V,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(V,s.TEXTURE_COMPARE_FUNC,ce[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bi||T.minFilter!==Xu&&T.minFilter!==eo||T.type===Qa&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||a.get(T).__currentAnisotropy){const se=e.get("EXT_texture_filter_anisotropic");s.texParameterf(V,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),a.get(T).__currentAnisotropy=T.anisotropy}}}function G(V,T){let se=!1;V.__webglInit===void 0&&(V.__webglInit=!0,T.addEventListener("dispose",B));const ue=T.source;let xe=y.get(ue);xe===void 0&&(xe={},y.set(ue,xe));const Ae=z(T);if(Ae!==V.__cacheKey){xe[Ae]===void 0&&(xe[Ae]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,se=!0),xe[Ae].usedTimes++;const Pe=xe[V.__cacheKey];Pe!==void 0&&(xe[V.__cacheKey].usedTimes--,Pe.usedTimes===0&&Y(T)),V.__cacheKey=Ae,V.__webglTexture=xe[Ae].texture}return se}function ee(V,T,se){return Math.floor(Math.floor(V/se)/T)}function he(V,T,se,ue){const Ae=V.updateRanges;if(Ae.length===0)i.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,se,ue,T.data);else{Ae.sort((Ke,ze)=>Ke.start-ze.start);let Pe=0;for(let Ke=1;Ke<Ae.length;Ke++){const ze=Ae[Pe],Be=Ae[Ke],ht=ze.start+ze.count,pt=ee(Be.start,T.width,4),Mt=ee(ze.start,T.width,4);Be.start<=ht+1&&pt===Mt&&ee(Be.start+Be.count-1,T.width,4)===pt?ze.count=Math.max(ze.count,Be.start+Be.count-ze.start):(++Pe,Ae[Pe]=Be)}Ae.length=Pe+1;const Me=i.getParameter(s.UNPACK_ROW_LENGTH),Se=i.getParameter(s.UNPACK_SKIP_PIXELS),Ie=i.getParameter(s.UNPACK_SKIP_ROWS);i.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Ke=0,ze=Ae.length;Ke<ze;Ke++){const Be=Ae[Ke],ht=Math.floor(Be.start/4),pt=Math.ceil(Be.count/4),Mt=ht%T.width,$=Math.floor(ht/T.width),Fe=pt,Ee=1;i.pixelStorei(s.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(s.UNPACK_SKIP_ROWS,$),i.texSubImage2D(s.TEXTURE_2D,0,Mt,$,Fe,Ee,se,ue,T.data)}V.clearUpdateRanges(),i.pixelStorei(s.UNPACK_ROW_LENGTH,Me),i.pixelStorei(s.UNPACK_SKIP_PIXELS,Se),i.pixelStorei(s.UNPACK_SKIP_ROWS,Ie)}}function Ue(V,T,se){let ue=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ue=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ue=s.TEXTURE_3D);const xe=G(V,T),Ae=T.source;i.bindTexture(ue,V.__webglTexture,s.TEXTURE0+se);const Pe=a.get(Ae);if(Ae.version!==Pe.__version||xe===!0){if(i.activeTexture(s.TEXTURE0+se),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Ee=Jt.getPrimaries(Jt.workingColorSpace),Oe=T.colorSpace===ps?null:Jt.getPrimaries(T.colorSpace),We=T.colorSpace===ps||Ee===Oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;i.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}i.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let Se=S(T.image,!1,o.maxTextureSize);Se=at(T,Se);const Ie=c.convert(T.format,T.colorSpace),Ke=c.convert(T.type);let ze=w(T.internalFormat,Ie,Ke,T.normalized,T.colorSpace,T.isVideoTexture);ye(ue,T);let Be;const ht=T.mipmaps,pt=T.isVideoTexture!==!0,Mt=Pe.__version===void 0||xe===!0,$=Ae.dataReady,Fe=L(T,Se);if(T.isDepthTexture)ze=F(T.format===to,T.type),Mt&&(pt?i.texStorage2D(s.TEXTURE_2D,1,ze,Se.width,Se.height):i.texImage2D(s.TEXTURE_2D,0,ze,Se.width,Se.height,0,Ie,Ke,null));else if(T.isDataTexture)if(ht.length>0){pt&&Mt&&i.texStorage2D(s.TEXTURE_2D,Fe,ze,ht[0].width,ht[0].height);for(let Ee=0,Oe=ht.length;Ee<Oe;Ee++)Be=ht[Ee],pt?$&&i.texSubImage2D(s.TEXTURE_2D,Ee,0,0,Be.width,Be.height,Ie,Ke,Be.data):i.texImage2D(s.TEXTURE_2D,Ee,ze,Be.width,Be.height,0,Ie,Ke,Be.data);T.generateMipmaps=!1}else pt?(Mt&&i.texStorage2D(s.TEXTURE_2D,Fe,ze,Se.width,Se.height),$&&he(T,Se,Ie,Ke)):i.texImage2D(s.TEXTURE_2D,0,ze,Se.width,Se.height,0,Ie,Ke,Se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){pt&&Mt&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,ze,ht[0].width,ht[0].height,Se.depth);for(let Ee=0,Oe=ht.length;Ee<Oe;Ee++)if(Be=ht[Ee],T.format!==Oa)if(Ie!==null)if(pt){if($)if(T.layerUpdates.size>0){const We=nv(Be.width,Be.height,T.format,T.type);for(const De of T.layerUpdates){const rt=Be.data.subarray(De*We/Be.data.BYTES_PER_ELEMENT,(De+1)*We/Be.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,De,Be.width,Be.height,1,Ie,rt)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,Be.width,Be.height,Se.depth,Ie,Be.data)}else i.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ee,ze,Be.width,Be.height,Se.depth,0,Be.data,0,0);else St("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?$&&i.texSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,Be.width,Be.height,Se.depth,Ie,Ke,Be.data):i.texImage3D(s.TEXTURE_2D_ARRAY,Ee,ze,Be.width,Be.height,Se.depth,0,Ie,Ke,Be.data)}else{pt&&Mt&&i.texStorage2D(s.TEXTURE_2D,Fe,ze,ht[0].width,ht[0].height);for(let Ee=0,Oe=ht.length;Ee<Oe;Ee++)Be=ht[Ee],T.format!==Oa?Ie!==null?pt?$&&i.compressedTexSubImage2D(s.TEXTURE_2D,Ee,0,0,Be.width,Be.height,Ie,Be.data):i.compressedTexImage2D(s.TEXTURE_2D,Ee,ze,Be.width,Be.height,0,Be.data):St("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?$&&i.texSubImage2D(s.TEXTURE_2D,Ee,0,0,Be.width,Be.height,Ie,Ke,Be.data):i.texImage2D(s.TEXTURE_2D,Ee,ze,Be.width,Be.height,0,Ie,Ke,Be.data)}else if(T.isDataArrayTexture)if(pt){if(Mt&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,ze,Se.width,Se.height,Se.depth),$)if(T.layerUpdates.size>0){const Ee=nv(Se.width,Se.height,T.format,T.type);for(const Oe of T.layerUpdates){const We=Se.data.subarray(Oe*Ee/Se.data.BYTES_PER_ELEMENT,(Oe+1)*Ee/Se.data.BYTES_PER_ELEMENT);i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Oe,Se.width,Se.height,1,Ie,Ke,We)}T.clearLayerUpdates()}else i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ie,Ke,Se.data)}else i.texImage3D(s.TEXTURE_2D_ARRAY,0,ze,Se.width,Se.height,Se.depth,0,Ie,Ke,Se.data);else if(T.isData3DTexture)pt?(Mt&&i.texStorage3D(s.TEXTURE_3D,Fe,ze,Se.width,Se.height,Se.depth),$&&i.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ie,Ke,Se.data)):i.texImage3D(s.TEXTURE_3D,0,ze,Se.width,Se.height,Se.depth,0,Ie,Ke,Se.data);else if(T.isFramebufferTexture){if(Mt)if(pt)i.texStorage2D(s.TEXTURE_2D,Fe,ze,Se.width,Se.height);else{let Ee=Se.width,Oe=Se.height;for(let We=0;We<Fe;We++)i.texImage2D(s.TEXTURE_2D,We,ze,Ee,Oe,0,Ie,Ke,null),Ee>>=1,Oe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){const Ee=s.canvas;if(Ee.hasAttribute("layoutsubtree")||Ee.setAttribute("layoutsubtree","true"),Se.parentNode!==Ee){Ee.appendChild(Se),v.add(T),Ee.onpaint=Oe=>{const We=Oe.changedElements;for(const De of v)We.includes(De.image)&&(De.needsUpdate=!0)},Ee.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Se);else{const We=s.RGBA,De=s.RGBA,rt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,We,De,rt,Se)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ht.length>0){if(pt&&Mt){const Ee=Ut(ht[0]);i.texStorage2D(s.TEXTURE_2D,Fe,ze,Ee.width,Ee.height)}for(let Ee=0,Oe=ht.length;Ee<Oe;Ee++)Be=ht[Ee],pt?$&&i.texSubImage2D(s.TEXTURE_2D,Ee,0,0,Ie,Ke,Be):i.texImage2D(s.TEXTURE_2D,Ee,ze,Ie,Ke,Be);T.generateMipmaps=!1}else if(pt){if(Mt){const Ee=Ut(Se);i.texStorage2D(s.TEXTURE_2D,Fe,ze,Ee.width,Ee.height)}$&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,Ie,Ke,Se)}else i.texImage2D(s.TEXTURE_2D,0,ze,Ie,Ke,Se);x(T)&&N(ue),Pe.__version=Ae.version,T.onUpdate&&T.onUpdate(T)}V.__version=T.version}function Ze(V,T,se){if(T.image.length!==6)return;const ue=G(V,T),xe=T.source;i.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+se);const Ae=a.get(xe);if(xe.version!==Ae.__version||ue===!0){i.activeTexture(s.TEXTURE0+se);const Pe=Jt.getPrimaries(Jt.workingColorSpace),Me=T.colorSpace===ps?null:Jt.getPrimaries(T.colorSpace),Se=T.colorSpace===ps||Pe===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;i.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const Ie=T.isCompressedTexture||T.image[0].isCompressedTexture,Ke=T.image[0]&&T.image[0].isDataTexture,ze=[];for(let De=0;De<6;De++)!Ie&&!Ke?ze[De]=S(T.image[De],!0,o.maxCubemapSize):ze[De]=Ke?T.image[De].image:T.image[De],ze[De]=at(T,ze[De]);const Be=ze[0],ht=c.convert(T.format,T.colorSpace),pt=c.convert(T.type),Mt=w(T.internalFormat,ht,pt,T.normalized,T.colorSpace),$=T.isVideoTexture!==!0,Fe=Ae.__version===void 0||ue===!0,Ee=xe.dataReady;let Oe=L(T,Be);ye(s.TEXTURE_CUBE_MAP,T);let We;if(Ie){$&&Fe&&i.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,Mt,Be.width,Be.height);for(let De=0;De<6;De++){We=ze[De].mipmaps;for(let rt=0;rt<We.length;rt++){const Ye=We[rt];T.format!==Oa?ht!==null?$?Ee&&i.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,rt,0,0,Ye.width,Ye.height,ht,Ye.data):i.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,rt,Mt,Ye.width,Ye.height,0,Ye.data):St("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Ee&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,rt,0,0,Ye.width,Ye.height,ht,pt,Ye.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,rt,Mt,Ye.width,Ye.height,0,ht,pt,Ye.data)}}}else{if(We=T.mipmaps,$&&Fe){We.length>0&&Oe++;const De=Ut(ze[0]);i.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,Mt,De.width,De.height)}for(let De=0;De<6;De++)if(Ke){$?Ee&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,ze[De].width,ze[De].height,ht,pt,ze[De].data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Mt,ze[De].width,ze[De].height,0,ht,pt,ze[De].data);for(let rt=0;rt<We.length;rt++){const gn=We[rt].image[De].image;$?Ee&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,rt+1,0,0,gn.width,gn.height,ht,pt,gn.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,rt+1,Mt,gn.width,gn.height,0,ht,pt,gn.data)}}else{$?Ee&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,ht,pt,ze[De]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Mt,ht,pt,ze[De]);for(let rt=0;rt<We.length;rt++){const Ye=We[rt];$?Ee&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,rt+1,0,0,ht,pt,Ye.image[De]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,rt+1,Mt,ht,pt,Ye.image[De])}}}x(T)&&N(s.TEXTURE_CUBE_MAP),Ae.__version=xe.version,T.onUpdate&&T.onUpdate(T)}V.__version=T.version}function ke(V,T,se,ue,xe,Ae){const Pe=c.convert(se.format,se.colorSpace),Me=c.convert(se.type),Se=w(se.internalFormat,Pe,Me,se.normalized,se.colorSpace),Ie=a.get(T),Ke=a.get(se);if(Ke.__renderTarget=T,!Ie.__hasExternalTextures){const ze=Math.max(1,T.width>>Ae),Be=Math.max(1,T.height>>Ae);xe===s.TEXTURE_3D||xe===s.TEXTURE_2D_ARRAY?i.texImage3D(xe,Ae,Se,ze,Be,T.depth,0,Pe,Me,null):i.texImage2D(xe,Ae,Se,ze,Be,0,Pe,Me,null)}i.bindFramebuffer(s.FRAMEBUFFER,V),vt(T)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,xe,Ke.__webglTexture,0,it(T)):(xe===s.TEXTURE_2D||xe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ue,xe,Ke.__webglTexture,Ae),i.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(V,T,se){if(s.bindRenderbuffer(s.RENDERBUFFER,V),T.depthBuffer){const ue=T.depthTexture,xe=ue&&ue.isDepthTexture?ue.type:null,Ae=F(T.stencilBuffer,xe),Pe=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;vt(T)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it(T),Ae,T.width,T.height):se?s.renderbufferStorageMultisample(s.RENDERBUFFER,it(T),Ae,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ae,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pe,s.RENDERBUFFER,V)}else{const ue=T.textures;for(let xe=0;xe<ue.length;xe++){const Ae=ue[xe],Pe=c.convert(Ae.format,Ae.colorSpace),Me=c.convert(Ae.type),Se=w(Ae.internalFormat,Pe,Me,Ae.normalized,Ae.colorSpace);vt(T)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it(T),Se,T.width,T.height):se?s.renderbufferStorageMultisample(s.RENDERBUFFER,it(T),Se,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Se,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ot(V,T,se){const ue=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(s.FRAMEBUFFER,V),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const xe=a.get(T.depthTexture);if(xe.__renderTarget=T,(!xe.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ue){if(xe.__webglInit===void 0&&(xe.__webglInit=!0,T.depthTexture.addEventListener("dispose",B)),xe.__webglTexture===void 0){xe.__webglTexture=s.createTexture(),i.bindTexture(s.TEXTURE_CUBE_MAP,xe.__webglTexture),ye(s.TEXTURE_CUBE_MAP,T.depthTexture);const Ie=c.convert(T.depthTexture.format),Ke=c.convert(T.depthTexture.type);let ze;T.depthTexture.format===Ur?ze=s.DEPTH_COMPONENT24:T.depthTexture.format===to&&(ze=s.DEPTH24_STENCIL8);for(let Be=0;Be<6;Be++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,ze,T.width,T.height,0,Ie,Ke,null)}}else Z(T.depthTexture,0);const Ae=xe.__webglTexture,Pe=it(T),Me=ue?s.TEXTURE_CUBE_MAP_POSITIVE_X+se:s.TEXTURE_2D,Se=T.depthTexture.format===to?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ur)vt(T)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,Me,Ae,0,Pe):s.framebufferTexture2D(s.FRAMEBUFFER,Se,Me,Ae,0);else if(T.depthTexture.format===to)vt(T)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,Me,Ae,0,Pe):s.framebufferTexture2D(s.FRAMEBUFFER,Se,Me,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(V){const T=a.get(V),se=V.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==V.depthTexture){const ue=V.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ue){const xe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ue.removeEventListener("dispose",xe)};ue.addEventListener("dispose",xe),T.__depthDisposeCallback=xe}T.__boundDepthTexture=ue}if(V.depthTexture&&!T.__autoAllocateDepthBuffer)if(se)for(let ue=0;ue<6;ue++)ot(T.__webglFramebuffer[ue],V,ue);else{const ue=V.texture.mipmaps;ue&&ue.length>0?ot(T.__webglFramebuffer[0],V,0):ot(T.__webglFramebuffer,V,0)}else if(se){T.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(i.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ue]),T.__webglDepthbuffer[ue]===void 0)T.__webglDepthbuffer[ue]=s.createRenderbuffer(),mt(T.__webglDepthbuffer[ue],V,!1);else{const xe=V.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=T.__webglDepthbuffer[ue];s.bindRenderbuffer(s.RENDERBUFFER,Ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,Ae)}}else{const ue=V.texture.mipmaps;if(ue&&ue.length>0?i.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),mt(T.__webglDepthbuffer,V,!1);else{const xe=V.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,Ae)}}i.bindFramebuffer(s.FRAMEBUFFER,null)}function Le(V,T,se){const ue=a.get(V);T!==void 0&&ke(ue.__webglFramebuffer,V,V.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),se!==void 0&&Ne(V)}function ft(V){const T=V.texture,se=a.get(V),ue=a.get(T);V.addEventListener("dispose",E);const xe=V.textures,Ae=V.isWebGLCubeRenderTarget===!0,Pe=xe.length>1;if(Pe||(ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture()),ue.__version=T.version,u.memory.textures++),Ae){se.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0){se.__webglFramebuffer[Me]=[];for(let Se=0;Se<T.mipmaps.length;Se++)se.__webglFramebuffer[Me][Se]=s.createFramebuffer()}else se.__webglFramebuffer[Me]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){se.__webglFramebuffer=[];for(let Me=0;Me<T.mipmaps.length;Me++)se.__webglFramebuffer[Me]=s.createFramebuffer()}else se.__webglFramebuffer=s.createFramebuffer();if(Pe)for(let Me=0,Se=xe.length;Me<Se;Me++){const Ie=a.get(xe[Me]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=s.createTexture(),u.memory.textures++)}if(V.samples>0&&vt(V)===!1){se.__webglMultisampledFramebuffer=s.createFramebuffer(),se.__webglColorRenderbuffer=[],i.bindFramebuffer(s.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let Me=0;Me<xe.length;Me++){const Se=xe[Me];se.__webglColorRenderbuffer[Me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,se.__webglColorRenderbuffer[Me]);const Ie=c.convert(Se.format,Se.colorSpace),Ke=c.convert(Se.type),ze=w(Se.internalFormat,Ie,Ke,Se.normalized,Se.colorSpace,V.isXRRenderTarget===!0),Be=it(V);s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,ze,V.width,V.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,se.__webglColorRenderbuffer[Me])}s.bindRenderbuffer(s.RENDERBUFFER,null),V.depthBuffer&&(se.__webglDepthRenderbuffer=s.createRenderbuffer(),mt(se.__webglDepthRenderbuffer,V,!0)),i.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ae){i.bindTexture(s.TEXTURE_CUBE_MAP,ue.__webglTexture),ye(s.TEXTURE_CUBE_MAP,T);for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0)for(let Se=0;Se<T.mipmaps.length;Se++)ke(se.__webglFramebuffer[Me][Se],V,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Se);else ke(se.__webglFramebuffer[Me],V,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);x(T)&&N(s.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Pe){for(let Me=0,Se=xe.length;Me<Se;Me++){const Ie=xe[Me],Ke=a.get(Ie);let ze=s.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(ze=V.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(ze,Ke.__webglTexture),ye(ze,Ie),ke(se.__webglFramebuffer,V,Ie,s.COLOR_ATTACHMENT0+Me,ze,0),x(Ie)&&N(ze)}i.unbindTexture()}else{let Me=s.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Me=V.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(Me,ue.__webglTexture),ye(Me,T),T.mipmaps&&T.mipmaps.length>0)for(let Se=0;Se<T.mipmaps.length;Se++)ke(se.__webglFramebuffer[Se],V,T,s.COLOR_ATTACHMENT0,Me,Se);else ke(se.__webglFramebuffer,V,T,s.COLOR_ATTACHMENT0,Me,0);x(T)&&N(Me),i.unbindTexture()}V.depthBuffer&&Ne(V)}function Wt(V){const T=V.textures;for(let se=0,ue=T.length;se<ue;se++){const xe=T[se];if(x(xe)){const Ae=A(V),Pe=a.get(xe).__webglTexture;i.bindTexture(Ae,Pe),N(Ae),i.unbindTexture()}}}const It=[],tt=[];function nt(V){if(V.samples>0){if(vt(V)===!1){const T=V.textures,se=V.width,ue=V.height;let xe=s.COLOR_BUFFER_BIT;const Ae=V.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=a.get(V),Me=T.length>1;if(Me)for(let Ie=0;Ie<T.length;Ie++)i.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,null),i.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,null,0);i.bindFramebuffer(s.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Se=V.texture.mipmaps;Se&&Se.length>0?i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ie=0;Ie<T.length;Ie++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(xe|=s.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(xe|=s.STENCIL_BUFFER_BIT)),Me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);const Ke=a.get(T[Ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ke,0)}s.blitFramebuffer(0,0,se,ue,0,0,se,ue,xe,s.NEAREST),m===!0&&(It.length=0,tt.length=0,It.push(s.COLOR_ATTACHMENT0+Ie),V.depthBuffer&&V.resolveDepthBuffer===!1&&(It.push(Ae),tt.push(Ae),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,tt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,It))}if(i.bindFramebuffer(s.READ_FRAMEBUFFER,null),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Me)for(let Ie=0;Ie<T.length;Ie++){i.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);const Ke=a.get(T[Ie]).__webglTexture;i.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,Ke,0)}i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&m){const T=V.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function it(V){return Math.min(o.maxSamples,V.samples)}function vt(V){const T=a.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function j(V){const T=u.render.frame;g.get(V)!==T&&(g.set(V,T),V.update())}function at(V,T){const se=V.colorSpace,ue=V.format,xe=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||se!==Df&&se!==ps&&(Jt.getTransfer(se)===mn?(ue!==Oa||xe!==Ma)&&St("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",se)),T}function Ut(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(d.width=V.naturalWidth||V.width,d.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(d.width=V.displayWidth,d.height=V.displayHeight):(d.width=V.width,d.height=V.height),d}this.allocateTextureUnit=C,this.resetTextureUnits=ne,this.getTextureUnits=le,this.setTextureUnits=Q,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=P,this.rebindTextures=Le,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=vt,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function mA(s,e){function i(a,o=ps){let c;const u=Jt.getTransfer(o);if(a===Ma)return s.UNSIGNED_BYTE;if(a===Im)return s.UNSIGNED_SHORT_4_4_4_4;if(a===Fm)return s.UNSIGNED_SHORT_5_5_5_1;if(a===Sx)return s.UNSIGNED_INT_5_9_9_9_REV;if(a===Mx)return s.UNSIGNED_INT_10F_11F_11F_REV;if(a===yx)return s.BYTE;if(a===bx)return s.SHORT;if(a===Cc)return s.UNSIGNED_SHORT;if(a===Om)return s.INT;if(a===er)return s.UNSIGNED_INT;if(a===Qa)return s.FLOAT;if(a===Nr)return s.HALF_FLOAT;if(a===Ex)return s.ALPHA;if(a===Tx)return s.RGB;if(a===Oa)return s.RGBA;if(a===Ur)return s.DEPTH_COMPONENT;if(a===to)return s.DEPTH_STENCIL;if(a===Ax)return s.RED;if(a===zm)return s.RED_INTEGER;if(a===ao)return s.RG;if(a===Bm)return s.RG_INTEGER;if(a===Hm)return s.RGBA_INTEGER;if(a===Sf||a===Mf||a===Ef||a===Tf)if(u===mn)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(a===Sf)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Mf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===Ef)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Tf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(a===Sf)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Mf)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===Ef)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Tf)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Zp||a===Kp||a===Qp||a===Jp)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(a===Zp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Kp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Qp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Jp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===$p||a===em||a===tm||a===nm||a===im||a===Rf||a===am)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(a===$p||a===em)return u===mn?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(a===tm)return u===mn?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(a===nm)return c.COMPRESSED_R11_EAC;if(a===im)return c.COMPRESSED_SIGNED_R11_EAC;if(a===Rf)return c.COMPRESSED_RG11_EAC;if(a===am)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===rm||a===sm||a===om||a===lm||a===cm||a===um||a===fm||a===dm||a===hm||a===pm||a===mm||a===gm||a===_m||a===vm)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(a===rm)return u===mn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===sm)return u===mn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===om)return u===mn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===lm)return u===mn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===cm)return u===mn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===um)return u===mn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===fm)return u===mn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===dm)return u===mn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===hm)return u===mn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===pm)return u===mn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===mm)return u===mn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===gm)return u===mn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===_m)return u===mn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===vm)return u===mn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===xm||a===ym||a===bm)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(a===xm)return u===mn?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===ym)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===bm)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===Sm||a===Mm||a===Cf||a===Em)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(a===Sm)return c.COMPRESSED_RED_RGTC1_EXT;if(a===Mm)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===Cf)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Em)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Dc?s.UNSIGNED_INT_24_8:s[a]!==void 0?s[a]:null}return{convert:i}}const gA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_A=`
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

}`;class vA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const a=new Ix(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,a=new Fa({vertexShader:gA,fragmentShader:_A,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Fi(new kf(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xA extends so{constructor(e,i){super();const a=this;let o=null,c=1,u=null,p="local-floor",m=1,d=null,g=null,v=null,_=null,y=null,M=null;const R=typeof XRWebGLBinding<"u",S=new vA,x={},N=i.getContextAttributes();let A=null,w=null;const F=[],L=[],B=new Ft;let E=null;const I=new ba;I.viewport=new Bn;const Y=new ba;Y.viewport=new Bn;const k=[I,Y],X=new CS;let ne=null,le=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ee=F[G];return ee===void 0&&(ee=new ip,F[G]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(G){let ee=F[G];return ee===void 0&&(ee=new ip,F[G]=ee),ee.getGripSpace()},this.getHand=function(G){let ee=F[G];return ee===void 0&&(ee=new ip,F[G]=ee),ee.getHandSpace()};function Q(G){const ee=L.indexOf(G.inputSource);if(ee===-1)return;const he=F[ee];he!==void 0&&(he.update(G.inputSource,G.frame,d||u),he.dispatchEvent({type:G.type,data:G.inputSource}))}function C(){o.removeEventListener("select",Q),o.removeEventListener("selectstart",Q),o.removeEventListener("selectend",Q),o.removeEventListener("squeeze",Q),o.removeEventListener("squeezestart",Q),o.removeEventListener("squeezeend",Q),o.removeEventListener("end",C),o.removeEventListener("inputsourceschange",z);for(let G=0;G<F.length;G++){const ee=L[G];ee!==null&&(L[G]=null,F[G].disconnect(ee))}ne=null,le=null,S.reset();for(const G in x)delete x[G];e.setRenderTarget(A),y=null,_=null,v=null,o=null,w=null,ye.stop(),a.isPresenting=!1,e.setPixelRatio(E),e.setSize(B.width,B.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){c=G,a.isPresenting===!0&&St("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){p=G,a.isPresenting===!0&&St("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||u},this.setReferenceSpace=function(G){d=G},this.getBaseLayer=function(){return _!==null?_:y},this.getBinding=function(){return v===null&&R&&(v=new XRWebGLBinding(o,i)),v},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(G){if(o=G,o!==null){if(A=e.getRenderTarget(),o.addEventListener("select",Q),o.addEventListener("selectstart",Q),o.addEventListener("selectend",Q),o.addEventListener("squeeze",Q),o.addEventListener("squeezestart",Q),o.addEventListener("squeezeend",Q),o.addEventListener("end",C),o.addEventListener("inputsourceschange",z),N.xrCompatible!==!0&&await i.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(B),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Ue=null,Ze=null;N.depth&&(Ze=N.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,he=N.stencil?to:Ur,Ue=N.stencil?Dc:er);const ke={colorFormat:i.RGBA8,depthFormat:Ze,scaleFactor:c};v=this.getBinding(),_=v.createProjectionLayer(ke),o.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),w=new Ia(_.textureWidth,_.textureHeight,{format:Oa,type:Ma,depthTexture:new hl(_.textureWidth,_.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:N.stencil,colorSpace:e.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const he={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(o,i,he),o.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),w=new Ia(y.framebufferWidth,y.framebufferHeight,{format:Oa,type:Ma,colorSpace:e.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(m),d=null,u=await o.requestReferenceSpace(p),ye.setContext(o),ye.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function z(G){for(let ee=0;ee<G.removed.length;ee++){const he=G.removed[ee],Ue=L.indexOf(he);Ue>=0&&(L[Ue]=null,F[Ue].disconnect(he))}for(let ee=0;ee<G.added.length;ee++){const he=G.added[ee];let Ue=L.indexOf(he);if(Ue===-1){for(let ke=0;ke<F.length;ke++)if(ke>=L.length){L.push(he),Ue=ke;break}else if(L[ke]===null){L[ke]=he,Ue=ke;break}if(Ue===-1)break}const Ze=F[Ue];Ze&&Ze.connect(he)}}const Z=new ae,H=new ae;function K(G,ee,he){Z.setFromMatrixPosition(ee.matrixWorld),H.setFromMatrixPosition(he.matrixWorld);const Ue=Z.distanceTo(H),Ze=ee.projectionMatrix.elements,ke=he.projectionMatrix.elements,mt=Ze[14]/(Ze[10]-1),ot=Ze[14]/(Ze[10]+1),Ne=(Ze[9]+1)/Ze[5],Le=(Ze[9]-1)/Ze[5],ft=(Ze[8]-1)/Ze[0],Wt=(ke[8]+1)/ke[0],It=mt*ft,tt=mt*Wt,nt=Ue/(-ft+Wt),it=nt*-ft;if(ee.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(it),G.translateZ(nt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Ze[10]===-1)G.projectionMatrix.copy(ee.projectionMatrix),G.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const vt=mt+nt,j=ot+nt,at=It-it,Ut=tt+(Ue-it),V=Ne*ot/j*vt,T=Le*ot/j*vt;G.projectionMatrix.makePerspective(at,Ut,V,T,vt,j),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function P(G,ee){ee===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ee.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(o===null)return;let ee=G.near,he=G.far;S.texture!==null&&(S.depthNear>0&&(ee=S.depthNear),S.depthFar>0&&(he=S.depthFar)),X.near=Y.near=I.near=ee,X.far=Y.far=I.far=he,(ne!==X.near||le!==X.far)&&(o.updateRenderState({depthNear:X.near,depthFar:X.far}),ne=X.near,le=X.far),X.layers.mask=G.layers.mask|6,I.layers.mask=X.layers.mask&-5,Y.layers.mask=X.layers.mask&-3;const Ue=G.parent,Ze=X.cameras;P(X,Ue);for(let ke=0;ke<Ze.length;ke++)P(Ze[ke],Ue);Ze.length===2?K(X,I,Y):X.projectionMatrix.copy(I.projectionMatrix),O(G,X,Ue)};function O(G,ee,he){he===null?G.matrix.copy(ee.matrixWorld):(G.matrix.copy(he.matrixWorld),G.matrix.invert(),G.matrix.multiply(ee.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ee.projectionMatrix),G.projectionMatrixInverse.copy(ee.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Lc*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(_===null&&y===null))return m},this.setFoveation=function(G){m=G,_!==null&&(_.fixedFoveation=G),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=G)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(X)},this.getCameraTexture=function(G){return x[G]};let ie=null;function ce(G,ee){if(g=ee.getViewerPose(d||u),M=ee,g!==null){const he=g.views;y!==null&&(e.setRenderTargetFramebuffer(w,y.framebuffer),e.setRenderTarget(w));let Ue=!1;he.length!==X.cameras.length&&(X.cameras.length=0,Ue=!0);for(let ot=0;ot<he.length;ot++){const Ne=he[ot];let Le=null;if(y!==null)Le=y.getViewport(Ne);else{const Wt=v.getViewSubImage(_,Ne);Le=Wt.viewport,ot===0&&(e.setRenderTargetTextures(w,Wt.colorTexture,Wt.depthStencilTexture),e.setRenderTarget(w))}let ft=k[ot];ft===void 0&&(ft=new ba,ft.layers.enable(ot),ft.viewport=new Bn,k[ot]=ft),ft.matrix.fromArray(Ne.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(Ne.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Le.x,Le.y,Le.width,Le.height),ot===0&&(X.matrix.copy(ft.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ue===!0&&X.cameras.push(ft)}const Ze=o.enabledFeatures;if(Ze&&Ze.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&R){v=a.getBinding();const ot=v.getDepthInformation(he[0]);ot&&ot.isValid&&ot.texture&&S.init(ot,o.renderState)}if(Ze&&Ze.includes("camera-access")&&R){e.state.unbindTexture(),v=a.getBinding();for(let ot=0;ot<he.length;ot++){const Ne=he[ot].camera;if(Ne){let Le=x[Ne];Le||(Le=new Ix,x[Ne]=Le);const ft=v.getCameraImage(Ne);Le.sourceTexture=ft}}}}for(let he=0;he<F.length;he++){const Ue=L[he],Ze=F[he];Ue!==null&&Ze!==void 0&&Ze.update(Ue,ee,d||u)}ie&&ie(G,ee),ee.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:ee}),M=null}const ye=new Hx;ye.setAnimationLoop(ce),this.setAnimationLoop=function(G){ie=G},this.dispose=function(){}}}const yA=new Hn,qx=new Ct;qx.set(-1,0,0,0,1,0,0,0,1);function bA(s,e){function i(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function a(S,x){x.color.getRGB(S.fogColor.value,Fx(s)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function o(S,x,N,A,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?c(S,x):x.isMeshLambertMaterial?(c(S,x),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(c(S,x),v(S,x)):x.isMeshPhongMaterial?(c(S,x),g(S,x),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(c(S,x),_(S,x),x.isMeshPhysicalMaterial&&y(S,x,w)):x.isMeshMatcapMaterial?(c(S,x),M(S,x)):x.isMeshDepthMaterial?c(S,x):x.isMeshDistanceMaterial?(c(S,x),R(S,x)):x.isMeshNormalMaterial?c(S,x):x.isLineBasicMaterial?(u(S,x),x.isLineDashedMaterial&&p(S,x)):x.isPointsMaterial?m(S,x,N,A):x.isSpriteMaterial?d(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,i(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===Yi&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,i(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===Yi&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,i(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,i(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const N=e.get(x),A=N.envMap,w=N.envMapRotation;A&&(S.envMap.value=A,S.envMapRotation.value.setFromMatrix4(yA.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(qx),S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,S.aoMapTransform))}function u(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform))}function p(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function m(S,x,N,A){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*N,S.scale.value=A*.5,x.map&&(S.map.value=x.map,i(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function d(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function g(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function v(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function _(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function y(S,x,N){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Yi&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=N.texture,S.transmissionSamplerSize.value.set(N.width,N.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,x){x.matcap&&(S.matcap.value=x.matcap)}function R(S,x){const N=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(N.matrixWorld),S.nearDistance.value=N.shadow.camera.near,S.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:o}}function SA(s,e,i,a){let o={},c={},u=[];const p=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function m(w,F){const L=F.program;a.uniformBlockBinding(w,L)}function d(w,F){let L=o[w.id];L===void 0&&(S(w),L=g(w),o[w.id]=L,w.addEventListener("dispose",N));const B=F.program;a.updateUBOMapping(w,B);const E=e.render.frame;c[w.id]!==E&&(_(w),c[w.id]=E)}function g(w){const F=v();w.__bindingPointIndex=F;const L=s.createBuffer(),B=w.__size,E=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,L),s.bufferData(s.UNIFORM_BUFFER,B,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,F,L),L}function v(){for(let w=0;w<p;w++)if(u.indexOf(w)===-1)return u.push(w),w;return $t("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(w){const F=o[w.id],L=w.uniforms,B=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,F);for(let E=0,I=L.length;E<I;E++){const Y=L[E];if(Array.isArray(Y))for(let k=0,X=Y.length;k<X;k++)y(Y[k],E,k,B);else y(Y,E,0,B)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(w,F,L,B){if(R(w,F,L,B)===!0){const E=w.__offset,I=w.value;if(Array.isArray(I)){let Y=0;for(let k=0;k<I.length;k++){const X=I[k],ne=x(X);M(X,w.__data,Y),typeof X!="number"&&typeof X!="boolean"&&!X.isMatrix3&&!ArrayBuffer.isView(X)&&(Y+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}}else M(I,w.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,w.__data)}}function M(w,F,L){typeof w=="number"||typeof w=="boolean"?F[0]=w:w.isMatrix3?(F[0]=w.elements[0],F[1]=w.elements[1],F[2]=w.elements[2],F[3]=0,F[4]=w.elements[3],F[5]=w.elements[4],F[6]=w.elements[5],F[7]=0,F[8]=w.elements[6],F[9]=w.elements[7],F[10]=w.elements[8],F[11]=0):ArrayBuffer.isView(w)?F.set(new w.constructor(w.buffer,w.byteOffset,F.length)):w.toArray(F,L)}function R(w,F,L,B){const E=w.value,I=F+"_"+L;if(B[I]===void 0)return typeof E=="number"||typeof E=="boolean"?B[I]=E:ArrayBuffer.isView(E)?B[I]=E.slice():B[I]=E.clone(),!0;{const Y=B[I];if(typeof E=="number"||typeof E=="boolean"){if(Y!==E)return B[I]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(Y.equals(E)===!1)return Y.copy(E),!0}}return!1}function S(w){const F=w.uniforms;let L=0;const B=16;for(let I=0,Y=F.length;I<Y;I++){const k=Array.isArray(F[I])?F[I]:[F[I]];for(let X=0,ne=k.length;X<ne;X++){const le=k[X],Q=Array.isArray(le.value)?le.value:[le.value];for(let C=0,z=Q.length;C<z;C++){const Z=Q[C],H=x(Z),K=L%B,P=K%H.boundary,O=K+P;L+=P,O!==0&&B-O<H.storage&&(L+=B-O),le.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),le.__offset=L,L+=H.storage}}}const E=L%B;return E>0&&(L+=B-E),w.__size=L,w.__cache={},this}function x(w){const F={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(F.boundary=4,F.storage=4):w.isVector2?(F.boundary=8,F.storage=8):w.isVector3||w.isColor?(F.boundary=16,F.storage=12):w.isVector4?(F.boundary=16,F.storage=16):w.isMatrix3?(F.boundary=48,F.storage=48):w.isMatrix4?(F.boundary=64,F.storage=64):w.isTexture?St("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(F.boundary=16,F.storage=w.byteLength):St("WebGLRenderer: Unsupported uniform value type.",w),F}function N(w){const F=w.target;F.removeEventListener("dispose",N);const L=u.indexOf(F.__bindingPointIndex);u.splice(L,1),s.deleteBuffer(o[F.id]),delete o[F.id],delete c[F.id]}function A(){for(const w in o)s.deleteBuffer(o[w]);u=[],o={},c={}}return{bind:m,update:d,dispose:A}}const MA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Za=null;function EA(){return Za===null&&(Za=new cS(MA,16,16,ao,Nr),Za.name="DFG_LUT",Za.minFilter=ni,Za.magFilter=ni,Za.wrapS=Cr,Za.wrapT=Cr,Za.generateMipmaps=!1,Za.needsUpdate=!0),Za}class TA{constructor(e={}){const{canvas:i=T2(),context:a=null,depth:o=!0,stencil:c=!1,alpha:u=!1,antialias:p=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:d=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:_=!1,outputBufferType:y=Ma}=e;this.isWebGLRenderer=!0;let M;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=a.getContextAttributes().alpha}else M=u;const R=y,S=new Set([Hm,Bm,zm]),x=new Set([Ma,er,Cc,Dc,Im,Fm]),N=new Uint32Array(4),A=new Int32Array(4),w=new ae;let F=null,L=null;const B=[],E=[];let I=null;this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$a,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const Y=this;let k=!1,X=null,ne=null,le=null,Q=null;this._outputColorSpace=ya;let C=0,z=0,Z=null,H=-1,K=null;const P=new Bn,O=new Bn;let ie=null;const ce=new Gt(0);let ye=0,G=i.width,ee=i.height,he=1,Ue=null,Ze=null;const ke=new Bn(0,0,G,ee),mt=new Bn(0,0,G,ee);let ot=!1;const Ne=new Px;let Le=!1,ft=!1;const Wt=new Hn,It=new ae,tt=new Bn,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function vt(){return Z===null?he:1}let j=a;function at(D,te){return i.getContext(D,te)}try{const D={alpha:!0,depth:o,stencil:c,antialias:p,premultipliedAlpha:m,preserveDrawingBuffer:d,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Pm}`),i.addEventListener("webglcontextlost",gn,!1),i.addEventListener("webglcontextrestored",Yt,!1),i.addEventListener("webglcontextcreationerror",ii,!1),j===null){const te="webgl2";if(j=at(te,D),j===null)throw at(te)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(D){throw $t("WebGLRenderer: "+D.message),D}let Ut,V,T,se,ue,xe,Ae,Pe,Me,Se,Ie,Ke,ze,Be,ht,pt,Mt,$,Fe,Ee,Oe,We,De;function rt(){Ut=new EE(j),Ut.init(),Oe=new mA(j,Ut),V=new gE(j,Ut,e,Oe),T=new hA(j,Ut),V.reversedDepthBuffer&&_&&T.buffers.depth.setReversed(!0),ne=j.createFramebuffer(),le=j.createFramebuffer(),Q=j.createFramebuffer(),se=new wE(j),ue=new $T,xe=new pA(j,Ut,T,ue,V,Oe,se),Ae=new ME(Y),Pe=new LS(j),We=new pE(j,Pe),Me=new TE(j,Pe,se,We),Se=new CE(j,Me,Pe,We,se),$=new RE(j,V,xe),ht=new _E(ue),Ie=new JT(Y,Ae,Ut,V,We,ht),Ke=new bA(Y,ue),ze=new tA,Be=new oA(Ut),Mt=new hE(Y,Ae,T,Se,M,m),pt=new dA(Y,Se,V),De=new SA(j,se,V,T),Fe=new mE(j,Ut,se),Ee=new AE(j,Ut,se),se.programs=Ie.programs,Y.capabilities=V,Y.extensions=Ut,Y.properties=ue,Y.renderLists=ze,Y.shadowMap=pt,Y.state=T,Y.info=se}rt(),R!==Ma&&(I=new LE(R,i.width,i.height,p,o,c));const Ye=new xA(Y,j);this.xr=Ye,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const D=Ut.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Ut.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(D){D!==void 0&&(he=D,this.setSize(G,ee,!1))},this.getSize=function(D){return D.set(G,ee)},this.setSize=function(D,te,me=!0){if(Ye.isPresenting){St("WebGLRenderer: Can't change size while VR device is presenting.");return}G=D,ee=te,i.width=Math.floor(D*he),i.height=Math.floor(te*he),me===!0&&(i.style.width=D+"px",i.style.height=te+"px"),I!==null&&I.setSize(i.width,i.height),this.setViewport(0,0,D,te)},this.getDrawingBufferSize=function(D){return D.set(G*he,ee*he).floor()},this.setDrawingBufferSize=function(D,te,me){G=D,ee=te,he=me,i.width=Math.floor(D*me),i.height=Math.floor(te*me),this.setViewport(0,0,D,te)},this.setEffects=function(D){if(R===Ma){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let te=0;te<D.length;te++)if(D[te].isOutputPass===!0){St("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(P)},this.getViewport=function(D){return D.copy(ke)},this.setViewport=function(D,te,me,fe){D.isVector4?ke.set(D.x,D.y,D.z,D.w):ke.set(D,te,me,fe),T.viewport(P.copy(ke).multiplyScalar(he).round())},this.getScissor=function(D){return D.copy(mt)},this.setScissor=function(D,te,me,fe){D.isVector4?mt.set(D.x,D.y,D.z,D.w):mt.set(D,te,me,fe),T.scissor(O.copy(mt).multiplyScalar(he).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(D){T.setScissorTest(ot=D)},this.setOpaqueSort=function(D){Ue=D},this.setTransparentSort=function(D){Ze=D},this.getClearColor=function(D){return D.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(D=!0,te=!0,me=!0){let fe=0;if(D){let de=!1;if(Z!==null){const He=Z.texture.format;de=S.has(He)}if(de){const He=Z.texture.type,$e=x.has(He),Ge=Mt.getClearColor(),et=Mt.getClearAlpha(),Xe=Ge.r,dt=Ge.g,Tt=Ge.b;$e?(N[0]=Xe,N[1]=dt,N[2]=Tt,N[3]=et,j.clearBufferuiv(j.COLOR,0,N)):(A[0]=Xe,A[1]=dt,A[2]=Tt,A[3]=et,j.clearBufferiv(j.COLOR,0,A))}else fe|=j.COLOR_BUFFER_BIT}te&&(fe|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),me&&(fe|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),fe!==0&&j.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),X=D},this.dispose=function(){i.removeEventListener("webglcontextlost",gn,!1),i.removeEventListener("webglcontextrestored",Yt,!1),i.removeEventListener("webglcontextcreationerror",ii,!1),Mt.dispose(),ze.dispose(),Be.dispose(),ue.dispose(),Ae.dispose(),Se.dispose(),We.dispose(),De.dispose(),Ie.dispose(),Ye.dispose(),Ye.removeEventListener("sessionstart",Sn),Ye.removeEventListener("sessionend",ai),Mi.stop()};function gn(D){D.preventDefault(),L_("WebGLRenderer: Context Lost."),k=!0}function Yt(){L_("WebGLRenderer: Context Restored."),k=!1;const D=se.autoReset,te=pt.enabled,me=pt.autoUpdate,fe=pt.needsUpdate,de=pt.type;rt(),se.autoReset=D,pt.enabled=te,pt.autoUpdate=me,pt.needsUpdate=fe,pt.type=de}function ii(D){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function An(D){const te=D.target;te.removeEventListener("dispose",An),Un(te)}function Un(D){xs(D),ue.remove(D)}function xs(D){const te=ue.get(D).programs;te!==void 0&&(te.forEach(function(me){Ie.releaseProgram(me)}),D.isShaderMaterial&&Ie.releaseShaderCache(D))}this.renderBufferDirect=function(D,te,me,fe,de,He){te===null&&(te=nt);const $e=de.isMesh&&de.matrixWorld.determinantAffine()<0,Ge=cn(D,te,me,fe,de);T.setMaterial(fe,$e);let et=me.index,Xe=1;if(fe.wireframe===!0){if(et=Me.getWireframeAttribute(me),et===void 0)return;Xe=2}const dt=me.drawRange,Tt=me.attributes.position;let ct=dt.start*Xe,Kt=(dt.start+dt.count)*Xe;He!==null&&(ct=Math.max(ct,He.start*Xe),Kt=Math.min(Kt,(He.start+He.count)*Xe)),et!==null?(ct=Math.max(ct,0),Kt=Math.min(Kt,et.count)):Tt!=null&&(ct=Math.max(ct,0),Kt=Math.min(Kt,Tt.count));const un=Kt-ct;if(un<0||un===1/0)return;We.setup(de,fe,Ge,me,et);let nn,an=Fe;if(et!==null&&(nn=Pe.get(et),an=Ee,an.setIndex(nn)),de.isMesh)fe.wireframe===!0?(T.setLineWidth(fe.wireframeLinewidth*vt()),an.setMode(j.LINES)):an.setMode(j.TRIANGLES);else if(de.isLine){let xt=fe.linewidth;xt===void 0&&(xt=1),T.setLineWidth(xt*vt()),de.isLineSegments?an.setMode(j.LINES):de.isLineLoop?an.setMode(j.LINE_LOOP):an.setMode(j.LINE_STRIP)}else de.isPoints?an.setMode(j.POINTS):de.isSprite&&an.setMode(j.TRIANGLES);if(de.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))an.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{const xt=de._multiDrawStarts,Je=de._multiDrawCounts,_n=de._multiDrawCount,Et=et?Pe.get(et).bytesPerElement:1,rn=ue.get(fe).currentProgram.getUniforms();for(let ci=0;ci<_n;ci++)rn.setValue(j,"_gl_DrawID",ci),an.render(xt[ci]/Et,Je[ci])}else if(de.isInstancedMesh)an.renderInstances(ct,un,de.count);else if(me.isInstancedBufferGeometry){const xt=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,Je=Math.min(me.instanceCount,xt);an.renderInstances(ct,un,Je)}else an.render(ct,un)};function Pr(D,te,me){D.transparent===!0&&D.side===Sa&&D.forceSinglePass===!1?(D.side=Yi,D.needsUpdate=!0,Li(D,te,me),D.side=_s,D.needsUpdate=!0,Li(D,te,me),D.side=Sa):Li(D,te,me)}this.compile=function(D,te,me=null){me===null&&(me=D),L=Be.get(me),L.init(te),E.push(L),me.traverseVisible(function(de){de.isLight&&de.layers.test(te.layers)&&(L.pushLight(de),de.castShadow&&L.pushShadow(de))}),D!==me&&D.traverseVisible(function(de){de.isLight&&de.layers.test(te.layers)&&(L.pushLight(de),de.castShadow&&L.pushShadow(de))}),L.setupLights();const fe=new Set;return D.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;const He=de.material;if(He)if(Array.isArray(He))for(let $e=0;$e<He.length;$e++){const Ge=He[$e];Pr(Ge,me,de),fe.add(Ge)}else Pr(He,me,de),fe.add(He)}),L=E.pop(),fe},this.compileAsync=function(D,te,me=null){const fe=this.compile(D,te,me);return new Promise(de=>{function He(){if(fe.forEach(function($e){ue.get($e).currentProgram.isReady()&&fe.delete($e)}),fe.size===0){de(D);return}setTimeout(He,10)}Ut.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let tr=null;function Si(D){tr&&tr(D)}function Sn(){Mi.stop()}function ai(){Mi.start()}const Mi=new Hx;Mi.setAnimationLoop(Si),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(D){tr=D,Ye.setAnimationLoop(D),D===null?Mi.stop():Mi.start()},Ye.addEventListener("sessionstart",Sn),Ye.addEventListener("sessionend",ai),this.render=function(D,te){if(te!==void 0&&te.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;X!==null&&X.renderStart(D,te);const me=Ye.enabled===!0&&Ye.isPresenting===!0,fe=I!==null&&(Z===null||me)&&I.begin(Y,Z);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),Ye.enabled===!0&&Ye.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Ye.cameraAutoUpdate===!0&&Ye.updateCamera(te),te=Ye.getCamera()),D.isScene===!0&&D.onBeforeRender(Y,D,te,Z),L=Be.get(D,E.length),L.init(te),L.state.textureUnits=xe.getTextureUnits(),E.push(L),Wt.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),Ne.setFromProjectionMatrix(Wt,Ja,te.reversedDepth),ft=this.localClippingEnabled,Le=ht.init(this.clippingPlanes,ft),F=ze.get(D,B.length),F.init(),B.push(F),Ye.enabled===!0&&Ye.isPresenting===!0){const $e=Y.xr.getDepthSensingMesh();$e!==null&&za($e,te,-1/0,Y.sortObjects)}za(D,te,0,Y.sortObjects),F.finish(),Y.sortObjects===!0&&F.sort(Ue,Ze,te.reversedDepth),it=Ye.enabled===!1||Ye.isPresenting===!1||Ye.hasDepthSensing()===!1,it&&Mt.addToRenderList(F,D),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Le===!0&&ht.beginShadows();const de=L.state.shadowsArray;if(pt.render(de,D,te),Le===!0&&ht.endShadows(),(fe&&I.hasRenderPass())===!1){const $e=F.opaque,Ge=F.transmissive;if(L.setupLights(),te.isArrayCamera){const et=te.cameras;if(Ge.length>0)for(let Xe=0,dt=et.length;Xe<dt;Xe++){const Tt=et[Xe];Ta($e,Ge,D,Tt)}it&&Mt.render(D);for(let Xe=0,dt=et.length;Xe<dt;Xe++){const Tt=et[Xe];ys(F,D,Tt,Tt.viewport)}}else Ge.length>0&&Ta($e,Ge,D,te),it&&Mt.render(D),ys(F,D,te)}Z!==null&&z===0&&(xe.updateMultisampleRenderTarget(Z),xe.updateRenderTargetMipmap(Z)),fe&&I.end(Y),D.isScene===!0&&D.onAfterRender(Y,D,te),We.resetDefaultState(),H=-1,K=null,E.pop(),E.length>0?(L=E[E.length-1],xe.setTextureUnits(L.state.textureUnits),Le===!0&&ht.setGlobalState(Y.clippingPlanes,L.state.camera)):L=null,B.pop(),B.length>0?F=B[B.length-1]:F=null,X!==null&&X.renderEnd()};function za(D,te,me,fe){if(D.visible===!1)return;if(D.layers.test(te.layers)){if(D.isGroup)me=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(te);else if(D.isLightProbeGrid)L.pushLightProbeGrid(D);else if(D.isLight)L.pushLight(D),D.castShadow&&L.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Ne.intersectsSprite(D)){fe&&tt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Wt);const $e=Se.update(D),Ge=D.material;Ge.visible&&F.push(D,$e,Ge,me,tt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Ne.intersectsObject(D))){const $e=Se.update(D),Ge=D.material;if(fe&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),tt.copy(D.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),tt.copy($e.boundingSphere.center)),tt.applyMatrix4(D.matrixWorld).applyMatrix4(Wt)),Array.isArray(Ge)){const et=$e.groups;for(let Xe=0,dt=et.length;Xe<dt;Xe++){const Tt=et[Xe],ct=Ge[Tt.materialIndex];ct&&ct.visible&&F.push(D,$e,ct,me,tt.z,Tt)}}else Ge.visible&&F.push(D,$e,Ge,me,tt.z,null)}}const He=D.children;for(let $e=0,Ge=He.length;$e<Ge;$e++)za(He[$e],te,me,fe)}function ys(D,te,me,fe){const{opaque:de,transmissive:He,transparent:$e}=D;L.setupLightsView(me),Le===!0&&ht.setGlobalState(Y.clippingPlanes,me),fe&&T.viewport(P.copy(fe)),de.length>0&&Zi(de,te,me),He.length>0&&Zi(He,te,me),$e.length>0&&Zi($e,te,me),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Ta(D,te,me,fe){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[fe.id]===void 0){const ct=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[fe.id]=new Ia(1,1,{generateMipmaps:!0,type:ct?Nr:Ma,minFilter:eo,samples:Math.max(4,V.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}const He=L.state.transmissionRenderTarget[fe.id],$e=fe.viewport||P;He.setSize($e.z*Y.transmissionResolutionScale,$e.w*Y.transmissionResolutionScale);const Ge=Y.getRenderTarget(),et=Y.getActiveCubeFace(),Xe=Y.getActiveMipmapLevel();Y.setRenderTarget(He),Y.getClearColor(ce),ye=Y.getClearAlpha(),ye<1&&Y.setClearColor(16777215,.5),Y.clear(),it&&Mt.render(me);const dt=Y.toneMapping;Y.toneMapping=$a;const Tt=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),L.setupLightsView(fe),Le===!0&&ht.setGlobalState(Y.clippingPlanes,fe),Zi(D,me,fe),xe.updateMultisampleRenderTarget(He),xe.updateRenderTargetMipmap(He),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Kt=0,un=te.length;Kt<un;Kt++){const nn=te[Kt],{object:an,geometry:xt,material:Je,group:_n}=nn;if(Je.side===Sa&&an.layers.test(fe.layers)){const Et=Je.side;Je.side=Yi,Je.needsUpdate=!0,zi(an,me,fe,xt,Je,_n),Je.side=Et,Je.needsUpdate=!0,ct=!0}}ct===!0&&(xe.updateMultisampleRenderTarget(He),xe.updateRenderTargetMipmap(He))}Y.setRenderTarget(Ge,et,Xe),Y.setClearColor(ce,ye),Tt!==void 0&&(fe.viewport=Tt),Y.toneMapping=dt}function Zi(D,te,me){const fe=te.isScene===!0?te.overrideMaterial:null;for(let de=0,He=D.length;de<He;de++){const $e=D[de],{object:Ge,geometry:et,group:Xe}=$e;let dt=$e.material;dt.allowOverride===!0&&fe!==null&&(dt=fe),Ge.layers.test(me.layers)&&zi(Ge,te,me,et,dt,Xe)}}function zi(D,te,me,fe,de,He){D.onBeforeRender(Y,te,me,fe,de,He),D.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),de.onBeforeRender(Y,te,me,fe,D,He),de.transparent===!0&&de.side===Sa&&de.forceSinglePass===!1?(de.side=Yi,de.needsUpdate=!0,Y.renderBufferDirect(me,te,fe,de,D,He),de.side=_s,de.needsUpdate=!0,Y.renderBufferDirect(me,te,fe,de,D,He),de.side=Sa):Y.renderBufferDirect(me,te,fe,de,D,He),D.onAfterRender(Y,te,me,fe,de,He)}function Li(D,te,me){te.isScene!==!0&&(te=nt);const fe=ue.get(D),de=L.state.lights,He=L.state.shadowsArray,$e=de.state.version,Ge=Ie.getParameters(D,de.state,He,te,me,L.state.lightProbeGridArray),et=Ie.getProgramCacheKey(Ge);let Xe=fe.programs;fe.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?te.environment:null,fe.fog=te.fog;const dt=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;fe.envMap=Ae.get(D.envMap||fe.environment,dt),fe.envMapRotation=fe.environment!==null&&D.envMap===null?te.environmentRotation:D.envMapRotation,Xe===void 0&&(D.addEventListener("dispose",An),Xe=new Map,fe.programs=Xe);let Tt=Xe.get(et);if(Tt!==void 0){if(fe.currentProgram===Tt&&fe.lightsStateVersion===$e)return sa(D,Ge),Tt}else Ge.uniforms=Ie.getUniforms(D),X!==null&&D.isNodeMaterial&&X.build(D,me,Ge),D.onBeforeCompile(Ge,Y),Tt=Ie.acquireProgram(Ge,et),Xe.set(et,Tt),fe.uniforms=Ge.uniforms;const ct=fe.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ct.clippingPlanes=ht.uniform),sa(D,Ge),fe.needsLights=nr(D),fe.lightsStateVersion=$e,fe.needsLights&&(ct.ambientLightColor.value=de.state.ambient,ct.lightProbe.value=de.state.probe,ct.directionalLights.value=de.state.directional,ct.directionalLightShadows.value=de.state.directionalShadow,ct.spotLights.value=de.state.spot,ct.spotLightShadows.value=de.state.spotShadow,ct.rectAreaLights.value=de.state.rectArea,ct.ltc_1.value=de.state.rectAreaLTC1,ct.ltc_2.value=de.state.rectAreaLTC2,ct.pointLights.value=de.state.point,ct.pointLightShadows.value=de.state.pointShadow,ct.hemisphereLights.value=de.state.hemi,ct.directionalShadowMatrix.value=de.state.directionalShadowMatrix,ct.spotLightMatrix.value=de.state.spotLightMatrix,ct.spotLightMap.value=de.state.spotLightMap,ct.pointShadowMatrix.value=de.state.pointShadowMatrix),fe.lightProbeGrid=L.state.lightProbeGridArray.length>0,fe.currentProgram=Tt,fe.uniformsList=null,Tt}function Ei(D){if(D.uniformsList===null){const te=D.currentProgram.getUniforms();D.uniformsList=Af.seqWithValue(te.seq,D.uniforms)}return D.uniformsList}function sa(D,te){const me=ue.get(D);me.outputColorSpace=te.outputColorSpace,me.batching=te.batching,me.batchingColor=te.batchingColor,me.instancing=te.instancing,me.instancingColor=te.instancingColor,me.instancingMorph=te.instancingMorph,me.skinning=te.skinning,me.morphTargets=te.morphTargets,me.morphNormals=te.morphNormals,me.morphColors=te.morphColors,me.morphTargetsCount=te.morphTargetsCount,me.numClippingPlanes=te.numClippingPlanes,me.numIntersection=te.numClipIntersection,me.vertexAlphas=te.vertexAlphas,me.vertexTangents=te.vertexTangents,me.toneMapping=te.toneMapping}function Ba(D,te){if(D.length===0)return null;if(D.length===1)return D[0].texture!==null?D[0]:null;w.setFromMatrixPosition(te.matrixWorld);for(let me=0,fe=D.length;me<fe;me++){const de=D[me];if(de.texture!==null&&de.boundingBox.containsPoint(w))return de}return null}function cn(D,te,me,fe,de){te.isScene!==!0&&(te=nt),xe.resetTextureUnits();const He=te.fog,$e=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial?te.environment:null,Ge=Z===null?Y.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Jt.workingColorSpace,et=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial&&!fe.envMap||fe.isMeshPhongMaterial&&!fe.envMap,Xe=Ae.get(fe.envMap||$e,et),dt=fe.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,Tt=!!me.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),ct=!!me.morphAttributes.position,Kt=!!me.morphAttributes.normal,un=!!me.morphAttributes.color;let nn=$a;fe.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(nn=Y.toneMapping);const an=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,xt=an!==void 0?an.length:0,Je=ue.get(fe),_n=L.state.lights;if(Le===!0&&(ft===!0||D!==K)){const qt=D===K&&fe.id===H;ht.setState(fe,D,qt)}let Et=!1;fe.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==_n.state.version||Je.outputColorSpace!==Ge||de.isBatchedMesh&&Je.batching===!1||!de.isBatchedMesh&&Je.batching===!0||de.isBatchedMesh&&Je.batchingColor===!0&&de.colorTexture===null||de.isBatchedMesh&&Je.batchingColor===!1&&de.colorTexture!==null||de.isInstancedMesh&&Je.instancing===!1||!de.isInstancedMesh&&Je.instancing===!0||de.isSkinnedMesh&&Je.skinning===!1||!de.isSkinnedMesh&&Je.skinning===!0||de.isInstancedMesh&&Je.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&Je.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&Je.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&Je.instancingMorph===!1&&de.morphTexture!==null||Je.envMap!==Xe||fe.fog===!0&&Je.fog!==He||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ht.numPlanes||Je.numIntersection!==ht.numIntersection)||Je.vertexAlphas!==dt||Je.vertexTangents!==Tt||Je.morphTargets!==ct||Je.morphNormals!==Kt||Je.morphColors!==un||Je.toneMapping!==nn||Je.morphTargetsCount!==xt||!!Je.lightProbeGrid!=L.state.lightProbeGridArray.length>0)&&(Et=!0):(Et=!0,Je.__version=fe.version);let rn=Je.currentProgram;Et===!0&&(rn=Li(fe,te,de),X&&fe.isNodeMaterial&&X.onUpdateProgram(fe,rn,Je));let ci=!1,mi=!1,Yn=!1;const Pt=rn.getUniforms(),Mn=Je.uniforms;if(T.useProgram(rn.program)&&(ci=!0,mi=!0,Yn=!0),fe.id!==H&&(H=fe.id,mi=!0),Je.needsLights){const qt=Ba(L.state.lightProbeGridArray,de);Je.lightProbeGrid!==qt&&(Je.lightProbeGrid=qt,mi=!0)}if(ci||K!==D){T.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Pt.setValue(j,"projectionMatrix",D.projectionMatrix),Pt.setValue(j,"viewMatrix",D.matrixWorldInverse);const Ki=Pt.map.cameraPosition;Ki!==void 0&&Ki.setValue(j,It.setFromMatrixPosition(D.matrixWorld)),V.logarithmicDepthBuffer&&Pt.setValue(j,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&Pt.setValue(j,"isOrthographic",D.isOrthographicCamera===!0),K!==D&&(K=D,mi=!0,Yn=!0)}if(Je.needsLights&&(_n.state.directionalShadowMap.length>0&&Pt.setValue(j,"directionalShadowMap",_n.state.directionalShadowMap,xe),_n.state.spotShadowMap.length>0&&Pt.setValue(j,"spotShadowMap",_n.state.spotShadowMap,xe),_n.state.pointShadowMap.length>0&&Pt.setValue(j,"pointShadowMap",_n.state.pointShadowMap,xe)),de.isSkinnedMesh){Pt.setOptional(j,de,"bindMatrix"),Pt.setOptional(j,de,"bindMatrixInverse");const qt=de.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Pt.setValue(j,"boneTexture",qt.boneTexture,xe))}de.isBatchedMesh&&(Pt.setOptional(j,de,"batchingTexture"),Pt.setValue(j,"batchingTexture",de._matricesTexture,xe),Pt.setOptional(j,de,"batchingIdTexture"),Pt.setValue(j,"batchingIdTexture",de._indirectTexture,xe),Pt.setOptional(j,de,"batchingColorTexture"),de._colorsTexture!==null&&Pt.setValue(j,"batchingColorTexture",de._colorsTexture,xe));const Gn=me.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&$.update(de,me,rn),(mi||Je.receiveShadow!==de.receiveShadow)&&(Je.receiveShadow=de.receiveShadow,Pt.setValue(j,"receiveShadow",de.receiveShadow)),(fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial)&&fe.envMap===null&&te.environment!==null&&(Mn.envMapIntensity.value=te.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=EA()),mi){if(Pt.setValue(j,"toneMappingExposure",Y.toneMappingExposure),Je.needsLights&&Rn(Mn,Yn),He&&fe.fog===!0&&Ke.refreshFogUniforms(Mn,He),Ke.refreshMaterialUniforms(Mn,fe,he,ee,L.state.transmissionRenderTarget[D.id]),Je.needsLights&&Je.lightProbeGrid){const qt=Je.lightProbeGrid;Mn.probesSH.value=qt.texture,Mn.probesMin.value.copy(qt.boundingBox.min),Mn.probesMax.value.copy(qt.boundingBox.max),Mn.probesResolution.value.copy(qt.resolution)}Af.upload(j,Ei(Je),Mn,xe)}if(fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Af.upload(j,Ei(Je),Mn,xe),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&Pt.setValue(j,"center",de.center),Pt.setValue(j,"modelViewMatrix",de.modelViewMatrix),Pt.setValue(j,"normalMatrix",de.normalMatrix),Pt.setValue(j,"modelMatrix",de.matrixWorld),fe.uniformsGroups!==void 0){const qt=fe.uniformsGroups;for(let Ki=0,Aa=qt.length;Ki<Aa;Ki++){const wa=qt[Ki];De.update(wa,rn),De.bind(wa,rn)}}return rn}function Rn(D,te){D.ambientLightColor.needsUpdate=te,D.lightProbe.needsUpdate=te,D.directionalLights.needsUpdate=te,D.directionalLightShadows.needsUpdate=te,D.pointLights.needsUpdate=te,D.pointLightShadows.needsUpdate=te,D.spotLights.needsUpdate=te,D.spotLightShadows.needsUpdate=te,D.rectAreaLights.needsUpdate=te,D.hemisphereLights.needsUpdate=te}function nr(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(D,te,me){const fe=ue.get(D);fe.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),ue.get(D.texture).__webglTexture=te,ue.get(D.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:me,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,te){const me=ue.get(D);me.__webglFramebuffer=te,me.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(D,te=0,me=0){Z=D,C=te,z=me;let fe=null,de=!1,He=!1;if(D){const Ge=ue.get(D);if(Ge.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(j.FRAMEBUFFER,Ge.__webglFramebuffer),P.copy(D.viewport),O.copy(D.scissor),ie=D.scissorTest,T.viewport(P),T.scissor(O),T.setScissorTest(ie),H=-1;return}else if(Ge.__webglFramebuffer===void 0)xe.setupRenderTarget(D);else if(Ge.__hasExternalTextures)xe.rebindTextures(D,ue.get(D.texture).__webglTexture,ue.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const dt=D.depthTexture;if(Ge.__boundDepthTexture!==dt){if(dt!==null&&ue.has(dt)&&(D.width!==dt.image.width||D.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(D)}}const et=D.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(He=!0);const Xe=ue.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Xe[te])?fe=Xe[te][me]:fe=Xe[te],de=!0):D.samples>0&&xe.useMultisampledRTT(D)===!1?fe=ue.get(D).__webglMultisampledFramebuffer:Array.isArray(Xe)?fe=Xe[me]:fe=Xe,P.copy(D.viewport),O.copy(D.scissor),ie=D.scissorTest}else P.copy(ke).multiplyScalar(he).floor(),O.copy(mt).multiplyScalar(he).floor(),ie=ot;if(me!==0&&(fe=ne),T.bindFramebuffer(j.FRAMEBUFFER,fe)&&T.drawBuffers(D,fe),T.viewport(P),T.scissor(O),T.setScissorTest(ie),de){const Ge=ue.get(D.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ge.__webglTexture,me)}else if(He){const Ge=te;for(let et=0;et<D.textures.length;et++){const Xe=ue.get(D.textures[et]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+et,Xe.__webglTexture,me,Ge)}}else if(D!==null&&me!==0){const Ge=ue.get(D.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ge.__webglTexture,me)}H=-1},this.readRenderTargetPixels=function(D,te,me,fe,de,He,$e,Ge=0){if(!(D&&D.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=ue.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&$e!==void 0&&(et=et[$e]),et){T.bindFramebuffer(j.FRAMEBUFFER,et);try{const Xe=D.textures[Ge],dt=Xe.format,Tt=Xe.type;if(D.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ge),!V.textureFormatReadable(dt)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!V.textureTypeReadable(Tt)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=D.width-fe&&me>=0&&me<=D.height-de&&j.readPixels(te,me,fe,de,Oe.convert(dt),Oe.convert(Tt),He)}finally{const Xe=Z!==null?ue.get(Z).__webglFramebuffer:null;T.bindFramebuffer(j.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(D,te,me,fe,de,He,$e,Ge=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=ue.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&$e!==void 0&&(et=et[$e]),et)if(te>=0&&te<=D.width-fe&&me>=0&&me<=D.height-de){T.bindFramebuffer(j.FRAMEBUFFER,et);const Xe=D.textures[Ge],dt=Xe.format,Tt=Xe.type;if(D.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ge),!V.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,ct),j.bufferData(j.PIXEL_PACK_BUFFER,He.byteLength,j.STREAM_READ),j.readPixels(te,me,fe,de,Oe.convert(dt),Oe.convert(Tt),0);const Kt=Z!==null?ue.get(Z).__webglFramebuffer:null;T.bindFramebuffer(j.FRAMEBUFFER,Kt);const un=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await A2(j,un,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,ct),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,He),j.deleteBuffer(ct),j.deleteSync(un),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,te=null,me=0){const fe=Math.pow(2,-me),de=Math.floor(D.image.width*fe),He=Math.floor(D.image.height*fe),$e=te!==null?te.x:0,Ge=te!==null?te.y:0;xe.setTexture2D(D,0),j.copyTexSubImage2D(j.TEXTURE_2D,me,0,0,$e,Ge,de,He),T.unbindTexture()},this.copyTextureToTexture=function(D,te,me=null,fe=null,de=0,He=0){let $e,Ge,et,Xe,dt,Tt,ct,Kt,un;const nn=D.isCompressedTexture?D.mipmaps[He]:D.image;if(me!==null)$e=me.max.x-me.min.x,Ge=me.max.y-me.min.y,et=me.isBox3?me.max.z-me.min.z:1,Xe=me.min.x,dt=me.min.y,Tt=me.isBox3?me.min.z:0;else{const Mn=Math.pow(2,-de);$e=Math.floor(nn.width*Mn),Ge=Math.floor(nn.height*Mn),D.isDataArrayTexture?et=nn.depth:D.isData3DTexture?et=Math.floor(nn.depth*Mn):et=1,Xe=0,dt=0,Tt=0}fe!==null?(ct=fe.x,Kt=fe.y,un=fe.z):(ct=0,Kt=0,un=0);const an=Oe.convert(te.format),xt=Oe.convert(te.type);let Je;te.isData3DTexture?(xe.setTexture3D(te,0),Je=j.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(xe.setTexture2DArray(te,0),Je=j.TEXTURE_2D_ARRAY):(xe.setTexture2D(te,0),Je=j.TEXTURE_2D),T.activeTexture(j.TEXTURE0),T.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,te.flipY),T.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),T.pixelStorei(j.UNPACK_ALIGNMENT,te.unpackAlignment);const _n=T.getParameter(j.UNPACK_ROW_LENGTH),Et=T.getParameter(j.UNPACK_IMAGE_HEIGHT),rn=T.getParameter(j.UNPACK_SKIP_PIXELS),ci=T.getParameter(j.UNPACK_SKIP_ROWS),mi=T.getParameter(j.UNPACK_SKIP_IMAGES);T.pixelStorei(j.UNPACK_ROW_LENGTH,nn.width),T.pixelStorei(j.UNPACK_IMAGE_HEIGHT,nn.height),T.pixelStorei(j.UNPACK_SKIP_PIXELS,Xe),T.pixelStorei(j.UNPACK_SKIP_ROWS,dt),T.pixelStorei(j.UNPACK_SKIP_IMAGES,Tt);const Yn=D.isDataArrayTexture||D.isData3DTexture,Pt=te.isDataArrayTexture||te.isData3DTexture;if(D.isDepthTexture){const Mn=ue.get(D),Gn=ue.get(te),qt=ue.get(Mn.__renderTarget),Ki=ue.get(Gn.__renderTarget);T.bindFramebuffer(j.READ_FRAMEBUFFER,qt.__webglFramebuffer),T.bindFramebuffer(j.DRAW_FRAMEBUFFER,Ki.__webglFramebuffer);for(let Aa=0;Aa<et;Aa++)Yn&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ue.get(D).__webglTexture,de,Tt+Aa),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ue.get(te).__webglTexture,He,un+Aa)),j.blitFramebuffer(Xe,dt,$e,Ge,ct,Kt,$e,Ge,j.DEPTH_BUFFER_BIT,j.NEAREST);T.bindFramebuffer(j.READ_FRAMEBUFFER,null),T.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(de!==0||D.isRenderTargetTexture||ue.has(D)){const Mn=ue.get(D),Gn=ue.get(te);T.bindFramebuffer(j.READ_FRAMEBUFFER,le),T.bindFramebuffer(j.DRAW_FRAMEBUFFER,Q);for(let qt=0;qt<et;qt++)Yn?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Mn.__webglTexture,de,Tt+qt):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Mn.__webglTexture,de),Pt?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Gn.__webglTexture,He,un+qt):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Gn.__webglTexture,He),de!==0?j.blitFramebuffer(Xe,dt,$e,Ge,ct,Kt,$e,Ge,j.COLOR_BUFFER_BIT,j.NEAREST):Pt?j.copyTexSubImage3D(Je,He,ct,Kt,un+qt,Xe,dt,$e,Ge):j.copyTexSubImage2D(Je,He,ct,Kt,Xe,dt,$e,Ge);T.bindFramebuffer(j.READ_FRAMEBUFFER,null),T.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Pt?D.isDataTexture||D.isData3DTexture?j.texSubImage3D(Je,He,ct,Kt,un,$e,Ge,et,an,xt,nn.data):te.isCompressedArrayTexture?j.compressedTexSubImage3D(Je,He,ct,Kt,un,$e,Ge,et,an,nn.data):j.texSubImage3D(Je,He,ct,Kt,un,$e,Ge,et,an,xt,nn):D.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,He,ct,Kt,$e,Ge,an,xt,nn.data):D.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,He,ct,Kt,nn.width,nn.height,an,nn.data):j.texSubImage2D(j.TEXTURE_2D,He,ct,Kt,$e,Ge,an,xt,nn);T.pixelStorei(j.UNPACK_ROW_LENGTH,_n),T.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Et),T.pixelStorei(j.UNPACK_SKIP_PIXELS,rn),T.pixelStorei(j.UNPACK_SKIP_ROWS,ci),T.pixelStorei(j.UNPACK_SKIP_IMAGES,mi),He===0&&te.generateMipmaps&&j.generateMipmap(Je),T.unbindTexture()},this.initRenderTarget=function(D){ue.get(D).__webglFramebuffer===void 0&&xe.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?xe.setTextureCube(D,0):D.isData3DTexture?xe.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?xe.setTexture2DArray(D,0):xe.setTexture2D(D,0),T.unbindTexture()},this.resetState=function(){C=0,z=0,Z=null,T.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ja}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(e),i.unpackColorSpace=Jt._getUnpackColorSpace()}}/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jx=(...s)=>s.filter((e,i,a)=>!!e&&e.trim()!==""&&a.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AA=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wA=s=>s.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,a)=>a?a.toUpperCase():i.toLowerCase());/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Av=s=>{const e=wA(s);return e.charAt(0).toUpperCase()+e.slice(1)};/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Cp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RA=s=>{for(const e in s)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1},CA=Ce.createContext({}),DA=()=>Ce.useContext(CA),LA=Ce.forwardRef(({color:s,size:e,strokeWidth:i,absoluteStrokeWidth:a,className:o="",children:c,iconNode:u,...p},m)=>{const{size:d=24,strokeWidth:g=2,absoluteStrokeWidth:v=!1,color:_="currentColor",className:y=""}=DA()??{},M=a??v?Number(i??g)*24/Number(e??d):i??g;return Ce.createElement("svg",{ref:m,...Cp,width:e??d??Cp.width,height:e??d??Cp.height,stroke:s??_,strokeWidth:M,className:jx("lucide",y,o),...!c&&!RA(p)&&{"aria-hidden":"true"},...p},[...u.map(([R,S])=>Ce.createElement(R,S)),...Array.isArray(c)?c:[c]])});/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vs=(s,e)=>{const i=Ce.forwardRef(({className:a,...o},c)=>Ce.createElement(LA,{ref:c,iconNode:e,className:jx(`lucide-${AA(Av(s))}`,`lucide-${s}`,a),...o}));return i.displayName=Av(s),i};/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NA=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],UA=vs("arrow-down",NA);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PA=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],OA=vs("arrow-left",PA);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IA=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],FA=vs("arrow-right",IA);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zA=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],Yf=vs("arrow-up-right",zA);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BA=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],HA=vs("download",BA);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GA=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],VA=vs("menu",GA);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kA=[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]],XA=vs("shuffle",kA);/**
 * @license lucide-react v1.26.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WA=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Zx=vs("x",WA),Kx="M213.77 537.92C192.43 535.79 172.48 530.06 152 520.18C114.16 501.93 85.38 473.41 66.56 435.5C55.73 413.66 50.33 395.48 48.05 373.14C46.65 359.33 46.65 221.7 48.05 207.86C49.42 194.34 52.49 179.65 56.15 169.03C60.53 156.36 72.97 131.63 79.64 122.36C94.48 101.73 114.33 82.48 132.08 71.5C144.45 63.85 161.7 55.4 171.92 51.97C183.04 48.25 200.59 44.47 213.5 43.01C220.43 42.23 251.13 41.99 313.5 42.23C411.8 42.62 407.15 42.36 431.5 48.71C452.23 54.11 476.28 65.99 494.48 79.81C503.09 86.35 524.61 108.18 531.14 117C544.23 134.68 555.88 158.69 560.98 178.5C567.52 203.88 567.5 203.51 567.5 291C567.5 369.44 567.47 370.67 565.22 383.12C562.81 396.39 558.64 411.96 555.15 420.71C549.92 433.78 538.44 454.27 530.5 464.73C518.75 480.19 498.5 498.97 482.39 509.34C463.83 521.28 436.95 531.95 414.72 536.18C403.84 538.26 400.77 538.33 313 538.55C263.23 538.68 218.57 538.4 213.77 537.92ZM683 503.42C667.52 499.35 655.15 489.23 648.12 474.88C642.75 463.93 641.17 454.92 642.73 444.17C644.19 434.21 647.31 427.19 655.17 416.24C658.62 411.43 665.81 401.43 671.15 394C676.5 386.57 689.6 368.35 700.28 353.5L719.7 326.5L669.55 326C623.43 325.54 619.19 325.36 616.66 323.7C615.15 322.71 613.45 320.7 612.9 319.23C612.3 317.66 612.01 308.86 612.19 297.8L612.5 279.04L615.27 276.27L618.04 273.5L700.52 273.23L783 272.97L783 223.48L783 174L707.45 174C623.65 174 627.27 174.29 624.42 167.47C622.35 162.51 622.41 132.05 624.49 128.01C627.79 121.65 622.94 122 706.72 122L783 122L783 103.65C783 87.15 783.18 85.14 784.83 83.65C786.45 82.19 790.15 82 816.77 82C846.76 82 846.89 82.01 848.44 84.22C849.71 86.03 850 89.75 850 104.22L850 122L926.58 122L1003.15 122L1006.08 124.92L1009 127.85L1008.98 147.67C1008.95 169 1008.7 170.13 1003.32 172.88C1001.76 173.68 979.25 174 925.57 174L850 174L850 223.5L850 273L931.05 273C1020.94 273 1016.72 272.69 1019.58 279.53C1020.62 282.02 1021 287.47 1021 299.72C1021 319.21 1020.04 322.63 1014 324.69C1011.38 325.59 984.18 325.9 905.85 325.94L801.2 326L789.92 342.25C762.89 381.21 753.09 395.3 744.51 407.5C725.38 434.71 721 441.55 721 444.22C721 445.69 722.09 448.15 723.41 449.69L725.83 452.5L815.66 452.81C878.38 453.02 907.05 452.78 910.62 452.02C917.04 450.63 923.51 445.3 926.11 439.25C927.83 435.24 928 432.03 928 404.34L928 373.85L930.92 370.92L933.85 368L958.5 368L983.15 368L986.08 370.92L989 373.85L989 415.21C989 461.32 988.83 462.82 982.28 475.28C976.93 485.46 968.18 493.9 957.86 498.83C953.26 501.02 947.12 503.31 944.2 503.91C940.53 504.66 900.4 504.98 813.7 504.93C707.79 504.88 687.65 504.65 683 503.42ZM1322.75 503.92C1321.1 502.96 1321 497.63 1321 414.45L1321 326L1279.93 326C1251.66 326 1238.19 325.65 1236.68 324.88C1231.3 322.13 1231.05 320.99 1231.02 299.81C1231 280.42 1231.04 280.07 1233.41 277.31L1235.83 274.5L1278.16 274L1320.5 273.5L1321 264.71C1321.36 258.4 1321.92 255.65 1323 254.98C1323.85 254.44 1336.33 254.02 1351.6 254.02C1383.88 254 1382 253.27 1382 265.83L1382 274L1424.57 274C1451.85 274 1467.82 274.37 1469.06 275.03C1473.31 277.31 1474 280.84 1474 300.43L1474 318.97L1471.08 322.23L1468.17 325.5L1425.08 325.78L1382 326.06L1382 413.96C1382 492.53 1381.83 502.02 1380.43 503.43C1379.08 504.78 1375.08 505 1351.68 504.97C1335.09 504.95 1323.82 504.54 1322.75 503.92ZM1531.91 503.13L1529.5 501.18L1529.5 478.5C1529.5 455.87 1529.51 455.82 1531.86 453.91C1534.04 452.15 1536.09 452 1558.36 452C1589.99 451.99 1587.77 453.26 1596.61 430.15C1603.24 412.81 1600.5 414 1633.99 414C1649.78 414 1662.99 414.43 1664.45 414.98C1665.86 415.52 1667.53 417.08 1668.16 418.45C1669.11 420.53 1668.76 422.34 1666 429.72C1664.19 434.55 1661.02 442.55 1658.95 447.5C1656.89 452.45 1653.04 462.12 1650.41 469C1647.78 475.88 1644.6 483.16 1643.34 485.19C1639.59 491.23 1632.97 496.89 1625.05 500.81L1617.61 504.5L1575.97 504.79C1535.92 505.07 1534.23 505.01 1531.91 503.13ZM1703.45 502.55L1701 500.09L1701 450.05L1701 400L1618.08 400C1572.48 400 1534.44 399.72 1533.54 399.38C1529.81 397.95 1529 393.77 1529 376C1529 358.23 1529.81 354.05 1533.54 352.62C1534.44 352.28 1542.71 352 1551.93 352C1562.27 352 1570 351.55 1572.1 350.82C1573.97 350.16 1582.02 345.75 1590 341C1597.97 336.25 1612.05 327.89 1621.28 322.43L1638.06 312.5L1586.78 312.26C1551.31 312.09 1534.84 311.68 1533.36 310.9C1529.61 308.94 1529 305.72 1529 287.9C1529 270.24 1529.82 266.05 1533.54 264.62C1534.44 264.28 1543.02 264 1552.62 264C1572.46 264 1570.07 264.7 1589.5 253.23C1624.05 232.84 1634.7 226.51 1636.47 225.33C1638.14 224.21 1635 224 1616.22 224C1595.33 224 1593.88 224.12 1592 226C1590.66 227.34 1590 229.33 1590 232.05C1590 235.01 1589.34 236.75 1587.55 238.55L1585.09 241L1559.66 241C1527.51 241 1529.64 242.12 1529.16 224.99C1528.98 218.29 1529.34 209.81 1529.97 206.15C1532.26 192.76 1540.14 182.5 1553 176.18L1560.5 172.5L1630.75 172.22L1701 171.94L1701 162.97L1701 154L1617.61 154C1537 154 1534.14 153.94 1531.86 152.09C1529.51 150.18 1529.5 150.1 1529.5 128C1529.5 105.9 1529.51 105.82 1531.86 103.91C1534.14 102.06 1537 102 1617.61 102L1701 102L1701 94C1701 81.32 1699.09 82 1734.5 82C1769.91 82 1768 81.32 1768 94L1768 102L1851.55 102L1935.09 102L1937.55 104.45C1940 106.91 1940 106.94 1940 128C1940 149.06 1940 149.09 1937.55 151.55L1935.09 154L1851.55 154L1768 154L1768 162.97L1768 171.94L1838.25 172.22L1908.5 172.5L1915.2 175.67C1928.19 181.8 1936.67 192.69 1939.03 206.27C1939.66 209.87 1940.02 218.29 1939.84 224.99C1939.36 242.12 1941.49 241 1909.34 241L1883.91 241L1881.45 238.55C1879.66 236.75 1879 235.01 1879 232.05C1879 229.33 1878.34 227.34 1877 226C1875.12 224.12 1873.67 224 1852.78 224C1833.82 224 1830.84 224.2 1832.53 225.35C1833.61 226.09 1842.38 231.34 1852 237.01C1861.62 242.68 1874.22 250.11 1880 253.52C1898.85 264.66 1896.55 264 1916.71 264.03C1929.12 264.05 1934.98 264.43 1936.09 265.28C1939.51 267.91 1940 270.74 1940 287.98C1940 301.37 1939.67 305.74 1938.47 308.05C1937.64 309.67 1936.85 311.1 1936.72 311.23C1936.6 311.35 1912.74 311.69 1883.69 311.98L1830.88 312.5L1847.69 322.38C1856.94 327.82 1871.7 336.59 1880.5 341.88L1896.5 351.5L1914.5 351.77C1924.4 351.92 1933.5 352.26 1934.73 352.54C1939.11 353.5 1940 357.48 1940 376C1940 393.77 1939.19 397.95 1935.46 399.38C1934.56 399.72 1896.52 400 1850.92 400L1768 400L1768 449.87C1768 498.8 1767.96 499.78 1765.93 502.37L1763.85 505L1734.88 505L1705.91 505L1703.45 502.55ZM1850.5 503.6C1840.42 500.4 1830.17 492.59 1825.48 484.53C1824.19 482.32 1817.93 467.3 1811.57 451.17C1803.24 430.05 1800.18 421.15 1800.62 419.38C1801.86 414.42 1804.53 414 1834.89 414C1862.52 414 1862.92 414.03 1865.37 416.25C1866.74 417.49 1869.66 423.06 1871.9 428.7C1878.23 444.66 1879.93 447.8 1883.47 449.98C1886.51 451.86 1888.41 452 1910.76 452C1932.91 452 1934.96 452.15 1937.14 453.91C1939.47 455.8 1939.5 456.08 1939.8 477.71C1940.09 498.75 1940.02 499.7 1937.98 502.3L1935.85 505L1895.18 504.93C1865.25 504.88 1853.44 504.53 1850.5 503.6ZM1094.5 503.29C1082.32 501.65 1065.48 495.11 1054.9 487.93C1047.47 482.89 1035.58 471.32 1031.32 465C1022.86 452.45 1016.96 437.99 1014.89 424.76C1013.3 414.64 1014.34 395.38 1016.96 386.17C1024.35 360.25 1042.01 338.51 1065 327.03C1075.76 321.65 1083.88 319.1 1095.92 317.3C1104.92 315.96 1108.03 315.91 1116.77 316.96C1122.42 317.64 1129.84 319.05 1133.27 320.09C1136.7 321.13 1139.84 321.99 1140.25 321.99C1140.66 322 1141 288.7 1141 248L1141 174L1104.95 174C1065.27 174 1064.55 173.9 1061.46 167.91C1060.15 165.39 1059.93 161.7 1060.19 146.45L1060.5 128.04L1063.27 125.27L1066.04 122.5L1103.27 122L1140.5 121.5L1140.77 103.55C1141 88.62 1141.32 85.3 1142.68 83.8C1144.17 82.15 1146.54 82 1170.9 82.02C1185.53 82.02 1198 82.36 1198.6 82.77C1201.43 84.65 1202 88.37 1202 104.93L1202 122L1209.58 122C1216.62 122 1217.36 122.21 1220.08 124.92L1223 127.85L1223 147.49C1223 159.05 1222.58 167.92 1221.97 169.06C1220.25 172.28 1215.57 174 1208.55 174L1202 174L1202 294.01C1202 426.95 1202.12 424.19 1195.53 442.61C1193.67 447.83 1190.01 455.57 1187.41 459.8C1181.73 469.03 1165.94 485.04 1157.8 489.83C1141.72 499.29 1124.55 504.07 1107.5 503.84C1102 503.76 1096.15 503.52 1094.5 503.29ZM1216.57 502.43C1215.23 501.09 1215 497.4 1215 477.49C1215 454.47 1215.03 454.09 1217.22 452.56C1218.44 451.7 1221.3 451 1223.57 451C1228.13 451 1233.03 448.24 1236.29 443.84C1238.1 441.39 1239.59 435.01 1241.94 419.5C1252.18 352.22 1254.18 340.46 1255.68 338.8C1257.16 337.16 1259.47 337 1281.63 337L1305.95 337L1307.48 339.34C1308.88 341.46 1308.79 343.27 1306.51 359.09C1305.13 368.66 1301.28 395.59 1297.95 418.92C1294.53 442.86 1291.06 463.72 1289.98 466.81C1285.52 479.5 1274.58 491.98 1262.87 497.75C1252.81 502.7 1246.24 504 1231.36 504C1220.68 504 1217.84 503.7 1216.57 502.43ZM1452.25 502.89C1435.64 500.12 1420.93 489.64 1412.5 474.57C1408.01 466.53 1406.7 460.95 1402.98 434C1401.28 421.62 1398.6 402.73 1397.03 392C1389.16 338.19 1389.37 340.2 1391.31 338.26C1392.87 336.7 1395.71 336.47 1416.53 336.2C1445.94 335.82 1443.68 334.42 1446.88 355.02C1448.12 362.98 1449.54 371.75 1450.03 374.5C1450.52 377.25 1452.08 387.38 1453.5 397C1458.04 427.9 1460.06 439.21 1461.54 442.09C1464 446.84 1469.02 449.89 1475.93 450.84C1479.38 451.31 1482.59 452.32 1483.08 453.1C1483.57 453.87 1483.98 464.74 1483.98 477.25C1484 505.69 1484.94 504.05 1468.75 503.88C1462.56 503.82 1455.14 503.37 1452.25 502.89ZM324.14 476.99C338.03 475.63 352.01 472.63 366.43 467.89C402.44 456.08 434.79 432.62 457.89 401.58C465.19 391.77 475.27 374.07 479.99 362.76C485.18 350.35 490.31 331.5 492.37 317.32C494.46 302.95 494.49 278.11 492.44 264.13C488.18 235.16 479.26 211.59 463.27 187C451.53 168.96 433.57 150.42 415.21 137.4C396.17 123.89 366.77 111.02 345 106.66C317.89 101.23 286.85 102.08 260 108.98C226.36 117.63 190.76 139.36 168.32 164.92C145.27 191.18 130.08 221.17 124.11 252.2C118.9 279.27 119.22 307.18 125.05 333.82C128.34 348.86 139.41 375.4 148.27 389.5C157.56 404.27 175.36 424.37 188.95 435.43C195.63 440.87 209.9 450.57 218 455.18C230.23 462.15 253.85 470.64 270.1 473.9C289.35 477.77 306.26 478.74 324.14 476.99ZM1122.28 446.04C1130.35 442.96 1138.85 434.9 1142.6 426.78C1145.19 421.18 1145.5 419.42 1145.5 410.5C1145.5 401.37 1145.23 399.92 1142.37 393.9C1138.67 386.09 1132.07 379.38 1124.12 375.35C1119 372.75 1117.56 372.5 1108 372.5C1098.7 372.5 1096.85 372.81 1091.78 375.18C1083.74 378.95 1076.6 385.98 1072.75 393.91C1069.85 399.89 1069.55 401.38 1069.53 410C1069.5 418.62 1069.79 420.11 1072.63 426C1074.34 429.57 1077.35 434.33 1079.3 436.57C1083.12 440.95 1092.33 446.38 1098.62 447.95C1104.57 449.43 1115.77 448.53 1122.28 446.04ZM289.5 447.38C270.04 444.42 256 440.3 240.33 432.96C214.08 420.68 192.6 402.18 176.5 378C164.42 359.87 157.54 343.36 152.78 321.12C150.82 311.98 150.51 307.64 150.54 290C150.57 272.68 150.92 267.92 152.79 259.34C157.77 236.45 166.3 216.64 178.78 199C186.29 188.38 202.27 171.95 212.64 164.18C221.54 157.52 238.55 147.87 248 144.11C277.21 132.51 311.26 129.84 343 136.66C368.25 142.09 395.19 156.74 415.33 176C435.46 195.26 448.54 215.88 456.94 241.61C462.97 260.11 464.43 269.56 464.44 290.5C464.47 314.37 461.93 327.48 452.84 350.5C441.19 380.01 416.62 408.69 388.5 425.62C380.7 430.32 367.13 436.52 357.23 439.92C340.93 445.52 331.34 447.08 311 447.48C300.82 447.67 291.15 447.63 289.5 447.38ZM290.71 380C291.69 378.05 291.97 358.27 291.99 289.88C292 202.75 291.99 202.26 289.93 199.63C288.79 198.19 286.85 197 285.62 197C284 197 270.93 209.47 238.44 241.99C200.5 279.98 193.45 287.47 193.18 290.14C192.87 293.1 195.62 296.07 237.68 338.18C281 381.57 282.62 383.06 285.98 382.79C288.52 382.58 289.79 381.83 290.71 380ZM375.5 338.3C417.31 296.31 420 293.4 420 290.08C420 286.76 417.35 283.9 375.75 242.24C351.41 217.87 330.48 197.67 329.24 197.36C327.94 197.02 325.93 197.47 324.49 198.41L322 200.05L322 289.95C322 388.97 321.61 383 328.07 383C330.6 383 337.05 376.92 375.5 338.3ZM1791.96 350.07C1792.53 349.01 1792.73 347.46 1792.41 346.62C1792.09 345.79 1786.13 341.78 1779.16 337.71C1772.2 333.64 1760.21 326.61 1752.52 322.08C1744.83 317.56 1737.31 313.61 1735.81 313.31C1732.73 312.7 1728.69 314.76 1701.5 330.87C1692.15 336.41 1682.59 342.07 1680.25 343.44C1675.94 345.99 1674.9 348.5 1677.2 350.8C1678.1 351.7 1692.24 352 1734.66 352C1789.2 352 1790.96 351.94 1791.96 350.07ZM1792 262C1792.76 260.58 1792.76 259.42 1792 258C1791.41 256.9 1790.59 256 1790.18 256C1789.77 256 1784.5 253.02 1778.47 249.37C1755.75 235.65 1736.53 225 1734.49 225C1732.69 225 1711.85 236.64 1684 253.2C1676.45 257.7 1674.82 259.88 1677.04 262.55C1678.07 263.79 1686.55 264 1734.59 264C1789.91 264 1790.95 263.96 1792 262ZM1226.03 252.18L1223 249.15L1223 228.63C1223 208.39 1223.03 208.07 1225.41 205.31L1227.82 202.5L1246.66 202C1264.72 201.52 1265.73 201.39 1271.14 198.73C1278.02 195.35 1284.29 188.75 1287.82 181.18C1290.29 175.89 1290.49 174.35 1290.83 158.75C1291.2 142.16 1291.18 142 1289.05 142C1286.13 142 1281.38 144.56 1280.62 146.54C1280.28 147.44 1280 149.29 1280 150.66C1280 152.08 1278.75 154.41 1277.08 156.08L1274.15 159L1255.21 159C1237.56 159 1236.09 158.86 1233.63 156.93L1231 154.85L1231 129.62L1231 104.39L1233.88 99.85C1235.46 97.36 1238.5 94.23 1240.63 92.91L1244.5 90.5L1350 90.2C1424.27 89.99 1456.61 90.23 1459.27 91C1464.2 92.43 1469.86 97.48 1472.14 102.49C1473.73 105.99 1473.96 109.42 1473.98 129.67C1473.99 142.41 1473.72 153.56 1473.38 154.46C1471.94 158.21 1467.79 159 1449.5 159C1427.82 159 1425 158 1425 150.34C1425 146.5 1419.92 142 1415.58 142L1412 142L1412 157.96C1412 171.66 1412.29 174.71 1414.07 179.46C1416.66 186.37 1424.05 194.61 1431.16 198.51C1436.37 201.37 1436.95 201.46 1455 202.04C1465.17 202.36 1474.3 202.99 1475.29 203.44C1479.34 205.26 1480 208.93 1480 229.53L1480 249.15L1477.08 252.08L1474.15 255L1453.03 255C1429.48 255 1421.4 253.87 1409.37 248.87C1387.98 239.99 1369.33 220.56 1361.95 199.44C1358.11 188.46 1357 179.73 1357 160.41L1357 142L1351.63 142L1346.26 142L1345.71 163.25C1345.08 187.34 1343.7 194.65 1337.43 207.17C1325.86 230.28 1307.62 245.25 1281.5 253.07C1279.1 253.79 1267.78 254.46 1253.28 254.74L1229.05 255.2L1226.03 252.18Z",YA=Kx.match(/M[^Z]+Z/g).filter((s,e)=>[0,9,11,12,13].includes(e)).join("");function Qx({className:s="",label:e="去探索"}){const i=e?{role:"img","aria-label":e}:{"aria-hidden":!0};return W.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"2048",height:"582",viewBox:"0 0 2048 582",className:s,focusable:"false",...i,children:W.jsx("path",{d:Kx,fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"})})}class qA{constructor(e,i,a){this.batch=e,this.offset=i,this.count=a,this.itemSize=3,this.array=e.positions.subarray(i*3,(i+a)*3)}getX(e){return this.array[e*3]}getY(e){return this.array[e*3+1]}getZ(e){return this.array[e*3+2]}setUsage(){return this}get needsUpdate(){return this.batch.positionsDirty}set needsUpdate(e){e&&(this.batch.positionsDirty=!0)}}class jA{constructor(e,i){this.record=e,this.opacityValue=i,this.color=new Gt(1,1,1),this.transparent=!0}get opacity(){return this.opacityValue}set opacity(e){e!==this.opacityValue&&(this.opacityValue=e,this.record.markDirty())}dispose(){}}class ZA{constructor(e,i,a,o){this.batch=e,this.offset=i,this.count=a,this.drawStart=0,this.drawCount=a,this.visibleValue=!0,this.dirty=!1,this.frustumCulled=!1,this.renderOrder=0,this.userData={},this.positionAttribute=new qA(e,i,a),this.material=new jA(this,o),this.geometry={getAttribute:c=>c==="position"?this.positionAttribute:void 0,setDrawRange:(c,u)=>this.setDrawRange(c,u),dispose:()=>{}},this.markDirty()}get visible(){return this.visibleValue}set visible(e){const i=!!e;i!==this.visibleValue&&(this.visibleValue=i,this.markDirty())}setDrawRange(e,i){const a=Math.max(0,Math.min(this.count,e)),o=Math.max(0,Math.min(this.count-a,i));a===this.drawStart&&o===this.drawCount||(this.drawStart=a,this.drawCount=o,this.markDirty())}markDirty(){this.dirty||(this.dirty=!0,this.batch.dirtyRecords.push(this))}}function KA(s){let e=0,i=0;for(const N of s)e+=N.points.length,i+=Math.max(0,N.points.length-1);const a=new Float32Array(e*3),o=new Float32Array(e*4),c=new Uint32Array(i*2),u={positions:a,colors:o,dirtyRecords:[],positionsDirty:!1},p=[];let m=0,d=0;for(const N of s){const A=N.zOffset??0;for(let w=0;w<N.points.length;w+=1){const F=N.points[w],L=(m+w)*3;a[L]=F.x,a[L+1]=F.y,a[L+2]=F.z+A,w>0&&(c[d]=m+w-1,c[d+1]=m+w,d+=2)}p.push(new ZA(u,m,N.points.length,N.opacity)),m+=N.points.length}const g=new pi,v=new ji(a,3);v.setUsage(R_);const _=new ji(o,4);_.setUsage(R_),g.setAttribute("position",v),g.setAttribute("color",_),g.setIndex(new ji(c,1));const y=new no({color:16777215,vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1}),M=new Nc(g,y);M.frustumCulled=!1,M.renderOrder=3e3;const R=N=>{const{offset:A,count:w,drawStart:F,drawCount:L}=N,{r:B,g:E,b:I}=N.material.color,Y=N.visibleValue?N.material.opacityValue:0,k=F+L;for(let X=0;X<w;X+=1){const ne=(A+X)*4;o[ne]=B,o[ne+1]=E,o[ne+2]=I,o[ne+3]=X>=F&&X<k?Y:0}},S=()=>{if(u.dirtyRecords.length>0){for(const N of u.dirtyRecords)N.dirty=!1,R(N);u.dirtyRecords.length=0,_.needsUpdate=!0}u.positionsDirty&&(u.positionsDirty=!1,v.needsUpdate=!0)},x=()=>{for(const N of p)N.markDirty()};return S(),{mesh:M,material:y,geometry:g,records:p,pointCount:e,flush:S,markAllDirty:x,dispose(){g.dispose(),y.dispose()}}}const QA="/line-art/falling-figure-paths.json",JA="/line-art/falling-figure-motion-map.json",ms=6.35,wv=je.degToRad(-42),Rv=new Ft(552,600),Cv=new Ft(426,606),$A=new Set([734,746,762,771,796,836,872,884,896,922,930,937,939,941,960,962,974]),wm=new Set([746,796,836,872,896,930,937,960]),Jx=new Set([1030,1137,1206,1211,1214,1270,1299,1302]),ew=new Set([746,796,896,1211,1214,1299]),tw=new Set([3,4,12,27,41,51,62,69,70,77,78,100,103,109,227,337,414,436]),nw=new Gt(16777215),qf=3.1,$x=qf*2,Ff=1024,iw=Ff-1,ey=Ff/qf,aw=qf*4096,rw=(()=>{const s=new Float32Array(Ff);for(let e=0;e<Ff;e+=1){const i=(e+.5)/ey,a=je.smoothstep(i,.04,.2),o=1-je.smoothstep(i,.62,1.28);s[e]=.46+a*o*.54}return s})(),yc=1/120,Dv=4,wc=Math.PI*2,sw={torso:1,"leg-left":.94,"leg-right":.94,"arm-trailing":.96,"arm-foreground":.96,"digit-1":.9,"digit-2":.9,"digit-3":.9,"digit-4":.9,"digit-5":.9};function ow(s=246813579){let e=s>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Lv(s){if(s.length<4)return s;let e=s;for(let i=0;i<2;i+=1){const a=[e[0]];for(let o=0;o<e.length-1;o+=1){const c=e[o],u=e[o+1];a.push(c.clone().multiplyScalar(.75).addScaledVector(u,.25),c.clone().multiplyScalar(.25).addScaledVector(u,.75))}a.push(e[e.length-1]),e=a}return e}function ty(s){return s.reduce((i,a)=>i.add(a),new ae).multiplyScalar(1/Math.max(1,s.length))}function Nv(s){const e=ty(s);let i=0,a=0,o=0;for(const d of s){const g=d.x-e.x,v=d.y-e.y;i+=g*g,a+=g*v,o+=v*v}const c=.5*Math.atan2(2*a,i-o),u=new Ft(Math.cos(c),Math.sin(c)),p=new Ft(0,1),m=p.clone().addScaledVector(u,-p.dot(u));return m.lengthSq()<.0064?m.set(0,1):m.normalize(),new Ft(m.x*.24,p.y*.76+m.y*.24).normalize()}function lw(s){return s.points.filter(([i,a])=>i>600&&a>300&&a<620||i>540&&a>=540&&a<680).length/s.points.length>.5&&!s.points.some(([,i])=>i>700)}function ny(s,e){return s.points.filter(e).length/s.points.length}function cw(s){return ny(s,([i,a])=>a>=720&&i>=330&&i<=590||a>=520&&a<720&&i>=455&&i<=610)>.42||s.points.some(([i,a])=>a>850&&i>=350&&i<=560)}function uw(s){return ny(s,([e,i])=>i>=780&&e>=330&&e<=590)>.28}function iy([s,e]){const i=s-Rv.x,a=e-Rv.y,o=Math.cos(wv),c=Math.sin(wv);return[Cv.x+i*o-a*c,Cv.y+i*c+a*o]}const Rm=[{maxX:420,centerX:392,pivotX:414,pivotY:820,angle:9,spreadX:-20,lengthScale:1.045,joints:[890,932]},{maxX:460,centerX:446,pivotX:446,pivotY:838,angle:2.5,spreadX:-2,lengthScale:1.08,joints:[912,968]},{maxX:490,centerX:476,pivotX:476,pivotY:830,angle:0,spreadX:0,lengthScale:1.04,joints:[895,944]},{maxX:518,centerX:504,pivotX:504,pivotY:832,angle:-4,spreadX:9,lengthScale:.98,joints:[888,925]},{maxX:1/0,centerX:528,pivotX:526,pivotY:820,angle:-9,spreadX:22,lengthScale:.92,joints:[875,907]}];function fw(s){const e=Rm.map(()=>0);let i=0;for(const[o,c]of s.points){if(c<805||o<330||o>560)continue;const u=Rm.findIndex(({maxX:p})=>o<p);u<0||(e[u]+=1,i+=1)}if(i/s.points.length<.35)return-1;const a=Math.max(...e);return e.indexOf(a)}function dw(s,e,i,a){const o=Rm[a];if(!o||i<=o.pivotY)return[s,e];const c=je.smoothstep(i,o.pivotY,1018),u=je.degToRad(o.angle)*c,p=Math.cos(u),m=Math.sin(u),d=s-o.pivotX,g=e-o.pivotY;let v=o.pivotX+d*p-g*m,_=o.pivotY+d*m+g*p;v+=o.spreadX*c,_=o.pivotY+(_-o.pivotY)*je.lerp(1,o.lengthScale,c);const y=o.joints.reduce((S,x)=>S+Math.exp(-Math.pow((i-x)/11,2)),0),M=je.clamp(.84+y*.11,.84,.98),R=o.centerX+o.spreadX*c;return v=R+(v-R)*je.lerp(1,M,c),[v,_]}function zf([s,e],i=-1){const a=je.clamp((e-560)/220,0,1),o=505-Math.max(0,e-560)*.11,c=1-je.clamp(Math.abs(e-790)/85,0,1),u=Math.sin(Math.PI*je.clamp((e-790)/155,0,1)),p=1+a*.025-c*.045+u*.075;let m=o+(s-o)*p,d=e;return[m,d]=dw(m,d,e,i),[m,d]}function Uv(s,e){if(e.startsWith("arm-trailing"))return iy(s);if(e.startsWith("arm-foreground")||e==="palm-foreground")return zf(s);const i=e.match(/^digit-(\d)-/);return i?zf(s,Number(i[1])-1):s}function hw(s,e,i,a){const o=new Wi;o.visible=!1,o.renderOrder=12e3;const c=[];for(const M of e.bones){const R=i(Uv(M.pivot,M.id)),S=i(Uv(M.tip,M.id));c.push(R,S)}const u=new pi().setFromPoints(c),p=new no({color:1118481,transparent:!0,opacity:.82,depthTest:!1,depthWrite:!1}),m=new Nc(u,p);m.position.z=.12,m.renderOrder=12e3,o.add(m);const d=[],g=[];for(const M of s){if(M.motion.mobility<.18&&M.motion.role==="texture")continue;const R=ty(M.points),S=M.runtimeWindDirection,x=new Ft(-S.y,S.x),N=je.clamp(M.motion.maxDisplacementPx*a*1.8,.028,.24),A=je.clamp(N*.28,.012,.035),w=R.clone().add(new ae(S.x*N,S.y*N,0)),F=w.clone().add(new ae(-S.x*A,-S.y*A,0)),L=F.clone().add(new ae(x.x*A*.5,x.y*A*.5,0)),B=F.clone().add(new ae(-x.x*A*.5,-x.y*A*.5,0)),E=new Gt(M.motion.debugColor);d.push(R,w,w,L,w,B);for(let I=0;I<6;I+=1)g.push(E.r,E.g,E.b)}const v=new pi().setFromPoints(d);v.setAttribute("color",new Di(g,3));const _=new no({vertexColors:!0,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1}),y=new Nc(v,_);return y.visible=!1,y.position.z=.14,y.renderOrder=12010,o.add(y),{group:o,skeleton:m,arrows:y,dispose(){u.dispose(),p.dispose(),v.dispose(),_.dispose()}}}function pw(s){if(s.length<4)return s;let e=s;for(let i=0;i<2;i+=1){const a=[e[0]];for(let o=0;o<e.length-1;o+=1){const c=e[o],u=e[o+1];a.push(c*.75+u*.25,c*.25+u*.75)}a.push(e[e.length-1]),e=a}return e}function mw(s,e,i,a,o){const c=s.getAttribute("position");if(c.count!==i.length)throw new Error(`Smoothed motion binding mismatch for source path ${e.sourceIndex}`);const u=new Float32Array(c.count),p=new Float32Array(c.count),m=new Float32Array(c.count),d=e.guideParameters.length>0?new Float32Array(c.count):null,g=Math.max(1,e.vertices.length-1);for(let C=0;C<c.count;C+=1){const z=je.clamp(i[C],0,e.vertices.length-1),Z=Math.floor(z),H=Math.min(e.vertices.length-1,Math.ceil(z)),K=z-Z,P=e.vertices[Z],O=e.vertices[H];u[C]=je.lerp(P[3],O[3],K),p[C]=je.lerp(P[4],O[4],K),m[C]=z/g,d&&(d[C]=je.lerp(e.guideParameters[Z],e.guideParameters[H],K))}const v=new Float32Array(c.array),_=new Float32Array(v),y=new Float32Array(c.count*2),M=new Float32Array(c.count),R=new Float32Array(c.count);let S=0;for(let C=1;C<c.count;C+=1){const z=C*3,Z=z-3;S+=Math.hypot(v[z]-v[Z],v[z+1]-v[Z+1]),R[C]=S}const x=e.anchorEnd==="start"?0:1,N=Math.abs(m[0]-x)<=Math.abs(m[c.count-1]-x),A=Math.max(1e-4,S);for(let C=0;C<c.count;C+=1){const z=R[C]/A;M[C]=N?z:1-z;const Z=Math.max(0,C-1),H=Math.min(c.count-1,C+1),K=Z*3,P=H*3;let O=v[P]-v[K],ie=v[P+1]-v[K+1];const ce=Math.hypot(O,ie);ce<1e-4?(O=0,ie=1):(O/=ce,ie/=ce),y[C*2]=O,y[C*2+1]=ie}const w=e.role==="loose-hair"?new Float32Array(v):null,F=w?new Float32Array(v.length):null,L=w?new Float32Array(c.count):null,B=w?new Float32Array(Math.max(0,c.count-1)):null;if(w){const C=e.pinFraction??.12;for(let z=0;z<c.count;z+=1)if(L[z]=je.smoothstep(M[z],C,Math.min(1,C+.16)),z>0){const Z=z*3,H=Z-3;B[z-1]=Math.hypot(v[Z]-v[H],v[Z+1]-v[H+1])}}const E=new Float64Array(c.count),I=new Float64Array(c.count),Y=new Float64Array(c.count),k=new Float64Array(c.count),X=new Float64Array(c.count),ne=new Float64Array(c.count),le=new Float64Array(c.count),Q=new Float32Array(c.count*2);for(let C=0;C<c.count;C+=1){const z=C*3,Z=v[z],H=v[z+1],K=C*2,P=y[K],O=y[K+1],ie=(H+ms*.5)/ms*.36;E[C]=-p[C]-ie;const ce=-H*.34,ye=E[C]*wc/.92+Z*.42-H*.16,G=-p[C]*wc/.88-M[C]*Math.PI*1.45+Z*.28;I[C]=Math.sin(ce),Y[C]=Math.cos(ce),k[C]=Math.sin(ye),X[C]=Math.cos(ye),ne[C]=Math.sin(G),le[C]=Math.cos(G);let ee=-O,he=P;(he<0||Math.abs(he)<.03&&ee<0)&&(ee*=-1,he*=-1),Q[K]=ee,Q[K+1]=he}return{restPositions:v,targetPositions:_,freeInfluences:u,delays:p,normalizedSourceParameters:m,guideParameters:d,guideBinding:null,tangents:y,arcProgress:M,windTimeOffsets:E,lateralWindSines:I,lateralWindCosines:Y,rippleWindSines:k,rippleWindCosines:X,bendSines:ne,bendCosines:le,normalDirections:Q,rootAtStart:N,pathLength:S,maxDisplacement:e.maxDisplacementPx*o,chain:e.chain,role:e.role,anchorMode:e.anchorMode,pinFraction:e.pinFraction??0,stiffness:e.stiffness,mobility:e.mobility,damping:e.damping,drag:e.drag,bendStrength:e.bendStrength,bundleId:e.bundleId,zoneMotionScale:gw(e.chain,e.role),positionAttribute:c,dynamicPositions:w,velocities:F,inverseMasses:L,restSegmentLengths:B}}function gw(s,e){return e==="loose-hair"?1.12:s==="hair"?1.04:s==="arm-foreground"?1.12:s==="arm-trailing"?.92:s.startsWith("digit-")?1.02:s==="torso"?.88:.96}function qm(s,e,i,a=1){const o=s.userData.motionState;if(!o)return;const c=o.restPositions,u=o.targetPositions,p=c.length/3,m=o.maxDisplacement*o.zoneMotionScale*a*i,d=e*wc/$x,g=e*wc/.92,v=e*wc/.88,_=Math.sin(d),y=Math.cos(d),M=Math.sin(g),R=Math.cos(g),S=Math.sin(v),x=Math.cos(v);for(let N=0;N<p;N+=1){const A=N*3,w=c[A],F=c[A+1],L=N*2,B=o.tangents[L],E=o.tangents[L+1],I=e+o.windTimeOffsets[N],Y=rw[((I+aw)*ey|0)&iw],k=_*o.lateralWindCosines[N]+y*o.lateralWindSines[N],X=M*o.rippleWindCosines[N]+R*o.rippleWindSines[N],ne=k*(.075+Y*.075)+X*.024,le=.38+Y*.62+X*.055,Q=ne*B+le*E,C=ne-B*Q,z=le-E*Q,Z=o.normalDirections[L],H=o.normalDirections[L+1],K=(S*o.bendCosines[N]+x*o.bendSines[N])*.16,P=m*o.freeInfluences[N]*o.drag,O=(C+B*Q*.14+Z*K)*P,ie=(z+E*Q*.14+H*K)*P;u[A]=w+O,u[A+1]=F+ie,u[A+2]=c[A+2]}}function jm(s){const e=s.userData.motionState,i=e.positionAttribute;i.array.set(e.targetPositions),i.needsUpdate=!0}function Pv(s){const e=s.userData.motionState;e.dynamicPositions.set(e.restPositions),e.velocities.fill(0);const i=e.positionAttribute;i.array.set(e.restPositions),i.needsUpdate=!0}function Dp(s){const e=s.dynamicPositions,i=s.inverseMasses;for(let a=0;a<s.restSegmentLengths.length;a+=1){const o=a*3,c=o+3,u=e[c]-e[o],p=e[c+1]-e[o+1],m=Math.hypot(u,p);if(m<1e-6)continue;const d=i[a],g=i[a+1],v=d+g;if(v<1e-4)continue;const _=(m-s.restSegmentLengths[a])/m;e[o]+=u*_*(d/v),e[o+1]+=p*_*(d/v),e[c]-=u*_*(g/v),e[c+1]-=p*_*(g/v)}}function _w(s){const e=s.dynamicPositions,i=s.restPositions,a=.055+s.bendStrength*.11;for(let o=1;o<s.inverseMasses.length-1;o+=1){const c=s.inverseMasses[o];if(c<.001)continue;const u=o*3,p=u-3,m=u+3,d=i[u]-(i[p]+i[m])*.5,g=i[u+1]-(i[p+1]+i[m+1])*.5,v=(e[p]+e[m])*.5+d,_=(e[p+1]+e[m+1])*.5+g;e[u]+=(v-e[u])*a*c,e[u+1]+=(_-e[u+1])*a*c}}function vw(s,e,i,a){const o=s.userData.motionState;qm(s,e,a,1);const c=o.dynamicPositions,u=o.velocities,p=o.restPositions,m=o.targetPositions,d=40+(1-o.stiffness)*34,g=Math.exp(-(5.2+o.stiffness*2.4)*i);for(let v=0;v<o.inverseMasses.length;v+=1){const _=v*3,y=o.inverseMasses[v];if(y<.001){c[_]=p[_],c[_+1]=p[_+1],c[_+2]=p[_+2],u[_]=0,u[_+1]=0;continue}u[_]+=(m[_]-c[_])*d*i*y,u[_+1]+=(m[_+1]-c[_+1])*d*i*y,u[_]*=g,u[_+1]*=g,c[_]+=u[_]*i,c[_+1]+=u[_+1]*i,c[_+2]=p[_+2]}Dp(o),Dp(o),_w(o),Dp(o)}function xw(s){const e=s.userData.motionState,i=e.positionAttribute;i.array.set(e.dynamicPositions),i.needsUpdate=!0}function yw(s,e){let i=0,a=1/0;for(let o=0;o<s.length;o+=1){const c=Math.abs(s[o]-e);if(c<a&&(a=c,i=o),o>=s.length-1)continue;const u=s[o],p=s[o+1];if(e>=Math.min(u,p)&&e<=Math.max(u,p)){const m=p-u;return{indexA:o,indexB:o+1,blend:Math.abs(m)<1e-6?0:(e-u)/m}}}return{indexA:i,indexB:i,blend:0}}function bw(s,e){const i=s.userData.motionState,a=s.userData.motionEntry.guideSourceIndex;if(a===null||!i.guideParameters)return;const o=e.get(a),c=o==null?void 0:o.userData.motionState;if(!o||!c)return;const u=new Uint16Array(i.guideParameters.length),p=new Uint16Array(i.guideParameters.length),m=new Float32Array(i.guideParameters.length);for(let d=0;d<i.guideParameters.length;d+=1){const g=yw(c.normalizedSourceParameters,i.guideParameters[d]);u[d]=g.indexA,p[d]=g.indexB,m[d]=g.blend}i.guideBinding={line:o,state:c,indexA:u,indexB:p,blends:m},i.guideStrength=Sw(i)}function Sw(s){return s.chain==="hair"?.88:s.chain.startsWith("digit-")?.78:.72}function Mw(s,e,i){const a=s.userData.motionState;qm(s,e,i,.72);const o=a.guideBinding;if(o){const c=o.state.positionAttribute.array,u=o.state.restPositions,p=a.guideStrength*i;for(let m=0;m<o.indexA.length;m+=1){const d=m*3,g=o.indexA[m]*3,v=o.indexB[m]*3,_=o.blends[m],y=c[g]-u[g],M=c[g+1]-u[g+1],R=c[v]-u[v],S=c[v+1]-u[v+1];a.targetPositions[d]+=(y+(R-y)*_)*p,a.targetPositions[d+1]+=(M+(S-M)*_)*p}}jm(s)}function wf(s){var i;const e=(i=s.userData.motionState)==null?void 0:i.role;return e==="texture"||(e==null?void 0:e.endsWith("-texture"))}function Ew(s){const e=new Map;for(const i of s){const a=i.userData.motionState;if(!a||a.chain==="hair"||a.role==="loose-hair"||wf(i))continue;e.has(a.chain)||e.set(a.chain,{chain:a.chain,lines:[],centerX:0,centerY:0,pointCount:0});const o=e.get(a.chain);o.lines.push(i);for(let c=0;c<a.restPositions.length;c+=3)o.centerX+=a.restPositions[c],o.centerY+=a.restPositions[c+1],o.pointCount+=1}for(const i of e.values()){i.centerX/=Math.max(1,i.pointCount),i.centerY/=Math.max(1,i.pointCount),i.rotationDenominator=0,i.radiusSumX=0,i.radiusSumY=0;for(const a of i.lines){const o=a.userData.motionState,c=o.restPositions.length/3;o.regionRadii=new Float64Array(c*2);for(let u=0;u<c;u+=1){const p=u*3,m=u*2,d=o.restPositions[p]-i.centerX,g=o.restPositions[p+1]-i.centerY;o.regionRadii[m]=d,o.regionRadii[m+1]=g,i.radiusSumX+=d,i.radiusSumY+=g,i.rotationDenominator+=d*d+g*g}}}return e}function Tw(s){if(s.anchorMode==="one-end"){const e=Math.max(.035,s.pinFraction);for(let i=0;i<s.arcProgress.length;i+=1){if(s.arcProgress[i]>e)continue;const a=i*3;s.targetPositions[a]=s.restPositions[a],s.targetPositions[a+1]=s.restPositions[a+1]}return}if(s.anchorMode==="two-end"){const e=s.restPositions.length-3;s.targetPositions[0]=s.restPositions[0],s.targetPositions[1]=s.restPositions[1],s.targetPositions[e]=s.restPositions[e],s.targetPositions[e+1]=s.restPositions[e+1]}}function Aw(s){for(const e of s.values()){const i=sw[e.chain]??.92;let a=0,o=0,c=0,u=0;for(const m of e.lines){const d=m.userData.motionState;for(let g=0;g<d.regionRadii.length/2;g+=1){const v=g*3,_=g*2,y=d.targetPositions[v]-d.restPositions[v],M=d.targetPositions[v+1]-d.restPositions[v+1];a+=y,o+=M,c+=d.regionRadii[_]*M-d.regionRadii[_+1]*y,u+=1}}a/=Math.max(1,u),o/=Math.max(1,u),c+=-e.radiusSumX*o+e.radiusSumY*a;const p=c/Math.max(1e-4,e.rotationDenominator);for(const m of e.lines){const d=m.userData.motionState;for(let g=0;g<d.regionRadii.length/2;g+=1){const v=g*3,_=g*2,y=d.regionRadii[_],M=d.regionRadii[_+1];d.targetPositions[v]-=(a-p*M)*i,d.targetPositions[v+1]-=(o+p*y)*i}Tw(d),jm(m)}}}function ww(s,e){var u;const i=(u=e.userData.motionState)==null?void 0:u.restPositions;if(!i)return;const a=s.userData.anchorRest;let o=0,c=1/0;for(let p=0;p<i.length;p+=3){const m=Math.hypot(i[p]-a.x,i[p+1]-a.y);m<c&&(c=m,o=p/3)}s.userData.anchorBinding={pointIndex:o,positionAttribute:e.userData.motionState.positionAttribute}}function Rw(s){const e=s.userData.anchorBinding;if(!e)return;const i=e.pointIndex*3;s.position.x=e.positionAttribute.array[i],s.position.y=e.positionAttribute.array[i+1]}function Cw(s){let i=.78+je.clamp((s.length-35)/180,0,1)*.3;return s.kind==="stroke"?i*=.86:s.kind==="ink-edge"?i*=1.04:s.kind==="dark-edge"&&(i*=1.32),s.isForegroundHand?i*=s.kind==="stroke"?.94:1.14:s.isTrailingArm&&(i*=.92),je.clamp(s.opacity*i,.16,.9)}function Ov(s){return s==="hair-motion"||s==="texture-motion"||s==="disintegration"}function Lp(s){return s*s*(3-2*s)}const Iv={texture:{delay:-.025,duration:.5,travelScale:.24,fadeStart:.62,retractStart:.68,localDuration:.22,localTravelScale:.1,localFadeStart:.42,localRetractStart:.5},"hair-texture":{delay:-.035,duration:.52,travelScale:.31,fadeStart:.67,retractStart:.72,localDuration:.24,localTravelScale:.14,localFadeStart:.46,localRetractStart:.55},"digit-texture":{delay:-.04,duration:.5,travelScale:.28,fadeStart:.64,retractStart:.7,localDuration:.22,localTravelScale:.11,localFadeStart:.43,localRetractStart:.5},"loose-hair":{delay:-.05,duration:.56,travelScale:.74,fadeStart:.79,retractStart:.7},"hair-contour":{delay:.015,duration:.58,travelScale:.58,fadeStart:.81,retractStart:.72,localDuration:.34,localTravelScale:.26,localFadeStart:.6,localRetractStart:.68},contour:{delay:.055,duration:.6,travelScale:.5,fadeStart:.82,retractStart:.72,localDuration:.3,localTravelScale:.2,localFadeStart:.55,localRetractStart:.64},"digit-structure":{delay:.08,duration:.61,travelScale:.56,fadeStart:.83,retractStart:.73,localDuration:.3,localTravelScale:.22,localFadeStart:.58,localRetractStart:.66},structural:{delay:.12,duration:.64,travelScale:.66,fadeStart:.85,retractStart:.75,localDuration:.32,localTravelScale:.24,localFadeStart:.6,localRetractStart:.68},"joint-bridge":{delay:.14,duration:.64,travelScale:.48,fadeStart:.86,retractStart:.75,localDuration:.3,localTravelScale:.2,localFadeStart:.58,localRetractStart:.66}},Dw={structural:{length:.76,extent:.52},"joint-bridge":{length:1.12,extent:.55},contour:{length:.68,extent:.45},"hair-contour":{length:.62,extent:.45},"digit-structure":{length:.82,extent:.5}},Lw={"arm-trailing":-.92,hair:-.46,"leg-left":-.34,torso:.06,"leg-right":.3,"arm-foreground":.72,"digit-1":.86,"digit-2":.9,"digit-3":.94,"digit-4":.9,"digit-5":.86};function ml(s){return s<0?0:s>1?1:s}function Fv(s,e,i){if(s<=e)return 0;if(s>=i)return 1;const a=(s-e)/(i-e);return a*a*(3-2*a)}let zv=Number.NaN,Bv=0;function ay(s){return s!==zv&&(zv=s,Bv=Math.sin(ml(s)*Math.PI*3)),Bv}function ry(s){const e=ml(s);return e*e*e*(e*(e*6-15)+10)}function Nw(s,e,i,a,o,c,u,p){const m=ml(e);if(m<=0)return s[0]=0,s[1]=0,s[2]=0,s[3]=0,s;const g=ry(m)*1.34-ml(a);if(g<=0)return s[0]=0,s[1]=0,s[2]=0,s[3]=0,s;const v=Fv(g,0,.075),_=Fv(g,0,.36),y=Math.min(1.25,u*.24),M=v*(y*(_>=1?1:Math.pow(_,.9))+u*m*m*.82),R=c<0?-o:o,S=ay(i)*.055,x=(R<-1?-1:R>1?1:R)*.028*(.35+_*.65);return s[0]=M*(S+x),s[1]=M,s[2]=p*v*(_*.18+m*m*.82),s[3]=v,s}function Uw(s,e,i,a,o,c,u,p,m){const d=ml(e);if(d<=0)return s[0]=0,s[1]=0,s[2]=0,s[3]=0,s;const g=ml(a)*.1,v=ry((d-g)/.55),_=u*v*(.25+d*.75),y=c<0?-o:o,M=ay(i)*.032,R=(y<-1?-1:y>1?1:y)*.018*Math.sin(d*Math.PI),S=m<-.035?-.035:m>.035?.035:m;return s[0]=_*(M+S+R),s[1]=_,s[2]=p*v*(.28+d*.72),s[3]=v,s}function Pw(s){const e=s.userData.motionState;return e.dynamicPositions??e.targetPositions}function Ow(s,e,i){if(s==="loose-hair")return"thread";const a=Dw[s];return!!(a&&e>=a.length&&i>=a.extent)?"thread":"local"}function Iw(s){const e=s.userData.motionState,i=e.restPositions,a=i.length/3;let o=0,c=0,u=1/0,p=-1/0,m=1/0,d=-1/0;for(let k=0;k<i.length;k+=3){const X=i[k],ne=i[k+1];o+=X,c+=ne,u=Math.min(u,X),p=Math.max(p,X),m=Math.min(m,ne),d=Math.max(d,ne)}o/=Math.max(1,a),c/=Math.max(1,a);const g=Math.hypot(p-u,d-m),v=je.clamp((c+ms*.5)/ms,0,1),_=je.clamp(Math.abs(o)/(ms*.43),0,1),y=Iv[e.role]??Iv.contour,M=Ow(e.role,e.pathLength,g),R=M==="thread",S=je.clamp(o/(ms*.43),-1,1),x=S*Math.sin(v*Math.PI*3)*.055,N=je.clamp(.09+v*.54+y.delay-_*.018+x,.05,.78),A=R?y.duration:y.localDuration,w=Math.min(.985,N+A+je.clamp(g*(R?.018:.008),0,R?.055:.018)),F=je.clamp((ms*.72-c)*1.05+g*.18,4.25,8.2),L=je.smoothstep(g,.18,1.65),B=F*(R?y.travelScale:y.localTravelScale)*(.72+L*.28),I=(Lw[e.chain]??0)*(.34+_*.2+Math.min(.12,g*.035)),Y=new Float32Array(a);for(let k=0;k<a;k+=1)Y[k]=1-e.arcProgress[k];return s.userData.disintegrationMode=M,{line:s,pointCount:a,baseOpacity:s.material.opacity,centerX:o,centerY:c,releaseStart:N,releaseEnd:w,travelDistance:B,depthDistance:I,fadeStart:R?y.fadeStart:y.localFadeStart,retractStart:R?y.retractStart:y.localRetractStart,mode:M,laneLean:S*.035,rootAtStart:e.rootAtStart,releaseCoordinates:Y,displacement:new Float32Array(4)}}function Fw(s,e){const i=wm.has(s.sourceIndex),a=Jx.has(s.sourceIndex),o=ew.has(s.sourceIndex),c=a?"hand":i?"armpit":"body";if(o)return{zone:c,isGust:!0,duration:.56+e()*.12,extensionLength:2.35+e()*.65,baseOpacity:c==="hand"?.96:.9,tailDelay:.46};const u=c==="hand"?1.65+e()*.65:c==="armpit"?1.35+e()*.6:1.05+e()*.65;return{zone:c,isGust:!1,duration:c==="body"?.88+e()*.4:.76+e()*.32,extensionLength:u,baseOpacity:c==="body"?.48:.64,tailDelay:c==="body"?.32:.36}}function zw(s,e,i){const a=s.map(x=>x.clone());a[0].y>a[a.length-1].y&&a.reverse();const o=a[a.length-1],c=a[Math.max(0,a.length-5)],u=o.clone().sub(c);u.y<0&&u.multiplyScalar(-1),u.lengthSq()<1e-4&&u.set(0,1,0),u.normalize();const p=new ae(0,1,0),m=u.multiplyScalar(.28).addScaledVector(p,.72).normalize(),d=e.extensionLength,g=a.reduce((x,N)=>x+N.x,0)/a.length,_=(e.zone==="hand"?Math.sign(g||1)*d*.035:e.zone==="armpit"?d*.04:0)*(.65+i()*.2),y=o.clone().addScaledVector(m,d*.22),M=o.clone().addScaledVector(p,d*.62);M.x+=_;const R=o.clone().addScaledVector(p,d),S=new yS(o,y,M,R).getPoints(e.isGust?42:30);return[...a,...S.slice(1)]}function Bw(s,e){const i=new Float32Array(e.length);let a=0;for(let c=1;c<e.length;c+=1)a+=e[c].distanceTo(e[c-1]),i[c]=a;const o=Math.max(a,1e-4);for(let c=1;c<i.length;c+=1)i[c]/=o;s.setAttribute("trailProgress",new ji(i,1))}function Hw(){return new Fa({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTail:{value:0},uHead:{value:0},uOpacity:{value:0},uFeather:{value:.018},uColor:{value:new Gt(16777215)}},vertexShader:`
      attribute float trailProgress;
      varying float vTrailProgress;

      void main() {
        vTrailProgress = trailProgress;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTail;
      uniform float uHead;
      uniform float uOpacity;
      uniform float uFeather;
      uniform vec3 uColor;
      varying float vTrailProgress;

      void main() {
        float span = max(uHead - uTail, 0.0001);
        float withinTrail = clamp((vTrailProgress - uTail) / span, 0.0, 1.0);
        float tailMask = smoothstep(uTail, uTail + uFeather, vTrailProgress);
        float headMask = 1.0 - smoothstep(
          uHead - uFeather,
          uHead,
          vTrailProgress
        );
        float directionalEnergy = mix(0.18, 1.0, withinTrail);
        float alpha = uOpacity * tailMask * headMask * directionalEnergy;
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(uColor, alpha);
      }
    `})}function Gw(s,e,i){const a=Fw(s,i),o=zw(s.points,a,i),c=o[0].clone(),u=o.map(g=>g.clone().sub(c)),p=new pi().setFromPoints(u);Bw(p,u);const m=Hw(),d=new Ym(p,m);if(d.frustumCulled=!1,d.renderOrder=8e3+e,d.position.set(c.x,c.y,a.isGust?.045+e*1e-5:.008+e*1e-5),d.userData.profile=a,d.userData.phaseOffset=i(),d.userData.sourceIndex=s.sourceIndex,d.userData.anchorRest=c.clone(),a.isGust){const g=[1211,1214,1299].indexOf(s.sourceIndex),v=[746,796,896].indexOf(s.sourceIndex);d.userData.gustDelay=a.zone==="hand"?.02+Math.max(0,g)*.045:.14+Math.max(0,v)*.045}return d}function Vw(s,e){const{profile:i}=s.userData;let a;if(i.isGust){const g=e%qf,v=s.userData.gustDelay;if(g<v||g>v+i.duration){s.visible=!1;return}a=(g-v)/i.duration}else a=(e/i.duration+s.userData.phaseOffset)%1;s.visible=!0;const o=Math.sin(e*Math.PI*2/$x);s.rotation.z=o*(i.isGust?.048:.034);const c=Math.min(1,a/.88),u=c*(.82+c*.18),p=a<i.tailDelay?0:Math.min(.96,Lp((a-i.tailDelay)/(.98-i.tailDelay))*.96),m=Lp(Math.min(1,a/.07)),d=a<.9?1:1-Lp(Math.min(1,(a-.9)/.1));s.material.uniforms.uTail.value=Math.min(p,u-.015),s.material.uniforms.uHead.value=u,s.material.uniforms.uOpacity.value=i.baseOpacity*m*d}async function kw(){const[s,e]=await Promise.all([fetch(QA),fetch(JA)]);if(!s.ok||!e.ok)throw new Error(`Unable to load falling line art: ${s.status}; motion map: ${e.status}`);const[i,a]=await Promise.all([s.json(),e.json()]);if(a.paths.length!==i.paths.length||a.source.pathCount!==i.paths.length)throw new Error("The falling figure motion map does not match its source");const o=ow(),c=ms/i.height,u=i.width/2,p=i.height/2,m=new Wi,d=([H,K])=>new ae((H-u)*c,(p-K)*c,0),g=i.paths.map((H,K)=>{var Ze,ke;const P=a.paths[K];if(P.sourceIndex!==K||P.pointCount!==H.points.length)throw new Error(`Incomplete motion binding for source path ${K}`);const O=lw(H),ie=!O&&cw(H),ce=ie&&uw(H),ye=ce?fw(H):-1,G=O?H.points.map(iy):ie?H.points.map(mt=>zf(mt,ye)):H.points,ee=mt=>mt.map(d),he=Lv(ee(G)),Ue=pw(Array.from({length:H.points.length},(mt,ot)=>ot));return{...H,motion:P,sourcePointCount:H.points.length,points:he,motionParameters:Ue,armFillMotion:((ke=(Ze=a.variants)==null?void 0:Ze.foregroundArmpit)==null?void 0:ke[K])??P,armFillPoints:$A.has(K)?Lv(ee(H.points.map(mt=>zf(mt)))):null,isTrailingArm:O,isForegroundArm:ie,isForegroundHand:ce,fingerProfileIndex:ye,sourceIndex:K,runtimeWindDirection:Nv(he)}}),v=(H,K)=>{const P=H[0].y<H[H.length-1].y;return{points:P?[...H].reverse():H,parameters:P?[...K].reverse():K}},_=g.map(H=>{const K=v(H.points,H.motionParameters);return{path:H,points:K.points,parameters:K.parameters,opacity:Cw(H),motion:H.motion,windDirection:H.runtimeWindDirection,zOffset:0}}),y=g.filter(H=>H.armFillPoints).map((H,K)=>{const P=v(H.armFillPoints,H.motionParameters);return{path:H,points:P.points,parameters:P.parameters,opacity:Math.min(.62,Math.max(.32,H.opacity*.86)),motion:H.armFillMotion,windDirection:Nv(H.armFillPoints),zOffset:.004+K*1e-5}}),M=KA([..._,...y]),R=(H,K)=>(H.userData.sourceIndex=K.path.sourceIndex,H.userData.motionEntry=K.motion,H.userData.baseOpacity=H.material.opacity,H.userData.motionState=mw(H.geometry,K.motion,K.parameters,K.windDirection,c),H),S=M.records.slice(0,_.length).map((H,K)=>R(H,_[K])),x=M.records.slice(_.length).map((H,K)=>R(H,y[K]));m.add(M.mesh);const A=[...g.filter(H=>tw.has(H.sourceIndex)),...g.filter(H=>wm.has(H.sourceIndex)).map(H=>({...H,points:H.armFillPoints})),...g.filter(H=>Jx.has(H.sourceIndex))].map((H,K)=>{const P=Gw(H,K,o);return m.add(P),P}),w=new Map(S.map(H=>[H.userData.sourceIndex,H]));for(const H of S)bw(H,w);const F=new Map(x.map(H=>[H.userData.sourceIndex,H]));A.forEach(H=>{const K=H.userData.sourceIndex,P=wm.has(K)?F.get(K):w.get(K);P&&ww(H,P)});const L=[...S,...x],B=L.filter(H=>{var K;return((K=H.userData.motionState)==null?void 0:K.role)==="loose-hair"}),E=L.filter(wf),I=L.filter(H=>{var K;return((K=H.userData.motionState)==null?void 0:K.role)!=="loose-hair"&&!wf(H)}),Y=Ew(I),k=hw(g,a,d,c);m.add(k.group);let X=null;const ne=new Gt(16777215);let le=0,Q=null,C=0;const z=L.map(H=>{const K=H.geometry.getAttribute("position");let P=-1/0;for(let O=0;O<K.count;O+=1)P=Math.max(P,K.getY(O));return{line:H,pointCount:K.count,topY:P}}).sort((H,K)=>K.topY-H.topY),Z=L.map(Iw);return{group:m,lines:S,armFillLines:x,windTrails:A,motionMap:a,setColor(H){ne.set(H),X||M.material.color.copy(ne);for(const K of A)K.material.uniforms.uColor.value.set(H)},setMotionDebug(H=null){X=H;const K=!!H,P=Ov(H);k.group.visible=K&&!P,k.skeleton.visible=H==="anatomy",k.arrows.visible=H==="direction";for(const O of[...S,...x]){const ie=O.userData.motionEntry;if(!K){O.material.color.set(16777215),O.material.opacity=O.userData.baseOpacity,O.visible=!0;continue}if(H==="disintegration"){const ce=O.userData.disintegrationMode==="thread";O.visible=!0,O.material.color.set(ce?789759:8946415),O.material.opacity=ce?.9:.34;continue}if(H==="hair-motion"){O.visible=ie.chain==="hair",O.material.color.set(ie.role==="loose-hair"?789759:ie.role==="hair-contour"?16729402:8946415),O.material.opacity=ie.role==="loose-hair"?.94:ie.role==="hair-contour"?.82:.58;continue}if(H==="texture-motion"){const ce=wf(O);O.visible=!0,O.material.color.set(ce?789759:12107464),O.material.opacity=ce?.82:.035;continue}if(H==="review"){const ce=ie.reviewReasons.some(ee=>ee==="low-chain-confidence"||ee==="crosses-multiple-bones"),ye=ie.reviewReasons.includes("crosses-height-band"),G=ie.reviewReasons.includes("high-sensitivity-region");O.material.color.set(ce?16717636:ye?16749824:G?11490014:12107464),O.material.opacity=ce?.92:ye?.78:G?.62:.055}else O.material.color.set(ie.debugColor),O.material.opacity=H==="direction"?.32:.78;O.visible=!0}for(const O of A)O.visible=!K;M.material.color.copy(K?nw:ne),M.markAllDirty(),M.flush()},setGrowthProgress(H){const K=je.clamp(H,0,1),P=.22,O=1-P,ie=Math.max(1,z.length-1);if(z.forEach((ce,ye)=>{const G=ye/ie*O,ee=je.smoothstep(K,G,G+P),he=ee<=0?0:Math.max(2,Math.ceil(ce.pointCount*ee));ce.line.geometry.setDrawRange(0,he),ce.line.visible=he>0}),K<1)for(const ce of A)ce.visible=!1;M.flush()},updateWind(H){if(X){for(const K of A)K.visible=!1;return}for(const K of A)Vw(K,H)},updateMotion(H,K=1){if(X&&!Ov(X))return;const P=1-je.smoothstep(le,.08,.42),O=K*P;for(const ye of I)qm(ye,H,O);Aw(Y);for(const ye of I)ye.userData.motionState.chain==="hair"&&jm(ye);const ie=Q===null?1/60:H-Q,ce=ie<0||ie>.25;if(ce){C=0;for(const ye of B)Pv(ye)}if(Q=H,O<=1e-4){C=0;for(const ye of B)Pv(ye)}else{C=Math.min(yc*Dv,C+je.clamp(ce?1/60:ie,0,.05));let ye=H-C,G=0;for(;C>=yc&&G<Dv;){ye+=yc;for(const ee of B)vw(ee,ye,yc,O);C-=yc,G+=1}for(const ee of B)xw(ee)}for(const ye of E)Mw(ye,H,O);for(const ye of A)Rw(ye);M.flush()},setDisintegrationProgress(H){if(X&&X!=="disintegration"){m.visible=!0;return}const K=je.clamp(H,0,1);le=K,Z.forEach(O=>{const ie=je.smoothstep(K,O.releaseStart,O.releaseEnd);if(ie<=0&&O.settled)return;O.settled=ie<=0;const ce=O.line.userData.motionState,ye=Pw(O.line),G=O.line.geometry.getAttribute("position");for(let mt=0;mt<O.pointCount;mt+=1){const ot=mt*3,Ne=mt*2;O.mode==="thread"?Nw(O.displacement,ie,K,O.releaseCoordinates[mt],ce.tangents[Ne],ce.tangents[Ne+1],O.travelDistance,O.depthDistance):Uw(O.displacement,ie,K,O.releaseCoordinates[mt],ce.tangents[Ne],ce.tangents[Ne+1],O.travelDistance,O.depthDistance,O.laneLean),G.array[ot]=ye[ot]+O.displacement[0],G.array[ot+1]=ye[ot+1]+O.displacement[1],G.array[ot+2]=ye[ot+2]+O.displacement[2]}G.needsUpdate=!0;const ee=je.smoothstep(ie,O.fadeStart,1),he=X==="disintegration"&&O.mode==="local"?.44:1;O.line.material.opacity=O.baseOpacity*(1-ee)*he;const Ue=je.smoothstep(ie,O.retractStart,1),Ze=Math.max(0,Math.ceil(O.pointCount*(1-Ue))),ke=O.rootAtStart?O.pointCount-Ze:0;O.line.geometry.setDrawRange(ke,Ze),O.line.visible=Ze>1&&O.line.material.opacity>.006});const P=1-je.smoothstep(K,0,.24);for(const O of A)O.material.uniforms.uOpacity.value*=P,K>=.24&&(O.visible=!1);m.visible=K<.999,M.flush()},dispose(){M.dispose();for(const H of A)H.geometry.dispose(),H.material.dispose();k.dispose()}}}function Xw(s){const e=s.split(`
`),i=[];let a=0,o=0;return e.forEach((c,u)=>{let p=0;(c.match(/\S+|\s+/g)??[]).forEach(m=>{i.push({type:/^\s/.test(m)?"space":"word",chars:m.split("").map(d=>({char:d,globalIdx:a++,posInLine:p++,lineIdx:u})),lineIdx:u,gi:o++})}),u<e.length-1&&i.push({type:"newline",chars:[],lineIdx:u,gi:o++})}),{groups:i,totalVisible:a}}function sy(s,e,i,a,o){return a==="inPlace"?0:a==="multiLine"&&o?(o.charVLPos.get(s.globalIdx)??0)*.1:s.globalIdx*.1}function Ww(s,e,i,a,o,c){return sy(s,e,i,a,o)}function Yw(s,e,i){return e<=0?{delay:0,charDur:i}:{charDur:i*.5,delay:s*(i*.5)/e}}function qw(s,e,i,a,o){const c=s.globalIdx%2===0;return a==="inPlace"?c?"smt-ap-c-a":"smt-ap-c-b":i==="topLeft"?c?"smt-ap-tl-a":"smt-ap-tl-b":c?"smt-ap-bl-a":"smt-ap-bl-b"}function jw(s,e){const i={linear:"linear",easeIn:"cubic-bezier(0.42,0,1,1)",easeOut:"cubic-bezier(0,0,0.58,1)",easeInOut:"cubic-bezier(0.42,0,0.58,1)"};return s?s.type==="spring"?{duration:1.5,delay:s.delay??e.delay,timing:"cubic-bezier(0.175,0.885,0.32,1.275)"}:{duration:typeof s.duration=="number"?s.duration:e.duration,delay:typeof s.delay=="number"?s.delay:e.delay,timing:Array.isArray(s.ease)?`cubic-bezier(${s.ease.map(a=>+a.toFixed(4)).join(",")})`:i[String(s.ease)]??"cubic-bezier(0,0,0.58,1)"}:{duration:e.duration,delay:e.delay,timing:"cubic-bezier(0,0,0.58,1)"}}function Zw(s,e){const i=(Math.max(1,Math.min(20,e))-1)/19,a=y=>+y.toFixed(2),o=Math.round(6+i*200),c=Math.round(2+i*70),u=1+Math.round(i*3),p=y=>Array.from({length:u},(M,R)=>`0 0 ${Math.round(y*(R+1)/u)}px ${s}`).join(","),m=p(o),d=p(c),g=.7+i*.8,v=a(1.3+i*.5),_=a(1.15+i*.35);return`
@keyframes smt-ap-c-a{from{opacity:0;text-shadow:${d};transform:scale(${v})}40%{text-shadow:${m}}to{opacity:1;text-shadow:0 0 0 ${s};transform:none}}
@keyframes smt-ap-c-b{from{opacity:0;text-shadow:${d};transform:scale(${_})}40%{text-shadow:${m}}to{opacity:1;text-shadow:0 0 0 ${s};transform:none}}
@keyframes smt-ap-bl-a{from{opacity:0;text-shadow:${d};transform:translate3d(${a(-15*g)}rem,${a(8*g)}rem,0) rotate(40deg) skewX(-70deg) scale(0.7)}40%{text-shadow:${m}}to{opacity:1;text-shadow:0 0 0 ${s};transform:none}}
@keyframes smt-ap-bl-b{from{opacity:0;text-shadow:${d};transform:translate3d(${a(-18*g)}rem,${a(8*g)}rem,0) rotate(40deg) skewX(70deg) scale(0.5)}40%{text-shadow:${m}}to{opacity:1;text-shadow:0 0 0 ${s};transform:none}}
@keyframes smt-ap-tl-a{from{opacity:0;text-shadow:${d};transform:translate3d(${a(-15*g)}rem,${a(-8*g)}rem,0) rotate(-40deg) skewX(70deg) scale(0.7)}40%{text-shadow:${m}}to{opacity:1;text-shadow:0 0 0 ${s};transform:none}}
@keyframes smt-ap-tl-b{from{opacity:0;text-shadow:${d};transform:translate3d(${a(-18*g)}rem,${a(-8*g)}rem,0) rotate(-40deg) skewX(-70deg) scale(0.5)}40%{text-shadow:${m}}to{opacity:1;text-shadow:0 0 0 ${s};transform:none}}
`}function Np(s){const{text:e=`SMOKY
TEXT`,font:i={},color:a="whitesmoke",appearTrigger:o="default",scrollConfig:c={},appearTransition:u=void 0,intensity:p=10,position:m="bottomLeft",animationMode:d="singleLine"}={...Kw,...s},g=Ce.useRef(null);Ce.useEffect(()=>(g.current=document.createElement("style"),document.head.appendChild(g.current),()=>{var z;(z=g.current)==null||z.remove(),g.current=null}),[]),Ce.useEffect(()=>{g.current&&(g.current.textContent=Zw(a,p))},[a,p]);const{groups:v,totalVisible:_}=Ce.useMemo(()=>Xw(e),[e]),y=Ce.useMemo(()=>jw(u,{duration:2,delay:0}),[JSON.stringify(u)]),M=Ce.useRef(null),R=Ce.useRef(new Map),[S,x]=Ce.useState(null),N=Ce.useCallback(()=>{if(d!=="multiLine"){x(null);return}const z=[];v.forEach(ce=>{if(ce.type==="newline"||!ce.chars.length)return;const ye=R.current.get(ce.gi);ye&&z.push({top:ye.offsetTop,gi:ce.gi,chars:ce.chars})}),z.sort((ce,ye)=>ce.gi-ye.gi);const Z=[...new Set(z.map(ce=>ce.top))].sort((ce,ye)=>ce-ye),H=new Map(Z.map((ce,ye)=>[ce,ye])),K=new Map,P=new Map,O=new Map,ie=new Map;z.forEach(({top:ce,chars:ye})=>{const G=H.get(ce)??0;ye.forEach(ee=>{const he=ie.get(G)??0;K.set(ee.globalIdx,G),P.set(ee.globalIdx,he),ie.set(G,he+1),O.set(G,he+1)})}),x({charVL:K,charVLPos:P,vlLen:O})},[v,d]);Ce.useEffect(()=>{if(N(),!M.current)return;const z=new ResizeObserver(N);return z.observe(M.current),()=>z.disconnect()},[N]);const A=Ce.useMemo(()=>{let z=0;return v.forEach(Z=>Z.chars.forEach(H=>{const K=sy(H,_,m,d,S);K>z&&(z=K)})),z},[v,_,m,d,S]),[w,F]=Ce.useState("hidden"),L=Ce.useRef([]),B=()=>{L.current.forEach(clearTimeout),L.current=[]},E=(z,Z)=>L.current.push(setTimeout(z,Z)),I=Ce.useRef(y);I.current=y;const Y=Ce.useRef(!1),k=(c==null?void 0:c.position)??"bottom",X=Math.max(0,Math.min(100,(c==null?void 0:c.distance)??20)),ne=Ce.useCallback(()=>{B();const z=I.current;F("hidden"),E(()=>{F("appearing"),E(()=>F("visible"),z.duration*1e3+200)},Math.max(z.delay*1e3,80))},[]);Ce.useEffect(()=>{if(B(),o==="default")return ne(),B;if(Y.current=!1,F("hidden"),o==="scroll"){const z=M.current;if(!z)return B;const Z=()=>{const K=window.innerHeight||document.documentElement.clientHeight,P=z.getBoundingClientRect();return k==="top"?P.top<=K*(X/100):P.bottom<=K*(1-X/100)};if(Z())return ne(),B;const H=()=>{Z()&&(ne(),window.removeEventListener("scroll",H,!0),window.removeEventListener("resize",H))};return window.addEventListener("scroll",H,!0),window.addEventListener("resize",H),()=>{window.removeEventListener("scroll",H,!0),window.removeEventListener("resize",H),B()}}return B},[e,a,p,m,d,o,k,X,JSON.stringify(y),ne]);const le=i,Q=(le==null?void 0:le.textAlign)??"center",C=Q==="right"?"flex-end":Q==="center"?"center":"flex-start";return W.jsx("div",{ref:M,onMouseEnter:()=>{o==="hover"&&!Y.current&&(Y.current=!0,ne())},style:{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:C,overflow:""},children:W.jsx("div",{style:{...le,color:"transparent",backfaceVisibility:"hidden",userSelect:"none",textAlign:Q,wordBreak:"keep-all",overflowWrap:"normal"},children:v.map(z=>z.type==="newline"?W.jsx("br",{},z.gi):z.type==="space"?W.jsx("span",{ref:Z=>{Z&&R.current.set(z.gi,Z)},style:{display:"inline",whiteSpace:"pre"},children:" "},z.gi):W.jsx("span",{ref:Z=>{Z&&R.current.set(z.gi,Z)},style:{display:"inline-block",whiteSpace:"nowrap"},children:z.chars.map(Z=>{const H={display:"inline-block",textShadow:`0 0 0 ${a}`};if(w==="hidden")return W.jsx("span",{style:{...H,opacity:0},children:Z.char},Z.globalIdx);if(w==="visible")return W.jsx("span",{style:{...H,opacity:1},children:Z.char},Z.globalIdx);if(w==="appearing"){const K=Ww(Z,_,m,d,S),{delay:P,charDur:O}=Yw(K,A,y.duration),ie=qw(Z,_,m,d);return W.jsx("span",{style:{...H,animation:`${ie} ${O}s ${P}s ${y.timing} both`},children:Z.char},Z.globalIdx)}return null})},z.gi))})})}const Kw={text:`SMOKY
TEXT`,font:{fontFamily:"Inter",variant:"bold",fontSize:120,textAlign:"center"},color:"whitesmoke",appearTrigger:"default",scrollConfig:{position:"bottom",distance:20},appearTransition:{type:"tween",ease:"easeOut",duration:2,delay:0},intensity:10,animationMode:"singleLine",position:"bottomLeft"},ds=96,bc=40,Hv=.08,Gv=.9,Vv=.1,Qw=.005,Jw=5e-4,$w=.03,e4=.92,t4=`#version 300 es
in vec2 aPos;
in vec2 aUv;
in vec2 aDisp;
out vec2 vUv;
out float vMag;
void main() {
    gl_Position = vec4(aPos + aDisp, 0.0, 1.0);
    vUv = aUv;
    vMag = length(aDisp);
}`,n4=`#version 300 es
precision highp float;
in vec2 vUv;
in float vMag;
out vec4 outColor;
uniform sampler2D uTex;
uniform float uChroma;
uniform vec3 uColorA;
uniform vec3 uColorB;
void main() {
    vec4 base = texture(uTex, vUv);
    if (uChroma > 0.0) {
        float o = uChroma * ${Qw.toFixed(5)} * clamp(vMag * 8.0, 0.0, 1.0);
        float aOff = texture(uTex, vUv + vec2(o, 0.0)).a;
        float bOff = texture(uTex, vUv - vec2(o, 0.0)).a;
        vec3 col = base.rgb * base.a;
        col += uColorA * max(0.0, aOff - base.a);
        col += uColorB * max(0.0, bOff - base.a);
        float aMax = max(base.a, max(aOff, bOff));
        outColor = vec4(col, aMax);
    } else {
        outColor = base;
    }
}`;function kv(s,e,i){const a=s.createShader(e);return a?(s.shaderSource(a,i),s.compileShader(a),s.getShaderParameter(a,s.COMPILE_STATUS)?a:(console.error("MeshText shader compile error:",s.getShaderInfoLog(a)),s.deleteShader(a),null)):null}function i4(s,e,i){const a=s.createProgram();return a?(s.attachShader(a,e),s.attachShader(a,i),s.linkProgram(a),s.getProgramParameter(a,s.LINK_STATUS)?a:(console.error("MeshText program link error:",s.getProgramInfoLog(a)),s.deleteProgram(a),null)):null}function Xv(s){const e=s.trim();if(e.startsWith("#")){let i=e.slice(1);if(i.length===3&&(i=i.split("").map(a=>a+a).join("")),i.length>=6)return[parseInt(i.slice(0,2),16)/255,parseInt(i.slice(2,4),16)/255,parseInt(i.slice(4,6),16)/255]}return[1,1,1]}function a4({text:s,color:e,fontFamily:i,fontWeight:a,fontSize:o,width:c,height:u,align:p}){const m=document.createElement("canvas");m.width=c,m.height=u;const d=m.getContext("2d");if(!d)return m;d.clearRect(0,0,c,u),d.fillStyle=e,d.textAlign=p,d.textBaseline="middle",d.font=`normal ${a} ${o}px ${i}, sans-serif`;const g=p==="left"?o*$w:c/2;return d.fillText(s,g,u/2),m}function r4({text:s,color:e="#ffffff",fontFamily:i="Inter",fontWeight:a=700,fontSize:o=160,colorSplit:c=!0,customColors:u=["#8882EF","#000000","#0C0CFF"],force:p=32,fitWidth:m=1100,paused:d=!1,align:g="center"}){const v=Ce.useRef(null),_=Ce.useRef(null),y=Ce.useRef(u.map(Xv)),M=Ce.useRef(p/10),R=Ce.useRef(d),S=Ce.useRef(()=>{});return y.current=u.map(Xv),M.current=p/10,Ce.useEffect(()=>{R.current=d,d||S.current()},[d]),Ce.useEffect(()=>{const x=v.current,N=_.current;if(!x||!N)return;const A=x.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0});if(!A){console.error("MeshText requires WebGL2");return}const w=(ds+1)*(bc+1),F=new Float32Array(w*2),L=new Float32Array(w*2);for(let tt=0;tt<=bc;tt+=1)for(let nt=0;nt<=ds;nt+=1){const it=tt*(ds+1)+nt,vt=nt/ds,j=tt/bc;F[it*2]=vt*2-1,F[it*2+1]=1-j*2,L[it*2]=vt,L[it*2+1]=j}const B=new Uint32Array(ds*bc*6);let E=0;for(let tt=0;tt<bc;tt+=1)for(let nt=0;nt<ds;nt+=1){const it=tt*(ds+1)+nt,vt=it+1,j=it+ds+1,at=j+1;B[E++]=it,B[E++]=j,B[E++]=vt,B[E++]=vt,B[E++]=j,B[E++]=at}const I=new Float32Array(w*2),Y=new Float32Array(w*2),k=kv(A,A.VERTEX_SHADER,t4),X=kv(A,A.FRAGMENT_SHADER,n4);if(!k||!X)return;const ne=i4(A,k,X);if(!ne)return;const le=A.getAttribLocation(ne,"aPos"),Q=A.getAttribLocation(ne,"aUv"),C=A.getAttribLocation(ne,"aDisp"),z=A.getUniformLocation(ne,"uTex"),Z=A.getUniformLocation(ne,"uChroma"),H=A.getUniformLocation(ne,"uColorA"),K=A.getUniformLocation(ne,"uColorB"),P=A.createVertexArray();A.bindVertexArray(P);const O=A.createBuffer();A.bindBuffer(A.ARRAY_BUFFER,O),A.bufferData(A.ARRAY_BUFFER,F,A.STATIC_DRAW),A.enableVertexAttribArray(le),A.vertexAttribPointer(le,2,A.FLOAT,!1,0,0);const ie=A.createBuffer();A.bindBuffer(A.ARRAY_BUFFER,ie),A.bufferData(A.ARRAY_BUFFER,L,A.STATIC_DRAW),A.enableVertexAttribArray(Q),A.vertexAttribPointer(Q,2,A.FLOAT,!1,0,0);const ce=A.createBuffer();A.bindBuffer(A.ARRAY_BUFFER,ce),A.bufferData(A.ARRAY_BUFFER,I,A.DYNAMIC_DRAW),A.enableVertexAttribArray(C),A.vertexAttribPointer(C,2,A.FLOAT,!1,0,0);const ye=A.createBuffer();A.bindBuffer(A.ELEMENT_ARRAY_BUFFER,ye),A.bufferData(A.ELEMENT_ARRAY_BUFFER,B,A.STATIC_DRAW);const G=A.createTexture();A.bindTexture(A.TEXTURE_2D,G),A.texParameteri(A.TEXTURE_2D,A.TEXTURE_WRAP_S,A.CLAMP_TO_EDGE),A.texParameteri(A.TEXTURE_2D,A.TEXTURE_WRAP_T,A.CLAMP_TO_EDGE),A.texParameteri(A.TEXTURE_2D,A.TEXTURE_MIN_FILTER,A.LINEAR),A.texParameteri(A.TEXTURE_2D,A.TEXTURE_MAG_FILTER,A.LINEAR);let ee=!1,he=o,Ue=0;const Ze=()=>{ee||Ue!==0||R.current||(Ue=requestAnimationFrame(It))};S.current=Ze;const ke=async()=>{var at,Ut;const tt=window.devicePixelRatio||1,nt=Math.max(2,x.width),it=Math.max(2,x.height),vt=he*tt;try{await((at=document.fonts)==null?void 0:at.load(`normal ${a} ${vt}px ${i}`)),await((Ut=document.fonts)==null?void 0:Ut.ready)}catch{}if(ee)return;const j=a4({text:s,color:e,fontFamily:i,fontWeight:a,fontSize:vt,width:nt,height:it,align:g});A.bindTexture(A.TEXTURE_2D,G),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),A.texImage2D(A.TEXTURE_2D,0,A.RGBA,A.RGBA,A.UNSIGNED_BYTE,j),Ze()},mt=()=>{const tt=window.devicePixelRatio||1,nt=N.getBoundingClientRect(),it=Math.max(2,Math.round(nt.width*tt)),vt=Math.max(2,Math.round(nt.height*tt));he=Math.min(o*Math.min(1,nt.width/m),nt.height/e4),(x.width!==it||x.height!==vt)&&(x.width=it,x.height=vt,A.viewport(0,0,it,vt)),ke()},ot=new ResizeObserver(mt);ot.observe(N),mt();const Ne={x:99,y:99,previousX:99,previousY:99,velocityX:0,velocityY:0,inside:!1},Le=tt=>{const nt=x.getBoundingClientRect(),it=(tt.clientX-nt.left)/nt.width,vt=(tt.clientY-nt.top)/nt.height,j=it*2-1,at=1-vt*2;Ne.inside||(Ne.previousX=j,Ne.previousY=at,Ne.inside=!0),Ne.x=j,Ne.y=at,Ze()},ft=()=>{Ne.inside=!1,Ne.x=99,Ne.y=99,Ne.velocityX=0,Ne.velocityY=0,Ze()};N.addEventListener("pointermove",Le),N.addEventListener("pointerleave",ft);const Wt=()=>{A.bindBuffer(A.ARRAY_BUFFER,ce),A.bufferSubData(A.ARRAY_BUFFER,0,I),A.clearColor(0,0,0,0),A.clear(A.COLOR_BUFFER_BIT),A.useProgram(ne),A.activeTexture(A.TEXTURE0),A.bindTexture(A.TEXTURE_2D,G),A.uniform1i(z,0),A.uniform1f(Z,c?1:0);const tt=y.current;let nt=[1,0,0],it=[0,0,1];if(tt.length===1)nt=tt[0],it=tt[0];else if(tt.length>1){const vt=Math.floor(performance.now()/400)%tt.length;nt=tt[vt],it=tt[(vt+1)%tt.length]}A.uniform3f(H,nt[0],nt[1],nt[2]),A.uniform3f(K,it[0],it[1],it[2]),A.enable(A.BLEND),A.blendFunc(A.ONE,A.ONE_MINUS_SRC_ALPHA),A.bindVertexArray(P),A.drawElements(A.TRIANGLES,B.length,A.UNSIGNED_INT,0)};function It(){if(Ue=0,ee||R.current)return;Ne.velocityX=Ne.x-Ne.previousX,Ne.velocityY=Ne.y-Ne.previousY,Math.hypot(Ne.velocityX,Ne.velocityY)>.3&&(Ne.velocityX=0,Ne.velocityY=0),Ne.previousX=Ne.x,Ne.previousY=Ne.y;let tt=0;for(let it=0;it<w;it+=1){const vt=it*2,j=I[vt],at=I[vt+1],Ut=Ne.x-(F[vt]+j),V=Ne.y-(F[vt+1]+at),T=Math.hypot(Ut,V),se=Math.max(0,1/(1+T/.05)-.1);let ue=Y[vt],xe=Y[vt+1];ue+=Ne.velocityX*M.current*se,xe+=Ne.velocityY*M.current*se,ue-=j*Hv,xe-=at*Hv,ue*=Gv,xe*=Gv,Y[vt]=ue,Y[vt+1]=xe;const Ae=Math.max(-1,Math.min(1,j+ue*Vv)),Pe=Math.max(-1,Math.min(1,at+xe*Vv));I[vt]=Ae,I[vt+1]=Pe,tt=Math.max(tt,Math.abs(Ae),Math.abs(Pe),Math.abs(ue),Math.abs(xe))}const nt=!Ne.inside&&tt<Jw;nt&&(I.fill(0),Y.fill(0)),Wt(),nt||Ze()}return Ze(),()=>{ee=!0,S.current=()=>{},cancelAnimationFrame(Ue),ot.disconnect(),N.removeEventListener("pointermove",Le),N.removeEventListener("pointerleave",ft),A.deleteBuffer(O),A.deleteBuffer(ie),A.deleteBuffer(ce),A.deleteBuffer(ye),A.deleteTexture(G),A.deleteVertexArray(P),A.deleteProgram(ne),A.deleteShader(k),A.deleteShader(X)}},[g,e,c,m,i,o,a,s]),W.jsx("div",{ref:_,className:"mesh-text",children:W.jsx("canvas",{ref:v,"aria-hidden":"true"})})}const cl={},jf=((cl==null?void 0:cl.VITE_PRODUCT_ORIGIN)||"https://qutansuo.cn").replace(/\/+$/,""),oy=((cl==null?void 0:cl.VITE_EXPLORER_API_URL)||jf+"/api").replace(/\/+$/,""),Up=60;function s4(s){if(typeof s!="string"||s.trim()==="")throw new Error("探索者图片地址无效");const e=new URL(s,jf);if(!["http:","https:"].includes(e.protocol))throw new Error("探索者图片地址无效");return e.href}function ly(s){if(!s||typeof s.id!="string"||!/^(legacy-[0-9]+|[a-f0-9-]{36})$/i.test(s.id))throw new Error("探索者资料格式无效");if(typeof s.nickname!="string"||typeof s.bio!="string"||typeof s.phrase!="string")throw new Error("探索者资料格式无效");const e=Number.isInteger(s.legacyId)?s.legacyId:null;return{id:s.id.startsWith("legacy-")?e:s.id,publicId:s.id,name:s.nickname,bio:s.bio,phrase:s.phrase,portrait:s4(s.portraitUrl),profileUrl:jf+"/explorers/"+encodeURIComponent(s.id),legacyId:e}}async function Wv(s,e,i){var c;const a=await fetch(oy+"/public/explorers?page="+s+"&limit="+e,{credentials:"omit",signal:i});if(!a.ok)throw new Error("探索者资料暂时无法加载");const o=await a.json();if(o.code!==200||!Array.isArray((c=o.data)==null?void 0:c.items))throw new Error("探索者资料暂时无法加载");return o.data}async function o4(s=1,e=24,i){const a=await Wv(1,Up,i),o=Math.ceil(a.total/Up),c=await Promise.all(Array.from({length:Math.max(0,o-1)},(m,d)=>Wv(d+2,Up,i))),u=[a,...c].flatMap(m=>m.items.map(ly)),p=(s-1)*e;return{...a,items:u.slice(p,p+e),total:a.total,page:s,limit:e,activeCount:Number.isInteger(a.activeCount)?a.activeCount:a.total}}async function l4(s,e){const i=await fetch(oy+"/public/explorers/"+encodeURIComponent(s),{credentials:"omit",signal:e});if(!i.ok){const o=new Error("这位探索者已更新或停止展示");throw o.status=i.status,o}const a=await i.json();if(a.code!==200)throw new Error("这位探索者已更新或停止展示");return ly(a.data)}function c4(s=1,e=24,i=!1){const[a,o]=Ce.useState({items:[],total:0,activeCount:0,acceptingApplications:!0,loading:!0,error:""}),[c,u]=Ce.useState(0);return Ce.useEffect(()=>{const p=new AbortController;return o(m=>({...m,loading:!0,error:""})),o4(s,e,p.signal).then(m=>{p.signal.aborted||o({...m,loading:!1,error:""})}).catch(m=>{p.signal.aborted||o(d=>({...d,items:[],loading:!1,error:m.message}))}),()=>p.abort()},[s,e,c]),Ce.useEffect(()=>{if(i)return;const p=setInterval(()=>{document.hidden||u(d=>d+1)},3e4),m=()=>{document.hidden||u(d=>d+1)};return document.addEventListener("visibilitychange",m),()=>{clearInterval(p),document.removeEventListener("visibilitychange",m)}},[i]),{...a,retry:()=>u(p=>p+1)}}function Yv(s,e,i,a=-1){const o=p=>p&&p.index<i&&p.visibility>=.45&&Math.hypot(e.x-p.paintX,e.y-p.paintY)<=p.drawSize*p.arrivalScale/2+8;if(o(s[a]))return a;let c=-1,u=1/0;for(const p of s){const m=Math.hypot(e.x-p.paintX,e.y-p.paintY);o(p)&&m<u&&(c=p.index,u=m)}return c}function u4(s,e,i){const a=e<640,o=a?48:64,c=Math.min(e*(a?.46:.29),400),u=a?150:182,p=i*.49,m=d=>Math.min(a?64:92,Math.max(a?44:60,d.size*2.4))/2;for(let d=0;d<100;d++){for(let g=0;g<s.length;g++)for(let v=g+1;v<s.length;v++){const _=s[g],y=s[v],M=y.x-_.x,R=y.y-_.y,S=Math.hypot(M,R)||1,x=m(_)+m(y)+14-S;if(x>0){const N=x*.5;_.x-=M/S*N,_.y-=R/S*N,y.x+=M/S*N,y.y+=R/S*N}}for(const g of s){const v=Math.hypot((g.x-e/2)/c,(g.y-p)/u);v<1.08&&v>0&&(g.x=e/2+(g.x-e/2)*1.08/v,g.y=p+(g.y-p)*1.08/v),g.x=Math.min(e-o,Math.max(o,g.x)),g.y=Math.min(i-60,Math.max(140,g.y))}}return s}function f4(s,e,i,a,o,c){const u=(1+Math.sin(i))*.035,m=(1-Math.min(1,Math.max(0,(a-u)/(1-u))))**3,d=s-o/2,g=e-c*.49,_=1+(2/Math.max(Math.abs(d)/(o/2),Math.abs(g)/(c/2),.1)-1)*m,y=m*Math.sin(i)*.24;return{x:o/2+(d*Math.cos(y)-g*Math.sin(y))*_,y:c*.49+(d*Math.sin(y)+g*Math.cos(y))*_,scale:1+m*1.7}}function d4(s,e,i){let a=812;const o=()=>(a=a*1664525+1013904223>>>0,a/4294967296),c=e<640,u=c?162:174,p=i-(c?125:95),m=Math.max(100,p-u),d=Math.ceil(Math.sqrt(s*e/m)),g=Math.ceil(s/d);return Array.from({length:s},(v,_)=>{let y=(_%d+.18+o()*.64)/d*e,M=u+(Math.floor(_/d)+.12+o()*.76)/g*m;const R=Math.min(e*(c?.46:.29),400),S=c?150:182,x=i*.49;for(;Math.hypot((y-e/2)/R,(M-x)/S)<1.08;)y=o()*e,M=u+o()*m;const N=(s>=1e3?6:s>=500?8:12)+o()**3*(c?17:34);return{x:y,y:M,size:N,opacity:.27+o()*.65,phase:o()*Math.PI*2,index:_}})}const nl=(s,e,i,a)=>s+(e-s)*(1-Math.exp(-i/a)),vf=(s,e,i)=>Math.min(i,Math.max(e,s));function h4({count:s,onSelect:e,paused:i=!1,people:a}){const o=Ce.useRef(null),c=Ce.useRef(null),u=Ce.useRef(null),p=Ce.useRef({count:s,paused:i,onSelect:e});p.current={count:s,paused:i,onSelect:e};const[m,d]=Ce.useState(null),[g,v]=Ce.useState(!1);Ce.useEffect(()=>{const x=o.current,N=x.getContext("2d",{alpha:!0}),A=matchMedia("(prefers-reduced-motion: reduce)").matches,w={nodes:[],active:-1,labelIndex:-1,pointer:null,keyboard:!1,touch:!1,labelPinned:!1,candidate:-1,candidateSince:0,frame:0,visible:!0,leaveTimer:0};u.current=w;let F=0,L=0,B=0,E=0,I=null,Y=0,k=!1;const X=[],ne=O=>{var ie;w.active!==O&&(O<0&&((ie=c.current)!=null&&ie.contains(document.activeElement))&&document.activeElement.blur(),w.active=O,O>=0&&(w.labelIndex=O,d(a[O])),v(O>=0))},le=()=>{!w.frame&&!k&&(w.frame=requestAnimationFrame(Q))};w.request=le,w.choose=ne;function Q(O){if(w.frame=0,k||!w.visible||p.current.paused||document.hidden){B=0;return}const ie=getComputedStyle(x),ce=parseFloat(ie.getPropertyValue("--builders-entry")),ye=parseFloat(ie.getPropertyValue("--builders-exit")),G=Number.isFinite(ce)?ce:1,ee=Number.isFinite(ye)?ye:0;if(G<=.001||ee>=.999){N.clearRect(0,0,F,L),w.active>=0&&ne(-1),B=0;return}I===null&&(I=O);const he=B?Math.min((O-B)/1e3,.05):1/60;B=O,!A&&!w.pointer&&!w.labelPinned&&!w.keyboard&&!w.touch&&(E+=he);const Ue=A?1:Number.isFinite(ce)?G:vf((O-I)/1100,0,1);(Ue<.99||ee>.01)&&w.active>=0&&ne(-1);const Ze=w.pointer;Y=nl(Y,w.active>=0?1:0,he,.35);const ke=2.4,mt=F<640,ot=[];N.clearRect(0,0,F,L);for(const Le of w.nodes){const ft=Le.index<p.current.count?1:0;Le.visibility=A?ft:nl(Le.visibility,ft,he,.3),Le.lift=A?+(Le.index===w.active):nl(Le.lift,+(Le.index===w.active),he,Le.index===w.active?.14:.23);const Wt=A?0:(Math.sin(E*.43+Le.by/L*5)*16+Math.sin(E*.21+Le.phase)*8)*(mt?.6:1),It=A?0:(Math.sin(E*.55+Le.bx/F*6)*13+Math.sin(E*.85+Le.phase)*4)*(mt?.65:1),tt=mt?48:64,nt=vf(Le.bx+Wt,tt,F-tt),it=Le.by+It+(1-Le.visibility)*24;Le.x=A?nt:nl(Le.x,nt,he,.17),Le.y=A?it:nl(Le.y,it,he,.17);const j=vf(Le.size*ke,mt?44:60,mt?64:92)*(1-Le.lift)+(mt?88:120)*Le.lift;Le.drawSize=A?j:nl(Le.drawSize,j,he,.18);const at=f4(Le.x,Le.y,Le.phase,A?1:Math.min(Ue,1-Math.min(1,ee*1.65)),F,L);Le.paintX=at.x,Le.paintY=at.y,Le.arrivalScale=at.scale,!(Le.visibility<.004)&&(Le.lift>.008?ot.push(Le):C(Le))}if(ot.sort((Le,ft)=>Le.lift-ft.lift).forEach(C),N.globalAlpha=1,ee<.01&&Ue>=.99&&Ze&&!w.keyboard&&!w.touch&&!w.labelPinned){const Le=Yv(w.nodes,Ze,p.current.count,w.active);Le!==w.candidate&&(w.candidate=Le,w.candidateSince=O),Le!==w.active&&O-w.candidateSince>(Le<0?130:65)&&ne(Le)}const Ne=w.nodes[w.labelIndex];if(Ne&&c.current){const Le=vf(Ne.x,85,F-85),ft=Math.min(Ne.y+Ne.drawSize/2+14,L-91);c.current.style.transform=`translate3d(${Le}px, ${ft}px, 0) translateX(-50%)`}(!A||Ue<1||ot.some(Le=>Le.lift>.01&&Le.lift<.99))&&le()}function C(O){const ie=X[O.index];if(!ie)return;const ce=O.drawSize*(.65+O.visibility*.35)*O.arrivalScale,ye=O.visibility*(Math.max(.78,O.opacity)*(1-Y*.08)*(1-O.lift)+O.lift);N.globalAlpha=ye,O.lift>.01&&(N.globalAlpha=O.visibility*O.lift,N.beginPath(),N.arc(O.paintX,O.paintY,ce/2+5,0,Math.PI*2),N.fillStyle="#f7f8fa",N.fill(),N.strokeStyle="#0033ff",N.lineWidth=1.8,N.stroke(),N.globalAlpha=ye),N.drawImage(ie,O.paintX-ce/2,O.paintY-ce/2,ce,ce)}const z=()=>{const O=x.getBoundingClientRect();F=O.width,L=O.height;const ie=Math.min(devicePixelRatio||1,1.75);x.width=Math.round(F*ie),x.height=Math.round(L*ie),N.setTransform(ie,0,0,ie,0,0);const ce=u4(d4(a.length,F,L),F,L);let ye=87;for(let G=ce.length-1;G>0;G--){ye=ye*1664525+1013904223>>>0;const ee=ye%(G+1);[ce[G],ce[ee]]=[ce[ee],ce[G]]}w.nodes=ce.map((G,ee)=>{const he=w.nodes[ee];return{...G,index:ee,bx:G.x,by:G.y,x:G.x,y:G.y,visibility:(he==null?void 0:he.visibility)||0,lift:0,drawSize:(he==null?void 0:he.drawSize)||G.size*.6}}),ne(-1),le()},Z=new ResizeObserver(z);Z.observe(x);const H=new IntersectionObserver(([O])=>{w.visible=O.isIntersecting,w.visible&&le()});H.observe(x);const K=x.closest(".builders-sequence"),P=new MutationObserver(le);return K&&P.observe(K,{attributes:!0,attributeFilter:["style"]}),a.forEach((O,ie)=>{const ce=new Image;ce.onload=()=>{if(k)return;const ye=document.createElement("canvas");ye.width=240,ye.height=240;const G=ye.getContext("2d");G.beginPath(),G.arc(120,120,119,0,Math.PI*2),G.clip();const ee=Math.max(240/ce.width,240/ce.height);G.drawImage(ce,(240-ce.width*ee)/2,(240-ce.height*ee)/2,ce.width*ee,ce.height*ee),X[ie]=ye,le()},ce.src=O.portrait}),window.addEventListener("scroll",le,{passive:!0}),document.addEventListener("visibilitychange",le),()=>{k=!0,cancelAnimationFrame(w.frame),clearTimeout(w.leaveTimer),Z.disconnect(),H.disconnect(),P.disconnect(),window.removeEventListener("scroll",le),document.removeEventListener("visibilitychange",le)}},[a]),Ce.useEffect(()=>{const x=u.current;(x==null?void 0:x.active)>=s&&x.choose(-1),x==null||x.request()},[s,i]);const _=x=>{const N=o.current.getBoundingClientRect();return{x:x.clientX-N.left,y:x.clientY-N.top}},y=x=>{const N=u.current.nodes[x],A=o.current.getBoundingClientRect();a[x]&&N&&e(a[x],{x:A.left+N.x,y:A.top+N.y})},M=x=>{const N=u.current,A=_(x),w=Yv(N.nodes,A,s,N.active);w<0?(N.choose(-1),N.touch=!1):y(w)},R=()=>{const x=u.current;x.pointer=null,clearTimeout(x.leaveTimer),x.leaveTimer=setTimeout(()=>{!p.current.paused&&!x.labelPinned&&!x.touch&&!x.keyboard&&(x.choose(-1),x.request())},180)},S=x=>{const N=u.current;if(["ArrowRight","ArrowDown","ArrowLeft","ArrowUp","Home","End"].includes(x.key)){x.preventDefault(),N.pointer=null,N.keyboard=!0,N.touch=!1;const A=["ArrowLeft","ArrowUp"].includes(x.key)?-1:1,w=x.key==="Home"?0:x.key==="End"?s-1:(N.active+A+s)%s;N.choose(w),N.request()}(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),y(Math.max(0,N.active))),x.key==="Escape"&&(N.choose(-1),N.keyboard=!1,N.touch=!1)};return W.jsxs(W.Fragment,{children:[W.jsx("canvas",{ref:o,className:"builders-sea",tabIndex:0,role:"button","aria-label":"浏览探索者头像海。方向键切换人物，回车查看卡面。",onPointerMove:x=>{if(x.pointerType==="touch")return;const N=u.current;clearTimeout(N.leaveTimer),N.keyboard=!1,N.touch=!1,N.pointer=_(x),N.request()},onPointerLeave:R,onClick:M,onKeyDown:S,onFocus:()=>{if(!o.current.matches(":focus-visible"))return;const x=u.current;x.keyboard=!0,x.active<0&&x.choose(0),x.request()},onBlur:()=>{u.current.keyboard=!1,R()}}),W.jsx("div",{ref:c,className:`builder-sea-label ${g?"is-visible":""}`,"aria-hidden":!g,onPointerEnter:()=>{u.current.labelPinned=!0,clearTimeout(u.current.leaveTimer)},onPointerLeave:()=>{u.current.labelPinned=!1,R()},children:W.jsxs("button",{tabIndex:g?0:-1,onClick:()=>y(u.current.labelIndex),"aria-label":m?`查看${m.name}的卡`:"查看探索者卡",children:[W.jsxs("span",{children:[W.jsx("b",{children:m==null?void 0:m.name}),W.jsx("small",{children:"查看 TA 的世界"})]}),W.jsx(Yf,{size:17})]})}),W.jsx("span",{className:"builders-sr-only","aria-live":"polite",children:g&&m?`${m.name}，${m.phrase}`:""})]})}var p4=ux();const m4={2:{nameInk:"#ffffff",headerInk:"#ffffff"},3:{nameInk:"#ffffff",headerInk:"#ffffff"},4:{nameInk:"#ffffff",headerInk:"#10284f"},5:{nameInk:"#ffffff",headerInk:"#ffffff"},6:{nameInk:"#ffffff",headerInk:"#ffffff"},7:{nameInk:"#ffffff",headerInk:"#ffffff"},8:{nameInk:"#10284f",headerInk:"#ffffff"},9:{nameInk:"#ffffff",headerInk:"#ffffff"},10:{nameInk:"#ffffff",headerInk:"#10284f"},11:{nameInk:"#10284f",headerInk:"#10284f"},12:{nameInk:"#10284f",headerInk:"#10284f"},14:{nameInk:"#ffffff",headerInk:"#10284f"},15:{nameInk:"#10284f",headerInk:"#10284f"},16:{nameInk:"#ffffff",headerInk:"#10284f"},17:{nameInk:"#10284f",headerInk:"#ffffff"},18:{nameInk:"#10284f",headerInk:"#10284f"},19:{nameInk:"#ffffff",headerInk:"#ffffff"},20:{nameInk:"#10284f",headerInk:"#10284f"},21:{nameInk:"#10284f",headerInk:"#ffffff"},22:{nameInk:"#10284f",headerInk:"#10284f"},23:{nameInk:"#ffffff",headerInk:"#10284f"},24:{nameInk:"#10284f",headerInk:"#10284f"},25:{nameInk:"#ffffff",headerInk:"#ffffff"},26:{nameInk:"#ffffff",headerInk:"#10284f"},27:{nameInk:"#10284f",headerInk:"#10284f"},28:{nameInk:"#10284f",headerInk:"#10284f"},29:{nameInk:"#10284f",headerInk:"#10284f"},30:{nameInk:"#ffffff",headerInk:"#ffffff"},31:{nameInk:"#ffffff",headerInk:"#ffffff"},32:{nameInk:"#ffffff",headerInk:"#ffffff"},33:{nameInk:"#ffffff",headerInk:"#ffffff"},34:{nameInk:"#10284f",headerInk:"#10284f"},35:{nameInk:"#ffffff",headerInk:"#10284f"},36:{nameInk:"#ffffff",headerInk:"#10284f"},37:{nameInk:"#ffffff",headerInk:"#ffffff"},38:{nameInk:"#ffffff",headerInk:"#ffffff"},39:{nameInk:"#ffffff",headerInk:"#10284f"},40:{nameInk:"#ffffff",headerInk:"#ffffff"},41:{nameInk:"#ffffff",headerInk:"#10284f"},43:{nameInk:"#10284f",headerInk:"#10284f"},44:{nameInk:"#ffffff",headerInk:"#10284f"},45:{nameInk:"#ffffff",headerInk:"#ffffff"},46:{nameInk:"#ffffff",headerInk:"#10284f"},47:{nameInk:"#ffffff",headerInk:"#ffffff"},48:{nameInk:"#10284f",headerInk:"#ffffff"},49:{nameInk:"#10284f",headerInk:"#10284f"},50:{nameInk:"#ffffff",headerInk:"#10284f"},51:{nameInk:"#ffffff",headerInk:"#10284f"},52:{nameInk:"#10284f",headerInk:"#ffffff"},53:{nameInk:"#10284f",headerInk:"#10284f"},54:{nameInk:"#ffffff",headerInk:"#10284f"},55:{nameInk:"#10284f",headerInk:"#10284f"},56:{nameInk:"#10284f",headerInk:"#10284f"},57:{nameInk:"#ffffff",headerInk:"#ffffff"},58:{nameInk:"#10284f",headerInk:"#10284f"},59:{nameInk:"#ffffff",headerInk:"#ffffff"},60:{nameInk:"#10284f",headerInk:"#10284f"},61:{nameInk:"#ffffff",headerInk:"#10284f"},62:{nameInk:"#ffffff",headerInk:"#ffffff"},63:{nameInk:"#ffffff",headerInk:"#ffffff"},64:{nameInk:"#ffffff",headerInk:"#ffffff"},65:{nameInk:"#ffffff",headerInk:"#ffffff"},66:{nameInk:"#ffffff",headerInk:"#10284f"},67:{nameInk:"#10284f",headerInk:"#10284f"},68:{nameInk:"#ffffff",headerInk:"#ffffff"},69:{nameInk:"#10284f",headerInk:"#10284f"},70:{nameInk:"#10284f",headerInk:"#ffffff"},71:{nameInk:"#10284f",headerInk:"#10284f"},72:{nameInk:"#10284f",headerInk:"#10284f"},73:{nameInk:"#10284f",headerInk:"#10284f"},74:{nameInk:"#ffffff",headerInk:"#10284f"},75:{nameInk:"#10284f",headerInk:"#10284f"},76:{nameInk:"#ffffff",headerInk:"#10284f"},77:{nameInk:"#ffffff",headerInk:"#ffffff"}},g4={photo:{x:0,y:0,w:1,h:1}},_4="none";function v4(s,e){s.beginPath(),s.rect(e.x,e.y,e.w,e.h)}function cy(s,e,i){s.fillStyle="#17202a",s.fillRect(0,0,e,i)}function uy(s,e,i){s.fillStyle="#0033ff",s.fillRect(e*.985,0,e*.015,i)}function x4(s){const e=s.legacyId??(Number.isInteger(s.id)?s.id:null);return e!=null?String(e).padStart(4,"0"):String(s.publicId||s.id||"").replace(/[^a-z0-9]/gi,"").slice(-4).toUpperCase()||"0000"}function y4(s){const e=[...s].reduce((i,a)=>i+(/[^\x00-\x7F]/.test(a)?1:.62),0);return Math.min(22,84/Math.max(e,1))}function qv(s){const e=Ce.useRef(null);return Ce.useEffect(()=>{const i=e.current;if(!i)return;const a=()=>{const{width:c,height:u}=i.getBoundingClientRect();if(!c||!u)return;const p=Math.min(2,window.devicePixelRatio||1);i.width=Math.round(c*p),i.height=Math.round(u*p),s(i.getContext("2d"),i.width,i.height)};a();const o=new ResizeObserver(a);return o.observe(i),()=>o.disconnect()},[s]),e}const b4=Object.fromEntries(Object.entries(g4.photo).map(([s,e])=>[`--photo-${s}`,`${e*100}%`]));function S4(s){const e=Ce.useRef(null),[i,a]=Ce.useState(1);return Ce.useLayoutEffect(()=>{let o=!1;const c=()=>{const u=e.current,p=u==null?void 0:u.querySelector(".builder-poster__signature");if(o||!p)return;const m=u.parentElement.clientWidth*.97,d=p.offsetWidth;m>0&&d>0&&a(g=>Math.min(1,g*m/d))};return c(),document.fonts.load('900 16px "Noto Serif SC"',s).then(c,c),()=>{o=!0}},[s]),[e,i]}function M4({builder:s,posterRef:e}){const i=qv(cy),a=qv(uy),[o,c]=S4(s.name),u=m4[s.id];return W.jsxs("article",{className:"builder-poster",ref:e,"aria-label":`${s.name}的探索者海报`,style:{...b4,"--name-ink":(u==null?void 0:u.nameInk)||"#fff","--name-halo":u&&u.nameInk!=="#ffffff"?"#fff8":"#0005","--header-ink":(u==null?void 0:u.headerInk)||"#fff"},children:[W.jsx("canvas",{className:"builder-poster__stock",ref:i,"aria-hidden":"true"}),W.jsxs("div",{className:"builder-poster__header",children:[W.jsx(Qx,{}),W.jsxs("span",{"data-export-text":!0,children:["探索者",W.jsx("br",{}),"EXPLORERS"]})]}),W.jsx("div",{className:"builder-poster__photo",children:W.jsx("img",{crossOrigin:"anonymous",src:s.portrait,alt:`${s.name}提交的头像`,style:{objectPosition:`${(s.cropX??.5)*100}% ${(s.cropY??.35)*100}%`}})}),W.jsx("canvas",{className:"builder-poster__overlay",ref:a,"aria-hidden":"true"}),W.jsxs("div",{className:"builder-poster__auto","aria-label":"姓名落款",children:[W.jsxs("div",{className:"builder-poster__index","aria-hidden":"true",children:[W.jsxs("span",{"data-export-text":!0,children:["EXPLORER / ",x4(s)]}),W.jsx("i",{className:"builder-poster__rule","data-export-fill":!0}),W.jsx("i",{className:"builder-poster__tick","data-export-fill":!0})]}),W.jsxs("div",{className:"builder-poster__name",ref:o,style:{fontSize:`${y4(s.name)*c}cqw`},children:[W.jsx("span",{className:"builder-poster__name-echo","data-export-text":!0,"aria-hidden":"true",children:s.name}),W.jsx("span",{className:"builder-poster__signature","data-export-text":!0,children:s.name})]})]}),W.jsx("div",{className:"builder-poster__declaration","data-export-fill":!0,children:W.jsx("p",{className:"builder-poster__phrase","data-export-text":!0,style:{fontSize:s.phrase.length>42?"2.7cqw":"2.5cqw"},children:s.phrase})})]})}function E4({builder:s,posterRef:e}){return W.jsx(M4,{builder:s,posterRef:e})}function T4(s){return new Promise((e,i)=>{const a=new Image;a.onload=()=>e(a),a.onerror=i,a.crossOrigin="anonymous",a.src=s})}function A4(s){return new Promise((e,i)=>{const a=()=>s.naturalWidth?e(s):i(new Error("Portrait image is unavailable")),o=()=>i(new Error("Portrait image failed to load"));if(s.complete){a();return}s.addEventListener("load",a,{once:!0}),s.addEventListener("error",o,{once:!0})})}async function w4(s,e,{download:i=!0}={}){await document.fonts.ready;const a=[];for(let o=e;o&&o!==document.body;o=o.parentElement)getComputedStyle(o).transform!=="none"&&(a.push([o,o.style.transform,o.style.transition]),o.style.transition="none",o.style.transform="none");try{return await R4(s,e,i)}finally{for(const[o,c,u]of a)o.style.transform=c,o.style.transition=u}}async function R4(s,e,i){const a=document.createElement("canvas");a.width=1080,a.height=1440;const o=a.getContext("2d"),c=e.getBoundingClientRect(),u=a.width/c.width,p=F=>{const L=F.getBoundingClientRect();return{x:(L.left-c.left)*u,y:(L.top-c.top)*u,w:L.width*u,h:L.height*u}};cy(o,a.width,a.height);const m=e.querySelector(".builder-poster__photo img"),d=await A4(m),g=p(m),v=Math.max(g.w/d.width,g.h/d.height),_=Number.isFinite(s.cropX)?s.cropX:.5,y=Number.isFinite(s.cropY)?s.cropY:.35;o.save(),v4(o,g),o.clip(),o.filter=_4,o.drawImage(d,g.x+(g.w-d.width*v)*_,g.y+(g.h-d.height*v)*y,d.width*v,d.height*v),o.restore(),uy(o,a.width,a.height);for(const F of e.querySelectorAll("[data-export-fill]")){const L=p(F);o.fillStyle=getComputedStyle(F).backgroundColor,o.fillRect(L.x,L.y,L.w,L.h)}const M=e.querySelector("svg"),R=M.cloneNode(!0);R.setAttribute("color",getComputedStyle(M).color);const S=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(R)],{type:"image/svg+xml"}));try{const F=await T4(S),L=p(M);o.drawImage(F,L.x,L.y,L.w,L.h)}finally{URL.revokeObjectURL(S)}for(const F of e.querySelectorAll("[data-export-text]")){const L=getComputedStyle(F),B=Number(F.dataset.exportRotate||0);let E;const I=F.style.transform;B&&(F.style.transform="none"),E=p(F);const Y=parseFloat(L.fontSize)*u,k=parseFloat(L.lineHeight)*u||Y*1.2;o.font=`${L.fontWeight} ${Y}px ${L.fontFamily}`,o.letterSpacing=`${(parseFloat(L.letterSpacing)||0)*u}px`,o.fillStyle=L.color;const X=L.textShadow.match(/^(rgba?\([^)]*\)|#\w+)\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px/);o.shadowColor=X?X[1]:"transparent",o.shadowOffsetX=X?Number(X[2])*u:0,o.shadowOffsetY=X?Number(X[3])*u:0,o.shadowBlur=X?Number(X[4])*u:0,o.textBaseline="alphabetic",o.textAlign=L.textAlign==="right"?"right":"left";const ne=o.measureText(F.innerText.slice(0,1)||"M"),le=ne.fontBoundingBoxAscent??Y*.8,Q=ne.fontBoundingBoxDescent??Y*.2,C=(k-le-Q)/2+le,z=new Map,Z=document.createTreeWalker(F,NodeFilter.SHOW_TEXT);for(let O=Z.nextNode();O;O=Z.nextNode())for(let ie=0;ie<O.length;ie++){const ce=document.createRange();ce.setStart(O,ie),ce.setEnd(O,ie+1);const ye=ce.getBoundingClientRect(),G=O.textContent[ie];if(!ye.width||G===`
`)continue;const ee=Math.round(ye.top*10)/10;z.set(ee,(z.get(ee)||"")+G)}const H=[...z.entries()].sort(([O],[ie])=>O-ie).map(([,O])=>O);B&&(F.style.transform=I,o.save(),o.translate(E.x+E.w/2,E.y+E.h/2),o.rotate(B*Math.PI/180),o.translate(-(E.x+E.w/2),-(E.y+E.h/2)));const K=o.textAlign==="right"?E.x+E.w:E.x;H.forEach((O,ie)=>o.fillText(O,K,E.y+k*ie+C));const P=parseFloat(L.webkitTextStrokeWidth)||0;P&&(o.shadowColor="transparent",o.lineWidth=P*u,o.lineJoin="round",o.strokeStyle=L.webkitTextStrokeColor,H.forEach((O,ie)=>o.strokeText(O,K,E.y+k*ie+C))),B&&o.restore()}if(!i)return a.toDataURL("image/png");const x=a.toDataURL("image/png");let N=x,A="";if(typeof a.toBlob=="function"&&typeof URL.createObjectURL=="function")try{const F=await new Promise(L=>a.toBlob(L,"image/png"));F&&(A=URL.createObjectURL(F),N=A)}catch{}const w=document.createElement("a");return w.download=`去探索-探索者-${s.name||"未命名"}-1080x1440.png`,w.href=N,document.body.append(w),w.click(),w.remove(),A&&setTimeout(()=>URL.revokeObjectURL(A),1e3),x}function C4({selected:s,mode:e,onClose:i,onChange:a,origin:o,people:c=[]}){const u=Ce.useRef(null),p=Ce.useRef(null),m=Ce.useRef(null),d=Ce.useRef(null),g=Ce.useRef(null),v=Ce.useRef(!1),_=Ce.useRef(!1),[y,M]=Ce.useState(s),[R,S]=Ce.useState("entering"),[x,N]=Ce.useState(!1),[A,w]=Ce.useState(!1),[F,L]=Ce.useState(""),[B,E]=Ce.useState(""),I=e==="template",Y=e==="application-preview",k=Ce.useRef(a),X=Ce.useRef(i);k.current=a,X.current=i,Ce.useEffect(()=>{if(I||Y||!s.publicId)return;const C=new AbortController,z=()=>{document.hidden||l4(s.publicId,C.signal).then(H=>{C.signal.aborted||k.current(H)}).catch(H=>{C.signal.aborted||(H.status===404?X.current():L("资料暂时无法刷新，请稍后重试"))})},Z=setInterval(z,3e4);return document.addEventListener("visibilitychange",z),()=>{C.abort(),clearInterval(Z),document.removeEventListener("visibilitychange",z)}},[s.publicId,I,Y]),Ce.useEffect(()=>{M(s)},[s]),Ce.useEffect(()=>{E(""),L("")},[y]),Ce.useLayoutEffect(()=>{const C=u.current,z=document.activeElement,Z=document.body.style.overflow;let H,K;if(v.current=!1,document.body.style.overflow="hidden",C.showModal(),C.focus({preventScroll:!0}),o&&m.current){const O=m.current;O.style.transform="none";const ie=O.getBoundingClientRect();O.style.removeProperty("transform"),C.style.setProperty("--poster-enter-x",`${o.x-ie.left-ie.width/2}px`),C.style.setProperty("--poster-enter-y",`${o.y-ie.top-ie.height/2}px`),C.style.setProperty("--poster-enter-scale","0.22")}H=requestAnimationFrame(()=>{K=requestAnimationFrame(()=>{v.current||S("open")})});const P=O=>O.stopPropagation();return C.addEventListener("wheel",P,{passive:!0}),()=>{cancelAnimationFrame(H),cancelAnimationFrame(K),clearTimeout(d.current),clearTimeout(g.current),C.removeEventListener("wheel",P),C.close(),document.body.style.overflow=Z,z!=null&&z.isConnected&&z.focus({preventScroll:!0})}},[]);const ne=C=>{if(C==null||C.preventDefault(),v.current)return;v.current=!0,clearTimeout(g.current),S("closing");const z=window.matchMedia("(prefers-reduced-motion: reduce)").matches;d.current=setTimeout(i,z?0:220)},le=C=>{if(v.current||_.current)return;const z=c[(c.findIndex(K=>K.id===y.id)+C+c.length)%c.length];if(!z)return;const Z=window.matchMedia("(prefers-reduced-motion: reduce)").matches,H=()=>{M(z),a(z),w(!0),N(!1),_.current=!1};if(Z){H();return}_.current=!0,u.current.style.setProperty("--poster-switch-direction",C),N(!0),g.current=setTimeout(H,140)},Q=async()=>{L("正在生成…");const C=p.current;try{if(await Promise.all(m.current.getAnimations({subtree:!0}).map(z=>z.finished.catch(()=>{}))),v.current||C!==p.current)return;E(await w4(y,C)),L("PNG 已生成")}catch{L("生成失败，请重试")}};return p4.createPortal(W.jsx("dialog",{className:`builders-dialog builders-dialog--motion${Y?" builders-dialog--application-preview":""}`,ref:u,tabIndex:-1,"aria-labelledby":"poster-dialog-title","data-phase":R,"data-switching":x||void 0,"data-switched":A||void 0,onCancel:ne,onDoubleClick:C=>C.stopPropagation(),onClick:C=>{C.target===C.currentTarget&&ne(C)},children:W.jsxs("div",{className:"builders-dialog__layout",children:[W.jsx("button",{className:"builders-close","aria-label":"关闭卡面",onClick:ne,children:W.jsx(Zx,{size:24})}),W.jsxs("div",{className:"builders-dialog__copy",children:[W.jsx("span",{className:"builders-eyebrow",children:I?"THE EXPLORER CARD / 01":"TOP 1000"}),W.jsx("h2",{id:"poster-dialog-title",children:I?W.jsxs(W.Fragment,{children:["一人一张。",W.jsx("br",{}),"每一种探索。"]}):W.jsxs(W.Fragment,{children:["人海中的一点，",W.jsx("br",{}),"自己的整个世界。"]})}),W.jsx("p",{className:"builders-dialog__intro",children:I?`一张肖像、一个名字、一句你相信的话。
把自己的故事，放进同一份探索宣言。`:`每一个想法背后，都有一个动手的人。
在这里，看见探索者，也看见新的可能。`}),I?W.jsxs("div",{className:"builders-template-controls",children:[W.jsxs("div",{className:"builders-template-meta",children:[W.jsx("span",{children:"标准卡面 · 3:4"}),W.jsx("span",{children:"1080 × 1440 PX"})]}),W.jsxs("label",{children:["01 / 姓名 ",W.jsxs("span",{children:[y.name.length,"/8"]}),W.jsx("input",{maxLength:8,value:y.name,onChange:C=>M({...y,name:C.target.value.slice(0,8),english:""})})]}),W.jsxs("fieldset",{children:[W.jsx("legend",{children:"02 / PROFILE 肖像"}),W.jsx("div",{className:"builders-avatar-choices",children:c.slice(0,4).map(C=>W.jsx("button",{"aria-label":`使用${C.name}的示例肖像`,"aria-pressed":y.portrait===C.portrait,onClick:()=>M({...y,portrait:C.portrait}),children:W.jsx("img",{src:C.portrait,alt:""})},C.id))})]}),W.jsxs("label",{children:["03 / 一句短语 ",W.jsxs("span",{children:[y.phrase.length,"/32"]}),W.jsx("textarea",{maxLength:32,rows:2,value:y.phrase,onChange:C=>M({...y,phrase:C.target.value.slice(0,32).split(`
`).slice(0,3).join(`
`)})})]})]}):W.jsxs("div",{className:"builders-profile-note",children:[W.jsx("span",{children:"探索者 / EXPLORER"}),W.jsx("strong",{children:y.name}),W.jsx("p",{children:y.bio})]},y.id),W.jsxs("button",{className:"builders-download",disabled:F==="正在生成…",onClick:Q,children:[W.jsx(HA,{size:17}),"下载",I?"模板样张":"这张海报",W.jsx("span",{children:"PNG"})]}),B&&W.jsxs("a",{className:"builders-export-result",href:B,download:"探索者海报-1080x1440.png",children:["保存刚生成的 PNG",W.jsx(Yf,{size:13})]}),y.profileUrl&&W.jsx("a",{className:"builders-profile-link",href:y.profileUrl,children:"在去探索查看 TA"}),W.jsxs("p",{className:"builders-demo-note","aria-live":"polite",children:[F||"资料与头像由探索者本人提交 · 昵称为排版落款",I&&W.jsxs(W.Fragment,{children:[W.jsx("br",{}),"仅本地试排。"]})]})]}),W.jsxs("div",{className:"builders-dialog__art",ref:m,children:[W.jsx(E4,{builder:y,posterRef:p},I?"template":y.id),!I&&c.length>1&&W.jsxs("div",{className:"builders-poster-pagination",children:[W.jsx("button",{"aria-label":"上一位探索者",onClick:()=>le(-1),children:W.jsx(OA,{size:18})}),W.jsxs("span",{children:[c.findIndex(C=>C.id===y.id)+1," / ",c.length]}),W.jsx("button",{"aria-label":"下一位探索者",onClick:()=>le(1),children:W.jsx(FA,{size:18})})]})]})]})}),document.body)}function D4(){const[s,e]=Ce.useState(null),i=c4(1,100,!!s),a=i.items,o=a.length,[c,u]=Ce.useState("profile"),[p,m]=Ce.useState(null),d=(g,v=null)=>{m(v),u("profile"),e(g)};return W.jsxs("section",{className:"builders-section","aria-labelledby":"builders-title",onDoubleClick:g=>g.stopPropagation(),children:[o>0&&W.jsx(h4,{count:o,people:a,onSelect:d,paused:!!s}),W.jsxs("div",{className:"builders-title-block",children:[W.jsx("p",{children:"有趣的人，正在让想法发生。"}),W.jsxs("h1",{id:"builders-title",children:["探索者",W.jsx("span",{children:"Explorers."})]}),W.jsxs("span",{className:"builders-instruction",children:[W.jsx("span",{className:"builders-desktop-instruction",children:"移入头像，停留认识。点击，展开 TA 的世界。"}),W.jsxs("span",{className:"builders-touch-instruction",children:["轻点头像，",W.jsx("br",{}),"展开 TA 的世界。"]})]}),o>0&&W.jsxs("button",{className:"builders-random",onClick:()=>d(a[Math.floor(Math.random()*o)]),children:[W.jsx(XA,{size:15}),"随便遇见一个",W.jsx(Yf,{size:15})]}),i.error&&W.jsxs("p",{role:"alert",children:[i.error," ",W.jsx("button",{onClick:i.retry,children:"重试"})]}),i.loading&&o===0&&W.jsx("p",{role:"status",children:"正在加载探索者…"}),W.jsxs("a",{className:"builders-all",href:"/explorers",children:["看见全部 ",i.total," 位探索者"]}),W.jsx("a",{className:"builders-apply",href:jf+"/me/explorer",children:"申请成为探索者"})]}),s&&W.jsx(C4,{selected:s,people:a,mode:c,origin:p,onClose:()=>e(null),onChange:e})]})}const Pp=JSON.parse('[{"id":"partner-001","name":"响指","image":"/partners/partner-001.webp","width":473,"height":240,"url":"https://www.haisnap.com/","source":"响指(1).jpg"},{"id":"partner-004","name":"S创客松","image":"/partners/partner-004.webp","width":540,"height":224,"url":"https://www.s-union.cn/","source":"S创客松.jpg"},{"id":"partner-005","name":"INDIEGOGO","image":"/partners/partner-005.webp","width":540,"height":77,"url":"https://www.indiegogo.com/","source":"INDIEGOGO.png"},{"id":"partner-028","name":"抖音AI创变者计划","image":"/partners/partner-028.webp","width":540,"height":221,"url":"https://aiia.douyin.com/","source":"抖音AI创变者计划\\\\µèûΘƒ│AIσê¢σÅÿΦÇàΦ«íσêÆ-logo\\\\png\\\\µáçσ┐ù∩╝êσ╖ªσÅ│τ╗äσÉê∩╝ë-σìò.png"},{"id":"partner-034","name":"she Nicest","image":"/partners/partner-034.webp","width":240,"height":240,"url":"https://shenicest.com/","source":"she Nicest.jpg"},{"id":"partner-035","name":"创思行","image":"/partners/partner-035.webp","width":540,"height":156,"url":null,"source":"创思行\\\\20251013010810-1760288890818-LI%3D.png"},{"id":"partner-038","name":"十堰黑客松","image":"/partners/partner-038.webp","width":540,"height":153,"url":null,"source":"十堰黑客松\\\\σìüσá░Θ╗æσ«óµ¥╛Logo png\\\\σìüσá░Θ╗æσ«óµ¥╛-µûçσ¡ùσÅ│-τ║ó.png"},{"id":"partner-042","name":"徽客松","image":"/partners/partner-042.webp","width":540,"height":54,"url":null,"source":"徽客松.jpg"},{"id":"partner-044","name":"湖南大学金融科技协会","image":"/partners/partner-044.webp","width":540,"height":84,"url":"https://www.hfthnu.com/","source":"湖南大学金融科技协会\\\\閫忔槑搴曟箹澶х孩logo.png"},{"id":"partner-048","name":"极创","image":"/partners/partner-048.webp","width":466,"height":240,"url":"https://join.geek-tech.club/","source":"极创\\\\极创logo\\\\黑版透明底.png"},{"id":"partner-050","name":"观猹","image":"/partners/partner-050.webp","width":540,"height":188,"url":"https://watcha.cn/","source":"观猹\\\\瑙傜尮\\\\鐧借壊-鐗瑰伐瀹囧畽logo.png"},{"id":"partner-052","name":"BoHack","image":"/partners/partner-052.webp","width":358,"height":240,"url":"https://bohack.top/","source":"BoHack\\\\BoHack\\\\BoHack_鐧借壊.png"},{"id":"partner-075","name":"AdventureX","image":"/partners/partner-075.webp","width":540,"height":84,"url":"https://adventure-x.org/","source":"AdventureX\\\\AdventureX_Logo\\\\Transparent\\\\Text\\\\PNG\\\\Text_Light_Transparent.png"},{"id":"partner-078","name":"人大RIA创新协会","image":"/partners/partner-078.webp","width":242,"height":240,"url":null,"source":"人大RIA创新协会.jpg"},{"id":"partner-079","name":"清醒异构","image":"/partners/partner-079.webp","width":420,"height":240,"url":"https://www.thewakesystems.com/","source":"清醒异构\\\\µ╕àΘåÆσ╝éµ₧älogo\\\\logo_σë»µ£¼.jpg"},{"id":"partner-085","name":"麓山人文+","image":"/partners/partner-085.webp","width":540,"height":145,"url":null,"source":"麓山人文+.png"},{"id":"partner-083","name":"AI不神秘","image":"/partners/partner-083.webp","width":239,"height":240,"url":"https://podcasts.apple.com/cn/podcast/ai%E4%B8%8D%E7%A5%9E%E7%A7%98/id1816710613","source":"AI不神秘.jpg"},{"id":"partner-084","name":"XTION","image":"/partners/partner-084.webp","width":376,"height":240,"url":"https://xitst.com/","source":"XTION.png"},{"id":"partner-087","name":"海淀青年","image":"/partners/partner-087.webp","width":261,"height":240,"url":"https://weibo.com/u/1044825203","source":"海淀青年.jpg"},{"id":"partner-088","name":"AI极客松","image":"/partners/partner-088.webp","width":540,"height":125,"url":null,"source":"AI极客松.png"},{"id":"partner-092","name":"赛托邦","image":"/partners/partner-092.webp","width":225,"height":240,"url":null,"source":"赛托邦.jpg"},{"id":"partner-093","name":"通客松","image":"/partners/partner-093.webp","width":540,"height":176,"url":"https://gitcode.com/txssl/nantong","source":"通客松.png"},{"id":"partner-094","name":"中源黑客松","image":"/partners/partner-094.webp","width":185,"height":240,"url":null,"source":"中源黑客松\\\\LOGO 白底@2x.png"},{"id":"partner-096","name":"北理创协","image":"/partners/partner-096.webp","width":503,"height":238,"url":null,"source":"北理创协.jpg"},{"id":"partner-111","name":"渝客松","image":"/partners/partner-111.webp","width":540,"height":146,"url":null,"source":"渝客松\\\\µ╕¥σ«óµ¥╛logo\\\\σ╜⌐Φë▓\\\\µ╕¥σ«óµ¥╛logoτ╗êτëê-08.png"},{"id":"partner-121","name":"Monolith","image":"/partners/partner-121.webp","width":121,"height":240,"url":"https://monolithmgt.com/","source":"Monolith.jpg"},{"id":"partner-122","name":"复旦开放原子社","image":"/partners/partner-122.webp","width":240,"height":240,"url":null,"source":"复旦开放原子社.jpg"},{"id":"partner-123","name":"一支烟花","image":"/partners/partner-123.webp","width":540,"height":102,"url":"https://github.com/yizhiyanhua-ai","source":"一支烟花.png"},{"id":"partner-124","name":"Datawhale","image":"/partners/partner-124.webp","width":540,"height":76,"url":"https://www.datawhale.cn/","source":"Datawhale\\\\logo源文件-单独彩色.png"},{"id":"partner-131","name":"ABC Labs","image":"/partners/partner-131.webp","width":410,"height":240,"url":null,"source":"ABC Labs\\\\ABClabs\\\\带水印版.png"},{"id":"partner-141","name":"极星会","image":"/partners/partner-141.webp","width":354,"height":240,"url":"https://www.gitfund.cn/","source":"极星会(1).png"},{"id":"partner-140","name":"华北电力大学创新创业协会","image":"/partners/partner-140.webp","width":444,"height":240,"url":null,"source":"华北电力大学创新创业协会.jpg"},{"id":"partner-142","name":"ALiveMe","image":"/partners/partner-142.webp","width":279,"height":240,"url":null,"source":"ALiveMe.jpg"},{"id":"partner-143","name":"南昌AI圈","image":"/partners/partner-143.webp","width":239,"height":240,"url":"https://jiangxiai.top/","source":"南昌AI圈.jpg"},{"id":"partner-145","name":"硅星人","image":"/partners/partner-145.webp","width":401,"height":240,"url":"https://www.sina.cn/media/7307132662","source":"硅星人\\\\纭呮槦浜簂ogo鍘熻壊.png"},{"id":"partner-146","name":"AI Ping","image":"/partners/partner-146.webp","width":156,"height":36,"url":"https://aiping.cn/","source":"AI Ping\\\\AI Pinglogo\\\\AI Ping_logo.w_200px.png"},{"id":"partner-179","name":"AI+创业营","image":"/partners/partner-179.webp","width":240,"height":240,"url":null,"source":"AI+创业营(1).jpg"},{"id":"partner-160","name":"周周黑客松","image":"/partners/partner-160.webp","width":540,"height":141,"url":"https://hackathonweekly.com/","source":"周周黑客松\\\\Logo-HackathonWeekly-name\\\\logo.png"},{"id":"partner-181","name":"AtomGit","image":"/partners/partner-181.webp","width":398,"height":87,"url":"https://atomgit.com/","source":"AtomGit.png"},{"id":"partner-202","name":"WaytoAGI","image":"/partners/partner-202.webp","width":540,"height":107,"url":"https://www.waytoagi.com/","source":"WaytoAGI\\\\5.21通往AGI之路logo_png图\\\\灰底黑字1-1.png"},{"id":"partner-206","name":"Bonjour","image":"/partners/partner-206.webp","width":540,"height":145,"url":"https://bonjour.bio/","source":"Bonjour.png"},{"id":"partner-208","name":"云梦智联","image":"/partners/partner-208.webp","width":540,"height":106,"url":"https://www.clouddreamai.com/","source":"云梦智联.png"},{"id":"partner-209","name":"邮你客","image":"/partners/partner-209.webp","width":540,"height":143,"url":null,"source":"邮你客.png"},{"id":"partner-211","name":"东畔科创中心","image":"/partners/partner-211.webp","width":427,"height":240,"url":"https://www.dong-park.com/web/index/homeindex","source":"东畔科创中心.jpg"},{"id":"partner-213","name":"开源创设圈 · 北理工OpenHarmony技术俱乐部","image":"/partners/partner-213.webp","width":240,"height":240,"url":null,"source":"开源创设圈_北理工OpenHarmony技术俱乐部.jpg"},{"id":"partner-216","name":"江城黑客松","image":"/partners/partner-216.webp","width":540,"height":184,"url":null,"source":"江城黑客松\\\\江城黑客松logo1（透明底）.png"},{"id":"partner-226","name":"SeedeAI","image":"/partners/partner-226.webp","width":540,"height":131,"url":"https://seede.ai/","source":"SeedeAI\\\\SeedeAI\\\\seede type black.png"},{"id":"partner-229","name":"EPIC","image":"/partners/partner-229.webp","width":540,"height":185,"url":"https://www.epicconnector.ai/","source":"EPIC\\\\EPIC品牌刷新 logo\\\\epic.png"},{"id":"partner-234","name":"深圳科创学院","image":"/partners/partner-234.webp","width":540,"height":239,"url":"https://www.innoxsz.com/","source":"深圳科创学院\\\\logo\\\\科创学院logo-横版.png"},{"id":"partner-244","name":"北大创新学社","image":"/partners/partner-244.webp","width":540,"height":109,"url":null,"source":"北大创新学社\\\\2025σê¢µû░σ¡ªτñ╛µû░logo\\\\2025logo-Σ╕ëτ║ºµ¿¬σÉæµÄÆτëê-σîùσñºσê¢µû░σ¡ªτñ╛-τ║ó.png"},{"id":"partner-248","name":"SecondMe","image":"/partners/partner-248.webp","width":540,"height":72,"url":"https://home.second.me/","source":"SecondMe\\\\Second MeΣ║ºσôülogo\\\\µ¿¬τëê.jpg"},{"id":"partner-250","name":"原子公社","image":"/partners/partner-250.webp","width":540,"height":184,"url":"https://atomclub.cn/","source":"原子公社\\\\σÄƒσ¡Éσà¼τñ╛logo ΘÇÅµÿÄσ║òΘ╗æσ¡ù.png"},{"id":"partner-255","name":"特工宇宙","image":"/partners/partner-255.webp","width":540,"height":137,"url":"https://www.agent-universe.com/","source":"特工宇宙\\\\鐗瑰伐瀹囧畽\\\\鐗瑰伐瀹囧畽-榛戣壊.png"},{"id":"partner-257","name":"SophNet · 算能","image":"/partners/partner-257.webp","width":540,"height":158,"url":"https://www.sophnet.com/","source":"SophNet_算能(1).png"},{"id":"partner-258","name":"无限基金","image":"/partners/partner-258.webp","width":218,"height":240,"url":null,"source":"无限基金.jpg"},{"id":"partner-260","name":"SeeAI","image":"/partners/partner-260.webp","width":515,"height":240,"url":"https://www.see-ai.cn/","source":"SeeAI\\\\SeeAI商业创新社区 logo\\\\微信图片_20250917161514_178_204.png"},{"id":"partner-261","name":"北京化工大学机器人协会","image":"/partners/partner-261.webp","width":240,"height":240,"url":null,"source":"北京化工大学机器人协会.jpg"},{"id":"partner-267","name":"AI苏打","image":"/partners/partner-267.webp","width":523,"height":240,"url":null,"source":"AI苏打\\\\Logo+Slogan\\\\Light-2.png"},{"id":"partner-268","name":"AGI Bar 知识蒸馏","image":"/partners/partner-268.webp","width":496,"height":240,"url":"https://agi.bar/","source":"AGI Bar 知识蒸馏\\\\AGI_Bar_知识蒸馏_logo_带描边02.png"},{"id":"partner-279","name":"深客松","image":"/partners/partner-279.webp","width":540,"height":193,"url":null,"source":"深客松\\\\µ╖▒σ«óµ¥╛logoσ«Üτ¿┐\\\\µ╖▒σ«óµ¥╛logo1.png"},{"id":"partner-281","name":"阶跃星辰","image":"/partners/partner-281.webp","width":540,"height":127,"url":"https://www.stepfun.com/","source":"阶跃星辰\\\\Θÿ╢Φ╖âµÿƒΦ╛░LOGO-µ¿¬\\\\Θÿ╢Φ╖âµÿƒΦ╛░LOGO-µ¿¬.png"},{"id":"partner-282","name":"seeed studio","image":"/partners/partner-282.webp","width":530,"height":58,"url":"https://www.seeedstudio.com/","source":"seeed studio.png"},{"id":"partner-283","name":"冀客松","image":"/partners/partner-283.webp","width":232,"height":240,"url":"https://gitcode.com/Qingshihuangg/2026hebei","source":"冀客松.jpg"},{"id":"partner-286","name":"杭州AI工坊","image":"/partners/partner-286.webp","width":225,"height":240,"url":"https://ai.builderlab.cn/about","source":"杭州AI工坊.ai"},{"id":"partner-287","name":"北理工灵动工场","image":"/partners/partner-287.webp","width":213,"height":240,"url":null,"source":"北理工灵动工场.jpg"},{"id":"partner-288","name":"CSDN","image":"/partners/partner-288.webp","width":340,"height":127,"url":"https://www.csdn.net/","source":"CSDN.ai"},{"id":"partner-290","name":"WAVE","image":"/partners/partner-290.webp","width":540,"height":224,"url":"https://waveworld.org/","source":"WAVE\\\\logo_閫忔槑搴昣榛戣壊.png"},{"id":"partner-298","name":"智谱","image":"/partners/partner-298.webp","width":540,"height":154,"url":"https://www.zhipuai.cn/zh/about","source":"智谱\\\\鏅鸿氨锛圸AI锛塤zh_logo\\\\鏅鸿氨 ZAI_zh_black-01.png"},{"id":"partner-299","name":"奇绩创坛","image":"/partners/partner-299.webp","width":540,"height":131,"url":"https://www.miracleplus.com/cn/","source":"奇绩创坛.png"},{"id":"partner-300","name":"嘉立创","image":"/partners/partner-300.webp","width":540,"height":130,"url":"https://www.jlc.com/","source":"嘉立创.png"},{"id":"partner-302","name":"赣客松","image":"/partners/partner-302.webp","width":239,"height":240,"url":null,"source":"赣客松.jpg"},{"id":"partner-310","name":"开源社","image":"/partners/partner-310.webp","width":540,"height":182,"url":"https://kaiyuanshe.cn/","source":"开源社\\\\σìâΦìëΦë▓\\\\σ¢╛σ▒é 2.png"},{"id":"partner-321","name":"南客松","image":"/partners/partner-321.webp","width":540,"height":136,"url":"https://fluxverse.cn/","source":"南客松\\\\FluxVerse品牌LOGO\\\\3.png"},{"id":"partner-325","name":"IntuitionX","image":"/partners/partner-325.webp","width":540,"height":171,"url":"https://intuitionx.ai/","source":"IntuitionX\\\\Y528zsPoikpWh8AhmPagg.png"},{"id":"partner-323","name":"Rebuild-Z","image":"/partners/partner-323.webp","width":540,"height":100,"url":"https://www.rebuild-z.com/index.html","source":"Rebuild -Z.rar / Rebuild-Z / 白底黑字.png"},{"id":"partner-326","name":"合客松","image":"/partners/partner-326.webp","width":540,"height":137,"url":null,"source":"06_白卡黑字 (1).png"},{"id":"partner-bitable-partner-f7fcc423","name":"魔搭社区","image":"/partners/partner-bitable-partner-f7fcc423.webp","width":540,"height":95,"url":null,"source":"飞书多维表 · 2cfc9422590f0a21d439c0edde557b61.png"},{"id":"partner-bitable-partner-831b6f4c","name":"知乎","image":"/partners/partner-bitable-partner-831b6f4c.webp","width":406,"height":240,"url":null,"source":"飞书多维表 · d3173204dcaf6598592d7d2b0e2626d6.jpg"},{"id":"partner-bitable-advx-073c224e","name":"ADVX","image":"/partners/partner-bitable-advx-073c224e.webp","width":540,"height":84,"url":null,"source":"飞书多维表 · ADVX_logo(7)(2)(2).zip"},{"id":"partner-bitable-partner-1a9c6d0b","name":"极客传媒","image":"/partners/partner-bitable-partner-1a9c6d0b.webp","width":540,"height":72,"url":null,"source":"飞书多维表 · bccd4b02202418508bc70d252e4cc606.png"},{"id":"partner-bitable-page-0-c7c6ae96","name":"Page 0 序章","image":"/partners/partner-bitable-page-0-c7c6ae96.webp","width":301,"height":240,"url":null,"source":"飞书多维表 · 18b7cbb14778f26774ec3026432b77a5.png"},{"id":"partner-bitable-wteam-99427f56","name":"Wteam","image":"/partners/partner-bitable-wteam-99427f56.webp","width":540,"height":95,"url":null,"source":"飞书多维表 · wteamlogo(1).zip"},{"id":"partner-bitable-ifland-eba8a9f3","name":"东南大学IFLAND","image":"/partners/partner-bitable-ifland-eba8a9f3.webp","width":540,"height":140,"url":null,"source":"飞书多维表 · IF.Link Logo(4)(2).zip"},{"id":"partner-bitable-partner-aca2b385","name":"词元跳动","image":"/partners/partner-bitable-partner-aca2b385.webp","width":540,"height":137,"url":null,"source":"飞书多维表 · 11ca41efb0eb2d93dbacab604ace5469.png"},{"id":"partner-bitable-partner-10357438","name":"北京校园生态合作联盟","image":"/partners/partner-bitable-partner-10357438.webp","width":540,"height":159,"url":null,"source":"飞书多维表 · e5fa2cda41c43407cfe4f7478565e83f.png"},{"id":"partner-bitable-heysoda-05b5bd07","name":"HeySoda","image":"/partners/partner-bitable-heysoda-05b5bd07.webp","width":540,"height":114,"url":null,"source":"飞书多维表 · HeySoda-logo.zip"},{"id":"partner-bitable-partner-5c237cc9","name":"与雁","image":"/partners/partner-bitable-partner-5c237cc9.webp","width":540,"height":185,"url":null,"source":"飞书多维表 · 2.png"},{"id":"partner-bitable-partner-e2773174","name":"同济破壁工作室","image":"/partners/partner-bitable-partner-e2773174.webp","width":540,"height":137,"url":null,"source":"飞书多维表 · 231ab89240559ce9b287675e4fab284c.jpg"},{"id":"partner-bitable-tjvc-f4550cad","name":"同济TJVC","image":"/partners/partner-bitable-tjvc-f4550cad.webp","width":540,"height":201,"url":null,"source":"飞书多维表 · 85d4d4a47488f8a6746dedddcc61ba72.jpg"},{"id":"partner-bitable-partner-2f780c23","name":"浙江大学未来企业家俱乐部","image":"/partners/partner-bitable-partner-2f780c23.webp","width":436,"height":240,"url":null,"source":"飞书多维表 · b9e3375048b5da22485fe7a416ff860b.jpg"},{"id":"partner-bitable-partner-85ece5d0","name":"南大创协","image":"/partners/partner-bitable-partner-85ece5d0.webp","width":240,"height":240,"url":null,"source":"飞书多维表 · 3c582d38940be11d82772359de70555d.jpg"},{"id":"partner-bitable-al-9176fdf1","name":"哈工大Al创新协会","image":"/partners/partner-bitable-al-9176fdf1.webp","width":540,"height":192,"url":null,"source":"飞书多维表 · 哈工大深圳AI创协logo透明(1).zip"},{"id":"partner-bitable-partner-149239e3","name":"未央学社","image":"/partners/partner-bitable-partner-149239e3.webp","width":166,"height":240,"url":null,"source":"飞书多维表 · 0c7b7a41e02da02d823b87b7c4bfa461.jpg"},{"id":"partner-bitable-partner-dd8f7999","name":"复旦大学上医科创协会","image":"/partners/partner-bitable-partner-dd8f7999.webp","width":416,"height":240,"url":null,"source":"飞书多维表 · 87ac553fa0d9628939ba086f61a16af3.jpg"},{"id":"partner-bitable-x-space-efe1f1e3","name":"X space","image":"/partners/partner-bitable-x-space-efe1f1e3.webp","width":486,"height":240,"url":null,"source":"飞书多维表 · 7543ef1db409cf0d7efec7098fbe203f.jpg"},{"id":"partner-bitable-partner-f0dfd9e4","name":"武汉大学区块链协会","image":"/partners/partner-bitable-partner-f0dfd9e4.webp","width":540,"height":185,"url":null,"source":"飞书多维表 · logo_whuba(1).docx"},{"id":"partner-bitable-opc-2f75c261","name":"初芯OPC社区","image":"/partners/partner-bitable-opc-2f75c261.webp","width":540,"height":95,"url":null,"source":"飞书多维表 · 2f628ad68d29ac210c0920cd9efbaea9.png"},{"id":"partner-bitable-opc-9a99ed05","name":"杭州OPC联盟","image":"/partners/partner-bitable-opc-9a99ed05.webp","width":540,"height":110,"url":null,"source":"飞书多维表 · 杭州OPC联盟.zip"},{"id":"partner-bitable-mixer-ai-59212fa5","name":"Mixer AI","image":"/partners/partner-bitable-mixer-ai-59212fa5.webp","width":540,"height":203,"url":null,"source":"飞书多维表 · f3a16fa7debdc41f60fde7ec3918a729.png"},{"id":"partner-bitable-partner-151a6e77","name":"词元方舟","image":"/partners/partner-bitable-partner-151a6e77.webp","width":429,"height":130,"url":null,"source":"飞书多维表 · 词元方舟(1).zip"},{"id":"partner-bitable-duoduoland-a3ff928f","name":"DuoDuoLand","image":"/partners/partner-bitable-duoduoland-a3ff928f.webp","width":540,"height":121,"url":null,"source":"飞书多维表 · 3e68b106bfd59ec0047bbed4ef8dfaed.jpg"},{"id":"partner-bitable-ai-63d8b35b","name":"青影星球AI","image":"/partners/partner-bitable-ai-63d8b35b.webp","width":540,"height":92,"url":null,"source":"飞书多维表 · 13a5e69cc000449c9f247eb2b877a678.png"},{"id":"partner-bitable-opc-34ca6e0c","name":"深大OPC","image":"/partners/partner-bitable-opc-34ca6e0c.webp","width":540,"height":115,"url":null,"source":"飞书多维表 · 深大OPC图标.zip"},{"id":"partner-bitable-aispring-e6ca3a20","name":"AI·Spring","image":"/partners/partner-bitable-aispring-e6ca3a20.webp","width":252,"height":240,"url":null,"source":"飞书多维表 · 2b137f1e20fa06560a56d288de7da79e.png"},{"id":"partner-bitable-fde-frontier-400d6c03","name":"FDE Frontier","image":"/partners/partner-bitable-fde-frontier-400d6c03.webp","width":426,"height":240,"url":null,"source":"飞书多维表 · 33136b7c6a435225f522d9be08b7cc44.png"},{"id":"partner-bitable-partner-a577bf5c","name":"灯下白","image":"/partners/partner-bitable-partner-a577bf5c.webp","width":480,"height":240,"url":null,"source":"飞书多维表 · ec7838574e8b0553619681cb608151db.png"},{"id":"partner-bitable-partner-bd29bca5","name":"贵客松","image":"/partners/partner-bitable-partner-bd29bca5.webp","width":412,"height":240,"url":null,"source":"飞书多维表 · da2224535cca584de9d7e4f0e2682ad1.jpg"},{"id":"partner-bitable-partner-cf916d56","name":"吉客松","image":"/partners/partner-bitable-partner-cf916d56.webp","width":540,"height":137,"url":null,"source":"飞书多维表 · 吉客松-Logo.zip"},{"id":"partner-bitable-partner-677f705f","name":"哈客松","image":"/partners/partner-bitable-partner-677f705f.webp","width":540,"height":120,"url":null,"source":"飞书多维表 · 4339aa8433865bfd1faed4985bcd4dc7.jpg"},{"id":"partner-bitable-moonstone-e43f63bd","name":"MoonSTONE","image":"/partners/partner-bitable-moonstone-e43f63bd.webp","width":185,"height":240,"url":null,"source":"飞书多维表 · MoonStone-Logo包(1).zip"},{"id":"partner-bitable-partner-e32170a7","name":"西客松","image":"/partners/partner-bitable-partner-e32170a7.webp","width":540,"height":237,"url":null,"source":"飞书多维表 · 40e56bfd4fe080cbb8dfcb29557842bd.png"},{"id":"partner-bitable-partner-c236a977","name":"莞客松","image":"/partners/partner-bitable-partner-c236a977.webp","width":540,"height":189,"url":null,"source":"飞书多维表 · a4faed17f753b9aee7bbc18dcd34ba7e.jpg"},{"id":"partner-bitable-partner-9131052d","name":"沈客松","image":"/partners/partner-bitable-partner-9131052d.webp","width":196,"height":240,"url":null,"source":"飞书多维表 · 沈客松logo.zip"},{"id":"partner-bitable-partner-1f1e438f","name":"晋客松","image":"/partners/partner-bitable-partner-1f1e438f.webp","width":240,"height":240,"url":null,"source":"飞书多维表 · 晋客松logo.zip"},{"id":"partner-bitable-partner-6ed7ae98","name":"肇客松","image":"/partners/partner-bitable-partner-6ed7ae98.webp","width":250,"height":240,"url":null,"source":"飞书多维表 · 肇客松.zip"},{"id":"partner-bitable-partner-3916edbd","name":"开物鲸落","image":"/partners/partner-bitable-partner-3916edbd.webp","width":540,"height":140,"url":null,"source":"飞书多维表 · 2c998259ee20906bf1250473ac6c6618.png"},{"id":"partner-bitable-zeraix-33f47553","name":"Zeraix","image":"/partners/partner-bitable-zeraix-33f47553.webp","width":540,"height":123,"url":null,"source":"飞书多维表 · d9651128bf1c3633b1eb0b86f04a0c95.png"},{"id":"partner-bitable-mindpulse-2f2bdd39","name":"MindPulse","image":"/partners/partner-bitable-mindpulse-2f2bdd39.webp","width":457,"height":229,"url":null,"source":"飞书多维表 · bb6db3c1837e6273379a713e4ebe4e00.jpg"},{"id":"partner-bitable-partner-60a875da","name":"语冰","image":"/partners/partner-bitable-partner-60a875da.webp","width":494,"height":240,"url":null,"source":"飞书多维表 · 59b80b707726297bde7df5725e8b4286.jpg"},{"id":"partner-bitable-partner-9315e03b","name":"光合聚变","image":"/partners/partner-bitable-partner-9315e03b.webp","width":540,"height":182,"url":null,"source":"飞书多维表 · 185a5d14d4502b21ff9a6403d669cc4a.jpg"},{"id":"partner-bitable-partner-d70adb7c","name":"之一","image":"/partners/partner-bitable-partner-d70adb7c.webp","width":539,"height":240,"url":null,"source":"飞书多维表 · 2ea45585cf00d7794275684186ff64d5.png"},{"id":"partner-bitable-partner-ad185947","name":"词元工坊","image":"/partners/partner-bitable-partner-ad185947.webp","width":540,"height":164,"url":null,"source":"飞书多维表 · 1a3b2dbb2edc15b0591bfc6f9442a5ac.png"},{"id":"partner-bitable-partner-f517c84b","name":"算力自由","image":"/partners/partner-bitable-partner-f517c84b.webp","width":98,"height":140,"url":null,"source":"飞书多维表 · logo.zip"},{"id":"partner-bitable-waveheart-bada8a10","name":"waveheart","image":"/partners/partner-bitable-waveheart-bada8a10.webp","width":240,"height":240,"url":null,"source":"飞书多维表 · waveheart.png"},{"id":"partner-bitable-partner-549d7f64","name":"模力无限","image":"/partners/partner-bitable-partner-549d7f64.webp","width":540,"height":146,"url":null,"source":"飞书多维表 · 模力無限 Logo"},{"id":"partner-bitable-partner-6e1d7481","name":"去探索","image":"/partners/partner-bitable-partner-6e1d7481.webp","width":189,"height":240,"url":null,"source":"飞书多维表 · 去探索LOGO(2).zip"},{"id":"partner-bitable-ai-f5c2236e","name":"山海熹微AI","image":"/partners/partner-bitable-ai-f5c2236e.webp","width":540,"height":115,"url":null,"source":"飞书多维表 · 山海熹微AI(4).zip"},{"id":"partner-bitable-ai-bcc4350f","name":"中关村AI码仕","image":"/partners/partner-bitable-ai-bcc4350f.webp","width":418,"height":240,"url":null,"source":"飞书多维表 · 中关村ai码仕logo(1).zip"},{"id":"partner-bitable-anyvation-467e847c","name":"Anyvation","image":"/partners/partner-bitable-anyvation-467e847c.webp","width":540,"height":90,"url":null,"source":"飞书多维表 · ad2131f5cec8115b9a3c01cb51cc1024.png"},{"id":"partner-bitable-partner-38296042","name":"清程极智","image":"/partners/partner-bitable-partner-38296042.webp","width":538,"height":164,"url":null,"source":"飞书多维表 · 69faa011af3c5a86277696b0dc411f39.jpg"},{"id":"partner-bitable-opendev-1283ea84","name":"OpenDev","image":"/partners/partner-bitable-opendev-1283ea84.webp","width":540,"height":119,"url":null,"source":"飞书多维表 · OpenDev_logo_全部格式.zip"},{"id":"partner-bitable-partner-1a500680","name":"黑白调","image":"/partners/partner-bitable-partner-1a500680.webp","width":492,"height":240,"url":null,"source":"飞书多维表 · ab13eaa355d08e229a5779a8db1b781c.png"},{"id":"partner-bitable-openbuild-7c90cc40","name":"OpenBuild","image":"/partners/partner-bitable-openbuild-7c90cc40.webp","width":540,"height":116,"url":null,"source":"飞书多维表 · OpenBuild-Logo1(1).zip"},{"id":"partner-bitable-partner-c8875525","name":"商汤小浣熊","image":"/partners/partner-bitable-partner-c8875525.webp","width":323,"height":240,"url":null,"source":"飞书多维表 · 2026商汤小浣熊logo0822(1).zip"},{"id":"partner-bitable-partner-e569e36a","name":"盛大","image":"/partners/partner-bitable-partner-e569e36a.webp","width":540,"height":104,"url":null,"source":"飞书多维表 · 6c59f92597ac9553fdb4c7c0c9886091.png"},{"id":"partner-bitable-x-university-1455f61e","name":"X University（黑客松大学）","image":"/partners/partner-bitable-x-university-1455f61e.webp","width":240,"height":240,"url":null,"source":"飞书多维表 · 6f424c0371b976ce9aeb610f8d84e1b0.jpg"},{"id":"partner-bitable-connext-250dfc89","name":"ConNext","image":"/partners/partner-bitable-connext-250dfc89.webp","width":540,"height":115,"url":null,"source":"飞书多维表 · ConNeXT_标准字标_透明母版(1).zip"},{"id":"partner-bitable-x-combinator-1d471999","name":"X_Combinator","image":"/partners/partner-bitable-x-combinator-1d471999.webp","width":540,"height":130,"url":null,"source":"飞书多维表 · X_Combinator_Logo(1).zip"},{"id":"partner-bitable-mathhackathon-a73a6f29","name":"MathHackathon","image":"/partners/partner-bitable-mathhackathon-a73a6f29.webp","width":540,"height":56,"url":null,"source":"飞书多维表 · MathHackathon LOGO(2).zip"},{"id":"partner-bitable-partner-32f4192c","name":"泉客松","image":"/partners/partner-bitable-partner-32f4192c.webp","width":540,"height":203,"url":null,"source":"飞书多维表 · 04044e0b647ac0c3d7a1e2a73fc0145f.png"},{"id":"partner-bitable-partner-3f56507a","name":"原生者","image":"/partners/partner-bitable-partner-3f56507a.webp","width":344,"height":240,"url":null,"source":"飞书多维表 · %E5%8E%9F%E7%94%9F%E8%80%85Logo%E6%96%B0%E7%89%88%E5%AD%97%E4%BD%93%E5%9B%9B%E7%89%88%E6%9C%AC(1).zip"},{"id":"partner-bitable-ai-25b393e1","name":"上海AI工坊","image":"/partners/partner-bitable-ai-25b393e1.webp","width":540,"height":96,"url":null,"source":"飞书多维表 · 63d9a5bd755ccb3d084fe71e64523699.png"},{"id":"partner-bitable-partner-f81422d9","name":"一起拼码","image":"/partners/partner-bitable-partner-f81422d9.webp","width":294,"height":240,"url":null,"source":"飞书多维表 · 6734a26bf3626aa26b6914defcc95c26.png"},{"id":"partner-bitable-partner-4384b177","name":"侨客松","image":"/partners/partner-bitable-partner-4384b177.webp","width":360,"height":240,"url":null,"source":"飞书多维表 · 侨客松 LOGO(1).zip"},{"id":"partner-bitable-gdg-2b496ea1","name":"GDG","image":"/partners/partner-bitable-gdg-2b496ea1.webp","width":540,"height":54,"url":"https://gdg.community.dev/gdg-shanghai/","source":"官方站 fallback · https://gdg.community.dev/gdg-shanghai/"},{"id":"partner-bitable-ventured-af9b98d0","name":"VentureD","image":"/partners/partner-bitable-ventured-af9b98d0.webp","width":540,"height":115,"url":"https://venturedhackathon.com/","source":"官方站 fallback · https://venturedhackathon.com/"},{"id":"partner-bitable-vibe-friends-3f158a86","name":"Vibe Friends","image":"/partners/partner-bitable-vibe-friends-3f158a86.webp","width":540,"height":118,"url":"https://vibefriends.com/","source":"官方站 fallback · https://vibefriends.com/"},{"id":"partner-bitable-partner-3f5a4ff5","name":"浪前","image":"/partners/partner-bitable-partner-3f5a4ff5.webp","width":540,"height":151,"url":null,"source":"官方站 fallback · https://www.wisdomechoes.net/blog/surfergarage-whitepaper"},{"id":"partner-bitable-partner-922be233","name":"德必集团","image":"/partners/partner-bitable-partner-922be233.webp","width":208,"height":240,"url":"https://www.dobechina.com/","source":"官方站 fallback · https://www.dobechina.com/about/culture"},{"id":"partner-bitable-partner-af1b62a9","name":"虹桥科技周","image":"/partners/partner-bitable-partner-af1b62a9.webp","width":484,"height":159,"url":"https://www.hongqiaotechweek.com/","source":"官方站 fallback · https://www.hongqiaotechweek.com/"},{"id":"partner-bitable-partner-bc6a738e","name":"迭代未来","image":"/partners/partner-bitable-partner-bc6a738e.webp","width":289,"height":78,"url":null,"source":"官方站 fallback · https://www.goaihz.com/partners"}]'),hs=s=>Math.max(0,Math.min(1,s));function L4(s,e,i,a,o){const u=s%4,p=Math.ceil((e-u)/4),m=Math.floor(s/4)/p*Math.PI*2+i*.035+u*.24,d=a<640,g=Math.sin(m)*a*(d?1.65:.72),v=(Math.cos(m)+1)/2;return{x:a/2+g,y:o*.5+Math.cos(m)*o*(d?.29:.235)-g*.19+(u-3/2)*2/3*(d?55:Math.min(112,o*.125)),scale:.66+v*.34,opacity:.4+v*.6}}function N4(s,e,i,a,o,c){const u=Math.hypot((s-i/2)/(o/2+76),(e-a/2)/(c/2+54));return hs((u-1)/.65)}function U4(){const s=Ce.useRef(null),e=Ce.useRef(null),i=Ce.useRef([]);Ce.useEffect(()=>{const o=s.current,c=e.current,u=o.querySelector(".partners-stage"),p=window.matchMedia("(prefers-reduced-motion: reduce)");let m=1,d=1,g=1,v=1,_=!1,y=0,M=0,R=0,S=0,x=null;const N=[...c.querySelectorAll("[data-character]")],A=()=>{const I=o.getBoundingClientRect().top,Y=hs(1-I/d);o.style.setProperty("--partners-stage-opacity",String(hs((Y-.4)/.35)));const k=p.matches?1:hs(S/3),X=1-(1-k)**3;x===null&&Y>=.75&&S>=1.25&&(x=S);const ne=p.matches?1:x===null?0:hs((S-x)/1.35),le=hs(ne*2.5);o.style.setProperty("--partners-mask-x",`${(g/2+76)*Math.max(.001,le)}px`),o.style.setProperty("--partners-mask-y",`${(v/2+54)*Math.max(.001,le)}px`),o.style.setProperty("--partners-support-opacity",String(hs((ne-.7)/.3))),N.forEach((Q,C)=>{Q.style.opacity=ne>C/N.length?"1":"0"}),i.current.forEach((Q,C)=>{if(!Q)return;const z=L4(C,Pp.length,R,m,d),Z=1+(1-X)*2.2;z.x=m/2+(z.x-m/2)*Z,z.y=d/2+(z.y-d/2)*Z;const H=N4(z.x,z.y,m,d,g,v),K=z.x<-100||z.x>m+100||z.y<120||z.y>d+100,P=Y<.9||k<.95||le>.5&&H<.25||K;Q.style.transform=`translate3d(${z.x.toFixed(2)}px, ${z.y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${z.scale.toFixed(3)})`,Q.style.opacity=(z.opacity*X).toFixed(3),Q.style.pointerEvents=P?"none":"",Q.tabIndex=P||!Pp[C].url?-1:0,Q.setAttribute("aria-hidden",String(P))})},w=I=>{if(y=0,!_||document.hidden){M=0;return}const Y=hs(1-o.getBoundingClientRect().top/d);if(Y<=.01&&(S=0,R=0,x=null),M&&!p.matches&&(Y>.4||x!==null)){const k=Math.min((I-M)/1e3,.05);S+=k,R+=k*(1+32*Math.exp(-S*1.8))}M=I,A(),p.matches||(y=requestAnimationFrame(w))},F=()=>{!y&&_&&!document.hidden&&(y=requestAnimationFrame(w))},L=()=>{m=u.clientWidth,d=u.clientHeight,g=c.offsetWidth,v=c.offsetHeight,o.style.setProperty("--partners-mask-x",`${g/2+76}px`),o.style.setProperty("--partners-mask-y",`${v/2+54}px`),A()},B=new ResizeObserver(L);B.observe(u),B.observe(c);const E=new IntersectionObserver(([I])=>{_=I.isIntersecting,o.toggleAttribute("inert",!_),_?F():(cancelAnimationFrame(y),y=0,M=0,S=0,R=0,x=null,o.style.setProperty("--partners-stage-opacity","0"))});return E.observe(o),window.addEventListener("scroll",F,{passive:!0}),document.addEventListener("visibilitychange",F),p.addEventListener("change",F),L(),()=>{cancelAnimationFrame(y),B.disconnect(),E.disconnect(),window.removeEventListener("scroll",F),document.removeEventListener("visibilitychange",F),p.removeEventListener("change",F)}},[]);const a=o=>W.jsx("img",{src:o.image,alt:o.name,width:o.width,height:o.height,loading:"lazy",decoding:"async",draggable:"false"});return W.jsx("section",{ref:s,id:"partners",className:"partners-section","aria-labelledby":"partners-title",onDoubleClick:o=>o.stopPropagation(),children:W.jsxs("div",{className:"partners-stage",children:[W.jsxs("div",{className:"partners-topline",children:[W.jsx("span",{children:"05 / OUR PARTNERS"}),W.jsx("span",{children:"同行，让探索更远。"})]}),W.jsx("div",{className:"partners-orbit","aria-label":"环绕展示的合作伙伴",children:Pp.map((o,c)=>{const u={className:"partners-logo","aria-label":o.name,ref:p=>{i.current[c]=p},title:o.url?`${o.name} · 打开官方主页`:o.name};return o.url?W.jsxs("a",{...u,href:o.url,target:"_blank",rel:"noopener noreferrer",children:[a(o),W.jsxs("span",{children:[o.name,W.jsx(Yf,{size:12})]})]},o.id):W.jsxs("div",{...u,children:[a(o),W.jsx("span",{children:o.name})]},o.id)})}),W.jsxs("div",{ref:e,className:"partners-copy",children:[W.jsx("p",{children:"与同行的品牌，共同推动每一次探索。"}),W.jsx("h2",{id:"partners-title","aria-label":"创造一个好奇心生生不息的世界",children:["创造一个好奇心","生生不息的世界"].map(o=>W.jsx("span",{className:"partners-title-line",children:[...o].map((c,u)=>W.jsx("span",{"data-character":!0,"aria-hidden":"true",style:{opacity:0},children:c},u))},o))}),W.jsx("span",{className:"partners-copy__english",children:"POSSIBILITIES, MADE TOGETHER."})]})]})})}const P4=()=>Um(()=>import("./CompleteShelfLandingPage-BcdPsS6h.js"),__vite__mapDeps([0,1])),O4=Nm.lazy(P4),I4=720,F4=1180,z4=2.55,il=680,Cm=4.45,B4=Cm/2,jv=2.15,H4=2.25,G4=2.05,V4=.78,k4=.08,Zv=.58,X4=.84,Kv=1.18,W4=1.2,Y4=2.2,Qv=.12,q4=.066,j4=.03,Z4=.58,K4=.26,Q4=.56,J4=.68,$4=.85,eR=.62,tR=1,nR=1,Op=.52,iR=.76,aR=.95,Jv=.6,fy=.64,rR="/photos/project-wall.jpg",$v=192/108,ex=1.9,tx=50,sR=16,nx=9,oR=5,ix=2.5,lR=.3,cR=1.5,uR=.46,fR=1.2,ax=1,xf="去探索 ExplorNeo",yf=4,Ip=110,dR=.8,rx='"Inter", "Noto Sans SC", sans-serif',sx=.6,ox=6,hR=2.35,Dm=10,pR=4,ul=Dm+pR*2,mR=10,dy=ul*mR,hy=["去现场","去探索","去创造"],gR=hy.join(" "),_R=1/15,vR=4,xR=3,yR=[3,2.5,2,1.5,1.25,1],bR=27e5,SR=1/45,MR=45,ER=Array.from({length:dy},(s,e)=>({index:e,row:Math.floor(e/ul),column:e%ul})),lx=(s,e,i)=>{const a=Math.max(1,(e-i)/2),o=s%e,c=Math.floor(s/e),u=Math.max(1,Math.ceil(dy/e)),p=(i-1)/2,m=Math.max(0,Math.abs(o-(e-1)/2)-p)/a,d=Math.hypot(c-(u-1)/2,Math.min(p,Math.abs(o-(e-1)/2)))/Math.max(.001,Math.hypot((u-1)/2,p));return{revealStart:m>0?fy+.02+m*.3:.05+Math.min(1,d)*.58,edgeFade:1-m**1.6*.92}},Sc={white:{background:"#ffffff",backgroundRgb:"255, 255, 255",foreground:"#0033ff",foregroundRgb:"0, 51, 255",accent:"#000000"},blue:{background:"#0033ff",backgroundRgb:"0, 51, 255",foreground:"#ffffff",foregroundRgb:"255, 255, 255",accent:"#000000"}},Fp={brand:"去探索",zhLines:["在真实世界里，","人们相遇、交流、","共同创造。"],en:"ExplorNeo — where people meet, connect, and co-create in the real world."},cx=[{key:"philosophy",zhLabel:"理念",enLabel:"Philosophy",measure:"headline",zh:"让有趣的人相遇，让好的事发生。",zhLines:["让有趣的人相遇，","让好的事发生。"],en:"Bring interesting people together and make good things happen."},{key:"vision",zhLabel:"愿景",enLabel:"Vision",measure:"title",zh:"成为连接人与人、人与创意的全球创造体验社区——让好奇心生生不息。",zhLines:["成为连接人与人、人与创意的","全球创造体验社区——","让好奇心生生不息。"],en:"To become a global community for creative experiences that connects people with people, and people with ideas — where curiosity never stops growing."},{key:"mission",zhLabel:"使命",enLabel:"Mission",measure:"text",zh:"去探索的使命，是让人们在真实世界中相遇、交流、共同创造——通过高质量活动与科技的力量，体验创造、成长与创新的快乐；并凭借标志性的活动品牌、充满创意的社区与不断创新的技术，成为全球创造体验社区。",en:"ExplorNeo’s mission is to bring people together in the real world to meet, connect, and co-create — and, through high-quality events and the power of technology, to experience the joy of creation, growth, and innovation. With our signature event brand, a vibrant creative community, and ever-evolving technology, we aim to become a global community for creative experiences."}],TR=s=>s.replace(/——/g,"⁠——"),AR=.72,wR=.5,RR=.62,Bf=.2,CR=.28,DR=4,LR=Math.round(100*(Bf+DR*wR-CR)),NR=Math.round(100*(Bf+RR)),UR=.36,PR={type:"tween",ease:"easeOut",duration:.54,delay:0},OR={type:"tween",ease:"easeOut",duration:.38,delay:0},IR={type:"tween",ease:"easeOut",duration:.64,delay:0},FR={fontFamily:'"Inter", sans-serif',fontSize:112,fontWeight:900,letterSpacing:"-0.055em",lineHeight:.9,textAlign:"center"},zR={fontFamily:'"Microsoft YaHei UI", "Microsoft YaHei", sans-serif',fontSize:108,fontWeight:700,letterSpacing:"-0.012em",lineHeight:.9,textAlign:"center"},BR={fontFamily:'"Microsoft YaHei UI", "Microsoft YaHei", sans-serif',fontSize:88,fontWeight:700,letterSpacing:0,lineHeight:.9,textAlign:"center"},Rc=s=>Math.max(0,Math.min(1,s)),Xi=s=>1-Math.pow(1-Rc(s),3),pn=(s,e,i)=>{const a=Rc((i-s)/(e-s));return a*a*(3-2*a)},zp=s=>{const e=[],i=(a,o,c,u,p=0)=>{e.push(new ae(a,o,p),new ae(c,u,p))};if(s==="contour"){for(let a=0;a<7;a+=1){const c=.38+a*.135,u=.3+a*.105;for(let p=0;p<38;p+=1){if((p+a*4)%17===0)continue;const m=p/38*Math.PI*2,d=(p+1)/38*Math.PI*2,g=1+Math.sin(m*3+a*.7)*.11+Math.sin(m*7-a*.35)*.045,v=1+Math.sin(d*3+a*.7)*.11+Math.sin(d*7-a*.35)*.045;i(Math.cos(m)*c*g,Math.sin(m)*u*g,Math.cos(d)*c*v,Math.sin(d)*u*v)}}i(-.18,-.12,.18,-.12),i(0,-.3,0,.08)}else if(s==="survey")i(-.85,.625,-.85+.36,.625),i(-.85,.625,-.85,.625-.36),i(.85-.36,.625,.85,.625),i(.85,.625,.85,.625-.36),i(-.85,-.625,-.85+.36,-.625),i(-.85,-.625,-.85,-.625+.36),i(.85-.36,-.625,.85,-.625),i(.85,-.625,.85,-.625+.36),[-.34,.34].forEach(g=>{i(g,-.625+.12,g,.625-.12)}),[-.25,.25].forEach(g=>{i(-.85+.12,g,.85-.12,g)}),i(-.22,0,0,.22),i(0,.22,.22,0),i(.22,0,0,-.22),i(0,-.22,-.22,0),i(-.5,-.5,.57,.48);else{for(let c=0;c<4;c+=1)for(let u=0;u<13;u+=1){const p=u/13,m=(u+1)/13,d=-.9+p*1.8,g=-.9+m*1.8,v=(c-1.5)*.2+Math.sin(p*Math.PI*2.35+c*.85)*.21+Math.sin(p*Math.PI*5.1)*.045,_=(c-1.5)*.2+Math.sin(m*Math.PI*2.35+c*.85)*.21+Math.sin(m*Math.PI*5.1)*.045;i(d,v,g,_)}[-.62,0,.62].forEach((c,u)=>{const p=u===1?.05:-.22+u*.16;i(c-.08,p,c,p+.08),i(c,p+.08,c+.08,p),i(c+.08,p,c,p-.08),i(c,p-.08,c-.08,p)}),i(-1.02,-.64,-.62,-.64),i(-1.02,-.64,-1.02,-.28),i(1.02,.64,.62,.64),i(1.02,.64,1.02,.28)}return new pi().setFromPoints(e)};function HR(){const s=Ce.useRef(null),e=Ce.useRef(null),i=Ce.useRef(null),a=Ce.useRef(null),o=Ce.useRef(null),c=Ce.useRef(null),u=Ce.useRef(null),p=Ce.useRef(!1),m=Ce.useRef(!1),d=Ce.useRef(!1),g=Ce.useRef(!1),v=Ce.useRef(null),_=Ce.useRef(null),y=Ce.useRef(null),M=Ce.useRef(null),R=Ce.useRef(null),S=Ce.useRef("white"),[x,N]=Ce.useState(!1),[A,w]=Ce.useState("loading"),[F,L]=Ce.useState("hi"),[B,E]=Ce.useState("white"),[I,Y]=Ce.useState(!1),[k,X]=Ce.useState(!1),[ne,le]=Ce.useState(!1),[Q,C]=Ce.useState(!1),z=Ce.useRef(null),Z=Ce.useRef(null),H=Sc[B];Ce.useLayoutEffect(()=>{var ke,mt,ot;const G=z.current;if(!G)return;let ee=0;const he=()=>{let Ne=1/0,Le=-1/0;for(const ft of G.children)ft.offsetHeight&&(Ne=Math.min(Ne,ft.offsetTop),Le=Math.max(Le,ft.offsetTop+ft.offsetHeight));return Le>Ne?Le-Ne:0},Ue=()=>{ee=0;const Ne=window.getComputedStyle(G),Le=G.clientHeight-Number.parseFloat(Ne.paddingTop)-Number.parseFloat(Ne.paddingBottom);if(G.style.setProperty("--about-scale","1"),Le<=0||he()<=Le)return;let ft=AR,Wt=1;for(let It=0;It<7;It+=1){const tt=(ft+Wt)/2;G.style.setProperty("--about-scale",tt.toFixed(4)),he()<=Le?ft=tt:Wt=tt}G.style.setProperty("--about-scale",ft.toFixed(4))},Ze=()=>{ee||(ee=window.requestAnimationFrame(Ue))};return Ue(),window.addEventListener("resize",Ze),(mt=(ke=document.fonts)==null?void 0:ke.addEventListener)==null||mt.call(ke,"loadingdone",Ze),(ot=document.fonts)==null||ot.ready.then(Ze).catch(()=>{}),()=>{var Ne,Le;ee&&window.cancelAnimationFrame(ee),window.removeEventListener("resize",Ze),(Le=(Ne=document.fonts)==null?void 0:Ne.removeEventListener)==null||Le.call(Ne,"loadingdone",Ze)}},[]),Ce.useEffect(()=>{const G=window.setTimeout(()=>{L("comma")},I4),ee=window.setTimeout(()=>{L("complete")},F4);return()=>{window.clearTimeout(G),window.clearTimeout(ee)}},[]),Ce.useEffect(()=>{A==="home"&&Y(!0)},[A]);const K=()=>{p.current=!0,window.dispatchEvent(new Event("scroll"))},P=(G,ee)=>{const he=y.current;he&&(G.preventDefault(),N(!1),he[ee]())},O=G=>{const ee=v.current;if(ee){ee(Math.abs(G)>=tx?G*ex:G);return}window.scrollBy({top:G,behavior:"auto"})},ie=G=>{var he;const ee=(he=_.current)==null?void 0:he[G.phase];if(ee){ee(G);return}G.phase==="move"&&window.scrollBy({top:G.deltaY,behavior:"auto"})};Ce.useEffect(()=>{var Rl,Gc;const G=s.current,ee=e.current,he=Z.current,Ue=i.current,Ze=a.current,ke=o.current,mt=c.current,ot=u.current,Ne=M.current;if(!G||!ee||!Ue||!Ze||!ke||!mt||!ot||!Ne)return;const Le=new URLSearchParams(window.location.search).get("motionDebug"),ft=window.location.hash;let Wt=!0,It=!0,tt=()=>{};const nt=new iS,it=Sc[S.current],vt=new Gt(it.background);nt.background=vt,nt.fog=new Wm(it.background,5,30);const j=new ba(75,window.innerWidth/window.innerHeight,.1,1e3);j.position.z=5,j.position.y=-5.6;const at=new TA({antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1});let Ut=xR;const V=()=>{const re=Math.max(1,window.innerWidth*window.innerHeight);return Math.max(1,Math.min(window.devicePixelRatio||1,Ut,Math.sqrt(bR/re)))};at.setPixelRatio(V()),at.setSize(window.innerWidth,window.innerHeight),G.appendChild(at.domElement);let T=0;const se=re=>{if(document.visibilityState!=="visible"||re>.2||(re>SR?T+=1:T>0&&(T-=1),T<MR))return;T=0;const ve=yR.find(Ve=>Ve<Ut);ve===void 0||ve>=V()||(Ut=ve,at.setPixelRatio(V()),at.setSize(window.innerWidth,window.innerHeight),Wt=!0)},ue=new Wi,xe=new Wi;ue.add(xe),nt.add(ue),xe.visible=!1;let Ae=null;const Pe=new Wi;nt.add(Pe);const Me=[];for(let re=0;re<25;re++){const ve=Math.random()*.4+.1,Ve=new vl(ve,ve,ve),yt=new pS(Ve),qe=new Nc(yt,new no({color:it.foreground,opacity:.2,transparent:!0}));qe.position.set((Math.random()-.5)*20,(Math.random()-.5)*20,(Math.random()-.5)*20-5),qe.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),Pe.add(qe),qe.userData.fallSpeed=3.5+Math.random()*5.5,Me.push(qe)}const Se=new Wi,Ie=[];let Ke=731942;const ze=()=>(Ke=Ke*1664525+1013904223>>>0,Ke/4294967296);for(let re=0;re<46;re+=1){const ve=ze(),Ve=(.45+Math.pow(ze(),1.7)*4.8)*1.35,yt=new pi().setFromPoints([new ae(0,-Ve/2,0),new ae(0,Ve/2,0)]),qe=.08+ve*.34,At=new no({color:it.foreground,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),lt=new Ym(yt,At);lt.position.set((ze()-.5)*14,(ze()-.5)*20,-1.5-ve*10),lt.renderOrder=-10,lt.userData.baseOpacity=qe,lt.userData.fallSpeed=8+ve*18+ze()*7,Se.add(lt),Ie.push(lt)}Se.visible=!1,nt.add(Se);const Be=new Wi,ht=[],pt=[],Mt={contour:zp("contour"),survey:zp("survey"),route:zp("route")};Be.visible=!1,nt.add(Be);const $=re=>{const ve=new Wi,Ve=re.layer==="near"?3:1,yt=[];for(let qe=Ve-1;qe>=0;qe-=1){const At=qe===0?1:qe===1?.3:.12,lt=new no({color:it.foreground,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),gt=new Nc(Mt[re.kind],lt);gt.position.y=-qe*(re.layer==="near"?.22*jv:0),gt.scale.setScalar(1+qe*.035),gt.renderOrder=re.layer==="near"?1700-qe:700,gt.userData.opacityFactor=At,pt.push(lt),yt.push(gt),ve.add(gt)}ve.visible=!1,ve.userData={...re,lines:yt},ht.push(ve),Be.add(ve)};[{kind:"route",layer:"near",start:.16,duration:.72,side:1,lane:.82,zStart:-3.4,zEnd:3.05,scaleStart:.62,scaleEnd:1.02,opacity:.68,roll:-.26,rollTravel:.19},{kind:"survey",layer:"near",start:.78,duration:.7,side:-1,lane:.8,zStart:-3.8,zEnd:3.15,scaleStart:.66,scaleEnd:1.08,opacity:.76,roll:.22,rollTravel:-.22},{kind:"contour",layer:"near",start:1.42,duration:.68,side:1,lane:.82,zStart:-4.4,zEnd:3.25,scaleStart:.72,scaleEnd:1.16,opacity:.82,roll:-.2,rollTravel:.28},{kind:"route",layer:"near",start:2.04,duration:.62,side:-1,lane:.8,zStart:-3.6,zEnd:3.28,scaleStart:.74,scaleEnd:1.18,opacity:.78,roll:.18,rollTravel:-.25},{kind:"contour",layer:"near",start:2.58,duration:.58,side:-1,lane:.84,zStart:-4.8,zEnd:3.36,scaleStart:.78,scaleEnd:1.28,opacity:.9,roll:.16,rollTravel:-.32},{kind:"survey",layer:"near",start:3.04,duration:.56,side:1,lane:.82,zStart:-4.2,zEnd:3.38,scaleStart:.78,scaleEnd:1.24,opacity:.88,roll:-.22,rollTravel:.31}].forEach($);for(let re=0;re<18;re+=1){const ve=re%2===0?-1:1;$({kind:["route","contour","survey"][re%3],layer:"mid",start:.08+re*.19,duration:.9+re%4*.08,side:ve,lane:.58+re%5*.055,zStart:-11-re%4*1.2,zEnd:-2.5-re%3*.7,scaleStart:.38+re%3*.07,scaleEnd:.7+re%4*.05,opacity:.26+re%4*.045,roll:ve*(.08+re%5*.055),rollTravel:-ve*(.09+re%3*.04)})}const Fe=(re,ve,Ve)=>{const yt=je.degToRad(j.fov*.5),qe=j.aspect<.8?.72:1;let At=0;ht.forEach(lt=>{const{start:gt,duration:sn,side:zt,lane:wt,zStart:On,zEnd:ri,scaleStart:Vn,scaleEnd:En,opacity:Bt,roll:ln,rollTravel:wn,layer:Vt,lines:jn}=lt.userData,Dt=(re-gt)/sn;if(Dt<=0||Dt>=1||ve<=.001){lt.visible=!1;return}At+=1,lt.visible=!0;const vn=Dt*(je.lerp(.78,1,Ve)+Dt*je.lerp(.22,0,Ve)),kn=je.lerp(On,ri,vn),In=Math.max(.25,j.position.z-kn),Ti=Math.tan(yt)*In,Zn=Ti*j.aspect,gi=je.lerp(-1.28,1.3,vn)*jv,Ln=Math.sin(Dt*Math.PI)*Zn*(Vt==="near"?.025:.045),fn=pn(0,Vt==="near"?.1:.16,Dt),Kn=1-pn(Vt==="near"?.74:.68,1,Dt),Ni=Bt*fn*Kn*ve,ka=je.lerp(Vn,En,vn)*qe;lt.position.set(zt*Zn*wt-zt*Ln,j.position.y+gi*Ti,kn),lt.rotation.set(zt*.06*Math.sin(Dt*Math.PI),-zt*.1*Math.sin(Dt*Math.PI),ln+wn*vn),lt.scale.setScalar(ka),jn.forEach(ca=>{ca.material.opacity=Ni*ca.userData.opacityFactor})}),Be.visible=At>0},Ee=document.createElement("canvas");Ee.width=4096,Ee.height=256;const Oe=Ee.getContext("2d");Oe.clearRect(0,0,Ee.width,Ee.height);const We=re=>{const{width:ve,height:Ve}=Ee,yt=ve/yf;Oe.clearRect(0,0,ve,Ve),Oe.fillStyle=re,Oe.textAlign="center",Oe.textBaseline="middle",Oe.font=`bold ${Ip}px ${rx}`;const qe=Oe.measureText(xf).width,At=Math.min(Ip,Math.floor(Ip*dR*yt/qe));Oe.font=`bold ${At}px ${rx}`;for(let lt=-yf;lt<=yf;lt+=1){const gt=ve/2+lt*yt;Oe.fillText(xf,gt,Ve/2),Oe.fillText("·",gt+yt/2,Ve/2)}},De=Math.PI*2/yf,rt=re=>Math.round(re/De)*De;We(it.foreground);const Ye=new Q_(Ee);Ye.wrapS=$s,Ye.wrapT=$s,Ye.repeat.set(-1,1),Ye.offset.x=1,Ye.minFilter=ni,Ye.magFilter=ni;const gn=new If(8,8,3,64,1,!0),Yt=new Ac({map:Ye,transparent:!0,side:Sa,depthWrite:!1}),ii=new Fi(gn,Yt),An=document.createElement("canvas");An.width=4096,An.height=512;const Un=An.getContext("2d"),xs=new Path2D(YA),Pr=2,tr=An.width/Pr,Si={x:46,y:42,width:523,height:497},Sn=360/Si.height,ai=Si.width*Sn,Mi=(An.height-Si.height*Sn)/2-Si.y*Sn,za=(re,ve)=>{Un.clearRect(0,0,An.width,An.height),Un.strokeStyle=`rgba(${ve}, 0.18)`,Un.lineWidth=4,Un.beginPath(),Un.moveTo(0,66),Un.lineTo(An.width,66),Un.moveTo(0,An.height-66),Un.lineTo(An.width,An.height-66),Un.stroke(),Un.fillStyle=re,Un.globalAlpha=.92;for(let Ve=0;Ve<Pr;Ve+=1){const yt=Ve*tr+(tr-ai)/2-Si.x*Sn;Un.save(),Un.translate(yt,Mi),Un.scale(Sn,Sn),Un.fill(xs,"evenodd"),Un.restore()}Un.globalAlpha=1};za(it.foreground,it.foregroundRgb);const ys=()=>{const re=new Q_(An);return re.wrapS=$s,re.wrapT=$s,re.repeat.set(-6,1),re.offset.x=1,re.minFilter=ni,re.magFilter=ni,re},Ta=ys(),Zi=ys(),zi=new If(8.04,8.04,1.05,96,1,!0),Li=new Ac({map:Ta,transparent:!0,side:Sa,depthWrite:!1}),Ei=new Ac({map:Zi,transparent:!0,side:Sa,depthWrite:!1}),sa=new Fi(zi,Li),Ba=new Fi(zi,Ei);sa.position.y=2.05,Ba.position.y=-2.05;const cn=new Wi;cn.add(ii,sa,Ba),cn.position.z=-3,cn.visible=!1,nt.add(cn);const Rn=Array.from({length:ox},(re,ve)=>{const Ve=Yt.clone(),yt=Li.clone(),qe=Ei.clone();Ve.opacity=0,yt.opacity=0,qe.opacity=0;const At=new Fi(gn,Ve),lt=new Fi(zi,yt),gt=new Fi(zi,qe);lt.position.y=2.05,gt.position.y=-2.05;const sn=new Wi;return sn.add(At,lt,gt),sn.position.z=-3,sn.visible=!1,nt.add(sn),{index:ve,group:sn,textMesh:At,topMesh:lt,bottomMesh:gt,materials:[Ve,yt,qe]}}),nr=re=>{nt.background.set(re.background),nt.fog.color.set(re.background),Me.forEach(ve=>{ve.material.color.set(re.foreground)}),Ie.forEach(ve=>{ve.material.color.set(re.foreground)}),pt.forEach(ve=>{ve.color.set(re.foreground)}),Ae==null||Ae.setColor(re.foreground,re.accent),We(re.foreground),Ye.needsUpdate=!0,za(re.foreground,re.foregroundRgb),Ta.needsUpdate=!0,Zi.needsUpdate=!0,Wt=!0,It=!0,tt()};R.current=nr,nr(it),Promise.all([(Rl=document.fonts)==null?void 0:Rl.load('bold 110px "Inter"',xf),(Gc=document.fonts)==null?void 0:Gc.load('bold 110px "Noto Sans SC"',xf)]).then(()=>{He||nr(Sc[S.current])}).catch(()=>{});const D=()=>{document.body.scrollHeight-window.innerHeight,Wt=!0,It=!0,tt()};window.addEventListener("scroll",D),D();let te=0,me=0,fe=0,de=0,He=!1,$e=performance.now(),Ge=!1,et=null,Xe=!1,dt=0,Tt=null,ct=1,Kt=Number.NaN,un=0,nn=0;const an=performance.now(),xt=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Je=document.body.style.overflow;document.body.style.overflow="hidden",window.scrollTo(0,0);let _n=0,Et=0,rn=!1,ci=nx,mi=0;const Yn=()=>Math.max(0,document.documentElement.scrollHeight-window.innerHeight),Pt=()=>{rn=!1,mi&&(window.cancelAnimationFrame(mi),mi=0)},Mn=re=>{if(!re)return;if(!Xe||xt){window.scrollBy({top:re,behavior:"auto"});return}const ve=rn?_n:window.scrollY;rn||(Et=window.scrollY),ci=nx,_n=Math.min(Yn(),Math.max(0,ve+re)),rn=!0,tt()};v.current=Mn;let Gn=null;_.current={start:()=>{Pt(),Gn=window.scrollY},move:({deltaY:re})=>{rn&&Pt(),(Gn===null||Math.abs(Gn-window.scrollY)>2)&&(Gn=window.scrollY),Gn=Math.min(Yn(),Math.max(0,Gn+re)),window.scrollTo(0,Gn)},end:({velocityY:re=0})=>{const ve=Gn??window.scrollY;if(Gn=null,!Xe||Math.abs(re)<lR)return;const Ve=window.innerHeight*cR,yt=Math.max(-Ve,Math.min(Ve,re*(1e3/ix)));Et=ve,_n=Math.min(Yn(),Math.max(0,ve+yt)),ci=ix,rn=!0,tt()}};const qt=(re,ve=window.scrollY)=>{const Ve=Math.min(Yn(),Math.max(0,re)),yt=Math.min(Yn(),Math.max(0,ve));if(!Xe||xt){window.scrollTo({top:Ve,behavior:"auto"});return}if(Pt(),window.scrollTo(0,yt),Et=yt,_n=Ve,Math.abs(Ve-yt)<=ax){window.scrollTo(0,Ve);return}ci=oR,tt(),mi=window.requestAnimationFrame(()=>{mi=0,Et=window.scrollY,rn=!0,tt()})};y.current={home:()=>qt(0,0),about:()=>qt(window.innerHeight*fR,window.innerHeight*uR),builders:()=>{const re=Math.ceil(ke.getBoundingClientRect().top+window.scrollY);qt(re,re-window.innerHeight)},partners:()=>{const re=document.getElementById("partners"),ve=Math.ceil(re.getBoundingClientRect().top+window.scrollY);qt(ve,ve-window.innerHeight)},shelf:()=>{const re=Ze.getBoundingClientRect(),ve=re.top+window.scrollY;qt(Math.ceil(re.bottom+window.scrollY-window.innerHeight*Op),Math.floor(ve-window.innerHeight*Qv))}};const Ki=re=>{if(!Xe||xt||re.ctrlKey||re.metaKey||re.defaultPrevented)return;const ve=re.deltaMode===1?sR:re.deltaMode===2?window.innerHeight:1,Ve=re.deltaY*ve;Ve&&(re.preventDefault(),Mn(Math.abs(Ve)>=tx?Ve*ex:Ve))};window.addEventListener("wheel",Ki,{passive:!1}),window.addEventListener("pointerdown",Pt),window.addEventListener("touchstart",Pt,{passive:!0}),window.addEventListener("keydown",Pt);const Aa=()=>Math.min(1,Math.max(.6,window.innerWidth/window.innerHeight*1.35));let wa=Aa();ue.scale.setScalar(wa);const Ra=Ue.querySelector(".project-gallery__grid"),ir=Array.from(Ue.querySelectorAll(".project-gallery__tile"));let oo=0,ar=0,Ha=0,bs=0,Ss=0,yl=-1,rr="";const oa=()=>{const re=Ze.getBoundingClientRect();Ha=re.top+window.scrollY,bs=re.height,Ss=ke.getBoundingClientRect().top+window.scrollY,rr=""};oa();const Ms=Array.from(Ne.querySelectorAll("[data-header-contrast-target]")),Es=ir.slice(0,ul*2),la=document.querySelector(".mobile-menu"),Ts=document.createElement("canvas"),Ga=Ts.getContext("2d",{willReadFrequently:!0}),sr=new Ia(1,1,{depthBuffer:!1,stencilBuffer:!1});let As=new Uint8Array(4),Or=null,lo=!1,ui=!1,Va=0;const co=re=>{var Ve;const ve=(Ve=re.match(/[\d.]+/g))==null?void 0:Ve.map(Number);return!ve||ve.length<3?null:{red:ve[0],green:ve[1],blue:ve[2],alpha:ve[3]??1}},Ir=()=>{Ms.forEach(re=>{re.style.removeProperty("--header-live-color"),re.style.removeProperty("--header-live-edge"),delete re.dataset.headerPixelSurface,delete re.dataset.headerBlueRatio})},Oc=(re,ve,Ve,yt,qe=0,At=1)=>{const lt=co(Ve);if(!lt||yt<=0||ve.width<=0||ve.height<=0)return;const gt=Math.min(qe,ve.width/2,ve.height/2);re.save(),re.scale(1/At,1/At),re.globalAlpha=yt*lt.alpha,re.fillStyle=`rgb(${lt.red}, ${lt.green}, ${lt.blue})`,re.beginPath(),re.moveTo(ve.left+gt,ve.top),re.lineTo(ve.right-gt,ve.top),re.lineTo(ve.right,ve.top+gt),re.lineTo(ve.right,ve.bottom-gt),re.lineTo(ve.right-gt,ve.bottom),re.lineTo(ve.left+gt,ve.bottom),re.lineTo(ve.left,ve.bottom-gt),re.lineTo(ve.left,ve.top+gt),re.closePath(),re.fill(),re.restore()},bl=()=>{if(!Ga||ui||!It||lo||Ms.length===0||me<Va)return;Va=me+_R,It=!1;const re=vR,ve=window.innerWidth,Ve=window.innerHeight,yt=Ms.map(Bt=>{const ln=Bt.getBoundingClientRect();return{target:Bt,left:Math.max(0,ln.left),right:Math.min(ve,ln.right),top:Math.max(0,ln.top),bottom:Math.min(Ve,ln.bottom)}}),qe=Math.min(...yt.map(({top:Bt})=>Bt)),At=Math.max(...yt.map(({bottom:Bt})=>Bt));if(!(ve>=1)||!(Ve>=1)||!(At>qe)||at.domElement.width<1||at.domElement.height<1)return;const lt=Math.max(1,Math.ceil(ve/re)),gt=Math.max(1,Math.ceil(At/re)),sn=yt.map(Bt=>({target:Bt.target,left:Math.max(0,Math.floor(Bt.left/re)),right:Math.min(lt,Math.ceil(Bt.right/re)),top:Math.max(0,Math.floor(Bt.top/re)),bottom:Math.min(gt,Math.ceil(Bt.bottom/re))})),zt=window.getComputedStyle(Ue),wt=zt.visibility==="hidden"?0:Number.parseFloat(zt.opacity),On=[];if(wt>0){const Bt=Math.min(10,Math.max(3,ve*.0055));Es.forEach(ln=>{const wn=ln.getBoundingClientRect();if(wn.bottom<=qe||wn.top>=At)return;const Vt=window.getComputedStyle(ln),jn=Number.parseFloat(Vt.opacity),Dt=Math.min(wn.width/Math.max(1,ln.offsetWidth),wn.height/Math.max(1,ln.offsetHeight));On.push({rect:wn,color:Vt.backgroundColor,opacity:wt*jn,corner:Bt*Dt})})}let ri=null;if(la){const Bt=la.getBoundingClientRect();if(Bt.bottom>qe&&Bt.top<At){const ln=window.getComputedStyle(la);ri={rect:Bt,color:ln.backgroundColor,opacity:Number.parseFloat(ln.opacity)}}}(sr.width!==lt||sr.height!==gt)&&(sr.setSize(lt,gt),As=new Uint8Array(lt*gt*4),Or=new ImageData(lt,gt),Ts.width=lt,Ts.height=gt),j.setViewOffset(ve,Ve,0,0,ve,At),at.setRenderTarget(sr),at.render(nt,j),at.setRenderTarget(null),j.clearViewOffset(),lo=!0;const Vn=As,En=Or;at.readRenderTargetPixelsAsync(sr,0,0,lt,gt,Vn).then(()=>{if(He||En!==Or)return;const Bt=lt*4,ln=En.data;for(let Vt=0;Vt<gt;Vt+=1){const jn=(gt-1-Vt)*Bt;ln.set(Vn.subarray(jn,jn+Bt),Vt*Bt)}Ga.putImageData(En,0,0),On.forEach(Vt=>{Oc(Ga,Vt.rect,Vt.color,Vt.opacity,Vt.corner,re)}),ri&&Oc(Ga,ri.rect,ri.color,ri.opacity,0,re);const wn=Ga.getImageData(0,0,lt,gt).data;sn.forEach(({target:Vt,left:jn,right:Dt,top:vn,bottom:kn})=>{let In=0,Ti=0;for(let Kn=vn;Kn<kn;Kn+=1)for(let Ni=jn;Ni<Dt;Ni+=1){const ka=(Kn*lt+Ni)*4,ca=wn[ka],Fr=wn[ka+1],lr=wn[ka+2],Cl=ca**2+(Fr-51)**2+(lr-255)**2,Dl=(ca-255)**2+(Fr-255)**2+(lr-255)**2;In+=+(Cl<=Dl),Ti+=1}if(Ti===0)return;const Zn=In/Ti,gi=Vt.dataset.headerPixelSurface,Ln=Zn>=.56?"blue":Zn<=.44?"white":gi||(Zn>=.5?"blue":"white"),fn=Zn.toFixed(3);Vt.dataset.headerBlueRatio!==fn&&(Vt.dataset.headerBlueRatio=fn),gi!==Ln&&(Vt.dataset.headerPixelSurface=Ln,Vt.style.setProperty("--header-live-color",Ln==="blue"?"#ffffff":"#0033ff"),Vt.style.setProperty("--header-live-edge",Ln==="blue"?"#0033ff":"#ffffff"))})}).catch(Bt=>{ui||(ui=!0,Ir(),console.error("Unable to sample live header contrast.",Bt))}).finally(()=>{lo=!1,It&&tt()})},uo=new WeakMap,Pn=(re,ve,Ve)=>{const yt=String(Ve);let qe=uo.get(re);qe||(qe=new Map,uo.set(re,qe)),qe.get(ve)!==yt&&(qe.set(ve,yt),re.style.setProperty(ve,yt))},or=(re,ve,Ve)=>{re.getAttribute(ve)!==Ve&&re.setAttribute(ve,Ve)},qn=(re,ve,Ve)=>{re.hasAttribute(ve)!==Ve&&(Ve?re.setAttribute(ve,""):re.removeAttribute(ve))},Qi=(re,ve)=>{Pn(ee,re,ve)},fi=(re,ve)=>{Pn(Ue,re,ve)},fo=Array.from(ee.querySelectorAll("[data-about-beat]")).sort((re,ve)=>Number(re.dataset.aboutBeat)-Number(ve.dataset.aboutBeat)),Sl=Array.from(ee.querySelectorAll("[data-about-tick]")),Ic=window.matchMedia("(max-width: 767px), (max-height: 560px)");let Ml=Ic.matches,ho=0;const Fc=()=>{Ml=Ic.matches;const re=he?he.offsetHeight/Math.max(1,window.innerHeight):Bf;ho=Math.max(0,re-Bf)};Fc();const Zf=(re,ve,Ve)=>{Pn(re,"--beat-opacity",ve.toFixed(4)),Pn(re,"--beat-y",`${Ve.toFixed(2)}px`),qn(re,"data-beat-visible",ve>.001)},El=re=>{const ve=(Ln,fn)=>xt?+(re>=fn):pn(Ln,fn,re),Ve=ho,yt=ve(1.36+Ve,1.64+Ve),qe=ve(.46,.54),At=ve(1.56+Ve,1.68+Ve),lt=ve(.5,.62),gt=ve(.76,.96),sn=ve(.88,1.08),zt=qe*(1-At),wt=je.smoothstep(yt,.18,.82),On=lt*(1-wt),ri=Xi(ve(.46,1.34)),Vn=Xi(gt);Qi("--copy-shell-opacity",zt.toFixed(4)),Qi("--copy-photo-scale",je.lerp(1.09,1,ri).toFixed(4)),Qi("--copy-question-opacity",On.toFixed(4)),Qi("--copy-question-clip",`${je.lerp(100,0,lt)}%`),Qi("--copy-head-dock",Vn.toFixed(4)),Qi("--copy-head-y",`${(je.lerp(34,0,Xi(lt))+je.lerp(0,-34,wt)).toFixed(2)}px`),Qi("--copy-head-scale",(je.lerp(1.1,1,Vn)*je.lerp(1,.94,wt)).toFixed(4)),Qi("--copy-eyebrow-opacity",(lt*(1-wt)).toFixed(4)),Qi("--copy-rule-scale",Vn.toFixed(4));const En=On>.02;qn(ee,"data-question-active",En),g.current!==En&&(g.current=En,C(En));const Bt=je.smoothstep(yt,.18,.72),ln=sn*(1-Bt),wn=je.lerp(34,0,Xi(sn))+je.lerp(0,-24,Bt);Qi("--copy-body-opacity",ln.toFixed(4)),Qi("--copy-body-y",`${wn.toFixed(2)}px`);const Vt=1.08,jn=1.36+Ve,Dt=fo.length,vn=(jn-Vt)/Dt,kn=vn*UR,In=Ln=>Vt+Ln*vn,Ti=fo.map((Ln,fn)=>{if(fn===0)return sn;if(Ml)return ve(In(fn),In(fn)+kn/2);const Kn=.9+fn*.06;return ve(Kn,Kn+.12)}),Zn=fo.map((Ln,fn)=>Ml&&fn<Dt-1?ve(In(fn+1)-kn/2,In(fn+1)):0);let gi=0;fo.forEach((Ln,fn)=>{const Kn=Ti[fn],Ni=Zn[fn];Kn>=.5&&Ni<.5&&(gi=fn),Zf(Ln,Kn*(1-Ni)*(1-Bt),je.lerp(26,0,Xi(Kn))-22*Xi(Ni)+je.lerp(0,-24,Bt))}),Sl.forEach(Ln=>{const fn=Number(Ln.dataset.aboutTick);qn(Ln,"data-current",gi===fn),qn(Ln,"data-done",gi>fn)}),zt>.001?(qn(ee,"data-active",!0),or(ee,"aria-hidden","false")):(qn(ee,"data-active",!1),or(ee,"aria-hidden","true"))};El(0);let zc=ir.map((re,ve)=>lx(ve,ul,Dm).revealStart);const Bc=()=>{const re=ir[0];if(!re)return;const ve=window.getComputedStyle(Ra),Ve=Math.max(1,Number.parseInt(ve.getPropertyValue("--grid-columns"),10)||ul),yt=Math.max(1,Number.parseInt(ve.getPropertyValue("--grid-core-columns"),10)||Dm);zc=ir.map((sn,zt)=>{const wt=lx(zt,Ve,yt);return Pn(sn,"--tile-edge-fade",wt.edgeFade.toFixed(3)),wt.revealStart});const qe=re.offsetWidth,At=re.offsetHeight;if(!(qe>0)||!(At>0))return;const lt=Math.max(qe,At*$v),gt=lt/$v;fi("--wall-cell-w",`${lt.toFixed(2)}px`),fi("--wall-cell-h",`${gt.toFixed(2)}px`),fi("--wall-inset-x",`${((qe-lt)/2).toFixed(2)}px`),fi("--wall-inset-y",`${((At-gt)/2).toFixed(2)}px`)},Tl=(re=!1)=>{var Ll;const ve=Math.max(1,window.innerHeight),Ve=window.scrollY,yt=[Ve,ve,Ha,bs,Ss,xt?1:0,p.current?1:0].join("|");if(!re&&yt===rr)return;rr=yt;const qe=Ha-Ve,At=qe+bs,lt=Ss-Ve,gt=Rc(1-lt/ve),sn=xt?+(gt>=.72):pn(0,.68,gt),zt=xt?+(gt>=.72):pn(.28,.68,gt),wt=xt?+(gt>=.72):pn(.72,1,gt),On=ve*Qv,ri=Math.max(ve,bs-ve+On),Vn=Rc((On-qe)/ri),En=(ua,Cs)=>xt?+(Vn>=Cs):pn(ua,Cs,Vn),Bt=En(0,q4),ln=En(j4,Z4),wn=En(K4,Q4),Vt=En(eR,tR),jn=En(J4,$4),Dt=xt?+(At<=ve*Jv):1-pn(ve*Jv,ve*aR,At),vn=p.current?xt?+(At<=ve*iR):1-pn(ve*Op,ve*nR,At):0,kn=vn>.985&&sn<.015,In=Rc(-lt/ve),Ti=zt>.001&&In<1,Zn=wt>.9&&In<.5,gi=Bt*(1-Dt),Ln=Xi(Vt),fn=wn*(1-jn)*(1-Dt);oo=Vt,ar=vn,Pn(mt,"--legacy-opacity",(1-vn).toFixed(4)),Pn(ot,"--shelf-reveal-opacity",(zt>=1?0:vn).toFixed(4)),Pn(ot,"--shelf-cue-opacity",(pn(.85,1,vn)*(1-pn(0,.12,sn))).toFixed(4));const Kn=ve*Op-At,Ni=lt-ve,ka=Kn<=0?0:Ni<=0?1:Kn/(Kn+Ni);Pn(ot,"--shelf-hold-progress",ka.toFixed(4));const ca=Number(sn.toFixed(4));if(p.current&&ca!==yl){const ua=(Ll=ot.querySelector("iframe"))==null?void 0:Ll.contentWindow;ua&&(ua.postMessage({type:"shelf-builders-transition",progress:ca},window.location.origin),yl=ca)}Pn(ke,"--builders-opacity",zt.toFixed(4)),Pn(ke,"--builders-entry",wt.toFixed(4)),Pn(ke,"--builders-whiteout",zt.toFixed(4)),Pn(ke,"--builders-exit",In.toFixed(4)),qn(ke,"data-visible",Ti),qn(ke,"data-interactive",Zn),qn(ke,"data-transitioning",Ti&&wt<.999),qn(ke,"inert",!Zn),or(ke,"aria-hidden",String(!Zn)),Pn(Ne,"--header-builders-blend",zt.toFixed(4)),Pn(Ne,"--header-shelf-blend",vn.toFixed(4)),qn(Ne,"data-builders-active",zt>=.999),qn(Ne,"data-shelf-visible",vn>=.999&&zt<.999),Pn(mt,"--legacy-chrome-opacity",(1-pn(.02,.38,vn)).toFixed(4)),qn(mt,"data-fading",vn>.001&&vn<.999),m.current!==kn&&(m.current=kn,X(kn));const Fr=vn>.001&&zt<1;qn(mt,"data-hidden",vn>=.999),d.current!==Fr&&(d.current=Fr,le(Fr)),fi("--scene-progress",Vn.toFixed(4)),fi("--gallery-opacity",gi.toFixed(4)),fi("--floor-progress",Vt.toFixed(4));const lr=Ln,Cl=`${je.lerp(0,72,lr).toFixed(2)}deg`,Dl=`${je.lerp(0,16,lr).toFixed(2)}vh`,Qf=`${je.lerp(0,-180,lr).toFixed(2)}px`,Ui=je.lerp(1,.94,lr).toFixed(4);fi("--floor-tilt",Cl),fi("--floor-y",Dl),fi("--floor-z",Qf),fi("--floor-scale",Ui),fi("--gallery-title-opacity",fn.toFixed(4)),fi("--gallery-title-scale",(je.lerp(.6,.72,Xi(wn))*je.lerp(1,.68,jn)).toFixed(4)),fi("--gallery-title-y",`${(je.lerp(42,0,Xi(wn))+je.lerp(0,-210,jn)).toFixed(2)}px`),fi("--gallery-title-z",`${je.lerp(150,-240,jn).toFixed(2)}px`);const ws=Math.min(fy,ln),Rs=je.lerp(ws,1,Ln);ir.forEach((ua,Cs)=>{const Ds=zc[Cs],Jf=xt?+(Rs>=Ds):pn(Ds,Math.min(1,Ds+.24),Rs);Pn(ua,"--tile-progress",Jf.toFixed(4))}),qn(Ue,"data-active",gi>.001),qn(Ue,"data-tiles-moving",Rs>.001&&Rs<.9999),qn(Ue,"data-moving",[ln,wn,Vt,jn,Dt].some(ua=>ua>.001&&ua<.999)),or(Ue,"aria-hidden",gi>.02&&wn>.02?"false":"true"),It=!0};Bc(),Tl();const Al=()=>{var re,ve,Ve;Xe||He||(Xe=!0,Ae==null||Ae.setGrowthProgress(1),j.position.y=0,Se.visible=!1,Be.visible=!1,cn.visible=!Le,Pe.visible=!Le,cn.position.set(0,0,-3),cn.rotation.x=0,cn.scale.setScalar(1),Yt.opacity=1,Li.opacity=1,Ei.opacity=1,Rn.forEach(({group:yt,materials:qe})=>{yt.visible=!1,qe.forEach(At=>{At.opacity=0})}),dt=rt(ii.rotation.y),ii.rotation.y=dt,ct=Ta.offset.x,window.scrollTo(0,0),_n=0,Et=0,rn=!1,fi("--wall-photo",`url("${rR}")`),document.body.style.overflow=Je,w("home"),ft==="#builders"?(re=y.current)==null||re.builders():ft==="#partners"?(ve=y.current)==null||ve.partners():ft==="#hackathons"&&((Ve=y.current)==null||Ve.shelf()))},wl=()=>{if(!(et!==null||Xe||He)){if(Ae==null||Ae.setGrowthProgress(0),xe.visible=!!Ae,xt){Al();return}et=me,j.position.y=-5.6,Se.visible=!0,Be.visible=!0,w("falling")}},Kf=re=>{de=0;const ve=Math.max(0,(re-$e)/1e3),Ve=Math.min(ve,.05);if($e=re,me+=Ve,te+=Ve*sx,Le==="motion"&&(un+=Ve,nn+=1,un>=2&&(at.domElement.dataset.motionStats=JSON.stringify({fps:nn/un,drawCalls:at.info.render.calls,lineSegments:at.info.render.lines}),un=0,nn=0)),!Xe&&window.scrollY!==0&&window.scrollTo(0,0),rn){_n=Math.min(Yn(),Math.max(0,_n));const qe=_n-Et;Math.abs(qe)<=ax?(window.scrollTo(0,_n),Et=_n,rn=!1):(Et=_n-qe*Math.exp(-ci*Ve),window.scrollTo(0,Et))}if(et===null&&Ge&&(performance.now()-an)/1e3>=z4&&wl(),et!==null&&!Xe){const qe=me-et,At=Xi(qe/.72),lt=Xi(qe/3.1),gt=pn(3.45,4.35,qe),sn=pn(.02,.28,qe)*(1-pn(3.45,4.32,qe));j.position.y=je.lerp(-5.6,0,At),fe+=Ve*je.lerp(1.75,1,gt),Ae==null||Ae.updateWind(fe),Ae==null||Ae.updateMotion(xt?0:fe,xt?0:1),Ae==null||Ae.setGrowthProgress(pn(0,B4,qe)),Se.visible=sn>.01,Ie.forEach(wt=>{const On=wt.userData.fallSpeed*H4*(.55+lt*1.25);wt.position.y+=Ve*On*(1-gt*.88),wt.position.y>11&&(wt.position.y=-11-ze()*5,wt.position.x=(ze()-.5)*14),wt.material.opacity=wt.userData.baseOpacity*sn}),Fe(qe,sn,lt),Pe.position.y=0,Pe.rotation.y=-te*.08,Me.forEach(wt=>{wt.position.y+=Ve*wt.userData.fallSpeed*G4*(.5+lt*1.55)*(1-gt),wt.position.y>10&&(wt.position.y=-10-ze()*5,wt.position.x=(ze()-.5)*20),wt.rotation.x+=.012,wt.rotation.y+=.014});const zt=pn(2.65,4.12,qe);if(zt>0){const wt=Xi(zt);if(Tt===null){const En=-(te+sx*Math.max(0,Cm-qe))*.15;Tt=rt(En)-En}const On=pn(.02,.38,zt),ri=je.lerp(.16,1,wt);cn.visible=!0,cn.position.y=je.lerp(-8.5,0,wt),cn.position.z=5-7.85*ri,cn.rotation.x=0,cn.scale.setScalar(ri),Yt.opacity=On,Li.opacity=On,Ei.opacity=On,ii.rotation.y=-te*.15-(1-wt)*1.4+Tt*wt,Ta.offset.x=1+te*.14+(1-wt)*.16,Zi.offset.x=1+te*.14+(1-wt)*.16}else cn.visible=!1;qe>=Cm&&Al()}else if(Xe){fe+=Ve;const qe=window.scrollY/Math.max(1,window.innerHeight),At=pn(.08,V4,qe);At<.999&&(Ae==null||Ae.updateWind(fe),Ae==null||Ae.updateMotion(xt?0:fe,xt?0:1)),(At>0&&At<1||At!==Kt)&&(Ae==null||Ae.setDisintegrationProgress(At)),Kt=At,xe.visible=!!Ae&&At<.999,El(qe),Tl();const lt=W4+ho,gt=Y4+ho,sn=xt?+(qe>=gt):pn(lt,gt,qe),zt=1-pn(.16,.72,oo);j.position.z=je.lerp(5,18,Xi(sn)),Pe.visible=!Le&&zt>.001,Pe.visible&&(Pe.rotation.y=-te*.05,Pe.position.y=Math.min(1,qe/lt)*15,Me.forEach(Dt=>{Dt.rotation.x+=.005,Dt.rotation.y+=.005,Dt.material.opacity=.2*zt})),ii.rotation.y=dt,Ta.offset.x=ct,Zi.offset.x=ct;const wt=xt?+(qe>=Zv):pn(k4,Zv,qe),On=xt?+(qe>=Kv):pn(X4,Kv,qe),ri=pn(0,.18,On),Vn=pn(.18,1,On),En=je.lerp(0,Math.PI/2.2,wt),Bt=je.lerp(-3,12,wt),ln=je.lerp(1,1.2,wt);cn.rotation.x=En,cn.position.y=-8.5*ri+8.5*Vn,cn.position.z=je.lerp(Bt,-3,Vn);const wn=je.lerp(ln,1.08,Vn);cn.scale.set(wn,wn,wn);const Vt=je.lerp(1,.24,pn(0,.65,Vn))*zt;Yt.opacity=Vt,Li.opacity=Vt,Ei.opacity=Vt,cn.visible=!Le&&zt>.001;const jn=xt?+(qe>=gt):pn(lt+.08,gt+.3,qe);Rn.forEach(Dt=>{const vn=Dt.index*.075,kn=pn(vn,Math.min(1,vn+.42),jn),In=(Dt.index+1)*hR*Xi(kn);Dt.group.visible=!Le&&kn>.001&&zt>.001,Dt.group.position.set(0,In*Math.cos(En),-3+In*Math.sin(En)),Dt.group.rotation.x=En,Dt.group.scale.setScalar(wn);const Ti=Dt.index*.26;Dt.textMesh.rotation.y=dt+Ti-sn*(.28+Dt.index*.045),Dt.topMesh.rotation.y=-Ti*.7+sn*(.2+Dt.index*.025),Dt.bottomMesh.rotation.y=Dt.topMesh.rotation.y;const Zn=je.lerp(.2,.08,Dt.index/Math.max(1,ox-1))*kn*zt;Dt.materials.forEach(gi=>{gi.opacity=Zn})})}const yt=!Xe||xe.visible||Pe.visible||cn.visible||Se.visible||Be.visible||Rn.some(({group:qe})=>qe.visible);yt&&(It=!0,se(ve)),ar>=.999?(Wt=!0,It=!1):((Wt||yt)&&(at.render(nt,j),Wt=!1),bl()),(yt||It||rn)&&tt()};tt=()=>{He||de!==0||(de=requestAnimationFrame(Kf))},kw().then(re=>{if(He){re.dispose();return}Ae=re,xe.add(re.group),nr(Sc[S.current]),Ge=!0,Le&&(re.setGrowthProgress(1),xe.visible=!0,Al(),Le!=="motion"&&re.setMotionDebug(Le))}).catch(re=>{console.error("Unable to build the falling line-art figure.",re),Ge=!0}),tt();const Hc=()=>{j.aspect=window.innerWidth/window.innerHeight,j.updateProjectionMatrix(),at.setPixelRatio(V()),at.setSize(window.innerWidth,window.innerHeight),wa=Aa(),ue.scale.setScalar(wa),Fc(),oa(),Bc(),D(),Tl(!0)};return window.addEventListener("resize",Hc),()=>{He=!0,window.removeEventListener("resize",Hc),window.removeEventListener("scroll",D),window.removeEventListener("wheel",Ki),window.removeEventListener("pointerdown",Pt),window.removeEventListener("touchstart",Pt),window.removeEventListener("keydown",Pt),Pt(),v.current=null,_.current=null,y.current=null,cancelAnimationFrame(de),document.body.style.overflow=Je,Ir(),G&&at.domElement&&G.removeChild(at.domElement),Ae==null||Ae.dispose(),gn.dispose(),Yt.dispose(),Ye.dispose(),zi.dispose(),Li.dispose(),Ei.dispose(),Rn.forEach(({group:re,materials:ve})=>{nt.remove(re),ve.forEach(Ve=>Ve.dispose())}),Ta.dispose(),Zi.dispose(),Ie.forEach(re=>{re.geometry.dispose(),re.material.dispose()}),Object.values(Mt).forEach(re=>{re.dispose()}),pt.forEach(re=>{re.dispose()}),R.current=null,sr.dispose(),at.dispose()}},[]),Ce.useEffect(()=>{var ee;S.current=B;const G=document.documentElement.style;G.setProperty("--theme-background",H.background),G.setProperty("--theme-background-rgb",H.backgroundRgb),G.setProperty("--theme-foreground",H.foreground),G.setProperty("--theme-foreground-rgb",H.foregroundRgb),G.setProperty("--theme-accent",H.accent),(ee=R.current)==null||ee.call(R,Sc[B])},[H,B]),Ce.useEffect(()=>()=>{const G=document.documentElement.style;["--theme-background","--theme-background-rgb","--theme-foreground","--theme-foreground-rgb","--theme-accent"].forEach(ee=>G.removeProperty(ee))},[]);const ce=A==="loading",ye=A==="home";return W.jsxs("div",{"data-narrative-stage":A,"data-theme":B,"data-shelf-active":k||void 0,onDoubleClick:()=>E(G=>G==="white"?"blue":"white"),className:"site-shell w-full font-sans overflow-x-hidden",style:{"--theme-background":H.background,"--theme-background-rgb":H.backgroundRgb,"--theme-foreground":H.foreground,"--theme-foreground-rgb":H.foregroundRgb,"--theme-accent":H.accent},children:[W.jsx("style",{dangerouslySetInnerHTML:{__html:`
        /* Inter and Noto Sans SC are linked from index.html and served from
           this site — see scripts/fonts/README.md. An @import here would have
           put a request to Google, which the mainland cannot reach, in front
           of every rule below it. */
        html,
        body { 
            font-family: 'Inter', sans-serif; 
            margin: 0; 
            padding: 0; 
            background-color: var(--theme-background);
            color: var(--theme-foreground);
            /* Hide standard scrollbar but keep functionality */
            scrollbar-width: none; 
            -ms-overflow-style: none;
        }
        .site-shell {
            --shared-grid-gap: clamp(5px, 0.68vw, 10px);
            --shared-grid-padding: clamp(8px, 1vw, 16px);
            --shared-grid-corner: clamp(3px, 0.55vw, 10px);
            --shared-grid-perspective: 920px;
            --shared-grid-perspective-origin: 50% 60%;
            --shared-grid-floor-y: 16vh;
            --shared-grid-floor-z: -180px;
            --shared-grid-floor-tilt: 72deg;
            --shared-grid-floor-scale: 0.94;
            --shared-grid-transform-origin: 50% 88%;
            min-height: 100vh;
            background-color: var(--theme-background);
            color: var(--theme-foreground);
        }
        .site-shell::selection,
        .site-shell *::selection {
            background: var(--theme-foreground);
            color: var(--theme-background);
        }
        html::-webkit-scrollbar,
        body::-webkit-scrollbar { 
            display: none; 
        }
        /* Blueprint grid overlay */
        .bg-grid {
            background-image: 
                linear-gradient(to right, rgba(var(--theme-foreground-rgb), 0.05) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(var(--theme-foreground-rgb), 0.05) 1px, transparent 1px);
            background-size: 40px 40px;
        }
        .intro-cover {
            opacity: 0;
            visibility: hidden;
            background: transparent;
            transition:
                opacity 50ms linear ${il-50}ms,
                visibility 0s linear ${il}ms;
        }
        .intro-cover[data-intro-state="loading"] {
            opacity: 1;
            visibility: visible;
            background: var(--theme-background);
            transition: none;
        }
        .intro-cover[data-intro-state="falling"] {
            opacity: 0;
            visibility: visible;
            background: transparent;
        }
        .intro-smoky-motion {
            position: absolute;
            inset: 0;
            will-change: transform, opacity;
        }
        .intro-cover[data-intro-state="falling"] .intro-smoky-motion {
            animation: intro-greeting-wind-exit ${il}ms cubic-bezier(0.58, 0.02, 0.94, 0.4) both;
        }
        /* The blurred wake is filtered on the greeting itself rather than on
           the full-viewport layer, so the blur passes cover a few hundred
           pixels instead of the whole screen. */
        .intro-cover[data-intro-state="falling"] .intro-smoky-sentence {
            animation: intro-greeting-wind-shadow ${il}ms cubic-bezier(0.58, 0.02, 0.94, 0.4) both;
        }
        @keyframes intro-greeting-wind-exit {
            0% {
                opacity: 1;
                transform: translate3d(0, 0, 0) scaleY(1);
            }
            18% {
                opacity: 1;
                transform: translate3d(0, -1.5vh, 0) scaleY(1.01);
            }
            48% {
                opacity: 1;
                transform: translate3d(0, -25vh, 0) scaleY(1.045);
            }
            78% {
                opacity: 0.96;
                transform: translate3d(0, -94vh, 0) scaleY(1.08);
            }
            100% {
                opacity: 0;
                transform: translate3d(0, -145vh, 0) scaleY(1.1);
            }
        }
        @keyframes intro-greeting-wind-shadow {
            0% {
                filter: drop-shadow(0 0 0 rgba(var(--theme-foreground-rgb), 0));
            }
            18% {
                filter:
                    drop-shadow(0 12px 0 rgba(var(--theme-foreground-rgb), 0.48))
                    drop-shadow(0 32px 7px rgba(var(--theme-foreground-rgb), 0.2));
            }
            48% {
                filter:
                    drop-shadow(0 24px 1px rgba(var(--theme-foreground-rgb), 0.48))
                    drop-shadow(0 68px 9px rgba(var(--theme-foreground-rgb), 0.26))
                    drop-shadow(0 132px 22px rgba(var(--theme-foreground-rgb), 0.13));
            }
            78% {
                filter:
                    drop-shadow(0 42px 2px rgba(var(--theme-foreground-rgb), 0.42))
                    drop-shadow(0 106px 13px rgba(var(--theme-foreground-rgb), 0.23))
                    drop-shadow(0 208px 34px rgba(var(--theme-foreground-rgb), 0.12));
            }
            100% {
                filter:
                    drop-shadow(0 54px 3px rgba(var(--theme-foreground-rgb), 0.28))
                    drop-shadow(0 140px 18px rgba(var(--theme-foreground-rgb), 0.15))
                    drop-shadow(0 260px 42px rgba(var(--theme-foreground-rgb), 0.08));
            }
        }
        .intro-wind-wake {
            position: absolute;
            inset: 0;
            opacity: 0;
            pointer-events: none;
        }
        .intro-wind-wake span {
            position: absolute;
            top: 53%;
            background: linear-gradient(
                to bottom,
                rgba(var(--theme-foreground-rgb), 0.78),
                rgba(var(--theme-foreground-rgb), 0.2) 42%,
                rgba(var(--theme-foreground-rgb), 0) 100%
            );
            transform: translateX(-50%) scaleY(0.12);
            transform-origin: top center;
        }
        .intro-wind-wake span:nth-child(1) {
            left: 36%;
            width: 1px;
            height: 25vh;
        }
        .intro-wind-wake span:nth-child(2) {
            left: 47%;
            width: 2px;
            height: 33vh;
        }
        .intro-wind-wake span:nth-child(3) {
            left: 58%;
            width: 1px;
            height: 29vh;
        }
        .intro-wind-wake span:nth-child(4) {
            left: 66%;
            width: 2px;
            height: 21vh;
        }
        .intro-cover[data-intro-state="falling"] .intro-wind-wake {
            animation: intro-wind-wake-release ${il}ms ease-out both;
        }
        @keyframes intro-wind-wake-release {
            0%, 12% { opacity: 0; }
            28% { opacity: 0.7; }
            72% { opacity: 0.92; }
            100% { opacity: 0; }
        }
        .intro-cover[data-intro-state="falling"] .intro-wind-wake span {
            animation: intro-wind-wake-stretch ${il}ms cubic-bezier(0.2, 0.65, 0.26, 1) both;
        }
        @keyframes intro-wind-wake-stretch {
            0%, 12% { transform: translateX(-50%) scaleY(0.12); }
            60% { transform: translateX(-50%) scaleY(1); }
            100% { transform: translateX(-50%) scaleY(1.5); }
        }
        .intro-smoky-sentence {
            position: absolute;
            top: 50%;
            left: 50%;
            width: max-content;
            display: flex;
            align-items: center;
            justify-content: center;
            transform: translate(-50%, -50%);
        }
        .intro-smoky-sentence::after {
            content: "";
            flex: 0 0 24px;
            height: 1px;
        }
        .intro-smoky-hi,
        .intro-smoky-comma,
        .intro-smoky-explore {
            height: 200px;
            flex: 0 0 auto;
        }
        .intro-smoky-hi { width: 112px; }
        .intro-smoky-comma {
            width: 58px;
            transform: translate3d(16px, 2px, 0);
        }
        .intro-smoky-explore {
            width: 470px;
            margin-left: -24px;
        }
        /* The travel About is read over. 20vh of it is the original landing
           hold; the rest is reading time, which the scene reads back and
           shares out between the parts of the manifesto. On a phone each of
           the four parts gets half a screen of travel: 4 x 0.5 = 2.0 screens
           of reading, of which the first 0.28 was always there. */
        .about-hold {
            height: ${NR}vh;
        }
        @media (max-width: 767px), (max-height: 560px) {
            .about-hold {
                height: ${LR}vh;
            }
        }
        .second-page-copy {
            --copy-shell-opacity: 0;
            --copy-photo-scale: 1.09;
            --copy-question-opacity: 0;
            --copy-question-clip: 100%;
            --copy-head-dock: 0;
            --copy-head-drop: 15vh;
            --copy-head-y: 34px;
            --copy-head-scale: 1.1;
            --copy-eyebrow-opacity: 0;
            --copy-rule-scale: 0;
            --copy-body-opacity: 0;
            --copy-body-y: 34px;
            --copy-rule: rgba(var(--theme-foreground-rgb), 0.22);
            /* Latin system faces come before any Chinese one, so a Latin
               character Inter lacks is never drawn full-width. */
            --copy-latin: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif;
            visibility: hidden;
            opacity: var(--copy-shell-opacity);
            color: var(--theme-foreground);
            font-family: "Noto Sans SC", "PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", sans-serif;
            contain: layout style;
        }
        .second-page-copy[data-active] {
            visibility: visible;
        }
        /* The section is set on the homepage's own paper: its colour and
           its blueprint grid, square with the grid beneath, so About reads
           as the same sheet rather than a panel laid over it. It is opaque,
           and covers the scene behind it while About is up. */
        .second-page-copy__paper {
            position: absolute;
            inset: 0;
            z-index: 0;
            background-color: var(--theme-background);
            background-image:
                linear-gradient(to right, rgba(var(--theme-foreground-rgb), 0.05) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(var(--theme-foreground-rgb), 0.05) 1px, transparent 1px);
            background-size: 40px 40px;
        }
        /* Every size below is in em against this one, so the fit in the
           component can step the whole section down on a short screen.
           Wide layout: the heading and the statement on the left, the three
           pillars as a list on the right. */
        .second-page-copy__inner {
            position: absolute;
            inset: 0;
            z-index: 2;
            box-sizing: border-box;
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1.14fr);
            grid-template-areas:
                "head pillars"
                "lead pillars";
            align-content: center;
            column-gap: clamp(40px, 6vw, 112px);
            width: min(100%, 1440px);
            margin: 0 auto;
            padding:
                clamp(96px, 13vh, 140px)
                clamp(24px, 5vw, 88px)
                clamp(72px, 10vh, 120px);
            font-size: calc(clamp(14px, 1.1vw, 18px) * var(--about-scale, 1));
        }
        .second-page-copy__head {
            grid-area: head;
            align-self: start;
            min-width: 0;
            transform: translate3d(
                0,
                calc((1 - var(--copy-head-dock)) * var(--copy-head-drop) + var(--copy-head-y)),
                0
            ) scale(var(--copy-head-scale));
            transform-origin: left top;
            will-change: transform;
        }
        .second-page-copy__eyebrow {
            display: flex;
            align-items: center;
            gap: 0.75em;
            margin: 0 0 1.2em;
            font-family: var(--copy-latin);
            font-size: 0.72em;
            font-weight: 600;
            line-height: 1;
            letter-spacing: 0.22em;
            white-space: nowrap;
            text-transform: uppercase;
            opacity: var(--copy-eyebrow-opacity);
        }
        .second-page-copy__eyebrow [lang="zh-CN"] {
            font-weight: 500;
            letter-spacing: 0.16em;
        }
        .second-page-copy__eyebrow-dot {
            opacity: 0.5;
        }
        .second-page-copy__eyebrow-rule {
            flex: 0 0 clamp(28px, 3.4vw, 62px);
            height: 1px;
            background: currentColor;
            transform: scaleX(var(--copy-rule-scale));
            transform-origin: left center;
        }
        .second-page-copy__question {
            position: relative;
            z-index: 3;
            width: 100%;
            height: calc(clamp(96px, 9.4vw, 152px) * var(--about-scale, 1));
            margin: 0;
            opacity: var(--copy-question-opacity);
            clip-path: inset(var(--copy-question-clip) 0 0 0);
            pointer-events: none;
        }
        .second-page-copy[data-question-active] .second-page-copy__question {
            pointer-events: auto;
        }
        .second-page-copy__question .mesh-text {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            user-select: none;
        }
        .second-page-copy__question .mesh-text canvas {
            display: block;
            width: 100%;
            height: 100%;
        }
        /* Each part of the manifesto takes its opacity and rise from the
           scene, one part at a time on a phone and staggered elsewhere. */
        [data-about-beat] {
            opacity: var(--beat-opacity, 0);
            transform: translate3d(0, var(--beat-y, 26px), 0);
            will-change: transform, opacity;
        }
        .second-page-copy__line {
            display: block;
        }
        /* The statement: the brand's name as a signature over a three-line
           headline, and the English beneath it in a quieter voice. Chinese
           headlines are set with proportional punctuation (palt), so a
           comma or a stop does not leave a half-empty square at a line end. */
        .second-page-copy__lead {
            grid-area: lead;
            align-self: start;
            max-width: 30em;
            margin-top: 2.1em;
        }
        .second-page-copy__brand {
            display: block;
            margin-bottom: 0.7em;
            font-size: 0.42em;
            font-weight: 700;
            line-height: 1;
            letter-spacing: 0.2em;
        }
        .second-page-copy__brand-dash {
            letter-spacing: 0;
            opacity: 0.6;
        }
        .second-page-copy__lead-zh {
            margin: 0;
            font-size: 2.4em;
            font-weight: 700;
            line-height: 1.3;
            letter-spacing: 0.01em;
            font-feature-settings: "palt" 1;
            word-break: keep-all;
        }
        .second-page-copy__lead-en {
            max-width: 26em;
            margin: 1.15em 0 0;
            font-family: var(--copy-latin);
            font-size: 1em;
            font-weight: 400;
            line-height: 1.6;
            text-wrap: balance;
            opacity: 0.74;
        }
        /* The list's first rule is drawn level with the eyebrow's rule
           across the page, half the eyebrow's height down. */
        .second-page-copy__pillars {
            grid-area: pillars;
            align-self: start;
            min-width: 0;
            margin: 0.36em 0 0;
            padding: 0;
        }
        .second-page-copy__pillar {
            display: grid;
            grid-template-columns: 6.25em minmax(0, 1fr);
            column-gap: 1.6em;
            padding: 1.35em 0 1.45em;
            border-top: 1px solid var(--copy-rule);
        }
        .second-page-copy__pillar:last-child {
            border-bottom: 1px solid var(--copy-rule);
        }
        .second-page-copy__pillar-label {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 0.45em;
            margin: 0;
            padding-top: 0.3em;
        }
        .second-page-copy__pillar-index,
        .second-page-copy__pillar-name-en,
        .second-page-copy__tick-index {
            font-family: var(--copy-latin);
            font-size: 0.7em;
            font-weight: 600;
            line-height: 1.2;
            letter-spacing: 0.18em;
            font-variant-numeric: tabular-nums;
            text-transform: uppercase;
        }
        .second-page-copy__pillar-index {
            opacity: 0.5;
        }
        .second-page-copy__pillar-name {
            font-size: 1.06em;
            font-weight: 700;
            line-height: 1.2;
            letter-spacing: 0.24em;
        }
        .second-page-copy__pillar-name-en {
            font-weight: 500;
            opacity: 0.66;
        }
        .second-page-copy__pillar-body {
            margin: 0;
            min-width: 0;
        }
        .second-page-copy__pillar-body p {
            margin: 0;
        }
        /* Three measures, by length: the philosophy is two lines and reads
           as a headline, the vision as a title, the mission as text. */
        .second-page-copy__pillar-zh {
            font-feature-settings: "palt" 1;
            word-break: keep-all;
        }
        [data-measure="headline"] .second-page-copy__pillar-zh {
            font-size: 1.72em;
            font-weight: 700;
            line-height: 1.36;
            letter-spacing: 0.01em;
        }
        [data-measure="title"] .second-page-copy__pillar-zh {
            font-size: 1.28em;
            font-weight: 500;
            line-height: 1.62;
            letter-spacing: 0.01em;
        }
        [data-measure="text"] .second-page-copy__pillar-zh {
            font-size: 1.04em;
            font-weight: 400;
            line-height: 1.86;
            letter-spacing: 0.03em;
            font-feature-settings: normal;
            word-break: normal;
            text-align: justify;
            /* No last line of two characters on its own. */
            text-wrap: pretty;
        }
        .second-page-copy__pillar-en {
            max-width: 38em;
            margin-top: 0.75em !important;
            font-family: var(--copy-latin);
            font-size: 0.875em;
            line-height: 1.62;
            text-wrap: pretty;
            opacity: 0.72;
        }
        [data-measure="headline"] .second-page-copy__pillar-en {
            font-size: 0.95em;
        }
        /* Only a phone, reading the parts one at a time, needs to be told
           where it is in them. */
        .second-page-copy__progress {
            display: none;
        }
        /* A portrait tablet stacks the columns, and sets the photograph
           beside the statement rather than under it, so the pillars still
           fit below at a size that reads. */
        @media (min-width: 768px) and (max-width: 1023px) and (min-height: 561px) {
            .second-page-copy__inner {
                grid-template-columns: minmax(0, 1fr);
                grid-template-areas:
                    "head"
                    "lead"
                    "pillars";
                row-gap: 2.4em;
                padding-top: 112px;
            }
            .second-page-copy__lead {
                display: grid;
                grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
                column-gap: 2.2em;
                max-width: none;
                margin-top: 0;
            }
            .second-page-copy__lead-zh,
            .second-page-copy__lead-en {
                grid-column: 1;
            }
            .second-page-copy__plate {
                grid-column: 2;
                grid-row: 1 / span 2;
                align-self: end;
                width: 100%;
                margin: 0;
            }
        }
        /* A phone on its side: the header and the footer line take most of
           the height there is, so the copy gets the rest, and the
           photograph, which would only be a sliver, steps aside. */
        @media (min-width: 768px) and (max-height: 560px) {
            .second-page-copy__inner {
                padding-top: 76px;
                padding-bottom: 54px;
            }
            .second-page-copy__plate {
                display: none;
            }
        }
        /* Read one part at a time: the statement and the pillars share one
           place on the page and hand over to each other as it scrolls, so
           each can be set in both languages at a size made for reading. The
           place is as tall as the tallest part, and a part sits in the
           middle of it, so the eye finds each one where it found the last. */
        @media (max-width: 767px), (max-height: 560px) {
            .second-page-copy__inner {
                grid-template-areas:
                    "head stage"
                    "progress stage";
            }
            .second-page-copy__lead,
            .second-page-copy__pillars {
                grid-area: stage;
                align-self: start;
                margin-top: 0;
            }
            .second-page-copy__pillars {
                display: grid;
            }
            .second-page-copy__pillar {
                grid-area: 1 / 1;
                align-self: start;
                grid-template-columns: minmax(0, 1fr);
                row-gap: 1em;
                padding: 1.1em 0 0;
            }
            .second-page-copy__pillar:last-child {
                border-bottom: 0;
            }
            .second-page-copy__pillar-label {
                flex-direction: row;
                align-items: baseline;
                gap: 0.8em;
                padding-top: 0;
            }
            .second-page-copy__pillar-en {
                opacity: 0.78;
            }
            [data-about-beat]:not([data-beat-visible]) {
                visibility: hidden;
            }
            .second-page-copy__progress {
                grid-area: progress;
                align-self: end;
                display: flex;
                gap: 1.5em;
                margin: 0;
                padding: 0;
                list-style: none;
                opacity: var(--copy-body-opacity);
            }
            .second-page-copy__tick {
                display: grid;
                gap: 0.55em;
                min-width: 3.6em;
                opacity: 0.38;
                transition: opacity 260ms ease;
            }
            .second-page-copy__tick::before {
                content: "";
                height: 2px;
                background: currentColor;
                transform: scaleX(0.4);
                transform-origin: left center;
                transition: transform 360ms cubic-bezier(0.22, 1, 0.36, 1);
            }
            .second-page-copy__tick[data-done] {
                opacity: 0.6;
            }
            .second-page-copy__tick[data-done]::before {
                transform: scaleX(1);
            }
            .second-page-copy__tick[data-current] {
                opacity: 1;
            }
            .second-page-copy__tick[data-current]::before {
                transform: scaleX(1);
            }
            .second-page-copy__tick-name {
                display: none;
            }
        }
        /* The photograph under the statement, printed as a duotone in the
           brand's blue: grey first, pushed bright so the mid-tones print as
           paper, then lightened against the blue, so the shadows print blue
           and the highlights stay white. Its caption sits under it, the way
           a caption does in print. */
        .second-page-copy__plate {
            width: min(100%, 25em);
            margin: 1.9em 0 0;
        }
        .second-page-copy__plate-image {
            position: relative;
            display: block;
            aspect-ratio: 16 / 9;
            overflow: hidden;
            isolation: isolate;
            background: #ffffff;
        }
        .second-page-copy__plate-image::before {
            content: "";
            position: absolute;
            inset: 0;
            background: url("/photos/about-mofa-hackathon-s1.jpg") 56% 64% / cover no-repeat;
            filter: grayscale(1) contrast(1.15) brightness(1.28);
            transform: scale(var(--copy-photo-scale));
            transform-origin: 56% 64%;
        }
        .second-page-copy__plate-image::after {
            content: "";
            position: absolute;
            inset: 0;
            background: #0033ff;
            mix-blend-mode: lighten;
        }
        .second-page-copy__plate-caption {
            display: flex;
            align-items: center;
            gap: 0.9em;
            margin-top: 0.85em;
            font-family: var(--copy-latin);
            font-size: 0.66em;
            font-weight: 500;
            line-height: 1;
            letter-spacing: 0.16em;
            opacity: 0.66;
        }
        .second-page-copy__plate-caption::before {
            content: "";
            flex: 0 0 2em;
            height: 1px;
            background: currentColor;
        }
        .project-gallery {
            --gallery-opacity: 0;
            --gallery-title-opacity: 0;
            --gallery-title-scale: 0.6;
            --gallery-title-y: 42px;
            --gallery-title-z: 0px;
            --floor-tilt: 0deg;
            --floor-y: 0vh;
            --floor-z: 0px;
            --floor-scale: 1;
            visibility: hidden;
            opacity: var(--gallery-opacity);
            overflow: hidden;
            contain: layout style paint;
            isolation: isolate;
        }
        .project-gallery[data-active] {
            visibility: visible;
        }
        .project-gallery__viewport {
            position: absolute;
            inset: 0;
            perspective: var(--shared-grid-perspective);
            perspective-origin: var(--shared-grid-perspective-origin);
            transform-style: preserve-3d;
        }
        .project-gallery__camera {
            position: absolute;
            inset: 0;
            transform-style: preserve-3d;
        }
        .project-gallery__floor-plane {
            position: absolute;
            z-index: 2;
            inset: 0;
            background-color: transparent;
            transform:
                translate3d(0, var(--floor-y), var(--floor-z))
                rotateX(var(--floor-tilt))
                scale(var(--floor-scale));
            transform-origin: var(--shared-grid-transform-origin);
            transform-style: flat;
            will-change: auto;
        }
        .project-gallery[data-moving] .project-gallery__floor-plane {
            will-change: transform;
        }
        .project-gallery__grid {
            --atlas-columns: 18;
            --atlas-rows: 10;
            --grid-columns: 18;
            --grid-core-columns: 10;
            --grid-rows: 10;
            position: absolute;
            inset: 0;
            display: grid;
            grid-template-columns: repeat(10, minmax(0, 1fr));
            grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr));
            grid-template-rows: repeat(var(--grid-rows), minmax(0, 1fr));
            gap: var(--shared-grid-gap);
            padding: var(--shared-grid-padding);
            /* Wider than the viewport by exactly the flanking columns, and
               centred on it, so a tile is the same size it would be in a grid
               of the core columns alone and the core still fills the screen. */
            left: 50%;
            right: auto;
            width: calc(100% * var(--grid-columns) / var(--grid-core-columns));
            transform: translateX(-50%);
            transform-style: flat;
        }
        .project-gallery__tile {
            --tile-progress: 0;
            --tile-corner: var(--shared-grid-corner);
            min-width: 0;
            min-height: 0;
            /* Every tile is one activity photograph, cut from a single ten by
               ten sprite sheet: a hundred separate files would be a hundred
               requests and a hundred textures for one surface. The cell is
               sized to cover the tile and centred in it, so nothing is
               stretched whatever shape the window is; the four measures come
               from the grid and are rewritten only on a resize. The
               photographs stay through the tilt and the hand-over — the shelf
               page's floor is the same sprite sheet in the same cells, which
               is what makes the two grids read as one surface. */
            background-color: var(--theme-foreground);
            background-image: var(--wall-photo, none);
            background-repeat: no-repeat;
            /* The sprite sheet is always eighteen by ten. How many columns
               the grid lays out is a separate question — a phone lays out
               eleven — so the two are not the same number and must not share
               one. */
            background-size:
                calc(var(--wall-cell-w, 0px) * var(--atlas-columns, 18))
                calc(var(--wall-cell-h, 0px) * var(--atlas-rows, 10));
            background-position:
                calc(
                    var(--wall-inset-x, 0px)
                    - var(--tile-column, 0) * var(--wall-cell-w, 0px)
                )
                calc(
                    var(--wall-inset-y, 0px)
                    - var(--tile-row, 0) * var(--wall-cell-h, 0px)
                );
            /* The corner used to be a chamfer, cut by clipping each tile to
               an eight point path. An arbitrary clip path is off the
               compositor's fast path, and a hundred of them re-rasterised on
               every frame of the reveal and the exit were the whole of the
               stutter through this section: worst frame 337ms with them, 43ms
               without. A rounded corner is the same shape budget on the fast
               rounded-rect path. */
            border-radius: var(--tile-corner);
            opacity: calc(var(--tile-progress) * var(--tile-edge-fade, 1));
            transform: scale(var(--tile-progress));
            transform-origin: center;
            will-change: auto;
        }
        .project-gallery[data-tiles-moving] .project-gallery__tile {
            will-change: transform, opacity;
        }
        .project-gallery__title {
            position: absolute;
            z-index: 4;
            inset: 0;
            display: grid;
            place-items: center;
            margin: 0;
            padding: 0 4vw;
            color: var(--theme-accent);
            font-family: "Noto Sans SC", "Microsoft YaHei UI", "Microsoft YaHei", sans-serif;
            font-size: clamp(34px, 9.25vw, 154px);
            font-weight: 900;
            line-height: 0.92;
            letter-spacing: -0.085em;
            text-align: center;
            white-space: nowrap;
            /* The wall behind the title is a hundred photographs now, not a
               flat colour. A halo in the page colour keeps the black type off
               whatever happens to be in the frame under it; by the time the
               wall has laid down into a plain floor the title has nearly gone,
               so it is left constant rather than animated, which would repaint
               the line on every frame of the tilt. */
            text-shadow:
                0 0 26px rgba(var(--theme-background-rgb), 0.85),
                0 0 9px rgba(var(--theme-background-rgb), 0.95);
            opacity: var(--gallery-title-opacity);
            transform:
                translate3d(
                    0,
                    var(--gallery-title-y),
                    var(--gallery-title-z)
                )
                scale(var(--gallery-title-scale));
            transform-origin: center;
            transform-style: flat;
            will-change: auto;
            pointer-events: none;
        }
        .project-gallery[data-moving] .project-gallery__title {
            will-change: transform, opacity;
        }
        .project-gallery__title-line {
            display: flex;
            align-items: center;
            justify-content: center;
            column-gap: clamp(18px, 3vw, 52px);
            transform: translate3d(0, 12px, 0) scaleY(1.12);
            transform-origin: center;
            transform-style: flat;
        }
        .project-gallery__title-word {
            display: flex;
        }
        .project-gallery__title-character {
            display: block;
        }
        .site-header,
        .site-footer {
            color: var(--theme-foreground);
        }
        .site-header [data-header-contrast-target] {
            color: color-mix(in srgb,
                color-mix(in srgb,
                    var(--header-live-color, var(--theme-foreground)),
                    #ffffff calc(var(--header-shelf-blend, 0) * 100%)
                ),
                #0033ff calc(var(--header-builders-blend, 0) * 100%)
            );
            filter:
                drop-shadow(0 0 1px var(--header-live-edge, transparent))
                drop-shadow(0 0 2px var(--header-live-edge, transparent));
            transition: color 80ms linear, filter 80ms linear;
        }
        .site-shell[data-shelf-active] .site-header [data-header-contrast-target] {
            --header-live-color: #ffffff !important;
            --header-live-edge: rgba(0, 0, 0, 0.22) !important;
        }
        .site-header[data-builders-active] [data-header-contrast-target] {
            --header-live-color: #0033ff !important;
            --header-live-edge: transparent !important;
        }
        .site-header[data-shelf-visible] [data-header-contrast-target] {
            --header-live-color: #ffffff !important;
            --header-live-edge: rgba(0, 0, 0, 0.22) !important;
        }
        .site-header[data-menu-open] [data-header-contrast-target] {
            color: var(--theme-foreground);
            --header-live-color: var(--theme-foreground) !important;
            --header-live-edge: transparent !important;
        }
        .builders-sequence {
            height: 100vh;
            opacity: var(--builders-opacity, 0);
            visibility: hidden;
            pointer-events: none;
        }
        .builders-sequence[data-visible] {
            visibility: visible;
        }
        .builders-sequence[data-interactive] {
            pointer-events: auto;
        }
        .builders-sequence__hold {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            transform: none;
            opacity: calc(1 - var(--builders-exit, 0));
        }
        .builders-sequence[data-transitioning] {
            will-change: opacity;
        }
        .shelf-builders-cue {
            position: absolute;
            z-index: 2;
            right: 32px;
            bottom: 26px;
            display: flex;
            align-items: center;
            gap: 16px;
            color: #ffffff;
            background: transparent;
            border: 0;
            padding: 12px 18px;
            font-size: 11px;
            letter-spacing: 0.12em;
            white-space: nowrap;
            text-shadow: 0 1px 8px rgba(0, 0, 0, 0.3);
            opacity: var(--shelf-cue-opacity, 0);
            cursor: pointer;
        }
        /* The way through the hold: a hairline track under the cue, and the
           part of it already travelled. */
        .shelf-builders-cue::before,
        .shelf-builders-cue::after {
            content: "";
            position: absolute;
            left: 18px;
            right: 18px;
            bottom: 4px;
            height: 1px;
            background: currentColor;
            box-shadow: 0 1px 6px rgba(0, 0, 0, 0.25);
        }
        .shelf-builders-cue::before {
            opacity: 0.32;
        }
        .shelf-builders-cue::after {
            transform: scaleX(var(--shelf-hold-progress, 0));
            transform-origin: left center;
        }
        .mobile-menu {
            background: var(--theme-background);
            color: var(--theme-foreground);
        }
        .theme-nav-link:hover {
            background: var(--theme-foreground);
            color: var(--theme-background);
        }
        .legacy-stage {
            opacity: var(--legacy-opacity, 1);
        }
        .legacy-stage[data-fading] {
            will-change: opacity;
        }
        .legacy-stage[data-hidden] {
            visibility: hidden;
        }
        .complete-shelf-backdrop {
            opacity: var(--shelf-reveal-opacity, 0);
        }
        .legacy-chrome {
            opacity: var(--legacy-chrome-opacity, 1);
        }
        @media (max-width: 767px) {
            .shelf-builders-cue {
                top: 110px;
                right: 20px;
                bottom: auto;
                gap: 10px;
                padding-right: 0;
            }
            .shelf-builders-cue::before,
            .shelf-builders-cue::after {
                right: 0;
            }
            .intro-smoky-sentence {
                transform: translate(-50%, -50%) scale(0.48);
                transform-origin: center;
            }
            .project-gallery__grid {
                /* A ten by ten grid takes the viewport's own proportions, so on a
                   phone every tile is a 31 by 75 splinter and each photograph shows
                   as a magnified vertical strip of itself. Five columns comes out
                   square at this width — the same tokens, the same gaps, and a crop
                   a photograph survives. Three flanking columns either side rather
                   than four: the same proportion of the screen to spread out to.
                   Rows past the eleventh are clipped. */
                --grid-columns: 11;
                --grid-core-columns: 5;
                --grid-rows: 11;
            }
            .second-page-copy {
                --copy-head-drop: 9vh;
            }
            .second-page-copy__inner {
                grid-template-columns: minmax(0, 1fr);
                grid-template-areas:
                    "head"
                    "stage"
                    "progress";
                row-gap: 1.75em;
                padding: 92px 22px 44px;
                font-size: calc(clamp(14px, 4.1vw, 16px) * var(--about-scale, 1));
            }
            .second-page-copy__eyebrow {
                margin-bottom: 0.95em;
                font-size: 0.66em;
                letter-spacing: 0.2em;
            }
            .second-page-copy__eyebrow-rule {
                flex-basis: 22px;
            }
            .second-page-copy__question {
                height: 5.2em;
            }
            .second-page-copy__lead {
                max-width: none;
            }
            .second-page-copy__brand {
                font-size: 0.46em;
            }
            .second-page-copy__lead-zh {
                font-size: 1.95em;
                line-height: 1.32;
            }
            .second-page-copy__lead-en {
                max-width: 24em;
                margin-top: 1.1em;
                font-size: 0.98em;
            }
            [data-measure="headline"] .second-page-copy__pillar-zh {
                font-size: 1.85em;
            }
            [data-measure="title"] .second-page-copy__pillar-zh {
                font-size: 1.32em;
                line-height: 1.6;
            }
            [data-measure="text"] .second-page-copy__pillar-zh {
                font-size: 1.02em;
                line-height: 1.82;
            }
            .second-page-copy__pillar-en {
                font-size: 0.9em;
            }
            [data-measure="headline"] .second-page-copy__pillar-en {
                font-size: 1em;
            }
            .second-page-copy__plate {
                width: 100%;
                margin-top: 1.6em;
            }
        }
      `}}),W.jsxs("header",{ref:M,"data-menu-open":x||void 0,className:`site-header fixed top-0 left-0 w-full p-6 md:p-8 flex justify-between items-center z-50 transition-all duration-700 ${ye?"opacity-100 translate-y-0 pointer-events-auto":"opacity-0 -translate-y-4 pointer-events-none"}`,children:[W.jsx("a",{href:"#top",className:"flex items-center","aria-label":"去探索 · 回到首页","data-header-contrast-target":!0,onClick:G=>P(G,"home"),children:W.jsx(Qx,{className:"h-8 w-auto md:h-10"})}),W.jsxs("nav",{className:"hidden md:flex gap-8 text-sm font-bold tracking-widest uppercase",children:[W.jsx("a",{href:"#about",className:"hover:line-through transition-all","data-header-contrast-target":!0,onClick:G=>P(G,"about"),children:"About"}),W.jsx("a",{href:"#hackathons",className:"hover:line-through transition-all","data-header-contrast-target":!0,onClick:G=>P(G,"shelf"),children:"黑客松"}),W.jsx("a",{href:"#builders",className:"hover:line-through transition-all","data-header-contrast-target":!0,onClick:G=>P(G,"builders"),children:"探索者"}),W.jsx("a",{href:"#partners",className:"hover:line-through transition-all","data-header-contrast-target":!0,onClick:G=>P(G,"partners"),children:"合作伙伴"})]}),W.jsx("button",{className:"md:hidden z-50","data-header-contrast-target":!0,onClick:()=>N(!x),children:x?W.jsx(Zx,{size:32}):W.jsx(VA,{size:32})})]}),W.jsx("div",{className:`mobile-menu fixed inset-0 z-40 flex flex-col items-center justify-center transition-transform duration-500 ease-in-out ${ye&&x?"translate-y-0":"-translate-y-full"}`,children:W.jsxs("nav",{className:"flex flex-col gap-8 text-4xl font-black tracking-tighter text-center",children:[W.jsx("a",{href:"#about",className:"theme-nav-link px-6 py-2 rounded-full transition-all",onClick:G=>P(G,"about"),children:"ABOUT"}),W.jsx("a",{href:"#hackathons",className:"theme-nav-link px-6 py-2 rounded-full transition-all",onClick:G=>P(G,"shelf"),children:"黑客松"}),W.jsx("a",{href:"#builders",className:"theme-nav-link px-6 py-2 rounded-full transition-all",onClick:G=>P(G,"builders"),children:"探索者"}),W.jsx("a",{href:"#partners",className:"theme-nav-link px-6 py-2 rounded-full transition-all",onClick:G=>P(G,"partners"),children:"合作伙伴"})]})}),W.jsxs("section",{ref:u,className:`complete-shelf-backdrop fixed inset-0 z-30 overflow-hidden bg-[#171a24] ${k?"pointer-events-auto":"pointer-events-none"}`,"aria-label":"去探索 · 活动档案","aria-hidden":!k,inert:!k,children:[I&&W.jsx(Nm.Suspense,{fallback:null,children:W.jsx(O4,{onReady:K,onWheelDelta:O,onTouchScroll:ie,visible:ne})}),W.jsxs("button",{className:"shelf-builders-cue",onClick:()=>{var G;return(G=y.current)==null?void 0:G.builders()},children:["继续向下，遇见探索者",W.jsx(UA,{size:18,"aria-hidden":"true"})]})]}),W.jsxs("div",{ref:c,className:`legacy-stage relative z-10 ${k?"pointer-events-none":""}`,"aria-hidden":k,inert:k,children:[W.jsx("div",{className:`fixed inset-0 z-0 bg-grid pointer-events-none transition-opacity duration-700 ${ye?"opacity-100":"opacity-0"}`}),W.jsx("div",{ref:s,className:"fixed inset-0 z-0 pointer-events-none"}),W.jsxs("div",{ref:e,"aria-hidden":"true",className:"second-page-copy fixed inset-0 z-20 pointer-events-none",children:[W.jsx("div",{className:"second-page-copy__paper","aria-hidden":"true"}),W.jsxs("div",{ref:z,className:"second-page-copy__inner",children:[W.jsxs("div",{className:"second-page-copy__head",children:[W.jsxs("p",{className:"second-page-copy__eyebrow",children:[W.jsx("span",{className:"second-page-copy__eyebrow-rule","aria-hidden":"true"}),W.jsx("span",{lang:"en",children:"ExplorNeo"}),W.jsx("span",{className:"second-page-copy__eyebrow-dot","aria-hidden":"true",children:"·"}),W.jsx("span",{lang:"zh-CN",children:"关于去探索"})]}),W.jsx("div",{"aria-label":"About us.",className:"second-page-copy__question",role:"heading","aria-level":2,children:W.jsx(r4,{text:"About us.",color:H.foreground,fontFamily:"Inter",fontWeight:700,fontSize:160,colorSplit:!0,customColors:[H.foreground,H.accent,H.foreground],force:32,fitWidth:900,align:"left",paused:!Q})})]}),W.jsxs("div",{className:"second-page-copy__lead","data-about-beat":"0",children:[W.jsxs("p",{className:"second-page-copy__lead-zh",lang:"zh-CN",children:[W.jsxs("span",{className:"second-page-copy__brand",children:[Fp.brand,W.jsx("span",{className:"second-page-copy__brand-dash",children:" —— "})]}),Fp.zhLines.map(G=>W.jsx("span",{className:"second-page-copy__line",children:G},G))]}),W.jsx("p",{className:"second-page-copy__lead-en",lang:"en",children:Fp.en}),W.jsxs("figure",{className:"second-page-copy__plate",children:[W.jsx("span",{className:"second-page-copy__plate-image","aria-hidden":"true"}),W.jsx("figcaption",{className:"second-page-copy__plate-caption",children:"模法黑客松 S1 · 活动现场"})]})]}),W.jsx("dl",{className:"second-page-copy__pillars",children:cx.map((G,ee)=>W.jsxs("div",{className:"second-page-copy__pillar","data-about-beat":ee+1,"data-measure":G.measure,children:[W.jsxs("dt",{className:"second-page-copy__pillar-label",children:[W.jsx("span",{className:"second-page-copy__pillar-index","aria-hidden":"true",children:String(ee+1).padStart(2,"0")}),W.jsx("span",{className:"second-page-copy__pillar-name",lang:"zh-CN",children:G.zhLabel}),W.jsx("span",{className:"second-page-copy__pillar-name-en",lang:"en",children:G.enLabel})]}),W.jsxs("dd",{className:"second-page-copy__pillar-body",children:[W.jsx("p",{className:"second-page-copy__pillar-zh",lang:"zh-CN",children:G.zhLines?G.zhLines.map(he=>W.jsx("span",{className:"second-page-copy__line",children:he},he)):TR(G.zh)}),W.jsx("p",{className:"second-page-copy__pillar-en",lang:"en",children:G.en})]})]},G.key))}),W.jsx("ol",{className:"second-page-copy__progress","aria-hidden":"true",children:cx.map((G,ee)=>W.jsxs("li",{className:"second-page-copy__tick","data-about-tick":ee+1,children:[W.jsx("span",{className:"second-page-copy__tick-index",children:String(ee+1).padStart(2,"0")}),W.jsx("span",{className:"second-page-copy__tick-name",lang:"zh-CN",children:G.zhLabel})]},G.key))})]})]}),W.jsx("div",{ref:i,"aria-hidden":"true",className:"project-gallery fixed inset-0 z-[25] pointer-events-none",children:W.jsx("div",{className:"project-gallery__viewport",children:W.jsxs("div",{className:"project-gallery__camera",children:[W.jsx("div",{className:"project-gallery__floor-plane",children:W.jsx("div",{className:"project-gallery__grid","aria-hidden":"true",children:ER.map(({index:G,row:ee,column:he})=>W.jsx("div",{className:"project-gallery__tile",style:{"--tile-column":he,"--tile-row":ee}},G))})}),W.jsx("h2",{className:"project-gallery__title","aria-label":gR,children:W.jsx("span",{className:"project-gallery__title-line","aria-hidden":"true",children:hy.map(G=>W.jsx("span",{className:"project-gallery__title-word",children:Array.from(G).map((ee,he)=>W.jsx("span",{className:"project-gallery__title-character",children:ee},`${G}-${ee}-${he}`))},G))})})]})})}),W.jsx("div",{className:"legacy-chrome",children:W.jsxs("div",{className:`site-footer fixed bottom-0 left-0 p-6 md:p-8 z-30 text-xs font-mono tracking-widest hidden md:flex justify-between w-full pointer-events-none transition-all duration-700 ${ye?"opacity-100 translate-y-0":"opacity-0 translate-y-4"}`,children:[W.jsx("span",{children:"V. 2.0.26 // SYSTEM ONLINE"}),W.jsx("span",{children:"LAT: 40.7128° N, LNG: 74.0060° W"})]})}),W.jsxs("div",{className:`relative z-10 w-full transition-opacity duration-700 ${ye?"opacity-100":"opacity-0 pointer-events-none"}`,children:[W.jsx("section",{className:"h-screen w-full"}),W.jsx("section",{className:"h-screen w-full"}),W.jsx("div",{ref:Z,className:"about-hold w-full","aria-hidden":"true"}),W.jsx("section",{ref:a,id:"project-shelf-sequence",className:"h-[200vh] w-full","aria-label":"去现场 去探索 去创造"})]})]}),W.jsx("section",{className:"shelf-reveal-runway relative z-0 h-[152vh] w-full","aria-hidden":"true"}),W.jsx("section",{ref:o,id:"builders",className:"builders-sequence relative z-[35] w-full","aria-label":"去探索 · 探索者","aria-hidden":"true",inert:!0,onDoubleClick:G=>G.stopPropagation(),children:W.jsx("div",{className:"builders-sequence__hold",children:W.jsx(D4,{})})}),W.jsx(U4,{}),W.jsx("div",{"aria-hidden":!ce,"data-intro-beat":F,"data-intro-state":A,className:"intro-cover fixed inset-0 z-[100] pointer-events-none",children:W.jsxs("div",{className:"intro-smoky-motion",children:[W.jsxs("div",{className:"intro-wind-wake","aria-hidden":"true",children:[W.jsx("span",{}),W.jsx("span",{}),W.jsx("span",{}),W.jsx("span",{})]}),W.jsxs("div",{className:"intro-smoky-sentence",children:[W.jsx("div",{className:"intro-smoky-hi",children:W.jsx(Np,{text:"Hi",color:H.foreground,font:FR,animationMode:"inPlace",appearTransition:PR})}),W.jsx("div",{className:"intro-smoky-comma",children:F!=="hi"&&W.jsx(Np,{text:"，",color:H.foreground,font:BR,animationMode:"inPlace",appearTransition:OR})}),W.jsx("div",{className:"intro-smoky-explore",children:F==="complete"&&W.jsx(Np,{text:"去探索吧",color:H.foreground,font:zR,appearTransition:IR})})]})]})})]})}const GR=Ce.lazy(()=>Um(()=>import("./BuildersPreview-Lh2j5x_S.js"),__vite__mapDeps([2,3]))),VR=Ce.lazy(()=>Um(()=>import("./ExplorerApplicationPreview-9-pqonjh.js"),[]));function kR(){return new URLSearchParams(window.location.search).get("preview")==="explorer-application"?W.jsx(Ce.Suspense,{fallback:W.jsx("div",{className:"min-h-screen bg-[#edeeef]","aria-busy":"true"}),children:W.jsx(VR,{})}):["/builders-preview","/explorers"].includes(window.location.pathname.replace(/\/$/,""))?W.jsx(Ce.Suspense,{fallback:W.jsx("div",{className:"min-h-screen bg-[#f7f8fa]","aria-busy":"true"}),children:W.jsx(GR,{})}):W.jsx(HR,{})}kb.createRoot(document.getElementById("root")).render(W.jsx(Nm.StrictMode,{children:W.jsx(kR,{})}));export{E4 as B,jf as P,C4 as a,Qx as b,D4 as c,w4 as e,l4 as f,W as j,Ce as r,c4 as u};
