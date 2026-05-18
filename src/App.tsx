import { useState, useEffect } from "react";

const P = "#EC4899";
const BG = "#09090B";
const S1 = "#18181B";
const S2 = "#27272A";
const S3 = "#3F3F46";
const TX = "#FAFAFA";
const MU = "#A1A1AA";
const DM = "#52525B";
const GR = "#22C55E";
const YL = "#EAB308";
const RD = "#F43F5E";

const TOOLS = [
  { id:"plan",    e:"📅", label:"Контент-план" },
  { id:"post",    e:"✍️",  label:"Пост" },
  { id:"metrics", e:"📊", label:"Метрики" },
  { id:"star",    e:"⭐", label:"North Star" },
  { id:"contest", e:"🎉", label:"Конкурс" },
];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Syne:wght@700;800&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Plus Jakarta Sans',sans-serif;color:${TX};background:${BG}}
.ub{font-family:'Syne',sans-serif}
.inp{background:${S1};border:1px solid ${S3};color:${TX};padding:10px 14px;font-family:'Plus Jakarta Sans',sans-serif;font-size:14px;width:100%;outline:none;border-radius:10px;transition:border-color .15s,box-shadow .15s}
.inp:focus{border-color:${P};box-shadow:0 0 0 3px rgba(236,72,153,.12)}
.inp::placeholder{color:${DM}}
textarea.inp{resize:vertical;min-height:88px;line-height:1.6}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:${P};color:#fff;border:none;border-radius:10px;padding:11px 20px;font-family:'Plus Jakarta Sans',sans-serif;font-size:14px;font-weight:600;cursor:pointer;width:100%;transition:opacity .15s,transform .1s}
.btn:hover:not(:disabled){opacity:.88}
.btn:active:not(:disabled){transform:scale(.98)}
.btn:disabled{opacity:.4;cursor:not-allowed}
.btn-sm{background:${S2};color:${MU};border:1px solid ${S3};border-radius:8px;padding:7px 14px;font-size:13px;font-weight:500;cursor:pointer;font-family:'Plus Jakarta Sans',sans-serif;transition:all .15s;display:inline-flex;align-items:center;gap:6px}
.btn-sm:hover{color:${TX};border-color:#71717A}
.card{background:${S1};border:1px solid ${S3};border-radius:14px;padding:18px}
.lbl{display:block;font-size:11px;font-weight:700;color:${MU};letter-spacing:.06em;text-transform:uppercase;margin-bottom:6px}
.result-box{background:${BG};border:1px solid ${S3};border-radius:12px;padding:16px;font-size:14px;line-height:1.75;color:#D4D4D8;white-space:pre-wrap;margin-top:14px}
.tab{padding:9px 14px;border-radius:9px;cursor:pointer;font-size:13px;font-weight:600;color:${MU};transition:all .15s;white-space:nowrap;display:flex;align-items:center;gap:7px}
.tab:hover{color:${TX}}
.tab.on{background:rgba(236,72,153,.1);color:${P}}
@keyframes spin{to{transform:rotate(360deg)}}
.spin{width:16px;height:16px;border:2px solid rgba(255,255,255,.25);border-top-color:#fff;border-radius:50%;animation:spin .6s linear infinite}
@keyframes pop{0%{transform:scale(.8);opacity:0}80%{transform:scale(1.03)}100%{transform:scale(1);opacity:1}}
.pop{animation:pop .35s ease}
`;

async function ai(prompt, sys) {
  const body = { model:"claude-sonnet-4-20250514", max_tokens:1000, messages:[{role:"user",content:prompt}] };
  if (sys) body.system = sys;
  const r = await fetch("https://api.anthropic.com/v1/messages", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(body) });
  const d = await r.json();
  return d.content?.[0]?.text || "Помилка. Спробуй ще раз.";
}

function Lbl({ t, children }) {
  return <div><label className="lbl">{t}</label>{children}</div>;
}

function ResultArea({ text, onCopy }) {
  const [done, setDone] = useState(false);
  const copy = () => { navigator.clipboard.writeText(text); setDone(true); setTimeout(()=>setDone(false),2000); };
  return (
    <div>
      <div style={{display:"flex",justifyContent:"flex-end",gap:8,marginTop:14}}>
        <button className="btn-sm" onClick={copy}>{done ? "✓ Скопійовано" : "Копіювати"}</button>
      </div>
      <div className="result-box">{text}</div>
    </div>
  );
}

function Header({ tool }) {
  return (
    <div style={{marginBottom:20}}>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <span style={{fontSize:22}}>{tool.e}</span>
        <h2 className="ub" style={{fontSize:20,fontWeight:800}}>{tool.label}</h2>
      </div>
    </div>
  );
}

function Plan() {
  const t = TOOLS[0];
  const [f,setF] = useState({niche:"",goal:"",freq:"3",platform:"Instagram"});
  const [res,setRes] = useState(""); const [loading,setLoading] = useState(false);
  const run = async () => {
    setLoading(true); setRes("");
    const r = await ai(`Ти — SMM-стратег. Контент-план на місяць (4 тижні).
Ніша: ${f.niche} | Ціль: ${f.goal} | Платформа: ${f.platform} | Частота: ${f.freq} пости/тиждень
Формат: ТИЖДЕНЬ 1 ... ТИЖДЕНЬ 4. Для кожного поста: • [Тип] Тема — опис (1 рядок).
Типи: Освітній / Розважальний / Продажний / Репутаційний. В кінці — стратегія 1-2 речення.
Пиши коротко і конкретно українською.`);
    setRes(r); setLoading(false);
  };
  return (
    <div>
      <Header tool={t} />
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        <Lbl t="Ніша"><input className="inp" placeholder="SMM-спеціаліст, психолог, кондитер..." value={f.niche} onChange={e=>setF({...f,niche:e.target.value})} /></Lbl>
        <Lbl t="Ціль"><input className="inp" placeholder="Залучити клієнтів, продати курс..." value={f.goal} onChange={e=>setF({...f,goal:e.target.value})} /></Lbl>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Lbl t="Платформа">
            <select className="inp" value={f.platform} onChange={e=>setF({...f,platform:e.target.value})}>
              {["Instagram","TikTok","Threads","Facebook","LinkedIn"].map(p=><option key={p}>{p}</option>)}
            </select>
          </Lbl>
          <Lbl t="Частота">
            <select className="inp" value={f.freq} onChange={e=>setF({...f,freq:e.target.value})}>
              <option value="2">2 на тиждень</option>
              <option value="3">3 на тиждень</option>
              <option value="4">4 на тиждень</option>
              <option value="5">5 на тиждень</option>
              <option value="7">Щодня</option>
            </select>
          </Lbl>
        </div>
        <button className="btn" onClick={run} disabled={loading||!f.niche||!f.goal}>
          {loading ? <><div className="spin"/>Генерую план...</> : "Згенерувати контент-план →"}
        </button>
        {res && <ResultArea text={res} />}
      </div>
    </div>
  );
}

function Post() {
  const t = TOOLS[1];
  const [f,setF] = useState({topic:"",platform:"Instagram",tone:"Теплий і прямий",format:"Карусель",voice:""});
  const [res,setRes] = useState(""); const [loading,setLoading] = useState(false);
  const [showVoice,setShowVoice] = useState(false);
  const run = async () => {
    setLoading(true); setRes("");
    const v = f.voice ? `\nПриклад голосу (пиши так само):\n"${f.voice}"\n` : "";
    const r = await ai(`Напиши пост для ${f.platform}.
Тема: ${f.topic} | Тон: ${f.tone} | Формат: ${f.format}${v}
ВИМОГИ: жива українська як говорять люди, речення 10-18 слів, перше речення — потужний гук.
НЕ починай з "У сучасному світі", "Не секрет", "Хочу поділитись".
Карусель — заголовок кожного слайду + 2-3 речення (до 7 слайдів).
Звичайний пост — гук, цінність, CTA. Додай 5-7 хештегів. Тільки текст без пояснень.`);
    setRes(r); setLoading(false);
  };
  return (
    <div>
      <Header tool={t} />
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        <Lbl t="Тема поста">
          <textarea className="inp" placeholder="Чому метрики охоплення — брехня. Або: як знайти першого клієнта без кейсів..." value={f.topic} onChange={e=>setF({...f,topic:e.target.value})} style={{minHeight:72}} />
        </Lbl>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Lbl t="Платформа">
            <select className="inp" value={f.platform} onChange={e=>setF({...f,platform:e.target.value})}>
              {["Instagram","TikTok","Threads","Facebook","LinkedIn","Telegram"].map(p=><option key={p}>{p}</option>)}
            </select>
          </Lbl>
          <Lbl t="Формат">
            <select className="inp" value={f.format} onChange={e=>setF({...f,format:e.target.value})}>
              {["Карусель","Звичайний пост","Reels скрипт","Stories серія","Тред"].map(x=><option key={x}>{x}</option>)}
            </select>
          </Lbl>
        </div>
        <Lbl t="Тон">
          <select className="inp" value={f.tone} onChange={e=>setF({...f,tone:e.target.value})}>
            {["Теплий і прямий","Провокаційний і гострий","Освітній і структурований","Storytelling / особиста історія","Іронічний і з гумором"].map(x=><option key={x}>{x}</option>)}
          </select>
        </Lbl>
        <button className="btn-sm" style={{width:"100%",justifyContent:"space-between"}} onClick={()=>setShowVoice(s=>!s)}>
          <span>Зразок мого голосу (необов'язково)</span>
          <span>{showVoice ? "▲" : "▼"}</span>
        </button>
        {showVoice && (
          <textarea className="inp" style={{minHeight:80}} placeholder="Вставте 1-2 своїх пости — AI напише в тому самому стилі" value={f.voice} onChange={e=>setF({...f,voice:e.target.value})} />
        )}
        <button className="btn" onClick={run} disabled={loading||!f.topic}>
          {loading ? <><div className="spin"/>Пишу пост...</> : "Написати пост →"}
        </button>
        {res && <ResultArea text={res} />}
      </div>
    </div>
  );
}

function Metrics() {
  const t = TOOLS[2];
  const [v,setV] = useState({followers:"",reach:"",likes:"",comments:"",saves:"",shares:""});
  const [res,setRes] = useState(null);
  const n = k => parseFloat(v[k])||0;
  const calc = () => {
    const fol=n("followers"),r=n("reach"),l=n("likes"),c=n("comments"),s=n("saves"),sh=n("shares");
    const inter = l + c*4 + s*3 + sh*2;
    const base = fol>0 ? fol : r;
    const er = base>0 ? (inter/base*100) : 0;
    const rr = fol>0&&r>0 ? r/fol*100 : null;
    const sr = r>0 ? s/r*100 : null;
    const shr = r>0 ? sh/r*100 : null;
    const cr = r>0 ? c/r*100 : null;
    const cls = (val,good,ok) => val===null?null:val>=good?"good":val>=ok?"ok":"bad";
    const clr = c => ({good:GR,ok:YL,bad:RD})[c]||MU;
    const lbl = c => ({good:"Відмінно",ok:"Нормально",bad:"Покращуй"})[c]||"—";
    setRes([
      {name:"Engagement Rate", val:er.toFixed(2), unit:"%", cls:cls(er,5,2), tip:"ER понад 5% — чудово, 2-5% — норма, менше 2% — треба працювати"},
      rr!==null && {name:"Reach Rate", val:rr.toFixed(1), unit:"%", cls:cls(rr,20,10), tip:"Охоплення понад 20% підписників — добрий показник"},
      sr!==null && {name:"Save Rate", val:sr.toFixed(2), unit:"%", cls:cls(sr,3,1), tip:"Save rate понад 3% — контент зберігають, це сигнал якості"},
      shr!==null && {name:"Share Rate", val:shr.toFixed(2), unit:"%", cls:cls(shr,2,0.5), tip:"Share rate понад 2% — вірусний потенціал"},
      cr!==null && {name:"Comment Rate", val:cr.toFixed(2), unit:"%", cls:cls(cr,1,0.3), tip:"Comment rate понад 1% — аудиторія активна"},
    ].filter(Boolean).map(i=>({...i,color:clr(i.cls),label:lbl(i.cls)})));
  };
  const fields=[["followers","Підписники"],["reach","Охоплення"],["likes","Лайки"],["comments","Коментарі"],["saves","Збереження"],["shares","Репости"]];
  return (
    <div>
      <Header tool={t} />
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {fields.map(([k,l])=>(
            <Lbl key={k} t={l}><input className="inp" type="number" placeholder="0" value={v[k]} onChange={e=>setV({...v,[k]:e.target.value})} /></Lbl>
          ))}
        </div>
        <button className="btn" onClick={calc}>Порахувати →</button>
        {res && (
          <div style={{display:"flex",flexDirection:"column",gap:8,marginTop:4}}>
            {res.map((item,i)=>(
              <div className="card" key={i} style={{padding:"14px 16px"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div style={{fontSize:12,color:MU,fontWeight:700,textTransform:"uppercase",letterSpacing:".05em"}}>{item.name}</div>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <span style={{fontSize:11,color:item.color,fontWeight:700,background:`${item.color}18`,padding:"2px 8px",borderRadius:20}}>{item.label}</span>
                    <span className="ub" style={{fontSize:20,fontWeight:800,color:item.color}}>{item.val}{item.unit}</span>
                  </div>
                </div>
                <div style={{fontSize:12,color:DM,marginTop:6}}>{item.tip}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Star() {
  const t = TOOLS[3];
  const METRICS = ["Охоплення","Підписники","ER %","Збереження","Переходи в профіль","Запити в директ","Продажі"];
  const [metric,setMetric] = useState("Охоплення");
  const [entries,setEntries] = useState([]);
  const [nv,setNv] = useState(""); const [nl,setNl] = useState(""); const [goal,setGoal] = useState("");

  useEffect(()=>{
    (async()=>{
      try { const r=await window.storage.get("nst"); if(r){const d=JSON.parse(r.value);setMetric(d.m||"Охоплення");setEntries(d.e||[]);setGoal(d.g||"");} } catch{}
    })();
  },[]);

  const save = (m,e,g) => { try{window.storage.set("nst",JSON.stringify({m,e,g}));}catch{} };
  const add = () => {
    if(!nv) return;
    const upd=[...entries,{label:nl||`Тиж. ${entries.length+1}`,value:parseFloat(nv)}];
    setEntries(upd); save(metric,upd,goal); setNv(""); setNl("");
  };
  const del = i => { const upd=entries.filter((_,idx)=>idx!==i); setEntries(upd); save(metric,upd,goal); };
  const chM = m => { setMetric(m); setEntries([]); save(m,[],goal); };
  const chG = g => { setGoal(g); save(metric,entries,g); };

  const cur = entries.length ? entries[entries.length-1].value : null;
  const prev = entries.length>1 ? entries[entries.length-2].value : null;
  const delta = cur!==null&&prev!==null ? ((cur-prev)/prev*100).toFixed(1) : null;
  const goalN = parseFloat(goal)||null;
  const progress = cur&&goalN ? Math.min(cur/goalN*100,100).toFixed(0) : null;

  const qbr = entries.length>=3 ? (()=>{
    const vals=entries.map(e=>e.value);
    const first=vals[0],last=vals[vals.length-1];
    const best=Math.max(...vals),worst=Math.min(...vals);
    const bestW=entries[vals.indexOf(best)]?.label;
    const worstW=entries[vals.indexOf(worst)]?.label;
    const change=((last-first)/first*100).toFixed(1);
    return {first,last,best,worst,bestW,worstW,change,up:last>=first};
  })() : null;

  const SvgChart = ({ data, goalN }) => {
    const W=320, H=120, PL=8, PR=8, PT=8, PB=24;
    const iW=W-PL-PR, iH=H-PT-PB;
    const vals=data.map(d=>d.value);
    const minV=Math.min(...vals), maxV=Math.max(...vals);
    const range=maxV-minV||1;
    const px=(i)=>PL+i*(iW/(data.length-1));
    const py=(v)=>PT+iH-(((v-minV)/range)*iH);
    const pts=data.map((d,i)=>`${px(i)},${py(d.value)}`).join(" ");
    const [tip,setTip]=useState(null);
    return (
      <svg viewBox={`0 0 ${W} ${H}`} style={{width:"100%",height:H,display:"block"}}>
        {[0,0.5,1].map((f,i)=>(
          <line key={i} x1={PL} x2={W-PR} y1={PT+iH*(1-f)} y2={PT+iH*(1-f)} stroke={S3} strokeWidth="0.5" strokeDasharray="3 3"/>
        ))}
        {goalN && minV<=goalN && goalN<=maxV && (
          <line x1={PL} x2={W-PR} y1={py(goalN)} y2={py(goalN)} stroke="rgba(236,72,153,.4)" strokeWidth="1" strokeDasharray="4 4"/>
        )}
        <polyline fill="none" stroke={P} strokeWidth="2" strokeLinejoin="round" points={pts}/>
        {data.map((d,i)=>(
          <circle key={i} cx={px(i)} cy={py(d.value)} r="4" fill={P} stroke={BG} strokeWidth="1.5"
            onMouseEnter={()=>setTip({x:px(i),y:py(d.value),label:d.label,val:d.value})}
            onMouseLeave={()=>setTip(null)} style={{cursor:"pointer"}}/>
        ))}
        {data.map((d,i)=>(
          i%Math.ceil(data.length/5)===0 &&
          <text key={i} x={px(i)} y={H-6} textAnchor="middle" fill={DM} fontSize="9">{d.label}</text>
        ))}
        {tip && (
          <g>
            <rect x={Math.min(tip.x-30,W-70)} y={tip.y-36} width="60" height="28" rx="4" fill={S2} stroke={S3} strokeWidth="0.5"/>
            <text x={Math.min(tip.x,W-40)} y={tip.y-22} textAnchor="middle" fill={MU} fontSize="8">{tip.label}</text>
            <text x={Math.min(tip.x,W-40)} y={tip.y-12} textAnchor="middle" fill={P} fontSize="11" fontWeight="700">{tip.val?.toLocaleString()}</text>
          </g>
        )}
      </svg>
    );
  };

  return (
    <div>
      <Header tool={t} />
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Lbl t="North Star метрика">
            <select className="inp" value={metric} onChange={e=>chM(e.target.value)}>
              {METRICS.map(m=><option key={m}>{m}</option>)}
            </select>
          </Lbl>
          <Lbl t="Ціль">
            <input className="inp" type="number" placeholder="10000" value={goal} onChange={e=>chG(e.target.value)} />
          </Lbl>
        </div>

        {entries.length>0 && (
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
            {[
              {l:"Зараз",v:cur?.toLocaleString()||"—",c:P},
              {l:"Зміна",v:delta?`${parseFloat(delta)>=0?"+":""}${delta}%`:"—",c:delta?parseFloat(delta)>=0?GR:RD:MU},
              {l:"До цілі",v:progress?`${progress}%`:"—",c:progress?YL:MU},
            ].map((s,i)=>(
              <div className="card" key={i} style={{textAlign:"center",padding:"12px 8px"}}>
                <div style={{fontSize:10,color:MU,fontWeight:700,textTransform:"uppercase",letterSpacing:".05em",marginBottom:6}}>{s.l}</div>
                <div className="ub" style={{fontSize:20,fontWeight:800,color:s.c}}>{s.v}</div>
              </div>
            ))}
          </div>
        )}

        {entries.length>=2 && (
          <div className="card" style={{padding:"14px 12px 10px"}}>
            <SvgChart data={entries} goalN={goalN} />
          </div>
        )}

        {qbr && (
          <div className="card" style={{background:"rgba(236,72,153,.07)",borderColor:"rgba(236,72,153,.2)"}}>
            <div style={{fontSize:11,color:P,fontWeight:700,letterSpacing:".06em",textTransform:"uppercase",marginBottom:8}}>Підсумок</div>
            <div style={{fontSize:13,color:"#D4D4D8",lineHeight:1.75}}>
              За {entries.length} тижнів: {qbr.up?"зростання":"падіння"} на {qbr.up?"+":""}{qbr.change}%
              {" "}(з {qbr.first?.toLocaleString()} до {qbr.last?.toLocaleString()}).{" "}
              Найкращий тиждень: {qbr.bestW} ({qbr.best?.toLocaleString()}).
              {qbr.worst!==qbr.best && <> Найслабший: {qbr.worstW} ({qbr.worst?.toLocaleString()}).</>}
              {goalN && progress && <> Прогрес до цілі: {progress}%.</>}
            </div>
          </div>
        )}

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr auto",gap:10,alignItems:"flex-end"}}>
          <Lbl t="Назва"><input className="inp" placeholder="Тиждень 5" value={nl} onChange={e=>setNl(e.target.value)} /></Lbl>
          <Lbl t="Значення"><input className="inp" type="number" placeholder="0" value={nv} onChange={e=>setNv(e.target.value)} /></Lbl>
          <button className="btn" onClick={add} disabled={!nv} style={{width:"auto",padding:"10px 18px",marginBottom:0}}>+</button>
        </div>

        {entries.length>0 && (
          <div style={{display:"flex",flexDirection:"column",gap:6}}>
            {entries.map((e,i)=>(
              <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",background:S2,border:`1px solid ${S3}`,borderRadius:10,padding:"10px 14px"}}>
                <span style={{fontSize:13,color:MU}}>{e.label}</span>
                <div style={{display:"flex",alignItems:"center",gap:14}}>
                  <span className="ub" style={{color:P,fontSize:15,fontWeight:700}}>{e.value.toLocaleString()}</span>
                  <button onClick={()=>del(i)} style={{background:"none",border:"none",color:DM,cursor:"pointer",fontSize:18,lineHeight:1,padding:0}}>×</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Contest() {
  const t = TOOLS[4];
  const [comments,setComments] = useState("");
  const [keyword,setKeyword] = useState("");
  const [tag,setTag] = useState(false);
  const [count,setCount] = useState("1");
  const [winners,setWinners] = useState([]);
  const [pool,setPool] = useState(null);
  const [loading,setLoading] = useState(false);

  const pick = () => {
    setLoading(true); setWinners([]);
    setTimeout(()=>{
      const lines=[...new Set(comments.split("\n").map(l=>l.trim()).filter(Boolean))];
      let f2 = keyword ? lines.filter(l=>l.toLowerCase().includes(keyword.toLowerCase())) : lines;
      if(tag) f2=f2.filter(l=>/@\w+/.test(l));
      setPool(f2.length);
      if(!f2.length){setWinners(["Нікого не знайдено. Перевір фільтри."]);setLoading(false);return;}
      const sh=[...f2].sort(()=>Math.random()-.5);
      setWinners(sh.slice(0,Math.min(parseInt(count),sh.length)));
      setLoading(false);
    },900);
  };

  return (
    <div>
      <Header tool={t} />
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        <Lbl t="Коментарі (кожен з нового рядка)">
          <textarea className="inp" style={{minHeight:120}} placeholder={"@username1 Хочу виграти!\n@username2 Беру участь @подруга\n@username3 Дуже потрібно"} value={comments} onChange={e=>setComments(e.target.value)} />
        </Lbl>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Lbl t="Ключове слово">
            <input className="inp" placeholder="хочу, беру участь..." value={keyword} onChange={e=>setKeyword(e.target.value)} />
          </Lbl>
          <Lbl t="Кількість переможців">
            <select className="inp" value={count} onChange={e=>setCount(e.target.value)}>
              {[1,2,3,5].map(n=><option key={n} value={n}>{n}</option>)}
            </select>
          </Lbl>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:10,padding:"12px 14px",background:S1,border:`1px solid ${S3}`,borderRadius:10,cursor:"pointer"}} onClick={()=>setTag(s=>!s)}>
          <div style={{width:18,height:18,borderRadius:5,border:`2px solid ${tag?P:S3}`,background:tag?"rgba(236,72,153,.12)":"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all .15s"}}>
            {tag && <span style={{color:P,fontSize:11,fontWeight:700}}>✓</span>}
          </div>
          <span style={{fontSize:13,color:tag?TX:MU}}>Тільки коментарі з тегом @когось</span>
        </div>
        <button className="btn" onClick={pick} disabled={loading||!comments.trim()}>
          {loading ? <><div className="spin"/>Обираємо...</> : `Обрати переможця${parseInt(count)>1?"ів":""} 🎲`}
        </button>
        {pool!==null && <div style={{textAlign:"center",fontSize:12,color:MU}}>Учасників: <span style={{color:P,fontWeight:600}}>{pool}</span></div>}
        {winners.length>0 && !loading && (
          <div className="pop">
            <div style={{fontSize:11,color:MU,fontWeight:700,letterSpacing:".06em",textTransform:"uppercase",textAlign:"center",marginBottom:10}}>
              {winners.length===1?"Переможець":"Переможці"}
            </div>
            {winners.map((w,i)=>(
              <div key={i} style={{background:"rgba(236,72,153,.08)",border:"1px solid rgba(236,72,153,.25)",borderRadius:12,padding:"14px 18px",marginBottom:8,display:"flex",alignItems:"center",gap:12}}>
                <span style={{fontSize:22}}>{"🥇🥈🥉"[i]||"🏅"}</span>
                <span style={{fontWeight:700,fontSize:14,wordBreak:"break-all"}}>{w}</span>
              </div>
            ))}
            <div style={{display:"flex",justifyContent:"center",marginTop:8}}>
              <button className="btn-sm" onClick={()=>navigator.clipboard.writeText(winners.join("\n"))}>Скопіювати результат</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const COMPS = { plan:<Plan/>, post:<Post/>, metrics:<Metrics/>, star:<Star/>, contest:<Contest/> };

export default function App() {
  const [active,setActive] = useState("plan");
  return (
    <div style={{background:BG,minHeight:"100vh",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
      <style>{css}</style>
      <div style={{background:S1,borderBottom:`1px solid ${S3}`,padding:"0 16px",display:"flex",alignItems:"center",gap:4,overflowX:"auto"}}>
        <div className="ub" style={{fontSize:14,fontWeight:800,padding:"14px 8px 14px 0",marginRight:8,whiteSpace:"nowrap",flexShrink:0}}>
          SMM<span style={{color:P}}> Toolkit</span>
        </div>
        {TOOLS.map(t=>(
          <div key={t.id} className={`tab ${active===t.id?"on":""}`} onClick={()=>setActive(t.id)}>
            <span>{t.e}</span><span>{t.label}</span>
          </div>
        ))}
      </div>
      <div style={{padding:"24px 20px",maxWidth:640,margin:"0 auto"}}>
        {COMPS[active]}
      </div>
    </div>
  );
}
