import{An as sp,B as ru$1,Bn as zE,Bt as Wn,Dn as re,E as fu,En as rc,Et as Op,F as os,Fn as uE,Ft as Uo,Gt as YE,I as ou,Jt as Zf,Kt as ZE,L as pn,Ln as xe$1,Mt as Te$1,N as mt,Nt as Tg,O as hn,On as rg,Ot as Pk,Pt as U,Q as rt,Qt as ar,Rn as yE,Rt as Vk,S as du,Sn as oc,St as OE,T as fn,Tn as qf,U as uu,Ut as Xf,Vn as zf,Vt as XE,W as w$1,Wt as Xo,X as je$1,Xt as al,Y as Vr,Z as nt,_ as cs,_t as Kf,bt as Ms,c as Po,d as _s,dt as Hf,en as cE,et as $f,f as _u,gn as kk,gt as Jf,h as bu,ht as JE,in as fI,it as BI,j as ls,jt as RI,kn as ru,kt as Qf,l as Qo,mn as jk,n as D,nn as ce,o as Is,on as gp,ot as CI,p as ae,pt as I,q as Hr,r as E$1,rn as ep,rt as A,s as Jc,sn as hI,st as Cp,t as Cu,tt as $g,u as Xc,un as ic,ut as Gl,v as cu,vt as LE,w as eu,wn as pE,xn as oa,xt as My,y as de,yt as LI,zt as W}from"./main-2AI6PEY6.js";function z(...i){if(i){let e=[];for(let t=0;t<i.length;t++){let o=i[t];if(!o)continue;let n=typeof o;if(n===`string`||n===`number`)e.push(o);else if(n===`object`){let r=Array.isArray(o)?[z(...o)]:Object.entries(o).map(([a,l])=>l?a:void 0);e=r.length?e.concat(r.filter(a=>!!a)):e}}return e.join(` `).trim()}}function Ue({skipUndefined:i=!1},...e){return e?.reduce((t,o={})=>{for(let n in o){let r=o[n];if(!(i&&r===void 0))if(n===`style`)t.style=U(U({},t.style),o.style);else if(n===`class`||n===`className`)t[n]=z(t[n],o[n]);else if(hn(r)){let a=t[n];t[n]=a?(...l)=>{a(...l),r(...l)}:r}else t[n]=r}return t},{})}function Ht(...i){return Ue({skipUndefined:!1},...i)}var wt={};function bt(i=`pui_id_`){return Object.hasOwn(wt,i)||(wt[i]=0),wt[i]++,`${i}${wt[i]}`}var Se=(()=>{class i extends _s{name=`common`;static ɵfac=(()=>{let t;return function(n){return(t||(t=$g(i)))(n||i)}})();static ɵprov=ce({token:i,factory:i.ɵfac,providedIn:`root`})}return i})();var X=new A(`PARENT_INSTANCE`);var je={};var E=(()=>{class i{document=I(Wn);platformId=I(rg);el=I(ar);injector=I(re);cd=I(Pk);renderer=I(oa);config=I(Qo);$parentInstance=I(X,{optional:!0,skipSelf:!0})??void 0;baseComponentStyle=I(Se);baseStyle=I(_s);scopedStyleEl;parent=this.$params.parent;cn=z;_themeScopedListener;themeChangeListenerMap=/* @__PURE__ */ new Map;_styleCache;dt=kk();unstyled=kk();pt=kk();ptOptions=kk();$attrSelector=bt(`pc`);get $name(){return this.componentName||`UnknownComponent`}get $hostName(){return this.hostName}get $el(){return this.el?.nativeElement}directivePT=Ms(void 0);directiveUnstyled=Ms(void 0);$unstyled=BI(()=>this.unstyled()??this.directiveUnstyled()??this.config?.unstyled()??!1);$pt=BI(()=>D(this.pt()||this.directivePT(),this.$params));get $globalPT(){return this._getPT(this.config?.pt(),void 0,t=>D(t,this.$params))}get $defaultPT(){return this._getPT(this.config?.pt(),void 0,t=>this._getOptionValue(t,this.$hostName||this.$name,this.$params)||D(t,this.$params))}get $style(){let t=this._getHostInstance(this)?.$style,o=this._componentStyle,n=this._styleCache;if(!n||n.hostStyle!==t||n.componentStyle!==o){let r=U(U({theme:void 0,css:void 0,classes:void 0,inlineStyles:void 0},t),o);return this._styleCache={hostStyle:t,componentStyle:o,style:r},r}return n.style}get $styleOptions(){return{nonce:this.config?.csp().nonce}}get $params(){let t=this._getHostInstance(this)||this.$parentInstance;return{instance:this,parent:{instance:t}}}onInit(){}onChanges(t){}onDoCheck(){}onAfterContentInit(){}onAfterContentChecked(){}onAfterViewInit(){}onAfterViewChecked(){}onDestroy(){}constructor(){ru(t=>{this.document&&!Vr(this.platformId)&&(this.dt()?(this._loadScopedThemeStyles(this.dt()),this._themeScopedListener=()=>this._loadScopedThemeStyles(this.dt()),this._themeChangeListener(`_themeScopedListener`,this._themeScopedListener)):this._unloadScopedThemeStyles()),t(()=>{this._offThemeChangeListener(`_themeScopedListener`)})}),ru(t=>{this.document&&!Vr(this.platformId)&&(this.$unstyled()||(this._loadCoreStyles(),this._themeChangeListener(`_loadCoreStyles`,this._loadCoreStyles))),t(()=>{this._offThemeChangeListener(`_loadCoreStyles`)})}),this._hook(`onBeforeInit`)}ngOnInit(){this._loadCoreStyles(),this._loadStyles(),this.onInit(),this._hook(`onInit`)}ngOnChanges(t){this.onChanges(t),this._hook(`onChanges`,t)}ngDoCheck(){this.onDoCheck(),this._hook(`onDoCheck`)}ngAfterContentInit(){this.onAfterContentInit(),this._hook(`onAfterContentInit`)}ngAfterContentChecked(){this.onAfterContentChecked(),this._hook(`onAfterContentChecked`)}ngAfterViewInit(){this.$el?.setAttribute(this.$attrSelector,``),this.onAfterViewInit(),this._hook(`onAfterViewInit`)}ngAfterViewChecked(){this.onAfterViewChecked(),this._hook(`onAfterViewChecked`)}ngOnDestroy(){this._removeThemeListeners(),this._unloadScopedThemeStyles(),this.onDestroy(),this._hook(`onDestroy`)}_mergeProps(t,...o){return hn(t)?t(...o):Ht(...o)}_getHostInstance(t){return t?this.$hostName?this.$name===this.$hostName?t:this._getHostInstance(t.$parentInstance):t.$parentInstance:void 0}_getPropValue(t){return this[t]||this._getHostInstance(this)?.[t]}_getOptionValue(t,o=``,n={}){return fn(t,o,n)}_hook(t,...o){if(!this.$hostName&&(this.$pt()||this.config?.pt())){let n=this._usePT(this._getPT(this.$pt(),this.$name),this._getOptionValue,`hooks.${t}`),r=this._useDefaultPT(this._getOptionValue,`hooks.${t}`);n?.(...o),r?.(...o)}}_syncLoadedStyleNames(){let t=w$1.getTheme(),o=Cp(()=>this.config?.pt()),n=je,r=n.document!==this.document;(r||n.theme!==t||n.pt!==o)&&(Is.clearLoadedStyleNames(),r&&w$1.clearLoadedStyleNames(),n.document=this.document,n.theme=t,n.pt=o)}_load(){this._syncLoadedStyleNames(),Is.isStyleNameLoaded(`base`)||(this.baseStyle.loadBaseCSS(this.$styleOptions),this._loadGlobalStyles(),Is.setLoadedStyleName(`base`)),this._loadThemeStyles()}_loadStyles(){this._load(),this._themeChangeListener(`_load`,()=>this._load())}_loadGlobalStyles(){let t=this._useGlobalPT(this._getOptionValue,`global.css`,this.$params);E$1(t)&&this.baseStyle.load(t,U({name:`global`},this.$styleOptions))}_loadCoreStyles(){this._syncLoadedStyleNames(),!Is.isStyleNameLoaded(this.$style?.name)&&this.$style?.name&&(this.baseComponentStyle.loadCSS(this.$styleOptions),this.$style.loadCSS(this.$styleOptions),Is.setLoadedStyleName(this.$style.name))}_loadThemeStyles(){if(!(this.$unstyled()||this.config?.theme()===`none`)){if(!w$1.isStyleNameLoaded(`common`)){let{primitive:t,semantic:o,global:n,style:r}=this.$style?.getCommonTheme?.()||{};this.baseStyle.load(t?.css,U({name:`primitive-variables`},this.$styleOptions)),this.baseStyle.load(o?.css,U({name:`semantic-variables`},this.$styleOptions)),this.baseStyle.load(n?.css,U({name:`global-variables`},this.$styleOptions)),this.baseStyle.loadBaseStyle(U({name:`global-style`},this.$styleOptions),r),w$1.setLoadedStyleName(`common`)}if(!w$1.isStyleNameLoaded(this.$style?.name)&&this.$style?.name){let{css:t,style:o}=this.$style?.getComponentTheme?.()||{};this.$style?.load(t,U({name:`${this.$style?.name}-variables`},this.$styleOptions)),this.$style?.loadStyle(U({name:`${this.$style?.name}-style`},this.$styleOptions),o),w$1.setLoadedStyleName(this.$style?.name)}if(!w$1.isStyleNameLoaded(`layer-order`)){let t=this.$style?.getLayerOrderThemeCSS?.();this.baseStyle.load(t,U({name:`layer-order`,first:!0},this.$styleOptions)),w$1.setLoadedStyleName(`layer-order`)}}}_loadScopedThemeStyles(t){let{css:o}=this.$style?.getPresetTheme?.(t,`[${this.$attrSelector}]`)||{},n=this.$style?.load(o,U({name:`${this.$attrSelector}-${this.$style?.name}`},this.$styleOptions));this.scopedStyleEl=n?.el}_unloadScopedThemeStyles(){this.scopedStyleEl?.remove()}_themeChangeListener(t,o=()=>{}){this._offThemeChangeListener(t);let n=o.bind(this);this.themeChangeListenerMap.set(t,n),ae.on(`theme:change`,n)}_removeThemeListeners(){this._offThemeChangeListener(`_themeScopedListener`),this._offThemeChangeListener(`_loadCoreStyles`),this._offThemeChangeListener(`_load`)}_offThemeChangeListener(t){this.themeChangeListenerMap.has(t)&&(ae.off(`theme:change`,this.themeChangeListenerMap.get(t)),this.themeChangeListenerMap.delete(t))}_getPTValue(t={},o=``,n={},r=!0){let a=/./g.test(o)&&!!n[o.split(`.`)[0]],{mergeSections:l=!0,mergeProps:b=!1}=this._getPropValue(`ptOptions`)?.()||this.config?.ptOptions?.()||{},d=r?a?this._useGlobalPT(this._getPTClassValue,o,n):this._useDefaultPT(this._getPTClassValue,o,n):void 0,c=a?void 0:this._usePT(this._getPT(t,this.$hostName||this.$name),this._getPTClassValue,o,W(U({},n),{global:d||{}})),f=this._getPTDatasets(o);return l||!l&&c?b?this._mergeProps(b,d,c,f):U(U(U({},d),c),f):U(U({},c),f)}_getPTDatasets(t=``){let o=`data-pc-`,n=t===`root`&&E$1(this.$pt()?.[`data-pc-section`]);return t!==`transition`&&W(U({},t===`root`&&W(U({[`${o}name`]:pn(n?this.$pt()?.[`data-pc-section`]:this.$name)},n&&{[`${o}extend`]:pn(this.$name)}),{[`${this.$attrSelector}`]:``})),{[`${o}section`]:pn(t.includes(`.`)?t.split(`.`).at(-1)??``:t)})}_getPTClassValue(t,o,n){let r=this._getOptionValue(t,o,n);return de(r)||os(r)?{class:r}:r}_getPT(t,o=``,n){let r=(a,l=!1)=>{let b=n?n(a):a,d=pn(o),c=pn(this.$hostName||this.$name);return(l?d!==c?b?.[d]:void 0:b?.[d])??b};return t?.hasOwnProperty(`_usept`)?{_usept:t._usept,originalValue:r(t.originalValue),value:r(t.value)}:r(t,!0)}_usePT(t,o,n,r){let a=l=>o?.call(this,l,n,r);if(t?.hasOwnProperty(`_usept`)){let{mergeSections:l=!0,mergeProps:b=!1}=t._usept||this.config?.ptOptions()||{},d=a(t.originalValue),c=a(t.value);return d===void 0&&c===void 0?void 0:de(c)?c:de(d)?d:l||!l&&c?b?this._mergeProps(b,d,c):U(U({},d),c):c}return a(t)}_useGlobalPT(t,o,n){return this._usePT(this.$globalPT,t,o,n)}_useDefaultPT(t,o,n){return this._usePT(this.$defaultPT,t,o,n)}ptm(t=``,o={}){return this._getPTValue(this.$pt(),t,U(U({},this.$params),o))}ptms(t,o={}){return t.reduce((n,r)=>(n=Ht(n,this.ptm(r,o))||{},n),{})}ptmo(t={},o=``,n={}){return this._getPTValue(t,o,U({instance:this},n),!1)}cx(t,o={}){return this.$unstyled()?void 0:z(this._getOptionValue(this.$style.classes,t,U(U({},this.$params),o)))}sx(t=``,o=!0,n={}){if(o){let r=this._getOptionValue(this.$style.inlineStyles,t,U(U({},this.$params),n)),a=this._getOptionValue(this.baseComponentStyle.inlineStyles,t,U(U({},this.$params),n));return U(U({},a),r)}}static ɵfac=function(o){return new(o||i)};static ɵdir=pE({type:i,inputs:{dt:[1,`dt`],unstyled:[1,`unstyled`],pt:[1,`pt`],ptOptions:[1,`ptOptions`]},features:[RI([Se,_s]),Tg]})}return i})();var _t=class i{static zindex=1e3;static calculatedScrollbarWidth=null;static calculatedScrollbarHeight=null;static browser;static addClass(e,t){e&&t&&(e.classList?e.classList.add(t):e.className+=` `+t)}static addMultipleClasses(e,t){if(e&&t)if(e.classList){let o=t.trim().split(` `);for(let n=0;n<o.length;n++)e.classList.add(o[n])}else{let o=t.split(` `);for(let n=0;n<o.length;n++)e.className+=` `+o[n]}}static removeClass(e,t){e&&t&&(e.classList?e.classList.remove(t):e.className=e.className.replace(new RegExp(`(^|\\b)`+t.split(` `).join(`|`)+`(\\b|$)`,`gi`),` `))}static removeMultipleClasses(e,t){e&&t&&[t].flat().filter(Boolean).forEach(o=>o.split(` `).forEach(n=>this.removeClass(e,n)))}static hasClass(e,t){return e&&t?e.classList?e.classList.contains(t):new RegExp(`(^| )`+t+`( |$)`,`gi`).test(e.className):!1}static siblings(e){return Array.prototype.filter.call(e.parentNode.children,function(t){return t!==e})}static find(e,t){return Array.from(e.querySelectorAll(t))}static findSingle(e,t){return this.isElement(e)?e.querySelector(t):null}static index(e){let t=e.parentNode.childNodes,o=0;for(var n=0;n<t.length;n++){if(t[n]==e)return o;t[n].nodeType==1&&o++}return-1}static indexWithinGroup(e,t){let o=e.parentNode?e.parentNode.childNodes:[],n=0;for(var r=0;r<o.length;r++){if(o[r]==e)return n;o[r].attributes&&o[r].attributes[t]&&o[r].nodeType==1&&n++}return-1}static appendOverlay(e,t,o=`self`){o!==`self`&&e&&t&&this.appendChild(e,t)}static alignOverlay(e,t,o=`self`,n=!0){e&&t&&(n&&(e.style.minWidth=`${i.getOuterWidth(t)}px`),o===`self`?this.relativePosition(e,t):this.absolutePosition(e,t))}static relativePosition(e,t,o=!0){let n=V=>{if(V)return getComputedStyle(V).getPropertyValue(`position`)===`relative`?V:n(V.parentElement)},r=e.offsetParent?{width:e.offsetWidth,height:e.offsetHeight}:this.getHiddenElementDimensions(e),a=t.offsetHeight,l=t.getBoundingClientRect(),b=this.getWindowScrollTop(),d=this.getWindowScrollLeft(),c=this.getViewport(),y=n(e)?.getBoundingClientRect()||{top:-1*b,left:-1*d},T,A,Y=`top`;l.top+a+r.height>c.height?(T=l.top-y.top-r.height,Y=`bottom`,l.top+T<0&&(T=-1*l.top)):(T=a+l.top-y.top,Y=`top`);let gt=l.left+r.width-c.width,kt=l.left-y.left;if(r.width>c.width?A=(l.left-y.left)*-1:gt>0?A=kt-gt:A=l.left-y.left,e.style.top=T+`px`,e.style.left=A+`px`,e.style.transformOrigin=Y,o){let V=eu(/-anchor-gutter$/)?.value;e.style.marginTop=Y===`bottom`?`calc(${V??`2px`} * -1)`:V??``}}static absolutePosition(e,t,o=!0){let n=e.offsetParent?{width:e.offsetWidth,height:e.offsetHeight}:this.getHiddenElementDimensions(e),r=n.height,a=n.width,l=t.offsetHeight,b=t.offsetWidth,d=t.getBoundingClientRect(),c=this.getWindowScrollTop(),f=this.getWindowScrollLeft(),y=this.getViewport(),T,A;d.top+l+r>y.height?(T=d.top+c-r,e.style.transformOrigin=`bottom`,T<0&&(T=c)):(T=l+d.top+c,e.style.transformOrigin=`top`),d.left+a>y.width?A=Math.max(0,d.left+f+b-a):A=d.left+f,e.style.top=T+`px`,e.style.left=A+`px`,o&&(e.style.marginTop=origin===`bottom`?`calc(var(--p-anchor-gutter) * -1)`:`calc(var(--p-anchor-gutter))`)}static getParents(e,t=[]){return e.parentNode===null?t:this.getParents(e.parentNode,t.concat([e.parentNode]))}static getScrollableParents(e){let t=[];if(e){let o=this.getParents(e),n=/(auto|scroll)/,r=a=>{let l=window.getComputedStyle(a,null);return n.test(l.getPropertyValue(`overflow`))||n.test(l.getPropertyValue(`overflowX`))||n.test(l.getPropertyValue(`overflowY`))};for(let a of o){let l=a.nodeType===1&&a.dataset.scrollselectors;if(l){let b=l.split(`,`);for(let d of b){let c=this.findSingle(a,d);c&&r(c)&&t.push(c)}}a.nodeType!==9&&r(a)&&t.push(a)}}return t}static getHiddenElementOuterHeight(e){e.style.visibility=`hidden`,e.style.display=`block`;let t=e.offsetHeight;return e.style.display=`none`,e.style.visibility=`visible`,t}static getHiddenElementOuterWidth(e){e.style.visibility=`hidden`,e.style.display=`block`;let t=e.offsetWidth;return e.style.display=`none`,e.style.visibility=`visible`,t}static getHiddenElementDimensions(e){let t={};return e.style.visibility=`hidden`,e.style.display=`block`,t.width=e.offsetWidth,t.height=e.offsetHeight,e.style.display=`none`,e.style.visibility=`visible`,t}static scrollInView(e,t){let o=getComputedStyle(e).getPropertyValue(`borderTopWidth`),n=o?parseFloat(o):0,r=getComputedStyle(e).getPropertyValue(`paddingTop`),a=r?parseFloat(r):0,l=e.getBoundingClientRect(),d=t.getBoundingClientRect().top+document.body.scrollTop-(l.top+document.body.scrollTop)-n-a,c=e.scrollTop,f=e.clientHeight,y=this.getOuterHeight(t);d<0?e.scrollTop=c+d:d+y>f&&(e.scrollTop=c+d-f+y)}static fadeIn(e,t){e.style.opacity=0;let o=+/* @__PURE__ */ new Date,n=0,r=function(){n=+e.style.opacity.replace(`,`,`.`)+((/* @__PURE__ */ new Date()).getTime()-o)/t,e.style.opacity=n,o=+/* @__PURE__ */ new Date,+n<1&&(window.requestAnimationFrame?window.requestAnimationFrame(r):setTimeout(r,16))};r()}static fadeOut(e,t){var o=1,n=50,a=n/t;let l=setInterval(()=>{o=o-a,o<=0&&(o=0,clearInterval(l)),e.style.opacity=o},n)}static getWindowScrollTop(){let e=document.documentElement;return(window.pageYOffset||e.scrollTop)-(e.clientTop||0)}static getWindowScrollLeft(){let e=document.documentElement;return(window.pageXOffset||e.scrollLeft)-(e.clientLeft||0)}static matches(e,t){var o=Element.prototype;return(o.matches||o.webkitMatchesSelector||o.mozMatchesSelector||o.msMatchesSelector||function(r){return[].indexOf.call(document.querySelectorAll(r),this)!==-1}).call(e,t)}static getOuterWidth(e,t){let o=e.offsetWidth;if(t){let n=getComputedStyle(e);o+=parseFloat(n.marginLeft)+parseFloat(n.marginRight)}return o}static getHorizontalPadding(e){let t=getComputedStyle(e);return parseFloat(t.paddingLeft)+parseFloat(t.paddingRight)}static getHorizontalMargin(e){let t=getComputedStyle(e);return parseFloat(t.marginLeft)+parseFloat(t.marginRight)}static innerWidth(e){let t=e.offsetWidth,o=getComputedStyle(e);return t+=parseFloat(o.paddingLeft)+parseFloat(o.paddingRight),t}static width(e){let t=e.offsetWidth,o=getComputedStyle(e);return t-=parseFloat(o.paddingLeft)+parseFloat(o.paddingRight),t}static getInnerHeight(e){let t=e.offsetHeight,o=getComputedStyle(e);return t+=parseFloat(o.paddingTop)+parseFloat(o.paddingBottom),t}static getOuterHeight(e,t){let o=e.offsetHeight;if(t){let n=getComputedStyle(e);o+=parseFloat(n.marginTop)+parseFloat(n.marginBottom)}return o}static getHeight(e){let t=e.offsetHeight,o=getComputedStyle(e);return t-=parseFloat(o.paddingTop)+parseFloat(o.paddingBottom)+parseFloat(o.borderTopWidth)+parseFloat(o.borderBottomWidth),t}static getWidth(e){let t=e.offsetWidth,o=getComputedStyle(e);return t-=parseFloat(o.paddingLeft)+parseFloat(o.paddingRight)+parseFloat(o.borderLeftWidth)+parseFloat(o.borderRightWidth),t}static getViewport(){let e=window,t=document,o=t.documentElement,n=t.getElementsByTagName(`body`)[0];return{width:o.clientWidth||e.innerWidth||n.clientWidth,height:o.clientHeight||e.innerHeight||n.clientHeight}}static getOffset(e){var t=e.getBoundingClientRect();return{top:t.top+(window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0),left:t.left+(window.pageXOffset||document.documentElement.scrollLeft||document.body.scrollLeft||0)}}static replaceElementWith(e,t){let o=e.parentNode;if(!o)throw`Can't replace element`;return o.replaceChild(t,e)}static getUserAgent(){if(navigator&&this.isClient())return navigator.userAgent}static isIE(){var e=window.navigator.userAgent;if(e.indexOf(`MSIE `)>0)return!0;if(e.indexOf(`Trident/`)>0){e.indexOf(`rv:`);return!0}return e.indexOf(`Edge/`)>0}static isIOS(){return/iPad|iPhone|iPod/.test(navigator.userAgent)&&!window.MSStream}static isAndroid(){return/(android)/i.test(navigator.userAgent)}static isTouchDevice(){return`ontouchstart`in window||navigator.maxTouchPoints>0}static appendChild(e,t){if(this.isElement(t))t.appendChild(e);else if(t&&t.el&&t.el.nativeElement)t.el.nativeElement.appendChild(e);else throw`Cannot append `+t+` to `+e}static removeChild(e,t){if(this.isElement(t))t.removeChild(e);else if(t.el&&t.el.nativeElement)t.el.nativeElement.removeChild(e);else throw`Cannot remove `+e+` from `+t}static removeElement(e){`remove`in Element.prototype?e.remove():e.parentNode?.removeChild(e)}static isElement(e){return typeof HTMLElement==`object`?e instanceof HTMLElement:e&&typeof e==`object`&&e!==null&&e.nodeType===1&&typeof e.nodeName==`string`}static calculateScrollbarWidth(e){if(e){let t=getComputedStyle(e);return e.offsetWidth-e.clientWidth-parseFloat(t.borderLeftWidth)-parseFloat(t.borderRightWidth)}else{if(this.calculatedScrollbarWidth!==null)return this.calculatedScrollbarWidth;let t=document.createElement(`div`);t.className=`p-scrollbar-measure`,document.body.appendChild(t);let o=t.offsetWidth-t.clientWidth;return document.body.removeChild(t),this.calculatedScrollbarWidth=o,o}}static calculateScrollbarHeight(){if(this.calculatedScrollbarHeight!==null)return this.calculatedScrollbarHeight;let e=document.createElement(`div`);e.className=`p-scrollbar-measure`,document.body.appendChild(e);let t=e.offsetHeight-e.clientHeight;return document.body.removeChild(e),this.calculatedScrollbarWidth=t,t}static invokeElementMethod(e,t,o){e[t].apply(e,o)}static clearSelection(){if(window.getSelection&&window.getSelection())window.getSelection()?.empty?window.getSelection()?.empty():window.getSelection()?.removeAllRanges&&(window.getSelection()?.rangeCount||0)>0&&(window.getSelection()?.getRangeAt(0)?.getClientRects()?.length||0)>0&&window.getSelection()?.removeAllRanges();else if(document.selection&&document.selection.empty)try{document.selection.empty()}catch{}}static getBrowser(){if(!this.browser){let e=this.resolveUserAgent();this.browser={},e.browser&&(this.browser[e.browser]=!0,this.browser.version=e.version),this.browser.chrome?this.browser.webkit=!0:this.browser.webkit&&(this.browser.safari=!0)}return this.browser}static resolveUserAgent(){let e=navigator.userAgent.toLowerCase(),t=/(chrome)[ \/]([\w.]+)/.exec(e)||/(webkit)[ \/]([\w.]+)/.exec(e)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(e)||/(msie) ([\w.]+)/.exec(e)||e.indexOf(`compatible`)<0&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(e)||[];return{browser:t[1]||``,version:t[2]||`0`}}static isInteger(e){return Number.isInteger?Number.isInteger(e):typeof e==`number`&&isFinite(e)&&Math.floor(e)===e}static isHidden(e){return!e||e.offsetParent===null}static isVisible(e){return e&&e.offsetParent!=null}static isExist(e){return e!==null&&typeof e<`u`&&e.nodeName&&e.parentNode}static focus(e,t){e&&document.activeElement!==e&&e.focus(t)}static getFocusableSelectorString(e=``){return`button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
        [href][clientHeight][clientWidth]:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
        input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
        select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
        textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
        [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
        [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
        .p-inputtext:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
        .p-button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e}`}static getFocusableElements(e,t=``){let o=this.find(e,this.getFocusableSelectorString(t)),n=[];for(let r of o){let a=getComputedStyle(r);this.isVisible(r)&&a.display!=`none`&&a.visibility!=`hidden`&&n.push(r)}return n}static getFocusableElement(e,t=``){let o=this.findSingle(e,this.getFocusableSelectorString(t));if(o){let n=getComputedStyle(o);if(this.isVisible(o)&&n.display!=`none`&&n.visibility!=`hidden`)return o}return null}static getFirstFocusableElement(e,t=``){let o=this.getFocusableElements(e,t);return o.length>0?o[0]:null}static getLastFocusableElement(e,t){let o=this.getFocusableElements(e,t);return o.length>0?o[o.length-1]:null}static getNextFocusableElement(e,t=!1){let o=i.getFocusableElements(e),n=0;if(o&&o.length>0){let r=o.indexOf(o[0].ownerDocument.activeElement);t?r==-1||r===0?n=o.length-1:n=r-1:r!=-1&&r!==o.length-1&&(n=r+1)}return o[n]}static generateZIndex(){return this.zindex=this.zindex||999,++this.zindex}static getSelection(){return window.getSelection?window.getSelection()?.toString():document.getSelection?document.getSelection()?.toString():document.selection?document.selection.createRange().text:null}static getTargetElement(e,t){if(!e)return null;switch(e){case`document`:return document;case`window`:return window;case`@next`:return t?.nextElementSibling;case`@prev`:return t?.previousElementSibling;case`@parent`:return t?.parentElement;case`@grandparent`:return t?.parentElement?.parentElement;default:let o=typeof e;if(o===`string`)return document.querySelector(e);if(o===`object`&&e.hasOwnProperty(`nativeElement`))return this.isExist(e.nativeElement)?e.nativeElement:void 0;let r=(a=>!!(a&&a.constructor&&a.call&&a.apply))(e)?e():e;return r&&r.nodeType===9||this.isExist(r)?r:null}}static isClient(){return!!(typeof window<`u`&&window.document&&window.document.createElement)}static getAttribute(e,t){if(e){let o=e.getAttribute(t);return isNaN(o)?o===`true`||o===`false`?o===`true`:o:+o}}static calculateBodyScrollbarWidth(){return window.innerWidth-document.documentElement.offsetWidth}static blockBodyScroll(e=`p-overflow-hidden`){document.body.style.setProperty(`--scrollbar-width`,this.calculateBodyScrollbarWidth()+`px`),this.addClass(document.body,e)}static unblockBodyScroll(e=`p-overflow-hidden`){document.body.style.removeProperty(`--scrollbar-width`),this.removeClass(document.body,e)}static createElement(e,t={},...o){if(e){let n=document.createElement(e);return this.setAttributes(n,t),n.append(...o),n}}static setAttribute(e,t=``,o){this.isElement(e)&&o!==null&&o!==void 0&&e.setAttribute(t,o)}static setAttributes(e,t={}){if(this.isElement(e)){let o=(n,r)=>{let a=e?.$attrs?.[n]?[e?.$attrs?.[n]]:[];return[r].flat().reduce((l,b)=>{if(b!=null){let d=typeof b;if(d===`string`||d===`number`)l.push(b);else if(d===`object`){let c=Array.isArray(b)?o(n,b):Object.entries(b).map(([f,y])=>n===`style`&&(y||y===0)?`${f.replace(/([a-z])([A-Z])/g,`$1-$2`).toLowerCase()}:${y}`:y?f:void 0);l=c.length?l.concat(c.filter(f=>!!f)):l}}return l},a)};Object.entries(t).forEach(([n,r])=>{if(r!=null){let a=n.match(/^on(.+)/);a?e.addEventListener(a[1].toLowerCase(),r):n===`pBind`?this.setAttributes(e,r):(r=n===`class`?[...new Set(o(`class`,r))].join(` `).trim():n===`style`?o(`style`,r).join(`;`).trim():r,(e.$attrs=e.$attrs||{})&&(e.$attrs[n]=r),e.setAttribute(n,r))}})}}static isFocusableElement(e,t=``){return this.isElement(e)?e.matches(`button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
                [href][clientHeight][clientWidth]:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
                input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
                select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
                textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
                [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
                [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t}`):!1}};function vo(){Jc({variableName:_u(`scrollbar.width`).name})}function Co(){Xc({variableName:_u(`scrollbar.width`).name})}var Ie=(()=>{class i extends E{autofocus=!1;focused=!1;platformId=I(rg);document=I(Wn);host=I(ar);onAfterContentChecked(){this.autofocus===!1?this.host.nativeElement.removeAttribute(`autofocus`):this.host.nativeElement.setAttribute(`autofocus`,!0),this.focused||this.autoFocus()}onAfterViewChecked(){this.focused||this.autoFocus()}autoFocus(){Hr(this.platformId)&&this.autofocus&&setTimeout(()=>{let t=_t.getFocusableElements(this.host?.nativeElement);t.length===0&&this.host.nativeElement.focus(),t.length>0&&t[0].focus(),this.focused=!0})}static ɵfac=(()=>{let t;return function(n){return(t||(t=$g(i)))(n||i)}})();static ɵdir=pE({type:i,selectors:[[``,`pAutoFocus`,``]],inputs:{autofocus:[0,`pAutoFocus`,`autofocus`]},features:[Hf]})}return i})();var w=(()=>{class i{el;renderer;pBind=kk(void 0);_attrs=Ms(void 0);attrs=BI(()=>this._attrs()||this.pBind());styles=BI(()=>this.attrs()?.style);classes=BI(()=>z(this.attrs()?.class));listeners=[];constructor(t,o){this.el=t,this.renderer=o,ru(()=>{let l=this.attrs()||{},{style:n,class:r}=l,a=Op(l,[`style`,`class`]);for(let[b,d]of Object.entries(a))if(b.startsWith(`on`)&&typeof d==`function`){let c=b.slice(2).toLowerCase();if(!this.listeners.some(f=>f.eventName===c)){let f=this.renderer.listen(this.el.nativeElement,c,d);this.listeners.push({eventName:c,unlisten:f})}}else d==null?this.renderer.removeAttribute(this.el.nativeElement,b):(this.renderer.setAttribute(this.el.nativeElement,b,d.toString()),b in this.el.nativeElement&&(this.el.nativeElement[b]=d))})}ngOnDestroy(){this.clearListeners()}setAttrs(t){Po(this._attrs(),t)||this._attrs.set(t)}clearListeners(){this.listeners.forEach(({unlisten:t})=>t()),this.listeners=[]}static ɵfac=function(o){return new(o||i)(Xo(ar),Xo(oa))};static ɵdir=pE({type:i,selectors:[[``,`pBind`,``]],hostVars:4,hostBindings:function(o,n){o&2&&(fI(n.styles()),hI(n.classes()))},inputs:{pBind:[1,`pBind`]}})}return i})();var xe=(()=>{class i{static ɵfac=function(o){return new(o||i)};static ɵmod=uE({type:i});static ɵinj=al({})}return i})();var We=`
    
    .p-badge {
        display: inline-flex;
        border-radius: dt('badge.border.radius');
        align-items: center;
        justify-content: center;
        padding: dt('badge.padding');
        background: dt('badge.primary.background');
        color: dt('badge.primary.color');
        font-size: dt('badge.font.size');
        font-weight: dt('badge.font.weight');
        min-width: dt('badge.min.width');
        height: dt('badge.height');
    }

    .p-badge-dot {
        width: dt('badge.dot.size');
        min-width: dt('badge.dot.size');
        height: dt('badge.dot.size');
        border-radius: 50%;
        padding: 0;
    }

    .p-badge-circle {
        padding: 0;
        border-radius: 50%;
    }

    .p-badge-secondary {
        background: dt('badge.secondary.background');
        color: dt('badge.secondary.color');
    }

    .p-badge-success {
        background: dt('badge.success.background');
        color: dt('badge.success.color');
    }

    .p-badge-info {
        background: dt('badge.info.background');
        color: dt('badge.info.color');
    }

    .p-badge-warn {
        background: dt('badge.warn.background');
        color: dt('badge.warn.color');
    }

    .p-badge-danger {
        background: dt('badge.danger.background');
        color: dt('badge.danger.color');
    }

    .p-badge-contrast {
        background: dt('badge.contrast.background');
        color: dt('badge.contrast.color');
    }

    .p-badge-sm {
        font-size: dt('badge.sm.font.size');
        min-width: dt('badge.sm.min.width');
        height: dt('badge.sm.height');
    }

    .p-badge-lg {
        font-size: dt('badge.lg.font.size');
        min-width: dt('badge.lg.min.width');
        height: dt('badge.lg.height');
    }

    .p-badge-xl {
        font-size: dt('badge.xl.font.size');
        min-width: dt('badge.xl.min.width');
        height: dt('badge.xl.height');
    }


    /* For Optimus (directive)*/
    .p-overlay-badge {
        position: relative;
    }

    .p-overlay-badge > .p-badge {
        position: absolute;
        top: 0;
        inset-inline-end: 0;
        transform: translate(50%, -50%);
        transform-origin: 100% 0;
        margin: 0;
    }
`;var qe={root:({instance:i})=>{let e=typeof i.value==`function`?i.value():i.value,t=typeof i.size==`function`?i.size():i.size,o=typeof i.badgeSize==`function`?i.badgeSize():i.badgeSize,n=typeof i.severity==`function`?i.severity():i.severity;return[`p-badge p-component`,{"p-badge-circle":E$1(e)&&String(e).length===1,"p-badge-dot":mt(e),"p-badge-sm":t===`small`||o===`small`,"p-badge-lg":t===`large`||o===`large`,"p-badge-xl":t===`xlarge`||o===`xlarge`,"p-badge-info":n===`info`,"p-badge-success":n===`success`,"p-badge-warn":n===`warn`,"p-badge-danger":n===`danger`,"p-badge-secondary":n===`secondary`,"p-badge-contrast":n===`contrast`}]}};var Te=(()=>{class i extends _s{name=`badge`;style=We;classes=qe;static ɵfac=(()=>{let t;return function(n){return(t||(t=$g(i)))(n||i)}})();static ɵprov=ce({token:i,factory:i.ɵfac})}return i})();var we=new A(`BADGE_INSTANCE`);var Wt=(()=>{class i extends E{componentName=`Badge`;$pcBadge=I(we,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(w,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}styleClass=kk();badgeSize=kk();size=kk();severity=kk();value=kk();badgeDisabled=kk(!1,{transform:jk});_componentStyle=I(Te);get dataP(){return this.cn({circle:this.value()!=null&&String(this.value()).length===1,empty:this.value()==null,disabled:this.badgeDisabled(),[this.severity()]:this.severity(),[this.size()]:this.size()})}static ɵfac=(()=>{let t;return function(n){return(t||(t=$g(i)))(n||i)}})();static ɵcmp=cE({type:i,selectors:[[`p-badge`]],hostVars:5,hostBindings:function(o,n){o&2&&(qf(`data-p`,n.dataP),hI(n.cn(n.cx(`root`),n.styleClass())),sp(`display`,n.badgeDisabled()?`none`:null))},inputs:{styleClass:[1,`styleClass`],badgeSize:[1,`badgeSize`],size:[1,`size`],severity:[1,`severity`],value:[1,`value`],badgeDisabled:[1,`badgeDisabled`]},features:[RI([Te,{provide:we,useExisting:i},{provide:X,useExisting:i}]),yE([w]),Hf],decls:1,vars:1,template:function(o,n){o&1&&CI(0),o&2&&gp(n.value())},dependencies:[bu,xe],encapsulation:2})}return i})();var _e=(()=>{class i{static ɵfac=function(o){return new(o||i)};static ɵmod=uE({type:i});static ɵinj=al({imports:[Wt,bu,bu]})}return i})();var Qe={root:`p-fluid`};var ke=(()=>{class i extends _s{name=`fluid`;classes=Qe;static ɵfac=(()=>{let t;return function(n){return(t||(t=$g(i)))(n||i)}})();static ɵprov=ce({token:i,factory:i.ɵfac})}return i})();var Pe=new A(`FLUID_INSTANCE`);var Ee=(()=>{class i extends E{componentName=`Fluid`;$pcFluid=I(Pe,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(w,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}_componentStyle=I(ke);static ɵfac=(()=>{let t;return function(n){return(t||(t=$g(i)))(n||i)}})();static ɵcmp=(function(){return cE({type:i,selectors:[[`p-fluid`]],hostVars:2,hostBindings:function(n,r){n&2&&hI(r.cx(`root`))},features:[RI([ke,{provide:Pe,useExisting:i},{provide:X,useExisting:i}]),yE([w]),Hf],ngContentSelectors:[`*`],decls:1,vars:0,template:function(n,r){n&1&&(ZE(),YE(0))},encapsulation:2})})()}return i})();var Ze=`
.p-icon {
    display: inline-block;
    vertical-align: baseline;
    flex-shrink: 0;
}

.p-icon-spin {
    -webkit-animation: p-icon-spin 2s infinite linear;
    animation: p-icon-spin 2s infinite linear;
}

@-webkit-keyframes p-icon-spin {
    0% {
        -webkit-transform: rotate(0deg);
        transform: rotate(0deg);
    }
    100% {
        -webkit-transform: rotate(359deg);
        transform: rotate(359deg);
    }
}

@keyframes p-icon-spin {
    0% {
        -webkit-transform: rotate(0deg);
        transform: rotate(0deg);
    }
    100% {
        -webkit-transform: rotate(359deg);
        transform: rotate(359deg);
    }
}
`;var De=(()=>{class i extends _s{name=`baseicon`;css=Ze;static ɵfac=(()=>{let t;return function(n){return(t||(t=$g(i)))(n||i)}})();static ɵprov=ce({token:i,factory:i.ɵfac,providedIn:`root`})}return i})();var Ne=(()=>{class i extends E{spin=!1;_componentStyle=I(De);getClassNames(){return z(`p-icon`,{"p-icon-spin":this.spin})}static ɵfac=(()=>{let t;return function(n){return(t||(t=$g(i)))(n||i)}})();static ɵcmp=(function(){return cE({type:i,selectors:[[`ng-component`]],hostAttrs:[`width`,`14`,`height`,`14`,`viewBox`,`0 0 14 14`,`fill`,`none`,`xmlns`,`http://www.w3.org/2000/svg`],hostVars:2,hostBindings:function(n,r){n&2&&hI(r.getClassNames())},inputs:{spin:[2,`spin`,`spin`,jk]},features:[RI([De]),Hf],ngContentSelectors:[`*`],decls:1,vars:0,template:function(n,r){n&1&&(ZE(),YE(0))},encapsulation:2})})()}return i})();var Me=(()=>{class i extends Ne{pathId;onInit(){this.pathId=`url(#`+bt()+`)`}static ɵfac=(()=>{let t;return function(n){return(t||(t=$g(i)))(n||i)}})();static ɵcmp=cE({type:i,selectors:[[``,`data-p-icon`,`spinner`]],features:[Hf],decls:5,vars:2,consts:[[`d`,`M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z`,`fill`,`currentColor`],[3,`id`],[`width`,`14`,`height`,`14`,`fill`,`white`]],template:function(o,n){o&1&&(Gl(),oc(0,`g`),Zf(1,`path`,0),ic(),oc(2,`defs`)(3,`clipPath`,1),Zf(4,`rect`,2),ic()()),o&2&&(qf(`clip-path`,n.pathId),My(3),Jf(`id`,n.pathId))},encapsulation:2,changeDetection:1})}return i})();var Xe=`
    
    .p-ink {
        display: block;
        position: absolute;
        background: dt('ripple.background');
        border-radius: 100%;
        transform: scale(0);
        pointer-events: none;
    }

    .p-ink-active {
        animation: ripple 0.4s linear;
    }

    @keyframes ripple {
        100% {
            opacity: 0;
            transform: scale(2.5);
        }
    }


    /* For Optimus */
    .p-ripple {
        overflow: hidden;
        position: relative;
    }

    .p-ripple-disabled .p-ink {
        display: none !important;
    }

    @keyframes ripple {
        100% {
            opacity: 0;
            transform: scale(2.5);
        }
    }
`;var Ye={root:`p-ink`};var Fe=(()=>{class i extends _s{name=`ripple`;style=Xe;classes=Ye;static ɵfac=(()=>{let t;return function(n){return(t||(t=$g(i)))(n||i)}})();static ɵprov=ce({token:i,factory:i.ɵfac})}return i})();var $e=(()=>{class i extends E{componentName=`Ripple`;zone=I(Te$1);_componentStyle=I(Fe);animationListener;mouseDownListener;timeout;constructor(){super(),ru(()=>{Hr(this.platformId)&&(this.config.ripple()?this.zone.runOutsideAngular(()=>{this.create(),this.mouseDownListener=this.renderer.listen(this.el.nativeElement,`mousedown`,this.onMouseDown.bind(this))}):this.remove())})}onAfterViewInit(){}onMouseDown(t){let o=this.getInk();if(!o||this.document.defaultView?.getComputedStyle(o,null).display===`none`)return;if(!this.$unstyled()&&cs(o,`p-ink-active`),o.setAttribute(`data-p-ink-active`,`false`),!ou(o)&&!du(o)){let l=Math.max(ru$1(this.el.nativeElement),uu(this.el.nativeElement));o.style.height=l+`px`,o.style.width=l+`px`}let n=cu(this.el.nativeElement),r=t.pageX-n.left+this.document.body.scrollTop-du(o)/2,a=t.pageY-n.top+this.document.body.scrollLeft-ou(o)/2;this.renderer.setStyle(o,`top`,a+`px`),this.renderer.setStyle(o,`left`,r+`px`),!this.$unstyled()&&ls(o,`p-ink-active`),o.setAttribute(`data-p-ink-active`,`true`),this.timeout=setTimeout(()=>{let l=this.getInk();l&&(!this.$unstyled()&&cs(l,`p-ink-active`),l.setAttribute(`data-p-ink-active`,`false`))},401)}getInk(){let t=this.el.nativeElement.children;for(let o=0;o<t.length;o++)if(typeof t[o].className==`string`&&t[o].className.indexOf(`p-ink`)!==-1)return t[o];return null}resetInk(){let t=this.getInk();t&&(!this.$unstyled()&&cs(t,`p-ink-active`),t.setAttribute(`data-p-ink-active`,`false`))}onAnimationEnd(t){this.timeout&&clearTimeout(this.timeout),!this.$unstyled()&&cs(t.currentTarget,`p-ink-active`),t.currentTarget.setAttribute(`data-p-ink-active`,`false`)}create(){let t=this.renderer.createElement(`span`);this.renderer.addClass(t,`p-ink`),this.renderer.appendChild(this.el.nativeElement,t),this.renderer.setAttribute(t,`data-p-ink`,`true`),this.renderer.setAttribute(t,`data-p-ink-active`,`false`),this.renderer.setAttribute(t,`aria-hidden`,`true`),this.renderer.setAttribute(t,`role`,`presentation`),this.animationListener||(this.animationListener=this.renderer.listen(t,`animationend`,this.onAnimationEnd.bind(this)))}remove(){let t=this.getInk();t&&(this.mouseDownListener&&this.mouseDownListener(),this.animationListener&&this.animationListener(),this.mouseDownListener=null,this.animationListener=null,fu(t))}onDestroy(){this.config&&this.config.ripple()&&this.remove()}static ɵfac=function(o){return new(o||i)};static ɵdir=pE({type:i,selectors:[[``,`pRipple`,``]],hostAttrs:[1,`p-ripple`],features:[RI([Fe]),Hf]})}return i})();var Le=`
    .p-button {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        color: dt('button.primary.color');
        background: dt('button.primary.background');
        border: 1px solid dt('button.primary.border.color');
        padding: dt('button.padding.y') dt('button.padding.x');
        font-size: 1rem;
        font-family: inherit;
        font-feature-settings: inherit;
        transition:
            background dt('button.transition.duration'),
            color dt('button.transition.duration'),
            border-color dt('button.transition.duration'),
            outline-color dt('button.transition.duration'),
            box-shadow dt('button.transition.duration');
        border-radius: dt('button.border.radius');
        outline-color: transparent;
        gap: dt('button.gap');
    }

    .p-button:disabled {
        cursor: default;
    }

    .p-button-icon-right {
        order: 1;
    }

    .p-button-icon-right:dir(rtl) {
        order: -1;
    }

    .p-button:not(.p-button-vertical) .p-button-icon:not(.p-button-icon-right):dir(rtl) {
        order: 1;
    }

    .p-button-icon-bottom {
        order: 2;
    }

    .p-button-icon-only {
        width: dt('button.icon.only.width');
        padding-inline-start: 0;
        padding-inline-end: 0;
        gap: 0;
    }

    .p-button-icon-only.p-button-rounded {
        border-radius: 50%;
        height: dt('button.icon.only.width');
    }

    .p-button-icon-only .p-button-label {
        visibility: hidden;
        width: 0;
    }

    .p-button-icon-only::after {
        content: "\xA0";
        visibility: hidden;
        width: 0;
    }

    .p-button-sm {
        font-size: dt('button.sm.font.size');
        padding: dt('button.sm.padding.y') dt('button.sm.padding.x');
    }

    .p-button-sm .p-button-icon {
        font-size: dt('button.sm.font.size');
    }

    .p-button-sm.p-button-icon-only {
        width: dt('button.sm.icon.only.width');
    }

    .p-button-sm.p-button-icon-only.p-button-rounded {
        height: dt('button.sm.icon.only.width');
    }

    .p-button-lg {
        font-size: dt('button.lg.font.size');
        padding: dt('button.lg.padding.y') dt('button.lg.padding.x');
    }

    .p-button-lg .p-button-icon {
        font-size: dt('button.lg.font.size');
    }

    .p-button-lg.p-button-icon-only {
        width: dt('button.lg.icon.only.width');
    }

    .p-button-lg.p-button-icon-only.p-button-rounded {
        height: dt('button.lg.icon.only.width');
    }

    .p-button-vertical {
        flex-direction: column;
    }

    .p-button-label {
        font-weight: dt('button.label.font.weight');
    }

    .p-button-fluid {
        width: 100%;
    }

    .p-button-fluid.p-button-icon-only {
        width: dt('button.icon.only.width');
    }

    .p-button:not(:disabled):hover {
        background: dt('button.primary.hover.background');
        border: 1px solid dt('button.primary.hover.border.color');
        color: dt('button.primary.hover.color');
    }

    .p-button:not(:disabled):active {
        background: dt('button.primary.active.background');
        border: 1px solid dt('button.primary.active.border.color');
        color: dt('button.primary.active.color');
    }

    .p-button:focus-visible {
        box-shadow: dt('button.primary.focus.ring.shadow');
        outline: dt('button.focus.ring.width') dt('button.focus.ring.style') dt('button.primary.focus.ring.color');
        outline-offset: dt('button.focus.ring.offset');
    }

    .p-button .p-badge {
        min-width: dt('button.badge.size');
        height: dt('button.badge.size');
        line-height: dt('button.badge.size');
    }

    .p-button-raised {
        box-shadow: dt('button.raised.shadow');
    }

    .p-button-rounded {
        border-radius: dt('button.rounded.border.radius');
    }

    .p-button-secondary {
        background: dt('button.secondary.background');
        border: 1px solid dt('button.secondary.border.color');
        color: dt('button.secondary.color');
    }

    .p-button-secondary:not(:disabled):hover {
        background: dt('button.secondary.hover.background');
        border: 1px solid dt('button.secondary.hover.border.color');
        color: dt('button.secondary.hover.color');
    }

    .p-button-secondary:not(:disabled):active {
        background: dt('button.secondary.active.background');
        border: 1px solid dt('button.secondary.active.border.color');
        color: dt('button.secondary.active.color');
    }

    .p-button-secondary:focus-visible {
        outline-color: dt('button.secondary.focus.ring.color');
        box-shadow: dt('button.secondary.focus.ring.shadow');
    }

    .p-button-success {
        background: dt('button.success.background');
        border: 1px solid dt('button.success.border.color');
        color: dt('button.success.color');
    }

    .p-button-success:not(:disabled):hover {
        background: dt('button.success.hover.background');
        border: 1px solid dt('button.success.hover.border.color');
        color: dt('button.success.hover.color');
    }

    .p-button-success:not(:disabled):active {
        background: dt('button.success.active.background');
        border: 1px solid dt('button.success.active.border.color');
        color: dt('button.success.active.color');
    }

    .p-button-success:focus-visible {
        outline-color: dt('button.success.focus.ring.color');
        box-shadow: dt('button.success.focus.ring.shadow');
    }

    .p-button-info {
        background: dt('button.info.background');
        border: 1px solid dt('button.info.border.color');
        color: dt('button.info.color');
    }

    .p-button-info:not(:disabled):hover {
        background: dt('button.info.hover.background');
        border: 1px solid dt('button.info.hover.border.color');
        color: dt('button.info.hover.color');
    }

    .p-button-info:not(:disabled):active {
        background: dt('button.info.active.background');
        border: 1px solid dt('button.info.active.border.color');
        color: dt('button.info.active.color');
    }

    .p-button-info:focus-visible {
        outline-color: dt('button.info.focus.ring.color');
        box-shadow: dt('button.info.focus.ring.shadow');
    }

    .p-button-warn {
        background: dt('button.warn.background');
        border: 1px solid dt('button.warn.border.color');
        color: dt('button.warn.color');
    }

    .p-button-warn:not(:disabled):hover {
        background: dt('button.warn.hover.background');
        border: 1px solid dt('button.warn.hover.border.color');
        color: dt('button.warn.hover.color');
    }

    .p-button-warn:not(:disabled):active {
        background: dt('button.warn.active.background');
        border: 1px solid dt('button.warn.active.border.color');
        color: dt('button.warn.active.color');
    }

    .p-button-warn:focus-visible {
        outline-color: dt('button.warn.focus.ring.color');
        box-shadow: dt('button.warn.focus.ring.shadow');
    }

    .p-button-help {
        background: dt('button.help.background');
        border: 1px solid dt('button.help.border.color');
        color: dt('button.help.color');
    }

    .p-button-help:not(:disabled):hover {
        background: dt('button.help.hover.background');
        border: 1px solid dt('button.help.hover.border.color');
        color: dt('button.help.hover.color');
    }

    .p-button-help:not(:disabled):active {
        background: dt('button.help.active.background');
        border: 1px solid dt('button.help.active.border.color');
        color: dt('button.help.active.color');
    }

    .p-button-help:focus-visible {
        outline-color: dt('button.help.focus.ring.color');
        box-shadow: dt('button.help.focus.ring.shadow');
    }

    .p-button-danger {
        background: dt('button.danger.background');
        border: 1px solid dt('button.danger.border.color');
        color: dt('button.danger.color');
    }

    .p-button-danger:not(:disabled):hover {
        background: dt('button.danger.hover.background');
        border: 1px solid dt('button.danger.hover.border.color');
        color: dt('button.danger.hover.color');
    }

    .p-button-danger:not(:disabled):active {
        background: dt('button.danger.active.background');
        border: 1px solid dt('button.danger.active.border.color');
        color: dt('button.danger.active.color');
    }

    .p-button-danger:focus-visible {
        outline-color: dt('button.danger.focus.ring.color');
        box-shadow: dt('button.danger.focus.ring.shadow');
    }

    .p-button-contrast {
        background: dt('button.contrast.background');
        border: 1px solid dt('button.contrast.border.color');
        color: dt('button.contrast.color');
    }

    .p-button-contrast:not(:disabled):hover {
        background: dt('button.contrast.hover.background');
        border: 1px solid dt('button.contrast.hover.border.color');
        color: dt('button.contrast.hover.color');
    }

    .p-button-contrast:not(:disabled):active {
        background: dt('button.contrast.active.background');
        border: 1px solid dt('button.contrast.active.border.color');
        color: dt('button.contrast.active.color');
    }

    .p-button-contrast:focus-visible {
        outline-color: dt('button.contrast.focus.ring.color');
        box-shadow: dt('button.contrast.focus.ring.shadow');
    }

    .p-button-outlined {
        background: transparent;
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):hover {
        background: dt('button.outlined.primary.hover.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):active {
        background: dt('button.outlined.primary.active.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined.p-button-secondary {
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):hover {
        background: dt('button.outlined.secondary.hover.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):active {
        background: dt('button.outlined.secondary.active.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-success {
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):hover {
        background: dt('button.outlined.success.hover.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):active {
        background: dt('button.outlined.success.active.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-info {
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):hover {
        background: dt('button.outlined.info.hover.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):active {
        background: dt('button.outlined.info.active.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-warn {
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):hover {
        background: dt('button.outlined.warn.hover.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):active {
        background: dt('button.outlined.warn.active.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-help {
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):hover {
        background: dt('button.outlined.help.hover.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):active {
        background: dt('button.outlined.help.active.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-danger {
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):hover {
        background: dt('button.outlined.danger.hover.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):active {
        background: dt('button.outlined.danger.active.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-contrast {
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):hover {
        background: dt('button.outlined.contrast.hover.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):active {
        background: dt('button.outlined.contrast.active.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-plain {
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):hover {
        background: dt('button.outlined.plain.hover.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):active {
        background: dt('button.outlined.plain.active.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-text {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):hover {
        background: dt('button.text.primary.hover.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):active {
        background: dt('button.text.primary.active.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text.p-button-secondary {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):hover {
        background: dt('button.text.secondary.hover.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):active {
        background: dt('button.text.secondary.active.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-success {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):hover {
        background: dt('button.text.success.hover.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):active {
        background: dt('button.text.success.active.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-info {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):hover {
        background: dt('button.text.info.hover.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):active {
        background: dt('button.text.info.active.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-warn {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):hover {
        background: dt('button.text.warn.hover.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):active {
        background: dt('button.text.warn.active.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-help {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):hover {
        background: dt('button.text.help.hover.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):active {
        background: dt('button.text.help.active.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-danger {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):hover {
        background: dt('button.text.danger.hover.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):active {
        background: dt('button.text.danger.active.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-contrast {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):hover {
        background: dt('button.text.contrast.hover.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):active {
        background: dt('button.text.contrast.active.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-plain {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):hover {
        background: dt('button.text.plain.hover.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):active {
        background: dt('button.text.plain.active.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-link {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.color');
    }

    .p-button-link:not(:disabled):hover {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.hover.color');
    }

    .p-button-link:not(:disabled):hover .p-button-label {
        text-decoration: underline;
    }

    .p-button-link:not(:disabled):active {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.active.color');
    }
`;var Ke={root:({instance:i})=>[`p-button p-component`,{"p-button-icon-only":i.hasIcon&&!i.label&&!i.buttonProps?.label&&!i.badge,"p-button-vertical":(i.iconPos===`top`||i.iconPos===`bottom`)&&i.label,"p-button-loading":i.loading||i.buttonProps?.loading,"p-button-link":i.link||i.buttonProps?.link,[`p-button-${i.severity||i.buttonProps?.severity}`]:i.severity||i.buttonProps?.severity,"p-button-raised":i.raised||i.buttonProps?.raised,"p-button-rounded":i.rounded||i.buttonProps?.rounded,"p-button-text":i.text||i.variant===`text`||i.buttonProps?.text||i.buttonProps?.variant===`text`,"p-button-outlined":i.outlined||i.variant===`outlined`||i.buttonProps?.outlined||i.buttonProps?.variant===`outlined`,"p-button-sm":i.size===`small`||i.buttonProps?.size===`small`,"p-button-lg":i.size===`large`||i.buttonProps?.size===`large`,"p-button-plain":i.plain||i.buttonProps?.plain,"p-button-fluid":i.hasFluid}],loadingIcon:`p-button-loading-icon`,icon:({instance:i})=>[`p-button-icon`,{[`p-button-icon-${i.iconPos||i.buttonProps?.iconPos}`]:i.label||i.buttonProps?.label,"p-button-icon-left":(i.iconPos===`left`||i.buttonProps?.iconPos===`left`)&&i.label||i.buttonProps?.label,"p-button-icon-right":(i.iconPos===`right`||i.buttonProps?.iconPos===`right`)&&i.label||i.buttonProps?.label,"p-button-icon-top":(i.iconPos===`top`||i.buttonProps?.iconPos===`top`)&&i.label||i.buttonProps?.label,"p-button-icon-bottom":(i.iconPos===`bottom`||i.buttonProps?.iconPos===`bottom`)&&i.label||i.buttonProps?.label},i.icon,i.buttonProps?.icon],spinnerIcon:({instance:i})=>Object.entries(i.cx(`icon`)).filter(([,e])=>!!e).reduce((e,[t])=>e+` ${t}`,`p-button-loading-icon`),label:`p-button-label`};var Oe=(()=>{class i extends _s{name=`button`;style=Le;classes=Ke;static ɵfac=(()=>{let t;return function(n){return(t||(t=$g(i)))(n||i)}})();static ɵprov=ce({token:i,factory:i.ɵfac})}return i})();var ze=new A(`BUTTON_INSTANCE`);var ui=(()=>{class i extends E{componentName=`Button`;hostName=``;$pcButton=I(ze,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(w,{self:!0});_componentStyle=I(Oe);onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`host`))}type=`button`;badge;disabled;raised=!1;rounded=!1;text=!1;plain=!1;outlined=!1;link=!1;tabindex;size;variant;style;styleClass;badgeClass;badgeSeverity=`secondary`;ariaLabel;autofocus;iconPos=`left`;icon;label;loading=!1;loadingIcon;severity;buttonProps;fluid=kk(void 0,{transform:jk});onClick=new xe$1;onFocus=new xe$1;onBlur=new xe$1;contentTemplate;loadingIconTemplate;iconTemplate;templates;pcFluid=I(Ee,{optional:!0,host:!0,skipSelf:!0});get hasFluid(){return this.fluid()??!!this.pcFluid}get hasIcon(){return this.icon||this.buttonProps?.icon||this.iconTemplate||this._iconTemplate||this.loadingIcon||this.loadingIconTemplate||this._loadingIconTemplate}_contentTemplate;_iconTemplate;_loadingIconTemplate;onAfterContentInit(){this.templates?.forEach(t=>{switch(t.getType()){case`content`:this._contentTemplate=t.template;break;case`icon`:this._iconTemplate=t.template;break;case`loadingicon`:this._loadingIconTemplate=t.template;break;default:this._contentTemplate=t.template}})}get dataP(){return this.cn({[this.size]:this.size,"icon-only":this.hasIcon&&!this.label&&!this.badge,loading:this.loading,fluid:this.hasFluid,rounded:this.rounded,raised:this.raised,outlined:this.outlined||this.variant===`outlined`,text:this.text||this.variant===`text`,link:this.link,vertical:(this.iconPos===`top`||this.iconPos===`bottom`)&&this.label})}get dataIconP(){return this.cn({[this.iconPos]:this.iconPos,[this.size]:this.size})}get dataLabelP(){return this.cn({[this.size]:this.size,"icon-only":this.hasIcon&&!this.label&&!this.badge})}static ɵfac=(()=>{let t;return function(n){return(t||(t=$g(i)))(n||i)}})();static ɵcmp=(function(){let t=[`content`],o=[`loadingicon`],n=[`icon`],r=[`*`],a=(u,h)=>({class:u,pt:h});function l(u,h){u&1&&Kf(0)}function b(u,h){if(u&1&&Qf(0,`span`,5),u&2){let s=zE(3);hI(s.cn(s.cx(`loadingIcon`),`pi-spin`,s.loadingIcon||s.buttonProps?.loadingIcon)),zf(`pBind`,s.ptm(`loadingIcon`)),qf(`aria-hidden`,!0)}}function d(u,h){if(u&1&&(Gl(),Qf(0,`svg`,6)),u&2){let s=zE(3);hI(s.cn(s.cx(`loadingIcon`),s.cx(`spinnerIcon`))),zf(`pBind`,s.ptm(`loadingIcon`))(`spin`,!0),qf(`aria-hidden`,!0)}}function c(u,h){if(u&1&&(OE(0,b,1,4,`span`,2),OE(1,d,1,5,`svg`,4)),u&2){let s=zE(2);LE(s.loadingIcon||s.buttonProps?.loadingIcon?0:-1),My(),LE(s.loadingIcon||s.buttonProps?.loadingIcon?-1:1)}}function f(u,h){}function y(u,h){u&1&&$f(0,f,0,0,`ng-template`)}function T(u,h){if(u&1&&$f(0,y,1,0,null,7),u&2){let s=zE(2);zf(`ngTemplateOutlet`,s.loadingIconTemplate||s._loadingIconTemplate)(`ngTemplateOutletContext`,LI(2,a,s.cx(`loadingIcon`),s.ptm(`loadingIcon`)))}}function A(u,h){if(u&1&&(OE(0,c,2,2),OE(1,T,1,5)),u&2){let s=zE();LE(!s.loadingIconTemplate&&!s._loadingIconTemplate?0:-1),My(),LE(s.loadingIconTemplate||s._loadingIconTemplate?1:-1)}}function Y(u,h){if(u&1&&Qf(0,`span`,5),u&2){let s=zE(2);hI(s.cn(s.cx(`icon`),s.icon||s.buttonProps?.icon)),zf(`pBind`,s.ptm(`icon`)),qf(`data-p`,s.dataIconP)}}function gt(u,h){}function kt(u,h){u&1&&$f(0,gt,0,0,`ng-template`)}function V(u,h){if(u&1&&$f(0,kt,1,0,null,7),u&2){let s=zE(2);zf(`ngTemplateOutlet`,s.iconTemplate||s._iconTemplate)(`ngTemplateOutletContext`,LI(2,a,s.cx(`icon`),s.ptm(`icon`)))}}function Ve(u,h){if(u&1&&(OE(0,Y,1,4,`span`,2),OE(1,V,1,5)),u&2){let s=zE();LE((s.icon||s.buttonProps?.icon)&&!s.iconTemplate&&!s._iconTemplate?0:-1),My(),LE(!s.icon&&(s.iconTemplate||s._iconTemplate)?1:-1)}}function Re(u,h){if(u&1&&(Uo(0,`span`,5),CI(1),rc()),u&2){let s=zE();hI(s.cx(`label`)),zf(`pBind`,s.ptm(`label`)),qf(`aria-hidden`,(s.icon||s.buttonProps?.icon)&&!(s.label||s.buttonProps?.label))(`data-p`,s.dataLabelP),My(),gp(s.label||s.buttonProps?.label)}}function He(u,h){if(u&1&&Qf(0,`p-badge`,3),u&2){let s=zE();zf(`value`,s.badge||s.buttonProps?.badge)(`severity`,s.badgeSeverity||s.buttonProps?.badgeSeverity)(`pt`,s.ptm(`pcBadge`))(`unstyled`,s.unstyled())}}return cE({type:i,selectors:[[`p-button`]],contentQueries:function(h,s,Z){if(h&1&&ep(Z,t,5)(Z,o,5)(Z,n,5)(Z,Cu,4),h&2){let S;JE(S=XE())&&(s.contentTemplate=S.first),JE(S=XE())&&(s.loadingIconTemplate=S.first),JE(S=XE())&&(s.iconTemplate=S.first),JE(S=XE())&&(s.templates=S)}},inputs:{hostName:`hostName`,type:`type`,badge:`badge`,disabled:[2,`disabled`,`disabled`,jk],raised:[2,`raised`,`raised`,jk],rounded:[2,`rounded`,`rounded`,jk],text:[2,`text`,`text`,jk],plain:[2,`plain`,`plain`,jk],outlined:[2,`outlined`,`outlined`,jk],link:[2,`link`,`link`,jk],tabindex:[2,`tabindex`,`tabindex`,Vk],size:`size`,variant:`variant`,style:`style`,styleClass:`styleClass`,badgeClass:`badgeClass`,badgeSeverity:`badgeSeverity`,ariaLabel:`ariaLabel`,autofocus:[2,`autofocus`,`autofocus`,jk],iconPos:`iconPos`,icon:`icon`,label:`label`,loading:[2,`loading`,`loading`,jk],loadingIcon:`loadingIcon`,severity:`severity`,buttonProps:`buttonProps`,fluid:[1,`fluid`]},outputs:{onClick:`onClick`,onFocus:`onFocus`,onBlur:`onBlur`},features:[RI([Oe,{provide:ze,useExisting:i},{provide:X,useExisting:i}]),yE([w]),Hf],ngContentSelectors:r,decls:7,vars:17,consts:[[`pRipple`,``,3,`click`,`focus`,`blur`,`ngStyle`,`disabled`,`pAutoFocus`,`pBind`],[4,`ngTemplateOutlet`],[3,`class`,`pBind`],[3,`value`,`severity`,`pt`,`unstyled`],[`data-p-icon`,`spinner`,3,`class`,`pBind`,`spin`],[3,`pBind`],[`data-p-icon`,`spinner`,3,`pBind`,`spin`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(h,s){h&1&&(ZE(),Uo(0,`button`,0),Xf(`click`,function(S){return s.onClick.emit(S)})(`focus`,function(S){return s.onFocus.emit(S)})(`blur`,function(S){return s.onBlur.emit(S)}),YE(1),$f(2,l,1,0,`ng-container`,1),OE(3,A,2,2),OE(4,Ve,2,2),OE(5,Re,2,6,`span`,2),OE(6,He,1,4,`p-badge`,3),rc()),h&2&&(hI(s.cn(s.cx(`root`),s.styleClass,s.buttonProps?.styleClass)),zf(`ngStyle`,s.style||s.buttonProps?.style)(`disabled`,s.disabled||s.loading||s.buttonProps?.disabled)(`pAutoFocus`,s.autofocus||s.buttonProps?.autofocus)(`pBind`,s.ptm(`root`)),qf(`type`,s.type||s.buttonProps?.type)(`aria-label`,s.ariaLabel||s.buttonProps?.ariaLabel)(`tabindex`,s.tabindex||s.buttonProps?.tabindex)(`data-p`,s.dataP)(`data-p-disabled`,s.disabled||s.loading||s.buttonProps?.disabled)(`data-p-severity`,s.severity||s.buttonProps?.severity),My(2),zf(`ngTemplateOutlet`,s.contentTemplate||s._contentTemplate),My(),LE(s.loading||s.buttonProps?.loading?3:-1),My(),LE(s.loading||s.buttonProps?.loading?-1:4),My(),LE(!s.contentTemplate&&!s._contentTemplate&&(s.label||s.buttonProps?.label)?5:-1),My(),LE(!s.contentTemplate&&!s._contentTemplate&&(s.badge||s.buttonProps?.badge)?6:-1))},dependencies:[je$1,rt,nt,$e,Ie,Me,_e,Wt,bu,w],encapsulation:2})})()}return i})();var bi={inicio:{es:`Inicio`,ca:`Inici`},clases:{es:`Clases`,ca:`Classes`},horarios:{es:`Horarios`,ca:`Horaris`},precios:{es:`Precios`,ca:`Preus`},galeria:{es:`Galería`,ca:`Galeria`},noticias:{es:`Noticias`,ca:`Notícies`},contacto:{es:`Contacto`,ca:`Contacte`},pruebaGratis:{es:`Clase de prueba gratuita`,ca:`Classe de prova gratuïta`},verHorarios:{es:`Ver horarios`,ca:`Veure horaris`},anios:{es:`años`,ca:`anys`}};export{X as a,vo as c,Ne as i,w as l,Co as n,bi as o,E as r,ui as s,$e as t,xe as u};