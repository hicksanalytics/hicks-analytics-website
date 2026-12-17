const by=id=>document.getElementById(id);const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const menus={home:['Intelligence Hub','M3 10 12 3 21 10V21H15V14H9V21H3Z'],priorities:['Priorities','M12 3 15 9 22 10 17 15 18 22 12 18 6 22 7 15 2 10 9 9Z'],market:['All restaurants','M4 4H20V20H4ZM4 10H20M10 10V20'],map:['Market map','M3 6 9 3 15 6 21 3V18L15 21 9 18 3 21ZM9 3V18M15 6V21'],contacts:['Contact directory','M4 4H20V20H4ZM8 10A4 4 0 1 0 16 10A4 4 0 1 0 8 10M6 20Q12 10 18 20'],signals:['Early signals','M2 13H7L10 4 14 20 17 13H22'],known:['Known businesses','M4 12 10 18 20 5']}
Object.entries(menus).forEach(([id,[title,path]],i)=>by(i<4?'primary':'research').innerHTML+='<button data-go="'+id+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+path+'"/></svg>'+title+'</button>')
const data=[
['Velvet Kite Bakery','Franklin','Williamson',35.93,-86.87,'planned','B','Avery Vale','Owner','Kitchen plans submitted','Spring target, opening day unconfirmed','First hire expected before training','Mixers and ovens under review','Towels needed for trial batches'],
['Indigo Whisk Lunchroom','Smyrna','Rutherford',35.98,-86.52,'planned','C','','General manager','Second location announced','Build-out in progress','Two stores need separate cost reporting','Check the group supply contract','Second stop near an existing route'],
['Juniper Circuit Café','Lebanon','Wilson',36.21,-86.29,'watch','D','Alex Linden','Leasing agent','Retail center changes hands','Operator decision pending','Confirm the new invoice approver','Check whether kitchen work is included','Tenant service may stay unchanged'],
['Orchid Lantern Diner','Gallatin','Sumner',36.39,-86.45,'closure','E','','','Final service announced','No successor confirmed','Check for a final payroll cycle','Equipment disposition unknown','Confirm the final linen pickup'],
['Fable Grove Kitchen','Nashville','Davidson',36.16,-86.78,'watch','B','Casey North','Operations lead','Two possible relocation sites','Verify the site before planning a visit','Check cost center changes','Confirm the kitchen footprint','New stop may shift route timing'],
['Cobalt Spoon Café','Brentwood','Williamson',36.034,-86.785,'open','C','','Manager','First service reported','Recently opened','Review first payroll results','Confirm warranty coverage','Check weekly mat volume'],
['Clover Finch Grill','Nolensville','Williamson',35.953,-86.668,'planned','B','Reese Quinn','Managing partner','Equipment layout in review','Kitchen layout not finalized','Estimate hiring dates','Confirm electrical capacity','Ask about kitchen towels'],
['Paper Moon Orchard','Mount Juliet','Wilson',36.201,-86.518,'open','E','','','Soft opening announced','Service hours unconfirmed','Check onboarding needs','Ask about maintenance needs','Check weekend linen usage'],
['Brass Fern Provisions','Hendersonville','Sumner',36.305,-86.62,'watch','D','Riley Reedwell','Project coordinator','Preliminary drawings received','Tenant not confirmed','Verify the operating entity','Check who specifies refrigeration','Wait for the tenant announcement'],
['Willow Pixel Pizza','Murfreesboro','Rutherford',35.846,-86.391,'planned','B','Taylor Bay','Owner','Hiring notice posted','Training starts next month','Payroll setup needed before training','Oven order may already be placed','Arrange a recurring apron pickup'],
['Pine Prism Coffee','Nashville','Davidson',36.19,-86.73,'open','C','','Store manager','Weekend service added','Weekend staffing underway','Review weekend staffing costs','Confirm grinder maintenance','Weekend demand may increase towel usage'],
['Copper Zephyr Café','Franklin','Williamson',35.95,-86.84,'planned','E','','','Renovation application filed','Opening date unconfirmed','Estimate first payroll date','Confirm counter specifications','Assess new route capacity']]
const items=data.map(([name,city,county,lat,lon,kind,g,person,role,event,timing,...why],i)=>{
 const id='D'+String(i+1).padStart(2,'0'),point=[lat,lon],card={people:person?[{name:person}]:[],channels:g==='E'?[]:[{label:role}]}
 if(i===4)card.options=['A','B'].map((label,j)=>({label,street:'Illustrative site '+label,point:[[36.15,-86.81],[36.172,-86.74]][j],url:'evidence.html#'+id}))
 return {id,name,city,county,kind,point:i===4?null:point,card,address:'Illustrative pin · '+city,timing,why,role,person,event,g,known:[5,10].includes(i),date:'Dec '+(17-i)+', 2026',priority:[ [0,1,9,6],[6,0,4,11],[1,9,7,0] ],i}
})
const $=by,save=new Set(),menu=$('rail'),w=$('workspace'),lens=$('lens'),list=(...a)=>a.join(''),btn=(r,s,c='')=>'<button class="'+c+'" data-go="'+r+'">'+s+'</button>',find=id=>items.find(x=>x.id===id),labels={B:'Named professional',C:'Shared business contact',D:'Introduction through another team',E:'Research pending'},stages={planned:'Planned',open:'Open',watch:'Watch',closure:'Closed'}
const role=()=>lens.selectedIndex,topRows=()=>items[0].priority[role()].map(i=>items[i]),why=x=>x.why[role()],record=x=>btn('record/'+x.id,'<div>'+x.name+'<small>'+x.city+' · '+why(x)+'</small></div><i>→</i>','item')
let filters={},route='',cleanup,stack=[],restoring=null
const menuState=v=>{menu.classList.toggle('open',v);$('menu').setAttribute('aria-expanded',v)}
$('menu').onclick=()=>menuState(!menu.classList.contains('open'))
$('research').insertAdjacentHTML('beforeend',btn('saved','☆ &nbsp; Saved','saved'))
function home(){
 let top=topRows(),contact=items.filter(x=>x.g!=='E')
 $('summary').textContent='Start with '+top[0].name+' in '+top[0].city+'. '+why(top[0])+'.'
 $('tiles').innerHTML=[['priorities','Priorities',top.length,'Review the shortlist'],['market/planned','Planned locations',items.filter(x=>x.kind==='planned').length,'Check opening plans'],['contacts/reach','Contact options',contact.length,'Of '+items.length+' sample records'],['contacts/B','Named work emails',items.filter(x=>x.g==='B').length,'Sample contacts']].map(([r,n,k,t])=>btn(r,n+'<span>↗</span><b>'+k+'</b><small>'+t+'</small>')).join('')
 $('queue').innerHTML=top.map(record).join('')
 $('coverage').innerHTML=Object.entries(labels).map(([g,t],i)=>{let n=items.filter(x=>x.g===g).length;return btn('contacts/'+g,t+'<b>'+n+'</b><i><em style="width:'+100*n/items.length+'%;background:'+['#51e3cc','#54b1e7','#a0afdc','#e0b674'][i]+'"></em></i>','bar')}).join('')+btn('contacts/profile','Sample profiles · '+items.filter(x=>x.person).length+' businesses ↗','profilejump')
 $('timeline').innerHTML=items.slice(0,3).map(x=>btn('signals/'+x.id,'<small>'+x.date+'</small>'+x.name+' ↗<small>'+x.event+'</small>')).join('')
}
function link(x,type){return '<a href="evidence.html?type='+type+'#'+x.id+'" target="_blank" rel="noopener noreferrer">'+(type==='profile'?'View sample profile':'Read sample evidence')+' ↗</a>'}
function contact(x){return '<section><h3>'+labels[x.g]+'</h3><p>'+(x.person?x.person+' · ':'')+(x.role||'No contact identified')+'</p>'+(x.person?link(x,'profile'):'')+(x.g==='B'||x.g==='C'?'<p>'+x.id.toLowerCase()+'@example.invalid · (615) 555-01'+x.id.slice(-2)+'</p>':'')+'</section>'}
function detail(x){
 w.innerHTML='<section class="panel"><div class="date">'+x.city+' · '+x.county+' County · '+stages[x.kind]+'</div><h2>'+x.name+'</h2><p>'+x.timing+'</p><div class="choices">'+btn('map/'+x.id,'View on map')+'<button id="star"></button></div><div class="columns"><section><h3>'+lens.selectedOptions[0].text+'</h3><p>'+why(x)+'.</p><h3>Ask next</h3><p>'+['Who manages payroll and reporting for this location?','Has the kitchen equipment package already been selected?','Will this location share a pickup schedule with another site?'][role()]+'</p></section>'+contact(x)+'</div><h3>Evidence timeline</h3><p>'+x.date+' · '+x.event+'. '+x.timing+'.</p>'+link(x,'source')+'<div class="choices">'+btn('signals/'+x.id,'Review early signals')+btn('contacts','Contact directory')+btn('saved','Review shortlist →')+'</div></section>'
 let star=$('star'),sync=()=>{star.textContent=save.has(x.id)?'★ Remove from saved':'☆ Save opportunity';star.setAttribute('aria-pressed',save.has(x.id))}
 star.onclick=()=>{if(save.has(x.id))save.delete(x.id);else save.add(x.id);sync();badge()};sync()
}
function badge(){document.querySelector('#rail .saved').textContent='☆  Saved ('+save.size+')'}
function browse(p,f){
 let a=p==='priorities'?topRows():p==='known'?items.filter(x=>x.known):p==='saved'?items.filter(x=>save.has(x.id)):items
 let choices=p==='contacts'?{reach:'Has contact',profile:'Sample profile',...labels}:stages
 let state=filters[route]??={q:'',grade:f||'',county:''}
 const opt=(v,n)=>'<option value="'+v+'">'+n+'</option>'
 w.innerHTML='<div class="tools"><input type="search" id="text" placeholder="Search business, city or person" aria-label="Search directory"><select id="area" aria-label="County">'+opt('','All counties')+[...new Set(items.map(x=>x.county))].sort().map(c=>opt(c,c)).join('')+'</select><select id="filter" aria-label="Filter results">'+opt('','All results')+Object.entries(choices).map(([k,t])=>opt(k,t)).join('')+'</select><button id="resetList">Reset</button></div><p id="resultCount" aria-live="polite"></p><div id="resultsGrid"></div>'
 let q=$('text'),g=$('filter'),area=$('area')
 q.value=state.q;g.value=state.grade;area.value=state.county
 function draw(){
 state.q=q.value;state.grade=g.value;state.county=area.value
 let r=a.filter(x=>(!area.value||x.county===area.value)&&(!g.value||(g.value==='reach'?x.g!=='E':g.value==='profile'?x.person:g.value===x.g||g.value===x.kind))&&[x.city,x.name,x.person,x.county,x.role].join(' ').toLowerCase().includes(q.value.toLowerCase().trim()))
 $('resultCount').textContent=r.length+' of '+a.length+' sample businesses'
 let plan=p==='saved'?'<div class="panel"><h2>Shortlist review</h2><p>'+(!r.length?'Save a business from its details page, or clear filters to compare your saved opportunities.':r.filter(x=>x.g==='B').length+' named contact'+(r.filter(x=>x.g==='B').length===1?'':'s')+' · '+r.filter(x=>x.g!=='B').length+' requiring more research · '+r.filter(x=>x.known).length+' previously contacted. Confirm the decision maker before outreach.')+'</p>'+btn('priorities','See priorities')+'</div>':''
 $('resultsGrid').innerHTML=plan+r.map(x=>'<article class="panel"><div class="date">'+x.city+' · '+stages[x.kind]+(x.known?' · Previously contacted':'')+'</div><h2>'+x.name+'</h2><p>'+why(x)+'</p>'+(p==='contacts'?contact(x):p==='saved'?'<h3>'+labels[x.g]+'</h3><p>'+x.timing+' · '+(x.known?'Review prior conversation':x.g==='B'?'Verify purchasing authority':'Find the decision maker')+'</p>'+link(x,'source'):'')+'<div class="choices">'+btn('record/'+x.id,'View details →')+btn('map/'+x.id,'Map')+'</div></article>').join('')||'<p>'+(p==='saved'&&!a.length?'Open a business and choose Save opportunity.':'No matches. Try resetting the filters.')+'</p>'
 }
 q.oninput=g.onchange=area.onchange=draw;$('resetList').onclick=()=>{q.value=g.value=area.value='';draw()};draw()
}
function capture(){return {route,y:scrollY,map:$('find')?[$('find').value,$('county').value,$('stage').value,window.mapChoice]:null}}
function render(){
 let next=location.hash.slice(1)||'home',old=restoring;restoring=null
 if(!old&&route&&next!==route){stack.push(capture());if(stack.length>5)stack.shift()}
 if(cleanup){cleanup();cleanup=null}
 route=next;let [p,f]=route.split('/');if(!Object.hasOwn(menus,p)&&p!=='saved'&&!(p==='record'&&find(f)))p='home'
 $('title').textContent=menus[p]?.[0]||(p==='saved'?'Saved opportunities':'Restaurant details')
 $('subtitle').textContent='Greater Nashville · '+lens.selectedOptions[0].text+' · Sample as of Dec 17, 2026'
 $('searchAll').hidden=p==='market';$('home').hidden=p!=='home';w.hidden=p==='home';w.className='workspace';w.replaceChildren()
 $('back').hidden=!stack.length&&p==='home'
 if(p==='home')home()
 else if(p==='map'){
 items.forEach(x=>x.brief=topRows().includes(x));cleanup=market029(w,{items},()=>{},f)
 if(old?.map){let [q,c,s,id]=old.map;$('find').value=q;$('county').value=c;$('stage').value=s;$('stage').onchange();if(id)w.querySelector('[data-key="'+id+'"]')?.click()}
 }else if(p==='record')detail(find(f))
 else if(p==='signals')w.innerHTML=[...items].sort((a,b)=>Number(b.id===f)-Number(a.id===f)).map(x=>'<section class="panel"><div class="date">'+x.date+' · '+x.event+'</div><h2>'+x.name+'</h2><p>'+x.timing+'</p>'+link(x,'source')+' '+btn('record/'+x.id,'Review contact →')+'</section>').join('')
 else browse(p,f)
 document.querySelectorAll('#rail button').forEach(b=>b.setAttribute('aria-current',b.dataset.go===p?'page':'false'))
 menuState(false);badge();window.scrollTo(0,old?.y||0)
}
$('back').onclick=()=>{restoring=stack.pop()||{route:'home',y:0};location.hash=restoring.route}
lens.onchange=render
document.addEventListener('click',e=>{let b=e.target.closest('[data-go]');if(b){if(location.hash==='#'+b.dataset.go)render();else location.hash=b.dataset.go}else if(!e.target.closest('#rail,#menu'))menuState(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menuState(false)})
window.onhashchange=render;render()
