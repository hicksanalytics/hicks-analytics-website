// Inject only into the candidate prepared from the approved public checkout.
(()=>{
'use strict'
if(location.hostname!=='hicksanalytics.com'||location.protocol!=='https:')return
const hub=!!document.getElementById('hub')
let quiet=false
try{quiet=!!JSON.parse(sessionStorage.getItem('ha004')||'{}').qa}catch{quiet=true}
const q=new URLSearchParams(location.search)
quiet=quiet||q.has('qa')||q.has('owner')||navigator.doNotTrack==='1'||navigator.globalPrivacyControl===true
let choice=''
try{choice=localStorage.getItem('ha_optional_analytics')||''}catch{quiet=true}
const allowed=new Set('homepage_viewed section_viewed demo_clicked demo_opened demo_section sample_reference_opened opportunity_saved opportunity_removed role_changed request_started request_reviewed request_copied email_app_clicked book_call_clicked meeting_booked product_clicked industry_demo_clicked solution_viewed guide_completed assessment_used scenario_changed custom_inquiry_clicked demo_interacted demo_completed pilot_interest inquiry_opened inquiry_reviewed draft_handoff draft_copied'.split(' '))
const steps=new Set('general header about services products mid10 work markets hero membership market home map contacts signals known priorities record saved finance equipment linen profile source performance assistant landscaping hvac restaurant propertymanagement dental legal top about contact fit assessment executive costs brief automation business data managed review pipeline'.split(' '))
function report(e){
 if(quiet||choice!=='yes'||!allowed.has(e?.name)||!steps.has(e.step)||!['home','hub'].includes(e.page)||!['linkedin','google','email','direct','other'].includes(e.channel))return
 const payload={step:e.step,channel:e.channel,page:e.page,release:'009'}
 window.posthog?.capture(e.name,payload)
 window.clarity?.('event',e.name)
}
if(!quiet&&choice==='yes'){
 // Load approved public tags on the homepage only. No vendors in the demo.
 const safeTags=[...q].every(([k,v])=>k==='utm_source'&&/^(linkedin|google|email)$/i.test(v)||k==='utm_medium'&&/^(organic|social|email|organic_social|cpc)$/i.test(v)||k==='utm_content'&&/^l0[1-9]$/.test(v))
 if(!hub&&safeTags&&!(document.referrer||'').includes('?')){
 
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog && window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}p||((p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",p.onerror=function(){p=null},(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r));var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="vu fu pu gu bu init Hu zu qu ju Gu Xl Bu Qu Du eh ih nh sh rh oh capture getExtension Uu cu hh calculateEventProperties uh register register_once register_for_session unregister unregister_for_session gh Nu dh getFeatureFlag getFeatureFlagPayload getFeatureFlagResult getAllFeatureFlags isFeatureEnabled reloadFeatureFlags updateFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys renderSurvey displaySurvey cancelPendingSurvey canRenderSurvey canRenderSurveyAsync mh identify setPersonProperties unsetPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset yh shutdown setIdentity clearIdentity get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException addExceptionStep captureLog startExceptionAutocapture stopExceptionAutocapture loadToolbar get_property getSessionProperty fh Xu createPersonProfile setInternalOrTestUser ph wu opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing get_explicit_consent_status is_capturing clear_opt_in_out_capturing Ju debug Yl Os getPageViewId captureTraceFeedback captureTraceMetric Ru".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

    posthog.init('phc_kVeFj6ga45XGHK4roKxQU2sPeeq42tZvb9QN4PNzYtpe', {
  api_host: 'https://us.i.posthog.com',
  defaults: '2026-05-30',
  autocapture:false, capture_pageview:false, capture_pageleave:false, disable_session_recording:true, person_profiles: 'identified_only',
  session_recording: {
    maskAllInputs: true
  }
});
  

    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "ylcgx387rv");
  
 }
}
if(!hub){
const pref=document.createElement('button')
pref.textContent='Analytics preferences'
pref.style.cssText='background:none;border:0;color:inherit;text-decoration:underline;font:inherit;cursor:pointer'
document.querySelector('footer').append(pref)
const panel=document.createElement('dialog')
panel.innerHTML='<h2>Analytics preferences</h2><p>Optional PostHog analytics and Microsoft Clarity session replay help us understand how visitors use the homepage. They stay off until you agree. The demo sends no events directly to either service.</p><p><a href="/privacy">Privacy policy</a></p><button>Keep off</button> <button>Allow optional analytics</button> <button>Close</button>'
document.body.append(panel)
pref.onclick=()=>{if(panel.open)panel.close();panel.className='';panel.showModal()}
const buttons=panel.querySelectorAll('button')
buttons[2].onclick=()=>panel.close()
for(let i=0;i<2;i++)buttons[i].onclick=()=>{try{localStorage.setItem('ha_optional_analytics',i?'yes':'no');if(!i)sessionStorage.removeItem('ha004');location.reload()}catch{panel.close()}}
if(!quiet&&!choice){panel.className='optionalNotice';panel.show()}
}
let slot=null,reported=false
window.addEventListener('ha:event',event=>{
 const e=event.detail
 if(e.name==='book_call_clicked'){slot=e;reported=false}
 report(e)
})
if(!hub&&window.posthog&&!quiet&&choice==='yes'){
 // Return visits can deliver a small, bounded queue of demo counts. Never forward input.
 try{let s=JSON.parse(sessionStorage.getItem('ha004')||'{}')
 ;(s.pending||[]).filter(e=>e.page==='hub').forEach(report)
 s.pending=[];sessionStorage.setItem('ha004',JSON.stringify(s))}catch{}
}
if(hub)return
document.addEventListener('click',event=>{
 const link=event.target.closest('a')
 if(!link||link.href!=='https://calendly.com/hicksanalytics/30min'||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||typeof window.Calendly?.initPopupWidget!=='function')return
 try{window.Calendly.initPopupWidget({url:link.href});event.preventDefault()}catch{}
})
window.addEventListener('message',event=>{
 if(!slot||reported||event.origin!=='https://calendly.com'||event.data?.event!=='calendly.event_scheduled')return
 const frame=document.querySelector('iframe[src^="https://calendly.com/hicksanalytics/30min"]')
 if(!frame?.contentWindow||frame.contentWindow!==event.source)return
 reported=true;report({...slot,name:'meeting_booked'})
})
})()
