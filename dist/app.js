var z=globalThis.__bbPluginRuntime;if(z==null||z.pluginSdkApp==null)throw new Error('Cannot load "@get-bb/plugin-sdk/app": this bundle must be loaded by the BB app, which provides the shared plugin runtime (globalThis.__bbPluginRuntime).');var k=z.pluginSdkApp,Se="default"in k?k.default:k,{Markdown:Te,ThreadChat:Ce,ThreadTitle:Q,UrlLink:je,definePluginApp:q,experimental_BranchPicker:Ee,experimental_CollapsibleStackCard:ke,experimental_ComposerRoot:Re,experimental_DetailRow:Pe,experimental_Diff:Ie,experimental_FailedVoiceRecordings:Ne,experimental_FileLink:Ae,experimental_FilePreview:Me,experimental_Icon:S,experimental_ImageLightbox:Be,experimental_InfoList:Oe,experimental_InfoListRow:Le,experimental_InfoSection:De,experimental_MESSAGE_ACTION_GROUPS:Fe,experimental_NewThreadComposer:ze,experimental_PanelTabIcon:Ue,experimental_PermissionModePicker:Ve,experimental_PluginIcon:Ge,experimental_PluginRpcCallError:He,experimental_PromptMentionIcon:Ke,experimental_ProviderIcon:We,experimental_ProviderModelPicker:$e,experimental_ShortcutHint:Qe,experimental_SidebarNavigationIcon:qe,experimental_SourceCode:Je,experimental_THREAD_ACTION_GROUPS:Xe,experimental_THREAD_CONTEXT_SEGMENT_GROUPS:Ze,experimental_THREAD_INFO_ROW_GROUPS:Ye,experimental_THREAD_INFO_SECTION_GROUPS:et,experimental_ThreadActionsContextMenu:J,experimental_ThreadActionsMenu:X,experimental_ThreadContextCardRow:tt,experimental_ThreadInfo:at,experimental_ThreadRowMetadata:rt,experimental_ThreadStatusGlyph:Z,experimental_ThreadTitleText:it,experimental_VoiceInputButton:nt,experimental_VoiceInputTextarea:ot,experimental_VoiceRecordingBar:pt,experimental_appendQuoteToDraft:lt,experimental_copyToClipboard:dt,experimental_describePromptMention:st,experimental_getApplicationLinkApprovals:ct,experimental_hasServers:ht,experimental_lazy:ut,experimental_matchesShortcutKey:mt,experimental_parseMcpElicitation:xt,experimental_promptMentionClipboardAttributes:gt,experimental_readPromptMentionClipboard:bt,experimental_resolveThreadStatus:Y,experimental_revokeApplicationLinkApproval:ft,experimental_saveFile:vt,experimental_searchPickerOptions:_t,experimental_showErrorToast:wt,experimental_sliceUtf16Head:yt,experimental_threadDisplayTitle:St,experimental_useActiveComposer:Tt,experimental_useAppPanel:Ct,experimental_useArchiveEnvironmentThreads:jt,experimental_useBranches:Et,experimental_useCanOpenFileExternally:kt,experimental_useCheckoutState:Rt,experimental_useCodeTheme:Pt,experimental_useCommandShortcut:It,experimental_useComposerCommandSearch:Nt,experimental_useComposerContributions:At,experimental_useComposerMentionSearch:Mt,experimental_useComposerRenderer:Bt,experimental_useConversationOutline:Ot,experimental_useEnvironment:Lt,experimental_useExperiment:Dt,experimental_useFixedTabTarget:Ft,experimental_usePanelTabs:zt,experimental_usePluginId:Ut,experimental_useProviders:Vt,experimental_useQuestionFormHost:Gt,experimental_useRpcKeyedQuery:Ht,experimental_useRpcMutation:Kt,experimental_useRpcQuery:Wt,experimental_useRpcRefresh:$t,experimental_useServers:Qt,experimental_useSidebarNavigation:qt,experimental_useSidebarNavigationSplit:Jt,experimental_useSidebarThreadActions:Xt,experimental_useSidebarThreadSplit:ee,experimental_useSidebarThreads:R,experimental_useTabVisible:Zt,experimental_useThread:Yt,experimental_useThreadActionRegistrations:ea,experimental_useThreadActions:ta,experimental_useThreadExtensionState:aa,experimental_useThreadRequests:ra,experimental_useThreadStorageFiles:ia,experimental_useThreadTitleDisplayText:na,experimental_useTimelineViewport:oa,experimental_validateMcpFormContent:pa,useBbContext:P,useBbNavigate:I,useComposer:la,useComposerView:da,useComposers:sa,useEnvironmentProviders:ca,useRealtime:ha,useRealtimeConnectionState:ua,useRpc:ma,useSdk:xa,useSettings:ga,useSidebarSplitLayout:ba,useSidebarThreadDraft:te,useSidebarThreadDraftIds:fa,useSidebarThreadRowStatus:ae,useSidebarThreadRowStatuses:va,useSidebarThreadShortcut:_a,experimental_useSidebarThreadPullRequest:wa,experimental_useThreadContextKind:ya}=k;var U=globalThis.__bbPluginRuntime;if(U==null||U.react==null)throw new Error('Cannot load "react": this bundle must be loaded by the BB app, which provides the shared plugin runtime (globalThis.__bbPluginRuntime).');var N=U.react,ka="default"in N?N.default:N,{Activity:Ra,Children:Pa,Component:Ia,Fragment:Na,Profiler:Aa,PureComponent:Ma,StrictMode:Ba,Suspense:Oa,ViewTransition:La,act:Da,addTransitionType:Fa,cache:za,cacheSignal:Ua,captureOwnerStack:Va,cloneElement:Ga,createContext:Ha,createElement:e,createRef:Ka,forwardRef:Wa,isValidElement:$a,lazy:Qa,memo:qa,startTransition:Ja,unstable_useCacheRefresh:Xa,use:Za,useActionState:Ya,useCallback:er,useContext:tr,useDebugValue:ar,useDeferredValue:rr,useEffect:A,useEffectEvent:ir,useId:re,useImperativeHandle:nr,useInsertionEffect:or,useLayoutEffect:M,useMemo:pr,useOptimistic:lr,useReducer:dr,useRef:j,useState:w,useSyncExternalStore:sr,useTransition:cr,version:hr}=N;var V=globalThis.__bbPluginRuntime;if(V==null||V.reactDom==null)throw new Error('Cannot load "react-dom": this bundle must be loaded by the BB app, which provides the shared plugin runtime (globalThis.__bbPluginRuntime).');var B=V.reactDom,mr="default"in B?B.default:B,{browser:xr,createPortal:ie,flushSync:gr,preconnect:br,prefetchDNS:fr,preinit:vr,preinitModule:_r,preload:wr,preloadModule:yr,requestFormReset:Sr,unstable_batchedUpdates:Tr,useFormState:Cr,useFormStatus:jr,version:Er}=B;var ne=`dialog.threadpalette-appearance {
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
.threadpalette-appearance-line label { flex: 1; justify-content: space-between; }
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
`;var G=new Map([["Folder","\u041F\u0430\u043F\u043A\u0430"],["FileText","\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442"],["Code","\u041A\u043E\u0434"],["Bot","\u0420\u043E\u0431\u043E\u0442"],["Rocket","\u0420\u0430\u043A\u0435\u0442\u0430"],["Zap","\u041C\u043E\u043B\u043D\u0438\u044F"],["Server","\u0421\u0435\u0440\u0432\u0435\u0440"],["Smartphone","\u0422\u0435\u043B\u0435\u0444\u043E\u043D"]]);function O({name:t,...r}){return t!=="Rocket"&&t!=="Server"?e(S,{name:t,...r}):e("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",focusable:!1,...r},t==="Rocket"?e("g",null,e("path",{d:"M8 14c2-6 7-11 13-11 0 6-5 11-11 13zm0 0-4-1 3-4 4-.5M10 16l1 4 4-3 .5-4M7 17c-2 0-3 2-3 4 2 0 4-1 4-3"}),e("circle",{cx:16.5,cy:7.5,r:1.5})):e("g",null,e("rect",{x:3,y:3,width:18,height:7,rx:2}),e("rect",{x:3,y:14,width:18,height:7,rx:2}),e("path",{d:"M7 6.5h.01M7 17.5h.01M12 6.5h5M12 17.5h5"})))}var ge=["\u{1F600}","\u{1F60A}","\u{1F60E}","\u{1F916}","\u{1F680}","\u{1F50E}","\u270D\uFE0F","\u{1F4CA}","\u{1F4BC}","\u{1F30E}","\u{1F3E1}","\u{1F3AF}","\u{1F3A8}","\u{1F4DA}","\u{1F9E9}","\u2B50"],be=new RegExp("^(?:\\p{RGI_Emoji}|\\p{Extended_Pictographic})$","v");function H(t){return typeof t=="string"&&be.test(t)}function oe(t,r,p,n){return e("button",{key:t,type:"button",title:t,"aria-label":t,"aria-pressed":p,onClick:n},r)}function pe(t,r,p){return e("div",{className:"threadpalette-appearance-line"},e("label",null,t,e("input",{type:"color",value:r||"#808080",onChange:n=>p(n.target.value)})),e("button",{type:"button",disabled:!r,"aria-label":t+" \u043F\u043E \u0442\u0435\u043C\u0435",onClick:()=>p(void 0)},"\u0426\u0432\u0435\u0442 \u0442\u0435\u043C\u044B"))}function K({project:t,initial:r,onSave:p,onClose:n}){let l=j(null),c=j({}),h=re(),[o,b]=w(r||{}),[x,m]=w(r?.emoji?"emoji":"icon"),[d,u]=w(""),f=(o.emoji||"").trim(),y=x==="emoji",a=!y||H(f),g=i=>b(s=>({...s,...i}));M(()=>{let i=l.current,s=window.visualViewport;function _(){!s||s.scale!==1||(i.style.setProperty("--threadpalette-visible-height",s.height+"px"),i.style.setProperty("--threadpalette-visible-top",s.offsetTop+"px"))}return _(),s?.addEventListener("resize",_),s?.addEventListener("scroll",_),i.showModal(),()=>{i.close(),s?.removeEventListener("resize",_),s?.removeEventListener("scroll",_)}},[]);function v(i,s){let _=i===x;function me(E){let C;switch(E.key){case"ArrowLeft":case"ArrowRight":C=i==="icon"?"emoji":"icon";break;case"Home":C="icon";break;case"End":C="emoji";break;default:return}E.preventDefault(),m(C),c.current[C].focus()}return e("button",{type:"button",role:"tab",id:h+"-"+i,tabIndex:_?0:-1,"aria-selected":_,"aria-controls":h+"-"+i+"-panel",ref:E=>{c.current[i]=E},onClick:()=>m(i),onKeyDown:me},s)}function T(i){if(i.preventDefault(),!!a)try{let s={};y?s.emoji=f:o.icon&&(s.icon=o.icon),o.iconColor&&(s.iconColor=o.iconColor),o.nameColor&&(s.nameColor=o.nameColor),o.bold&&(s.bold=!0),p(s)}catch{u("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.")}}let ue=e("dialog",{ref:l,className:"threadpalette-appearance","aria-labelledby":h+"-title","data-bb-plugin":"threadpalette","data-bb-plugin-root":"",onCancel:i=>{i.preventDefault(),n()}},e("style",null,ne),e("form",{onSubmit:T},e("header",null,e("h2",{id:h+"-title"},"\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u0430"),e("div",{className:"threadpalette-appearance-preview",role:"group","aria-label":"\u041F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440"},y?e("span",{className:"threadpalette-appearance-emoji","aria-hidden":!0},a?f:""):e("span",{className:"threadpalette-project-icon",style:{color:o.iconColor}},e(O,{name:o.icon||"Folder","aria-hidden":!0})),e("span",{style:{color:o.nameColor,fontWeight:o.bold?700:550}},t.name))),e("div",{className:"threadpalette-appearance-body"},e("div",{role:"tablist","aria-label":"\u0422\u0438\u043F \u0437\u043D\u0430\u0447\u043A\u0430",className:"threadpalette-appearance-tabs"},v("icon","\u0418\u043A\u043E\u043D\u043A\u0430"),v("emoji","\u042D\u043C\u043E\u0434\u0437\u0438")),e("div",{role:"tabpanel",id:h+"-icon-panel","aria-labelledby":h+"-icon",hidden:y},e("div",{className:"threadpalette-appearance-grid",role:"group","aria-label":"\u0412\u044B\u0431\u043E\u0440 \u0438\u043A\u043E\u043D\u043A\u0438"},[...G].map(([i,s])=>oe(s,e(O,{name:i,"aria-hidden":!0}),(o.icon||"Folder")===i,()=>g({icon:i})))),pe("\u0426\u0432\u0435\u0442 \u0438\u043A\u043E\u043D\u043A\u0438",o.iconColor,i=>g({iconColor:i}))),e("div",{role:"tabpanel",id:h+"-emoji-panel","aria-labelledby":h+"-emoji",hidden:!y},e("div",{className:"threadpalette-appearance-grid",role:"group","aria-label":"\u0412\u044B\u0431\u043E\u0440 \u044D\u043C\u043E\u0434\u0437\u0438"},ge.map(i=>oe(i,i,i===f,()=>g({emoji:i})))),e("label",{className:"threadpalette-appearance-custom"},"\u0421\u0432\u043E\u0439 \u044D\u043C\u043E\u0434\u0437\u0438",e("input",{type:"text",value:o.emoji||"",placeholder:"\u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u044D\u043C\u043E\u0434\u0437\u0438",autoComplete:"off","aria-describedby":h+"-emoji-hint","aria-invalid":!!(f&&!a),onChange:i=>g({emoji:i.target.value})})),e("small",{id:h+"-emoji-hint"},f&&!a?"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043E\u0434\u0438\u043D \u044D\u043C\u043E\u0434\u0437\u0438.":"\u041C\u043E\u0436\u043D\u043E \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u044D\u043C\u043E\u0434\u0437\u0438 \u0441 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B.")),pe("\u0426\u0432\u0435\u0442 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F",o.nameColor,i=>g({nameColor:i})),e("label",{className:"threadpalette-appearance-bold"},e("input",{type:"checkbox",checked:!!o.bold,onChange:i=>g({bold:i.target.checked})}),"\u0416\u0438\u0440\u043D\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435")),e("footer",null,d&&e("p",{role:"alert"},d),e("div",{className:"threadpalette-appearance-actions"},e("button",{type:"button",onClick:()=>{b({}),m("icon"),u("")}},"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C"),e("button",{type:"button",onClick:n},"\u041E\u0442\u043C\u0435\u043D\u0430"),e("button",{type:"submit",disabled:!a},"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C")))));return ie(ue,document.body)}function fe(t){return e("button",{...t,type:"button",className:"threadpalette-thread-menu","aria-label":"\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441 \u0442\u0440\u0435\u0434\u043E\u043C"},"\u22EF")}function le({thread:t,projectName:r,activeThreadId:p,shortcutTarget:n,onNavigate:l}){let{hasUnsubmittedDraft:c}=te(t.id),h=ae(t.id),o=Y({thread:t,hiddenThreads:[],hasUnsubmittedDraft:c,rowStatus:h}),{splitProps:b}=ee(t.id),x=t.id===p;return e(J,{thread:t},e("div",{className:"threadpalette-thread-row","data-threadpalette-unread":t.isUnread&&!x,"data-threadpalette-active":x},e("a",{...b,href:t.href,className:"threadpalette-thread-link","data-sidebar-thread-id":t.id,"data-sidebar-thread-shortcut-target":n?"":void 0,"aria-current":x?"page":void 0,title:t.displayTitle,onClick:l},e(Z,{indicator:o.indicator,rowStatus:o.rowStatus}),e("span",{className:"threadpalette-thread-title"},e(Q,{threadId:t.id})),r&&e("small",{className:"threadpalette-thread-project"},r)),e(X,{thread:t,trigger:fe})))}var ve=t=>"threadpalette.project-appearance."+t;function de(t){try{let r=JSON.parse(localStorage.getItem(t));if(!r||typeof r!="object")return{};let p={};G.has(r.icon)&&(p.icon=r.icon),typeof r.emoji=="string"&&H(r.emoji)&&(p.emoji=r.emoji);for(let n of["iconColor","nameColor"])typeof r[n]=="string"&&/^#[0-9a-f]{6}$/i.test(r[n])&&(p[n]=r[n]);return r.bold===!0&&(p.bold=!0),p}catch{return{}}}function _e({project:t,open:r,toggle:p,newThread:n}){let l=ve(t.id),[c,h]=w(()=>de(l)),[o,b]=w(!1);A(()=>{let d=u=>{(u.key===l||u.key===null)&&h(de(l))};return window.addEventListener("storage",d),()=>window.removeEventListener("storage",d)},[l]);function x(d){Object.keys(d).length?localStorage.setItem(l,JSON.stringify(d)):localStorage.removeItem(l),h(d),b(!1)}let m="\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 "+t.name;return e("div",{className:"threadpalette-project-heading"},e("button",{type:"button",className:"threadpalette-project-toggle","aria-expanded":r,onClick:p},e(S,{name:"ChevronRight",className:"threadpalette-chevron","aria-hidden":!0}),e("span",{className:"threadpalette-project-icon",style:{color:c.emoji?void 0:c.iconColor},"aria-hidden":!0},c.emoji||e(O,{name:c.icon||"Folder"})),e("span",{className:"threadpalette-project-name",title:t.name,style:{color:c.nameColor,fontWeight:c.bold?700:void 0}},t.name)),e("button",{type:"button",className:"threadpalette-project-action threadpalette-project-edit",title:m,"aria-label":m,"aria-haspopup":"dialog",onClick:()=>b(!0)},e(S,{name:"Edit","aria-hidden":!0})),e("button",{type:"button",className:"threadpalette-project-action threadpalette-project-new","aria-label":"\u041D\u043E\u0432\u044B\u0439 \u0442\u0440\u0435\u0434 \u0432 "+t.name,title:"\u041D\u043E\u0432\u044B\u0439 \u0442\u0440\u0435\u0434 \u0432 "+t.name,onClick:n},e(S,{name:"Plus","aria-hidden":!0})),o&&e(K,{project:t,initial:c,onSave:x,onClose:()=>b(!1)}))}function W({activeThreadId:t,onNavigate:r}){let{projects:p,threads:n,status:l}=R(),c=I(),[h,o]=w(()=>new Set),b=new Map(p.map(a=>[a.id,a])),x=p.filter(a=>!a.isPersonal),m=n.filter(a=>!a.isArchived&&!a.isHidden).sort((a,g)=>g.createdAt-a.createdAt||a.id.localeCompare(g.id)),d=new Map;for(let a of m)d.has(a.projectId)||d.set(a.projectId,[]),d.get(a.projectId).push(a);function u(a){o(g=>{let v=new Set(g);return v.has(a)?v.delete(a):v.add(a),v})}let f=new Set;function y(a){let g=h.has(a.id),v=d.get(a.id)??[];return e("div",{key:a.id,className:"threadpalette-project","data-sidebar-project-id":a.id},e(_e,{project:a,open:g,toggle:()=>u(a.id),newThread:()=>{c.toCompose({projectId:a.id,focusPrompt:!0}),r()}}),g&&e("div",{className:"threadpalette-project-contents"},v.map(T=>(f.add(T.id),e(le,{key:T.id,thread:T,activeThreadId:t,onNavigate:r,shortcutTarget:!0}))),!v.length&&l==="ready"&&e("div",{className:"threadpalette-general-label"},"\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0442\u0440\u0435\u0434\u043E\u0432")))}return e("div",{className:"threadpalette-thread-list"},e("section",{"aria-label":"Projects"},e("h2",{className:"threadpalette-section-title"},"Projects"),x.map(y)),e("section",{"aria-label":"\u0412\u0441\u0435 \u0442\u0440\u0435\u0434\u044B"},e("h2",{className:"threadpalette-section-title"},"\u0412\u0441\u0435 \u0442\u0440\u0435\u0434\u044B"),m.map(a=>e(le,{key:a.id,thread:a,activeThreadId:t,onNavigate:r,shortcutTarget:!f.has(a.id),projectName:b.get(a.projectId)?.name??"\u0411\u0435\u0437 \u043F\u0440\u043E\u0435\u043A\u0442\u0430"})),!m.length&&e("div",{className:"threadpalette-general-label"},l==="ready"?"\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0442\u0440\u0435\u0434\u043E\u0432":l==="loading"?"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026":"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0442\u0440\u0435\u0434\u044B")))}function we(){let{threads:t}=R(),{threadId:r}=P(),p=t.filter(l=>l.isUnread&&l.id!==r).map(l=>`[data-sidebar-thread-id="${CSS.escape(l.id)}"]`);if(p.length===0)return null;let n=`
    [data-sidebar-rename-row][class~="group/thread-row"]:has(a:is(${p.join(",")})) {
      background-image: linear-gradient(to right,
        var(--timeline-accent) 3px,
        color-mix(in srgb, var(--timeline-accent) 13%, transparent) 3px
      );
      & .bb-thread-title { font-weight: 650; }
    }
  `;return e("style",{"data-threadpalette-unread":""},n)}function se(t){t.slots.experimental_appOverlay({id:"unread-rows",component:we})}var $=globalThis.__bbPluginRuntime;if($==null||$.sonner==null)throw new Error('Cannot load "sonner": this bundle must be loaded by the BB app, which provides the shared plugin runtime (globalThis.__bbPluginRuntime).');var L=$.sonner,Vr="default"in L?L.default:L,{Toaster:Gr,toast:D,useSonner:Hr}=L;function F(){let t=navigator.userAgent;return/iPhone/.test(t)&&/Safari\//.test(t)&&!/CriOS|FxiOS|EdgiOS|OPiOS|bbDesktop/.test(t)&&window.Notification?.permission!=="granted"}var ce=t=>`threadpalette-background-chat-${t}`;function ye(){let{threadId:t}=P(),r=I(),p=j({threadId:t,navigate:r});return M(()=>{p.current={threadId:t,navigate:r},t&&F()&&D.dismiss(ce(t))},[t,r]),A(()=>{if(!F())return;let n,l,c=1e3;function h(m){if(document.visibilityState!=="visible"||!F())return;let d;try{d=JSON.parse(m.data)}catch{return}if(d?.type!=="plugin-signal"||d.pluginId!=="push-notifications")return;let u=d.payload;if(typeof u?.threadId!="string")return;let f=ce(u.threadId);d.channel==="notification-dismiss"?D.dismiss(f):d.channel==="notification"&&Array.isArray(u.channels)&&u.channels.includes("web")&&u.threadId!==p.current.threadId&&typeof u.title=="string"&&typeof u.body=="string"&&D.message(u.title,{id:f,description:u.body,action:{label:"Open chat",onClick:()=>p.current.navigate.toThread(u.threadId)}})}function o(){if(document.visibilityState!=="visible"||!F()||n)return;let m=new URL("/ws",location.href);m.protocol=location.protocol==="https:"?"wss:":"ws:",n=new WebSocket(m),n.onmessage=h,n.onopen=()=>{c=1e3},n.onclose=()=>{n=void 0,l=setTimeout(o,c),c=Math.min(c*2,3e4)}}function b(){clearTimeout(l),n&&(n.onclose=n.onopen=n.onmessage=null,n.close(),n=void 0)}function x(){document.visibilityState==="visible"?o():b()}return document.addEventListener("visibilitychange",x),x(),()=>{document.removeEventListener("visibilitychange",x),b()}},[]),null}function he(t){t.slots.experimental_appOverlay({id:"safari-notifications",component:ye})}var ai=q(t=>{t.slots.experimental_threadList({id:"projects",title:"Projects and threads",description:"Expandable projects followed by all visible threads, newest first.",component:W}),t.contentScripts.register({id:"sidebar-and-composer",mount(){}}),se(t),he(t)});export{ai as default};
