const market029=(()=>{
const colors={planned:'#55ead5',watch:'#f3c46b',open:'#8cbcff',closure:'#ff9597'}
const kinds={planned:'Planned',watch:'Watch',open:'Open',closure:'Closed'}
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['’]/g,'').toLowerCase()
function market(root,data,write,focus){
 const {items}=data,$=s=>root.querySelector(s)
 let active=focus||null,rows=[],dead=false,groups=[]
 const opts=[...new Set(items.map(x=>x.county).filter(Boolean))].sort()
 root.innerHTML=`<div class="tools">
 <input id="find" type="search" aria-label="Search market" placeholder="Search restaurants, streets or towns">
 <select id="county" aria-label="County"><option value="">All counties</option>${opts.map(x=>'<option>'+esc(x)+'</option>').join('')}</select>
 <select id="stage" aria-label="Opening status"><option value="">All stages</option><option value="planned">Planned</option><option value="open">Open</option><option value="watch">Watch</option><option value="closure">Closed</option><option value="priority">Priorities</option></select>
 <button id="reset">Reset</button></div>
 <div class="workgrid">
 <section class="mapbox"><div id="atlas" aria-label="Interactive Middle Tennessee market map"></div>
 <button id="fit">Fit map</button><div id="overlap" hidden></div>
 <div class="mapfoot"><span id="mapstatus"></span><small>US Census TIGER/Line · Leaflet</small></div></section>
 <section class="stack"><div id="info" aria-live="polite" hidden></div><div class="toolbar"><b id="count"></b><button id="clearSelection" hidden>Show list</button></div><div id="results"></div></section></div>
 <div class="legend">${['planned','open','watch','closure'].map(k=>'<span><i style="background:'+colors[k]+'"></i>'+kinds[k]+'</span>').join('')}<button id="compare">A/B · Compare sample addresses</button></div>`
  const host=$('#atlas'), L=window.L
 const map=L?L.map(host,{attributionControl:false,minZoom:8,maxZoom:19,zoomSnap:.25,zoomAnimation:false,fadeAnimation:false,markerZoomAnimation:false,scrollWheelZoom:false}).setView([36.1,-86.77],9):null
 const layer=map&&L.layerGroup().addTo(map)
 let terrainError=!map
 const observer=map&&new ResizeObserver(()=>{if(!dead)map.invalidateSize()})
 observer?.observe(host)
 function selected(){return rows.find(x=>x.id===active)}

 function list(){
  window.mapChoice=active;$('#count').textContent=rows.length+' restaurant'+(rows.length===1?'':'s')
  $('#results').innerHTML=rows.map(x=>`<button class="business" data-key="${esc(x.id)}" aria-pressed="${x.id===active}"><span>${esc(x.name)}<small>${esc(x.city)}${x.point?'':' · '+(x.card.options?'A/B':'No pin')}</small></span><em style="color:${colors[x.kind]}">${kinds[x.kind]}</em></button>`).join('')||'<p>No matches. Try a wider search.</p>'
  $('#results').querySelectorAll('button').forEach(b=>b.onclick=()=>select(b.dataset.key,true))
 }
 function detail(){
  const x=selected(),info=$('#info')
  info.hidden=!x;$('#clearSelection').hidden=!x
  if(!x){info.replaceChildren();return}
  info.innerHTML=`<div class="eyebrow">${esc(x.city)} · ${kinds[x.kind]}</div><h2>${esc(x.name)}</h2>
  ${x.card.options?'<p>One relocation · both addresses unconfirmed</p>'+x.card.options.map(y=>'<a class="candidateLink" target="_blank" rel="noopener noreferrer" href="'+esc(y.url)+'">'+esc(y.label+' · '+y.street)+' ↗</a>').join('')+'<button id="compareMap">Zoom to both addresses</button>':'<p>'+esc(x.address||'Address pending')+'</p><p>'+esc(x.timing||x.stage)+'</p>'}
  <a class="detailLink" href="#record/${esc(x.id)}">Contacts and evidence →</a>`
  if(x.card.options)$('#compareMap').onclick=()=>{map?.fitBounds(x.card.options.map(y=>y.point),{maxZoom:19,padding:[42,42],animate:false});host.scrollIntoView({block:'center'})}
 }
 function select(id,zoom){
  active=id;list();detail()
  const x=selected()
  if(zoom&&x?.point)map?.setView(x.point,x.precision==='address'?14:12,{animate:false})
  if(x)window.mapChoice=x.id;if(zoom&&x?.card.options)$('#compareMap').click()
  paint()
  if(innerWidth<800&&!x?.card.options)$('#info').scrollIntoView({block:'nearest'})
 }
  function fit(){
  const opts=rows.flatMap(x=>x.card.options||[]).map(y=>y.point)
  const pts=rows.filter(x=>x.point).map(x=>x.point).concat(opts)
  if(pts.length)map?.fitBounds(pts,{padding:[35,42],maxZoom:opts.length&&!rows.some(x=>x.point)?19:14,animate:false})
  paint()
 }
 function paint(){
  if(dead)return
  const located=rows.filter(x=>x.point)
  $('#mapstatus').textContent=terrainError?'Map unavailable · list still works':located.length+' on map · '+(rows.length-located.length)+' pending'
  if(!map)return
  layer.clearLayers();groups=[];$('#overlap').hidden=true
  for(const row of located){
   const p=map.latLngToContainerPoint(row.point)
   const near=groups.find(g=>Math.hypot(g.x-p.x,g.y-p.y)<30)
   if(near)near.rows.push(row)
   else groups.push({x:p.x,y:p.y,rows:[row]})
  }
  for(const g of groups){
   const chosen=g.rows.find(x=>x.id===active),x=chosen||g.rows[0],n=g.rows.length
   const size=n>1?33:chosen?24:17
   const icon=L.divIcon({className:'pin'+(chosen?' current':''),iconSize:[size,size],html:`<span style="background:${colors[x.kind]}">${n>1?n:''}</span>`})
   const marker=L.marker(x.point,{icon,title:n>1?n+' nearby signals':x.name,alt:x.name,zIndexOffset:chosen?500:0}).addTo(layer)
   marker.on('click',()=>{
    if(n===1)return select(x.id,false)
    const box=$('#overlap');box.hidden=false
    box.innerHTML='<button class="link" id="dismiss">Close group ×</button>'+g.rows.map(y=>`<button class="groupitem" data-key="${esc(y.id)}">${esc(y.name)} · ${esc(y.city)}</button>`).join('')
    $('#dismiss').onclick=()=>box.hidden=true
    box.querySelectorAll('[data-key]').forEach(b=>b.onclick=()=>select(b.dataset.key,true))
   })
  }
  for(const x of rows)for(const y of x.card.options||[]){
   const icon=L.divIcon({className:'candidate029',iconSize:[26,26],html:'<b>'+esc(y.label)+'</b>'})
   L.marker(y.point,{icon,alt:y.street,title:y.label+' · '+y.street+' · candidate only',zIndexOffset:600}).addTo(layer).on('click',()=>{select(x.id,false);map.setView(y.point,19,{animate:false})})
  }
  
  map.fire('selectionchange')
 }

 function draw(){
  const words=norm($('#find').value.trim()).split(/\s+/),county=$('#county').value,k=$('#stage').value
  rows=items.filter(x=>(!county||county===x.county)&&(!k||(k==='priority'?!!x.brief:x.kind===k))&&words.every(w=>norm([x.id,x.name,...x.card.channels.map(c=>c.label),...x.card.people.map(p=>p.name),x.city,x.county,x.address,...(x.card.options||[]).map(y=>y.street)].join(' ')).includes(w)))
  if(!selected())active=null
  if(rows.length===1)active=rows[0].id
  list();detail();fit()
 }
 $('#find').oninput=draw;$('#county').onchange=draw;$('#stage').onchange=draw
 $('#clearSelection').onclick=()=>{active=null;list();detail();paint()}
 $('#fit').onclick=fit
 $('#reset').onclick=()=>{active=null;$('#find').value=$('#county').value=$('#stage').value='';draw()}
 $('#compare').onclick=()=>{$('#reset').click();select('D05',true)}
 map?.on('moveend',paint);draw()
 if(map)window.mountGeography(map,()=>groups).catch(()=>{if(!dead){terrainError=true;paint()}})
 return ()=>{dead=true;observer?.disconnect();map?.remove()}
}
return market
})();
