(()=>{
'use strict'
const hub=!!document.getElementById('hub'), storageKey='ha004',local=location.hostname!=='hicksanalytics.com',params=new URLSearchParams(location.search)
let state={events:[],channel:'direct'}
try{state=JSON.parse(sessionStorage.getItem(storageKey))||state}catch{}
const channels=['linkedin','google','email','direct','other'],source=(params.get('utm_source')||'').toLowerCase()
if(params.has('qa')||params.has('owner'))state.qa=true
if(source)state.channel=channels.includes(source)?source:'other'
else if(document.referrer){try{let h=new URL(document.referrer).hostname;if(h!==location.hostname)state.channel=/(^|\.)linkedin\.com$/.test(h)?'linkedin':/(^|\.)google\.com$/.test(h)?'google':'other'}catch{}}
if(!channels.includes(state.channel))state.channel='other'
const emit=(name,step='general')=>{
const e={name,step,channel:state.channel,page:hub?'hub':'home'}
if(!local&&hub&&!state.qa){try{if(localStorage.getItem("ha_optional_analytics")==="yes"&&navigator.doNotTrack!=="1"&&!navigator.globalPrivacyControl)state.pending=[...(state.pending||[]),e].slice(-50)}catch{}}
state.events.push(local?{...e,time:Date.now()}:e);state.events=state.events.slice(-100)
try{sessionStorage.setItem(storageKey,JSON.stringify(state))}catch{}
if(!local&&!state.qa)window.dispatchEvent(new CustomEvent('ha:event',{detail:e}))
}
document.addEventListener('portfolio',e=>emit(e.detail.name,e.detail.step))
const dialog=document.createElement('dialog')
dialog.id='askDialog';dialog.setAttribute('aria-labelledby','askTitle');dialog.setAttribute('data-clarity-mask','true');dialog.className='ph-no-capture'
dialog.innerHTML=`<button class="close" type="button" aria-label="Close request">Close</button><div class="micro">HICKS ANALYTICS</div><h2 id="askTitle"></h2><form><p id="askIntro"></p><label>City and state<input required maxlength="75" name="place" autocomplete="off" placeholder="Franklin, TN"></label><label>Business or industry<input name="sector" required maxlength="80" placeholder="Commercial cleaning"></label><label>What would you like to track? (optional)<textarea name="goal" rows="2" maxlength="280" placeholder="New restaurants before their first service"></textarea></label><button class="primary" type="submit">Review request →</button><p class="minor">Your entries stay in this tab. You’ll review the message before opening your email app.</p></form><section hidden><p class="minor">To ben@hicksanalytics.com</p><div class="review"></div><div class="group"><button type="button" class="primary" id="compose">Open email app ↗</button><button type="button" id="copy">Copy text</button><button type="button" id="edit">Edit</button></div><p class="minor" role="status"></p></section>`
document.body.append(dialog)
const find=s=>dialog.querySelector(s),form=find('form'),review=find('section'),status=find('[role=status]'),place=form.elements.place,sector=form.elements.sector,goal=form.elements.goal
let kind,subject,body
function present(mode){
kind=mode
const market=mode==='market'
subject=market?'Market request':'Mid10 Intelligence Hub'
find('h2').textContent=market?'Suggest a market':'Request Mid10 access'
find('#askIntro').textContent=market?'Where would you like coverage? We use requests to evaluate new markets.':'Tell Ben what would make a Greater Nashville briefing useful for your business. He can discuss coverage and membership with you.'
form.hidden=false;review.hidden=true;dialog.showModal();place.focus();emit('request_started',kind)
}
find('.close').onclick=()=>dialog.close()
dialog.onclose=()=>{form.reset();body='';find('.review').textContent='';status.textContent=''}
form.onsubmit=e=>{
e.preventDefault()
for(const input of [place,sector])if(!input.value.trim()){input.setCustomValidity('Please enter a value.');input.reportValidity();return}
body=['Hi Ben,','',kind==='market'?'I’d like to suggest a new market for Mid10 Intelligence.':'I’d like to discuss access to Mid10 Intelligence Hub.','','Market — '+place.value.trim(),'Business — '+sector.value.trim(),goal.value.trim()?'I’d like to track '+goal.value.trim():''].join('\n').trim()
find('.review').textContent=body
status.textContent='Nothing has been sent. Send the draft in your email app, or copy the text into your own email.'
form.hidden=true;review.hidden=false;find('#compose').focus();emit('request_reviewed',kind)
}
form.oninput=e=>e.target.setCustomValidity('')
find('#edit').onclick=()=>{review.hidden=true;form.hidden=false;place.focus()}
find('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(body);status.textContent='Copied. Paste into an email to ben@hicksanalytics.com.';emit('request_copied',kind)}catch{status.textContent='Select the message above and copy it manually.'}}
find('#compose').onclick=()=>{if(!body||review.hidden)return;emit('email_app_clicked',kind);location.href='mailto:ben@hicksanalytics.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)}
document.addEventListener('click',e=>{
const a=e.target.closest('a'),button=e.target.closest('button')
if(a?.id==='pilotInterest')emit('pilot_interest','mid10')
if(a?.dataset.ask){e.preventDefault();present(a.dataset.ask);return}
if(a?.hostname==='calendly.com'){emit('book_call_clicked',a.closest('header')?'header':a.closest('#about')?'about':'services');return}
if(a&&!hub&&a.getAttribute('href')==='hub/')emit('demo_clicked',a.closest('.hero')?'hero':a.closest('#work')?'products':'markets')
if(a&&a.closest('.demos'))emit('industry_demo_clicked',a.hostname.split('.')[0].replace('demo',''))
if(a&&a.closest('.card')&&a.hostname!==location.hostname)emit('product_clicked',a.hostname==='hicksanalytics.com'?'performance':'assistant')
if(hub&&button?.id==='star')emit(button.getAttribute('aria-pressed')==='true'?'opportunity_saved':'opportunity_removed')
if(hub&&a?.href.includes('/evidence'))emit('sample_reference_opened',a.search==='?type=profile'?'profile':'source')
})
document.documentElement.classList.add("inquiryReady")
if(hub){
 const page=()=>emit('demo_section',(['home','map','market','contacts','signals','known','record','priorities','saved'].includes(location.hash.slice(1).split('/')[0])?location.hash.slice(1).split('/')[0]:'home'))
 window.addEventListener('hashchange',page);page()
 document.querySelector('#lens').addEventListener('change',e=>emit('role_changed',['finance','equipment','linen'][e.target.selectedIndex]))
}else if('IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){emit('section_viewed',e.target.id);io.unobserve(e.target)}},{threshold:.15})
 for(const id of ['work','services','mid10','about'])io.observe(document.getElementById(id))
}
emit(hub?'demo_opened':'homepage_viewed')
})()
