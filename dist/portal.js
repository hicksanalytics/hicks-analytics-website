(()=>{
'use strict'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const paths={
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',play:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M10 8l6 4-6 4z',user:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-2a6 5 0 0 1 6-5h4a6 5 0 0 1 6 5v2',compass:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M16 8l-2.5 5.5L8 16l2.5-5.5z',mail:'M2 5h20v14H2zM2 6l10 7L22 6',menu:'M2 5h20M2 12h20M2 19h20',search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',calendar:'M3 5h18v16H3zM7 3v4M17 3v4M3 10h18',
market:'M20 12a8.5 8.5 0 1 1-8-8M16 12a4 4 0 1 1-4-4M12 12l8-8m-4 4V4l4-3v4h3l-3 3z',
business:'M4 3v17h17M9 15v-5M14 15V5M19 15V8',
finance:'M3 18l6-7 4 4 8-10M14 5h7v7M3 22h18',
automation:'M10 3Q10 12 2 12Q10 12 10 21Q10 12 18 12Q10 12 10 3M19 2v6M16 5h6M19 17v4M17 19h4',
data:'M3 6a9 3.5 0 1 0 18 0A9 3.5 0 1 0 3 6M3 6v12a9 3.5 0 0 0 18 0V6M3 12a9 3.5 0 0 0 18 0',
managed:'M12 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M2 20v-2a5 4 0 0 1 5-4h3a5 4 0 0 1 5 4v2M16 5a3.5 3.5 0 0 1 0 7M18 14q4 0 4 6'}
const icon=k=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
const service=[
['market','Market intelligence','Find new customers','Track openings, expansions and sales opportunities in your market.','Intelligence products','Which businesses are worth approaching this week?','Mid10 tracks Greater Nashville restaurants and commercial changes. For another market, start with a custom research brief to assess available evidence.','Territory map and business directory|Prioritized prospects with sources and dates|Opening, closure and development watchlists','A supplier reviews new restaurants along an existing route and checks the opening timeline before making a call.','mid10','Explore Mid10','2460dc','e8f0ff'],
['business','Business intelligence','Understand performance','See revenue, operations and team performance in one dashboard.','Business performance','Why did sales grow while profit fell?','Bring sales, scheduling and cost records together in a Performance Hub built around the metrics your team uses.','Executive KPI dashboards and scorecards|Customer, sales and job profitability|Industry reporting in Qlik Sense or Power BI','A service company compares sales, labor and material costs across branches before changing its job estimates.','executive','Try executive overview','008875','def7f2'],
['finance','Finance & workforce','Improve profitability','Spot rising labor costs, budget gaps and low-margin work.','Business performance','Which costs should we investigate first?','Compare budget to actuals, reconcile payroll totals and identify items that need human review.','Overtime, staffing and labor mix analysis|Payroll, PTO and expense reconciliation|Budget variance and cost opportunity assessment','A manager checks whether overtime is concentrated in one branch before adjusting the schedule.','costs','Try the cost analysis','7245d6','f0eaff'],
['automation','AI & automation','Automate routine work','Turn recurring reports, documents and alerts into automated workflows.','AI & automation','Which manual task could we simplify safely?','Start with one repeatable process. Define approved data sources, test exceptions and leave important decisions with your team.','AI readiness and workflow assessment|Invoice extraction and knowledge assistants|Recurring reports, exception alerts and briefings','An operations lead gets a daily list of unusual costs and can trace each flag back to the underlying report.','brief','View a sample briefing','b55c10','fff0dd'],
['data','Data engineering','Connect your data','Bring spreadsheets, databases and business systems together.','Data & analytics consulting','Why do two reports show different totals?','Map sources and definitions, design a shared model and automate checks between raw records and dashboards.','SQL, Python and ETL/ELT pipelines|Warehouse design, dimensional modeling and KPI definitions|Data quality checks, refresh alerts and reporting modernization','A finance team reconciles invoice totals to its ledger before publishing a monthly margin dashboard.','pipeline','Reconcile sample data','147cad','dff4ff'],
['managed','Managed analytics','Get ongoing support','Work with an analytics partner for reporting, planning and training.','Data & analytics consulting','Who will keep reporting useful as we grow?','Agree on a recurring scope, delivery schedule and priorities with a fractional analytics partner.','Monthly executive reporting and business reviews|Dashboard maintenance and refresh monitoring|Analytics roadmaps, Qlik training and team coaching','A business owner reviews monthly results with an analyst and prioritizes one improvement for the next reporting cycle.','review','Try a reporting cycle','bf4572','ffeaf1']]
const tiles=(s,h,p)=>'<span class="tileicon" style="--accent:#'+s[11]+';--tint:#'+s[12]+'">'+icon(s[0])+'</span><span class="arr" aria-hidden="true">→</span><h3>'+h+'</h3><p>'+p+'</p>'
const names={pipeline:'Data reconciliation',review:'Managed reporting',top:'Overview',services:'Solutions',work:'Demo center',about:'About',contact:'Contact',mid10:'Mid10 Intelligence Hub',fit:'Find my solution',assessment:'AI readiness',executive:'Executive overview',costs:'Finance & workforce demo',brief:'Sample AI briefing'}
for(let [i,s] of service.entries()){
 const [id,label,title,desc,division,q,answer,list,example,demo,cta]=s
 names[id]=label
 $('#quick').insertAdjacentHTML('beforeend','<a href="#'+id+'" data-i="'+id+'">'+label+'</a>')
 $('#goals').insertAdjacentHTML('beforeend','<a href="#'+id+'">'+tiles(s,title,desc)+'</a>')
 $('#goal').add(new Option(title,id))
 $('#'+id).innerHTML='<a href="#services">← Solutions</a><h1>'+label+'</h1><p class="lead">'+answer+'</p><small>'+division+'</small><div class="panel"><h2>'+q+'</h2><p>'+example+'</p><div class="row"><a class="btn" href="#'+demo+'">'+cta+' →</a>'+(i===3?'<a href="#assessment">Check AI readiness →</a>':'<a href="#work">Browse all demos →</a>')+'</div></div><h2>What we can deliver</h2><div class="grid">'+list.split('|').map(x=>'<div class="panel"><b>'+x+'</b></div>').join('')+'</div>'+(i===3?'<p class="panel">Project examples &nbsp; <a href="https://github.com/hicksanalytics/ai-invoice-intelligence-agent">Invoice extraction ↗</a> · <a href="https://github.com/hicksanalytics/company-knowledge-rag-assistant">Knowledge assistant ↗</a></p>':'')
}
for(const division of new Set(service.map(s=>s[4])))$('#catalog').innerHTML+='<h2>'+division+'</h2>'+service.filter(s=>s[4]===division).map(s=>'<div class="groupbox"><div><h3>'+s[1]+'</h3><p>'+s[7].replaceAll('|',' · ')+'</p></div><a href="#'+s[0]+'">Explore service →</a></div>').join('')
all('[data-i]').forEach(a=>a.insertAdjacentHTML('afterbegin',icon(a.dataset.i)))
let entries=Object.entries(names).map(([key,label])=>[label,'#'+key,service.find(s=>s[0]===key)?.slice(2,9).join(' ')||''])
const descriptions=['Explore a fictional market map and prioritize new prospects.','Set a margin target and isolate underperforming branches.','Model an overtime change and check the effect on profit.','Investigate a budget alert and review a simulated AI recommendation.','Resolve a duplicate and match a missing branch to balance the ledger.','Review exceptions and prepare a management report.','Review job profitability and ask about performance.','Explore sample operations and collections. Streamlit may take a minute to wake.','Review crew productivity and job costs.','Check technician results and service revenue.','Compare billable time and collections.','Investigate vacancies and maintenance costs.','Review capacity and treatment scheduling.','Explore menu margins and labor costs.']
all('#work .grid a,#work .more a').forEach((a,i)=>{let t=a.textContent;if(a.host!==location.host)entries.push([t,a.href,descriptions[i]]);a.innerHTML=(i<6?illustrate(i):"")+tiles(service[[0,1,2,3,4,5,1,3][i]??(i%6)],t,descriptions[i])})
function results(){
 let q=$('#query').value.trim().toLowerCase().split(/\s+/)
 $('#matches').replaceChildren()
 for(let [name,url,info] of entries)if(q.every(word=>(name+' '+info).toLowerCase().includes(word))){
 let a=document.createElement('a');a.textContent=name+' →';a.href=url;a.onclick=()=>$('#lookup').close();$('#matches').append(a)}
 if(!$('#matches').children.length)$('#matches').innerHTML='No matching service. <a href="#contact" onclick="this.closest(\'dialog\').close()">Ask about a custom project →</a>'
}
$('#search').onclick=()=>{$('#query').value='';results();$('#lookup').showModal();$('#query').focus()}
$('#query').oninput=results
$('#query').onkeydown=e=>{if(e.key==='Enter')$('#matches a')?.click()}
window.matchMedia('(max-width:1000px)').addEventListener('change',()=>drawer(false))
function drawer(on){$('#rail').classList.toggle('open',on);$('#shade').hidden=!on;$('#menu').setAttribute('aria-expanded',String(on));$('#shell').inert=on;if(on)$('#rail a').focus()}
$('#menu').onclick=()=>drawer(true)
$('#shade').onclick=()=>drawer(false)
$('#rail').onclick=e=>{if(e.target.closest('a'))drawer(false)}
document.addEventListener('keydown',e=>{if(e.key==='Escape')drawer(false);if(e.key==='/'&&!$('dialog[open]')&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)){e.preventDefault();drawer(false);$('#search').click()}})
const track=(name,step)=>document.dispatchEvent(new CustomEvent('portfolio',{detail:{name,step}}))
function route(){
 let hash=location.hash.slice(1)
 let id=({main:'top',pilot:'assessment','ai-readiness-assessment':'assessment','ai-ready-data':'data','ai-ready-analytics':'automation','document-intelligence':'automation','watch-demo':'work'})[hash]||hash
 if(!Object.hasOwn(names,id))id='top'
 drawer(false)
 all('main>section').forEach(e=>e.hidden=e.id!==id)
 $('#crumb').textContent=names[id];document.title=names[id]+' | Hicks Analytics'
 let nav=({mid10:'market',assessment:'automation',pipeline:'work',review:'work',brief:'work',executive:'work',costs:'work'})[id]||id
 all('#rail a:not(.brand)').forEach(a=>{if(a.hash==='#'+nav)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 offer(id);$('#discuss').hidden=['top','about','contact'].includes(id)
 $('#custom').href='mailto:ben@hicksanalytics.com?subject='+encodeURIComponent('Custom project — '+names[id])+'&body='+encodeURIComponent('Hi Ben,\n\nI would like help with '+names[id].toLowerCase()+'.\n\nMy business goal is…\nMy current tools are…')
 window.scrollTo(0,0);$('#main').focus({preventScroll:true});track('solution_viewed',id)
 if(hash==='watch-demo')$('#watch-demo').scrollIntoView()
}
window.addEventListener('hashchange',route)
$('#guide').onchange=()=>$('#result').hidden=true
$('#guide').onsubmit=e=>{
 e.preventDefault()
 let s=service[$('#goal').selectedIndex],j=$('#source').selectedIndex,k=$('#help').selectedIndex
 let inputs=[s[0]==='market'?'Choose a target territory and check a sample prospect against your current list.':'Bring a sample export and one total to reconcile.','List the systems and the identifier they share. Start by checking which records can be matched.','Pick one trusted table and the metric you want to improve.','Define a territory and the event that would change your next decision.']
 let steps=['Start with a single decision and validate a prototype.','Agree on a reporting cadence, review process and support scope.','Explore a sample first, then check which features need custom setup.']
 $('#result').hidden=false;$('#result').innerHTML='<small>Suggested starting point</small><h2>'+s[1]+'</h2><p>'+inputs[j]+' '+steps[k]+'</p><div class="row"><a class="btn" href="#'+s[0]+'">Explore '+s[1]+' →</a><a href="#'+(k===1?'managed':k===2?(s[9]==='fit'?'work':s[9]):'contact')+'">'+['Discuss a project','Ongoing support','Explore an example'][k]+' →</a></div>'
 $('#result').focus();track('guide_completed',s[0])
}
let audit=['We have a repeatable task and a way to measure success.','We have permission to use the data in this workflow.','We can compare results with verified examples.','A named reviewer can catch errors before action is taken.']
$('#audit').innerHTML=audit.map(s=>'<label><input type="checkbox">'+s+'</label>').join('')
function evaluateFit(){
 let checks=all('#audit input').map(x=>x.checked),missing=checks[1]?checks.indexOf(false):1
 $('#next').innerHTML='<h2>'+checks.filter(Boolean).length+' of 4 foundations in place</h2><p>'+(['Time one routine task and define what an accurate result looks like.','Resolve data permissions first. Use fictional examples while access is uncertain.','Collect representative examples, including exceptions, and label the correct output.','Assign a reviewer and decide which actions require approval.'][missing]||'Consider a limited, human-reviewed pilot. Measure time saved and errors against the existing process.')+'</p>'
}
$('#audit').onchange=()=>{evaluateFit();track('assessment_used','assessment')};evaluateFit()
function illustrate(i){
 let shapes=[
 '<path d="M-5 63L92 12l100 65 112-58M22 0l55 90M160 0l-49 90M248 0l-43 90" stroke-width="9" opacity=".16"/><path d="M35 59L103 37 165 63 237 19" stroke-dasharray="4 4"/>'+[[35,59],[103,37],[165,63],[237,19]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="6" fill="white" stroke-width="4"/>').join(''),
 [25,40,30,47,37,55,64].map((h,j)=>'<rect x="'+(27+j*34)+'" y="'+(73-h)+'" width="21" height="'+h+'" fill="currentColor" opacity="'+(.3+j*.1)+'" rx="3"/>').join('')+'<path d="M14 36H266" stroke-dasharray="4 5"/>',
 '<circle cx="75" cy="43" r="27" stroke-width="11" opacity=".2"/><circle cx="75" cy="43" r="27" stroke-width="11" stroke-dasharray="116 200" transform="rotate(-90 75 43)"/><path d="M134 24h98M134 43h70M134 62h88" stroke-width="8" stroke-linecap="round"/>',
 '<path d="M20 62l34-15 31 8 23-24 37 15 34-7 24-24 30 24 27-5" stroke-width="3"/><circle cx="203" cy="15" r="12" fill="currentColor" opacity=".15"/><circle cx="203" cy="15" r="5" fill="white"/><path d="M203 21v52" stroke-dasharray="4 3"/>',
 '<path d="M55 22h32l32 21h53m-117 22h32l32-22M176 43h60"/><g fill="white"><rect x="24" y="10" width="40" height="24" rx="5"/><rect x="24" y="52" width="40" height="24" rx="5"/><rect x="120" y="28" width="44" height="30" rx="5"/><circle cx="234" cy="43" r="17"/></g><path d="M226 42l6 6 10-11" stroke-width="3"/>',
 '<path d="M78 22h151M78 44h129M78 66h105" opacity=".44" stroke-width="7" stroke-linecap="round"/><path d="M40 20l6 6 11-12M40 43l6 6 11-12" stroke-width="4"/><circle cx="49" cy="65" r="8"/>'
 ]
 return '<svg class="mini" aria-hidden="true" viewBox="0 0 280 86" fill="none" stroke="currentColor" stroke-width="2" style="color:#'+service[i][11]+';background:#'+service[i][12]+'">'+shapes[i]+'</svg>'
}
const current=()=>Object.hasOwn(names,location.hash.slice(1))?location.hash.slice(1):'top'
const resetLab=()=>({target:20,cut:25,topic:0,decision:'',dedup:false,mapped:false,weekly:true,checks:[false,false,false]})
let lab=resetLab()
function offer(id){
 let node=$('#pilotOffer')
 node.hidden=!['executive','costs','brief','pipeline','review','mid10'].includes(id)
 if(node.hidden)return
 let mail='mailto:ben@hicksanalytics.com?subject='+encodeURIComponent('Paid pilot inquiry — '+names[id])+'&body='+encodeURIComponent('Hi Ben,\n\nI explored '+names[id]+'. Could we discuss the scope and cost of a paid pilot?\n\nThe decision I want to improve is…\nToday we use…\nA useful outcome would be…')
 node.innerHTML='<div class="groupbox"><div><h3>Would this help your team?</h3><p>Ask Ben about scope, timing and a quote. Review your request before opening an email draft.</p></div><a id="interest" href="'+mail+'">Discuss a paid pilot →</a></div>'
}
const choice=(key,options,value)=>'<div class="row switch">'+options.map(([v,t])=>'<button data-lab="'+key+'" data-opt="'+v+'" aria-pressed="'+(value===v)+'">'+t+'</button>').join('')+'</div>'
const step=(title,body)=>'<div class="labpanel panel"><h2>'+title+'</h2>'+body+'</div>'
const compare=(rows)=>'<div class="matrix">'+rows.map(([a,b,c])=>'<div><strong>'+a+'</strong><span>'+b+'</span><b>'+c+'</b></div>').join('')+'</div>'
function economics(b){return b[1]-b[2]-b[3]-b[4]}
function laborModel(rows,cut){
 let ot=rows.reduce((a,b)=>a+b[3],0),saved=ot*cut/100/3
 return {saved,shifted:ot*cut/100}
}
function enhance(id,rows,profit,revenue,labor,gap,lead,diff){
 let content=''
 if(id==='executive'){
 let below=rows.filter(b=>economics(b)/b[1]*100<lab.target)
 content=step('Which branches need attention?', '<p>Choose a target operating margin to see where profit falls short.</p>'+choice('target',[15,20,25,30].map(x=>[x,x+'%']),lab.target)+compare(rows.map(b=>[b[0],(economics(b)/b[1]*100).toFixed(1)+'% margin',economics(b)<lab.target*b[1]/100?usd(b[1]*lab.target/100-economics(b))+' short':'On target']))+'<p class="note">'+(below.length?'Review '+new Intl.ListFormat('en-US').format(below.map(b=>b[0]))+'. The shortfall is the additional profit needed at unchanged revenue.':'Every selected branch meets this target.')+'</p><a href="#costs">Test a staffing change →</a>')
 }else if(id==='costs'){
 let model=laborModel(rows,lab.cut),delta=gap-model.saved
 content=step('What if you rescheduled overtime?', '<p>Shift a share of overtime hours to regular shifts at the same base rate. Assume overtime pays 1.5× and staffing capacity is available.</p>'+choice('cut',[0,25,50,75,100].map(x=>[x,x+'%']),lab.cut)+compare([['Labor',usd(labor)+' today',usd(labor-model.saved)+' modeled'],['Profit',usd(profit)+' today',usd(profit+model.saved)+' modeled'],['Labor budget','Modeled variance',usd(Math.abs(delta))+(delta>0?' over':delta<0?' under':' on target')]])+'<p class="note">'+usd(model.shifted)+' of overtime pay moves to regular rates. Estimated savings are '+usd(model.saved)+' for the month. Check shift coverage before acting.</p><a href="#brief">Review the original budget alert →</a>')
 }else{
 let questions=['Why this flag?','What should I check?','Show the math']
 let answer=[lead[0]+' ranks first when selected branches are sorted by labor cost minus budget. '+(diff<=0?'It is within budget, so no overspend alert is warranted.':'A variance alone cannot establish why costs changed.'),'Compare timecards with job dates, approved rate changes and rush orders. Check for a payroll cutoff difference before changing schedules.',lead[0]+' regular labor '+usd(lead[2])+' + overtime '+usd(lead[3])+' − budget '+usd(lead[5])+' = '+usd(diff)+'. These are original figures, excluding the staffing scenario.']
 content=step('Investigate the recommendation',choice('topic',questions.map((q,i)=>[i,q]),lab.topic)+'<p class="note">'+answer[lab.topic]+'</p><h3>Human review</h3><p>Choose how you would handle this sample. Nothing is sent.</p>'+choice('decision',[['verify','Request evidence'],['accept','Mark reviewed']],lab.decision)+(lab.decision?'<p role="status">'+(lab.decision==='verify'?'Held for supporting timecards and job records.':'Marked reviewed for this simulation. No schedule changes made.')+'</p>':''))
 }
 let el=$('#'+id)
 el.innerHTML=el.innerHTML.replace('<div class="panel"><h2>',content+'<div class="panel"><h2>')
}
function ledger(){
 let total=branches.reduce((a,b)=>a+b[1],0),amount=branches[2][1],imported=total+amount,net=imported-(lab.dedup?amount:0),missing=lab.mapped?0:net-branches[0][1]-branches[1][1]
 return {total,imported,net,missing,ready:missing===0&&net===total}
}
function extra(){
 const l=ledger()
 const intro=(k,desc)=>'<a href="#work">← Demo center</a><h1>'+names[k]+'</h1><p class="lead">Fictional service company · November 2026 · '+desc+'</p>'
 const toggle=(key,on,off)=>'<button class="btn outline" data-lab="'+key+'" aria-pressed="'+lab[key]+'">'+(lab[key]?off:on)+'</button>'
 $('#pipeline').innerHTML=intro('pipeline','Resolve two issues before sending revenue to the executive dashboard.')+
 '<div class="grid">'+[['Imported',usd(l.imported)],['After cleanup',usd(l.net)],['Unassigned',usd(l.missing)]].map(x=>'<div class="panel">'+x[0]+'<b class="stat">'+x[1]+'</b></div>').join('')+'</div>'+
 step('Inspect the source records','<p>The ledger expects '+usd(l.total)+'. Compare invoice IDs and branch codes from two exports.</p>'+compare([['INV-101 · Sales','North',usd(branches[0][1])],['INV-102 · Sales','Central',usd(branches[1][1])],['INV-103 · Sales',lab.mapped?'West':'W03',usd(branches[2][1])],['INV-103 · Import',lab.dedup?'Excluded':lab.mapped?'West':'W03',usd(branches[2][1])]])+'<p>INV-103 appears twice. The branch directory lists W03 as West.</p><div class="row">'+toggle('dedup','Exclude duplicate','Restore duplicate')+toggle('mapped','Map W03 to West','Undo branch mapping')+'</div>')+
 step(l.ready?'Reconciled · ready for reporting':'Reporting on hold','<p role="status">'+(l.ready?'Three unique invoices match the ledger. The executive view uses these same branch totals.':'Ledger difference '+usd(l.net-l.total)+' · Unassigned revenue '+usd(l.missing)+'. Both checks must reach zero.')+'</p>'+(l.ready?'<a href="#executive" id="openClean">Open reconciled dashboard →</a>':''))
 let done=lab.checks.filter(Boolean).length,weekly=lab.weekly
 let jobs=weekly?['Validate the latest revenue import','Investigate North’s labor variance','Prepare a staffing question for operations']:['Tie branch revenue to the ledger','Review budget exceptions with finance','Summarize margin and next month’s priorities']
 let total=branches.reduce((a,b)=>a+b[1],0),profit=branches.reduce((a,b)=>a+economics(b),0)
 $('#review').innerHTML=intro('review','Act as the owner reviewing a reporting cycle. No reports are scheduled or emailed.')+
 step('Choose your review cadence',choice('weekly',[[1,'Weekly check-in'],[0,'Monthly close']],Number(weekly))+'<p>'+(weekly?'Operations leads review month-to-date exceptions at the last weekly check-in.':'Finance and leadership review the completed month and plan next steps.')+'</p>'+
 jobs.map((j,i)=>'<label class="task"><input type="checkbox" data-lab="task" data-opt="'+i+'" '+(lab.checks[i]?'checked':'')+'>'+j+'</label>').join('')+
 '<progress value="'+done+'" max="3"></progress><p role="status">'+done+' of 3 review steps confirmed.</p>')+
 step(done===3?'Management brief ready':'Management brief preview','<small>'+ (weekly?'Operations · weekly':'Leadership · monthly')+'</small><p>'+ (weekly?'North finished $6,600 above its labor budget. Confirm rush orders and shift coverage before rescheduling overtime.':'Revenue totaled '+usd(total)+' with '+usd(profit)+' operating profit and a '+(profit/total*100).toFixed(1)+'% margin. North needs a labor review before the next forecast.')+'</p>'+(done===3?'<button class="btn" data-lab="export">Download sample brief ↓</button>':'<p>Confirm the three steps to unlock your sample brief.</p>')+'<div class="row"><a href="#pipeline">Check revenue →</a><a href="#brief">Investigate labor →</a></div>')
}
function labAction(e){
 if(e.target.closest('#interest'))track('pilot_interest',current())
 if(e.target.closest('#openClean')){active=0;show()}
 let b=e.target.closest('[data-lab]')
 if(!b)return
 let key=b.dataset.lab,v=b.dataset.opt,id=current()
 if(key==='export'){
 let a=document.createElement('a');a.download='Hicks-Analytics-Sample.txt';a.href=URL.createObjectURL(new Blob(['Fictional demonstration · November 2026\n'+$('#review .labpanel:last-child small').textContent+'\n'+$('#review .labpanel:last-child p').textContent+'\n\nReview steps\n'+all('#review label').map(x=>x.textContent).join('\n')],{type:'text/plain'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);track('demo_completed',id);return
 }
 if(key==='weekly'){if(lab.weekly===Boolean(+v))return;lab.weekly=Boolean(+v);lab.checks.fill(false)}
 else if(key==='task')lab.checks[+v]=b.checked
 else if(key==='dedup'||key==='mapped')lab[key]=!lab[key]
 else lab[key]=key==='decision'?v:+v
 let complete=id==='pipeline'?ledger().ready:id==='review'?false:['target','cut','decision'].includes(key)
 track(complete?'demo_completed':'demo_interacted',id)
 if(['review','pipeline'].includes(id))extra();else show()
 $('#'+id+' [data-lab="'+key+'"]'+(v===undefined?'':'[data-opt="'+v+'"]'))?.focus({preventScroll:true})
}
document.addEventListener('click',labAction)


const branches=[['North',146000,51000,9600,66000,54000],['Central',182000,63000,3500,73000,70000],['West',128000,42000,3000,58000,46000]]
let active=0
const usd=v=>v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})
function show(){
 const data=active?[branches[active-1]]:branches
 const sum=i=>data.reduce((a,x)=>a+x[i],0)
 const revenue=sum(1),labor=sum(2)+sum(3),profit=revenue-labor-sum(4),gap=labor-sum(5)
 const lead=data.slice().sort((a,b)=>b[2]+b[3]-b[5]-(a[2]+a[3]-a[5]))[0]
 const diff=lead[2]+lead[3]-lead[5]
 const stats=rows=>'<div class="grid">'+rows.map(([k,v])=>'<div class="panel">'+k+'<b class="stat">'+v+'</b></div>').join('')+'</div>'
 for(let id of ['executive','costs','brief']){
 let isCost=id==='costs',isBrief=id==='brief'
 let cards=isCost?[['Labor cost',usd(labor)],['Overtime',usd(sum(3))],['Vs. budget',(gap>0?'+':'')+usd(gap)]]:[['Revenue',usd(revenue)],['Operating profit',usd(profit)],['Margin',(profit/revenue*100).toFixed(1)+'%']]
 let metric=b=>isCost?b[2]+b[3]:b[1]-b[2]-b[3]-b[4]
 let max=Math.max(...branches.map(metric))
 let bars=data.map(b=>'<div class="bar"><span>'+b[0]+'</span><i><em style="width:'+100*metric(b)/max+'%"></em></i><b>'+usd(metric(b))+'</b></div>').join('')
 let story='<h2>'+lead[0]+' is '+usd(Math.abs(diff))+(diff>0?' over':' under')+' its labor budget.</h2><p>Regular labor of '+usd(lead[2])+' plus '+usd(lead[3])+' in overtime compares with a budget of '+usd(lead[5])+'. '+(diff>0?'Check whether urgent jobs justified the extra hours before changing next week’s schedule.':'Check service quality and unfinished jobs before treating the difference as savings.')+'</p>'
 $('#'+id).innerHTML='<a href="#work">← Demo center</a><h1>'+names[id]+'</h1><p class="lead">Fictional service company · November 2026'+(isBrief?' · Simulated AI output using fixed calculations. No live AI service.':'')+'</p><div class="switch row">'+['All',...branches.map(b=>b[0])].map((k,i)=>'<button data-branch="'+i+'" aria-pressed="'+(i===active)+'">'+k+'</button>').join('')+'</div>'+stats(cards)+'<div class="panel">'+(isBrief?story:'<h2>'+(isCost?'Labor cost':'Operating profit')+' by branch</h2>'+bars)+'<p>'+(isCost?'Regular labor '+usd(sum(2))+' + overtime '+usd(sum(3))+' compared with '+usd(sum(5))+' budgeted.':'Revenue '+usd(revenue)+' − labor '+usd(labor)+' − other costs '+usd(sum(4))+' = '+usd(profit)+' operating profit.')+'</p><div class="row">'+['executive','costs','brief'].filter(x=>x!==id).map(x=>'<a href="#'+x+'">'+names[x]+' →</a>').join('')+'</div></div>'
 enhance(id,data,profit,revenue,labor,gap,lead,diff)
 }}
show()
extra()
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-branch]')
 if(b){let host=b.closest('section');active=Number(b.dataset.branch);lab.decision="";show();host.querySelector('[aria-pressed=true]').focus({preventScroll:true});track('scenario_changed',host.id)}
 if(e.target.closest('#custom'))track('custom_inquiry_clicked',current())
})
function draw(){
 const c=$('canvas'),w=c.clientWidth,h=c.clientHeight
 if(!w)return
 const ctx=c.getContext('2d'),r=Math.min(devicePixelRatio,2)
 c.width=w*r;c.height=h*r;ctx.scale(r*w/1000,r*h/360)
 const left=w<560?0:365
 ctx.translate(left,0);ctx.scale((1000-left)/660,1)
 let seed=245,rand=()=>((seed=(seed*16807)%2147483647)/2147483647)
 for(let i=0;i<620;i++){ctx.fillStyle='rgba(128,212,255,'+rand()*.6+')';ctx.fillRect(rand()*660,rand()*360,1.2,1.2)}
 for(let j=0;j<2;j++){
 const point=(x,t)=>[x,(j?273:209)+t*(j?126:112)+Math.sin(x/88+t*3)*(j?32:50)-(j?134:116)*Math.exp(-(((x-(j?573:411)-t*96)/(j?108:88))**2))+Math.sin(x/42+t*5)*13]
 let grad=ctx.createLinearGradient(0,0,655,0)
 for(let [x,col] of [[0,'#103978'],[.32,'#1d69ee'],[.59,j?'#349afe':'#65ebff'],[.82,j?'#5de1ff':'#2476ff'],[1,'#2264db']])grad.addColorStop(x,col)
 ctx.strokeStyle=grad
 for(let i=0;i<64;i++){
 let t=i/63;ctx.beginPath()
 for(let x=0;x<=664;x+=4)ctx.lineTo(...point(x,t))
 ctx.lineWidth=i===0?1.6:.85;ctx.globalAlpha=.79-.51*t;ctx.stroke()
 }
 ctx.globalAlpha=.24;ctx.lineWidth=.65
 for(let x=0;x<660;x+=12){ctx.beginPath();for(let i=0;i<=40;i++)ctx.lineTo(...point(x,i/40));ctx.stroke()}
 ctx.globalAlpha=1
 for(let x of (j?[225,394,578]:[147,308,416,503,633])){
 let y=point(x,0)[1],g=ctx.createRadialGradient(x,y,0,x,y,19)
 g.addColorStop(0,'#6fefff');g.addColorStop(1,'#349eff00');ctx.fillStyle=g;ctx.fillRect(x-19,y-19,38,38)
 ctx.beginPath();ctx.arc(x,y,2.8,0,7);ctx.fillStyle='white';ctx.fill()
 ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-55);ctx.strokeStyle='#85dfff80';ctx.stroke();ctx.fillStyle='#7eefff';ctx.fillRect(x-1.5,y-56,3,3)
 }}
 ctx.globalCompositeOperation='destination-in'
 let fade=w<560?ctx.createLinearGradient(0,10,0,183):ctx.createLinearGradient(0,0,279,0)
 fade.addColorStop(0,'transparent');fade.addColorStop(1,'black');ctx.fillStyle=fade;ctx.fillRect(0,0,660,360)
}
new ResizeObserver(draw).observe($('canvas'))
route()
})()
