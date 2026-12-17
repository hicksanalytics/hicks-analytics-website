(()=>{
'use strict'
const routes={mid10:'market',executive:'business',costs:'finance',brief:'automation',pipeline:'data',review:'managed',assessment:'automation'}
const topics={
 general:['Help me choose','What decision would you like to make more confidently?','Describe the decision or report'],
 market:['Market intelligence','Which businesses and locations are you looking for?','New restaurants near Franklin'],
 business:['Business intelligence','Which metric or report needs attention?','Profit by project and branch'],
 finance:['Finance & workforce','Which cost or budget variance should we investigate?','Overtime by location'],
 automation:['AI & automation','Which recurring task takes the most time?','Reviewing invoices each week'],
 data:['Data engineering','Which systems or totals need to agree?','Sales exports and the ledger'],
 managed:['Managed analytics','What would you like reviewed regularly, and how often?','Weekly operating results']}
const dialog=document.createElement('dialog')
dialog.id='inquiry';dialog.className='ph-no-capture';dialog.setAttribute('data-clarity-mask','true');dialog.setAttribute('aria-labelledby','inquiryTitle')
dialog.innerHTML=`<button id="exitForm" type="button" aria-label="Close inquiry">✕</button>
<small>Hicks Analytics</small><h2 id="inquiryTitle">Tell us about your project</h2>
<p id="notice">Start with a brief description. Leave out private records and personal details.</p>
<form autocomplete="off"><label>Service<select name="service">${Object.entries(topics).map(([k,v])=>'<option value="'+k+'">'+v[0]+'</option>').join('')}</select></label>
<label><span id="promptText"></span><textarea rows="2" maxlength="180" required name="need"></textarea></label>
<label>How do you handle this today? <em>Optional</em><input name="tools" maxlength="90" placeholder="Tools, reports or manual steps"></label>
<label>What would make this worthwhile? <em>Optional</em><input name="win" maxlength="110" placeholder="Time saved, new opportunities or fewer errors"></label>
<div class="pair"><label>Timing<select name="when"><option>Exploring options</option><option>Within 30 days</option><option>Next quarter</option><option>Later this year</option></select></label>
<label>Budget status<select name="budget"><option>Prefer to discuss</option><option>Need an estimate</option><option>Budget approved</option><option>No budget yet</option></select></label></div>
<button type="submit" class="go">Review email →</button><p>Nothing is sent here. You decide whether to send the draft in your email app.</p></form>
<section hidden><p>To <strong>ben@hicksanalytics.com</strong></p><pre></pre>
<div class="buttons"><button class="go" id="sendDraft">Open email app ↗</button><button id="copyDraft">Copy draft</button><button id="revise">Edit</button></div>
<p role="status"></p></section>`
document.body.append(dialog)
let $=s=>dialog.querySelector(s),form=$('form'),fields=form.elements,review=$('section'),status=$('[role=status]'),body='',subject='',ref='',pilot=false
function log(name){
 document.dispatchEvent(new CustomEvent('portfolio',{detail:{name,step:fields.service.value}}))
}
function update(){
 const [,prompt,placeholder]=topics[fields.service.value]
 $('#promptText').textContent=prompt;fields.need.placeholder=placeholder;fields.need.setCustomValidity('')
}
fields.service.onchange=()=>{fields.need.value='';update()}
fields.need.oninput=()=>fields.need.setCustomValidity('')
function edit(){review.hidden=true;form.hidden=false;$('#notice').hidden=false;body='';$('pre').textContent='';dialog.scrollTop=0}
document.addEventListener('click',e=>{
 const target=e.target.closest('#custom,#interest,#pilotInterest,[data-inquire]')
 if(!target||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 e.preventDefault()
 let route=target.id==='pilotInterest'?'mid10':location.hash.slice(1)
 let key=routes[route]||route
 form.reset();fields.service.value=Object.hasOwn(topics,key)?key:'general'
 pilot=['interest','pilotInterest'].includes(target.id)
 $('#inquiryTitle').textContent=pilot?'Discuss a paid pilot':'Tell us about your project'
 ref=crypto.randomUUID().slice(0,8).toUpperCase()
 edit();update();dialog.showModal();dialog.scrollTop=0;log('inquiry_opened')
})
form.onsubmit=e=>{
 e.preventDefault()
 const value=k=>fields[k].value.trim()
 if(!value('need')){fields.need.setCustomValidity('Describe the decision or task first.');fields.need.reportValidity();return}
 const service=topics[value('service')]
 subject=(pilot?'Paid pilot':'Project inquiry')+' — '+service[0]+' [HA-'+ref+']'
 body=['Hi Ben,','',pilot?'Could we discuss scope, timing and a quote for a paid pilot?':'Could we discuss a project?',service[0],'',service[1],value('need'),'',value('tools')?'Current process — '+value('tools'):'',value('win')?'Success measure — '+value('win'):'','Timing — '+value('when'),'Budget — '+value('budget'),'','Reference HA-'+ref].join('\n').replace(/\n{3,}/g,'\n\n')
 $('pre').textContent=body;form.hidden=true;$('#notice').hidden=true;review.hidden=false
 status.textContent='Nothing sent yet. Send from your email app or copy the draft to your preferred mailbox.'
 $('#sendDraft').focus();dialog.scrollTop=0;log('inquiry_reviewed')
}
$('#revise').onclick=()=>{edit();fields.need.focus()}
$('#sendDraft').onclick=()=>{if(!body||review.hidden)return;log('draft_handoff');location.href='mailto:ben@hicksanalytics.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)}
$('#copyDraft').onclick=async()=>{try{await navigator.clipboard.writeText(body);status.textContent='Draft copied. Paste it into an email to ben@hicksanalytics.com.';log('draft_copied')}catch{status.textContent='Select the draft above and copy it manually.'}}
$('#exitForm').onclick=()=>dialog.close()
dialog.onclose=()=>{form.reset();edit();ref=subject=status.textContent=''}
window.addEventListener('pagehide',()=>{if(dialog.open)dialog.close();form.reset();edit()})
})()
