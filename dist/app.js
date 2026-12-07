var U=globalThis.__bbPluginRuntime;if(U==null||U.pluginSdkApp==null)throw new Error('Cannot load "@get-bb/plugin-sdk/app": this bundle must be loaded by the BB app, which provides the shared plugin runtime (globalThis.__bbPluginRuntime).');var R=U.pluginSdkApp,Ee="default"in R?R.default:R,{Markdown:ke,ThreadChat:Pe,ThreadTitle:J,UrlLink:Re,definePluginApp:X,experimental_BranchPicker:Ie,experimental_CollapsibleStackCard:Ne,experimental_ComposerRoot:Ae,experimental_DetailRow:Me,experimental_Diff:Be,experimental_FailedVoiceRecordings:Le,experimental_FileLink:Oe,experimental_FilePreview:De,experimental_Icon:C,experimental_ImageLightbox:Fe,experimental_InfoList:ze,experimental_InfoListRow:Ue,experimental_InfoSection:Ve,experimental_MESSAGE_ACTION_GROUPS:Ge,experimental_NewThreadComposer:He,experimental_PanelTabIcon:Ke,experimental_PermissionModePicker:We,experimental_PluginIcon:Qe,experimental_PluginRpcCallError:$e,experimental_PromptMentionIcon:qe,experimental_ProviderIcon:Je,experimental_ProviderModelPicker:Xe,experimental_ShortcutHint:Ye,experimental_SidebarNavigationIcon:Ze,experimental_SourceCode:et,experimental_THREAD_ACTION_GROUPS:tt,experimental_THREAD_CONTEXT_SEGMENT_GROUPS:at,experimental_THREAD_INFO_ROW_GROUPS:rt,experimental_THREAD_INFO_SECTION_GROUPS:it,experimental_ThreadActionsContextMenu:Y,experimental_ThreadActionsMenu:Z,experimental_ThreadContextCardRow:nt,experimental_ThreadInfo:ot,experimental_ThreadRowMetadata:lt,experimental_ThreadStatusGlyph:ee,experimental_ThreadTitleText:pt,experimental_VoiceInputButton:dt,experimental_VoiceInputTextarea:st,experimental_VoiceRecordingBar:ct,experimental_appendQuoteToDraft:ht,experimental_copyToClipboard:ut,experimental_describePromptMention:mt,experimental_getApplicationLinkApprovals:xt,experimental_hasServers:gt,experimental_lazy:ft,experimental_matchesShortcutKey:bt,experimental_parseMcpElicitation:vt,experimental_promptMentionClipboardAttributes:_t,experimental_readPromptMentionClipboard:wt,experimental_resolveThreadStatus:te,experimental_revokeApplicationLinkApproval:yt,experimental_saveFile:St,experimental_searchPickerOptions:Tt,experimental_showErrorToast:Ct,experimental_sliceUtf16Head:jt,experimental_threadDisplayTitle:Et,experimental_useActiveComposer:kt,experimental_useAppPanel:Pt,experimental_useArchiveEnvironmentThreads:Rt,experimental_useBranches:It,experimental_useCanOpenFileExternally:Nt,experimental_useCheckoutState:At,experimental_useCodeTheme:Mt,experimental_useCommandShortcut:Bt,experimental_useComposerCommandSearch:Lt,experimental_useComposerContributions:Ot,experimental_useComposerMentionSearch:Dt,experimental_useComposerRenderer:Ft,experimental_useConversationOutline:zt,experimental_useEnvironment:Ut,experimental_useExperiment:Vt,experimental_useFixedTabTarget:Gt,experimental_usePanelTabs:Ht,experimental_usePluginId:Kt,experimental_useProviders:Wt,experimental_useQuestionFormHost:Qt,experimental_useRpcKeyedQuery:$t,experimental_useRpcMutation:qt,experimental_useRpcQuery:Jt,experimental_useRpcRefresh:Xt,experimental_useServers:Yt,experimental_useSidebarNavigation:Zt,experimental_useSidebarNavigationSplit:ea,experimental_useSidebarThreadActions:ta,experimental_useSidebarThreadSplit:ae,experimental_useSidebarThreads:I,experimental_useTabVisible:aa,experimental_useThread:ra,experimental_useThreadActionRegistrations:ia,experimental_useThreadActions:na,experimental_useThreadExtensionState:oa,experimental_useThreadRequests:la,experimental_useThreadStorageFiles:pa,experimental_useThreadTitleDisplayText:da,experimental_useTimelineViewport:sa,experimental_validateMcpFormContent:ca,useBbContext:N,useBbNavigate:A,useComposer:ha,useComposerView:ua,useComposers:ma,useEnvironmentProviders:xa,useRealtime:ga,useRealtimeConnectionState:fa,useRpc:ba,useSdk:va,useSettings:_a,useSidebarSplitLayout:wa,useSidebarThreadDraft:re,useSidebarThreadDraftIds:ya,useSidebarThreadRowStatus:ie,useSidebarThreadRowStatuses:Sa,useSidebarThreadShortcut:Ta,experimental_useSidebarThreadPullRequest:Ca,experimental_useThreadContextKind:ja}=R;var V=globalThis.__bbPluginRuntime;if(V==null||V.react==null)throw new Error('Cannot load "react": this bundle must be loaded by the BB app, which provides the shared plugin runtime (globalThis.__bbPluginRuntime).');var M=V.react,Na="default"in M?M.default:M,{Activity:Aa,Children:Ma,Component:Ba,Fragment:La,Profiler:Oa,PureComponent:Da,StrictMode:Fa,Suspense:za,ViewTransition:Ua,act:Va,addTransitionType:Ga,cache:Ha,cacheSignal:Ka,captureOwnerStack:Wa,cloneElement:Qa,createContext:$a,createElement:e,createRef:qa,forwardRef:Ja,isValidElement:Xa,lazy:Ya,memo:Za,startTransition:er,unstable_useCacheRefresh:tr,use:ar,useActionState:rr,useCallback:ir,useContext:nr,useDebugValue:or,useDeferredValue:lr,useEffect:B,useEffectEvent:pr,useId:ne,useImperativeHandle:dr,useInsertionEffect:sr,useLayoutEffect:L,useMemo:cr,useOptimistic:hr,useReducer:ur,useRef:k,useState:w,useSyncExternalStore:mr,useTransition:xr,version:gr}=M;var G=globalThis.__bbPluginRuntime;if(G==null||G.reactDom==null)throw new Error('Cannot load "react-dom": this bundle must be loaded by the BB app, which provides the shared plugin runtime (globalThis.__bbPluginRuntime).');var O=G.reactDom,br="default"in O?O.default:O,{browser:vr,createPortal:oe,flushSync:_r,preconnect:wr,prefetchDNS:yr,preinit:Sr,preinitModule:Tr,preload:Cr,preloadModule:jr,requestFormReset:Er,unstable_batchedUpdates:kr,useFormState:Pr,useFormStatus:Rr,version:Ir}=O;var le=`dialog.threadpalette-appearance {
  --threadpalette-pad: 20px;
  --threadpalette-edge: var(--sidebar-border, ButtonBorder);
  --threadpalette-fill: var(--sidebar, Canvas);
  --threadpalette-text: var(--sidebar-foreground, CanvasText);
  position: fixed;
  inset: 0;
  box-sizing: border-box;
  width: min(448px, calc(100vw - 32px));
  height: fit-content;
  max-width: none;
  max-height: calc(100dvh - 32px);
  margin: auto;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--threadpalette-edge);
  border-radius: 16px;
  background: var(--threadpalette-fill);
  color: var(--threadpalette-text);
  box-shadow: 0 16px 54px #0005;
  font-family: inherit;
  font-size: 15px;
  line-height: 1.4;
  pointer-events: auto;
}
.threadpalette-appearance::backdrop { background: rgb(0 0 0 / .52); }
.threadpalette-appearance form {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  height: inherit;
  max-height: inherit;
  margin: 0;
}
.threadpalette-appearance header, .threadpalette-appearance footer, .threadpalette-appearance-body {
  min-width: 0;
  padding: 16px var(--threadpalette-pad);
}
.threadpalette-appearance header { border-bottom: 1px solid var(--threadpalette-edge); }
.threadpalette-appearance h2 { margin: 0 0 8px; font-size: 18px; font-weight: 650; }
.threadpalette-appearance-preview {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 24px;
  font-size: 15px;
}
.threadpalette-appearance-preview .threadpalette-project-icon {
  display: inline-grid;
  flex: none;
  place-items: center;
  width: 18px;
  height: 18px;
}
.threadpalette-appearance-preview .threadpalette-project-icon svg { width: 100%; height: 100%; }
.threadpalette-appearance-preview > span:last-child {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.threadpalette-appearance-body {
  display: grid;
  align-content: start;
  gap: 14px;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
}
.threadpalette-appearance [role="tabpanel"]:not([hidden]) { display: grid; gap: 12px; }
.threadpalette-appearance [hidden] { display: none; }
.threadpalette-appearance button, .threadpalette-appearance input[type="text"] {
  box-sizing: border-box;
  min-width: 44px;
  min-height: 44px;
  padding: 6px 10px;
  border: 1px solid var(--threadpalette-edge);
  border-radius: 8px;
  background: var(--threadpalette-fill);
  color: inherit;
  font: inherit;
}
.threadpalette-appearance button:not(:disabled) { cursor: pointer; }
.threadpalette-appearance button:disabled { opacity: .55; }
.threadpalette-appearance button[aria-selected="true"], .threadpalette-appearance button[aria-pressed="true"], .threadpalette-appearance button[type="submit"] {
  border-color: var(--threadpalette-text);
  background: var(--threadpalette-text);
  color: var(--threadpalette-fill);
  font-weight: 600;
}
.threadpalette-appearance :is(input, button):focus-visible { outline: 2px solid var(--sidebar-ring, Highlight); outline-offset: 2px; }
.threadpalette-appearance-tabs, .threadpalette-appearance-actions, .threadpalette-appearance-line, .threadpalette-appearance label {
  display: flex;
  align-items: center;
  gap: 8px;
}
.threadpalette-appearance-tabs {
  gap: 2px;
  padding: 3px;
  border: 1px solid var(--threadpalette-edge);
  border-radius: 11px;
  background: var(--sidebar-accent, ButtonFace);
}
.threadpalette-appearance-tabs button { flex: 1; border-color: transparent; background: transparent; }
.threadpalette-appearance-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(44px, 1fr));
  gap: 6px;
}
.threadpalette-appearance-grid button { display: grid; place-items: center; padding: 4px; font-size: 23px; }
.threadpalette-appearance-grid svg { width: 20px; height: 20px; }
.threadpalette-appearance-emoji, .threadpalette-appearance-grid button { font-family: system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif; }
.threadpalette-appearance-line, .threadpalette-appearance-custom { justify-content: space-between; }
.threadpalette-appearance input[type="color"] { width: 44px; height: 44px; padding: 4px; cursor: pointer; }
.threadpalette-appearance input[type="text"] { width: 60%; font-size: 16px; }
.threadpalette-appearance small { font-size: 13px; color: var(--muted-foreground, GrayText); }
.threadpalette-appearance .threadpalette-appearance-bold { min-height: 44px; cursor: pointer; }
.threadpalette-appearance input[type="checkbox"] { width: 20px; height: 20px; }
.threadpalette-appearance footer { padding-block: 12px; border-top: 1px solid var(--threadpalette-edge); }
.threadpalette-appearance-actions { flex-wrap: wrap; }
.threadpalette-appearance-actions button:first-child { margin-inline-end: auto; }
.threadpalette-appearance footer p { margin: 0 0 8px; }

@media (max-width: 600px), (pointer: coarse) and (max-height: 600px) {
  dialog.threadpalette-appearance {
    --threadpalette-pad: 16px;
    inset: var(--threadpalette-visible-top, 0px) 0 auto;
    width: 100%;
    height: var(--threadpalette-visible-height, 100dvh);
    max-height: none;
    margin: 0;
    border: 0;
    border-radius: 0;
    font-size: 16px;
  }
  .threadpalette-appearance header, .threadpalette-appearance-body, .threadpalette-appearance footer {
    padding-left: max(var(--threadpalette-pad), env(safe-area-inset-left));
    padding-right: max(var(--threadpalette-pad), env(safe-area-inset-right));
  }
  .threadpalette-appearance header { padding-top: calc(12px + env(safe-area-inset-top)); }
  .threadpalette-appearance footer { padding-bottom: calc(12px + env(safe-area-inset-bottom)); }
}
`;var H=new Map([["Folder","Folder"],["FileText","Document"],["Code","Code"],["Bot","Robot"],["Rocket","Rocket"],["Zap","Lightning"],["Server","Server"],["Smartphone","Phone"]]);function D({name:t,...r}){return t!=="Rocket"&&t!=="Server"?e(C,{name:t,...r}):e("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",focusable:!1,...r},t==="Rocket"?e("g",null,e("path",{d:"M8 14c2-6 7-11 13-11 0 6-5 11-11 13zm0 0-4-1 3-4 4-.5M10 16l1 4 4-3 .5-4M7 17c-2 0-3 2-3 4 2 0 4-1 4-3"}),e("circle",{cx:16.5,cy:7.5,r:1.5})):e("g",null,e("rect",{x:3,y:3,width:18,height:7,rx:2}),e("rect",{x:3,y:14,width:18,height:7,rx:2}),e("path",{d:"M7 6.5h.01M7 17.5h.01M12 6.5h5M12 17.5h5"})))}var _e=["\u{1F600}","\u{1F60A}","\u{1F60E}","\u{1F916}","\u{1F680}","\u{1F50E}","\u270D\uFE0F","\u{1F4CA}","\u{1F4BC}","\u{1F30E}","\u{1F3E1}","\u{1F3AF}","\u{1F3A8}","\u{1F4DA}","\u{1F9E9}","\u2B50"],we=new RegExp("^(?:\\p{RGI_Emoji}|\\p{Extended_Pictographic})$","v");function K(t){return typeof t=="string"&&we.test(t)}function pe(t,r,l,n){return e("button",{key:t,type:"button",title:t,"aria-label":t,"aria-pressed":l,onClick:n},r)}function de(t,r,l){return e("label",{className:"threadpalette-appearance-line"},t,e("input",{type:"color",value:r,onChange:n=>l(n.target.value)}))}function W({project:t,initial:r,onSave:l,onClose:n}){let p=k(null),c=k({}),h=ne(),[f,b]=w("#000000"),[o,m]=w(r||{}),[d,u]=w(r?.emoji?"emoji":"icon"),[y,P]=w(""),a=(o.emoji||"").trim(),x=d==="emoji",g=!x||K(a),v=i=>m(s=>({...s,...i}));L(()=>{let i=p.current,s=window.visualViewport;function S(){!s||s.scale!==1||(i.style.setProperty("--threadpalette-visible-height",s.height+"px"),i.style.setProperty("--threadpalette-visible-top",s.offsetTop+"px"))}S(),s?.addEventListener("resize",S),s?.addEventListener("scroll",S),i.showModal();let E=document.createElement("canvas");E.width=E.height=1;let _=E.getContext("2d");if(_){_.fillStyle=getComputedStyle(i).color,_.fillRect(0,0,1,1);let T=_.getImageData(0,0,1,1).data.slice(0,3);b("#"+Array.from(T,be=>be.toString(16).padStart(2,"0")).join(""))}return()=>{i.close(),s?.removeEventListener("resize",S),s?.removeEventListener("scroll",S)}},[]);function q(i,s){let S=i===d;function E(_){let T;switch(_.key){case"ArrowLeft":case"ArrowRight":T=i==="icon"?"emoji":"icon";break;case"Home":T="icon";break;case"End":T="emoji";break;default:return}_.preventDefault(),u(T),c.current[T].focus()}return e("button",{type:"button",role:"tab",id:h+"-"+i,tabIndex:S?0:-1,"aria-selected":S,"aria-controls":h+"-"+i+"-panel",ref:_=>{c.current[i]=_},onClick:()=>u(i),onKeyDown:E},s)}function ge(i){if(i.preventDefault(),!!g)try{let s={};x?s.emoji=a:o.icon&&(s.icon=o.icon),o.iconColor&&(s.iconColor=o.iconColor),o.nameColor&&(s.nameColor=o.nameColor),o.bold&&(s.bold=!0),l(s)}catch{P("Couldn't save your changes. Try again.")}}let fe=e("dialog",{ref:p,className:"threadpalette-appearance","aria-labelledby":h+"-title","data-bb-plugin":"threadpalette","data-bb-plugin-root":"",onCancel:i=>{i.preventDefault(),n()}},e("style",null,le),e("form",{onSubmit:ge},e("header",null,e("h2",{id:h+"-title"},"Project appearance"),e("div",{className:"threadpalette-appearance-preview",role:"group","aria-label":"Preview"},x?e("span",{className:"threadpalette-appearance-emoji","aria-hidden":!0},g?a:""):e("span",{className:"threadpalette-project-icon",style:{color:o.iconColor}},e(D,{name:o.icon||"Folder","aria-hidden":!0})),e("span",{style:{color:o.nameColor,fontWeight:o.bold?700:550}},t.name))),e("div",{className:"threadpalette-appearance-body"},e("div",{role:"tablist","aria-label":"Project symbol",className:"threadpalette-appearance-tabs"},q("icon","Icon"),q("emoji","Emoji")),e("div",{role:"tabpanel",id:h+"-icon-panel","aria-labelledby":h+"-icon",hidden:x},e("div",{className:"threadpalette-appearance-grid",role:"group","aria-label":"Choose an icon"},[...H].map(([i,s])=>pe(s,e(D,{name:i,"aria-hidden":!0}),(o.icon||"Folder")===i,()=>v({icon:i})))),de("Icon color",o.iconColor||f,i=>v({iconColor:i}))),e("div",{role:"tabpanel",id:h+"-emoji-panel","aria-labelledby":h+"-emoji",hidden:!x},e("div",{className:"threadpalette-appearance-grid",role:"group","aria-label":"Choose an emoji"},_e.map(i=>pe(i,i,i===a,()=>v({emoji:i})))),e("label",{className:"threadpalette-appearance-custom"},"Custom emoji",e("input",{type:"text",value:o.emoji||"",placeholder:"Paste an emoji",autoComplete:"off","aria-describedby":h+"-emoji-hint","aria-invalid":!!(a&&!g),onChange:i=>v({emoji:i.target.value})})),e("small",{id:h+"-emoji-hint"},a&&!g?"Choose a single emoji.":"You can also use your emoji keyboard.")),de("Name color",o.nameColor||f,i=>v({nameColor:i})),e("label",{className:"threadpalette-appearance-bold"},e("input",{type:"checkbox",checked:!!o.bold,onChange:i=>v({bold:i.target.checked})}),"Bold project name")),e("footer",null,y&&e("p",{role:"alert"},y),e("div",{className:"threadpalette-appearance-actions"},e("button",{type:"button",onClick:()=>{m({}),u("icon"),P("")}},"Reset"),e("button",{type:"button",onClick:n},"Cancel"),e("button",{type:"submit",disabled:!g},"Save")))));return oe(fe,document.body)}function ye(t){return e("button",{...t,type:"button",className:"threadpalette-thread-menu","aria-label":"Thread actions"},"\u22EF")}function se({thread:t,projectName:r,activeThreadId:l,shortcutTarget:n,onNavigate:p}){let{hasUnsubmittedDraft:c}=re(t.id),h=ie(t.id),f=te({thread:t,hiddenThreads:[],hasUnsubmittedDraft:c,rowStatus:h}),{splitProps:b}=ae(t.id),o=t.id===l;return e(Y,{thread:t},e("div",{className:"threadpalette-thread-row","data-threadpalette-unread":t.isUnread&&!o,"data-threadpalette-active":o},e("a",{...b,href:t.href,className:"threadpalette-thread-link","data-sidebar-thread-id":t.id,"data-sidebar-thread-shortcut-target":n?"":void 0,"aria-current":o?"page":void 0,title:t.displayTitle,onClick:p},e(ee,{indicator:f.indicator,rowStatus:f.rowStatus}),e("span",{className:"threadpalette-thread-title"},e(J,{threadId:t.id})),r&&e("small",{className:"threadpalette-thread-project"},r)),e(Z,{thread:t,trigger:ye})))}var Se=t=>"threadpalette.project-appearance."+t;function ce(t){try{let r=JSON.parse(localStorage.getItem(t));if(!r||typeof r!="object")return{};let l={};H.has(r.icon)&&(l.icon=r.icon),typeof r.emoji=="string"&&K(r.emoji)&&(l.emoji=r.emoji);for(let n of["iconColor","nameColor"])typeof r[n]=="string"&&/^#[0-9a-f]{6}$/i.test(r[n])&&(l[n]=r[n]);return r.bold===!0&&(l.bold=!0),l}catch{return{}}}function Te({project:t,open:r,toggle:l,newThread:n}){let p=Se(t.id),[c,h]=w(()=>ce(p)),[f,b]=w(!1);B(()=>{let d=u=>{(u.key===p||u.key===null)&&h(ce(p))};return window.addEventListener("storage",d),()=>window.removeEventListener("storage",d)},[p]);function o(d){Object.keys(d).length?localStorage.setItem(p,JSON.stringify(d)):localStorage.removeItem(p),h(d),b(!1)}let m="Edit appearance for "+t.name;return e("div",{className:"threadpalette-project-heading"},e("button",{type:"button",className:"threadpalette-project-toggle","aria-expanded":r,onClick:l},e(C,{name:"ChevronRight",className:"threadpalette-chevron","aria-hidden":!0}),e("span",{className:"threadpalette-project-icon",style:{color:c.emoji?void 0:c.iconColor},"aria-hidden":!0},c.emoji||e(D,{name:c.icon||"Folder"})),e("span",{className:"threadpalette-project-name",title:t.name,style:{color:c.nameColor,fontWeight:c.bold?700:void 0}},t.name)),e("button",{type:"button",className:"threadpalette-project-action threadpalette-project-edit",title:m,"aria-label":m,"aria-haspopup":"dialog",onClick:()=>b(!0)},e(C,{name:"Edit","aria-hidden":!0})),e("button",{type:"button",className:"threadpalette-project-action threadpalette-project-new","aria-label":"New thread in "+t.name,title:"New thread in "+t.name,onClick:n},e(C,{name:"Plus","aria-hidden":!0})),f&&e(W,{project:t,initial:c,onSave:o,onClose:()=>b(!1)}))}function Q({activeThreadId:t,onNavigate:r}){let{projects:l,threads:n,status:p}=I(),c=A(),[h,f]=w(()=>new Set),b=new Map(l.map(a=>[a.id,a])),o=l.filter(a=>!a.isPersonal),m=n.filter(a=>!a.isArchived&&!a.isHidden).sort((a,x)=>x.createdAt-a.createdAt||a.id.localeCompare(x.id)),d=new Map;for(let a of m)d.has(a.projectId)||d.set(a.projectId,[]),d.get(a.projectId).push(a);function u(a){f(x=>{let g=new Set(x);return g.has(a)?g.delete(a):g.add(a),g})}let y=new Set;function P(a){let x=h.has(a.id),g=d.get(a.id)??[];return e("div",{key:a.id,className:"threadpalette-project","data-sidebar-project-id":a.id},e(Te,{project:a,open:x,toggle:()=>u(a.id),newThread:()=>{c.toCompose({projectId:a.id,focusPrompt:!0}),r()}}),x&&e("div",{className:"threadpalette-project-contents"},g.map(v=>(y.add(v.id),e(se,{key:v.id,thread:v,activeThreadId:t,onNavigate:r,shortcutTarget:!0}))),!g.length&&p==="ready"&&e("div",{className:"threadpalette-general-label"},"No threads yet")))}return e("div",{className:"threadpalette-thread-list"},e("section",{"aria-label":"Projects"},e("h2",{className:"threadpalette-section-title"},"Projects"),o.map(P)),e("section",{"aria-label":"All threads"},e("h2",{className:"threadpalette-section-title"},"All threads"),m.map(a=>e(se,{key:a.id,thread:a,activeThreadId:t,onNavigate:r,shortcutTarget:!y.has(a.id),projectName:b.get(a.projectId)?.name??"No project"})),!m.length&&e("div",{className:"threadpalette-general-label"},p==="ready"?"No threads yet":p==="loading"?"Loading\u2026":"Couldn't load threads.")))}function Ce(){let{threads:t}=I(),{threadId:r}=N(),l=t.filter(p=>p.isUnread&&p.id!==r).map(p=>`[data-sidebar-thread-id="${CSS.escape(p.id)}"]`);if(l.length===0)return null;let n=`
    [data-sidebar-rename-row][class~="group/thread-row"]:has(a:is(${l.join(",")})) {
      background-image: linear-gradient(to right,
        var(--timeline-accent) 3px,
        color-mix(in srgb, var(--timeline-accent) 13%, transparent) 3px
      );
      & .bb-thread-title { font-weight: 650; }
    }
  `;return e("style",{"data-threadpalette-unread":""},n)}function he(t){t.slots.experimental_appOverlay({id:"unread-rows",component:Ce})}var $=globalThis.__bbPluginRuntime;if($==null||$.sonner==null)throw new Error('Cannot load "sonner": this bundle must be loaded by the BB app, which provides the shared plugin runtime (globalThis.__bbPluginRuntime).');var F=$.sonner,Wr="default"in F?F.default:F,{Toaster:Qr,toast:j,useSonner:$r}=F;function z(){let t=navigator.userAgent;return/iPhone/.test(t)&&/Safari\//.test(t)&&!/CriOS|FxiOS|EdgiOS|OPiOS|bbDesktop/.test(t)&&window.Notification?.permission!=="granted"}var me="threadpalette-background-chat-",ue=t=>me+t;function je(){let{threadId:t}=N(),r=A(),l=k({threadId:t,navigate:r});return L(()=>{l.current={threadId:t,navigate:r},t&&z()&&j.dismiss(ue(t))},[t,r]),B(()=>{if(!z())return;let n,p,c=1e3;function h(m){if(document.visibilityState!=="visible"||!z())return;let d;try{d=JSON.parse(m.data)}catch{return}if(d?.type!=="plugin-signal"||d.pluginId!=="push-notifications")return;let u=d.payload;if(typeof u?.threadId!="string")return;let y=ue(u.threadId);d.channel==="notification-dismiss"?j.dismiss(y):d.channel==="notification"&&Array.isArray(u.channels)&&u.channels.includes("web")&&u.threadId!==l.current.threadId&&typeof u.title=="string"&&typeof u.body=="string"&&j.message(u.title,{id:y,description:u.body,action:{label:"Open chat",onClick:()=>l.current.navigate.toThread(u.threadId)}})}function f(){if(document.visibilityState!=="visible"||!z()||n)return;let m=new URL("/ws",location.href);m.protocol=location.protocol==="https:"?"wss:":"ws:",n=new WebSocket(m),n.onmessage=h,n.onopen=()=>{c=1e3},n.onclose=()=>{n=void 0,p=setTimeout(f,c),c=Math.min(c*2,3e4)}}function b(){clearTimeout(p),n&&(n.onclose=n.onopen=n.onmessage=null,n.close(),n=void 0)}function o(){document.visibilityState==="visible"?f():b()}return document.addEventListener("visibilitychange",o),o(),()=>{document.removeEventListener("visibilitychange",o),b();for(let{id:m}of j.getToasts())typeof m=="string"&&m.startsWith(me)&&j.dismiss(m)}},[]),null}function xe(t){t.slots.experimental_appOverlay({id:"safari-notifications",component:je})}var oi=X(t=>{t.slots.experimental_threadList({id:"projects",title:"Projects and threads",description:"Expandable projects followed by all visible threads, newest first.",component:Q}),t.contentScripts.register({id:"sidebar-and-composer",mount(){}}),he(t),xe(t)});export{oi as default};
