import { useState, useEffect, useRef } from "react";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=DM+Sans:wght@400;500;600&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'DM Sans',sans-serif}
  ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:#ccc;border-radius:99px}
  @keyframes up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
  @keyframes fl{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
  .u0{animation:up .38s ease both}.u1{animation:up .38s .07s ease both}
  .u2{animation:up .38s .14s ease both}.u3{animation:up .38s .21s ease both}
  .u4{animation:up .38s .28s ease both}.float{animation:fl 3.5s ease-in-out infinite}
  .card{background:#fff;border-radius:18px;border:1px solid #EDE8DF}
  .inp{width:100%;background:#F5F1EB;border:1.5px solid #E4DDD3;border-radius:11px;padding:11px 14px;font-family:'DM Sans',sans-serif;font-size:14px;color:#1A1A2E;outline:none;transition:border-color .18s}
  .inp:focus{border-color:#2B4875;background:#fff}.inp::placeholder{color:#AAA}
  textarea.inp{resize:vertical;min-height:80px;line-height:1.6}
  .btn-p{width:100%;background:#2B4875;color:#fff;border:none;border-radius:11px;padding:13px;font-family:'DM Sans',sans-serif;font-weight:600;font-size:14px;cursor:pointer;transition:all .18s}
  .btn-p:hover{background:#1E3557}.btn-p:disabled{opacity:.45;cursor:not-allowed}
  .btn-g{width:100%;background:transparent;color:#2B4875;border:1.5px solid #2B4875;border-radius:11px;padding:12px;font-family:'DM Sans',sans-serif;font-weight:500;font-size:14px;cursor:pointer}
  .btn-g:hover{background:#EEF1F8}
  .btn-s{background:#F5F1EB;color:#2B4875;border:1px solid #E4DDD3;border-radius:8px;padding:6px 12px;font-family:'DM Sans',sans-serif;font-size:12px;cursor:pointer}
  .btn-s:hover{background:#E8EEF8}
  .btn-x{background:none;border:none;color:#B5575A;font-size:17px;cursor:pointer;padding:3px 7px;border-radius:7px;line-height:1;font-family:inherit}
  .btn-x:hover{background:#FAEEEE}
  .tab{background:none;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:11px;font-weight:500;white-space:nowrap;padding:12px 8px;border-bottom:2px solid transparent;color:#9AA3B5;transition:all .18s}
  .tab.on{color:#2B4875;border-bottom-color:#C4913A}
  .tab.yon{color:#A855F7!important;border-bottom-color:#A855F7!important}
  .tog{display:flex;gap:4px;background:#EDE8DF;border-radius:11px;padding:4px}
  .tog-btn{flex:1;padding:8px;border:none;border-radius:8px;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:500;cursor:pointer;background:transparent;color:#8A94A8;transition:all .18s}
  .tog-btn.on{background:#fff;color:#2B4875;font-weight:600;box-shadow:0 2px 6px rgba(0,0,0,.08)}
  .pbar{height:5px;background:#EDE8DF;border-radius:99px;overflow:hidden}
  .pfill{height:100%;border-radius:99px;transition:width 1s ease}
  .ndot{width:6px;height:6px;border-radius:50%;background:#B5575A;display:inline-block;margin-left:3px;vertical-align:middle;animation:pulse 1.5s infinite}
  .ov{position:fixed;inset:0;background:rgba(0,0,0,.38);z-index:200;display:flex;align-items:flex-end;justify-content:center}
  .sh{background:#fff;border-radius:22px 22px 0 0;padding:22px 18px 36px;width:100%;max-width:540px;max-height:90vh;overflow-y:auto}
  .pin-dot{width:13px;height:13px;border-radius:50%;border:2px solid #2B4875}
  .pin-dot.on{background:#2B4875}
  .pin-key{width:68px;height:54px;border-radius:13px;background:#F5F1EB;border:1.5px solid #E4DDD3;font-size:19px;font-weight:600;color:#1A1A2E;cursor:pointer;display:flex;align-items:center;justify-content:center;font-family:'DM Sans',sans-serif;transition:all .15s}
  .pin-key:active{background:#2B4875;color:#fff}
  .type-card{flex:1;border:2px solid #EDE8DF;border-radius:16px;padding:18px 10px;cursor:pointer;text-align:center;background:#fff;transition:all .2s}
  .type-card.on{border-color:#2B4875;background:#EEF1F8}
  .strip{border-left:3px solid;padding:12px 15px;border-radius:0 11px 11px 0;background:#fff;margin-bottom:9px}
  .badge{display:inline-flex;align-items:center;padding:4px 10px;border-radius:99px;font-size:11px;font-weight:600}
  .nc{border:1px solid #EDE8DF;border-radius:15px;padding:15px;background:#fff;cursor:pointer;transition:all .18s}
  .nc:hover{box-shadow:0 4px 14px rgba(0,0,0,.07);transform:translateY(-1px)}
  .toast{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);background:#1A1A2E;color:#fff;padding:9px 18px;border-radius:99px;font-size:13px;z-index:999;animation:up .3s ease;white-space:nowrap}
  .pb{padding:17px!important;font-size:17px!important}
`;

/* ── colours ── */
const N="#2B4875",NL="#EEF1F8",G="#C4913A",GL="#FAF2E3";
const S="#4A7C6A",SL="#EAF2EE",R="#B5575A",RL="#FAEEEE";
const P="#7055A0",PL="#F2EEF9",A="#D97706",AL="#FEF3C7";
const BD="#EDE8DF",TXT="#1A1A2E",MT="#8A94A8";

/* ── helpers ── */
const rp=n=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n||0);
const pc=(a,b)=>!b?0:Math.min(100,Math.max(0,Math.round(a/b*100)));
const day=()=>new Date().toISOString().split("T")[0];
const mth=()=>new Date().toLocaleString("id-ID",{month:"long",year:"numeric"});
const AK=e=>"ec_a_"+e, DK=e=>"ec_d_"+e;

const WEEK=Array.from({length:7},(_,i)=>{
  const d=new Date(); d.setDate(d.getDate()-(6-i));
  return{label:["Min","Sen","Sel","Rab","Kam","Jum","Sab"][d.getDay()],date:d.toISOString().split("T")[0]};
});

const CATS=[
  {id:"food",         l:"Makanan",   ic:"🍜",c:G, bg:GL},
  {id:"transport",    l:"Transport", ic:"🚗",c:N, bg:NL},
  {id:"housing",      l:"Hunian",    ic:"🏠",c:S, bg:SL},
  {id:"health",       l:"Kesehatan", ic:"💊",c:R, bg:RL},
  {id:"entertainment",l:"Hiburan",   ic:"🎮",c:P, bg:PL},
  {id:"bills",        l:"Tagihan",   ic:"📄",c:A, bg:AL},
  {id:"other",        l:"Lainnya",   ic:"📦",c:MT,bg:"#F0F1F6"},
];
const CM=Object.fromEntries(CATS.map(c=>[c.id,c]));
const AUTO=[
  {k:["makan","mcd","kfc","pizza","kopi","coffee","nasi","bakso","warung","grab food","gofood"],c:"food"},
  {k:["grab","gojek","ojek","bensin","parkir","tol","bus","krl","taxi","bbm"],c:"transport"},
  {k:["listrik","pln","air","wifi","internet","indihome","kos","kontrakan","sewa"],c:"bills"},
  {k:["apotek","dokter","bpjs","obat","vitamin","klinik"],c:"health"},
  {k:["netflix","spotify","game","bioskop","steam"],c:"entertainment"},
];
const IIC={saham:"📈",reksadana:"📊",emas:"🥇",deposito:"🏦",crypto:"₿",obligasi:"📋"};
const NTAGS=["💡 Ide","📝 Catatan","⚠️ Penting","🎯 Goal","💰 Keuangan"];
const TC={"💡 Ide":{bg:GL,c:G},"📝 Catatan":{bg:NL,c:N},"⚠️ Penting":{bg:RL,c:R},"🎯 Goal":{bg:SL,c:S},"💰 Keuangan":{bg:GL,c:G}};
const QTS=[
  {q:"Jangan simpan semua telur dalam satu keranjang.",a:"Prinsip Diversifikasi"},
  {q:"Orang kaya membeli aset. Orang miskin membeli liabilitas.",a:"Robert Kiyosaki"},
  {q:"Jangan menabung apa yang tersisa setelah belanja, tapi belanjalah apa yang tersisa setelah menabung.",a:"Warren Buffett"},
  {q:"Bunga majemuk adalah keajaiban dunia kedelapan.",a:"Albert Einstein"},
  {q:"Kemakmuran sejati dimulai dari kebiasaan kecil yang konsisten.",a:"James Clear"},
  {q:"Investasi pada pengetahuan membayar bunga terbaik.",a:"Benjamin Franklin"},
  {q:"Keuangan sehat bukan soal berapa banyak yang dihasilkan, tapi berapa banyak yang disimpan.",a:"Thomas Stanley"},
  {q:"Waktu di pasar lebih penting daripada menebak waktu yang tepat.",a:"Prinsip Investasi"},
];

const mkE=()=>({income:0,recurringIncome:[],budgets:{food:0,transport:0,housing:0,health:0,entertainment:0,bills:0,other:0},txns:[],savings:[],invests:[],bills:[],notes:[],products:[],pin:"",uxMode:"modern",badges:[],challengeOn:false,challengeGoal:0,challengeDone:0});
const mkD=()=>({income:8000000,budgets:{food:2000000,transport:600000,housing:2200000,health:400000,entertainment:500000,bills:800000,other:500000},txns:[{id:1,desc:"Makan Siang",amt:45000,cat:"food",io:"out",date:day()},{id:2,desc:"Grab",amt:25000,cat:"transport",io:"out",date:day()},{id:3,desc:"Listrik",amt:350000,cat:"bills",io:"out",date:WEEK[4].date},{id:4,desc:"Netflix",amt:54000,cat:"entertainment",io:"out",date:WEEK[3].date},{id:5,desc:"Apotek",amt:120000,cat:"health",io:"out",date:WEEK[2].date},{id:6,desc:"Gaji",amt:8000000,cat:"other",io:"in",date:day()},{id:7,desc:"Kopi",amt:35000,cat:"food",io:"out",date:WEEK[5].date}],savings:[{id:1,name:"Dana Darurat",goal:20000000,done:12000000,ic:"🛡️"},{id:2,name:"Liburan Jepang",goal:15000000,done:4500000,ic:"✈️"}],invests:[{id:1,name:"BBCA",type:"saham",buy:8500,now:9200,qty:10,unit:"lot"},{id:2,name:"Manulife",type:"reksadana",buy:5000000,now:5800000,qty:1,unit:"unit"},{id:3,name:"Emas 5gr",type:"emas",buy:960000,now:1060000,qty:5,unit:"gram"}],bills:[{id:1,name:"Listrik PLN",amt:350000,due:5,paid:false,cat:"bills"},{id:2,name:"Internet",amt:250000,due:10,paid:true,cat:"bills"},{id:3,name:"BPJS",amt:150000,due:15,paid:false,cat:"health"}],notes:[{id:1,title:"Target tahun ini",body:"Nabung minimal 20% setiap bulan.",tag:"🎯 Goal",pinned:true,date:day()}],products:[{id:1,name:"Kopi Susu",jual:18000,beli:7000,stok:50},{id:2,name:"Sandwich",jual:25000,beli:12000,stok:20}],recurringIncome:[{id:1,desc:"Gaji Bulanan",amt:8000000,freq:"monthly",nextDate:day()},{id:2,desc:"Uang Jajan",amt:500000,freq:"weekly",nextDate:day()}],pin:"1234",uxMode:"modern",badges:["🌱 Pemula Hemat","💰 Penabung Setia"],challengeOn:true,challengeGoal:500000,challengeDone:120000});

/* ── primitives ── */
function Ring({v,max=100,size=76,color=N,bg="#EEE"}){
  const r=(size-9)/2,circ=2*Math.PI*r,off=circ-(pc(v,max)/100)*circ;
  return(<svg width={size} height={size} style={{flexShrink:0}}>
    <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={bg} strokeWidth="6"/>
    <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="6" strokeDasharray={circ} strokeDashoffset={off} strokeLinecap="round" transform={"rotate(-90 "+size/2+" "+size/2+")"} style={{transition:"stroke-dashoffset .9s ease"}}/>
    <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fill={TXT} fontSize={size<70?10:12} fontWeight="600" fontFamily="DM Sans,sans-serif">{pc(v,max)}%</text>
  </svg>);
}
function PBar({v,max,color=N}){return <div className="pbar"><div className="pfill" style={{width:pc(v,max)+"%",background:color}}/></div>;}
function Bar({data,color=N,h=48}){
  const mx=Math.max(...data.map(d=>d.v),1);
  return(<div style={{display:"flex",alignItems:"flex-end",gap:4,height:h+18}}>
    {data.map((d,i)=>(
      <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
        <div style={{width:"100%",borderRadius:"4px 4px 0 0",background:i===data.length-1?color:color+"55",height:Math.max(3,(d.v/mx)*h),transition:"height .8s ease"}}/>
        <span style={{fontSize:9,color:MT}}>{d.l}</span>
      </div>
    ))}
  </div>);
}

/* CopyModal — works everywhere including iframes */
function CopyModal({show,onClose,text,title}){
  const ta=useRef(null);
  useEffect(()=>{if(show&&ta.current){setTimeout(()=>{ta.current.focus();ta.current.select();},80);};},[show]);
  if(!show) return null;
  return(
    <div className="ov" onClick={onClose}>
      <div className="sh" onClick={e=>e.stopPropagation()}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:16,fontWeight:600,color:TXT}}>{title||"Salin"}</span>
          <button className="btn-x" onClick={onClose}>×</button>
        </div>
        <p style={{fontSize:12,color:MT,marginBottom:10}}>Tap teks → Pilih Semua → Salin</p>
        <textarea ref={ta} readOnly value={text} onClick={e=>e.target.select()} onFocus={e=>e.target.select()}
          style={{width:"100%",minHeight:90,background:"#F5F1EB",border:"1.5px solid #E4DDD3",borderRadius:11,padding:"11px 14px",fontFamily:"'DM Sans',sans-serif",fontSize:13,color:TXT,lineHeight:1.65,resize:"none",outline:"none"}}/>
        <div style={{background:NL,borderRadius:9,padding:"9px 14px",marginTop:10,textAlign:"center"}}>
          <p style={{fontSize:12,color:N,fontWeight:600}}>Tap teks di atas → <b>Pilih Semua</b> → <b>Salin</b></p>
        </div>
      </div>
    </div>
  );
}

/* AmtInput — uncontrolled, zero re-renders while typing */
function AmtInput({label,inputRef:ext,onBlurSync,placeholder="0",isP}){
  const own=useRef(null),ref=ext||own;
  function fmt(e){
    const d=e.target.value.replace(/\./g,"").replace(/[^0-9]/g,"");
    const disp=d?Number(d).toLocaleString("id-ID"):"";
    const pos=e.target.selectionStart,before=e.target.value.length;
    e.target.value=disp;
    try{e.target.setSelectionRange(pos+(disp.length-before),pos+(disp.length-before));}catch(_){}
  }
  function bl(e){
    const n=parseInt(e.target.value.replace(/\./g,"").replace(/[^0-9]/g,""),10)||0;
    e.target.value=n>0?Number(n).toLocaleString("id-ID"):"";
    if(onBlurSync)onBlurSync(n);
  }
  return(
    <div style={{display:"flex",flexDirection:"column",gap:5}}>
      {label&&<label style={{fontSize:isP?15:11,fontWeight:600,color:MT,letterSpacing:"0.07em",textTransform:"uppercase"}}>{label}</label>}
      <div style={{position:"relative"}}>
        <span style={{position:"absolute",left:13,top:"50%",transform:"translateY(-50%)",fontSize:13,color:MT,pointerEvents:"none"}}>Rp</span>
        <input ref={ref} className="inp" inputMode="numeric" defaultValue="" onChange={fmt} onBlur={bl} placeholder={placeholder} style={{paddingLeft:34,fontSize:isP?17:14}}/>
      </div>
    </div>
  );
}
function readN(ref){if(!ref||!ref.current)return 0;return parseInt(ref.current.value.replace(/\./g,"").replace(/[^0-9]/g,""),10)||0;}

function TF({label,value,onChange,type="text",placeholder,multi,isP}){
  return(
    <div style={{display:"flex",flexDirection:"column",gap:5}}>
      {label&&<label style={{fontSize:isP?15:11,fontWeight:600,color:MT,letterSpacing:"0.07em",textTransform:"uppercase"}}>{label}</label>}
      {multi?<textarea className="inp" value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={{fontSize:isP?17:14}}/>
            :<input className="inp" type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={{fontSize:isP?17:14,padding:isP?"15px 16px":"11px 14px"}}/>}
    </div>
  );
}
function SF({label,value,onChange,opts,isP}){
  return(
    <div style={{display:"flex",flexDirection:"column",gap:5}}>
      {label&&<label style={{fontSize:isP?15:11,fontWeight:600,color:MT,letterSpacing:"0.07em",textTransform:"uppercase"}}>{label}</label>}
      <select className="inp" value={value} onChange={e=>onChange(e.target.value)} style={{cursor:"pointer",appearance:"none",fontSize:isP?17:14}}>
        {opts.map(o=><option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </div>
  );
}

/* ── theme helpers ── */
function th(ux){
  const isY=ux==="youth",isP=ux==="parent";
  return{isY,isP,acc:isY?"#A855F7":N,BG:isY?"#F0EFFF":isP?"#F4F0EB":"#F5F1EB",btn:"btn-p"+(isY?" yb":isP?" pb":""),PH:isP?26:isY?24:22};
}

/* ════════════════════════════════════════════
   PAGES
════════════════════════════════════════════ */

function PageBeranda({data,userName,accType}){
  const {isY,isP,acc,BG,PH}=th(data.uxMode);
  const [qIdx,setQIdx]=useState(0);
  useEffect(()=>{const t=setInterval(()=>setQIdx(i=>(i+1)%QTS.length),6000);return()=>clearInterval(t);},[]);

  const txns=data.txns||[];
  const out=txns.filter(t=>t.io==="out").reduce((s,t)=>s+t.amt,0);
  const inAmt=txns.filter(t=>t.io==="in").reduce((s,t)=>s+t.amt,0);
  const bal=(data.income+inAmt)-out;
  const saved=(data.savings||[]).reduce((s,x)=>s+x.done,0);
  const totalIncome=(data.income+inAmt)||1;
  const hs=Math.round(Math.min(100,Math.max(0,(bal/totalIncome)*60+(saved/(totalIncome*3))*40)));
  const daysElapsed=Math.max(new Date().getDate(),1);
  const daysInMonth=new Date(new Date().getFullYear(),new Date().getMonth()+1,0).getDate();
  const daily=out/daysElapsed;
  const projectedOut=daily*daysInMonth;
  const pred=(data.income+inAmt)-projectedOut;
  const unpaid=(data.bills||[]).filter(b=>!b.paid);
  const wk=WEEK.map(w=>({l:w.label,v:txns.filter(t=>t.io==="out"&&t.date===w.date).reduce((s,t)=>s+t.amt,0)}));

  return(
    <div style={{padding:"16px 15px",maxWidth:540,margin:"0 auto",background:BG,minHeight:"100vh"}}>


      <div className="u0" style={{marginBottom:14}}>
        <p style={{fontSize:10,color:MT,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:2}}>{accType==="bisnis"?"🏢 Bisnis":"👤 Individu"} · {mth()}</p>
        <h2 style={{fontFamily:"'DM Sans',sans-serif",fontSize:PH,fontWeight:isY?900:700,color:isY?"#6C63FF":TXT}}>
          {isY?"Hey, ":isP?"Selamat datang, ":"Halo, "}{userName} ""
        </h2>
      </div>


      <div className="u1" style={{background:isY?"linear-gradient(135deg,#6C63FF,#A855F7)":N,borderRadius:20,padding:"18px 20px",marginBottom:12,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-24,right:-24,width:80,height:80,borderRadius:"50%",background:"#fff",opacity:.05}}/>
        <p style={{fontSize:10,color:"rgba(255,255,255,.5)",textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:3}}>SALDO BERSIH</p>
        <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?28:24,fontWeight:700,color:"#fff",marginBottom:12}}>{rp(bal)}</div>
        <div style={{display:"flex",gap:16,flexWrap:"wrap"}}>
          {[["Pemasukan",rp(data.income+inAmt),"#A8F0C8"],["Pengeluaran",rp(out),"#FFAAA5"],["Prediksi",rp(pred),pred>=0?"#A8F0C8":"#FFAAA5"]].map(([l,v,c])=>(
            <div key={l}>
              <p style={{fontSize:9,color:"rgba(255,255,255,.45)",marginBottom:1}}>{l}</p>
              <p style={{fontSize:12,fontWeight:600,color:c}}>{v}</p>
            </div>
          ))}
        </div>
      </div>


      <div className="u2" style={{display:"flex",gap:8,marginBottom:12}}>
        <div className="card" style={{flex:1,padding:"12px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <p style={{fontSize:9,fontWeight:600,color:MT,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:2}}>KESEHATAN</p>
            <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:18,fontWeight:700,color:hs>60?S:hs>35?G:R}}>{hs}<span style={{fontSize:11,color:MT}}>/100</span></div>
          </div>
          <Ring v={hs} size={46} color={hs>60?S:hs>35?G:R}/>
        </div>
        <div className="card" style={{flex:1,padding:"12px"}}>
          <p style={{fontSize:9,fontWeight:600,color:MT,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:2}}>TABUNGAN</p>
          <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:18,fontWeight:700,color:S}}>{rp(saved)}</div>
          <p style={{fontSize:9,color:MT,marginTop:2}}>{(data.savings||[]).length} goal</p>
        </div>
        {unpaid.length>0&&(
          <div className="card" style={{flex:1,padding:"12px",borderLeft:"3px solid "+R}}>
            <p style={{fontSize:9,fontWeight:600,color:MT,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:2}}>TAGIHAN<span className="ndot"/></p>
            <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:18,fontWeight:700,color:R}}>{unpaid.length} belum</div>
          </div>
        )}
      </div>


      {/* Total Kekayaan */}
      {(saved>0||(data.invests||[]).length>0)&&(()=>{
        const portVal=(data.invests||[]).reduce((s,i)=>s+i.now*i.qty,0);
        const totalWealth=bal+saved+portVal;
        return(
          <div className="card" style={{padding:"13px 16px",marginBottom:10,borderLeft:"3px solid "+G}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <p style={{fontSize:9,fontWeight:600,color:MT,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:3}}>TOTAL KEKAYAAN</p>
                <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?22:19,fontWeight:700,color:G}}>{rp(totalWealth)}</div>
              </div>
              <div style={{textAlign:"right",fontSize:10,color:MT,lineHeight:1.8}}>
                <div>Saldo: <b style={{color:TXT}}>{rp(bal)}</b></div>
                {saved>0&&<div>Tabungan: <b style={{color:S}}>{rp(saved)}</b></div>}
                {portVal>0&&<div>Investasi: <b style={{color:N}}>{rp(portVal)}</b></div>}
              </div>
            </div>
          </div>
        );
      })()}

      <div className="u2 card" style={{padding:"14px 16px",marginBottom:12}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
          <span style={{fontSize:13,fontWeight:600,color:TXT}}>7 Hari Terakhir</span>
          <span style={{fontSize:11,color:MT}}>{rp(wk.reduce((s,d)=>s+d.v,0))}</span>
        </div>
        <Bar data={wk} color={isY?"#A855F7":N}/>
      </div>


      {[
        (data.income+inAmt)>0&&out>(data.income+inAmt)*0.8&&{color:R,icon:"⚠",msg:"Pengeluaran "+pc(out,data.income+inAmt)+"% dari pemasukan."},
        unpaid.length>0&&{color:R,icon:"",msg:unpaid.length+" tagihan belum dibayar."},
        {color:S,icon:"",msg:"Prediksi akhir bulan: "+rp(pred)},
      ].filter(Boolean).map((ins,i)=>(
        <div key={i} className="strip" style={{borderColor:ins.color}}>
          <span style={{fontSize:12,color:ins.color,fontWeight:600}}>• </span>
          <span style={{fontSize:12,color:MT}}>{ins.msg}</span>
        </div>
      ))}

      {/* Quote */}
      <div className="card" style={{padding:"14px 16px",marginBottom:12,borderLeft:"3px solid "+acc}}>
        <p style={{fontSize:9,fontWeight:600,color:acc,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:6}}>✦ Ekonomi &amp; Keuangan</p>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?16:12,fontStyle:"italic",color:TXT,lineHeight:1.65,marginBottom:5}}>"{QTS[qIdx].q}"</p>
        <p style={{fontSize:10,color:MT}}>— {QTS[qIdx].a}</p>
        <div style={{display:"flex",gap:4,marginTop:8}}>
          {QTS.map((_,i)=><div key={i} onClick={()=>setQIdx(i)} style={{height:2,width:i===qIdx?12:3,borderRadius:99,background:i===qIdx?acc:BD,cursor:"pointer",transition:"all .3s"}}/>)}
        </div>
      </div>

      <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:15,fontWeight:600,color:TXT,marginBottom:8,marginTop:4}}>Transaksi Terbaru</p>
      {txns.length===0
        ?<p style={{fontSize:13,color:MT,textAlign:"center",padding:"16px 0"}}>Belum ada transaksi. Buka tab Catat.</p>
        :[...txns].reverse().slice(0,5).map(t=>{
            const ct=CM[t.cat]||CM.other;
            return(
              <div key={t.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:"1px solid "+BD}}>
                <div style={{display:"flex",gap:9,alignItems:"center",flex:1,minWidth:0}}>
                  <div style={{width:34,height:34,borderRadius:10,background:ct.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,flexShrink:0}}>{ct.ic}</div>
                  <div style={{minWidth:0}}>
                    <div style={{fontWeight:500,fontSize:13,color:TXT,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.desc}</div>
                    <div style={{fontSize:10,color:MT}}>{t.date} · {ct.l}</div>
                  </div>
                </div>
                <span style={{fontWeight:600,color:t.io==="in"?S:R,fontSize:13,flexShrink:0,marginLeft:8}}>{t.io==="in"?"+":"-"}{rp(t.amt)}</span>
              </div>
            );
          })
      }
    </div>
  );
}

function PageCatat({data,setData,accType}){
  const {isY,isP,BG,btn}=th(data.uxMode);
  const [tp,setTp]=useState("out");
  const [desc,setDesc]=useState("");
  const [cat,setCat]=useState("food");
  const [dt,setDt]=useState(day());
  const aRef=useRef(null);

  useEffect(()=>{
    if(desc.length>2){const d=desc.toLowerCase();for(const r of AUTO){if(r.k.some(k=>d.includes(k))){setCat(r.c);return;}}}
  },[desc]);

  function add(){
    const amt=readN(aRef);
    if(!desc.trim()||amt<=0)return;
    setData(d=>({...d,txns:[...d.txns,{id:Date.now(),desc,amt,cat,io:tp,date:dt}]}));
    setDesc("");if(aRef.current)aRef.current.value="";
  }
  const txns=data.txns||[];
  return(
    <div style={{padding:"18px 15px",maxWidth:540,margin:"0 auto",background:BG,minHeight:"100vh"}}>
      <h2 className="u0" style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?30:22,fontWeight:isY?900:700,color:isY?"#6C63FF":TXT,marginBottom:16}}>
        {"Catat Transaksi"}
      </h2>
      <div className="tog u1" style={{marginBottom:12}}>
        <button className={"tog-btn"+(tp==="out"?" on":"")} onClick={()=>setTp("out")}>Pengeluaran</button>
        <button className={"tog-btn"+(tp==="in"?" on":"")} onClick={()=>setTp("in")}>Pemasukan</button>
      </div>
      <div className="card u2" style={{padding:"18px",marginBottom:14}}>
        <div style={{display:"flex",flexDirection:"column",gap:11}}>
          <TF label="Deskripsi" value={desc} onChange={setDesc} placeholder="Makan siang, grab, gaji..." isP={isP}/>
          <AmtInput label="Jumlah" inputRef={aRef} placeholder="50.000" isP={isP}/>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            {[10000,20000,50000,100000,200000,500000].map(a=>(
              <button key={a} className="btn-s" onClick={()=>{if(aRef.current)aRef.current.value=Number(a).toLocaleString("id-ID");}}>
                {rp(a).replace(/[^0-9.,]/g,"").replace(",00","")}
              </button>
            ))}
          </div>
          <SF label="Kategori" value={cat} onChange={setCat} opts={CATS.map(c=>({v:c.id,l:c.ic+" "+c.l}))} isP={isP}/>
          <TF label="Tanggal" value={dt} onChange={setDt} type="date" isP={isP}/>
          <button className={btn} onClick={add}>+ Tambah</button>
        </div>
      </div>

      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
        <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?20:15,fontWeight:600,color:TXT}}>Semua Transaksi</span>
        <button className="btn-s" onClick={()=>setData(d=>({...d,txns:[]}))}>Hapus Semua</button>
      </div>
      {txns.length===0?<p style={{fontSize:13,color:MT,textAlign:"center",padding:"20px 0"}}>Belum ada transaksi.</p>
        :[...txns].reverse().map(t=>{
            const ct=CM[t.cat]||CM.other;
            return(
              <div key={t.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"11px 0",borderBottom:"1px solid "+BD}}>
                <div style={{display:"flex",gap:10,alignItems:"center",flex:1,minWidth:0}}>
                  <div style={{width:36,height:36,borderRadius:10,background:ct.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0}}>{ct.ic}</div>
                  <div style={{minWidth:0}}>
                    <div style={{fontWeight:500,fontSize:isP?16:13,color:TXT,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.desc}</div>
                    <div style={{fontSize:10,color:MT}}>{t.date} · {ct.l}</div>
                  </div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:6,flexShrink:0}}>
                  <span style={{fontWeight:600,color:t.io==="in"?S:R,fontSize:isP?16:13}}>{t.io==="in"?"+":"-"}{rp(t.amt)}</span>
                  <button className="btn-x" onClick={()=>setData(d=>({...d,txns:d.txns.filter(x=>x.id!==t.id)}))}>×</button>
                </div>
              </div>
            );
          })
      }
    </div>
  );
}

function PageTabungan({data,setData}){
  const {isY,isP,acc,BG,btn}=th(data.uxMode);
  const [name,setName]=useState("");
  const [icon,setIcon]=useState("🎯");
  const [topId,setTopId]=useState(null);
  const tRef=useRef(null),cRef=useRef(null),tpRef=useRef(null);

  function add(){
    const goal=readN(tRef),done=readN(cRef);
    if(!name.trim()||goal<=0)return;
    setData(d=>({...d,savings:[...d.savings,{id:Date.now(),name,goal,done,ic:icon}]}));
    setName("");if(tRef.current)tRef.current.value="";if(cRef.current)cRef.current.value="";
  }
  function topup(id){
    const a=readN(tpRef);if(a<=0)return;
    setData(d=>({...d,savings:d.savings.map(s=>s.id===id?{...s,done:Math.min(s.done+a,s.goal)}:s)}));
    setTopId(null);if(tpRef.current)tpRef.current.value="";
  }
  const savings=data.savings||[];
  return(
    <div style={{padding:"18px 15px",maxWidth:540,margin:"0 auto",background:BG,minHeight:"100vh"}}>
      <h2 className="u0" style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?30:22,fontWeight:isY?900:700,color:isY?"#6C63FF":TXT,marginBottom:16}}>
        {"Tabungan &amp; Goal"}
      </h2>

      <div className="card u2" style={{padding:"18px",marginBottom:12}}>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?20:15,fontWeight:600,color:TXT,marginBottom:12}}>Tambah Goal</p>
        <div style={{display:"flex",flexDirection:"column",gap:11}}>
          <div style={{display:"flex",gap:9}}>
            <div style={{flex:1}}><TF label="Nama" value={name} onChange={setName} placeholder="Dana darurat..." isP={isP}/></div>
            <div style={{width:64}}>
              <label style={{fontSize:11,fontWeight:600,color:MT,letterSpacing:"0.07em",textTransform:"uppercase",display:"block",marginBottom:5}}>Ikon</label>
              <select className="inp" value={icon} onChange={e=>setIcon(e.target.value)} style={{padding:"11px 8px"}}>
                {["🎯","✈️","🛡️","🏠","🚗","💻","💍","📚","🌴","🎓"].map(ic=><option key={ic} value={ic}>{ic}</option>)}
              </select>
            </div>
          </div>
          <AmtInput label="Target" inputRef={tRef} placeholder="10.000.000" isP={isP}/>
          <AmtInput label="Sudah Terkumpul" inputRef={cRef} placeholder="0" isP={isP}/>
          <button className={btn} onClick={add} disabled={!name.trim()}>+ Tambah Goal</button>
        </div>
      </div>
      {savings.length===0&&<div className="card" style={{padding:"28px",textAlign:"center"}}><div style={{fontSize:36,marginBottom:8}}>🏦</div><p style={{fontSize:13,color:MT}}>Belum ada goal.</p></div>}
      {savings.map(s=>(
        <div key={s.id} className="card" style={{padding:"18px",marginBottom:10}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
            <div style={{display:"flex",gap:10,alignItems:"center",flex:1}}>
              <div style={{width:40,height:40,borderRadius:12,background:SL,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>{s.ic||"🎯"}</div>
              <div>
                <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?19:14,fontWeight:600,color:TXT}}>{s.name}</div>
                <div style={{fontSize:11,color:MT,marginTop:2}}>{rp(s.done)} / {rp(s.goal)}</div>
              </div>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:6}}>
              <Ring v={s.done} max={s.goal||1} size={54} color={acc} bg={SL}/>
              <button className="btn-x" onClick={()=>setData(d=>({...d,savings:d.savings.filter(x=>x.id!==s.id)}))}>×</button>
            </div>
          </div>
          <PBar v={s.done} max={s.goal||1} color={acc}/>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8}}>
            <span style={{fontSize:11,color:MT}}>Sisa {rp(s.goal-s.done)}</span>
            {topId===s.id
              ?<div style={{display:"flex",gap:6,alignItems:"center"}}>
                  <AmtInput inputRef={tpRef} placeholder="100.000" isP={isP}/>
                  <button className="btn-s" onClick={()=>topup(s.id)}>OK</button>
                  <button className="btn-s" onClick={()=>setTopId(null)}>✕</button>
                </div>
              :<button className="btn-s" onClick={()=>setTopId(s.id)}>+ Top Up</button>
            }
          </div>
        </div>
      ))}
    </div>
  );
}

function PageTagihan({data,setData}){
  const {isY,isP,BG,btn}=th(data.uxMode);
  const [name,setName]=useState("");
  const [due,setDue]=useState("");
  const [cat,setCat]=useState("bills");
  const aRef=useRef(null);
  function add(){
    const amt=readN(aRef);if(!name.trim()||amt<=0)return;
    setData(d=>({...d,bills:[...d.bills,{id:Date.now(),name,amt,due:parseInt(due)||1,paid:false,cat}]}));
    setName("");setDue("");if(aRef.current)aRef.current.value="";
  }
  const bills=data.bills||[];
  const unpaid=bills.filter(b=>!b.paid);
  return(
    <div style={{padding:"18px 15px",maxWidth:540,margin:"0 auto",background:BG,minHeight:"100vh"}}>
      <h2 className="u0" style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?30:22,fontWeight:700,color:TXT,marginBottom:16}}>
        Tagihan {unpaid.length>0&&<span className="ndot"/>}
      </h2>
      <div className="card u1" style={{padding:"18px",marginBottom:12}}>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?20:15,fontWeight:600,color:TXT,marginBottom:12}}>Tambah Tagihan</p>
        <div style={{display:"flex",flexDirection:"column",gap:11}}>
          <TF label="Nama" value={name} onChange={setName} placeholder="Listrik, BPJS..." isP={isP}/>
          <AmtInput label="Nominal" inputRef={aRef} placeholder="200.000" isP={isP}/>
          <div style={{display:"flex",gap:9}}>
            <div style={{flex:1}}><TF label="Tgl Jatuh Tempo" value={due} onChange={setDue} type="number" placeholder="1-31" isP={isP}/></div>
            <div style={{flex:1}}><SF label="Kategori" value={cat} onChange={setCat} opts={CATS.map(c=>({v:c.id,l:c.ic+" "+c.l}))} isP={isP}/></div>
          </div>
          <button className={btn} onClick={add} disabled={!name.trim()}>+ Tambah</button>
        </div>
      </div>
      {unpaid.length>0&&(
        <div className="u2">
          <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?20:15,fontWeight:600,color:TXT,marginBottom:10}}>⚠ Belum Dibayar</p>
          {unpaid.map(b=>{const ct=CM[b.cat]||CM.other;return(
            <div key={b.id} className="card" style={{padding:"14px 16px",marginBottom:8,borderLeft:"3px solid "+R}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div style={{display:"flex",gap:10,alignItems:"center"}}>
                  <span style={{fontSize:22}}>{ct.ic}</span>
                  <div><div style={{fontWeight:600,fontSize:isP?16:13,color:TXT}}>{b.name}</div><div style={{fontSize:11,color:MT}}>Tgl {b.due}</div></div>
                </div>
                <div style={{display:"flex",gap:6,alignItems:"center"}}>
                  <span style={{fontWeight:600,color:R,fontSize:isP?16:13}}>{rp(b.amt)}</span>
                  <button className="btn-s" onClick={()=>setData(d=>({...d,bills:d.bills.map(x=>x.id===b.id?{...x,paid:true}:x)}))}>✓ Bayar</button>
                  <button className="btn-x" onClick={()=>setData(d=>({...d,bills:d.bills.filter(x=>x.id!==b.id)}))}>×</button>
                </div>
              </div>
            </div>
          );})}
        </div>
      )}
      <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?20:15,fontWeight:600,color:TXT,marginBottom:10,marginTop:4}}>Semua Tagihan</p>
      {bills.length===0&&<p style={{fontSize:13,color:MT,textAlign:"center",padding:"20px 0"}}>Belum ada tagihan.</p>}
      {bills.map(b=>{const ct=CM[b.cat]||CM.other;return(
        <div key={b.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"11px 0",borderBottom:"1px solid "+BD}}>
          <div style={{display:"flex",gap:10,alignItems:"center",flex:1}}>
            <div style={{width:36,height:36,borderRadius:10,background:b.paid?SL:ct.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>{b.paid?"✅":ct.ic}</div>
            <div><div style={{fontWeight:500,fontSize:isP?16:13,color:b.paid?MT:TXT,textDecoration:b.paid?"line-through":"none"}}>{b.name}</div><div style={{fontSize:10,color:MT}}>Tgl {b.due} · {rp(b.amt)}</div></div>
          </div>
          <div style={{display:"flex",gap:6}}>
            <button className="btn-s" onClick={()=>setData(d=>({...d,bills:d.bills.map(x=>x.id===b.id?{...x,paid:!x.paid}:x)}))}>
              {b.paid?"Batal":"Bayar"}
            </button>
            <button className="btn-x" onClick={()=>setData(d=>({...d,bills:d.bills.filter(x=>x.id!==b.id)}))}>×</button>
          </div>
        </div>
      );})}
    </div>
  );
}

function PageInvestasi({data,setData}){
  const {isY,isP,BG,btn}=th(data.uxMode);
  const [name,setName]=useState("");
  const [type,setType]=useState("saham");
  const [qty,setQty]=useState("");
  const [unit,setUnit]=useState("lot");
  const [fetching,setFetching]=useState({});
  const [fetchErr,setFetchErr]=useState({});
  const bRef=useRef(null);

  // Fetch live price for an investment
  async function fetchPrice(inv){
    const id=inv.id;
    setFetching(f=>({...f,[id]:true}));
    setFetchErr(e=>({...e,[id]:""}));
    try{
      let price=null;
      if(inv.type==="emas"){
        // Emas: gunakan harga Gold USD dari API lalu konversi ke IDR
        const res=await fetch("https://api.coingecko.com/api/v3/simple/price?ids=gold&vs_currencies=idr");
        // Fallback: pakai estimasi harga emas Antam per gram (IDR)
        // CoinGecko tidak ada gold, pakai metals-api alternatif
        // Gunakan rate hardcoded terbaru sebagai fallback
        throw new Error("use_fallback");
      } else if(inv.type==="crypto"){
        // CoinGecko - gratis, no key
        const ticker=inv.name.toLowerCase()
          .replace("btc","bitcoin").replace("eth","ethereum")
          .replace("bnb","binancecoin").replace("sol","solana")
          .replace("xrp","ripple").replace("ada","cardano")
          .replace("doge","dogecoin").replace("usdt","tether");
        const res=await fetch("https://api.coingecko.com/api/v3/simple/price?ids="+ticker+"&vs_currencies=idr");
        const d=await res.json();
        const keys=Object.keys(d);
        if(keys.length>0) price=d[keys[0]]?.idr;
      } else if(inv.type==="saham"){
        // Yahoo Finance via allorigins proxy
        const sym=inv.name.toUpperCase();
        // Try .JK suffix for IDX stocks
        const ticker=sym.includes(".")?sym:sym+".JK";
        const url="https://query1.finance.yahoo.com/v8/finance/chart/"+ticker+"?interval=1d&range=1d";
        const proxy="https://api.allorigins.win/raw?url="+encodeURIComponent(url);
        const res=await fetch(proxy);
        const d=await res.json();
        const p=d?.chart?.result?.[0]?.meta?.regularMarketPrice;
        if(p) price=Math.round(p); // IDX prices are in IDR already
      } else if(inv.type==="crypto"){
        // handled above
      }
      if(price&&price>0){
        setData(dd=>({...dd,invests:dd.invests.map(x=>x.id===id?{...x,now:price}:x)}));
        setFetchErr(e=>({...e,[id]:"Diperbarui ✓"}));
      } else {
        throw new Error("Harga tidak ditemukan");
      }
    }catch(e){
      if(e.message==="use_fallback"||inv.type==="emas"){
        // Emas fallback: estimasi harga Antam per gram
        // Pakai harga referensi yang bisa diupdate manual
        setFetchErr(fe=>({...fe,[id]:"Emas: input manual (API terbatas)"}));
      } else {
        setFetchErr(fe=>({...fe,[id]:"Gagal: "+e.message}));
      }
    }
    setFetching(f=>({...f,[id]:false}));
  }

  function add(){
    const buy=readN(bRef);if(!name.trim()||buy<=0)return;
    setData(d=>({...d,invests:[...d.invests,{id:Date.now(),name,type,buy,now:buy,qty:parseFloat(qty)||1,unit}]}));
    setName("");setQty("");if(bRef.current)bRef.current.value="";
  }

  const invests=data.invests||[];
  const pv=invests.reduce((s,i)=>s+i.now*i.qty,0);
  const pc2=invests.reduce((s,i)=>s+i.buy*i.qty,0);
  const pr=pv-pc2;
  const TCOL={saham:N,reksadana:S,emas:"#C8961E",deposito:G,crypto:P,obligasi:MT};
  const TBG={saham:NL,reksadana:SL,emas:"#FDF6DC",deposito:GL,crypto:PL,obligasi:"#F0F1F6"};

  return(
    <div style={{padding:"18px 15px",maxWidth:540,margin:"0 auto",background:BG,minHeight:"100vh"}}>
      <h2 className="u0" style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?30:22,fontWeight:700,color:TXT,marginBottom:16}}>Investasi</h2>
      {pv>0&&(
        <div className="u1" style={{background:N,borderRadius:20,padding:"20px 22px",marginBottom:12}}>
          <p style={{fontSize:10,color:"rgba(255,255,255,.5)",textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:4}}>PORTOFOLIO</p>
          <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?28:24,fontWeight:700,color:"#fff",marginBottom:8}}>{rp(pv)}</div>
          <p style={{fontSize:13,fontWeight:600,color:pr>=0?"#A8F0C8":"#FFAAA5"}}>{pr>=0?"▲":"▼"} {rp(Math.abs(pr))} ({pc(Math.abs(pr),pc2||1)}% return)</p>
        </div>
      )}

      {/* Live price info */}
      <div className="card" style={{padding:"12px 14px",marginBottom:12,borderLeft:"3px solid "+N,fontSize:isP?13:11,color:MT,lineHeight:1.6}}>
        <b style={{color:TXT}}>Harga Live:</b> Saham IDX (Yahoo Finance) dan Crypto (CoinGecko) bisa diperbarui otomatis. Tap tombol <b>Perbarui</b> di tiap aset.
      </div>

      <div className="card u2" style={{padding:"18px",marginBottom:12}}>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?20:15,fontWeight:600,color:TXT,marginBottom:12}}>Tambah Aset</p>
        <div style={{display:"flex",flexDirection:"column",gap:11}}>
          <div style={{display:"flex",gap:9}}>
            <div style={{flex:2}}><TF label="Nama/Ticker" value={name} onChange={setName} placeholder="BBCA, BTC, EMAS..." isP={isP}/></div>
            <div style={{flex:1}}><SF label="Jenis" value={type} onChange={setType} opts={["saham","reksadana","emas","deposito","crypto","obligasi"].map(t=>({v:t,l:IIC[t]+" "+t}))} isP={isP}/></div>
          </div>
          {type==="saham"&&<p style={{fontSize:11,color:MT}}>Ticker IDX: BBCA, TLKM, GOTO, BRIS (tanpa .JK)</p>}
          {type==="crypto"&&<p style={{fontSize:11,color:MT}}>Gunakan nama lengkap: bitcoin, ethereum, solana</p>}
          {type==="emas"&&<p style={{fontSize:11,color:"#C8961E"}}>Input harga manual (Rp/gram). Cek logam-mulia.com</p>}
          <AmtInput label={type==="emas"?"Harga Beli/gram":"Harga Beli"} inputRef={bRef} placeholder="0" isP={isP}/>
          <div style={{display:"flex",gap:9}}>
            <div style={{flex:1}}><TF label={type==="emas"?"Berat (gram)":"Jumlah"} value={qty} onChange={setQty} type="number" placeholder="1" isP={isP}/></div>
            <div style={{flex:1}}><TF label="Satuan" value={unit} onChange={setUnit} placeholder="lot/gram" isP={isP}/></div>
          </div>
          <button className={btn} onClick={add} disabled={!name.trim()}>+ Tambah</button>
        </div>
      </div>

      {invests.length===0&&<div className="card" style={{padding:"28px",textAlign:"center"}}><div style={{fontSize:36,marginBottom:8}}>📈</div><p style={{fontSize:isP?16:13,color:MT}}>Belum ada aset.</p></div>}
      {invests.map(inv=>{
        const g=(inv.now-inv.buy)*inv.qty,gp=pc(Math.abs(g),inv.buy*inv.qty||1);
        const col=TCOL[inv.type]||MT,colBg=TBG[inv.type]||"#F0F1F6",ic=IIC[inv.type]||"•";
        const isLoading=fetching[inv.id];
        const msg=fetchErr[inv.id]||"";
        const canFetch=inv.type==="saham"||inv.type==="crypto";
        return(
          <div key={inv.id} className="card" style={{padding:"16px",marginBottom:8,borderLeft:inv.type==="emas"?"3px solid #C8961E":""}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <div style={{display:"flex",gap:10,alignItems:"center",flex:1,minWidth:0}}>
                <div style={{width:38,height:38,borderRadius:11,background:colBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{ic}</div>
                <div>
                  <div style={{fontWeight:600,fontSize:isP?16:13,color:TXT}}>{inv.name}</div>
                  <div style={{fontSize:isP?13:10,color:MT}}>{inv.qty} {inv.unit} · Beli {rp(inv.buy)}</div>
                </div>
              </div>
              <div style={{textAlign:"right",flexShrink:0}}>
                <div style={{fontWeight:600,fontSize:isP?16:13}}>{rp(inv.now*inv.qty)}</div>
                <div style={{fontSize:isP?13:11,color:g>=0?S:R,fontWeight:600}}>{g>=0?"+":"-"}{rp(Math.abs(g))} ({gp}%)</div>
              </div>
              <button className="btn-x" style={{marginLeft:8}} onClick={()=>setData(d=>({...d,invests:d.invests.filter(x=>x.id!==inv.id)}))}>×</button>
            </div>
            <PBar v={Math.max(0,g)} max={inv.buy*inv.qty||1} color={g>=0?col:R}/>

            {/* Live price update */}
            <div style={{marginTop:10,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:6}}>
              <div style={{fontSize:isP?13:11,color:msg.includes("✓")?S:msg?R:MT}}>
                {msg||("Harga kini: "+rp(inv.now)+(inv.type==="emas"?"/gram":""))}
              </div>
              {canFetch?(
                <button className="btn-s" style={{fontSize:isP?13:11,padding:"5px 10px",background:isLoading?"#EEF1F8":""}}
                  onClick={()=>fetchPrice(inv)} disabled={isLoading}>
                  {isLoading?"Memuat...":"Perbarui Harga"}
                </button>
              ):(
                <AmtInput
                  onBlurSync={v=>{if(v>0)setData(d=>({...d,invests:d.invests.map(x=>x.id===inv.id?{...x,now:v}:x)}));}}
                  placeholder={"Update "+rp(inv.now)} isP={isP}/>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}


const BCAT=[
  {id:"operasional",l:"Operasional",ic:"⚙️",c:"#6366F1",bg:"#EEF2FF"},
  {id:"marketing",  l:"Marketing",  ic:"📣", c:"#EC4899",bg:"#FDF2F8"},
  {id:"inventory",  l:"Inventory",  ic:"📦", c:"#F59E0B",bg:"#FEF3C7"},
  {id:"payroll",    l:"Gaji/SDM",   ic:"👥", c:"#10B981",bg:"#D1FAE5"},
  {id:"tools",      l:"SaaS/Tools", ic:"💻", c:"#3B82F6",bg:"#DBEAFE"},
  {id:"pajak",      l:"Pajak",      ic:"🏛️", c:"#EF4444",bg:"#FEE2E2"},
  {id:"transport",  l:"Transport",  ic:"🚗", c:"#8B5CF6",bg:"#EDE9FE"},
  {id:"equipment",  l:"Equipment",  ic:"🔧", c:"#64748B",bg:"#F1F5F9"},
  {id:"ads",        l:"Iklan/Ads",  ic:"📱", c:"#F97316",bg:"#FFF7ED"},
  {id:"lainnya",    l:"Lainnya",    ic:"📂", c:"#6B7280",bg:"#F9FAFB"},
];
const RCAT=[
  {id:"client",     l:"Client/Jasa",  ic:"🤝"},
  {id:"produk",     l:"Penjualan",    ic:"🛒"},
  {id:"affiliate",  l:"Affiliate",    ic:"🔗"},
  {id:"ads_rev",    l:"Ads Revenue",  ic:"📺"},
  {id:"marketplace",l:"Marketplace",  ic:"🏪"},
  {id:"lainnya",    l:"Lainnya",      ic:"💰"},
];
const BAUTO=[
  {k:["canva","figma","notion","adobe","chatgpt","hosting","domain"],c:"tools"},
  {k:["meta ads","facebook ads","google ads","tiktok ads","iklan"],c:"ads"},
  {k:["gaji","salary","honor","upah"],c:"payroll"},
  {k:["grab","gojek","bensin","parkir","tol","ekspedisi"],c:"transport"},
  {k:["tokopedia","shopee","lazada"],c:"inventory"},
  {k:["pajak","ppn","pph","bpjs"],c:"pajak"},
  {k:["listrik","air","internet","sewa"],c:"operasional"},
];
const BCM=Object.fromEntries(BCAT.map(c=>[c.id,c]));

function PageBisnis({data,setData}){
  const {isY,isP,acc,BG,btn}=th(data.uxMode);
  const [view,setView]=useState("dashboard"); // dashboard | expense | revenue | produk
  const [eDesc,setEDesc]=useState(""); const [eCat,setECat]=useState("operasional"); const [eDate,setEDate]=useState(day());
  const [rDesc,setRDesc]=useState(""); const [rCat,setRCat]=useState("client");    const [rDate,setRDate]=useState(day());
  const [pName,setPName]=useState(""); const [pStok,setPStok]=useState("");
  const eRef=useRef(null),rRef=useRef(null),jRef=useRef(null),bRef=useRef(null);

  // Auto-detect business category
  function autoDetect(desc){
    const d=desc.toLowerCase();
    for(const r of BAUTO) if(r.k.some(k=>d.includes(k))) return r.c;
    return "operasional";
  }

  const txns=data.txns||[];
  const bizOut=txns.filter(t=>t.io==="out"&&t.bizCat);
  const bizIn =txns.filter(t=>t.io==="in" &&t.bizCat);
  const totalOut=bizOut.reduce((s,t)=>s+t.amt,0);
  const totalIn =bizIn.reduce((s,t)=>s+t.amt,0);
  const profit=totalIn-totalOut;

  // Profitability per expense category
  const byECat=Object.fromEntries(BCAT.map(c=>[c.id,{out:0,count:0}]));
  bizOut.forEach(t=>{ if(byECat[t.bizCat]) byECat[t.bizCat].out+=t.amt; byECat[t.bizCat].count++; });
  const byRCat=Object.fromEntries(RCAT.map(c=>[c.id,0]));
  bizIn.forEach(t=>{ if(byRCat[t.bizCat]!==undefined) byRCat[t.bizCat]+=t.amt; });

  // Products
  const prods=data.products||[];
  const tRev=prods.reduce((s,p)=>s+p.jual*p.stok,0);
  const tProfit=prods.reduce((s,p)=>s+(p.jual-p.beli)*p.stok,0);

  function addExpense(){
    const amt=readN(eRef); if(!eDesc.trim()||amt<=0) return;
    setData(d=>({...d,txns:[...d.txns,{id:Date.now(),desc:eDesc,amt,cat:"other",bizCat:eCat,io:"out",date:eDate,isBiz:true}]}));
    setEDesc(""); if(eRef.current) eRef.current.value="";
  }
  function addRevenue(){
    const amt=readN(rRef); if(!rDesc.trim()||amt<=0) return;
    setData(d=>({...d,txns:[...d.txns,{id:Date.now(),desc:rDesc,amt,cat:"other",bizCat:rCat,io:"in",date:rDate,isBiz:true}]}));
    setRDesc(""); if(rRef.current) rRef.current.value="";
  }
  function addProd(){
    const jual=readN(jRef),beli=readN(bRef); if(!pName.trim()||jual<=0) return;
    setData(d=>({...d,products:[...(d.products||[]),{id:Date.now(),name:pName,jual,beli,stok:parseInt(pStok)||0}]}));
    setPName("");setPStok("");if(jRef.current)jRef.current.value="";if(bRef.current)bRef.current.value="";
  }

  const VIEWS=["dashboard","expense","revenue","produk"];
  const VLBL=["Dashboard","Biaya","Revenue","Produk"];

  return(
    <div style={{padding:"0 0 24px",maxWidth:540,margin:"0 auto",background:BG,minHeight:"100vh"}}>
      {/* sub-nav */}
      <div style={{background:"#fff",borderBottom:"1px solid "+BD,display:"flex",overflowX:"auto",padding:"0 8px",position:"sticky",top:52,zIndex:90}}>
        {VIEWS.map((v,i)=>(
          <button key={v} className={"tab"+(view===v?" on":"")} style={{fontSize:11}} onClick={()=>setView(v)}>{VLBL[i]}</button>
        ))}
      </div>
      <div style={{padding:"16px 15px"}}>

      {/* ── DASHBOARD ── */}
      {view==="dashboard"&&(<>
        <h2 style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?26:18,fontWeight:700,color:TXT,marginBottom:14}}>Bisnis Overview</h2>

        {/* P&L summary */}
        <div style={{background:profit>=0?S:R,borderRadius:20,padding:"18px 20px",marginBottom:12,color:"#fff"}}>
          <p style={{fontSize:10,color:"rgba(255,255,255,.6)",textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:3}}>NET PROFIT / LOSS</p>
          <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:26,fontWeight:700,marginBottom:10}}>{profit>=0?"+":""}{rp(profit)}</div>
          <div style={{display:"flex",gap:20}}>
            <div><p style={{fontSize:9,color:"rgba(255,255,255,.6)",marginBottom:1}}>REVENUE</p><p style={{fontSize:13,fontWeight:600,color:"#A8F0C8"}}>+{rp(totalIn)}</p></div>
            <div><p style={{fontSize:9,color:"rgba(255,255,255,.6)",marginBottom:1}}>BIAYA</p><p style={{fontSize:13,fontWeight:600,color:"#FFAAA5"}}>-{rp(totalOut)}</p></div>
            <div><p style={{fontSize:9,color:"rgba(255,255,255,.6)",marginBottom:1}}>MARGIN</p><p style={{fontSize:13,fontWeight:600}}>{totalIn>0?Math.round(profit/totalIn*100):0}%</p></div>
          </div>
        </div>

        {/* Expense by category */}
        {totalOut>0&&(<>
          <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:15,fontWeight:600,color:TXT,marginBottom:10}}>Biaya per Kategori</p>
          {BCAT.filter(c=>byECat[c.id]?.out>0).sort((a,b)=>byECat[b.id].out-byECat[a.id].out).map(c=>{
            const spent=byECat[c.id].out,pct2=Math.round(spent/totalOut*100);
            return(
              <div key={c.id} style={{marginBottom:10}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                  <div style={{display:"flex",gap:7,alignItems:"center"}}>
                    <div style={{width:28,height:28,borderRadius:8,background:c.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>{c.ic}</div>
                    <span style={{fontSize:isP?15:12,color:TXT,fontWeight:500}}>{c.l}</span>
                  </div>
                  <div style={{display:"flex",gap:8}}>
                    <span style={{fontSize:11,color:MT}}>{rp(spent)}</span>
                    <span style={{fontSize:12,fontWeight:700,color:c.c,minWidth:28,textAlign:"right"}}>{pct2}%</span>
                  </div>
                </div>
                <PBar v={pct2} max={100} color={c.c}/>
              </div>
            );
          })}
        </>)}

        {/* Revenue by source */}
        {totalIn>0&&(<>
          <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:15,fontWeight:600,color:TXT,marginBottom:10,marginTop:14}}>Revenue per Sumber</p>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            {RCAT.filter(c=>byRCat[c.id]>0).sort((a,b)=>byRCat[b.id]-byRCat[a.id]).map(c=>(
              <div key={c.id} className="card" style={{flex:"1 1 100px",padding:"12px"}}>
                <div style={{fontSize:18,marginBottom:4}}>{c.ic}</div>
                <div style={{fontSize:10,color:MT,marginBottom:2}}>{c.l}</div>
                <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:700,color:S}}>{rp(byRCat[c.id])}</div>
                <div style={{fontSize:10,color:MT}}>{totalIn>0?Math.round(byRCat[c.id]/totalIn*100):0}%</div>
              </div>
            ))}
          </div>
        </>)}

        {/* Produk summary */}
        {prods.length>0&&(
          <div className="card" style={{padding:"14px 16px",marginTop:14,borderLeft:"3px solid "+G}}>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:15,fontWeight:600,color:TXT,marginBottom:8}}>📦 Produk</p>
            <div style={{display:"flex",gap:8}}>
              {[{l:"Omzet",v:rp(tRev),c:N},{l:"Profit",v:rp(tProfit),c:S},{l:"Produk",v:prods.length+" item",c:G}].map((x,i)=>(
                <div key={i} style={{flex:1,textAlign:"center"}}>
                  <p style={{fontSize:10,color:MT,marginBottom:2}}>{x.l}</p>
                  <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:700,color:x.c}}>{x.v}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {bizOut.length===0&&bizIn.length===0&&(
          <div className="card" style={{padding:"28px",textAlign:"center",marginTop:12}}>
            <div style={{fontSize:38,marginBottom:8}}>📊</div>
            <p style={{fontSize:13,color:MT}}>Belum ada data bisnis. Catat biaya atau revenue di tab di atas.</p>
          </div>
        )}
      </>)}

      {/* ── EXPENSE ── */}
      {view==="expense"&&(<>
        <h2 style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?26:18,fontWeight:700,color:TXT,marginBottom:14}}>Catat Biaya Bisnis</h2>
        <div className="card" style={{padding:"16px",marginBottom:12}}>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            <TF label="Deskripsi" value={eDesc} onChange={v=>{setEDesc(v);if(v.length>2)setECat(autoDetect(v));}} placeholder="Canva, Meta Ads, Gaji..." isP={isP}/>
            {eDesc.length>2&&<p style={{fontSize:10,color:BCM[eCat]?.c||MT,fontWeight:600,marginTop:-4}}>⚡ Auto: {BCM[eCat]?.ic} {BCM[eCat]?.l}</p>}
            <AmtInput label="Jumlah" inputRef={eRef} placeholder="0" isP={isP}/>
            <div style={{display:"flex",gap:9}}>
              <div style={{flex:1}}>
                <label style={{fontSize:11,fontWeight:600,color:MT,letterSpacing:"0.07em",textTransform:"uppercase",display:"block",marginBottom:5}}>Kategori</label>
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  {BCAT.map(c=>(
                    <button key={c.id} onClick={()=>setECat(c.id)}
                      style={{padding:"5px 9px",borderRadius:8,border:"1.5px solid "+(eCat===c.id?c.c:BD),
                        background:eCat===c.id?c.bg:"#fff",color:eCat===c.id?c.c:MT,
                        fontSize:11,cursor:"pointer",transition:"all .15s"}}>
                      {c.ic} {c.l}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <TF label="Tanggal" value={eDate} onChange={setEDate} type="date" isP={isP}/>
            <button className={btn} onClick={addExpense} disabled={!eDesc.trim()}>+ Catat Biaya</button>
          </div>
        </div>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:600,color:TXT,marginBottom:8}}>Riwayat Biaya</p>
        {bizOut.length===0&&<p style={{fontSize:13,color:MT,textAlign:"center",padding:"16px 0"}}>Belum ada biaya bisnis.</p>}
        {[...bizOut].reverse().slice(0,20).map(t=>{
          const c=BCM[t.bizCat]||BCM.lainnya;
          return(
            <div key={t.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:"1px solid "+BD}}>
              <div style={{display:"flex",gap:9,alignItems:"center",flex:1,minWidth:0}}>
                <div style={{width:32,height:32,borderRadius:9,background:c.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,flexShrink:0}}>{c.ic}</div>
                <div style={{minWidth:0}}>
                  <div style={{fontWeight:500,fontSize:13,color:TXT,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.desc}</div>
                  <div style={{fontSize:10,color:MT}}>{t.date} · {c.l}</div>
                </div>
              </div>
              <div style={{display:"flex",gap:6,alignItems:"center",flexShrink:0}}>
                <span style={{fontWeight:600,color:R,fontSize:13}}>-{rp(t.amt)}</span>
                <button className="btn-x" onClick={()=>setData(d=>({...d,txns:d.txns.filter(x=>x.id!==t.id)}))}>×</button>
              </div>
            </div>
          );
        })}
      </>)}

      {/* ── REVENUE ── */}
      {view==="revenue"&&(<>
        <h2 style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?26:18,fontWeight:700,color:TXT,marginBottom:14}}>Catat Revenue</h2>
        <div className="card" style={{padding:"16px",marginBottom:12}}>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            <TF label="Deskripsi" value={rDesc} onChange={setRDesc} placeholder="Invoice client, penjualan..." isP={isP}/>
            <AmtInput label="Jumlah" inputRef={rRef} placeholder="0" isP={isP}/>
            <div>
              <label style={{fontSize:11,fontWeight:600,color:MT,letterSpacing:"0.07em",textTransform:"uppercase",display:"block",marginBottom:5}}>Sumber Revenue</label>
              <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                {RCAT.map(c=>(
                  <button key={c.id} onClick={()=>setRCat(c.id)}
                    style={{padding:"5px 9px",borderRadius:8,border:"1.5px solid "+(rCat===c.id?S:BD),
                      background:rCat===c.id?SL:"#fff",color:rCat===c.id?S:MT,
                      fontSize:11,cursor:"pointer",transition:"all .15s"}}>
                    {c.ic} {c.l}
                  </button>
                ))}
              </div>
            </div>
            <TF label="Tanggal" value={rDate} onChange={setRDate} type="date" isP={isP}/>
            <button className={btn} onClick={addRevenue} disabled={!rDesc.trim()}>+ Catat Revenue</button>
          </div>
        </div>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:600,color:TXT,marginBottom:8}}>Riwayat Revenue</p>
        {bizIn.length===0&&<p style={{fontSize:13,color:MT,textAlign:"center",padding:"16px 0"}}>Belum ada revenue bisnis.</p>}
        {[...bizIn].reverse().slice(0,20).map(t=>{
          const c=RCAT.find(x=>x.id===t.bizCat)||RCAT[RCAT.length-1];
          return(
            <div key={t.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:"1px solid "+BD}}>
              <div style={{display:"flex",gap:9,alignItems:"center",flex:1,minWidth:0}}>
                <div style={{width:32,height:32,borderRadius:9,background:SL,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,flexShrink:0}}>{c.ic}</div>
                <div style={{minWidth:0}}>
                  <div style={{fontWeight:500,fontSize:13,color:TXT,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.desc}</div>
                  <div style={{fontSize:10,color:MT}}>{t.date} · {c.l}</div>
                </div>
              </div>
              <div style={{display:"flex",gap:6,alignItems:"center",flexShrink:0}}>
                <span style={{fontWeight:600,color:S,fontSize:13}}>+{rp(t.amt)}</span>
                <button className="btn-x" onClick={()=>setData(d=>({...d,txns:d.txns.filter(x=>x.id!==t.id)}))}>×</button>
              </div>
            </div>
          );
        })}
      </>)}

      {/* ── PRODUK ── */}
      {view==="produk"&&(<>
        <h2 style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?26:18,fontWeight:700,color:TXT,marginBottom:14}}>Produk &amp; BEP</h2>
        <div className="card" style={{padding:"16px",marginBottom:12}}>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            <TF label="Nama Produk" value={pName} onChange={setPName} placeholder="Kopi Susu..." isP={isP}/>
            <div style={{display:"flex",gap:9}}>
              <div style={{flex:1}}><AmtInput label="Harga Jual" inputRef={jRef} placeholder="0" isP={isP}/></div>
              <div style={{flex:1}}><AmtInput label="Harga Beli/HPP" inputRef={bRef} placeholder="0" isP={isP}/></div>
            </div>
            <TF label="Stok Awal" value={pStok} onChange={setPStok} type="number" placeholder="0" isP={isP}/>
            <button className={btn} onClick={addProd} disabled={!pName.trim()}>+ Tambah Produk</button>
          </div>
        </div>
        {prods.length===0&&<div className="card" style={{padding:"28px",textAlign:"center"}}><div style={{fontSize:36,marginBottom:8}}></div><p style={{fontSize:13,color:MT}}>Belum ada produk.</p></div>}
        {prods.map(p=>{
          const m=p.jual-p.beli,profit=m*p.stok,bepU=m>0?Math.ceil(p.beli*p.stok/m):0,roi=p.beli>0?Math.round(m/p.beli*100):0;
          return(
            <div key={p.id} className="card" style={{padding:"15px",marginBottom:10,borderLeft:profit>0?"3px solid "+S:"3px solid "+R}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                <div>
                  <div style={{fontWeight:700,fontSize:isP?17:14,color:TXT}}>{p.name}</div>
                  <div style={{fontSize:11,color:MT,marginTop:2}}>Jual {rp(p.jual)} · HPP {rp(p.beli)} · Margin {rp(m)}</div>
                </div>
                <button className="btn-x" onClick={()=>setData(d=>({...d,products:d.products.filter(x=>x.id!==p.id)}))}>×</button>
              </div>
              <div style={{background:"#F7F4EF",borderRadius:10,padding:"10px 12px",marginBottom:10}}>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7}}>
                  {[{l:"BEP Unit",v:bepU+" unit"},{l:"BEP Omzet",v:rp(bepU*p.jual)},{l:"ROI",v:roi+"%"},{l:"Profit Stok",v:rp(profit)}].map((x,i)=>(
                    <div key={i} style={{background:"#fff",borderRadius:8,padding:"7px 10px",border:"1px solid "+BD}}>
                      <div style={{fontSize:9,color:MT,marginBottom:2,fontWeight:600}}>{x.l}</div>
                      <div style={{fontSize:isP?16:12,fontWeight:700,color:TXT}}>{x.v}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}}>
                <span style={{fontSize:11,color:MT}}>Stok {p.stok}:</span>
                {[-10,-1,1,10].map(d=>(
                  <button key={d} className="btn-s" onClick={()=>setData(dd=>({...dd,products:dd.products.map(x=>x.id===p.id?{...x,stok:Math.max(0,x.stok+d)}:x)}))}>{d>0?"+"+d:d}</button>
                ))}
              </div>
              {p.stok===0&&<p style={{marginTop:6,fontSize:11,color:R,fontWeight:700}}>Stok habis.</p>}
              {p.stok>0&&p.stok<5&&<p style={{marginTop:6,fontSize:11,color:R,fontWeight:600}}>⚠ Hampir habis!</p>}
            </div>
          );
        })}
      </>)}

      </div>
    </div>
  );
}

function PageAnalitik({data}){
  const {isY,isP,BG}=th(data.uxMode);
  const txns=data.txns||[];
  const out=txns.filter(t=>t.io==="out").reduce((s,t)=>s+t.amt,0);
  const inAmt=txns.filter(t=>t.io==="in").reduce((s,t)=>s+t.amt,0);
  const bal=(data.income+inAmt)-out;
  const daysElapsed=Math.max(new Date().getDate(),1);
  const daysInMonth=new Date(new Date().getFullYear(),new Date().getMonth()+1,0).getDate();
  const daily=out/daysElapsed;
  const projectedOut=daily*daysInMonth;
  const pred=(data.income+inAmt)-projectedOut;
  const pv=(data.invests||[]).reduce((s,i)=>s+i.now*i.qty,0);
  const pc2=(data.invests||[]).reduce((s,i)=>s+i.buy*i.qty,0);
  const wk=WEEK.map(w=>({l:w.label,v:txns.filter(t=>t.io==="out"&&t.date===w.date).reduce((s,t)=>s+t.amt,0)}));
  const byCat=Object.fromEntries(CATS.map(c=>[c.id,txns.filter(t=>t.io==="out"&&t.cat===c.id).reduce((s,t)=>s+t.amt,0)]));
  return(
    <div style={{padding:"18px 15px",maxWidth:540,margin:"0 auto",background:BG,minHeight:"100vh"}}>
      <h2 className="u0" style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?30:22,fontWeight:700,color:TXT,marginBottom:16}}>Analitik</h2>
      <div className="card u1" style={{padding:"18px",marginBottom:12}}>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?20:15,fontWeight:600,color:TXT,marginBottom:12}}>Tren 7 Hari</p>
        <Bar data={wk} color={isY?"#A855F7":R} h={56}/>
        <div style={{display:"flex",justifyContent:"space-between",marginTop:8}}>
          <span style={{fontSize:11,color:MT}}>Rata-rata/hari: {rp(Math.round(out/7))}</span>
          <span style={{fontSize:11,color:R,fontWeight:600}}>Total: {rp(out)}</span>
        </div>
      </div>

      <div className="card u3" style={{padding:"18px",marginBottom:12}}>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?20:15,fontWeight:600,color:TXT,marginBottom:12}}>Per Kategori</p>
        {out===0?<p style={{fontSize:13,color:MT}}>Belum ada data.</p>
          :CATS.filter(c=>byCat[c.id]>0).sort((a,b)=>(byCat[b.id]||0)-(byCat[a.id]||0)).map(ct=>{
              const sp=byCat[ct.id]||0,pp=Math.round(sp/out*100);
              return(<div key={ct.id} style={{marginBottom:12}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                  <div style={{display:"flex",gap:6,alignItems:"center"}}><span>{ct.ic}</span><span style={{fontSize:isP?16:13,color:TXT}}>{ct.l}</span></div>
                  <div style={{display:"flex",gap:8}}><span style={{fontSize:11,color:MT}}>{rp(sp)}</span><span style={{fontSize:12,fontWeight:700,color:ct.c,minWidth:30,textAlign:"right"}}>{pp}%</span></div>
                </div>
                <PBar v={pp} max={100} color={ct.c}/>
              </div>);
            })
        }
      </div>
      <div className="card" style={{padding:"18px",marginBottom:12,borderLeft:"3px solid "+P}}>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?20:15,fontWeight:600,color:TXT,marginBottom:12}}>Prediksi Akhir Bulan</p>
        <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?30:22,fontWeight:700,color:pred>=0?S:R,marginBottom:12}}>{rp(pred)}</div>
        <div style={{display:"flex",flexDirection:"column",gap:7}}>
          {[
            {l:"Pemasukan bulan ini",   v:rp((data.income||0)+inAmt)},
            {l:"Pengeluaran sejauh ini",v:rp(out)},
            {l:"Rata-rata/hari",        v:rp(Math.round(daily))},
            {l:"Proyeksi pengeluaran",  v:rp(Math.round(projectedOut))},
            {l:"Hari tersisa",          v:(daysInMonth-daysElapsed)+" hari"},
          ].map((x,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",fontSize:isP?14:12,borderBottom:i<4?"1px solid "+BD:"",paddingBottom:i<4?6:0}}>
              <span style={{color:MT}}>{x.l}</span>
              <span style={{fontWeight:600,color:TXT}}>{x.v}</span>
            </div>
          ))}
        </div>
        <p style={{fontSize:isP?14:12,color:pred>=0?S:R,fontWeight:600,marginTop:10}}>
          {pred<0?"Perlu hemat "+rp(Math.abs(pred))+" lagi":"Aman — sisa "+rp(pred)+" di akhir bulan"}
        </p>
      </div>
    </div>
  );
}

/* ════ PAGE AI ════ */
function PageCatatan({data,setData}){
  const {isY,isP,BG,btn}=th(data.uxMode);
  const [title,setTitle]=useState(""); const [body,setBody]=useState(""); const [tag,setTag]=useState(NTAGS[0]);
  const [editId,setEditId]=useState(null); const [search,setSearch]=useState("");
  const [copy,setCopy]=useState({show:false,text:""});

  function save(){
    if(!title.trim())return;
    if(editId){setData(d=>({...d,notes:d.notes.map(n=>n.id===editId?{...n,title,body,tag,date:day()}:n)}));setEditId(null);}
    else{setData(d=>({...d,notes:[...d.notes,{id:Date.now(),title,body,tag,pinned:false,date:day()}]}));}
    setTitle("");setBody("");setTag(NTAGS[0]);
  }

  const notes=data.notes||[];
  const q=search.toLowerCase();
  const filtered=[...notes].sort((a,b)=>b.pinned-a.pinned).filter(n=>!q||n.title.toLowerCase().includes(q)||n.body.toLowerCase().includes(q));

  return(
    <div style={{padding:"18px 15px",maxWidth:540,margin:"0 auto",background:BG,minHeight:"100vh"}}>
      <CopyModal show={copy.show} onClose={()=>setCopy({show:false,text:""})} text={copy.text} title="Bagikan Catatan"/>
      <h2 className="u0" style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?30:22,fontWeight:isY?900:700,color:isY?"#6C63FF":TXT,marginBottom:14}}>{"Catatan"}</h2>
      <div className="u1" style={{marginBottom:10}}><TF value={search} onChange={setSearch} placeholder="🔍 Cari..." isP={isP}/></div>
      <div className="card u2" style={{padding:"16px",marginBottom:12}}>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:15,fontWeight:600,color:TXT,marginBottom:10}}>{editId?"✏️ Edit":"+ Baru"}</p>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          <TF label="Judul" value={title} onChange={setTitle} placeholder="Judul catatan..." isP={isP}/>
          <TF label="Isi" value={body} onChange={setBody} placeholder="Tulis apa saja..." multi isP={isP}/>
          <SF label="Tag" value={tag} onChange={setTag} opts={NTAGS.map(t=>({v:t,l:t}))} isP={isP}/>
          <div style={{display:"flex",gap:8}}>
            <button className={btn} onClick={save} disabled={!title.trim()} style={{flex:2}}>{editId?"Simpan":"+ Tambah"}</button>
            {editId&&<button className="btn-g" onClick={()=>{setEditId(null);setTitle("");setBody("");}} style={{flex:1}}>Batal</button>}
          </div>
        </div>
      </div>
      {filtered.length===0&&<p style={{fontSize:13,color:MT,textAlign:"center",padding:"16px 0"}}>{search?"Tidak ditemukan.":"Belum ada catatan."}</p>}
      {filtered.map(n=>{
        const tc=TC[n.tag]||{bg:NL,c:N};
        return(<div key={n.id} className="nc" style={{marginBottom:10,borderLeft:n.pinned?"3px solid "+G:"1px solid "+BD}} onClick={()=>{setTitle(n.title);setBody(n.body);setTag(n.tag);setEditId(n.id);}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontWeight:600,fontSize:isP?17:14,color:TXT,marginBottom:3}}>{n.title}</div>
              <span style={{display:"inline-block",padding:"2px 8px",borderRadius:99,fontSize:10,fontWeight:600,background:tc.bg,color:tc.c,marginRight:4}}>{n.tag}</span>
              <span style={{fontSize:10,color:MT}}>{n.date}</span>
            </div>
            <div style={{display:"flex",gap:4,flexShrink:0,marginLeft:8}} onClick={e=>e.stopPropagation()}>
              <button className="btn-s" style={{padding:"4px 8px"}} onClick={()=>setData(d=>({...d,notes:d.notes.map(x=>x.id===n.id?{...x,pinned:!x.pinned}:x)}))}>
                {n.pinned?"Unpin":"Pin"}
              </button>
              <button className="btn-s" style={{padding:"4px 8px"}} onClick={()=>setCopy({show:true,text:n.title+"\n\n"+n.body+"\n\n— e-count"})}>🔗</button>
              <button className="btn-x" onClick={()=>setData(d=>({...d,notes:d.notes.filter(x=>x.id!==n.id)}))}>×</button>
            </div>
          </div>
          {n.body&&<p style={{fontSize:isP?15:12,color:MT,lineHeight:1.6,overflow:"hidden",display:"-webkit-box",WebkitLineClamp:3,WebkitBoxOrient:"vertical"}}>{n.body}</p>}
        </div>);
      })}
    </div>
  );
}

function PagePengaturan({data,setData,userName,authEmail,accType,logout}){
  const {isY,isP,BG,btn}=th(data.uxMode);
  const [np,setNp]=useState(""); const [cp,setCp]=useState(""); const [pm,setPm]=useState("");
  const [copy,setCopy]=useState({show:false,text:""});

  function savePin(){
    if(np.length!==4){setPm("PIN harus 4 digit.");return;}
    if(np!==cp){setPm("PIN tidak cocok.");return;}
    setData(d=>({...d,pin:np}));setNp("");setCp("");setPm("PIN berhasil disimpan");
  }

  return(
    <div style={{padding:"18px 15px",maxWidth:540,margin:"0 auto",background:BG,minHeight:"100vh"}}>
      <CopyModal show={copy.show} onClose={()=>setCopy({show:false,text:""})} text={copy.text} title="Link Aplikasi"/>
      <h2 className="u0" style={{fontFamily:"'DM Sans',sans-serif",fontSize:isP?30:22,fontWeight:700,color:TXT,marginBottom:16}}>Pengaturan</h2>
      <div className="card u1" style={{padding:"16px",marginBottom:11}}>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:15,fontWeight:600,color:TXT,marginBottom:12}}>Profil</p>
        <div style={{display:"flex",gap:11,alignItems:"center",marginBottom:14}}>
          <div style={{width:46,height:46,borderRadius:"50%",background:NL,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,fontWeight:700,color:N}}>{(userName||"?").charAt(0).toUpperCase()}</div>
          <div><div style={{fontWeight:600,fontSize:15,color:TXT}}>{userName}</div><div style={{fontSize:12,color:MT}}>{authEmail} · {accType==="bisnis"?"Bisnis":"Individu"}</div></div>
        </div>
        <AmtInput label="Pemasukan Bulanan" onBlurSync={v=>setData(d=>({...d,income:v}))} placeholder="8.000.000" isP={isP}/>
        {data.income>0&&<p style={{fontSize:11,color:MT,marginTop:5}}>Saat ini: {rp(data.income)}</p>}
      </div>
      <div className="card u2" style={{padding:"16px",marginBottom:11}}>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:15,fontWeight:600,color:TXT,marginBottom:12}}>Tampilan</p>
        {[{v:"modern",ic:"✨",l:"Modern",s:"Elegan dan bersih"},{v:"youth",ic:"⚡",l:"Anak Muda",s:"Vibrant, santai"},{v:"parent",ic:"👨‍👩‍👧",l:"Orang Tua",s:"Font besar, formal"}].map(m=>(
          <div key={m.v} onClick={()=>setData(d=>({...d,uxMode:m.v}))}
            style={{display:"flex",gap:11,alignItems:"center",padding:"12px",borderRadius:12,marginBottom:8,background:data.uxMode===m.v?NL:"#F5F1EB",border:"1.5px solid "+(data.uxMode===m.v?N:BD),cursor:"pointer"}}>
            <span style={{fontSize:22,flexShrink:0}}>{m.ic}</span>
            <div style={{flex:1}}><div style={{fontWeight:600,fontSize:14,color:TXT}}>{m.l}</div><div style={{fontSize:11,color:MT}}>{m.s}</div></div>
            {data.uxMode===m.v&&<div style={{width:8,height:8,borderRadius:"50%",background:N}}/>}
          </div>
        ))}
      </div>
      <div className="card u3" style={{padding:"16px",marginBottom:11}}>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:15,fontWeight:600,color:TXT,marginBottom:6}}>🔐 PIN</p>
        <p style={{fontSize:12,color:MT,marginBottom:12}}>{data.pin?"PIN aktif.":"Belum ada PIN."}</p>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          <TF label="PIN Baru (4 digit)" value={np} onChange={v=>{if(v.length<=4&&/^\d*$/.test(v))setNp(v);}} type="password" placeholder="••••" isP={isP}/>
          <TF label="Konfirmasi PIN" value={cp} onChange={v=>{if(v.length<=4&&/^\d*$/.test(v))setCp(v);}} type="password" placeholder="••••" isP={isP}/>
          {pm&&<p style={{fontSize:12,color:pm.includes("✓")?S:R}}>{pm}</p>}
          <button className={btn} onClick={savePin} disabled={np.length!==4}>Simpan PIN</button>
          {data.pin&&<button className="btn-g" style={{color:R,borderColor:R}} onClick={()=>{setData(d=>({...d,pin:""}));setPm("PIN dihapus.");}}>Hapus PIN</button>}
        </div>
      </div>
      <div className="card" style={{padding:"16px",marginBottom:11}}>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:15,fontWeight:600,color:TXT,marginBottom:10}}>🔗 Bagikan Aplikasi</p>
        <button className="btn-g" onClick={()=>setCopy({show:true,text:"Aplikasi e-count\n\nFitur: Catat transaksi, Tabungan, Investasi, AI Mood Tracker, Bisnis\n\nBuka Claude.ai dan cari e-count!"})}>Salin Info Aplikasi</button>
      </div>
      <button className="btn-g" onClick={logout} style={{marginBottom:24}}>Keluar dari Akun</button>
    </div>
  );
}


export default function App(){
  const [screen,setScreen]=useState("landing");
  const [accType,setAccType]=useState(null);
  const [userName,setUserName]=useState("");
  const [authEmail,setAuthEmail]=useState("");
  const [tab,setTab]=useState("Beranda");
  const [data,setData]=useState(mkE());
  const [pinLocked,setPinLocked]=useState(false);
  const [pinIn,setPinIn]=useState(""); const [pinErr,setPinErr]=useState(false);
  const [rName,setRName]=useState(""); const [rEmail,setREmail]=useState(""); const [rPass,setRPass]=useState(""); const [rType,setRType]=useState(null); const [rErr,setRErr]=useState("");
  const [lEmail,setLEmail]=useState(""); const [lPass,setLPass]=useState(""); const [lErr,setLErr]=useState("");
  const [riItems,setRiItems]=useState([{id:1,desc:"Gaji",amt:0,freq:"monthly"},{id:2,desc:"Uang Jajan",amt:0,freq:"weekly"}]);

  useEffect(()=>{
    if(!authEmail)return;
    try{localStorage.setItem(DK(authEmail),JSON.stringify({...data,userName,accType}));}catch(_){}
  },[data,userName,accType,authEmail]);

  function register(){
    if(!rType){setRErr("Pilih jenis akun.");return;}
    if(!rName.trim()){setRErr("Nama wajib.");return;}
    if(!rEmail.trim()){setRErr("Email wajib.");return;}
    if(rPass.length<6){setRErr("Password min 6 karakter.");return;}
    try{if(localStorage.getItem(AK(rEmail))){setRErr("Email sudah terdaftar.");return;}}catch(_){}
    try{localStorage.setItem(AK(rEmail),JSON.stringify({name:rName,pass:rPass,type:rType}));}catch(_){}
    setUserName(rName);setAccType(rType);setAuthEmail(rEmail);
    setData(mkE());setTab("Beranda");
    if(rType!=="bisnis") setScreen("setup");
    else setScreen("app");
  }

  function login(demo){
    if(demo){
      const d=mkD();
      setUserName("Demo User");setAccType("bisnis");setAuthEmail("demo@demo.com");
      setData(d);if(d.pin)setPinLocked(true);
      setTab("Beranda");setScreen("app");return;
    }
    if(!lEmail.trim()){setLErr("Email wajib.");return;}
    let acc=null;
    try{acc=JSON.parse(localStorage.getItem(AK(lEmail)));}catch(_){}
    if(!acc){setLErr("Akun tidak ditemukan.");return;}
    if(acc.pass!==lPass){setLErr("Password salah.");return;}
    setUserName(acc.name);setAccType(acc.type);setAuthEmail(lEmail);
    let saved=null;
    try{saved=JSON.parse(localStorage.getItem(DK(lEmail)));}catch(_){}
    const d={...mkE(),...(saved||{})};
    setData(d);if(d.pin)setPinLocked(true);
    setTab("Beranda");
    const isNew=!saved||(saved.txns||[]).length===0;
    if(acc.type!=="bisnis"&&isNew) setScreen("setup");
    else setScreen("app");
  }

  function logout(){setScreen("landing");setAuthEmail("");setUserName("");setAccType(null);setPinLocked(false);setData(mkE());}

  const TABS=accType==="bisnis"
    ?["Beranda","Catat","Tabung","Tagihan","Bisnis","Analitik","Catatan","Atur"]
    :["Beranda","Catat","Tabung","Tagihan","Investasi","Analitik","Catatan","Atur"];
  const TICO={"Beranda":"","Catat":"","Tabung":"","Tagihan":"","Investasi":"","Bisnis":"","Analitik":"","Catatan":"","Atur":""};

  const Logo=()=>(<span style={{fontFamily:"'DM Sans',sans-serif",fontSize:18,fontWeight:700,color:N}}>e-<span style={{color:G}}>count</span></span>);

  if(screen==="landing") return(
    <>
      <style>{CSS}</style>
      <div style={{background:"#F5F1EB",minHeight:"100vh"}}>
        <div style={{background:"#fff",borderBottom:"1px solid "+BD,padding:"14px 18px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <Logo/>
          <div style={{display:"flex",gap:9}}>
            <button className="btn-g" style={{width:"auto",padding:"8px 16px",fontSize:13}} onClick={()=>setScreen("login")}>Masuk</button>
            <button className="btn-p" style={{width:"auto",padding:"8px 16px",fontSize:13}} onClick={()=>setScreen("register")}>Daftar</button>
          </div>
        </div>
        <div style={{maxWidth:480,margin:"0 auto",padding:"36px 18px 28px",textAlign:"center"}}>
          <div className="u0" style={{display:"inline-block",background:GL,borderRadius:99,padding:"5px 16px",marginBottom:16}}>
            <span style={{fontSize:12,fontWeight:600,color:G}}>✦ Individu &amp; Bisnis</span>
          </div>
          <h1 className="u1" style={{fontFamily:"'DM Sans',sans-serif",fontSize:32,fontWeight:700,color:TXT,lineHeight:1.2,marginBottom:12}}>
            Kendali Penuh<br/><em style={{color:N}}>Keuanganmu</em>
          </h1>
          <p className="u2" style={{fontSize:14,color:MT,lineHeight:1.7,marginBottom:26}}>Catat, analisis, rencanakan — simpel dan elegan.</p>
          <div className="u3 float" style={{marginBottom:28}}>
            <svg viewBox="0 0 280 180" fill="none" style={{width:"100%",maxWidth:260,margin:"0 auto",display:"block"}}>
              <circle cx="140" cy="90" r="80" fill={NL}/>
              <rect x="45" y="60" width="160" height="95" rx="14" fill="#fff" stroke={BD} strokeWidth="1"/>
              <rect x="45" y="60" width="160" height="32" rx="14" fill={N}/>
              <rect x="45" y="76" width="160" height="16" fill={N}/>
              <rect x="61" y="70" width="18" height="13" rx="3" fill={G} opacity=".9"/>
              <rect x="62" y="137" width="12" height="16" rx="3" fill={BD}/>
              <rect x="79" y="129" width="12" height="24" rx="3" fill={BD}/>
              <rect x="96" y="122" width="12" height="31" rx="3" fill={N} opacity=".65"/>
              <rect x="113" y="114" width="12" height="39" rx="3" fill={N}/>
              <rect x="130" y="120" width="12" height="33" rx="3" fill={G} opacity=".8"/>
            </svg>
          </div>
          <div className="u4" style={{display:"flex",gap:9,justifyContent:"center",flexWrap:"wrap"}}>
            <button className="btn-p" style={{width:"auto",padding:"12px 26px"}} onClick={()=>setScreen("register")}>Mulai Gratis →</button>
            <button className="btn-g" style={{width:"auto",padding:"11px 22px"}} onClick={()=>login(true)}>Lihat Demo</button>
          </div>
        </div>
      </div>
    </>
  );

  if(screen==="register") return(
    <>
      <style>{CSS}</style>
      <div style={{background:"#F5F1EB",minHeight:"100vh",display:"flex",flexDirection:"column"}}>
        <div style={{background:"#fff",borderBottom:"1px solid "+BD,padding:"14px 18px",display:"flex",alignItems:"center",gap:11}}>
          <button onClick={()=>setScreen("landing")} style={{background:"none",border:"none",cursor:"pointer",fontSize:22,color:MT,lineHeight:1,padding:"0 4px",fontFamily:"inherit"}}>‹</button>
          <Logo/><span style={{fontSize:13,color:MT}}>Daftar</span>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"22px 18px 36px"}}>
          <p style={{fontSize:11,fontWeight:600,color:MT,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:9}}>Jenis Akun</p>
          <div style={{display:"flex",gap:9,marginBottom:18}}>
            {[{k:"individu",ic:"👤",t:"Individu",s:"Keuangan pribadi"},{k:"bisnis",ic:"🏢",t:"Bisnis",s:"Keuangan usaha"}].map(m=>(
              <div key={m.k} className={"type-card"+(rType===m.k?" on":"")} onClick={()=>setRType(m.k)}>
                <div style={{fontSize:26,marginBottom:6}}>{m.ic}</div>
                <div style={{fontWeight:700,fontSize:14,color:rType===m.k?N:TXT}}>{m.t}</div>
                <div style={{fontSize:11,color:MT,marginTop:2}}>{m.s}</div>
              </div>
            ))}
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:13,marginBottom:18}}>
            <TF label="Nama Lengkap" value={rName} onChange={setRName} placeholder="Nama kamu"/>
            <TF label="Email" value={rEmail} onChange={setREmail} type="email" placeholder="email@contoh.com"/>
            <TF label="Password" value={rPass} onChange={setRPass} type="password" placeholder="Minimal 6 karakter"/>
          </div>
          {rErr&&<p style={{fontSize:13,color:R,marginBottom:13,textAlign:"center"}}>{rErr}</p>}
          <button className="btn-p" onClick={register} style={{marginBottom:13}}>Buat Akun →</button>
          <p style={{textAlign:"center",fontSize:13,color:MT}}>Sudah punya akun? <span style={{color:N,cursor:"pointer",fontWeight:600}} onClick={()=>setScreen("login")}>Masuk</span></p>
        </div>
      </div>
    </>
  );

  if(screen==="login") return(
    <>
      <style>{CSS}</style>
      <div style={{background:"#F5F1EB",minHeight:"100vh",display:"flex",flexDirection:"column"}}>
        <div style={{background:"#fff",borderBottom:"1px solid "+BD,padding:"14px 18px",display:"flex",alignItems:"center",gap:11}}>
          <button onClick={()=>setScreen("landing")} style={{background:"none",border:"none",cursor:"pointer",fontSize:22,color:MT,lineHeight:1,padding:"0 4px",fontFamily:"inherit"}}>‹</button>
          <Logo/><span style={{fontSize:13,color:MT}}>Masuk</span>
        </div>
        <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:"22px 18px"}}>
          <div style={{width:"100%",maxWidth:380}}>
            <div style={{textAlign:"center",marginBottom:24}}>
              <div style={{fontSize:38,marginBottom:8}}></div>
              <h2 style={{fontFamily:"'DM Sans',sans-serif",fontSize:21,fontWeight:700,color:TXT,marginBottom:4}}>Selamat datang</h2>
              <p style={{fontSize:13,color:MT}}>Masuk ke akun e-count kamu</p>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:13,marginBottom:16}}>
              <TF label="Email" value={lEmail} onChange={setLEmail} type="email" placeholder="email@contoh.com"/>
              <TF label="Password" value={lPass} onChange={setLPass} type="password" placeholder="Password kamu"/>
            </div>
            {lErr&&<p style={{fontSize:13,color:R,marginBottom:13,textAlign:"center"}}>{lErr}</p>}
            <button className="btn-p" onClick={()=>login(false)} style={{marginBottom:11}}>Masuk →</button>
            <p style={{textAlign:"center",fontSize:12,color:MT,marginBottom:8}}>
              Demo: <span style={{color:G,fontWeight:600,cursor:"pointer"}} onClick={()=>login(true)}>Coba tanpa akun</span>
            </p>
            <p style={{textAlign:"center",fontSize:13,color:MT}}>
              Belum punya akun? <span style={{color:N,cursor:"pointer",fontWeight:600}} onClick={()=>setScreen("register")}>Daftar</span>
            </p>
          </div>
        </div>
      </div>
    </>
  );

  if(screen==="setup") return(
    <>
      <style>{CSS}</style>
      <div style={{background:"#F5F1EB",minHeight:"100vh"}}>
        <div style={{background:"#fff",borderBottom:"1px solid "+BD,padding:"14px 18px"}}>
          <Logo/>
        </div>
        <div style={{maxWidth:480,margin:"0 auto",padding:"28px 18px 40px"}}>
          <div style={{textAlign:"center",marginBottom:28}}>
            <div style={{fontSize:42,marginBottom:10}}></div>
            <h2 style={{fontFamily:"'DM Sans',sans-serif",fontSize:22,fontWeight:700,color:TXT,marginBottom:6}}>Atur Pemasukan Rutin</h2>
            <p style={{fontSize:13,color:MT,lineHeight:1.7}}>Masukkan pemasukan rutinmu supaya e-count bisa otomatis mencatat setiap periode.</p>
          </div>
          {riItems.map((item,i)=>(
            <div key={item.id} className="card" style={{padding:"16px",marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                <span style={{fontWeight:600,fontSize:14,color:TXT}}>Pemasukan {i+1}</span>
                {riItems.length>1&&<button className="btn-x" onClick={()=>setRiItems(p=>p.filter(x=>x.id!==item.id))}>×</button>}
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:10}}>
                <input className="inp" value={item.desc} placeholder="Nama (Gaji, Uang Jajan...)"
                  onChange={e=>setRiItems(p=>p.map(x=>x.id===item.id?{...x,desc:e.target.value}:x))}/>
                <div style={{position:"relative"}}>
                  <span style={{position:"absolute",left:13,top:"50%",transform:"translateY(-50%)",fontSize:13,color:MT,pointerEvents:"none"}}>Rp</span>
                  <input className="inp" inputMode="numeric" placeholder="Jumlah" style={{paddingLeft:34}}
                    onChange={e=>{
                      const raw=e.target.value.replace(/\./g,"").replace(/[^0-9]/g,"");
                      const n=parseInt(raw,10)||0;
                      const fmt=raw?Number(raw).toLocaleString("id-ID"):"";
                      const pos=e.target.selectionStart,before=e.target.value.length;
                      e.target.value=fmt;
                      try{e.target.setSelectionRange(pos+(fmt.length-before),pos+(fmt.length-before));}catch(_){}
                      setRiItems(p=>p.map(x=>x.id===item.id?{...x,amt:n}:x));
                    }}/>
                </div>
                <select className="inp" value={item.freq} onChange={e=>setRiItems(p=>p.map(x=>x.id===item.id?{...x,freq:e.target.value}:x))}>
                  <option value="monthly">📅 Bulanan</option>
                  <option value="weekly">📆 Mingguan</option>
                </select>
              </div>
            </div>
          ))}
          <button className="btn-g" style={{marginBottom:12}} onClick={()=>setRiItems(p=>[...p,{id:Date.now(),desc:"",amt:0,freq:"monthly"}])}>+ Tambah Pemasukan Lain</button>
          <button className="btn-p" onClick={()=>{
            const valid=riItems.filter(r=>r.desc.trim()&&r.amt>0);
            const ri=valid.map(r=>({...r,cat:"other",nextDate:day()}));
            const autoTxns=ri.map(r=>({id:Date.now()+Math.random(),desc:r.desc,amt:r.amt,cat:"other",io:"in",date:day()}));
            setData(d=>({...d,recurringIncome:ri,txns:[...d.txns,...autoTxns]}));
            setScreen("app");
          }}>Mulai Pakai e-count →</button>
          <button style={{background:"none",border:"none",cursor:"pointer",fontSize:13,color:MT,marginTop:10,display:"block",width:"100%",fontFamily:"inherit"}} onClick={()=>setScreen("app")}>Lewati</button>
        </div>
      </div>
    </>
  );

  if(pinLocked&&data.pin) return(
    <>
      <style>{CSS}</style>
      <div style={{background:"#F5F1EB",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"20px"}}>
        <div className="card" style={{padding:"32px 24px",width:"100%",maxWidth:320,textAlign:"center"}}>
          <div style={{fontSize:38,marginBottom:11}}></div>
          <h2 style={{fontFamily:"'DM Sans',sans-serif",fontSize:19,fontWeight:700,color:N,marginBottom:18}}>e-<span style={{color:G}}>count</span></h2>
          <div style={{display:"flex",gap:11,justifyContent:"center",marginBottom:20}}>
            {[0,1,2,3].map(i=><div key={i} className={"pin-dot"+(pinIn.length>i?" on":"")}/>)}
          </div>
          {pinErr&&<p style={{fontSize:12,color:R,marginBottom:11}}>PIN salah.</p>}
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:9,maxWidth:230,margin:"0 auto"}}>
            {[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map((k,i)=>(
              <button key={i} className="pin-key" style={k===""?{visibility:"hidden"}:{}}
                onClick={()=>{
                  if(k==="⌫"){setPinIn(p=>p.slice(0,-1));return;}
                  if(k==="")return;
                  const np=pinIn+String(k);setPinIn(np);
                  if(np.length===4){if(np===data.pin){setPinLocked(false);setPinErr(false);}else setPinErr(true);setPinIn("");}
                }}>{k}</button>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  const unpaidCount=(data.bills||[]).filter(b=>!b.paid).length;
  const uxNow=data.uxMode||"modern";
  const appBG=uxNow==="youth"?"#F0EFFF":uxNow==="parent"?"#F4F0EB":"#F5F1EB";
  const props={data,setData,userName,accType,authEmail,logout};

  function renderPage(){
    if(tab==="Beranda")    return <PageBeranda    {...props}/>;
    if(tab==="Catat")      return <PageCatat      {...props}/>;
    if(tab==="Tabung")     return <PageTabungan   {...props}/>;
    if(tab==="Tagihan")    return <PageTagihan    {...props}/>;
    if(tab==="Investasi")  return <PageInvestasi  {...props}/>;
    if(tab==="Bisnis")     return <PageBisnis     {...props}/>;
    if(tab==="Analitik")   return <PageAnalitik   {...props}/>;
    if(tab==="Catatan")    return <PageCatatan    {...props}/>;
    if(tab==="Atur")       return <PagePengaturan {...props}/>;
    return null;
  }

  return(
    <>
      <style>{CSS}</style>
      <div style={{background:appBG,minHeight:"100vh"}}>
        <div style={{background:"#fff",borderBottom:"1px solid "+BD,position:"sticky",top:0,zIndex:100}}>
          <div style={{maxWidth:540,margin:"0 auto",padding:"0 6px",display:"flex",alignItems:"center"}}>
            <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:15,fontWeight:700,color:uxNow==="youth"?P:N,flexShrink:0,padding:"0 6px"}}>
              e-<span style={{color:uxNow==="youth"?"#A855F7":G}}>count</span>
            </span>
            <div style={{display:"flex",overflowX:"auto",flex:1,scrollbarWidth:"none"}}>
              {TABS.map(t=>(
                <button key={t} className={"tab"+(tab===t?uxNow==="youth"?" on yon":" on":"")} onClick={()=>setTab(t)}>
                  {TICO[t]&&<span style={{marginRight:2,fontSize:10}}>{TICO[t]}</span>}
                  {t}{t==="Tagihan"&&unpaidCount>0&&<span className="ndot"/>}
                </button>
              ))}
            </div>
          </div>
        </div>
        {renderPage()}
      </div>
    </>
  );
}