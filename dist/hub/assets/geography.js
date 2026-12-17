/* Local vector basemap, TIGER/Line 2025 roads and water + 2024 Census counties.
   Draw only the current view, with no browser tile requests or location lookup. */
(() => {
  'use strict';
  const places = [
    ['Nashville',36.162,-86.779,8],['Murfreesboro',35.846,-86.391,8],['Franklin',35.925,-86.869,8],
    ['Gallatin',36.389,-86.447,8],['Lebanon',36.208,-86.291,8],['Woodbury',35.828,-86.070,8],
    ['Mount Juliet',36.201,-86.518,9],['Hendersonville',36.305,-86.62,9],['Brentwood',36.034,-86.785,9],
    ['Smyrna',35.983,-86.518,9],['Nolensville',35.953,-86.668,9],['Goodlettsville',36.325,-86.713,9],
    ['La Vergne',36.015,-86.582,10],['Bellevue',36.073,-86.935,10],['Madison',36.258,-86.715,10],
    ['Hermitage',36.195,-86.621,10],['Antioch',36.060,-86.672,10],['Donelson',36.167,-86.68,10],
    ['Berry Hill',36.116,-86.766,11],['Green Hills',36.104,-86.816,11],['East Nashville',36.184,-86.741,11],
    ['Bordeaux',36.197,-86.828,11],['The Nations',36.168,-86.85,11],['Belle Meade',36.095,-86.866,11],
    ['Whites Creek',36.267,-86.83,11],['Oak Hill',36.082,-86.79,11],['Forest Hills',36.069,-86.847,11],
    ['Inglewood',36.215,-86.722,11],['Old Hickory',36.259,-86.65,11],['Nippers Corner',36.043,-86.746,11],
    ['Germantown',36.177,-86.791,12],['Midtown',36.151,-86.802,12],['Wedgewood-Houston',36.14,-86.768,12],
    ['Sylvan Park',36.147,-86.854,12],['West End',36.142,-86.82,12],['12 South',36.124,-86.791,12],
    ['The Gulch',36.152,-86.783,13],['SoBro',36.155,-86.772,13],['Music Row',36.146,-86.793,13],
    ['Five Points',36.176,-86.75,13],['Hillsboro Village',36.136,-86.8,13],
    ['Cumberland River',36.162,-86.767,12,1],['Percy Priest Lake',36.103,-86.577,10,1],
    ['Old Hickory Lake',36.305,-86.517,10,1],['Radnor Lake',36.064,-86.8,13,1],
    ['Centennial Park',36.149,-86.815,13],['Vanderbilt University',36.144,-86.803,14]
  ];
  const loadScript = n => new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src='assets/terrain-'+n+'.js';script.onload=resolve;script.onerror=reject;
    document.head.appendChild(script);
  });
  async function terrain() {
    await Promise.all([0,1,2].map(loadScript));
    const chunks=window.mid10Terrain.map(s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0)));
    delete window.mid10Terrain;
    const raw=new Blob(chunks).stream().pipeThrough(new DecompressionStream('gzip'));
    const rows=await new Response(raw).json();
    return rows.map(([k,name,a])=>{
      let x=0,y=0,l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;
      for(let i=0;i<a.length;i+=2){
        x+=a[i]; y+=a[i+1];a[i]=x;a[i+1]=y;
        l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
      }
      return {k,name,a,l,r,t,b};
    });
  }
  function render(ctx, map, shapes, w, h, pad, pins){
    const z=map.getZoom(),scale=2**(z-17);
    const origin=map.project(map.getCenter(),17);
    const dx=w/2-(origin.x-8600000)*scale,dy=h/2-(origin.y-13200000)*scale;
    const bounds=[-dx/scale,-dy/scale,(w-dx)/scale,(h-dy)/scale];
    const layers=[[],[],[],[],[],[]];
    const labels=[];
    for(const f of shapes){
      if(f.r<bounds[0]||f.l>bounds[2]||f.b<bounds[1]||f.t>bounds[3])continue;
      if(f.k===2 && (z<10.5||(z<12&&Math.max(f.r-f.l,f.b-f.t)*scale<9))) continue;
      if(f.k===3&&z<10)continue;
      layers[f.k].push(f);
    }
    const bg=ctx.createLinearGradient(0,0,w,h);
    bg.addColorStop(0,'#0a1a2a');bg.addColorStop(1,'#0c1d30');ctx.fillStyle=bg;
    ctx.fillRect(0,0,w,h);ctx.lineJoin='round';ctx.lineCap='round';
    const roadWidth=Math.min(2.2,Math.max(.64,2**((z-12)/4)));
    const strokes=['#44576a','#155779','#1c3349','#26435c','#3c5974','#557590'];
    for(let k=0;k<6;k++){
      const fs=layers[k]; ctx.lineWidth=[1.1,1,.82,1.2,1.55,2.4][k]*(k>=2?roadWidth:1);
      ctx.strokeStyle=strokes[k];ctx.fillStyle='#104564';
      if(k===0)ctx.setLineDash([3,6]);
      ctx.beginPath();
      for(const f of fs){
        const a=f.a;let x=a[0]*scale+dx,y=a[1]*scale+dy;
        ctx.moveTo(x,y);let best=0,candidate=null;
        for(let i=2;i<a.length;i+=2){
          const xx=a[i]*scale+dx,yy=a[i+1]*scale+dy;
          ctx.lineTo(xx,yy);
          if(k>=2 && f.name && (z>=14.5 || k===5 || (z>=12 && k>=4))){
            const cx=(xx+x)/2,cy=(yy+y)/2, len=(xx-x)**2+(yy-y)**2;
            if(cx>=pad&&cy>=pad&&cx<=w-pad&&cy<=h-pad&&len>best){
              best=len;
              let angle=Math.atan2(yy-y,xx-x);
              if(angle>Math.PI/2)angle-=Math.PI;
              if(angle< -Math.PI/2)angle+=Math.PI;
              candidate={name:f.name,x:cx,y:cy,angle,k};
            }
          }
          x=xx;y=yy;
        }
        if(k===1)ctx.closePath();
        if(candidate&&(k===5||best>600))labels.push(candidate);
      }
      if(k===1)ctx.fill('evenodd');ctx.stroke();ctx.setLineDash([]);
    }
    const used=pins.map(p=>({x:p.x+pad,y:p.y+pad,w:p.rows.length>1?34:20,h:p.rows.length>1?34:20}));
    used.push({x:pad+88,y:pad+28,w:186,h:62},{x:w-pad-33,y:pad+50,w:55,h:106});
    const names=new Set();
    function free(x,y,ww,hh){
      if(used.some(r=>Math.abs(r.x-x)<(r.w+ww)/2&&Math.abs(r.y-y)<(r.h+hh)/2))return false;
      used.push({x,y,w:ww,h:hh});return true;
    }
    ctx.textBaseline='middle';ctx.textAlign='center';
    for(const [name,lat,lon,min,water] of places){
      if(z<min || (z>14.5&&min<11))continue;
      const p=map.project([lat,lon],17);
      const x=(p.x-8600000)*scale+dx,y=(p.y-13200000)*scale+dy;
      const capital=name==='Nashville';
      if(x<pad-10||x>w-pad+10||y<pad||y>h-pad)continue;
      ctx.font=water?'italic 12px Inter, sans-serif':capital?'700 18px Inter, sans-serif':min<11?'700 13px Inter, sans-serif':'12px Inter, sans-serif';
      const label=capital?name.toUpperCase():name;
      const width=ctx.measureText(label).width;
      if(x-pad<width/2 || w-pad-x<width/2)continue;
      const yy=[30,-30,0,54,-54,78,-78].map(delta=>y+delta).find(v=>v>=pad+10&&v<=h-pad-14&&free(x,v,width+12,22));
      if(yy===undefined)continue;
      ctx.lineWidth=4;ctx.strokeStyle='#0a1828';ctx.strokeText(label,x,yy);
      ctx.fillStyle=water?'#81bad4':capital?'#ecf6ff':min<11?'#ccddeb':'#9bb4cb';ctx.fillText(label,x,yy);
    }
    for(const item of labels.reverse()){
      const {name,x,y,k,angle}=item;
      const highway=/^I-\d/.test(name);
      if(names.has(name)||(!highway&&(z<12.3||name.startsWith('State '))))continue;
      const size=highway?11:(z>14?12:11);
      ctx.font=(highway?'700 ':'')+size+'px Inter, sans-serif';
      const len=ctx.measureText(name).width;
      if(!free(x,y,len+34,highway?40:50))continue;
      names.add(name);ctx.save();ctx.translate(x,y);
      if(highway){
        ctx.fillStyle='#193e60';ctx.strokeStyle='#6180a2';ctx.lineWidth=1;
        ctx.beginPath();ctx.roundRect(-len/2-5,-9,len+10,18,5);ctx.fill();ctx.stroke();ctx.fillStyle='#d4e9fb';
      }else{
        ctx.rotate(angle);ctx.strokeStyle='#0b1c2e';ctx.lineWidth=4;ctx.strokeText(name,0,0);
        ctx.fillStyle=k>=4?'#aec7d9':'#7796af';
      }
      ctx.fillText(name,0,0);ctx.restore();
    }
  }
  let cache; window.mountGeography=async (map,getPins)=>{
    const shapes=await (cache ||= terrain()); if(!map.getContainer().isConnected)return;
    const Atlas=L.Layer.extend({
      onAdd(m){
        this.c=L.DomUtil.create('canvas','mid-terrain',m.getPane('tilePane'));
        this.c.setAttribute('aria-hidden','true');this.redraw();
      },
      getEvents(){return {moveend:this.redraw,resize:this.redraw,viewreset:this.redraw,selectionchange:this.redraw}},
      onRemove(){this.c.remove()},
      redraw(){
        const pad=175,w=map.getSize().x+pad*2,h=map.getSize().y+pad*2;
        const d=Math.min(devicePixelRatio||1,2),c=this.c;
        c.width=Math.round(w*d);c.height=Math.round(h*d);c.style.width=w+'px';c.style.height=h+'px';
        L.DomUtil.setPosition(c,map.containerPointToLayerPoint([-pad,-pad]));
        const ctx=c.getContext('2d');ctx.scale(d,d);render(ctx,map,shapes,w,h,pad,getPins());
      }
    });
    new Atlas().addTo(map);
  };
})();
