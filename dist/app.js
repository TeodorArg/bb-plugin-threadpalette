var X=globalThis.__bbPluginRuntime;if(X==null||X.pluginSdkApp==null)throw new Error('Cannot load "@get-bb/plugin-sdk/app": this bundle must be loaded by the BB app, which provides the shared plugin runtime (globalThis.__bbPluginRuntime).');var F=X.pluginSdkApp,Ve="default"in F?F.default:F,{Markdown:He,ThreadChat:Ke,ThreadTitle:le,UrlLink:Qe,definePluginApp:pe,experimental_BranchPicker:We,experimental_CollapsibleStackCard:$e,experimental_ComposerRoot:qe,experimental_DetailRow:Je,experimental_Diff:Ze,experimental_FailedVoiceRecordings:Xe,experimental_FileLink:Ye,experimental_FilePreview:et,experimental_Icon:A,experimental_ImageLightbox:tt,experimental_InfoList:at,experimental_InfoListRow:rt,experimental_InfoSection:nt,experimental_MESSAGE_ACTION_GROUPS:it,experimental_NewThreadComposer:ot,experimental_PanelTabIcon:lt,experimental_PermissionModePicker:pt,experimental_PluginIcon:st,experimental_PluginRpcCallError:dt,experimental_PromptMentionIcon:ct,experimental_ProviderIcon:ht,experimental_ProviderModelPicker:ut,experimental_ShortcutHint:mt,experimental_SidebarNavigationIcon:gt,experimental_SourceCode:xt,experimental_THREAD_ACTION_GROUPS:ft,experimental_THREAD_CONTEXT_SEGMENT_GROUPS:bt,experimental_THREAD_INFO_ROW_GROUPS:vt,experimental_THREAD_INFO_SECTION_GROUPS:yt,experimental_ThreadActionsContextMenu:se,experimental_ThreadActionsMenu:de,experimental_ThreadContextCardRow:wt,experimental_ThreadInfo:_t,experimental_ThreadRowMetadata:jt,experimental_ThreadStatusGlyph:ce,experimental_ThreadTitleText:St,experimental_VoiceInputButton:Tt,experimental_VoiceInputTextarea:Ct,experimental_VoiceRecordingBar:Pt,experimental_appendQuoteToDraft:Et,experimental_copyToClipboard:Rt,experimental_describePromptMention:kt,experimental_getApplicationLinkApprovals:It,experimental_hasServers:Nt,experimental_lazy:At,experimental_matchesShortcutKey:Ot,experimental_parseMcpElicitation:Mt,experimental_promptMentionClipboardAttributes:Bt,experimental_readPromptMentionClipboard:Dt,experimental_resolveThreadStatus:he,experimental_revokeApplicationLinkApproval:Lt,experimental_saveFile:Ft,experimental_searchPickerOptions:zt,experimental_showErrorToast:Ut,experimental_sliceUtf16Head:Gt,experimental_threadDisplayTitle:Vt,experimental_useActiveComposer:Ht,experimental_useAppPanel:Kt,experimental_useArchiveEnvironmentThreads:Qt,experimental_useBranches:Wt,experimental_useCanOpenFileExternally:$t,experimental_useCheckoutState:qt,experimental_useCodeTheme:Jt,experimental_useCommandShortcut:Zt,experimental_useComposerCommandSearch:Xt,experimental_useComposerContributions:Yt,experimental_useComposerMentionSearch:ea,experimental_useComposerRenderer:ta,experimental_useConversationOutline:aa,experimental_useEnvironment:ra,experimental_useExperiment:na,experimental_useFixedTabTarget:ia,experimental_usePanelTabs:oa,experimental_usePluginId:la,experimental_useProviders:pa,experimental_useQuestionFormHost:sa,experimental_useRpcKeyedQuery:da,experimental_useRpcMutation:Y,experimental_useRpcQuery:ue,experimental_useRpcRefresh:ca,experimental_useServers:ha,experimental_useSidebarNavigation:ua,experimental_useSidebarNavigationSplit:ma,experimental_useSidebarThreadActions:ga,experimental_useSidebarThreadSplit:me,experimental_useSidebarThreads:z,experimental_useTabVisible:xa,experimental_useThread:fa,experimental_useThreadActionRegistrations:ba,experimental_useThreadActions:va,experimental_useThreadExtensionState:ya,experimental_useThreadRequests:wa,experimental_useThreadStorageFiles:_a,experimental_useThreadTitleDisplayText:ja,experimental_useTimelineViewport:Sa,experimental_validateMcpFormContent:Ta,useBbContext:U,useBbNavigate:G,useComposer:Ca,useComposerView:Pa,useComposers:Ea,useEnvironmentProviders:Ra,useRealtime:ka,useRealtimeConnectionState:ge,useRpc:Ia,useSdk:Na,useSettings:xe,useSidebarSplitLayout:Aa,useSidebarThreadDraft:fe,useSidebarThreadDraftIds:Oa,useSidebarThreadRowStatus:be,useSidebarThreadRowStatuses:Ma,useSidebarThreadShortcut:Ba,experimental_useSidebarThreadPullRequest:Da,experimental_useThreadContextKind:La}=F;var ee=globalThis.__bbPluginRuntime;if(ee==null||ee.react==null)throw new Error('Cannot load "react": this bundle must be loaded by the BB app, which provides the shared plugin runtime (globalThis.__bbPluginRuntime).');var V=ee.react,Ha="default"in V?V.default:V,{Activity:Ka,Children:Qa,Component:Wa,Fragment:$a,Profiler:qa,PureComponent:Ja,StrictMode:Za,Suspense:Xa,ViewTransition:Ya,act:er,addTransitionType:tr,cache:ar,cacheSignal:rr,captureOwnerStack:nr,cloneElement:ir,createContext:or,createElement:t,createRef:lr,forwardRef:pr,isValidElement:sr,lazy:dr,memo:cr,startTransition:hr,unstable_useCacheRefresh:ur,use:mr,useActionState:gr,useCallback:xr,useContext:fr,useDebugValue:br,useDeferredValue:vr,useEffect:H,useEffectEvent:yr,useId:ve,useImperativeHandle:wr,useInsertionEffect:_r,useLayoutEffect:K,useMemo:ye,useOptimistic:jr,useReducer:Sr,useRef:O,useState:y,useSyncExternalStore:Tr,useTransition:Cr,version:Pr}=V;var te=globalThis.__bbPluginRuntime;if(te==null||te.reactDom==null)throw new Error('Cannot load "react-dom": this bundle must be loaded by the BB app, which provides the shared plugin runtime (globalThis.__bbPluginRuntime).');var Q=te.reactDom,Rr="default"in Q?Q.default:Q,{browser:kr,createPortal:we,flushSync:Ir,preconnect:Nr,prefetchDNS:Ar,preinit:Or,preinitModule:Mr,preload:Br,preloadModule:Dr,requestFormReset:Lr,unstable_batchedUpdates:Fr,useFormState:zr,useFormStatus:Ur,version:Gr}=Q;var _e=`dialog.threadpalette-appearance {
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
`;var D=new Map([["Folder","Folder"],["FileText","Document"],["Code","Code"],["Bot","Robot"],["Rocket","Rocket"],["Zap","Lightning"],["Server","Server"],["Smartphone","Phone"]]),Be=new RegExp("^(?:\\p{RGI_Emoji}|\\p{Extended_Pictographic})$","v");function L(e){return typeof e=="string"&&Be.test(e)}var re=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),Ce=e=>typeof e=="string"&&/^proj_[a-zA-Z0-9_-]+$/.test(e),je=e=>typeof e=="string"&&/^#[a-f0-9]{6}$/i.test(e),Se={icon:e=>D.has(e),emoji:L,iconColor:je,nameColor:je,bold:e=>typeof e=="boolean",generalThreadsPosition:e=>e==="above"||e==="below"};function ae(e){return re(e)&&!(Object.hasOwn(e,"emoji")&&Object.hasOwn(e,"icon"))&&Object.entries(e).every(([r,n])=>Object.hasOwn(Se,r)&&Se[r](n))}function W(e,r){return{"~standard":{version:1,vendor:"threadpalette",validate:n=>e(n)?{value:n}:{issues:[{message:r}]}}}}var Te={input:W(e=>re(e)&&Object.keys(e).length===2&&Ce(e.projectId)&&ae(e.settings),"Expected a project ID and appearance settings."),output:W(ae,"Invalid project appearance.")},$={"appearance.list":{input:W(e=>e===null,"Expected null."),output:W(e=>re(e)&&Object.entries(e).every(([r,n])=>Ce(r)&&ae(n)),"Invalid project appearance list."),tags:()=>["appearances"]},"appearance.save":Te,"appearance.import":Te};function q({name:e,...r}){return e!=="Rocket"&&e!=="Server"?t(A,{name:e,...r}):t("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",focusable:!1,...r},e==="Rocket"?t("g",null,t("path",{d:"M8 14c2-6 7-11 13-11 0 6-5 11-11 13zm0 0-4-1 3-4 4-.5M10 16l1 4 4-3 .5-4M7 17c-2 0-3 2-3 4 2 0 4-1 4-3"}),t("circle",{cx:16.5,cy:7.5,r:1.5})):t("g",null,t("rect",{x:3,y:3,width:18,height:7,rx:2}),t("rect",{x:3,y:14,width:18,height:7,rx:2}),t("path",{d:"M7 6.5h.01M7 17.5h.01M12 6.5h5M12 17.5h5"})))}var De=["\u{1F600}","\u{1F60A}","\u{1F60E}","\u{1F916}","\u{1F680}","\u{1F50E}","\u270D\uFE0F","\u{1F4CA}","\u{1F4BC}","\u{1F30E}","\u{1F3E1}","\u{1F3AF}","\u{1F3A8}","\u{1F4DA}","\u{1F9E9}","\u2B50"];function Pe(e,r,n,o){return t("button",{key:e,type:"button",title:e,"aria-label":e,"aria-pressed":n,onClick:o},r)}function Ee(e,r,n){return t("label",{className:"threadpalette-appearance-line"},e,t("input",{type:"color",value:r,onChange:o=>n(o.target.value)}))}function ne({project:e,initial:r,showGeneralThreadsPosition:n,onSave:o,onClose:p}){let u=O(null),f=O({}),s=ve(),[b,m]=y("#000000"),[l,g]=y(r||{}),[h,v]=y(r?.emoji?"emoji":"icon"),[c,S]=y(!1),[T,C]=y(""),E=(l.emoji||"").trim(),R=h==="emoji",k=!R||L(E),a=i=>g(d=>({...d,...i}));K(()=>{let i=u.current,d=window.visualViewport;function w(){!d||d.scale!==1||(i.style.setProperty("--threadpalette-visible-height",d.height+"px"),i.style.setProperty("--threadpalette-visible-top",d.offsetTop+"px"))}w(),d?.addEventListener("resize",w),d?.addEventListener("scroll",w),i.showModal();let N=document.createElement("canvas");N.width=N.height=1;let _=N.getContext("2d");if(_){_.fillStyle=getComputedStyle(i).color,_.fillRect(0,0,1,1);let j=_.getImageData(0,0,1,1).data.slice(0,3);m("#"+Array.from(j,B=>B.toString(16).padStart(2,"0")).join(""))}return()=>{i.close(),d?.removeEventListener("resize",w),d?.removeEventListener("scroll",w)}},[]);function x(i,d){let w=i===h;function N(_){let j;switch(_.key){case"ArrowLeft":case"ArrowRight":j=i==="icon"?"emoji":"icon";break;case"Home":j="icon";break;case"End":j="emoji";break;default:return}_.preventDefault(),v(j),f.current[j].focus()}return t("button",{type:"button",role:"tab",id:s+"-"+i,tabIndex:w?0:-1,"aria-selected":w,"aria-controls":s+"-"+i+"-panel",ref:_=>{f.current[i]=_},onClick:()=>v(i),onKeyDown:N},d)}async function P(i){if(i.preventDefault(),!(!k||c)){S(!0),C("");try{let d={};R?d.emoji=E:l.icon&&(d.icon=l.icon),l.iconColor&&(d.iconColor=l.iconColor),l.nameColor&&(d.nameColor=l.nameColor),l.bold&&(d.bold=!0),l.generalThreadsPosition==="below"&&(d.generalThreadsPosition="below"),await o(d),p()}catch{S(!1),C("Couldn't save your changes. Try again.")}}}let I=t("dialog",{ref:u,className:"threadpalette-appearance","aria-labelledby":s+"-title","data-bb-plugin":"threadpalette","data-bb-plugin-root":"",onCancel:i=>{i.preventDefault(),c||p()}},t("style",null,_e),t("form",{onSubmit:P,"aria-busy":c,inert:c},t("header",null,t("h2",{id:s+"-title"},"Project appearance"),t("div",{className:"threadpalette-appearance-preview",role:"group","aria-label":"Preview"},R?t("span",{className:"threadpalette-appearance-emoji","aria-hidden":!0},k?E:""):t("span",{className:"threadpalette-project-icon",style:{color:l.iconColor}},t(q,{name:l.icon||"Folder","aria-hidden":!0})),t("span",{style:{color:l.nameColor,fontWeight:l.bold?800:400}},e.name))),t("div",{className:"threadpalette-appearance-body"},t("div",{role:"tablist","aria-label":"Project symbol",className:"threadpalette-appearance-tabs"},x("icon","Icon"),x("emoji","Emoji")),t("div",{role:"tabpanel",id:s+"-icon-panel","aria-labelledby":s+"-icon",hidden:R},t("div",{className:"threadpalette-appearance-grid",role:"group","aria-label":"Choose an icon"},[...D].map(([i,d])=>Pe(d,t(q,{name:i,"aria-hidden":!0}),(l.icon||"Folder")===i,()=>a({icon:i})))),Ee("Icon color",l.iconColor||b,i=>a({iconColor:i}))),t("div",{role:"tabpanel",id:s+"-emoji-panel","aria-labelledby":s+"-emoji",hidden:!R},t("div",{className:"threadpalette-appearance-grid",role:"group","aria-label":"Choose an emoji"},De.map(i=>Pe(i,i,i===E,()=>a({emoji:i})))),t("label",{className:"threadpalette-appearance-custom"},"Custom emoji",t("input",{type:"text",value:l.emoji||"",placeholder:"Paste an emoji",autoComplete:"off","aria-describedby":s+"-emoji-hint","aria-invalid":!!(E&&!k),onChange:i=>a({emoji:i.target.value})})),t("small",{id:s+"-emoji-hint"},E&&!k?"Choose a single emoji.":"You can also use your emoji keyboard.")),Ee("Name color",l.nameColor||b,i=>a({nameColor:i})),t("label",{className:"threadpalette-appearance-bold"},t("input",{type:"checkbox",checked:!!l.bold,onChange:i=>a({bold:i.target.checked})}),"Bold project name"),n&&t("label",{className:"threadpalette-appearance-line"},"General Threads position",t("select",{value:l.generalThreadsPosition||"above",onChange:i=>a({generalThreadsPosition:i.target.value})},t("option",{value:"above"},"Above projects"),t("option",{value:"below"},"Below projects")))),t("footer",null,T&&t("p",{role:"alert"},T),t("div",{className:"threadpalette-appearance-actions"},t("button",{type:"button",onClick:()=>{g({}),v("icon"),C("")}},"Reset"),t("button",{type:"button",onClick:p},"Cancel"),t("button",{type:"submit",disabled:!k||c},c?"Saving\u2026":"Save")))));return we(I,document.body)}function Le(e){try{let r=localStorage.getItem("threadpalette.project-appearance."+e),n=JSON.parse(r);if(!n||typeof n!="object")return null;let o={};L(n.emoji)?o.emoji=n.emoji:D.has(n.icon)&&(o.icon=n.icon);for(let p of["iconColor","nameColor"])typeof n[p]=="string"&&/^#[0-9a-f]{6}$/i.test(n[p])&&(o[p]=n[p]);return n.bold===!0&&(o.bold=!0),Object.keys(o).length?o:null}catch{return null}}function Re(e){let{data:r,error:n,refetch:o}=ue({contract:$,method:"appearance.list",input:null}),{mutate:p}=Y({contract:$,method:"appearance.save",optimistic({projectId:c,settings:S},T){T.update("appearance.list",null,C=>({...C,[c]:S}))}}),{mutate:u}=Y({contract:$,method:"appearance.import"}),f=ge(),s=O(new Set),[b,m]=y(!1),[l,g]=y(0),h=ye(()=>{let c={};for(let S of e){let T=Le(S.id);T&&(c[S.id]=T)}return c},[e]);H(()=>{if(f!=="connected"){s.current.clear();return}if(r)for(let[c,S]of Object.entries(h))Object.hasOwn(r,c)||s.current.has(c)||(s.current.add(c),u({projectId:c,settings:S}).catch(()=>m(!0)))},[f,r,h,u,l]);function v(){s.current.clear(),m(!1),g(c=>c+1),o()}return{values:{...h,...r},ready:r!==void 0,save:p,retry:v,error:n||b&&Object.keys(h).some(c=>!Object.hasOwn(r??{},c))}}function Fe(e){return t("button",{...e,type:"button",className:"threadpalette-thread-menu","aria-label":"Thread actions"},"\u22EF")}function ke({thread:e,projectName:r,activeThreadId:n,shortcutTarget:o,onNavigate:p}){let{hasUnsubmittedDraft:u}=fe(e.id),f=be(e.id),s=he({thread:e,hiddenThreads:[],hasUnsubmittedDraft:u,rowStatus:f}),{splitProps:b}=me(e.id),m=e.id===n;return t(se,{thread:e},t("div",{className:"threadpalette-thread-row","data-threadpalette-unread":e.isUnread&&!m,"data-threadpalette-active":m},t("a",{...b,href:e.href,className:"threadpalette-thread-link","data-sidebar-thread-id":e.id,"data-sidebar-thread-shortcut-target":o?"":void 0,"aria-current":m?"page":void 0,title:e.displayTitle,onClick:p},t(ce,{indicator:s.indicator,rowStatus:s.rowStatus}),t("span",{className:"threadpalette-thread-title"},t(le,{threadId:e.id})),r&&t("small",{className:"threadpalette-thread-project"},r)),t(de,{thread:e,trigger:Fe})))}function ze({project:e,open:r,toggle:n,newThread:o,appearance:p,ready:u,save:f,showGeneralThreadsPosition:s}){let[b,m]=y(!1),l="Edit appearance for "+e.name;return t("div",{className:"threadpalette-project-heading"},t("button",{type:"button",className:"threadpalette-project-toggle","aria-expanded":r,onClick:n},t(A,{name:"ChevronRight",className:"threadpalette-chevron","aria-hidden":!0}),t("span",{className:"threadpalette-project-icon",style:{color:p.emoji?void 0:p.iconColor},"aria-hidden":!0},p.emoji||t(q,{name:p.icon||"Folder"})),t("span",{className:"threadpalette-project-name",title:e.name,style:{color:p.nameColor,fontWeight:p.bold?800:400}},e.name)),t("button",{type:"button",className:"threadpalette-project-action threadpalette-project-edit",title:l,"aria-label":l,"aria-haspopup":"dialog",disabled:!u,onClick:()=>m(!0)},t(A,{name:"Edit","aria-hidden":!0})),t("button",{type:"button",className:"threadpalette-project-action threadpalette-project-new","aria-label":"New thread in "+e.name,title:"New thread in "+e.name,onClick:o},t(A,{name:"Plus","aria-hidden":!0})),b&&t(ne,{project:e,showGeneralThreadsPosition:s,initial:p,onSave:g=>f({projectId:e.id,settings:g}),onClose:()=>m(!1)}))}function ie({activeThreadId:e,onNavigate:r}){let{projects:n,threads:o,status:p}=z(),{values:u}=xe(),f=G(),s=Re(n),[b,m]=y(()=>new Set),[l,g]=y(null),h=new Map(n.map(a=>[a.id,a])),v=h.get(u?.parentProject),c=new Set;if(v&&!v.isPersonal&&typeof u.childProjects=="string")for(let a of u.childProjects.split(/[\s,]+/)){let x=h.get(a);x&&!x.isPersonal&&a!==v.id&&c.add(a)}let S=n.filter(a=>!a.isPersonal&&!c.has(a.id)),T=o.filter(a=>!a.isArchived&&!a.isHidden).sort((a,x)=>x.createdAt-a.createdAt||a.id.localeCompare(x.id)),C=new Map;for(let a of T)C.has(a.projectId)||C.set(a.projectId,[]),C.get(a.projectId).push(a);function E(a){m(x=>{let P=new Set(x);return P.has(a)?P.delete(a):P.add(a),P})}let R=new Set;function k(a){let x=b.has(a.id),P=C.get(a.id)??[],I=a.id===v?.id&&c.size>0,i=s.values[a.id]??{},d=l!==a.id,w;if(x&&P.length){let j=(!I||d)&&P.map(B=>(R.add(B.id),t(ke,{key:B.id,thread:B,activeThreadId:e,onNavigate:r,shortcutTarget:!0})));w=I?t("div",{key:"general"},t("button",{type:"button",className:"threadpalette-project-toggle","aria-expanded":d,onClick:()=>g(d?a.id:null)},t(A,{name:"ChevronRight",className:"threadpalette-chevron","aria-hidden":!0}),"General Threads"),j):j}let N=x&&I&&Array.from(c,j=>k(h.get(j))),_=I&&i.generalThreadsPosition==="below";return t("div",{key:a.id,className:"threadpalette-project","data-sidebar-project-id":a.id},t(ze,{appearance:i,showGeneralThreadsPosition:I,ready:s.ready,save:s.save,project:a,open:x,toggle:()=>E(a.id),newThread:()=>{f.toCompose({projectId:a.id,focusPrompt:!0}),r()}}),x&&t("div",{className:"threadpalette-project-contents"},!_&&w,N,_&&w,!P.length&&!I&&p==="ready"&&t("div",{className:"threadpalette-general-label"},"No threads yet")))}return t("div",{className:"threadpalette-thread-list"},t("section",{"aria-label":"Projects"},t("h2",{className:"threadpalette-section-title"},"Projects"),s.error&&t("div",{role:"alert"},"Couldn't sync project appearance. ",t("button",{type:"button",onClick:s.retry},"Retry")),S.map(k)),t("section",{"aria-label":"All threads"},t("h2",{className:"threadpalette-section-title"},"All threads"),T.map(a=>t(ke,{key:a.id,thread:a,activeThreadId:e,onNavigate:r,shortcutTarget:!R.has(a.id),projectName:h.get(a.projectId)?.name??"No project"})),!T.length&&t("div",{className:"threadpalette-general-label"},p==="ready"?"No threads yet":p==="loading"?"Loading\u2026":"Couldn't load threads.")))}function Ue(){let{threads:e}=z(),{threadId:r}=U(),n=e.filter(p=>p.isUnread&&p.id!==r).map(p=>`[data-sidebar-thread-id="${CSS.escape(p.id)}"]`);if(n.length===0)return null;let o=`
    [data-sidebar-rename-row][class~="group/thread-row"]:has(a:is(${n.join(",")})) {
      background-image: linear-gradient(to right,
        var(--timeline-accent) 3px,
        color-mix(in srgb, var(--timeline-accent) 13%, transparent) 3px
      );
      & .bb-thread-title { font-weight: 650; }
    }
  `;return t("style",{"data-threadpalette-unread":""},o)}function Ie(e){e.slots.experimental_appOverlay({id:"unread-rows",component:Ue})}var oe=globalThis.__bbPluginRuntime;if(oe==null||oe.sonner==null)throw new Error('Cannot load "sonner": this bundle must be loaded by the BB app, which provides the shared plugin runtime (globalThis.__bbPluginRuntime).');var J=oe.sonner,cn="default"in J?J.default:J,{Toaster:hn,toast:M,useSonner:un}=J;function Z(){let e=navigator.userAgent;return/iPhone/.test(e)&&/Safari\//.test(e)&&!/CriOS|FxiOS|EdgiOS|OPiOS|bbDesktop/.test(e)&&window.Notification?.permission!=="granted"}var Ae="threadpalette-background-chat-",Ne=e=>Ae+e;function Ge(){let{threadId:e}=U(),r=G(),n=O({threadId:e,navigate:r});return K(()=>{n.current={threadId:e,navigate:r},e&&Z()&&M.dismiss(Ne(e))},[e,r]),H(()=>{if(!Z())return;let o,p,u=1e3;function f(l){if(document.visibilityState!=="visible"||!Z())return;let g;try{g=JSON.parse(l.data)}catch{return}if(g?.type!=="plugin-signal"||g.pluginId!=="push-notifications")return;let h=g.payload;if(typeof h?.threadId!="string")return;let v=Ne(h.threadId);g.channel==="notification-dismiss"?M.dismiss(v):g.channel==="notification"&&Array.isArray(h.channels)&&h.channels.includes("web")&&h.threadId!==n.current.threadId&&typeof h.title=="string"&&typeof h.body=="string"&&M.message(h.title,{id:v,description:h.body,action:{label:"Open chat",onClick:()=>n.current.navigate.toThread(h.threadId)}})}function s(){if(document.visibilityState!=="visible"||!Z()||o)return;let l=new URL("/ws",location.href);l.protocol=location.protocol==="https:"?"wss:":"ws:",o=new WebSocket(l),o.onmessage=f,o.onopen=()=>{u=1e3},o.onclose=()=>{o=void 0,p=setTimeout(s,u),u=Math.min(u*2,3e4)}}function b(){clearTimeout(p),o&&(o.onclose=o.onopen=o.onmessage=null,o.close(),o=void 0)}function m(){document.visibilityState==="visible"?s():b()}return document.addEventListener("visibilitychange",m),m(),()=>{document.removeEventListener("visibilitychange",m),b();for(let{id:l}of M.getToasts())typeof l=="string"&&l.startsWith(Ae)&&M.dismiss(l)}},[]),null}function Oe(e){e.slots.experimental_appOverlay({id:"safari-notifications",component:Ge})}var Tn=pe(e=>{e.slots.experimental_threadList({id:"projects",title:"Projects and threads",description:"Expandable projects followed by all visible threads, newest first.",component:ie}),e.contentScripts.register({id:"sidebar-and-composer",mount(){}}),Ie(e),Oe(e)});export{Tn as default};
