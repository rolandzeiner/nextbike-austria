/*! Nextbike Austria Card — bundled by Rolldown. Edit sources in src/, then `npm run build`. */
/**
* @license
* Copyright 2019 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
var e=globalThis,t=e.ShadowRoot&&(e.ShadyCSS===void 0||e.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,n=Symbol(),r=/* @__PURE__ */ new WeakMap,i=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,n=this.t;if(t&&e===void 0){let t=n!==void 0&&n.length===1;t&&(e=r.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(n,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,n),o=(e,...t)=>new i(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,n),s=(n,r)=>{if(t)n.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let t of r){let r=document.createElement(`style`),i=e.litNonce;i!==void 0&&r.setAttribute(`nonce`,i),r.textContent=t.cssText,n.appendChild(r)}},c=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:d,getOwnPropertyNames:ee,getOwnPropertySymbols:te,getPrototypeOf:ne}=Object,f=globalThis,re=f.trustedTypes,ie=re?re.emptyScript:``,ae=f.reactiveElementPolyfillSupport,p=(e,t)=>e,m={toAttribute(e,t){
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
switch(t){case Boolean:e=e?ie:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},h=(e,t)=>!l(e,t),oe={attribute:!0,type:String,converter:m,reflect:!1,useDefault:!1,hasChanged:h};Symbol.metadata??=Symbol(`metadata`),f.litPropertyMetadata??=/* @__PURE__ */ new WeakMap;var g=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=oe){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??oe}static _$Ei(){if(this.hasOwnProperty(p(`elementProperties`)))return;let e=ne(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(p(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(p(`properties`))){let e=this.properties,t=[...ee(e),...te(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=/* @__PURE__ */ new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=/* @__PURE__ */ new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=/* @__PURE__ */ new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=/* @__PURE__ */ new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?m:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?m:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??h)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=/* @__PURE__ */ new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=/* @__PURE__ */ new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=/* @__PURE__ */ new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};g.elementStyles=[],g.shadowRootOptions={mode:`open`},g[p(`elementProperties`)]=/* @__PURE__ */ new Map,g[p(`finalized`)]=/* @__PURE__ */ new Map,ae?.({ReactiveElement:g}),(f.reactiveElementVersions??=[]).push(`2.1.2`);
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
var _=globalThis,se=e=>e,v=_.trustedTypes,ce=v?v.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,le=`$lit$`,y=`lit$${Math.random().toFixed(9).slice(2)}$`,ue=`?`+y,de=`<${ue}>`,b=document,x=()=>b.createComment(``),S=e=>e===null||typeof e!=`object`&&typeof e!=`function`,C=Array.isArray,et=e=>C(e)||typeof e?.[Symbol.iterator]==`function`,tt=`[ 	
\f\r]`,w=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,nt=/-->/g,rt=/>/g,T=RegExp(`>|${tt}(?:([^\\s"'>=/]+)(${tt}*=${tt}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),it=/'/g,at=/"/g,ot=/^(?:script|style|textarea|title)$/i,E=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),D=Symbol.for(`lit-noChange`),O=Symbol.for(`lit-nothing`),st=/* @__PURE__ */ new WeakMap,k=b.createTreeWalker(b,129);function ct(e,t){if(!C(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return ce===void 0?t:ce.createHTML(t)}var lt=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=w;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===w?c[1]===`!--`?o=nt:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=T):(ot.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=T):o=rt:o===T?c[0]===`>`?(o=i??w,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?T:c[3]===`"`?at:it):o===at||o===it?o=T:o===nt||o===rt?o=w:(o=T,i=void 0);let d=o===T&&e[t+1].startsWith(`/>`)?` `:``;a+=o===w?n+de:l>=0?(r.push(s),n.slice(0,l)+le+n.slice(l)+y+d):n+y+(l===-2?t:d)}return[ct(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},A=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=lt(t,n);if(this.el=e.createElement(l,r),k.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=k.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(le)){let t=u[o++],n=i.getAttribute(e).split(y),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?dt:r[1]===`?`?en:r[1]===`@`?tn:N}),i.removeAttribute(e)}else e.startsWith(y)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(ot.test(i.tagName)){let e=i.textContent.split(y),t=e.length-1;if(t>0){i.textContent=v?v.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],x()),k.nextNode(),c.push({type:2,index:++a});i.append(e[t],x())}}}else if(i.nodeType===8){if(i.data===ue)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(y,e+1))!==-1;)c.push({type:7,index:a}),e+=y.length-1}}a++}}static createElement(e,t){let n=b.createElement(`template`);return n.innerHTML=e,n}};function j(e,t,n=e,r){if(t===D)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=S(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=j(e,i._$AS(e,t.values),i,r)),t}var ut=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??b).importNode(t,!0);k.currentNode=r;let i=k.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new M(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new nn(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=k.nextNode(),a++)}return k.currentNode=b,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},M=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=O,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=j(this,e,t),S(e)?e===O||e==null||e===``?(this._$AH!==O&&this._$AR(),this._$AH=O):e!==this._$AH&&e!==D&&this._(e):e._$litType$===void 0?e.nodeType===void 0?et(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==O&&S(this._$AH)?this._$AA.nextSibling.data=e:this.T(b.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=A.createElement(ct(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ut(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=st.get(e.strings);return t===void 0&&st.set(e.strings,t=new A(e)),t}k(t){C(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(x()),this.O(x()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=se(e).nextSibling;se(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},N=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=O,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(/* @__PURE__ */ new String),this.strings=n):this._$AH=O}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=j(this,e,t,0),(a=!S(e)||e!==this._$AH&&e!==D)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=j(this,r[n+o],t,o))===D&&(s=this._$AH[o]),a||=!S(s)||s!==this._$AH[o],s===O?e=O:e!==O&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===O?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},dt=class extends N{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===O?void 0:e}},en=class extends N{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==O)}},tn=class extends N{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=j(this,e,t,0)??O)===D)return;let n=this._$AH,r=e===O&&n!==O||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==O&&(n===O||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},nn=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){j(this,e)}};(0,_.litHtmlPolyfillSupport)?.(A,M),(_.litHtmlVersions??=[]).push(`3.3.3`);var rn=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new M(t.insertBefore(x(),e),e,void 0,n??{})}return i._$AI(e),i},P=globalThis,F=class extends g{constructor(){
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=rn(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return D}};F._$litElement$=!0,F.finalized=!0,P.litElementHydrateSupport?.({LitElement:F}),(0,P.litElementPolyfillSupport)?.({LitElement:F}),(P.litElementVersions??=[]).push(`4.2.2`);
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
var an=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})},on={attribute:!0,type:String,converter:m,reflect:!1,hasChanged:h},sn=(e=on,t,n)=>{
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=/* @__PURE__ */ new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function I(e){return(t,n)=>typeof n==`object`?sn(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/function L(e){return I({...e,state:!0,attribute:!1})}var cn=`nextbike_austria`,ln=`1.5.1`,un={nextbike_wr:`#DC2026`,nextbike_la:`#004E9E`,nextbike_si:`#C8102E`,nextbike_vt:`#009D58`,nextbike_al:`#E30613`,nextbike_ka:`#FFC20E`},R={en:{no_entities_available:`No nextbike sensors found`,no_entities_unavailable:`Selected station is currently unavailable`,entity_unavailable:`Entity not available: {entity}`,unreachable:`Can't reach nextbike`,unreachable_detail:`Bike counts come back on their own once the connection works again.`,rack_summary:`Bike rack: {available} of {capacity} bikes available`,offline:`offline`,no_rental:`no rental`,no_return:`no return`,virtual_station:`virtual station`,bikes:`bikes`,bike:`bike`,docks:`docks`,dock:`dock`,ebikes:`e-bikes`,capacity:`capacity`,last_updated:`updated`,now:`just now`,seconds_ago:`{n}\xA0s ago`,minutes_ago:`{n}\xA0min ago`,hours_ago:`{n}\xA0h ago`,rent_in_app:`Rent in app`,open_map:`Map`,legend_bike:`Bike`,legend_ebike:`E-bike`,legend_empty:`Empty dock`,legend_overflow:`Overflow`,legend_reserved:`Reserved`,reserved:`Reserved`,legend_disabled:`Out of service`,disabled:`Out of service`,battery_unknown:`battery unknown`,battery_avg:`avg. charge`,overflow_more:`{n} more bikes than docks`,stations:`Stations`,editor:{entities_helper:`Pick one or more nextbike-austria sensors. Use Settings → Devices & Services to add more stations.`,entity_missing:`Sensor {entity} no longer exists. Pick a different sensor or remove it from this card's entities list.`,section_display:`Display`,layout:`Multi-station layout`,layout_helper:`Stacked shows every station in one column; Tabs adds a tab strip when two or more stations are picked.`,layout_stacked:`Stacked`,layout_tabs:`Tabs`,show_rack:`Show bike rack`,show_legend:`Show legend`,show_battery:`Show battery in e-bike slot`,show_ebikes:`Show e-bikes`,show_docks:`Show docks`,show_flags:`Show status flags`,show_timestamp:`Show timestamp`,show_rent_button:`Show app-rent link`,hide_header:`Hide header`,hide_attribution:`Hide attribution`}},de:{no_entities_available:`Keine Nextbike-Sensoren gefunden`,no_entities_unavailable:`Ausgewählte Station ist gerade nicht verfügbar`,entity_unavailable:`Entität nicht verfügbar: {entity}`,unreachable:`Keine Verbindung zu nextbike`,unreachable_detail:`Die Radzahlen erscheinen von selbst wieder, sobald die Verbindung funktioniert.`,rack_summary:`Radständer: {available} von {capacity} Rädern verfügbar`,offline:`offline`,no_rental:`keine Ausleihe`,no_return:`keine Rückgabe`,virtual_station:`virtuelle Station`,bikes:`Räder`,bike:`Rad`,docks:`Plätze`,dock:`Platz`,ebikes:`E-Bikes`,capacity:`Kapazität`,last_updated:`aktualisiert`,now:`gerade eben`,seconds_ago:`vor {n}\xA0s`,minutes_ago:`vor {n}\xA0min`,hours_ago:`vor {n}\xA0h`,rent_in_app:`In App mieten`,open_map:`Karte`,legend_bike:`Rad`,legend_ebike:`E-Bike`,legend_empty:`Freier Platz`,legend_overflow:`Überzählig`,legend_reserved:`Reserviert`,reserved:`Reserviert`,legend_disabled:`Außer Betrieb`,disabled:`Außer Betrieb`,battery_unknown:`Batterie unbekannt`,battery_avg:`Ø Akkustand`,overflow_more:`{n} Räder mehr als Plätze`,stations:`Stationen`,editor:{entities_helper:`Eine oder mehrere Nextbike-Austria-Sensoren auswählen. Über Einstellungen → Geräte & Dienste lassen sich weitere Stationen hinzufügen.`,entity_missing:`Sensor {entity} existiert nicht mehr. Wähle einen anderen Sensor oder entferne ihn aus den Entitäten dieser Karte.`,section_display:`Anzeige`,layout:`Layout für mehrere Stationen`,layout_helper:`„Gestapelt“ zeigt alle Stationen untereinander, „Reiter“ blendet ab zwei Stationen einen Reiter-Streifen ein.`,layout_stacked:`Gestapelt`,layout_tabs:`Reiter`,show_rack:`Bike-Rack anzeigen`,show_legend:`Legende anzeigen`,show_battery:`Batterie im E-Bike-Slot anzeigen`,show_ebikes:`E-Bike-Anzeige`,show_docks:`Plätze anzeigen`,show_flags:`Statussymbole anzeigen`,show_timestamp:`Zeitstempel anzeigen`,show_rent_button:`App-Mietlink anzeigen`,hide_header:`Kopfzeile ausblenden`,hide_attribution:`Datenquelle ausblenden`}}};function dn(e){return(e?.language||`en`).startsWith(`de`)?`de`:`en`}function z(e,t){let n=e;for(let e of t){if(typeof n!=`object`||!n)return;let t=n[e];if(t===void 0)return;n=t}return typeof n==`string`?n:void 0}function er(e,t){return z(R[dn(e)]??R.en,[t])??z(R.en,[t])??t}function tr(e,t){return z(R[dn(e)]??R.en,[`editor`,t])??z(R.en,[`editor`,t])??t}var nr=o`
  :host {
    /* Card responds to its own column width, not the viewport — narrow
       dashboard columns trigger the compact layout even on wide screens.
       The rack's slot size and gap flow from custom properties, so a
       density tier retunes it in one place.

       Font sizes are in rem against Home Assistant's 14px root (see the
       token notes below), so 0.75rem is 10.5px, not 12px. Padding, margin
       and gap are in px.

       No color-scheme here. Home Assistant sets it on the document from
       the active theme and the card inherits it; declaring "light dark"
       would hand the choice to the OS setting instead, which is wrong
       whenever the two differ. */
    display: block;
    container-type: inline-size;
    container-name: nbcard;

    /* Brand accent — domain-specific, no HA equivalent. */
    --nb-accent: var(--primary-color);
    /* E-bike amber: the rack's diagonal stripe, its legend swatch and the
       e-bike chip. The green is the charge the legend's battery swatch
       samples; each rack slot's own colour comes from batteryColor(). */
    --nb-ebike-amber: #ffd740;
    --nb-battery-sample: #2ecc71;
    /* How much of a battery fill is its charge colour; the rest is the
       theme's text colour. That darkens the fill on a light card and
       lightens it on a dark one, which keeps it 3:1 from the pale empty
       part in both (WCAG 1.4.11; worst case amber on white, 3.2:1). */
    --nb-battery-depth: 70%;

    /* Semantic state tokens layered over HA's official semantic palette
       so theme authors can recolour the whole portfolio in one place;
       hard-coded fallbacks for older HA versions. */
    --nb-rt:      var(--success-color, #43a047);
    --nb-warning: var(--warning-color, #ffa000);
    --nb-error:   var(--error-color,   #db4437);
    --nb-info:    var(--info-color,    #1565c0);

    /* Spacing / radius / sizing — layered over the HA Design System
       so the card moves with HA when tokens evolve. Hard-coded values
       are the fallback for older HA versions. */
    /* var() on a token HA does not define is not an error, it just
       resolves to the fallback, so a wrong name leaves the card running
       on its own literals while looking theme-aware.

       Verified against the frontend's src/resources/theme/core.globals.ts:
         --ha-space-N          4px grid, 1…20
         --ha-font-size-*      xs 10 / s 12 / m 14 / l 16 / xl 20px.
                               typography.globals.ts sets the root to
                               font-size:14px, so -m is 1rem, NOT 0.875 —
                               do the rem maths at 14px or just write px.
         --ha-border-radius-*  sm 4 / md 8 / lg 12 / xl 16 / pill / circle
         --ha-animation-duration-*  none 1 / instant 75 / fast 150 /
                                    normal 250 / slow 350ms
       There is no easing token, so easings are named directly.

       Each fallback matches the token it stands in for. Adopting a new
       --ha-* token means checking core.globals.ts first; a typo here is
       invisible. */
    --nb-radius-sm: var(--ha-border-radius-sm, 4px);
    --nb-radius-md: var(--ha-border-radius-md, 8px);
    --nb-radius-lg: var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px));
    --nb-pad-x:     var(--ha-space-4, 16px);
    --nb-pad-y:     var(--ha-space-3, 12px);
    --nb-row-gap:   var(--ha-space-3, 12px);
    --nb-slot-size: 18px;
    --nb-slot-height: 22px;
    --nb-slot-radius: 4px;
    --nb-slot-gap: 4px;
    --nb-tile-size: 40px;
  }
  /* Fill the grid cell the dashboard gave us.
     A sections view puts a fixed pixel height on the cell WRAPPER whenever
     the card's rows are numeric -- which a user also causes by dragging the
     row handle, since a stored grid_options overrides what getGridOptions()
     returns -- and styles nothing inside that wrapper.
     :host is display: block, so IT is the containing block for ha-card, and
     a percentage height against a containing block whose own height is auto
     computes to auto. Without this rule ha-card therefore sizes to its
     content, overflows a cell too short for it, and is painted over the card
     underneath. Taking the cell's height here is what gives ha-card's 100%
     something to resolve against.
     Gated on the layout HA sets on the card: "grid" in a sections view and
     its edit dialog, "panel" in a panel view. The add-card picker sets none
     and centres each preview in a tile as tall as the tallest one in its
     row; an ungated 100% resolved against that tile and stretched the card. */
  :host([layout="grid"]),
  :host([layout="panel"]) {
    block-size: 100%;
  }
  /* Resolves against the height :host just took from the cell, so
     overflow: hidden clips inside the card rather than the card spilling
     past its own cell. The two declarations only work as a pair: core cards
     that set this one alone leave :host at its default inline display, where
     the cell wrapper is ha-card's containing block instead. */
  :host([layout="grid"]) ha-card,
  :host([layout="panel"]) ha-card {
    block-size: 100%;
  }
  ha-card {
    overflow: hidden;
    /* A column, so in a cell shorter than the content the tabs keep their
       place and .wrap scrolls instead of being cut off. In an auto-height
       cell it stacks exactly as a block would. */
    display: flex;
    flex-direction: column;
  }
  .wrap {
    padding: var(--nb-pad-y) var(--nb-pad-x);
    display: flex;
    flex-direction: column;
    gap: var(--nb-row-gap);
    min-block-size: 0;
    overflow-y: auto;
  }

  /* ── Tabs ───────────────────────────────────────────────────────── */
  .tabs {
    /* .tabs is a direct child of ha-card (NOT inside .wrap), so it sits
       flush with the card edges with no negative-margin escape. .wrap's
       own top padding provides breathing room to the first station. */
    display: flex;
    flex-shrink: 0;
    border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.18));
    overflow-x: auto;
    scrollbar-width: none;
  }
  .tabs::-webkit-scrollbar {
    display: none;
  }
  .tab {
    /* Fixed 44px height — meets the WCAG 2.5.5 (AAA) target size. Active
       indicator is a 2px box-shadow so the text stays vertically
       centred whether or not the tab is active. */
    flex: 1;
    min-width: 0;
    height: 44px;
    padding: 0 14px;
    background: none;
    border: none;
    box-shadow: inset 0 -2px 0 transparent;
    color: var(--secondary-text-color);
    font-size: 0.85rem;
    font-weight: 500;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: color var(--ha-animation-duration-fast, 150ms) ease, box-shadow var(--ha-animation-duration-fast, 150ms) ease,
      background-color var(--ha-animation-duration-fast, 150ms) ease;
  }
  .tab:hover {
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--primary-color) 6%, transparent);
  }
  .tab.active {
    /* Three independent active cues: colour, weight, underline.
       Survives any single-channel deficit (low vision, protanopia,
       grayscale). */
    color: var(--primary-text-color);
    font-weight: var(--ha-font-weight-bold, 700);
    box-shadow: inset 0 -2px 0 var(--primary-color);
  }

  /* ── Station section ────────────────────────────────────────────── */
  .station {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .station:not(:last-child) {
    padding-bottom: 14px;
    border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.15));
  }

  /* ── Header ─────────────────────────────────────────────────────── */
  .header {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .icon-tile {
    /* HA "tile-card" vocabulary: rounded square, accent-tinted
       background, accent-coloured icon. It gives the card its identity
       from across the dashboard. */
    width: var(--nb-tile-size);
    height: var(--nb-tile-size);
    border-radius: var(--nb-radius-md);
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: color-mix(in srgb, var(--nb-accent) 18%, transparent);
    color: var(--nb-accent);
    --mdc-icon-size: 22px;
  }
  .header-text {
    min-width: 0;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .title {
    /* <h2> override: nuke UA heading margins + set a strong but
       restrained card-header type size. Semantics only. Body size
       (--ha-font-size-m, 14px) keeps the heading aligned with the
       linz + wiener cards on a stacked dashboard. */
    margin: 0;
    font-size: var(--ha-font-size-m, 14px);
    font-weight: 600;
    line-height: 1.25;
    color: var(--primary-text-color);
    /* Wraps rather than truncating: a cut-off station name at 320 px or
       under text-spacing overrides loses content (WCAG 1.4.10 / 1.4.12). */
    overflow-wrap: anywhere;
  }
  .subtitle {
    /* <p> override. */
    margin: 0;
    font-size: 0.75rem;
    color: var(--secondary-text-color);
    font-weight: 400;
    letter-spacing: 0.1px;
    overflow-wrap: anywhere;
  }
  .icon-action {
    /* Map link rendered as an HA-style icon button — circular, 40×40
       touch target, hover/focus states matching native ha-icon-button. */
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    color: var(--secondary-text-color);
    text-decoration: none;
    transition: background-color var(--ha-animation-duration-fast, 150ms) ease, color var(--ha-animation-duration-fast, 150ms) ease;
    --mdc-icon-size: 20px;
  }
  .icon-action:hover {
    background: color-mix(in srgb, var(--primary-color) 12%, transparent);
    color: var(--primary-color);
  }

  /* ── Hero metric ────────────────────────────────────────────────── */
  .hero {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
  }
  .metric {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .metric-value {
    display: inline-flex;
    align-items: baseline;
    gap: 6px;
    line-height: 1;
  }
  .metric-num {
    font-size: 2.25rem;
    font-weight: var(--ha-font-weight-bold, 700);
    color: var(--primary-text-color);
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.5px;
  }
  .metric-of {
    font-size: 1rem;
    color: var(--secondary-text-color);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
  .metric-label {
    font-size: 0.75rem;
    color: var(--secondary-text-color);
    font-weight: 500;
    letter-spacing: 0.2px;
    text-transform: uppercase;
  }

  /* ── Chips ──────────────────────────────────────────────────────── */
  .chip-row {
    display: inline-flex;
    flex-wrap: wrap;
    gap: 6px;
    align-items: center;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 5px 10px;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 600;
    line-height: 1;
    background: color-mix(in srgb, var(--primary-color) 14%, transparent);
    color: var(--primary-color);
    font-variant-numeric: tabular-nums;
  }
  .chip ha-icon {
    --mdc-icon-size: 14px;
  }
  .chip.muted {
    background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
    color: var(--secondary-text-color);
  }
  .chip.ebike {
    /* E-bike chip uses the same amber as the rack diagonal stripe so
       the visual vocabulary stays consistent. */
    background: color-mix(in srgb, var(--nb-ebike-amber) 28%, transparent);
    color: var(--primary-text-color);
  }
  .chip.ebike ha-icon {
    color: #c28a00;
  }

  /* ── Rack ───────────────────────────────────────────────────────── */
  .rack-block {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .rack {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--nb-slot-gap);
  }
  .slot {
    display: block;
    width: var(--nb-slot-size);
    height: var(--nb-slot-height);
    box-sizing: border-box;
    border-radius: var(--nb-slot-radius);
    flex: 0 0 var(--nb-slot-size);
    line-height: 0;
    padding: 0;
    margin: 0;
  }
  .slot.filled {
    background: var(--nb-accent);
    box-shadow: inset 0 -2px 0 color-mix(in srgb, #000 18%, transparent);
  }
  .slot.filled.ebike {
    background: linear-gradient(
      135deg,
      var(--nb-accent) 0%,
      var(--nb-accent) 55%,
      var(--nb-stripe-edge, var(--nb-ebike-amber)) 55%,
      var(--nb-stripe-edge, var(--nb-ebike-amber)) 62%,
      var(--nb-ebike-amber) 62%,
      var(--nb-ebike-amber) 100%
    );
  }
  /* Battery-fill variant: vertical gradient bottom (filled) → top (empty).
     --bat-pct and --bat-color set inline per slot. The empty portion is a
     desaturated version of the same hue so the shape still reads as an
     e-bike slot, with an outline so 0% remains visible. */
  .slot.filled.ebike.battery {
    background: linear-gradient(
      to top,
      color-mix(
          in srgb,
          var(--bat-color, var(--nb-battery-sample)) var(--nb-battery-depth),
          var(--primary-text-color)
        )
        var(--bat-pct, 0%),
      color-mix(in srgb, var(--bat-color, var(--nb-battery-sample)) 15%, transparent)
        var(--bat-pct, 0%)
    );
    box-shadow: inset 0 0 0 1px
      color-mix(in srgb, var(--bat-color, var(--nb-battery-sample)) 60%, transparent);
  }
  .slot.empty {
    background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
    box-shadow: inset 0 0 0 1px
      color-mix(in srgb, var(--secondary-text-color) 28%, transparent);
  }
  /* Reserved + disabled palettes are mirrored on .slot and
     .legend-swatch (a single source for the colour-mix incantation
     keeps slot + legend visually identical regardless of which one
     gets a future tweak). The dock-internal icon sizing differs (11px
     in slots vs 9px in legend swatches), so that bit stays per-class. */
  :host {
    --nb-reserved-bg: color-mix(in srgb, var(--secondary-text-color) 10%, transparent);
    --nb-reserved-border: color-mix(in srgb, var(--secondary-text-color) 50%, transparent);
    --nb-reserved-fg: var(--secondary-text-color);
    --nb-disabled-bg: color-mix(in srgb, #ffa726 16%, transparent);
    --nb-disabled-border: color-mix(in srgb, #ffa726 60%, transparent);
    --nb-disabled-fg: #e65100;
  }
  .slot.reserved,
  .slot.disabled {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .slot.reserved {
    /* Reserved: bike present but held for another user. Neutral grey
       lock icon — distinct from disabled (amber wrench). */
    background: var(--nb-reserved-bg);
    box-shadow: inset 0 0 0 1px var(--nb-reserved-border);
    color: var(--nb-reserved-fg);
  }
  .slot.reserved ha-icon {
    --mdc-icon-size: 11px;
  }
  .slot.disabled {
    background: var(--nb-disabled-bg);
    box-shadow: inset 0 0 0 1px var(--nb-disabled-border);
    color: var(--nb-disabled-fg);
  }
  .slot.disabled ha-icon {
    --mdc-icon-size: 11px;
  }
  .rack-note {
    font-size: 0.7rem;
    line-height: var(--nb-slot-height);
    color: var(--secondary-text-color);
    margin-left: 6px;
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
    font-weight: 600;
  }

  /* ── Legend ─────────────────────────────────────────────────────── */
  .legend {
    /* <dl> override: nuke UA dl margins so the legend stays tight. */
    display: flex;
    flex-wrap: wrap;
    gap: 8px 14px;
    margin: 0;
    padding: 0;
    font-size: 0.7rem;
    color: var(--secondary-text-color);
    /* Translated legend labels can be long ("Außer Betrieb") — allow
       wrapping so WCAG 1.4.12 text-spacing overrides don't clip. */
    overflow-wrap: anywhere;
  }
  .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .legend dd {
    /* <dd> default has margin-inline-start: 40px — reset. */
    margin: 0;
  }
  .legend-swatch {
    display: inline-block;
    width: 12px;
    height: 12px;
    box-sizing: border-box;
    border-radius: 3px;
    flex: 0 0 12px;
    line-height: 0;
    padding: 0;
    margin: 0;
    vertical-align: middle;
  }
  /* Bike, e-bike and battery swatches mirror the rack slots above, so the
     stylesheet is the one place their colours come from. */
  .legend-swatch.filled {
    background: var(--nb-accent);
  }
  .legend-swatch.ebike {
    background: linear-gradient(
      135deg,
      var(--nb-accent) 0%,
      var(--nb-accent) 55%,
      var(--nb-stripe-edge, var(--nb-ebike-amber)) 55%,
      var(--nb-stripe-edge, var(--nb-ebike-amber)) 62%,
      var(--nb-ebike-amber) 62%,
      var(--nb-ebike-amber) 100%
    );
  }
  .legend-swatch.ebike.battery {
    background: linear-gradient(
      to top,
      color-mix(in srgb, var(--nb-battery-sample) var(--nb-battery-depth), var(--primary-text-color))
        70%,
      color-mix(in srgb, var(--nb-battery-sample) 15%, transparent) 70%
    );
    outline: 1px solid color-mix(in srgb, var(--nb-battery-sample) 60%, transparent);
    outline-offset: -1px;
  }
  .legend-swatch.empty {
    background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
    box-shadow: inset 0 0 0 1px
      color-mix(in srgb, var(--secondary-text-color) 28%, transparent);
  }
  .legend-swatch.reserved {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--nb-reserved-bg);
    box-shadow: inset 0 0 0 1px var(--nb-reserved-border);
    color: var(--nb-reserved-fg);
  }
  .legend-swatch.reserved ha-icon {
    --mdc-icon-size: 9px;
  }
  .legend-swatch.disabled {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--nb-disabled-bg);
    box-shadow: inset 0 0 0 1px var(--nb-disabled-border);
    color: var(--nb-disabled-fg);
  }
  .legend-swatch.disabled ha-icon {
    --mdc-icon-size: 9px;
  }
  .legend-overflow {
    /* <dt> default is block — match the swatch inline presentation. */
    display: inline-flex;
    align-items: center;
    padding: 0 5px;
    border-radius: 3px;
    background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
    font-variant-numeric: tabular-nums;
    font-weight: 600;
    color: var(--primary-text-color);
  }

  /* ── Status flags ───────────────────────────────────────────────── */
  .flags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .flag {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 0.7rem;
    font-weight: 500;
    background: color-mix(in srgb, var(--secondary-text-color) 10%, transparent);
    color: var(--secondary-text-color);
  }
  .flag ha-icon {
    --mdc-icon-size: 14px;
  }
  /* State colour on the tint and icon; the words stay in the text
     colour, since orange and red text on their tints miss 4.5:1. */
  .flag.warn {
    background: color-mix(in srgb, var(--nb-warning) 16%, transparent);
    color: var(--primary-text-color);
  }
  .flag.warn ha-icon {
    color: var(--nb-warning);
  }
  .flag.err {
    background: color-mix(in srgb, var(--nb-error) 16%, transparent);
    color: var(--primary-text-color);
  }
  .flag.err ha-icon {
    color: var(--nb-error);
  }

  /* ── Action footer ──────────────────────────────────────────────── */
  .actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    min-height: 0;
  }
  .btn-primary {
    /* HA-native filled-button look: filled with primary, white label,
       full-rounded radius. 32px tall — smaller than a primary touch
       target but still ≥24px (WCAG 2.5.8 AA minimum), and the parent
       .actions row reserves the surrounding tap area. */
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    padding: 0 14px;
    height: 32px;
    border-radius: 999px;
    background: var(--nb-accent);
    /* Per-operator: white on the dark accents, dark on the light ones. */
    color: var(--nb-accent-ink, var(--text-primary-color, #fff));
    font-size: 0.75rem;
    font-weight: 600;
    text-decoration: none;
    transition: filter var(--ha-animation-duration-fast, 150ms) ease, transform var(--ha-animation-duration-fast, 150ms) ease;
    box-shadow: 0 1px 2px color-mix(in srgb, #000 12%, transparent);
  }
  .btn-primary:hover {
    filter: brightness(1.08);
  }
  .btn-primary:active {
    transform: translateY(1px);
  }
  .btn-primary ha-icon {
    --mdc-icon-size: 16px;
  }
  .timestamp {
    font-size: 0.7rem;
    color: var(--secondary-text-color);
    margin-left: auto;
  }

  /* ── Attribution ────────────────────────────────────────────────── */
  .attr {
    margin-top: 2px;
    font-size: 0.75rem;
    color: var(--secondary-text-color);
    text-align: center;
  }

  /* ── Empty / unavailable state ──────────────────────────────────── */
  .empty-state {
    padding: 24px 0;
    text-align: center;
    color: var(--secondary-text-color);
    font-size: 0.875rem;
  }
  /* "Can't reach nextbike": a headline the eye can find above the quieter
     detail line. */
  .empty-title {
    color: var(--primary-text-color);
    font-weight: 500;
  }
  .empty-detail {
    margin-block-start: var(--ha-space-1, 4px);
    font-size: 0.875em;
  }

  /* ── Responsive density tiers (container queries, not viewport) ──── */
  /* Tokens are retuned on ha-card, never on :host. :host is the nbcard
     container, and a container never matches its own query, so a :host
     rule in here is silently dead. Everything that reads the tokens sits
     inside ha-card.

     Of the --nb-* tokens only the rack's change per tier. Padding and
     tile size stay fixed so the header lines up with the sibling cards
     in a stacked column. */
  /* Compact: narrow phone columns, side-by-side dashboard panels. */
  @container nbcard (inline-size < 360px) {
    ha-card {
      --nb-slot-size: 14px;
      --nb-slot-height: 18px;
      --nb-slot-gap: 3px;
    }
    .metric-num {
      font-size: 2rem;
    }
    .icon-tile {
      --mdc-icon-size: 20px;
    }
  }
  /* Wide: a full sections column, sidebar. */
  @container nbcard (inline-size > 480px) {
    .metric-num {
      font-size: 2.5rem;
    }
    .icon-tile {
      --mdc-icon-size: 24px;
    }
  }
  /* Roomy: panel mode, a section spanning columns. The larger slots wait
     for 600px because that is where 20 of them, a common station size,
     still fit one row; at 480px they would wrap a 20-slot rack that the
     default slots keep on one row. */
  @container nbcard (inline-size > 600px) {
    ha-card {
      --nb-slot-size: 22px;
      --nb-slot-height: 26px;
      --nb-slot-gap: 5px;
    }
  }

  /* ── Accessibility primitives ───────────────────────────────────── */
  /* Focus ring (WCAG 2.4.7 AA; 2px/3:1 also meets 2.4.13 AAA). */
  .tab:focus-visible,
  a:focus-visible,
  button:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
    border-radius: 6px;
  }
  /* Filled CTA reuses the same visible ring at a tighter offset so the
     ring doesn't break out of the rounded-pill shape. */
  .btn-primary:focus-visible {
    outline-offset: 3px;
  }
  /* The tab strip scrolls sideways, which clips it on every side, and a tab
     fills its full height, so a ring outside the tab is cut off. Draw it
     inside instead. */
  .tab:focus-visible {
    outline-offset: -2px;
  }

  /* Read by screen readers, not drawn: the words behind a visual
     shorthand such as the rack's "+N". */
  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }

  /* Forced-colors fallback (Windows High Contrast). */
  @media (forced-colors: active) {
    .tab:focus-visible,
    a:focus-visible,
    button:focus-visible {
      outline-color: CanvasText;
    }
    .icon-tile,
    .chip,
    .flag,
    .btn-primary {
      forced-color-adjust: none;
    }
    /* The rack draws with fills, gradients and inset shadows, and forced
       colours drop all three: every background turns Canvas and shadows
       vanish, leaving only the lock and wrench icons. Opt the slots and
       their legend swatches out and redraw them in the user's palette,
       keeping the cues that need no colour: solid for a bike, a stripe
       for an e-bike, a fill height for its charge, an outline for a dock
       without an available bike. */
    .slot,
    .legend-swatch {
      forced-color-adjust: none;
    }
    .slot.filled,
    .legend-swatch.filled {
      background: CanvasText;
      box-shadow: none;
    }
    .slot.filled.ebike,
    .legend-swatch.ebike {
      background: linear-gradient(
        135deg,
        CanvasText 0%,
        CanvasText 55%,
        Highlight 55%,
        Highlight 100%
      );
    }
    .slot.filled.ebike.battery {
      background: linear-gradient(
        to top,
        CanvasText var(--bat-pct, 0%),
        Canvas var(--bat-pct, 0%)
      );
      box-shadow: inset 0 0 0 1px CanvasText;
    }
    .legend-swatch.ebike.battery {
      background: linear-gradient(to top, CanvasText 70%, Canvas 70%);
      outline-color: CanvasText;
    }
    .slot.empty,
    .legend-swatch.empty,
    .slot.reserved,
    .legend-swatch.reserved,
    .slot.disabled,
    .legend-swatch.disabled {
      background: Canvas;
      box-shadow: inset 0 0 0 1px CanvasText;
      color: CanvasText;
    }
  }

  /* Honour user motion preference (catch-all). */
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`,rr=/* @__PURE__ */ new Set([`143`,`183`,`200`]);function ir(e){let t=e?.e_bike_vehicle_type_ids;if(Array.isArray(t)&&t.length>0){let e=t.filter(e=>typeof e==`string`&&e.length>0);if(e.length>0)return new Set(e)}return rr}function ar(e){return typeof e==`string`&&/^https?:\/\//i.test(e)?e:``}var or=`bikes_available`;function sr(e){return!e||!e.states?[]:Object.keys(e.states).filter(t=>{if(!t.startsWith(`sensor.`))return!1;let n=e.entities?.[t];if(n?.platform===`nextbike_austria`)return n.translation_key===or;let r=e.states[t];if(!r)return!1;let i=r.attributes;return!!i&&typeof i.station_id==`string`&&typeof i.system_id==`string`&&i.system_id.startsWith(`nextbike_`)&&typeof i.attribution==`string`&&i.attribution.startsWith(`Data: nextbike`)})}function cr(e){return typeof e==`string`?e.includes(`.`)?{entity:e}:null:!e||typeof e!=`object`||typeof e.entity!=`string`?null:{entity:e.entity}}function B(e){let t={...e};return typeof t.entity==`string`&&t.entity.includes(`.`)&&(Array.isArray(t.entities)&&t.entities.length!==0||(t.entities=[{entity:t.entity}])),delete t.entity,t.entities=(Array.isArray(t.entities)?t.entities:[]).map(cr).filter(e=>e!==null),t.show_rack=t.show_rack!==!1,t.show_legend=t.show_legend!==!1,t.show_ebikes=t.show_ebikes!==!1,t.show_battery=t.show_battery!==!1,t.show_docks=t.show_docks!==!1,t.show_flags=t.show_flags!==!1,t.show_timestamp=t.show_timestamp!==!1,t.show_rent_button=t.show_rent_button!==!1,t.hide_header=t.hide_header===!0,t.hide_attribution=t.hide_attribution===!0,t.layout!==`tabs`&&(t.layout=`stacked`),t}function lr(e){let t=e?.vehicle_types_available;if(!Array.isArray(t))return null;let n=ir(e),r=0;for(let e of t){if(!e||typeof e!=`object`)continue;let t=e,i=t.vehicle_type_id,a=typeof i==`string`||typeof i==`number`?String(i):``,o=t.count;n.has(a)&&typeof o==`number`&&Number.isFinite(o)&&(r+=o)}return r}function ur(e,t,n){if(!Array.isArray(e))return null;for(let r of e){let e=String(r?.vehicle_type_id??``);if(n.has(e)&&t?.[e])return t[e]}return null}function dr(e,t,n){let r=[];if(!Array.isArray(e))return r;for(let i of e){let e=String(i?.vehicle_type_id??``),a=typeof i?.count==`number`&&Number.isFinite(i.count)?i.count:0;if(n.has(e)||a<=0)continue;let o=t?.[e]||``;for(let e=0;e<a;e++)r.push(o)}return r}function ei(e){return typeof e!=`number`||!Number.isFinite(e)||e>=75?`#2ecc71`:e>=50?`#8bc34a`:e>=25?`#ffa726`:`#e53935`}function ti(e,t){let n=null;if(typeof e==`number`&&Number.isFinite(e))n=e>1e11?e/1e3:e;else if(typeof e==`string`&&e.length>0){let t=Date.parse(e);Number.isFinite(t)&&(n=t/1e3)}if(n===null)return null;let r=Math.max(0,Math.floor(Date.now()/1e3-n));return r<10?t(`now`):r<60?t(`seconds_ago`).replace(`{n}`,String(r)):r<3600?t(`minutes_ago`).replace(`{n}`,String(Math.floor(r/60))):t(`hours_ago`).replace(`{n}`,String(Math.floor(r/3600)))}function ni(e,t){let n=e?.station_display_name;if(typeof n==`string`&&n)return n;let r=e?.friendly_name;return function(e){return String(e).replace(/\s+(Bikes available|Räder verfügbar)$/,``)}(typeof r==`string`&&r?r:t)}function V(e,t){return typeof e==`number`?e:t}function ri(e){return typeof e==`number`&&Number.isFinite(e)?Math.max(0,Math.trunc(e)):0}function H(e,t){return Array.isArray(e)?e:t}function ii(e){let t=parseInt(e,10);return Number.isFinite(t)?Math.max(0,t):0}function ai(e){return un[e.system_id||``]||`var(--primary-color)`}function oi(e,t){let n=e=>{let[t=0,n=0,r=0]=[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255).map(e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4);return .2126*t+.7152*n+.0722*r},r=n(e),i=n(t);return(Math.max(r,i)+.05)/(Math.min(r,i)+.05)}var si=`#141414`;function ci(e){return/^#[0-9a-f]{6}$/i.test(e)?oi(`#ffffff`,e)>=4.5?`#ffffff`:si:`var(--text-primary-color, #fff)`}function li(e){return e===`#141414`?si:`var(--nb-ebike-amber)`}function ui(e){return e>=95?`mdi:battery`:e<5?`mdi:battery-outline`:`mdi:battery-${Math.max(10,Math.min(90,Math.round(e/10)*10))}`}function di(e){return typeof e.system_label==`string`&&e.system_label||(e.system_id||``).replace(/^nextbike_/,``)}function ea(e){return typeof e.latitude!=`number`||typeof e.longitude!=`number`?null:ar(`https://www.google.com/maps/search/?api=1&query=${e.latitude},${e.longitude}`)||null}function ta(e,t){let n=t.vehicle_type_names;return{bikes:e,ebikes:lr(t),capacity:V(t.capacity,null),batteryPct:V(t.e_bike_avg_battery_pct,null),batterySamples:V(t.e_bike_range_samples,0),batteryList:H(t.e_bike_battery_list,null),vehicleTypesAvailable:H(t.vehicle_types_available,[]),vehicleTypeNames:n&&typeof n==`object`?n:{},ebikeIds:ir(t),reservedCount:ri(t.bikes_reserved),reservedTypes:H(t.bikes_reserved_types,[]),disabledCount:ri(t.bikes_disabled),disabledTypes:H(t.bikes_disabled_types,[])}}function na(e,t,n){let r=Math.min(e.bikes,t),i=Math.min(e.reservedCount,Math.max(0,t-r)),a=Math.min(e.disabledCount,Math.max(0,t-r-i)),o=typeof e.ebikes==`number`&&Number.isFinite(e.ebikes)&&e.ebikes>0?e.ebikes:0,s=n&&typeof e.batteryPct==`number`&&e.batterySamples>0;return{bikes:r,ebikes:Math.min(r,o),reserved:i,disabled:a,empty:t-r-i-a,overflow:Math.max(0,e.bikes-t),hasEbikes:o>0,showBattery:s,perBike:s&&Array.isArray(e.batteryList)?e.batteryList:[],ebikeFallbackType:ur(e.vehicleTypesAvailable,e.vehicleTypeNames,e.ebikeIds),classicNames:dr(e.vehicleTypesAvailable,e.vehicleTypeNames,e.ebikeIds)}}var ra=`rz-version-banner-r3`,ia={en:{update:(e,t)=>`${e} ${t} is installed. Reload the page to finish the update.`,reload:`Reload`,reloading:`Reloading…`,stuck:`The old card is still in the cache. Clear the site data for Home Assistant in your browser, or reset the frontend cache in the app settings.`,hide:`Hide`},de:{update:(e,t)=>`${e} ${t} ist installiert. Lade die Seite neu, um das Update abzuschließen.`,reload:`Neu laden`,reloading:`Wird neu geladen…`,stuck:`Die alte Karte liegt noch im Cache. Lösche im Browser die Websitedaten für Home Assistant oder setze in den App-Einstellungen den Frontend-Cache zurück.`,hide:`Ausblenden`}},aa=`M21,10.12H14.22L16.96,7.3C14.23,4.6 9.81,4.5 7.08,7.2C4.35,9.91 4.35,14.28 7.08,17C9.81,19.7 14.23,19.7 16.96,17C18.32,15.65 19,14.08 19,12.1H21C21,14.08 20.12,16.65 18.36,18.39C14.85,21.87 9.15,21.87 5.64,18.39C2.14,14.92 2.11,9.28 5.62,5.81C9.13,2.34 14.76,2.34 18.27,5.81L21,3V10.12M12.5,8V12.25L16,14.33L15.28,15.54L11,13V8H12.5Z`,oa=`M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z`,U=/* @__PURE__ */ new Set,W=/* @__PURE__ */ new WeakMap,sa=/* @__PURE__ */ new WeakMap,G=/* @__PURE__ */ new WeakMap,K=/* @__PURE__ */ new WeakMap,ca=/* @__PURE__ */ new WeakSet,la=/* @__PURE__ */ new Set,ua=/* @__PURE__ */ new Set,da=/* @__PURE__ */ new Set,eo={},q=`rz-version-banner:`,to=5e3,no=6e4,ro=13;function J(e){for(let t of U)t(e)}function Y(e,t){let n=e.get(t);return n||(n=/* @__PURE__ */ new Map,e.set(t,n)),n}async function io(e,t,n){let r=e.callWS;if(typeof r!=`function`)return null;let i=t=>r.call(e,{type:t});try{let r=(await i(t))?.version;if(typeof r!=`string`||r===``)return null;let a=(n?e.config:await i(`get_config`))?.state;return typeof a==`string`&&a!==`RUNNING`?void 0:r}catch{}}function X(e,t,n){let r=Y(sa,t),i=K.get(t)??0;if(r.get(n)===i||W.get(t)?.has(n))return;r.set(n,i);let a=G.get(t)?.get(n)??0;io(e,n,i===0&&a===0).then(e=>{(K.get(t)??0)===i&&(e===void 0?Y(G,t).set(n,a+1):Y(W,t).set(n,e),e===void 0&&a<ro?setTimeout(()=>{r.get(n)===i&&(r.delete(n),J({kind:`retry`,key:t,type:n}))},Math.min(to*2**a,no)):r.delete(n),J({kind:`answer`,key:t,type:n}))})}function ao(e){if(ca.has(e))return;ca.add(e);let t=e.addEventListener;typeof t==`function`&&t.call(e,`ready`,()=>{K.set(e,(K.get(e)??0)+1),W.get(e)?.clear(),G.get(e)?.clear(),J({kind:`reconnect`,key:e})})}function oo(e,t){try{return window.sessionStorage.getItem(`${q}${e}:${t}`)===`1`}catch{return!1}}function so(e,t){try{window.sessionStorage.setItem(`${q}${e}:${t}`,`1`)}catch{}}function co(e){try{let t=window.sessionStorage;for(let n=t.length-1;n>=0;--n){let r=t.key(n);r?.startsWith(q)&&r.includes(`:${e}@`)&&t.removeItem(r)}}catch{}}async function lo(){let e=(async()=>{let e=globalThis.caches;if(!e)return;let t=await e.keys();await Promise.all(t.map(t=>e.delete(t)))})().catch(()=>void 0);await Promise.race([e,new Promise(e=>setTimeout(e,2e3))]),window.location.reload()}function uo(e,t){return e.localeCompare(t,`en`,{numeric:!0})>0}function es(e){return(e?.locale?.language??e?.language??``).toLowerCase().startsWith(`de`)?`de`:`en`}var ts=class extends F{static{this.properties={domain:{attribute:!1},version:{attribute:!1},name:{attribute:!1},_answer:{state:!0},_busy:{state:!0},_lang:{state:!0}}}constructor(){super(),this._type=``,this._stage=null,this._id=``,this._speaks=``,this._onSignal=e=>{e.kind===`hide`?e.type===this._type&&this.requestUpdate():e.key===this._key&&(e.kind===`reconnect`?this._hass&&X(this._hass,e.key,this._type):e.type===this._type&&(e.kind===`retry`?this._hass&&X(this._hass,e.key,this._type):this._answer=W.get(e.key)?.get(e.type)??null))},this._onReload=()=>{!this._busy&&this._id&&(this._busy=!0,ua.add(this._id),so(`reload`,this._id),lo())},this._onHide=()=>{this._id&&(da.add(this._id),so(`hide`,this._id),J({kind:`hide`,type:this._type}))},this.domain=``,this.version=``,this.name=``,this._answer=null,this._busy=!1,this._lang=`en`}get hass(){return this._hass}set hass(e){this._hass=e;let t=es(e);t!==this._lang&&(this._lang=t),this._sync()}connectedCallback(){super.connectedCallback(),U.add(this._onSignal),this._sync()}disconnectedCallback(){super.disconnectedCallback(),U.delete(this._onSignal),this._key=void 0}_sync(){let e=this._hass;if(!e||!this.domain||!this.isConnected)return;let t=e.connection,n=typeof t==`object`&&t?t:eo,r=`${this.domain}/card_version`;if(n===this._key&&r===this._type)return;this._key=n,this._type=r,ao(n);let i=W.get(n)?.get(r);i===void 0?X(e,n,r):this._answer=i}willUpdate(e){e.has(`domain`)&&this._sync();let t=this._answer;e.has(`_answer`)&&t===this.version&&co(this._type),this._stage=this._computeStage(),this._id=this._stage&&t?`${this._type}@${t}`:``;let n=`${this._id}:${this._stage??``}`;this._id&&this._speaks!==n&&!la.has(n)&&(la.add(n),this._speaks=n),this.hidden=this._stage===null}_computeStage(){let e=this._answer;if(!e||!this._type||!uo(e,this.version))return null;let t=`${this._type}@${e}`;return da.has(t)||oo(`hide`,t)?null:!ua.has(t)&&oo(`reload`,t)?`stuck`:`update`}render(){let e=this._answer;if(!this._stage||!e)return O;let t=ia[this._lang],n=this._stage===`stuck`,r=t.reload;n?r=t.hide:this._busy&&(r=t.reloading);let i=this._speaks===`${this._id}:${this._stage}`?`alert`:O;return E`<div class=${n?`banner stuck`:`banner`} lang=${this._lang}>
      <div class="body">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d=${n?oa:aa}></path>
        </svg>
        <p class="message" role=${i}>${n?t.stuck:t.update(this.name,e)}</p>
      </div>
      <button
        class="action"
        type="button"
        aria-disabled=${this._busy?`true`:O}
        @click=${n?this._onHide:this._onReload}
      >${r}</button>
    </div>`}static{this.styles=o`
    :host {
      display: block;
      container: rz-version-banner / inline-size;
    }
    :host([hidden]) {
      display: none;
    }
    .banner {
      --rz-vb-tint: color-mix(in srgb, var(--warning-color, #ffa600) 14%, transparent);
      --rz-vb-mark: color-mix(
        in srgb,
        var(--warning-color, #ffa600) 50%,
        var(--primary-text-color, #212121)
      );
      display: grid;
      grid-template-columns: var(--rz-vb-columns, minmax(0, 1fr) auto);
      align-items: center;
      gap: var(--ha-space-2, 8px) var(--ha-space-3, 12px);
      margin: var(--rz-vb-margin, var(--ha-space-2, 8px));
      padding: var(--rz-vb-padding, var(--ha-space-2, 8px) var(--ha-space-2, 8px) var(--ha-space-2, 8px) var(--ha-space-3, 12px));
      border: 1px solid transparent;
      border-radius: max(4px, calc(var(--ha-card-border-radius, 12px) - var(--ha-space-2, 8px)));
      background-color: var(--card-background-color, #fff);
      background-image: linear-gradient(var(--rz-vb-tint), var(--rz-vb-tint));
      color: var(--primary-text-color, #212121);
      font-size: var(--ha-font-size-m, 14px);
      line-height: 1.43;
    }
    .body {
      display: flex;
      align-items: flex-start;
      gap: var(--ha-space-3, 12px);
      min-inline-size: 0;
    }
    .icon {
      flex: none;
      inline-size: 24px;
      block-size: 24px;
      margin-block: -2px;
      display: var(--rz-vb-icon, block);
      color: var(--rz-vb-mark);
      fill: currentColor;
    }
    .message {
      margin: 0;
      min-inline-size: 0;
      overflow-wrap: break-word;
      hyphens: var(--rz-vb-hyphens, manual);
      text-wrap: pretty;
    }
    .action {
      justify-self: var(--rz-vb-action-align, end);
      min-block-size: 40px;
      margin-inline-start: var(--rz-vb-action-indent, 0);
      padding: var(--rz-vb-action-padding, 0 var(--ha-space-4, 16px));
      border: 1px solid currentColor;
      border-radius: var(--ha-border-radius-pill, 9999px);
      background: transparent;
      color: inherit;
      font: inherit;
      font-weight: var(--ha-font-weight-medium, 500);
      white-space: var(--rz-vb-action-wrap, nowrap);
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    .action:hover {
      background: color-mix(in srgb, currentColor 8%, transparent);
    }
    .action:active {
      background: color-mix(in srgb, currentColor 16%, transparent);
    }
    .action[aria-disabled="true"] {
      cursor: progress;
    }
    .action:focus-visible {
      outline: 2px solid currentColor;
      outline-offset: 2px;
    }
    @container rz-version-banner (inline-size < 400px) {
      .stuck {
        --rz-vb-columns: minmax(0, 1fr);
        --rz-vb-action-align: start;
        --rz-vb-action-indent: calc(24px + var(--ha-space-3, 12px));
      }
    }
    @container rz-version-banner (inline-size < 340px) {
      .banner {
        --rz-vb-columns: minmax(0, 1fr);
        --rz-vb-action-align: start;
        --rz-vb-action-indent: calc(24px + var(--ha-space-3, 12px));
      }
    }
    @container rz-version-banner (inline-size < 180px) {
      .banner {
        --rz-vb-margin: var(--ha-space-1, 4px);
        --rz-vb-padding: var(--ha-space-2, 8px);
        --rz-vb-icon: none;
        --rz-vb-hyphens: auto;
        --rz-vb-action-align: stretch;
        --rz-vb-action-indent: 0px;
        --rz-vb-action-padding: 0 var(--ha-space-2, 8px);
        --rz-vb-action-wrap: normal;
      }
    }
    @media (forced-colors: active) {
      .icon {
        color: CanvasText;
      }
    }
  `}};customElements.get(ra)||customElements.define(ra,ts);function ns(e,t){return t.preview||!e?O:E`<rz-version-banner-r3
    .hass=${e}
    .domain=${t.domain}
    .version=${t.version}
    .name=${t.name}
  ></rz-version-banner-r3>`}var rs=o`
  :host {
    display: block;
  }
  .editor {
    padding: var(--ha-space-4, 16px);
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-3, 12px);
  }
  ha-form {
    display: block;
  }
`;function Z(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}function is(e,t,n){let r=new CustomEvent(t,{detail:n,bubbles:!0,composed:!0});e.dispatchEvent(r)}var Q=class extends F{constructor(...e){super(...e),this._config={type:`nextbike-austria-card`,entities:[]},this._computeLabel=e=>{let t=`ui.panel.lovelace.editor.card.generic.${e.name}`,n=this.hass?.localize?.(t);if(n)return n;let r=this._t(e.name);return r===e.name?e.name:r},this._computeHelper=e=>{let t=`${e.name}_helper`,n=this._t(t);return n===t?void 0:n},this._onFormChanged=e=>{let t=e.detail.value,n=t.entities,r=Array.isArray(n)?n.filter(e=>typeof e==`string`&&e.length>0).map(e=>({entity:e})):[],i=B({...t,entities:r});this._config=i,is(this,`config-changed`,{config:i})}}static{this.styles=rs}setConfig(e){this._config=B(e)}_t(e){return tr(this.hass,e)}_schema(){return[{name:`entities`,required:!0,selector:{entity:{multiple:!0,filter:{domain:`sensor`,integration:`nextbike_austria`}}}},{name:`layout`,selector:{select:{mode:`dropdown`,options:[{value:`stacked`,label:this._t(`layout_stacked`)},{value:`tabs`,label:this._t(`layout_tabs`)}]}}},{type:`expandable`,name:`display`,title:this._t(`section_display`),flatten:!0,schema:[{name:`hide_header`,selector:{boolean:{}}},{name:`show_rack`,selector:{boolean:{}}},{name:`show_legend`,selector:{boolean:{}}},{name:`show_battery`,selector:{boolean:{}}},{name:`show_ebikes`,selector:{boolean:{}}},{name:`show_docks`,selector:{boolean:{}}},{name:`show_flags`,selector:{boolean:{}}},{name:`show_timestamp`,selector:{boolean:{}}},{name:`show_rent_button`,selector:{boolean:{}}},{name:`hide_attribution`,selector:{boolean:{}}}]}]}_formData(){let e=(this._config.entities??[]).map(e=>e.entity).filter(e=>typeof e==`string`&&e.length>0);return{...this._config,entities:e}}render(){if(!this._config)return O;let e=this.hass?this._config.entities.map(e=>e.entity).filter(e=>!this.hass.states[e]):[];return E`
      <div class="editor">
        <ha-form
          .hass=${this.hass}
          .data=${this._formData()}
          .schema=${this._schema()}
          .computeLabel=${this._computeLabel}
          .computeHelper=${this._computeHelper}
          @value-changed=${this._onFormChanged}
        ></ha-form>
        ${e.map(e=>E`
            <ha-alert alert-type="warning">
              ${this._t(`entity_missing`).replace(`{entity}`,e)}
            </ha-alert>
          `)}
      </div>
    `}};Z([I({attribute:!1})],Q.prototype,`hass`,void 0),Z([L()],Q.prototype,`_config`,void 0),Q=Z([an(`nextbike-austria-card-editor`)],Q);var $=class extends F{constructor(...e){super(...e),this.preview=!1,this._config={type:`nextbike-austria-card`,entities:[]},this._activeTab=0,this._tickTimer=null,this._resolvedEntitiesMemo=null}static{this.styles=nr}setConfig(e){if(typeof e!=`object`||!e||Array.isArray(e))throw Error(`nextbike-austria-card: config must be an object`);this._config=B(e)}connectedCallback(){super.connectedCallback(),this._tickTimer||=setInterval(()=>this.requestUpdate(),6e4)}disconnectedCallback(){super.disconnectedCallback(),this._tickTimer&&=(clearInterval(this._tickTimer),null)}willUpdate(e){if(this._resolvedEntitiesMemo=null,e.has(`_config`)||e.has(`hass`)){let e=this._resolveEntities();this._config.layout===`tabs`&&e.length>=2&&this._activeTab>=e.length&&(this._activeTab=0)}}shouldUpdate(e){if(!this._config)return!1;if(e.size===0||e.has(`_config`)||e.has(`_activeTab`)||e.has(`preview`)||e.has(`layout`))return!0;if(!e.has(`hass`))return!1;let t=e.get(`hass`);return t?this.hass?t.language!==this.hass.language||[...this._resolveEntities(this.hass,!1),...this._config.entities].some(e=>t.states[e.entity]!==this.hass.states[e.entity]):!1:!0}getCardSize(){let e=this.hass?this._resolveEntities().length||1:this._config.entities.length||1;return Math.min(12,3+e*3)}getGridOptions(){return{columns:12,rows:`auto`,min_columns:6,min_rows:3}}static getConfigElement(){return document.createElement(`nextbike-austria-card-editor`)}static getStubConfig(e){let t=sr(e)[0];return{entities:t?[{entity:t}]:[]}}_t(e){return er(this.hass,e)}_resolveEntities(e=this.hass,t=!0){let n=t&&e===this.hass;if(n&&this._resolvedEntitiesMemo!==null)return this._resolvedEntitiesMemo;let r=Array.isArray(this._config?.entities)?this._config.entities.filter(t=>e?.states[t.entity]):[],i;if(r.length)i=r;else{let t=sr(e)[0];i=t?[{entity:t}]:[]}return n&&(this._resolvedEntitiesMemo=i),i}render(){if(!this.hass||!this._config)return O;let e=this._resolveEntities(),t=this._config.layout===`tabs`&&e.length>=2,n=e.map(e=>this.hass?.states[e.entity]?.attributes?.attribution).find(e=>typeof e==`string`&&e.length>0)||`Data: nextbike GmbH, CC0-1.0`,r;if(!e.length)r=this._renderEmpty();else if(t){let t=e[this._activeTab]??e[0];r=this._renderStation(t,this._activeTab)}else r=e.map(e=>this._renderStation(e));return E`
      <ha-card>
        ${ns(this.hass,{domain:cn,version:ln,name:`Nextbike Austria`,preview:this.preview})}
        ${t?this._renderTabs(e):O}
        <div class="wrap">
          ${this._renderMissing()}
          ${r}
          ${this._config.hide_attribution?O:E`<div class="attr">${n}</div>`}
        </div>
      </ha-card>
    `}_renderMissing(){return this._config.entities.filter(e=>!this.hass?.states[e.entity]).map(e=>E`<ha-alert alert-type="warning"
            >${this._t(`entity_unavailable`).replace(`{entity}`,e.entity)}</ha-alert
          >`)}_renderEmpty(){return E`<div class="empty-state" role="status">${this._t(`no_entities_available`)}</div>`}_renderTabs(e){return E`
      <div class="tabs" role="tablist" aria-label=${this._t(`stations`)}>
        ${e.map((t,n)=>{let r=ni(this.hass?.states[t.entity]?.attributes||{},t.entity),i=r!==t.entity,a=n===this._activeTab;return E`
            <button
              type="button"
              role="tab"
              id=${`nbtab-${n}`}
              aria-controls=${`nbpanel-${n}`}
              class="tab ${a?`active`:``}"
              aria-selected=${a?`true`:`false`}
              tabindex=${a?`0`:`-1`}
              @click=${()=>this._setActiveTab(n)}
              @keydown=${t=>this._onTabKeydown(t,n,e.length)}
            >
              ${i?E`<span lang="de">${r}</span>`:r}
            </button>
          `})}
      </div>
    `}_setActiveTab(e){Number.isFinite(e)&&e!==this._activeTab&&(this._activeTab=e)}_onTabKeydown(e,t,n){let r=t;switch(e.key){case`ArrowRight`:r=(t+1)%n;break;case`ArrowLeft`:r=(t-1+n)%n;break;case`Home`:r=0;break;case`End`:r=n-1;break;default:return}e.preventDefault(),this._setActiveTab(r),this.updateComplete.then(()=>{(this.shadowRoot?.querySelectorAll(`.tabs [role="tab"]`))?.[r]?.focus()})}_renderStation(e,t){let n=this.hass?.states[e.entity];if(!n)return E`<div class="empty-state" role="status">${this._t(`no_entities_unavailable`)}</div>`;let r=n.attributes||{},i=ai(r),a=ci(i),o=ta(ii(n.state),r),s=ni(r,e.entity),c=typeof t==`number`;return E`
      <section
        class="station"
        aria-label=${s}
        role=${c?`tabpanel`:O}
        id=${c?`nbpanel-${t}`:O}
        aria-labelledby=${c?`nbtab-${t}`:O}
        tabindex=${c?`-1`:O}
        style=${`--nb-accent:${i};--nb-accent-ink:${a};--nb-stripe-edge:${li(a)};`}
      >
        ${this._config.hide_header?O:this._renderHeader(r,s)}
        ${n.state===`unavailable`?this._renderUnreachable():E`
              ${this._renderHero(o,V(r.num_docks_available,null))}
              ${this._config.show_rack&&o.capacity!==null&&o.capacity>0?this._renderRack(o,o.capacity):O}
              ${this._config.show_flags?this._renderFlags(r):O}
              ${this._renderFooter(r,ar(r.rental_uri))}
            `}
      </section>
    `}_renderUnreachable(){return E`<div class="empty-state" role="status" aria-live="polite">
      <div class="empty-title">${this._t(`unreachable`)}</div>
      <div class="empty-detail">${this._t(`unreachable_detail`)}</div>
    </div>`}_renderHeader(e,t){let n=typeof e.friendly_name==`string`&&e.friendly_name.length>0,r=ea(e);return E`<header class="header">
      <div class="icon-tile" aria-hidden="true">
        <ha-icon icon="mdi:bicycle"></ha-icon>
      </div>
      <div class="header-text">
        <h2 class="title">
          ${n?E`<span lang="de">${t}</span>`:t}
        </h2>
        <p class="subtitle">${di(e)}</p>
      </div>
      ${r?E`
            <a
              class="icon-action"
              href=${r}
              target="_blank"
              rel="noopener noreferrer"
              aria-label=${`${this._t(`open_map`)}: ${t}`}
              title=${this._t(`open_map`)}
            >
              <ha-icon icon="mdi:map-marker" aria-hidden="true"></ha-icon>
            </a>
          `:O}
    </header>`}_renderHero(e,t){let n=e.bikes===1?this._t(`bike`):this._t(`bikes`),r=this._config.show_ebikes&&this._config.show_battery&&typeof e.batteryPct==`number`&&e.batterySamples>0?e.batteryPct:null,i=this._renderPills(e.ebikes,r,t,e.capacity);return E`
      <div class="hero">
        <div class="metric">
          <div class="metric-value">
            <span class="metric-num">${e.bikes}</span>
            ${e.capacity===null?O:E`<span class="metric-of">/ ${e.capacity}</span>`}
          </div>
          <div class="metric-label">${n}</div>
        </div>
        ${i.length?E`<div class="chip-row">${i}</div>`:O}
      </div>
    `}_renderPills(e,t,n,r){let i=[];if(this._config.show_ebikes&&typeof e==`number`&&Number.isFinite(e)&&e>0&&i.push(E`
        <span class="chip ebike">
          <ha-icon icon="mdi:lightning-bolt" aria-hidden="true"></ha-icon>${e}
          ${this._t(`ebikes`)}
        </span>
      `),t!==null&&i.push(E`
        <span class="chip muted">
          <ha-icon icon=${ui(t)} aria-hidden="true"></ha-icon>${Math.round(t)}%
          ${this._t(`battery_avg`)}
        </span>
      `),this._config.show_docks&&n!==null&&r!==null){let e=n===1?this._t(`dock`):this._t(`docks`);i.push(E`
        <span class="chip muted">
          <ha-icon icon="mdi:parking" aria-hidden="true"></ha-icon>${n} ${e}
        </span>
      `)}return i}_renderRack(e,t){let n=na(e,t,!!this._config.show_battery);return E`
      <div class="rack-block">
        <div class="rack" role="group" aria-label=${this._t(`rack_summary`).replace(`{available}`,String(n.bikes)).replace(`{capacity}`,String(t))}>
          ${this._bikeSlots(n)}
          ${this._dockSlots(n,e)}
          ${n.overflow>0?E`<span class="rack-note"
                ><span aria-hidden="true">+${n.overflow}</span
                ><span class="visually-hidden"
                  >${this._t(`overflow_more`).replace(`{n}`,String(n.overflow))}</span
                ></span
              >`:O}
        </div>
        ${this._config.show_legend?this._renderLegend({hasClassicVisible:n.bikes>n.ebikes,hasEbikes:n.hasEbikes,hasOverflow:n.overflow>0,hasEmptyVisible:n.empty>0,battery:n.showBattery&&typeof e.batteryPct==`number`?{pct:e.batteryPct,color:ei(e.batteryPct)}:null,hasReservedVisible:n.reserved>0,hasDisabledVisible:n.disabled>0}):O}
      </div>
    `}_bikeSlots(e){let t=[];for(let n=0;n<e.ebikes;n++)t.push(this._ebikeSlot(e.perBike[n]||null,e));for(let n=0;n<e.bikes-e.ebikes;n++){let r=e.classicNames[n]||this._t(`legend_bike`);t.push(E`
        <div
          class="slot filled"
          role="img"
          aria-label=${r}
          title=${r}
        ></div>
      `)}return t}_ebikeSlot(e,t){let n=e?.type||t.ebikeFallbackType||this._t(`legend_ebike`);if(e&&t.showBattery&&typeof e.pct==`number`){let t=e.pct,r=ei(t),i=`${n} · ${Math.round(t)}%`;return E`
        <div
          class="slot filled ebike battery"
          role="img"
          aria-label=${i}
          style=${`--bat-pct:${t}%;--bat-color:${r};`}
          title=${i}
        ></div>
      `}let r=t.showBattery?`${n} · ${this._t(`battery_unknown`)}`:n;return E`
      <div
        class="slot filled ebike"
        role="img"
        aria-label=${r}
        title=${r}
      ></div>
    `}_dockSlots(e,t){let n=[],r=(e,t)=>e?`${e} · ${t}`:t,i=this._t(`reserved`);for(let a=0;a<e.reserved;a++){let e=r(t.reservedTypes[a],i);n.push(E`
        <div
          class="slot reserved"
          role="img"
          aria-label=${e}
          title=${e}
        >
          <ha-icon icon="mdi:lock" aria-hidden="true"></ha-icon>
        </div>
      `)}let a=this._t(`disabled`);for(let i=0;i<e.disabled;i++){let e=r(t.disabledTypes[i],a);n.push(E`
        <div
          class="slot disabled"
          role="img"
          aria-label=${e}
          title=${e}
        >
          <ha-icon icon="mdi:wrench" aria-hidden="true"></ha-icon>
        </div>
      `)}let o=this._t(`legend_empty`);for(let t=0;t<e.empty;t++)n.push(E`
        <div
          class="slot empty"
          role="img"
          aria-label=${o}
          title=${o}
        ></div>
      `);return n}_renderLegend(e){let{hasClassicVisible:t,hasEbikes:n,hasOverflow:r,hasEmptyVisible:i,battery:a,hasReservedVisible:o,hasDisabledVisible:s}=e,c=[];return t&&c.push(E`
        <div class="legend-item">
          <dt class="legend-swatch filled" aria-hidden="true"></dt>
          <dd>${this._t(`legend_bike`)}</dd>
        </div>
      `),n&&c.push(E`
        <div class="legend-item">
          <dt class=${a?`legend-swatch ebike battery`:`legend-swatch ebike`} aria-hidden="true"></dt>
          <dd>${this._t(`legend_ebike`)}</dd>
        </div>
      `),o&&c.push(E`
        <div class="legend-item">
          <dt class="legend-swatch reserved" aria-hidden="true">
            <ha-icon icon="mdi:lock"></ha-icon>
          </dt>
          <dd>${this._t(`legend_reserved`)}</dd>
        </div>
      `),s&&c.push(E`
        <div class="legend-item">
          <dt class="legend-swatch disabled" aria-hidden="true">
            <ha-icon icon="mdi:wrench"></ha-icon>
          </dt>
          <dd>${this._t(`legend_disabled`)}</dd>
        </div>
      `),i&&c.push(E`
        <div class="legend-item">
          <dt class="legend-swatch empty" aria-hidden="true"></dt>
          <dd>${this._t(`legend_empty`)}</dd>
        </div>
      `),r&&c.push(E`
        <div class="legend-item">
          <dt class="legend-overflow" aria-hidden="true">+N</dt>
          <dd>${this._t(`legend_overflow`)}</dd>
        </div>
      `),E`<dl class="legend">${c}</dl>`}_renderFlags(e){let t=[];return e.is_installed===!1&&t.push(E`
        <span class="flag err">
          <ha-icon icon="mdi:alert-circle" aria-hidden="true"></ha-icon>${this._t(`offline`)}
        </span>
      `),e.is_renting===!1&&t.push(E`
        <span class="flag warn">
          <ha-icon icon="mdi:cancel" aria-hidden="true"></ha-icon>${this._t(`no_rental`)}
        </span>
      `),e.is_returning===!1&&t.push(E`
        <span class="flag warn">
          <ha-icon icon="mdi:cancel" aria-hidden="true"></ha-icon>${this._t(`no_return`)}
        </span>
      `),e.is_virtual_station===!0&&t.push(E`
        <span class="flag">
          <ha-icon icon="mdi:map-marker-radius" aria-hidden="true"></ha-icon>${this._t(`virtual_station`)}
        </span>
      `),t.length?E`<div class="flags">${t}</div>`:O}_renderFooter(e,t){let n=!!this._config.show_rent_button&&!!t,r=this._config.show_timestamp?ti(e.last_reported,e=>this._t(e)):null;return!n&&!r?O:E`
      <div class="actions">
        ${n?E`
              <a
                class="btn-primary"
                href=${t}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ha-icon
                  icon="mdi:cellphone-arrow-down"
                  aria-hidden="true"
                ></ha-icon>
                ${this._t(`rent_in_app`)}
              </a>
            `:O}
        ${r?E`<span class="timestamp"
              >${this._t(`last_updated`)} ${r}</span
            >`:O}
      </div>
    `}};Z([I({attribute:!1})],$.prototype,`hass`,void 0),Z([I({reflect:!0})],$.prototype,`layout`,void 0),Z([I({type:Boolean})],$.prototype,`preview`,void 0),Z([L()],$.prototype,`_config`,void 0),Z([L()],$.prototype,`_activeTab`,void 0),$=Z([an(`nextbike-austria-card`)],$);var as=window;as.customCards??=[],as.customCards.push({type:`nextbike-austria-card`,name:`Nextbike Austria Card`,description:`Station dashboard for nextbike-operated bike-sharing in Austria — bikes, docks, e-bikes, rental deep-link.`,preview:!0,documentationURL:`https://github.com/rolandzeiner/nextbike-austria`,getEntitySuggestion:(e,t)=>!t.startsWith(`sensor.`)||e?.entities?.[t]?.platform!==`nextbike_austria`?null:{config:{type:`custom:nextbike-austria-card`,entities:[{entity:t}]}}});