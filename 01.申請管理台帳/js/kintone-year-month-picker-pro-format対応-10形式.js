(function(){"use strict";
/*
設定:
const TARGETS=[
 ["２年目発注月","sp2"],
 ["３年目発注月","sp3"],
 ["４年目発注月","sp4"]
];
*/
const TARGETS=[
 // 対応日付フォーマット：下記case参照
 ["txt_発注予定年月","id_PlannedOrder","yyyy/mm"],
 ["txt_発注年月１","id_OrderMonth_1","yy/mm"],
 ["txt_発注年月２","id_OrderMonth_2","yy/mm"],
 ["txt_工事_中間申請時期_目安","id_constMidAppEst","yyyy/mm"],
 ["txt_物品_中間申請時期_目安","id_goodsMidAppEst","yyyy/mm"]
];

function css(){
 if(document.getElementById("ym-css"))return;
 const s=document.createElement("style");
 s.id="ym-css";
 s.textContent=`
.ym-btn{width:32px;height:32px;border:1px solid #d9d9d9;border-radius:4px;background:#fff;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center}
.ym-btn:hover{background:#f5f5f5}
.ym-pop{position:absolute;z-index:99999;background:#fff;border:1px solid #d9d9d9;border-radius:4px;box-shadow:0 6px 16px rgba(0,0,0,.2);padding:8px;width:230px}
.ym-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
.ym-nav{border:1px solid #d9d9d9;background:#fff;border-radius:3px;padding:2px 8px;cursor:pointer}
.ym-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}
.ym-m{border:1px solid #d9d9d9;background:#fff;border-radius:3px;padding:6px 0;cursor:pointer}
.ym-m:hover{background:#e6f4ff}
.ym-selected{background:#1677ff!important;color:#fff}
.ym-current{border-color:#1677ff;font-weight:bold}
`;
 document.head.appendChild(s);
}
function close(){let p=document.getElementById("ym-pop");if(p)p.remove();document.removeEventListener("mousedown",out,true);document.removeEventListener("keydown",esc,true);}
function out(e){let p=document.getElementById("ym-pop");if(p&&!p.contains(e.target)&&!e.target.closest(".ym-btn"))close();}
function esc(e){if(e.key==="Escape")close();}
function open(btn,field,format){
 close();
 const rec=kintone.app.record.get();
 const now=new Date();
 let year=now.getFullYear(),sel=0;
 const value=rec.record[field].value||"";
 let m;
 switch(format){
   case "yymm":
     m=value.match(/^(\d{2})(\d{2})$/);
     if(m){year=2000+ +m[1];sel=+m[2];}
     break;
   case "yyyymm":
     m=value.match(/^(\d{4})(\d{2})$/);
     if(m){year=+m[1];sel=+m[2];}
     break;
   case "yy年m月":
   case "yy年mm月":
     m=value.match(/^(\d{2})年(\d{1,2})月$/);
     if(m){year=2000+ +m[1];sel=+m[2];}
     break;
   case "yyyy年m月":
   case "yyyy年mm月":
     m=value.match(/^(\d{4})年(\d{1,2})月$/);
     if(m){year=+m[1];sel=+m[2];}
     break;
   case "yyyy/mm":
   case "yyyy/m":
     m=value.match(/^(\d{4})\/(\d{1,2})$/);
     if(m){year=+m[1];sel=+m[2];}
     break;
   default:
     m=value.match(/^(\d{2})\/(\d{1,2})$/);
     if(m){year=2000+ +m[1];sel=+m[2];}
 }
 const pop=document.createElement("div");pop.id="ym-pop";pop.className="ym-pop";
 let r=btn.getBoundingClientRect();pop.style.left=window.scrollX+r.left+"px";pop.style.top=window.scrollY+r.bottom+4+"px";
 const head=document.createElement("div");head.className="ym-head";
 const prev=document.createElement("button");prev.className="ym-nav";prev.textContent="◀";
 const ttl=document.createElement("div");
 const next=document.createElement("button");next.className="ym-nav";next.textContent="▶";
 const grid=document.createElement("div");grid.className="ym-grid";
 function render(){
  ttl.textContent=year+"年";
  grid.innerHTML="";
  for(let i=1;i<=12;i++){
    const b=document.createElement("button");b.className="ym-m";
    if(i===sel)b.classList.add("ym-selected");
    if(year===now.getFullYear()&&i===now.getMonth()+1)b.classList.add("ym-current");
    b.textContent=i+"月";
    b.onclick=()=>{
      const yy=String(year).slice(-2),mm=String(i).padStart(2,"0");
      let v;
      switch(format){
        case "yy/mm": v=`${yy}/${mm}`; break;
        case "yy/m": v=`${yy}/${i}`; break;
        case "yymm": v=`${yy}${mm}`; break;
        case "yy年m月": v=`${yy}年${i}月`; break;
        case "yy年mm月": v=`${yy}年${mm}月`; break;
        case "yyyy/mm": v=`${year}/${mm}`; break;
        case "yyyy/m": v=`${year}/${i}`; break;
        case "yyyymm": v=`${year}${mm}`; break;
        case "yyyy年m月": v=`${year}年${i}月`; break;
        case "yyyy年mm月": v=`${year}年${mm}月`; break;
        default: v=`${yy}/${mm}`;
      }
      const rr=kintone.app.record.get();
      rr.record[field].value=v;
      kintone.app.record.set(rr);
      close();
    };
    grid.appendChild(b);
  }
 }
 prev.onclick=()=>{year--;render()};next.onclick=()=>{year++;render()};
 head.append(prev,ttl,next);pop.append(head,grid);document.body.appendChild(pop);render();
 setTimeout(()=>{document.addEventListener("mousedown",out,true);document.addEventListener("keydown",esc,true)},0);
}
kintone.events.on(["app.record.create.show","app.record.edit.show"],e=>{
 css();
 TARGETS.forEach(([field,spaceId,format])=>{
  const sp=kintone.app.record.getSpaceElement(spaceId);
  if(!sp||sp.dataset.ym)return;sp.dataset.ym=1;
  const b=document.createElement("button");b.type="button";b.className="ym-btn";b.title="年月選択";
  b.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/></svg>';
  b.onclick=()=>open(b,field,format);sp.appendChild(b);
 });
 return e;
});
})();