var W=globalThis.__bbPluginRuntime;if(W==null||W.pluginSdkApp==null)throw new Error('Cannot load "@get-bb/plugin-sdk/app": this bundle must be loaded by the BB app, which provides the shared plugin runtime (globalThis.__bbPluginRuntime).');var O=W.pluginSdkApp,Ue="default"in O?O.default:O,{Markdown:Ve,ThreadChat:Ge,ThreadTitle:re,UrlLink:He,definePluginApp:ne,experimental_BranchPicker:Ke,experimental_CollapsibleStackCard:Qe,experimental_ComposerRoot:We,experimental_DetailRow:$e,experimental_Diff:qe,experimental_FailedVoiceRecordings:Je,experimental_FileLink:Ze,experimental_FilePreview:Xe,experimental_Icon:P,experimental_ImageLightbox:Ye,experimental_InfoList:et,experimental_InfoListRow:tt,experimental_InfoSection:at,experimental_MESSAGE_ACTION_GROUPS:rt,experimental_NewThreadComposer:nt,experimental_PanelTabIcon:it,experimental_PermissionModePicker:ot,experimental_PluginIcon:pt,experimental_PluginRpcCallError:lt,experimental_PromptMentionIcon:st,experimental_ProviderIcon:dt,experimental_ProviderModelPicker:ct,experimental_ShortcutHint:ht,experimental_SidebarNavigationIcon:ut,experimental_SourceCode:mt,experimental_THREAD_ACTION_GROUPS:xt,experimental_THREAD_CONTEXT_SEGMENT_GROUPS:gt,experimental_THREAD_INFO_ROW_GROUPS:ft,experimental_THREAD_INFO_SECTION_GROUPS:bt,experimental_ThreadActionsContextMenu:ie,experimental_ThreadActionsMenu:oe,experimental_ThreadContextCardRow:vt,experimental_ThreadInfo:yt,experimental_ThreadRowMetadata:wt,experimental_ThreadStatusGlyph:pe,experimental_ThreadTitleText:_t,experimental_VoiceInputButton:jt,experimental_VoiceInputTextarea:St,experimental_VoiceRecordingBar:Ct,experimental_appendQuoteToDraft:Tt,experimental_copyToClipboard:Et,experimental_describePromptMention:Rt,experimental_getApplicationLinkApprovals:Pt,experimental_hasServers:kt,experimental_lazy:It,experimental_matchesShortcutKey:Nt,experimental_parseMcpElicitation:At,experimental_promptMentionClipboardAttributes:Ot,experimental_readPromptMentionClipboard:Mt,experimental_resolveThreadStatus:le,experimental_revokeApplicationLinkApproval:Bt,experimental_saveFile:Dt,experimental_searchPickerOptions:Lt,experimental_showErrorToast:Ft,experimental_sliceUtf16Head:zt,experimental_threadDisplayTitle:Ut,experimental_useActiveComposer:Vt,experimental_useAppPanel:Gt,experimental_useArchiveEnvironmentThreads:Ht,experimental_useBranches:Kt,experimental_useCanOpenFileExternally:Qt,experimental_useCheckoutState:Wt,experimental_useCodeTheme:$t,experimental_useCommandShortcut:qt,experimental_useComposerCommandSearch:Jt,experimental_useComposerContributions:Zt,experimental_useComposerMentionSearch:Xt,experimental_useComposerRenderer:Yt,experimental_useConversationOutline:ea,experimental_useEnvironment:ta,experimental_useExperiment:aa,experimental_useFixedTabTarget:ra,experimental_usePanelTabs:na,experimental_usePluginId:ia,experimental_useProviders:oa,experimental_useQuestionFormHost:pa,experimental_useRpcKeyedQuery:la,experimental_useRpcMutation:$,experimental_useRpcQuery:se,experimental_useRpcRefresh:sa,experimental_useServers:da,experimental_useSidebarNavigation:ca,experimental_useSidebarNavigationSplit:ha,experimental_useSidebarThreadActions:ua,experimental_useSidebarThreadSplit:de,experimental_useSidebarThreads:M,experimental_useTabVisible:ma,experimental_useThread:xa,experimental_useThreadActionRegistrations:ga,experimental_useThreadActions:fa,experimental_useThreadExtensionState:ba,experimental_useThreadRequests:va,experimental_useThreadStorageFiles:ya,experimental_useThreadTitleDisplayText:wa,experimental_useTimelineViewport:_a,experimental_validateMcpFormContent:ja,useBbContext:B,useBbNavigate:D,useComposer:Sa,useComposerView:Ca,useComposers:Ta,useEnvironmentProviders:Ea,useRealtime:Ra,useRealtimeConnectionState:ce,useRpc:Pa,useSdk:ka,useSettings:Ia,useSidebarSplitLayout:Na,useSidebarThreadDraft:he,useSidebarThreadDraftIds:Aa,useSidebarThreadRowStatus:ue,useSidebarThreadRowStatuses:Oa,useSidebarThreadShortcut:Ma,experimental_useSidebarThreadPullRequest:Ba,experimental_useThreadContextKind:Da}=O;var q=globalThis.__bbPluginRuntime;if(q==null||q.react==null)throw new Error('Cannot load "react": this bundle must be loaded by the BB app, which provides the shared plugin runtime (globalThis.__bbPluginRuntime).');var L=q.react,Ga="default"in L?L.default:L,{Activity:Ha,Children:Ka,Component:Qa,Fragment:Wa,Profiler:$a,PureComponent:qa,StrictMode:Ja,Suspense:Za,ViewTransition:Xa,act:Ya,addTransitionType:er,cache:tr,cacheSignal:ar,captureOwnerStack:rr,cloneElement:nr,createContext:ir,createElement:t,createRef:or,forwardRef:pr,isValidElement:lr,lazy:sr,memo:dr,startTransition:cr,unstable_useCacheRefresh:hr,use:ur,useActionState:mr,useCallback:xr,useContext:gr,useDebugValue:fr,useDeferredValue:br,useEffect:F,useEffectEvent:vr,useId:me,useImperativeHandle:yr,useInsertionEffect:wr,useLayoutEffect:z,useMemo:xe,useOptimistic:_r,useReducer:jr,useRef:E,useState:w,useSyncExternalStore:Sr,useTransition:Cr,version:Tr}=L;var J=globalThis.__bbPluginRuntime;if(J==null||J.reactDom==null)throw new Error('Cannot load "react-dom": this bundle must be loaded by the BB app, which provides the shared plugin runtime (globalThis.__bbPluginRuntime).');var U=J.reactDom,Rr="default"in U?U.default:U,{browser:Pr,createPortal:ge,flushSync:kr,preconnect:Ir,prefetchDNS:Nr,preinit:Ar,preinitModule:Or,preload:Mr,preloadModule:Br,requestFormReset:Dr,unstable_batchedUpdates:Lr,useFormState:Fr,useFormStatus:zr,version:Ur}=U;var fe=`dialog.threadpalette-appearance {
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
`;var N=new Map([["Folder","Folder"],["FileText","Document"],["Code","Code"],["Bot","Robot"],["Rocket","Rocket"],["Zap","Lightning"],["Server","Server"],["Smartphone","Phone"]]),Oe=new RegExp("^(?:\\p{RGI_Emoji}|\\p{Extended_Pictographic})$","v");function A(e){return typeof e=="string"&&Oe.test(e)}var X=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),we=e=>typeof e=="string"&&/^proj_[a-zA-Z0-9_-]+$/.test(e),be=e=>typeof e=="string"&&/^#[a-f0-9]{6}$/i.test(e),ve={icon:e=>N.has(e),emoji:A,iconColor:be,nameColor:be,bold:e=>typeof e=="boolean"};function Z(e){return X(e)&&!(Object.hasOwn(e,"emoji")&&Object.hasOwn(e,"icon"))&&Object.entries(e).every(([r,n])=>Object.hasOwn(ve,r)&&ve[r](n))}function V(e,r){return{"~standard":{version:1,vendor:"threadpalette",validate:n=>e(n)?{value:n}:{issues:[{message:r}]}}}}var ye={input:V(e=>X(e)&&Object.keys(e).length===2&&we(e.projectId)&&Z(e.settings),"Expected a project ID and appearance settings."),output:V(Z,"Invalid project appearance.")},G={"appearance.list":{input:V(e=>e===null,"Expected null."),output:V(e=>X(e)&&Object.entries(e).every(([r,n])=>we(r)&&Z(n)),"Invalid project appearance list."),tags:()=>["appearances"]},"appearance.save":ye,"appearance.import":ye};function H({name:e,...r}){return e!=="Rocket"&&e!=="Server"?t(P,{name:e,...r}):t("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",focusable:!1,...r},e==="Rocket"?t("g",null,t("path",{d:"M8 14c2-6 7-11 13-11 0 6-5 11-11 13zm0 0-4-1 3-4 4-.5M10 16l1 4 4-3 .5-4M7 17c-2 0-3 2-3 4 2 0 4-1 4-3"}),t("circle",{cx:16.5,cy:7.5,r:1.5})):t("g",null,t("rect",{x:3,y:3,width:18,height:7,rx:2}),t("rect",{x:3,y:14,width:18,height:7,rx:2}),t("path",{d:"M7 6.5h.01M7 17.5h.01M12 6.5h5M12 17.5h5"})))}var Me=["\u{1F600}","\u{1F60A}","\u{1F60E}","\u{1F916}","\u{1F680}","\u{1F50E}","\u270D\uFE0F","\u{1F4CA}","\u{1F4BC}","\u{1F30E}","\u{1F3E1}","\u{1F3AF}","\u{1F3A8}","\u{1F4DA}","\u{1F9E9}","\u2B50"];function _e(e,r,n,i){return t("button",{key:e,type:"button",title:e,"aria-label":e,"aria-pressed":n,onClick:i},r)}function je(e,r,n){return t("label",{className:"threadpalette-appearance-line"},e,t("input",{type:"color",value:r,onChange:i=>n(i.target.value)}))}function Y({project:e,initial:r,onSave:n,onClose:i}){let l=E(null),x=E({}),s=me(),[u,b]=w("#000000"),[p,m]=w(r||{}),[f,d]=w(r?.emoji?"emoji":"icon"),[v,h]=w(!1),[_,a]=w(""),g=(p.emoji||"").trim(),y=f==="emoji",j=!y||A(g),R=o=>m(c=>({...c,...o}));z(()=>{let o=l.current,c=window.visualViewport;function C(){!c||c.scale!==1||(o.style.setProperty("--threadpalette-visible-height",c.height+"px"),o.style.setProperty("--threadpalette-visible-top",c.offsetTop+"px"))}C(),c?.addEventListener("resize",C),c?.addEventListener("scroll",C),o.showModal();let I=document.createElement("canvas");I.width=I.height=1;let S=I.getContext("2d");if(S){S.fillStyle=getComputedStyle(o).color,S.fillRect(0,0,1,1);let T=S.getImageData(0,0,1,1).data.slice(0,3);b("#"+Array.from(T,Ne=>Ne.toString(16).padStart(2,"0")).join(""))}return()=>{o.close(),c?.removeEventListener("resize",C),c?.removeEventListener("scroll",C)}},[]);function ae(o,c){let C=o===f;function I(S){let T;switch(S.key){case"ArrowLeft":case"ArrowRight":T=o==="icon"?"emoji":"icon";break;case"Home":T="icon";break;case"End":T="emoji";break;default:return}S.preventDefault(),d(T),x.current[T].focus()}return t("button",{type:"button",role:"tab",id:s+"-"+o,tabIndex:C?0:-1,"aria-selected":C,"aria-controls":s+"-"+o+"-panel",ref:S=>{x.current[o]=S},onClick:()=>d(o),onKeyDown:I},c)}async function ke(o){if(o.preventDefault(),!(!j||v)){h(!0),a("");try{let c={};y?c.emoji=g:p.icon&&(c.icon=p.icon),p.iconColor&&(c.iconColor=p.iconColor),p.nameColor&&(c.nameColor=p.nameColor),p.bold&&(c.bold=!0),await n(c),i()}catch{h(!1),a("Couldn't save your changes. Try again.")}}}let Ie=t("dialog",{ref:l,className:"threadpalette-appearance","aria-labelledby":s+"-title","data-bb-plugin":"threadpalette","data-bb-plugin-root":"",onCancel:o=>{o.preventDefault(),v||i()}},t("style",null,fe),t("form",{onSubmit:ke,"aria-busy":v,inert:v},t("header",null,t("h2",{id:s+"-title"},"Project appearance"),t("div",{className:"threadpalette-appearance-preview",role:"group","aria-label":"Preview"},y?t("span",{className:"threadpalette-appearance-emoji","aria-hidden":!0},j?g:""):t("span",{className:"threadpalette-project-icon",style:{color:p.iconColor}},t(H,{name:p.icon||"Folder","aria-hidden":!0})),t("span",{style:{color:p.nameColor,fontWeight:p.bold?700:550}},e.name))),t("div",{className:"threadpalette-appearance-body"},t("div",{role:"tablist","aria-label":"Project symbol",className:"threadpalette-appearance-tabs"},ae("icon","Icon"),ae("emoji","Emoji")),t("div",{role:"tabpanel",id:s+"-icon-panel","aria-labelledby":s+"-icon",hidden:y},t("div",{className:"threadpalette-appearance-grid",role:"group","aria-label":"Choose an icon"},[...N].map(([o,c])=>_e(c,t(H,{name:o,"aria-hidden":!0}),(p.icon||"Folder")===o,()=>R({icon:o})))),je("Icon color",p.iconColor||u,o=>R({iconColor:o}))),t("div",{role:"tabpanel",id:s+"-emoji-panel","aria-labelledby":s+"-emoji",hidden:!y},t("div",{className:"threadpalette-appearance-grid",role:"group","aria-label":"Choose an emoji"},Me.map(o=>_e(o,o,o===g,()=>R({emoji:o})))),t("label",{className:"threadpalette-appearance-custom"},"Custom emoji",t("input",{type:"text",value:p.emoji||"",placeholder:"Paste an emoji",autoComplete:"off","aria-describedby":s+"-emoji-hint","aria-invalid":!!(g&&!j),onChange:o=>R({emoji:o.target.value})})),t("small",{id:s+"-emoji-hint"},g&&!j?"Choose a single emoji.":"You can also use your emoji keyboard.")),je("Name color",p.nameColor||u,o=>R({nameColor:o})),t("label",{className:"threadpalette-appearance-bold"},t("input",{type:"checkbox",checked:!!p.bold,onChange:o=>R({bold:o.target.checked})}),"Bold project name")),t("footer",null,_&&t("p",{role:"alert"},_),t("div",{className:"threadpalette-appearance-actions"},t("button",{type:"button",onClick:()=>{m({}),d("icon"),a("")}},"Reset"),t("button",{type:"button",onClick:i},"Cancel"),t("button",{type:"submit",disabled:!j||v},v?"Saving\u2026":"Save")))));return ge(Ie,document.body)}function Be(e){try{let r=localStorage.getItem("threadpalette.project-appearance."+e),n=JSON.parse(r);if(!n||typeof n!="object")return null;let i={};A(n.emoji)?i.emoji=n.emoji:N.has(n.icon)&&(i.icon=n.icon);for(let l of["iconColor","nameColor"])typeof n[l]=="string"&&/^#[0-9a-f]{6}$/i.test(n[l])&&(i[l]=n[l]);return n.bold===!0&&(i.bold=!0),Object.keys(i).length?i:null}catch{return null}}function Se(e){let{data:r,error:n,refetch:i}=se({contract:G,method:"appearance.list",input:null}),{mutate:l}=$({contract:G,method:"appearance.save",optimistic({projectId:h,settings:_},a){a.update("appearance.list",null,g=>({...g,[h]:_}))}}),{mutate:x}=$({contract:G,method:"appearance.import"}),s=ce(),u=E(new Set),[b,p]=w(!1),[m,f]=w(0),d=xe(()=>{let h={};for(let _ of e){let a=Be(_.id);a&&(h[_.id]=a)}return h},[e]);F(()=>{if(s!=="connected"){u.current.clear();return}if(r)for(let[h,_]of Object.entries(d))Object.hasOwn(r,h)||u.current.has(h)||(u.current.add(h),x({projectId:h,settings:_}).catch(()=>p(!0)))},[s,r,d,x,m]);function v(){u.current.clear(),p(!1),f(h=>h+1),i()}return{values:{...d,...r},ready:r!==void 0,save:l,retry:v,error:n||b&&Object.keys(d).some(h=>!Object.hasOwn(r??{},h))}}function De(e){return t("button",{...e,type:"button",className:"threadpalette-thread-menu","aria-label":"Thread actions"},"\u22EF")}function Ce({thread:e,projectName:r,activeThreadId:n,shortcutTarget:i,onNavigate:l}){let{hasUnsubmittedDraft:x}=he(e.id),s=ue(e.id),u=le({thread:e,hiddenThreads:[],hasUnsubmittedDraft:x,rowStatus:s}),{splitProps:b}=de(e.id),p=e.id===n;return t(ie,{thread:e},t("div",{className:"threadpalette-thread-row","data-threadpalette-unread":e.isUnread&&!p,"data-threadpalette-active":p},t("a",{...b,href:e.href,className:"threadpalette-thread-link","data-sidebar-thread-id":e.id,"data-sidebar-thread-shortcut-target":i?"":void 0,"aria-current":p?"page":void 0,title:e.displayTitle,onClick:l},t(pe,{indicator:u.indicator,rowStatus:u.rowStatus}),t("span",{className:"threadpalette-thread-title"},t(re,{threadId:e.id})),r&&t("small",{className:"threadpalette-thread-project"},r)),t(oe,{thread:e,trigger:De})))}function Le({project:e,open:r,toggle:n,newThread:i,appearance:l,ready:x,save:s}){let[u,b]=w(!1),p="Edit appearance for "+e.name;return t("div",{className:"threadpalette-project-heading"},t("button",{type:"button",className:"threadpalette-project-toggle","aria-expanded":r,onClick:n},t(P,{name:"ChevronRight",className:"threadpalette-chevron","aria-hidden":!0}),t("span",{className:"threadpalette-project-icon",style:{color:l.emoji?void 0:l.iconColor},"aria-hidden":!0},l.emoji||t(H,{name:l.icon||"Folder"})),t("span",{className:"threadpalette-project-name",title:e.name,style:{color:l.nameColor,fontWeight:l.bold?700:void 0}},e.name)),t("button",{type:"button",className:"threadpalette-project-action threadpalette-project-edit",title:p,"aria-label":p,"aria-haspopup":"dialog",disabled:!x,onClick:()=>b(!0)},t(P,{name:"Edit","aria-hidden":!0})),t("button",{type:"button",className:"threadpalette-project-action threadpalette-project-new","aria-label":"New thread in "+e.name,title:"New thread in "+e.name,onClick:i},t(P,{name:"Plus","aria-hidden":!0})),u&&t(Y,{project:e,initial:l,onSave:m=>s({projectId:e.id,settings:m}),onClose:()=>b(!1)}))}function ee({activeThreadId:e,onNavigate:r}){let{projects:n,threads:i,status:l}=M(),x=D(),s=Se(n),[u,b]=w(()=>new Set),p=new Map(n.map(a=>[a.id,a])),m=n.filter(a=>!a.isPersonal),f=i.filter(a=>!a.isArchived&&!a.isHidden).sort((a,g)=>g.createdAt-a.createdAt||a.id.localeCompare(g.id)),d=new Map;for(let a of f)d.has(a.projectId)||d.set(a.projectId,[]),d.get(a.projectId).push(a);function v(a){b(g=>{let y=new Set(g);return y.has(a)?y.delete(a):y.add(a),y})}let h=new Set;function _(a){let g=u.has(a.id),y=d.get(a.id)??[];return t("div",{key:a.id,className:"threadpalette-project","data-sidebar-project-id":a.id},t(Le,{appearance:s.values[a.id]??{},ready:s.ready,save:s.save,project:a,open:g,toggle:()=>v(a.id),newThread:()=>{x.toCompose({projectId:a.id,focusPrompt:!0}),r()}}),g&&t("div",{className:"threadpalette-project-contents"},y.map(j=>(h.add(j.id),t(Ce,{key:j.id,thread:j,activeThreadId:e,onNavigate:r,shortcutTarget:!0}))),!y.length&&l==="ready"&&t("div",{className:"threadpalette-general-label"},"No threads yet")))}return t("div",{className:"threadpalette-thread-list"},t("section",{"aria-label":"Projects"},t("h2",{className:"threadpalette-section-title"},"Projects"),s.error&&t("div",{role:"alert"},"Couldn't sync project appearance. ",t("button",{type:"button",onClick:s.retry},"Retry")),m.map(_)),t("section",{"aria-label":"All threads"},t("h2",{className:"threadpalette-section-title"},"All threads"),f.map(a=>t(Ce,{key:a.id,thread:a,activeThreadId:e,onNavigate:r,shortcutTarget:!h.has(a.id),projectName:p.get(a.projectId)?.name??"No project"})),!f.length&&t("div",{className:"threadpalette-general-label"},l==="ready"?"No threads yet":l==="loading"?"Loading\u2026":"Couldn't load threads.")))}function Fe(){let{threads:e}=M(),{threadId:r}=B(),n=e.filter(l=>l.isUnread&&l.id!==r).map(l=>`[data-sidebar-thread-id="${CSS.escape(l.id)}"]`);if(n.length===0)return null;let i=`
    [data-sidebar-rename-row][class~="group/thread-row"]:has(a:is(${n.join(",")})) {
      background-image: linear-gradient(to right,
        var(--timeline-accent) 3px,
        color-mix(in srgb, var(--timeline-accent) 13%, transparent) 3px
      );
      & .bb-thread-title { font-weight: 650; }
    }
  `;return t("style",{"data-threadpalette-unread":""},i)}function Te(e){e.slots.experimental_appOverlay({id:"unread-rows",component:Fe})}var te=globalThis.__bbPluginRuntime;if(te==null||te.sonner==null)throw new Error('Cannot load "sonner": this bundle must be loaded by the BB app, which provides the shared plugin runtime (globalThis.__bbPluginRuntime).');var K=te.sonner,dn="default"in K?K.default:K,{Toaster:cn,toast:k,useSonner:hn}=K;function Q(){let e=navigator.userAgent;return/iPhone/.test(e)&&/Safari\//.test(e)&&!/CriOS|FxiOS|EdgiOS|OPiOS|bbDesktop/.test(e)&&window.Notification?.permission!=="granted"}var Re="threadpalette-background-chat-",Ee=e=>Re+e;function ze(){let{threadId:e}=B(),r=D(),n=E({threadId:e,navigate:r});return z(()=>{n.current={threadId:e,navigate:r},e&&Q()&&k.dismiss(Ee(e))},[e,r]),F(()=>{if(!Q())return;let i,l,x=1e3;function s(m){if(document.visibilityState!=="visible"||!Q())return;let f;try{f=JSON.parse(m.data)}catch{return}if(f?.type!=="plugin-signal"||f.pluginId!=="push-notifications")return;let d=f.payload;if(typeof d?.threadId!="string")return;let v=Ee(d.threadId);f.channel==="notification-dismiss"?k.dismiss(v):f.channel==="notification"&&Array.isArray(d.channels)&&d.channels.includes("web")&&d.threadId!==n.current.threadId&&typeof d.title=="string"&&typeof d.body=="string"&&k.message(d.title,{id:v,description:d.body,action:{label:"Open chat",onClick:()=>n.current.navigate.toThread(d.threadId)}})}function u(){if(document.visibilityState!=="visible"||!Q()||i)return;let m=new URL("/ws",location.href);m.protocol=location.protocol==="https:"?"wss:":"ws:",i=new WebSocket(m),i.onmessage=s,i.onopen=()=>{x=1e3},i.onclose=()=>{i=void 0,l=setTimeout(u,x),x=Math.min(x*2,3e4)}}function b(){clearTimeout(l),i&&(i.onclose=i.onopen=i.onmessage=null,i.close(),i=void 0)}function p(){document.visibilityState==="visible"?u():b()}return document.addEventListener("visibilitychange",p),p(),()=>{document.removeEventListener("visibilitychange",p),b();for(let{id:m}of k.getToasts())typeof m=="string"&&m.startsWith(Re)&&k.dismiss(m)}},[]),null}function Pe(e){e.slots.experimental_appOverlay({id:"safari-notifications",component:ze})}var Sn=ne(e=>{e.slots.experimental_threadList({id:"projects",title:"Projects and threads",description:"Expandable projects followed by all visible threads, newest first.",component:ee}),e.contentScripts.register({id:"sidebar-and-composer",mount(){}}),Te(e),Pe(e)});export{Sn as default};
