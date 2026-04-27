import { useState, useEffect, useRef } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, Legend } from "recharts";

const APPLIANCES = [
  { id: "led_bulb", name: "LED Bulb", icon: "💡", watt: 10, category: "Lighting", tip: "Most efficient lighting" },
  { id: "tube_light", name: "Tube Light", icon: "🔆", watt: 40, category: "Lighting", tip: "4× more than LED" },
  { id: "ceiling_fan", name: "Ceiling Fan", icon: "🌀", watt: 75, category: "Cooling", tip: "Very economical" },
  { id: "table_fan", name: "Table Fan", icon: "💨", watt: 55, category: "Cooling", tip: "Low consumption" },
  { id: "ac_1ton", name: "AC (1 Ton)", icon: "❄️", watt: 1000, category: "Cooling", tip: "High consumer" },
  { id: "ac_1_5ton", name: "AC (1.5 Ton)", icon: "❄️", watt: 1500, category: "Cooling", tip: "Major load" },
  { id: "ac_2ton", name: "AC (2 Ton)", icon: "❄️", watt: 2000, category: "Cooling", tip: "Heaviest AC load" },
  { id: "refrigerator", name: "Refrigerator", icon: "🧊", watt: 150, category: "Kitchen", tip: "Runs 24/7" },
  { id: "washing_machine", name: "Washing Machine", icon: "🫧", watt: 500, category: "Appliances", tip: "Use cold water" },
  { id: "tv_led", name: "Smart TV", icon: "📺", watt: 120, category: "Entertainment", tip: "Reduce brightness" },
  { id: "water_heater", name: "Water Heater", icon: "🔥", watt: 2000, category: "Heating", tip: "Biggest instant draw" },
  { id: "geyser", name: "Geyser", icon: "🛁", watt: 2000, category: "Heating", tip: "Use timer" },
  { id: "microwave", name: "Microwave", icon: "📡", watt: 1200, category: "Kitchen", tip: "Short usage only" },
  { id: "laptop", name: "Laptop", icon: "💻", watt: 65, category: "Electronics", tip: "Very efficient" },
  { id: "desktop", name: "Desktop PC", icon: "🖥️", watt: 200, category: "Electronics", tip: "Monitor adds more" },
  { id: "water_pump", name: "Water Pump", icon: "💧", watt: 750, category: "Appliances", tip: "Run during off-peak" },
  { id: "iron", name: "Electric Iron", icon: "♨️", watt: 1000, category: "Appliances", tip: "Use in batches" },
  { id: "mixer", name: "Mixer/Grinder", icon: "⚙️", watt: 750, category: "Kitchen", tip: "Short bursts only" },
  { id: "dishwasher", name: "Dishwasher", icon: "🍽️", watt: 1200, category: "Kitchen", tip: "Full load only" },
  { id: "ev_charger", name: "EV Charger", icon: "🔋", watt: 3300, category: "Electronics", tip: "Charge off-peak" },
  { id: "air_purifier", name: "Air Purifier", icon: "🌬️", watt: 50, category: "Appliances", tip: "Run on auto mode" },
  { id: "music_system", name: "Music System", icon: "🎵", watt: 80, category: "Entertainment", tip: "Low consumer" },
];

const STATES = [
  { name: "Madhya Pradesh", rate: 5.5 }, { name: "Maharashtra", rate: 7.2 },
  { name: "Delhi", rate: 6.5 }, { name: "Karnataka", rate: 6.8 },
  { name: "Tamil Nadu", rate: 6.0 }, { name: "Gujarat", rate: 5.8 },
  { name: "Rajasthan", rate: 6.2 }, { name: "Uttar Pradesh", rate: 5.5 },
  { name: "West Bengal", rate: 6.0 }, { name: "Kerala", rate: 5.9 },
  { name: "Punjab", rate: 6.5 }, { name: "Haryana", rate: 6.8 },
  { name: "Andhra Pradesh", rate: 6.5 }, { name: "Telangana", rate: 6.3 },
  { name: "Bihar", rate: 5.2 }, { name: "Jharkhand", rate: 5.8 }, { name: "Odisha", rate: 5.0 },
];

const TEMPLATES = {
  "1BHK": { led_bulb:{qty:4,hours:6}, ceiling_fan:{qty:2,hours:10}, refrigerator:{qty:1,hours:24}, tv_led:{qty:1,hours:5}, laptop:{qty:1,hours:6}, washing_machine:{qty:1,hours:1} },
  "2BHK": { led_bulb:{qty:8,hours:6}, ceiling_fan:{qty:3,hours:10}, ac_1ton:{qty:1,hours:8}, refrigerator:{qty:1,hours:24}, tv_led:{qty:2,hours:5}, laptop:{qty:2,hours:6}, washing_machine:{qty:1,hours:1.5}, geyser:{qty:1,hours:0.5} },
  "3BHK": { led_bulb:{qty:12,hours:7}, ceiling_fan:{qty:5,hours:12}, ac_1_5ton:{qty:2,hours:8}, refrigerator:{qty:1,hours:24}, tv_led:{qty:2,hours:6}, laptop:{qty:2,hours:8}, washing_machine:{qty:1,hours:2}, geyser:{qty:1,hours:1}, microwave:{qty:1,hours:0.5}, water_pump:{qty:1,hours:1} },
  "Villa": { led_bulb:{qty:20,hours:8}, ceiling_fan:{qty:8,hours:12}, ac_2ton:{qty:3,hours:10}, refrigerator:{qty:2,hours:24}, tv_led:{qty:4,hours:6}, desktop:{qty:1,hours:8}, laptop:{qty:2,hours:8}, washing_machine:{qty:1,hours:2}, dishwasher:{qty:1,hours:1}, geyser:{qty:2,hours:1}, microwave:{qty:1,hours:1}, water_pump:{qty:1,hours:1.5}, air_purifier:{qty:2,hours:12} },
};

const TIPS = [
  { icon: "🌡️", title: "Set AC to 24°C", desc: "Each degree above 18°C saves ~6% energy. BEE recommends 24°C as ideal.", saving: 15 },
  { icon: "💡", title: "Switch to LED", desc: "LED bulbs consume 80% less energy than incandescent and last 25× longer.", saving: 20 },
  { icon: "⏰", title: "Timer on Geyser/AC", desc: "Set auto-off timers — most heating/cooling energy is wasted after first 20 mins.", saving: 12 },
  { icon: "🔌", title: "Kill Phantom Load", desc: "Devices on standby drain up to 10% of your bill. Unplug chargers & set-top boxes.", saving: 10 },
  { icon: "🌀", title: "Fan + AC Combo", desc: "Running a fan with AC lets you raise thermostat by 2–3°C saving 18% cooling cost.", saving: 18 },
  { icon: "🧊", title: "Refrigerator Habits", desc: "Never put hot food in fridge. Clean condenser coils twice a year. Keep 75% full.", saving: 7 },
  { icon: "☀️", title: "Rooftop Solar", desc: "A 3kW solar system can cover 60–80% of average household needs. Payback in 4–5 yrs.", saving: 60 },
  { icon: "🌞", title: "Daylight Strategy", desc: "Open curtains during the day. Use task lighting instead of whole-room lighting.", saving: 8 },
];

const PIE_COLORS = ["#00d4ff","#ffb800","#ff6b6b","#a78bfa","#34d399","#fb923c","#f472b6","#38bdf8"];
const CAT_COLORS = { Lighting:"#ffb800", Cooling:"#00d4ff", Kitchen:"#f472b6", Appliances:"#a78bfa", Entertainment:"#34d399", Heating:"#ff6b6b", Electronics:"#38bdf8" };

const getGrade = (u) => {
  if (u < 100) return { grade:"A++", color:"#00ff88", label:"Exceptional", pct:8 };
  if (u < 200) return { grade:"A+", color:"#00d4ff", label:"Excellent", pct:20 };
  if (u < 350) return { grade:"A", color:"#34d399", label:"Very Good", pct:35 };
  if (u < 500) return { grade:"B", color:"#ffb800", label:"Good", pct:52 };
  if (u < 700) return { grade:"C", color:"#fb923c", label:"Average", pct:67 };
  if (u < 1000) return { grade:"D", color:"#f97316", label:"High Usage", pct:82 };
  return { grade:"F", color:"#ff6b6b", label:"Very High", pct:96 };
};

// Canvas particle background
const Particles = () => {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = canvas.width = window.innerWidth, H = canvas.height = window.innerHeight;
    const pts = Array.from({length:55}, () => ({
      x: Math.random()*W, y: Math.random()*H,
      vx:(Math.random()-.5)*.55, vy:(Math.random()-.5)*.55,
      r: Math.random()*1.4+.3, alpha:Math.random()*.5+.15,
      hue: Math.random()>.5?195:45
    }));
    let id;
    const draw = () => {
      ctx.clearRect(0,0,W,H);
      pts.forEach(p => {
        p.x+=p.vx; p.y+=p.vy;
        if(p.x<0)p.x=W; if(p.x>W)p.x=0;
        if(p.y<0)p.y=H; if(p.y>H)p.y=0;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle=`hsla(${p.hue},100%,70%,${p.alpha})`; ctx.fill();
      });
      for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
        const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y;
        const d=Math.sqrt(dx*dx+dy*dy);
        if(d<110){ ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y);
          ctx.strokeStyle=`hsla(195,100%,70%,${.1*(1-d/110)})`; ctx.lineWidth=.5; ctx.stroke(); }
      }
      id=requestAnimationFrame(draw);
    };
    draw();
    const resize=()=>{W=canvas.width=window.innerWidth;H=canvas.height=window.innerHeight;};
    window.addEventListener("resize",resize);
    return ()=>{cancelAnimationFrame(id);window.removeEventListener("resize",resize);};
  },[]);
  return <canvas ref={ref} style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,opacity:.7}}/>;
};

// Animated number counter
const Counter = ({value, decimals=0}) => {
  const [n, setN] = useState(0);
  const prev = useRef(0);
  useEffect(()=>{
    let frame, start=null;
    const from=prev.current, to=value, dur=950;
    const go=ts=>{
      if(!start)start=ts;
      const p=Math.min((ts-start)/dur,1), e=1-Math.pow(1-p,4);
      setN(from+(to-from)*e);
      if(p<1)frame=requestAnimationFrame(go); else prev.current=to;
    };
    frame=requestAnimationFrame(go);
    return ()=>cancelAnimationFrame(frame);
  },[value]);
  return <>{decimals>0?n.toFixed(decimals):Math.round(n).toLocaleString("en-IN")}</>;
};

// Circular ring meter
const Ring = ({pct, grade, color, size=110}) => {
  const r=(size/2)-10, circ=2*Math.PI*r, dash=(pct/100)*circ;
  return (
    <div style={{position:"relative",width:size,height:size,display:"inline-flex",alignItems:"center",justifyContent:"center"}}>
      <svg width={size} height={size} style={{position:"absolute",transform:"rotate(-90deg)"}}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#0a1a2e" strokeWidth={9}/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={9}
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          style={{transition:"stroke-dasharray 1.6s cubic-bezier(.4,2,.6,1)",filter:`drop-shadow(0 0 7px ${color})`}}/>
      </svg>
      <div style={{textAlign:"center",zIndex:1}}>
        <div style={{fontFamily:"'Orbitron',monospace",fontSize:"1.5rem",fontWeight:900,color,lineHeight:1}}>{grade}</div>
        <div style={{fontSize:".5rem",color:"#4a6080",letterSpacing:".06em",marginTop:2}}>GRADE</div>
      </div>
    </div>
  );
};

// Typewriter
const useTypewriter = (texts, speed=55) => {
  const [idx,setIdx]=useState(0), [chars,setChars]=useState(0), [del,setDel]=useState(false);
  useEffect(()=>{
    const cur=texts[idx]; let t;
    if(!del&&chars<cur.length) t=setTimeout(()=>setChars(c=>c+1),speed);
    else if(!del&&chars===cur.length) t=setTimeout(()=>setDel(true),2000);
    else if(del&&chars>0) t=setTimeout(()=>setChars(c=>c-1),speed/2);
    else if(del&&chars===0){setDel(false);setIdx(i=>(i+1)%texts.length);}
    return ()=>clearTimeout(t);
  },[chars,del,idx,texts,speed]);
  return texts[idx].slice(0,chars);
};

// Confetti burst
const Confetti = () => (
  <div style={{position:"fixed",top:0,left:0,right:0,pointerEvents:"none",zIndex:999}}>
    {Array.from({length:28},(_,i)=>({
      left:`${Math.random()*100}%`, delay:`${Math.random()*2}s`,
      color:["#00d4ff","#ffb800","#34d399","#a78bfa","#ff6b6b"][i%5],
      size:Math.random()*9+5, dur:`${Math.random()*2+2}s`
    })).map((p,i)=>(
      <div key={i} style={{position:"absolute",left:p.left,top:"-10px",width:p.size,height:p.size,
        background:p.color,borderRadius:Math.random()>.5?"50%":"2px",
        animation:`confettiFall ${p.dur} ${p.delay} ease-in forwards`,opacity:.9}}/>
    ))}
  </div>
);

// Category badge
const Badge = ({cat}) => (
  <span style={{fontSize:".6rem",padding:"2px 7px",borderRadius:"20px",background:(CAT_COLORS[cat]||"#666")+"20",color:CAT_COLORS[cat]||"#aaa",border:`1px solid ${CAT_COLORS[cat]||"#444"}30`,fontFamily:"Syne,sans-serif"}}>{cat}</span>
);

export default function App() {
  const [phase, setPhase] = useState("landing");
  const [state, setState] = useState(STATES[0]);
  const blank = APPLIANCES.reduce((a,ap)=>({...a,[ap.id]:{qty:0,hours:4}}),{});
  const [data, setData] = useState(blank);
  const [history, setHistory] = useState([]);
  const [tab, setTab] = useState("summary");
  const [search, setSearch] = useState("");
  const [catF, setCatF] = useState("All");
  const [hovTip, setHovTip] = useState(null);
  const [toast, setToast] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [goal, setGoal] = useState(1500);
  const [showGoal, setShowGoal] = useState(false);
  const [wiData, setWiData] = useState({});
  const [loading, setLoading] = useState(false);
  const [solarKw, setSolarKw] = useState(3);
  const [activeTemplate, setActiveTemplate] = useState(null);

  const typeText = useTypewriter(["Calculate your electricity bill ⚡","Visualize energy consumption 📊","Discover smart saving tips 💡","Track your carbon footprint 🌱"]);

  // Core calculations
  const monthlyUnits = APPLIANCES.reduce((t,a)=>t+(a.watt*(data[a.id].qty)*(data[a.id].hours)*30)/1000,0);
  const monthlyBill = monthlyUnits * state.rate;
  const carbonKg = monthlyUnits * 0.82;
  const grade = getGrade(monthlyUnits);
  const totalActive = APPLIANCES.filter(a=>data[a.id].qty>0).length;
  const goalPct = Math.min(110, (monthlyBill/goal)*100);
  const goalColor = goalPct<70?"#34d399":goalPct<95?"#ffb800":"#ff6b6b";

  // What-if
  const wiUnits = APPLIANCES.reduce((t,a)=>{
    const hrs = wiData[a.id]!==undefined ? wiData[a.id] : data[a.id].hours;
    return t+(a.watt*data[a.id].qty*hrs*30)/1000;
  },0);
  const wiBill = wiUnits * state.rate;
  const wiSaving = monthlyBill - wiBill;

  // Solar
  const solarUnits = solarKw*4.5*30;
  const solarSaving = Math.min(monthlyBill, solarUnits*state.rate);
  const solarCost = solarKw*65000;
  const payback = solarCost/(solarSaving*12);

  const catBreak = (() => {
    const c={}; APPLIANCES.forEach(a=>{const u=(a.watt*data[a.id].qty*data[a.id].hours*30)/1000;if(u>0)c[a.category]=(c[a.category]||0)+u;});
    return Object.entries(c).map(([name,value])=>({name,value:parseFloat(value.toFixed(1))})).sort((a,b)=>b.value-a.value);
  })();

  const topApps = APPLIANCES.map(a=>({...a,units:(a.watt*data[a.id].qty*data[a.id].hours*30)/1000,cost:(a.watt*data[a.id].qty*data[a.id].hours*30/1000)*state.rate})).filter(a=>a.units>0).sort((a,b)=>b.units-a.units).slice(0,8);
  const billLevel = monthlyBill<500?{label:"Low",color:"#34d399",pct:20}:monthlyBill<1500?{label:"Moderate",color:"#ffb800",pct:50}:monthlyBill<3000?{label:"High",color:"#fb923c",pct:75}:{label:"Very High",color:"#ff6b6b",pct:96};
  const categories = ["All",...Array.from(new Set(APPLIANCES.map(a=>a.category)))];
  const filteredApps = APPLIANCES.filter(a=>(catF==="All"||a.category===catF)&&(search===""||a.name.toLowerCase().includes(search.toLowerCase())));

  const setQty=(id,d)=>setData(p=>({...p,[id]:{...p[id],qty:Math.max(0,Math.min(10,p[id].qty+d))}}));
  const setHrs=(id,v)=>setData(p=>({...p,[id]:{...p[id],hours:Number(v)}}));

  const applyTemplate = (name) => {
    const tmpl=TEMPLATES[name], nd={...blank};
    Object.entries(tmpl).forEach(([id,val])=>{nd[id]=val;});
    setData(nd); setActiveTemplate(name);
    setTimeout(()=>setActiveTemplate(null),1500);
  };

  const calculate = () => {
    if(totalActive===0) return;
    setLoading(true);
    setTimeout(()=>{
      setLoading(false); setPhase("results"); setTab("summary");
      if(grade.pct<=20){setConfetti(true); setTimeout(()=>setConfetti(false),3500);}
    },1700);
  };

  const saveReport = () => {
    const e={id:Date.now(),date:new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}),state:state.name,units:parseFloat(monthlyUnits.toFixed(1)),bill:Math.round(monthlyBill),carbon:Math.round(carbonKg),devices:totalActive,grade:grade.grade};
    setHistory(p=>[e,...p.slice(0,11)]); setToast(true); setTimeout(()=>setToast(false),2400);
  };

  const reset=()=>{setData(blank);setWiData({});setPhase("setup");setTab("summary");};

  return (
    <div style={{fontFamily:"'Syne',sans-serif",background:"#040810",minHeight:"100vh",color:"#e8eaf0",overflowX:"hidden"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Syne:wght@400;500;600;700;800&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#040810}::-webkit-scrollbar-thumb{background:#1e3a5f;border-radius:2px}
        body{background:#040810}

        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes shimmer{0%{background-position:-300% center}100%{background-position:300% center}}
        @keyframes slideUp{from{opacity:0;transform:translateY(38px)}to{opacity:1;transform:translateY(0)}}
        @keyframes slideIn{from{opacity:0;transform:translateX(-25px)}to{opacity:1;transform:translateX(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes pulse{0%,100%{transform:scale(1);opacity:.6}50%{transform:scale(1.07);opacity:1}}
        @keyframes glitch{0%,90%,100%{text-shadow:none}92%{text-shadow:3px 0 #00d4ff,-3px 0 #ff6b6b}95%{text-shadow:-2px 0 #ffb800,2px 0 #00d4ff}98%{text-shadow:2px 2px #ff6b6b,-2px -2px #00d4ff}}
        @keyframes arcPulse{0%,100%{box-shadow:0 0 12px #00d4ff33,0 0 25px #00d4ff11}50%{box-shadow:0 0 28px #00d4ff66,0 0 55px #00d4ff22}}
        @keyframes confettiFall{0%{transform:translateY(-10px) rotate(0deg);opacity:1}100%{transform:translateY(100vh) rotate(720deg);opacity:0}}
        @keyframes scanDown{0%{top:-2px;opacity:.8}100%{top:100%;opacity:0}}
        @keyframes neonFlicker{0%,94%,100%{opacity:1}95%,99%{opacity:.35}97%{opacity:.85}}
        @keyframes electricFlow{0%{background-position:-200% center}100%{background-position:200% center}}
        @keyframes loadBar{0%{width:0}100%{width:100%}}
        @keyframes typeBar{0%,100%{border-right-color:#00d4ff}50%{border-right-color:transparent}}
        @keyframes badgePop{0%{transform:scale(0.8);opacity:0}100%{transform:scale(1);opacity:1}}
        @keyframes topBorder{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}

        .shimmer{background:linear-gradient(90deg,#00d4ff,#fff,#ffb800,#a78bfa,#00d4ff);background-size:300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;animation:shimmer 5s linear infinite}
        .glitch{animation:glitch 4s ease-in-out infinite}
        .flicker{animation:neonFlicker 5s ease-in-out infinite}
        .float-el{animation:float 3.2s ease-in-out infinite}
        .su{animation:slideUp .6s ease forwards}
        .su2{animation:slideUp .6s .12s ease forwards;opacity:0}
        .su3{animation:slideUp .6s .24s ease forwards;opacity:0}
        .su4{animation:slideUp .6s .36s ease forwards;opacity:0}
        .fi{animation:fadeIn .5s ease forwards}

        .acard{transition:all .25s ease;position:relative;overflow:hidden}
        .acard::before{content:'';position:absolute;inset:0;border-radius:14px;background:linear-gradient(135deg,#00d4ff0d,transparent,#ffb8000d);opacity:0;transition:opacity .3s}
        .acard:hover::before{opacity:1}
        .acard:hover{transform:translateY(-4px)}
        .acard.on{border-color:#00d4ff44!important;background:linear-gradient(135deg,#07162a,#0a1f3d)!important}
        .acard.on::after{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,#00d4ff88,transparent);animation:topBorder 2.5s linear infinite;background-size:200%}

        .btn{transition:all .2s ease;cursor:pointer;border:none}
        .btn:hover{transform:translateY(-2px)}
        .btn:active{transform:translateY(0) scale(.98)}
        .btn-blue{background:linear-gradient(135deg,#00d4ff,#0094dd);color:#030810;font-weight:700;font-family:'Syne',sans-serif;border-radius:12px;box-shadow:0 4px 24px #00d4ff33}
        .btn-blue:hover{box-shadow:0 8px 36px #00d4ff55}
        .btn-ghost{background:#080e1c;border:1px solid #1e3a5f!important;color:#7788aa;font-family:'Syne',sans-serif;border-radius:8px}

        .qbtn{transition:all .15s;cursor:pointer;user-select:none;display:flex;align-items:center;justify-content:center}
        .qbtn:hover{background:#1e3a5f!important;box-shadow:0 0 12px #00d4ff33}
        .qbtn:active{transform:scale(.88)}

        .tbtn{transition:all .22s ease;position:relative;background:transparent;border:none;cursor:pointer}
        .tbtn.on{color:#00d4ff!important}
        .tbtn.on::after{content:'';position:absolute;bottom:-1px;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,#00d4ff,transparent);animation:shimmer 2s linear infinite;background-size:200%}

        .tcrd{transition:all .3s ease;cursor:pointer;overflow:hidden}
        .tcrd:hover{transform:translateY(-4px) scale(1.02)}

        .hrow{transition:background .18s}
        .hrow:hover{background:#0a1f3d44!important}

        .rinput{-webkit-appearance:none;width:100%;height:3px;border-radius:2px;background:#1a2a4a;outline:none;cursor:pointer}
        .rinput::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:#00d4ff;cursor:pointer;box-shadow:0 0 10px #00d4ff88;transition:transform .15s}
        .rinput::-webkit-slider-thumb:hover{transform:scale(1.3)}

        .sel,.sinput{background:#080e1c;color:#e8eaf0;border:1px solid #1e3a5f;border-radius:8px;padding:10px 14px;font-family:'Syne',sans-serif;font-size:.88rem;outline:none;transition:all .2s}
        .sel:focus,.sinput:focus{border-color:#00d4ff55;box-shadow:0 0 0 3px #00d4ff0f}
        .sel{width:100%;cursor:pointer}.sel option{background:#080e1c}
        .sinput{width:100%}

        .cpill{cursor:pointer;transition:all .2s;border-radius:20px;padding:5px 14px;font-size:.76rem;font-family:'Syne',sans-serif;border:1px solid #1e3a5f;background:transparent;color:#5566aa}
        .cpill:hover{border-color:#00d4ff33;color:#99aabb}
        .cpill.on{background:#00d4ff18;border-color:#00d4ff66;color:#00d4ff;box-shadow:0 0 10px #00d4ff1a}

        .gbg{background-image:linear-gradient(#0e1f3a10 1px,transparent 1px),linear-gradient(90deg,#0e1f3a10 1px,transparent 1px);background-size:44px 44px}
        .nc{border:1px solid #00d4ff18;box-shadow:inset 0 1px 0 #00d4ff0c,0 0 25px #00d4ff07}
        .ac{border:1px solid #ffb80018;box-shadow:inset 0 1px 0 #ffb8000c}
        .gc{border:1px solid #34d39918;box-shadow:inset 0 1px 0 #34d3990c}

        .toast{position:fixed;bottom:88px;left:50%;transform:translateX(-50%);background:#0a2a1a;border:1px solid #34d39966;color:#34d399;padding:11px 26px;border-radius:30px;font-size:.85rem;font-family:'Syne',sans-serif;box-shadow:0 4px 22px #34d39920;animation:slideUp .4s ease;z-index:1001;white-space:nowrap}

        .eflow{background:linear-gradient(90deg,transparent,#00d4ff33,#00d4ff55,#00d4ff33,transparent);background-size:200%;border-radius:2px;animation:electricFlow 1.4s linear infinite}

        .lbar{height:3px;background:linear-gradient(90deg,#00d4ff,#ffb800,#34d399,#00d4ff);background-size:300%;border-radius:2px;animation:shimmer 1s linear infinite,loadBar 1.6s ease forwards}

        .tmpbtn{transition:all .2s;cursor:pointer;font-family:'Syne',sans-serif;font-size:.78rem;font-weight:600;border-radius:8px}
        .tmpbtn:hover{transform:translateY(-2px)}

        .sslider{-webkit-appearance:none;width:100%;height:4px;border-radius:2px;background:linear-gradient(90deg,#ffb800,#ff6b6b);outline:none;cursor:pointer}
        .sslider::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:#ffb800;cursor:pointer;box-shadow:0 0 12px #ffb80088}

        .wislider{-webkit-appearance:none;width:100%;height:3px;border-radius:2px;background:#1a2a4a;outline:none;cursor:pointer}
        .wislider::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:#a78bfa;cursor:pointer;box-shadow:0 0 10px #a78bfa88}

        .cursorbar{border-right:.12em solid #00d4ff;animation:typeBar .8s step-end infinite}
      `}</style>

      <Particles />
      {confetti && <Confetti />}

      <div className="gbg" style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,opacity:.5}}/>
      <div style={{position:"fixed",top:"4%",left:"3%",width:500,height:500,background:"radial-gradient(circle,#00d4ff09 0%,transparent 65%)",borderRadius:"50%",pointerEvents:"none",zIndex:0}}/>
      <div style={{position:"fixed",bottom:"8%",right:"3%",width:450,height:450,background:"radial-gradient(circle,#ffb80009 0%,transparent 65%)",borderRadius:"50%",pointerEvents:"none",zIndex:0}}/>
      <div style={{position:"fixed",top:"45%",right:"12%",width:300,height:300,background:"radial-gradient(circle,#a78bfa07 0%,transparent 65%)",borderRadius:"50%",pointerEvents:"none",zIndex:0}}/>

      <div style={{position:"relative",zIndex:1}}>

        {/* ══════ LANDING ══════ */}
        {phase==="landing" && (
          <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center",padding:"40px 20px"}}>

            <div className="float-el" style={{position:"relative",marginBottom:34}}>
              <div className="nc" style={{width:108,height:108,borderRadius:"50%",background:"linear-gradient(135deg,#001530,#002550)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"3.4rem",animation:"arcPulse 2.5s ease-in-out infinite"}}>⚡</div>
              <div style={{position:"absolute",inset:-10,borderRadius:"50%",border:"1px solid #00d4ff18",animation:"pulse 2.5s ease-in-out infinite"}}/>
              <div style={{position:"absolute",inset:-22,borderRadius:"50%",border:"1px solid #00d4ff0c",animation:"pulse 2.5s ease-in-out infinite .6s"}}/>
              <div style={{position:"absolute",inset:-36,borderRadius:"50%",border:"1px solid #00d4ff07",animation:"pulse 2.5s ease-in-out infinite 1.2s"}}/>
            </div>

            <div className="su" style={{fontSize:".76rem",letterSpacing:".4em",color:"#00d4ff77",marginBottom:16,fontWeight:700}}>⚡ SMART ENERGY ANALYTICS PLATFORM ⚡</div>

            <h1 className="su2 glitch" style={{fontFamily:"'Orbitron',monospace",fontSize:"clamp(3rem,9vw,6.5rem)",fontWeight:900,lineHeight:1.0,marginBottom:8}}>
              <span className="shimmer">WATT'S</span>
            </h1>
            <h1 className="su2" style={{fontFamily:"'Orbitron',monospace",fontSize:"clamp(3rem,9vw,6.5rem)",fontWeight:900,lineHeight:1.0,marginBottom:30,color:"#e8eaf0"}}>YOUR BILL?</h1>

            <div className="su3" style={{height:30,fontSize:"1rem",color:"#5577aa",marginBottom:40}}>
              <span>{typeText}</span><span className="cursorbar">&nbsp;</span>
            </div>

            <div className="su3" style={{display:"flex",gap:26,marginBottom:48,flexWrap:"wrap",justifyContent:"center"}}>
              {[["22","Appliances"],["17","States"],["4","Home Templates"],["6","Feature Tabs"]].map(([v,l])=>(
                <div key={l} style={{textAlign:"center"}}>
                  <div className="flicker" style={{fontFamily:"'Orbitron',monospace",fontSize:"1.75rem",fontWeight:700,color:"#00d4ff"}}>{v}</div>
                  <div style={{fontSize:".65rem",color:"#334455",letterSpacing:".12em",textTransform:"uppercase"}}>{l}</div>
                </div>
              ))}
            </div>

            <div className="su3" style={{display:"flex",gap:9,flexWrap:"wrap",justifyContent:"center",marginBottom:46,maxWidth:580}}>
              {["⚡ Bill Calculator","📊 Visual Charts","💡 Smart Tips","🔮 What-If Sim","☀️ Solar ROI","🏆 Energy Score"].map(f=>(
                <span key={f} style={{padding:"6px 13px",background:"#0a1520",border:"1px solid #1e3a5f",borderRadius:20,fontSize:".72rem",color:"#5566aa"}}>{f}</span>
              ))}
            </div>

            <div className="su4">
              <button className="btn btn-blue" onClick={()=>setPhase("setup")} style={{padding:"17px 58px",fontFamily:"'Orbitron',monospace",fontSize:"1rem",letterSpacing:".1em"}}>
                START CALCULATING →
              </button>
              <div style={{marginTop:13,fontSize:".68rem",color:"#1e2e40"}}>No signup • Instant results • Free forever</div>
            </div>

            {[["💡","20%","8%","4s"],["❄️","35%","7%","5s"],["📺","26%","13%","3.5s"],["🌀","30%","9%","4.5s"],["🔋","14%","80%","4s"],["☀️","40%","84%","5s"]].map(([ic,top,right,dur],i)=>(
              <div key={i} style={{position:"absolute",top,right,opacity:.15,fontSize:"2.4rem",animation:`float ${dur} ${i*.5}s ease-in-out infinite`,pointerEvents:"none"}}>{ic}</div>
            ))}
          </div>
        )}

        {/* ══════ SETUP ══════ */}
        {phase==="setup" && (
          <div style={{maxWidth:1140,margin:"0 auto",padding:"26px 18px 100px"}} className="fi">

            {/* Topbar */}
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24,flexWrap:"wrap",gap:10}}>
              <div style={{display:"flex",alignItems:"center",gap:11}}>
                <span style={{fontSize:"1.7rem"}}>⚡</span>
                <div>
                  <div style={{fontFamily:"'Orbitron',monospace",fontSize:".95rem",fontWeight:700,color:"#00d4ff"}}>WATT'S YOUR BILL</div>
                  <div style={{fontSize:".65rem",color:"#334455",letterSpacing:".1em"}}>CONFIGURE YOUR HOME</div>
                </div>
              </div>
              <div style={{display:"flex",gap:10}}>
                {[["⚡",monthlyUnits.toFixed(1)+" kWh","LOAD","#ffb800"],["₹",Math.round(monthlyBill).toLocaleString("en-IN"),"BILL","#00d4ff"],["🌱",Math.round(carbonKg)+" kg","CO₂","#34d399"]].map(([ic,val,lbl,col])=>(
                  <div key={lbl} style={{background:"#080e1c",border:`1px solid ${col}1a`,borderRadius:10,padding:"7px 13px",textAlign:"center",minWidth:78}}>
                    <div style={{fontFamily:"'Orbitron',monospace",fontSize:".95rem",fontWeight:700,color:col}}>{ic} {val}</div>
                    <div style={{fontSize:".58rem",color:"#334455",letterSpacing:".08em"}}>{lbl}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* State + Templates */}
            <div className="nc" style={{background:"#06101e",borderRadius:14,padding:"17px 20px",marginBottom:18}}>
              <div style={{display:"flex",gap:22,flexWrap:"wrap",alignItems:"center"}}>
                <div style={{flex:1,minWidth:190}}>
                  <div style={{fontSize:".64rem",color:"#00d4ff",letterSpacing:".15em",marginBottom:6,fontWeight:700}}>📍 STATE / ELECTRICITY BOARD</div>
                  <select className="sel" value={state.name} onChange={e=>setState(STATES.find(s=>s.name===e.target.value))}>
                    {STATES.map(s=><option key={s.name} value={s.name}>{s.name} — ₹{s.rate}/unit</option>)}
                  </select>
                </div>
                <div>
                  <div style={{fontSize:".64rem",color:"#334455",letterSpacing:".1em",fontWeight:600,marginBottom:6}}>⚡ QUICK HOME SETUP</div>
                  <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                    {Object.keys(TEMPLATES).map(t=>(
                      <button key={t} className="tmpbtn btn" onClick={()=>applyTemplate(t)} style={{padding:"7px 15px",background:activeTemplate===t?"#00d4ff22":"#0a1520",border:`1px solid ${activeTemplate===t?"#00d4ff55":"#1e3a5f"}`,color:activeTemplate===t?"#00d4ff":"#6677aa",boxShadow:activeTemplate===t?"0 0 14px #00d4ff1a":"none"}}>
                        {t==="1BHK"?"🏠":t==="2BHK"?"🏡":t==="3BHK"?"🏘️":"🏛️"} {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Budget goal */}
            <div style={{background:"#06101e",border:`1px solid ${goalColor}1a`,borderRadius:14,padding:"13px 18px",marginBottom:18}}>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:8,flexWrap:"wrap"}}>
                <span style={{fontSize:".65rem",color:"#334455",letterSpacing:".1em",fontWeight:600}}>🎯 MONTHLY BUDGET GOAL</span>
                <span style={{fontFamily:"'Orbitron',monospace",fontSize:".82rem",color:goalColor,fontWeight:700}}>₹{goal.toLocaleString("en-IN")}</span>
                <button onClick={()=>setShowGoal(p=>!p)} style={{background:"transparent",border:"none",color:"#445566",cursor:"pointer",fontSize:".75rem"}}>✏️</button>
                {showGoal && <input type="number" value={goal} onChange={e=>setGoal(Number(e.target.value))} style={{background:"#0a1520",border:"1px solid #1e3a5f",borderRadius:6,padding:"4px 9px",color:"#e8eaf0",fontFamily:"'Syne',sans-serif",fontSize:".82rem",width:120,outline:"none"}}/>}
              </div>
              <div style={{height:4,background:"#0a1520",borderRadius:2,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${Math.min(100,goalPct)}%`,background:`linear-gradient(90deg,${goalColor},${goalColor}88)`,borderRadius:2,transition:"width .8s ease",boxShadow:`0 0 8px ${goalColor}44`}}/>
              </div>
              <div style={{fontSize:".64rem",color:goalColor,marginTop:4}}>{goalPct<=100?`${goalPct.toFixed(0)}% of budget`:`⚠️ ${(goalPct-100).toFixed(0)}% over budget!`}</div>
            </div>

            {/* Filters */}
            <div style={{marginBottom:16}}>
              <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:9}}>
                {categories.map(c=><button key={c} className={`cpill ${catF===c?"on":""}`} onClick={()=>setCatF(c)}>{c}</button>)}
              </div>
              <input className="sinput" placeholder="🔍  Search appliances..." value={search} onChange={e=>setSearch(e.target.value)} style={{maxWidth:320}}/>
            </div>

            {/* Grid */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(270px,1fr))",gap:11}}>
              {filteredApps.map((a,idx)=>{
                const {qty,hours}=data[a.id];
                const units=(a.watt*qty*hours*30)/1000;
                const cost=units*state.rate;
                const isOn=qty>0;
                return (
                  <div key={a.id} className={`acard nc ${isOn?"on":""}`}
                    style={{background:isOn?"linear-gradient(135deg,#07162a,#091d3c)":"#06101e",border:`1px solid ${isOn?"#00d4ff33":"#121c2c"}`,borderRadius:14,padding:"14px 16px",animationDelay:`${idx*.03}s`}}>
                    {isOn && <div style={{position:"absolute",left:0,right:0,height:2,background:"linear-gradient(90deg,transparent,#00d4ff33,transparent)",animation:"scanDown 3.5s linear infinite"}}/>}

                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:9}}>
                      <div style={{display:"flex",alignItems:"center",gap:9}}>
                        <span style={{fontSize:"1.45rem",filter:isOn?"drop-shadow(0 0 9px #00d4ff44)":"none",transition:"filter .3s"}}>{a.icon}</span>
                        <div>
                          <div style={{fontSize:".86rem",fontWeight:700,color:isOn?"#d0e8f8":"#667788",transition:"color .3s",marginBottom:3}}>{a.name}</div>
                          <Badge cat={a.category}/>
                        </div>
                      </div>
                      <div style={{textAlign:"right"}}>
                        <div style={{fontSize:".62rem",color:"#223344"}}>{a.watt}W</div>
                        {isOn && <div style={{fontFamily:"'Orbitron',monospace",fontSize:".72rem",color:"#ffb800",fontWeight:700,marginTop:2}}>₹{cost.toFixed(0)}/mo</div>}
                      </div>
                    </div>

                    <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:8}}>
                      <span style={{fontSize:".6rem",color:"#223344",width:26}}>QTY</span>
                      <button className="qbtn" onClick={()=>setQty(a.id,-1)} style={{width:25,height:25,borderRadius:6,background:"#0b1726",border:"1px solid #1a3050",color:"#00d4ff",fontSize:".9rem"}}>−</button>
                      <span style={{fontFamily:"'Orbitron',monospace",fontSize:".92rem",fontWeight:700,color:isOn?"#00d4ff":"#223344",width:20,textAlign:"center",textShadow:isOn?"0 0 8px #00d4ff55":"none"}}>{qty}</span>
                      <button className="qbtn" onClick={()=>setQty(a.id,1)} style={{width:25,height:25,borderRadius:6,background:"#0b1726",border:"1px solid #1a3050",color:"#00d4ff",fontSize:".9rem"}}>+</button>
                      {isOn && <div style={{flex:1,height:3,marginLeft:4}}><div className="eflow" style={{height:"100%"}}/></div>}
                    </div>

                    <div>
                      <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                        <span style={{fontSize:".6rem",color:"#223344"}}>DAILY HOURS</span>
                        <span style={{fontSize:".63rem",fontFamily:"'Orbitron',monospace",color:isOn?"#ffb800":"#223344"}}>{hours}h</span>
                      </div>
                      <input className="rinput" type="range" min=".5" max="24" step=".5" value={hours} onChange={e=>setHrs(a.id,e.target.value)}/>
                    </div>

                    {isOn && <div style={{marginTop:8,padding:"4px 9px",background:"#010c18",borderRadius:5,display:"flex",justifyContent:"space-between"}}>
                      <span style={{fontSize:".62rem",color:"#224466"}}>{units.toFixed(1)} kWh/mo</span>
                      <span style={{fontSize:".58rem",color:"#1a3a55",fontStyle:"italic"}}>{a.tip}</span>
                    </div>}
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div style={{textAlign:"center",marginTop:42}}>
              {totalActive===0 && <div style={{fontSize:".8rem",color:"#334455",marginBottom:13}}>Select at least one appliance to continue</div>}
              {loading ? (
                <div style={{display:"inline-flex",flexDirection:"column",alignItems:"center",gap:13}}>
                  <div style={{width:260,overflow:"hidden",borderRadius:4,background:"#0a1520"}}><div className="lbar"/></div>
                  <div style={{fontFamily:"'Orbitron',monospace",fontSize:".78rem",color:"#00d4ff",letterSpacing:".14em"}}>ANALYSING ENERGY PROFILE...</div>
                </div>
              ) : (
                <button className="btn btn-blue" onClick={calculate} disabled={totalActive===0}
                  style={{padding:"17px 56px",fontFamily:"'Orbitron',monospace",fontSize:".98rem",letterSpacing:".08em",opacity:totalActive>0?1:.4,cursor:totalActive>0?"pointer":"not-allowed"}}>
                  CALCULATE MY BILL ⚡
                </button>
              )}
              <div style={{marginTop:9,fontSize:".68rem",color:"#1e2e40"}}>{totalActive} appliance{totalActive!==1?"s":""} selected</div>
            </div>
          </div>
        )}

        {/* ══════ RESULTS ══════ */}
        {phase==="results" && (
          <div style={{maxWidth:1140,margin:"0 auto",padding:"26px 18px 100px"}} className="fi">

            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:26,flexWrap:"wrap"}}>
              <button className="btn btn-ghost" onClick={()=>setPhase("setup")} style={{padding:"7px 15px",fontSize:".8rem"}}>← Edit</button>
              <div style={{flex:1}}>
                <div style={{fontFamily:"'Orbitron',monospace",fontSize:".9rem",fontWeight:700,color:"#00d4ff"}}>ENERGY INTELLIGENCE REPORT</div>
                <div style={{fontSize:".65rem",color:"#334455",letterSpacing:".08em"}}>{state.name} · ₹{state.rate}/unit · {totalActive} devices</div>
              </div>
              <button className="btn btn-ghost" onClick={reset} style={{padding:"7px 15px",fontSize:".8rem"}}>🔄 Reset</button>
            </div>

            {/* BIG 4 METRICS */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(215px,1fr))",gap:12,marginBottom:22}}>

              {/* Bill */}
              <div className="nc su" style={{background:"linear-gradient(135deg,#06122a,#091c3d)",borderRadius:18,padding:"24px 20px",textAlign:"center",position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:"linear-gradient(90deg,transparent,#00d4ff,transparent)",animation:"shimmer 3s linear infinite",backgroundSize:"300%"}}/>
                <div style={{fontSize:".62rem",letterSpacing:".2em",color:"#2a5577",marginBottom:7}}>MONTHLY BILL</div>
                <div style={{fontFamily:"'Orbitron',monospace",fontSize:"clamp(1.8rem,5vw,2.8rem)",fontWeight:900,color:"#00d4ff",lineHeight:1,textShadow:"0 0 28px #00d4ff44"}}>₹<Counter value={monthlyBill}/></div>
                <div style={{fontSize:".68rem",color:"#1e4466",marginTop:7}}>₹{(monthlyBill/30).toFixed(0)}/day</div>
                <div style={{margin:"12px 0 4px",height:5,background:"#040d1c",borderRadius:3,overflow:"hidden"}}>
                  <div style={{height:"100%",width:`${billLevel.pct}%`,background:`linear-gradient(90deg,#00d4ff,${billLevel.color})`,borderRadius:3,transition:"width 1.5s ease",boxShadow:`0 0 8px ${billLevel.color}44`}}/>
                </div>
                <div style={{fontSize:".62rem",color:billLevel.color}}>{billLevel.label}</div>
                <div style={{marginTop:9,padding:"5px 9px",background:"#020a16",borderRadius:7,display:"flex",justifyContent:"space-between"}}>
                  <span style={{fontSize:".6rem",color:"#223344"}}>goal: ₹{goal.toLocaleString("en-IN")}</span>
                  <span style={{fontFamily:"'Orbitron',monospace",fontSize:".63rem",color:goalColor,fontWeight:700}}>{goalPct.toFixed(0)}%</span>
                </div>
              </div>

              {/* Units */}
              <div className="ac su2" style={{background:"linear-gradient(135deg,#0f0d06,#1a1500)",borderRadius:18,padding:"24px 20px",textAlign:"center",position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:"linear-gradient(90deg,transparent,#ffb800,transparent)",animation:"shimmer 3s linear infinite",backgroundSize:"300%"}}/>
                <div style={{fontSize:".62rem",letterSpacing:".2em",color:"#553d00",marginBottom:7}}>TOTAL UNITS</div>
                <div style={{fontFamily:"'Orbitron',monospace",fontSize:"clamp(1.8rem,5vw,2.8rem)",fontWeight:900,color:"#ffb800",lineHeight:1,textShadow:"0 0 28px #ffb80044"}}><Counter value={monthlyUnits} decimals={1}/></div>
                <div style={{fontFamily:"'Orbitron',monospace",fontSize:".78rem",color:"#553d00",marginTop:4}}>kWh / month</div>
                <div style={{fontSize:".68rem",color:"#3a2c00",marginTop:5}}>{(monthlyUnits/30).toFixed(2)} kWh/day</div>
                <div style={{marginTop:13,display:"flex",justifyContent:"center",gap:3}}>
                  {[...Array(12)].map((_,i)=>(
                    <div key={i} style={{width:7,height:22,borderRadius:2,background:i<Math.round((monthlyUnits/600)*12)?"#ffb800":"#1a1200",transition:`background ${.5+i*.07}s ease`,boxShadow:i<Math.round((monthlyUnits/600)*12)?"0 0 6px #ffb80055":"none"}}/>
                  ))}
                </div>
              </div>

              {/* Grade */}
              <div className="su3" style={{background:`linear-gradient(135deg,${grade.color}09,${grade.color}04)`,border:`1px solid ${grade.color}1a`,borderRadius:18,padding:"24px 20px",textAlign:"center",position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,transparent,${grade.color},transparent)`}}/>
                <div style={{fontSize:".62rem",letterSpacing:".2em",color:"#334455",marginBottom:10}}>ENERGY GRADE</div>
                <Ring pct={100-grade.pct} grade={grade.grade} color={grade.color} size={100}/>
                <div style={{fontSize:".8rem",color:grade.color,marginTop:10,fontWeight:600}}>{grade.label}</div>
                <div style={{fontSize:".66rem",color:"#334455",marginTop:5}}>{grade.pct<40?"🌟 Amazing!":grade.pct<70?"👍 Can improve":"⚠️ Check tips"}</div>
              </div>

              {/* Carbon */}
              <div className="gc su4" style={{background:"linear-gradient(135deg,#06120a,#091a0f)",borderRadius:18,padding:"24px 20px",textAlign:"center",position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:"linear-gradient(90deg,transparent,#34d399,transparent)",animation:"shimmer 3s linear infinite",backgroundSize:"300%"}}/>
                <div style={{fontSize:".62rem",letterSpacing:".2em",color:"#1e4a2a",marginBottom:7}}>CO₂ FOOTPRINT</div>
                <div style={{fontFamily:"'Orbitron',monospace",fontSize:"clamp(1.8rem,5vw,2.8rem)",fontWeight:900,color:"#34d399",lineHeight:1,textShadow:"0 0 28px #34d39944"}}><Counter value={carbonKg}/></div>
                <div style={{fontFamily:"'Orbitron',monospace",fontSize:".78rem",color:"#1e4a2a",marginTop:4}}>kg CO₂ / month</div>
                <div style={{fontSize:".68rem",color:"#143522",marginTop:5}}>≈ {(carbonKg/21.7).toFixed(1)} trees to offset</div>
                <div style={{fontSize:"1.7rem",marginTop:9}}>{carbonKg<100?"🌱":carbonKg<300?"🌿":carbonKg<600?"🌳":"🏭"}</div>
              </div>
            </div>

            {/* TABS */}
            <div style={{display:"flex",borderBottom:"1px solid #111b2b",marginBottom:24,overflowX:"auto"}}>
              {[["summary","📊 Summary"],["breakdown","🔍 Breakdown"],["whatif","🔮 What-If"],["solar","☀️ Solar ROI"],["tips","💡 Tips"],["history",`🕘 History (${history.length})`]].map(([id,lbl])=>(
                <button key={id} className={`tbtn ${tab===id?"on":""}`} onClick={()=>setTab(id)}
                  style={{padding:"11px 18px",border:"none",borderBottom:"2px solid transparent",color:tab===id?"#00d4ff":"#334455",fontFamily:"'Syne',sans-serif",fontSize:".8rem",fontWeight:600,whiteSpace:"nowrap",marginBottom:-1}}>
                  {lbl}
                </button>
              ))}
            </div>

            {/* SUMMARY */}
            {tab==="summary" && (
              <div className="fi">
                <div style={{background:"#06101e",border:"1px solid #111b2b",borderRadius:16,padding:"19px 20px",marginBottom:16}}>
                  <div style={{fontSize:".65rem",letterSpacing:".15em",color:"#225577",marginBottom:12,fontWeight:700}}>🔋 TOP ENERGY CONSUMERS</div>
                  <div style={{height:230}}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={topApps} margin={{top:4,right:8,bottom:4,left:0}}>
                        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#00d4ff"/><stop offset="100%" stopColor="#004488"/></linearGradient></defs>
                        <XAxis dataKey="name" tick={{fill:"#225577",fontSize:10,fontFamily:"Syne"}} axisLine={false} tickLine={false}/>
                        <YAxis tick={{fill:"#225577",fontSize:10}} axisLine={false} tickLine={false} unit=" kWh"/>
                        <Tooltip contentStyle={{background:"#080e1c",border:"1px solid #1e3a5f",borderRadius:8,fontFamily:"Syne",fontSize:".78rem"}} labelStyle={{color:"#aabbcc"}} itemStyle={{color:"#00d4ff"}} formatter={v=>[`${v.toFixed(1)} kWh`,"Usage"]}/>
                        <Bar dataKey="units" fill="url(#bg)" radius={[5,5,0,0]}/>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div style={{display:"grid",gap:7,marginBottom:18}}>
                  {topApps.map((a,i)=>(
                    <div key={a.id} style={{background:"#06101e",border:"1px solid #111b2b",borderRadius:10,padding:"11px 14px",display:"flex",alignItems:"center",gap:11,animation:`slideIn .4s ${i*.05}s ease both`}}>
                      <div style={{fontFamily:"'Orbitron',monospace",fontSize:".65rem",color:"#1a2a38",width:18}}>#{i+1}</div>
                      <span style={{fontSize:"1.1rem"}}>{a.icon}</span>
                      <div style={{flex:1}}>
                        <div style={{fontSize:".83rem",fontWeight:600,color:"#aabcc8"}}>{a.name} × {data[a.id].qty}</div>
                        <div style={{fontSize:".62rem",color:"#223344"}}>{data[a.id].hours}h/day · {a.watt}W</div>
                      </div>
                      <div style={{textAlign:"right"}}>
                        <div style={{fontFamily:"'Orbitron',monospace",fontSize:".82rem",color:"#ffb800",fontWeight:700}}>₹{a.cost.toFixed(0)}</div>
                        <div style={{fontSize:".62rem",color:"#223344"}}>{a.units.toFixed(1)} kWh</div>
                      </div>
                      <div style={{width:65}}>
                        <div style={{height:3,background:"#0a1520",borderRadius:2,overflow:"hidden"}}>
                          <div style={{height:"100%",width:`${(a.units/monthlyUnits)*100}%`,background:PIE_COLORS[i%PIE_COLORS.length],borderRadius:2,boxShadow:`0 0 5px ${PIE_COLORS[i%PIE_COLORS.length]}44`}}/>
                        </div>
                        <div style={{fontSize:".6rem",color:"#223344",textAlign:"right",marginTop:2}}>{((a.units/monthlyUnits)*100).toFixed(0)}%</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{display:"flex",gap:9,justifyContent:"flex-end",flexWrap:"wrap"}}>
                  <button onClick={saveReport} className="btn gc" style={{padding:"10px 20px",color:"#34d399",fontFamily:"'Syne',sans-serif",fontSize:".8rem",fontWeight:700,background:"linear-gradient(135deg,#09221a,#11382a)",borderRadius:10,cursor:"pointer"}}>💾 Save Report</button>
                  <button onClick={()=>setTab("tips")} className="btn btn-blue" style={{padding:"10px 20px",fontFamily:"'Syne',sans-serif",fontSize:".8rem",borderRadius:10}}>💡 Saving Tips →</button>
                </div>
              </div>
            )}

            {/* BREAKDOWN */}
            {tab==="breakdown" && (
              <div className="fi" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(285px,1fr))",gap:16}}>
                <div style={{background:"#06101e",border:"1px solid #111b2b",borderRadius:16,padding:"20px"}}>
                  <div style={{fontSize:".65rem",letterSpacing:".15em",color:"#225577",marginBottom:13,fontWeight:700}}>BY CATEGORY (kWh)</div>
                  {catBreak.length>0 ? (
                    <div style={{height:260}}>
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={catBreak} cx="50%" cy="50%" innerRadius={58} outerRadius={98} paddingAngle={4} dataKey="value">
                            {catBreak.map((_,i)=><Cell key={i} fill={PIE_COLORS[i%PIE_COLORS.length]} stroke="none"/>)}
                          </Pie>
                          <Tooltip contentStyle={{background:"#080e1c",border:"1px solid #1e3a5f",borderRadius:8,fontFamily:"Syne",fontSize:".78rem"}} formatter={v=>[`${v} kWh`,""]}/>
                          <Legend iconType="circle" wrapperStyle={{fontSize:".7rem",fontFamily:"Syne"}}/>
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  ) : <div style={{textAlign:"center",color:"#334455",padding:40}}>No data yet</div>}
                </div>

                <div style={{background:"#06101e",border:"1px solid #111b2b",borderRadius:16,padding:"20px"}}>
                  <div style={{fontSize:".65rem",letterSpacing:".15em",color:"#225577",marginBottom:13,fontWeight:700}}>COST SPLIT</div>
                  <div style={{display:"flex",flexDirection:"column",gap:11}}>
                    {catBreak.map((cat,i)=>{
                      const c=PIE_COLORS[i%PIE_COLORS.length], catCost=cat.value*state.rate, pct=(cat.value/monthlyUnits)*100;
                      return (
                        <div key={cat.name}>
                          <div style={{display:"flex",justifyContent:"space-between",marginBottom:4,alignItems:"center"}}>
                            <span style={{fontSize:".8rem",color:"#aabcc8",display:"flex",alignItems:"center",gap:5}}>
                              <span style={{width:7,height:7,borderRadius:"50%",background:c,display:"inline-block",boxShadow:`0 0 5px ${c}`}}/>
                              {cat.name}
                            </span>
                            <div style={{display:"flex",gap:12}}>
                              <span style={{fontSize:".72rem",color:"#225577"}}>{cat.value} kWh</span>
                              <span style={{fontFamily:"'Orbitron',monospace",fontSize:".75rem",color:c,fontWeight:700}}>₹{catCost.toFixed(0)}</span>
                            </div>
                          </div>
                          <div style={{height:4,background:"#0a1520",borderRadius:2,overflow:"hidden"}}>
                            <div style={{height:"100%",width:`${pct}%`,background:c,borderRadius:2,transition:"width 1.2s ease",boxShadow:`0 0 5px ${c}44`}}/>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div style={{marginTop:20,background:"#030810",borderRadius:10,padding:"13px"}}>
                    <div style={{fontSize:".62rem",color:"#223344",letterSpacing:".1em",marginBottom:9,fontWeight:600}}>📅 PROJECTIONS</div>
                    {[["Daily",monthlyBill/30],["Weekly",(monthlyBill/30)*7],["Monthly",monthlyBill],["Annual",monthlyBill*12]].map(([l,v])=>(
                      <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid #0a1520"}}>
                        <span style={{fontSize:".76rem",color:"#334455"}}>{l}</span>
                        <span style={{fontFamily:"'Orbitron',monospace",fontSize:".8rem",color:"#c8dce8",fontWeight:700}}>₹{Math.round(v).toLocaleString("en-IN")}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* WHAT-IF */}
            {tab==="whatif" && (
              <div className="fi">
                <div style={{background:"#06101e",border:"1px solid #a78bfa1a",borderRadius:16,padding:"20px",marginBottom:18}}>
                  <div style={{fontSize:".65rem",letterSpacing:".15em",color:"#6655aa",marginBottom:7,fontWeight:700}}>🔮 WHAT-IF SIMULATOR</div>
                  <div style={{fontSize:".8rem",color:"#5566aa",marginBottom:18}}>Drag sliders to see how reducing usage affects your bill.</div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(155px,1fr))",gap:10,marginBottom:20}}>
                    {[["Original Bill",`₹${Math.round(monthlyBill).toLocaleString("en-IN")}`,"#00d4ff"],["Simulated Bill",`₹${Math.round(wiBill).toLocaleString("en-IN")}`,"#a78bfa"],["Monthly Saving",`₹${Math.round(wiSaving).toLocaleString("en-IN")}`,wiSaving>=0?"#34d399":"#ff6b6b"],["Annual Saving",`₹${Math.round(wiSaving*12).toLocaleString("en-IN")}`,wiSaving>=0?"#34d399":"#ff6b6b"]].map(([lbl,val,col])=>(
                      <div key={lbl} style={{background:"#030810",border:`1px solid ${col}1a`,borderRadius:10,padding:"11px 14px",textAlign:"center"}}>
                        <div style={{fontSize:".6rem",color:"#334455",marginBottom:4}}>{lbl}</div>
                        <div style={{fontFamily:"'Orbitron',monospace",fontSize:"1rem",fontWeight:700,color:col}}>{val}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{display:"grid",gap:12}}>
                    {topApps.map(a=>{
                      const curr=wiData[a.id]!==undefined?wiData[a.id]:data[a.id].hours;
                      const saving=((data[a.id].hours-curr)*a.watt*data[a.id].qty*30/1000)*state.rate;
                      return (
                        <div key={a.id} style={{background:"#030810",border:"1px solid #111b2b",borderRadius:10,padding:"11px 14px"}}>
                          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:7}}>
                            <div style={{display:"flex",alignItems:"center",gap:7}}>
                              <span>{a.icon}</span>
                              <span style={{fontSize:".82rem",color:"#99aabb"}}>{a.name} × {data[a.id].qty}</span>
                            </div>
                            <div style={{display:"flex",gap:10,alignItems:"center"}}>
                              <span style={{fontSize:".65rem",color:"#334455"}}>orig: {data[a.id].hours}h</span>
                              <span style={{fontFamily:"'Orbitron',monospace",fontSize:".75rem",color:"#a78bfa",fontWeight:700}}>{curr}h</span>
                              {saving!==0 && <span style={{fontSize:".7rem",color:saving>0?"#34d399":"#ff6b6b",fontWeight:700}}>{saving>0?"-":"+"}₹{Math.abs(saving).toFixed(0)}/mo</span>}
                            </div>
                          </div>
                          <input className="wislider" type="range" min="0" max="24" step=".5" value={curr} onChange={e=>setWiData(p=>({...p,[a.id]:Number(e.target.value)}))}/>
                        </div>
                      );
                    })}
                  </div>
                  <div style={{marginTop:14,textAlign:"right"}}>
                    <button onClick={()=>setWiData({})} className="btn btn-ghost" style={{padding:"7px 16px",fontSize:".76rem"}}>Reset Simulation</button>
                  </div>
                </div>
              </div>
            )}

            {/* SOLAR */}
            {tab==="solar" && (
              <div className="fi">
                <div style={{background:"#0f0d06",border:"1px solid #ffb8001a",borderRadius:16,padding:"20px",marginBottom:16}}>
                  <div style={{fontSize:".65rem",letterSpacing:".15em",color:"#664400",marginBottom:14,fontWeight:700}}>☀️ ROOFTOP SOLAR CALCULATOR</div>
                  <div style={{marginBottom:20}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:7}}>
                      <span style={{fontSize:".78rem",color:"#664400"}}>System Capacity</span>
                      <span style={{fontFamily:"'Orbitron',monospace",fontSize:".95rem",color:"#ffb800",fontWeight:700}}>{solarKw} kW</span>
                    </div>
                    <input className="sslider" type="range" min="1" max="10" step=".5" value={solarKw} onChange={e=>setSolarKw(Number(e.target.value))}/>
                    <div style={{display:"flex",justifyContent:"space-between",marginTop:3}}>
                      <span style={{fontSize:".58rem",color:"#443300"}}>1 kW</span>
                      <span style={{fontSize:".58rem",color:"#443300"}}>10 kW</span>
                    </div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))",gap:12,marginBottom:20}}>
                    {[["Monthly Generation",`${solarUnits.toFixed(0)} kWh`,"#ffb800"],["Monthly Savings",`₹${Math.round(solarSaving).toLocaleString("en-IN")}`,"#34d399"],["System Cost",`₹${(solarCost/100000).toFixed(1)}L`,"#fb923c"],["Payback Period",`${payback.toFixed(1)} yrs`,"#00d4ff"],["Bill Coverage",`${Math.min(100,(solarSaving/monthlyBill)*100).toFixed(0)}%`,"#a78bfa"],["Annual Saving",`₹${Math.round(solarSaving*12).toLocaleString("en-IN")}`,"#34d399"]].map(([l,v,c])=>(
                      <div key={l} style={{background:"#060500",border:`1px solid ${c}1a`,borderRadius:12,padding:"13px 15px"}}>
                        <div style={{fontSize:".6rem",color:"#443300",marginBottom:5,letterSpacing:".07em"}}>{l}</div>
                        <div style={{fontFamily:"'Orbitron',monospace",fontSize:"1.05rem",fontWeight:700,color:c}}>{v}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{background:"#060500",borderRadius:12,padding:"15px"}}>
                    <div style={{fontSize:".65rem",color:"#443300",marginBottom:9,fontWeight:600}}>PAYBACK TIMELINE (10 YEARS)</div>
                    <div style={{display:"flex",gap:5,alignItems:"flex-end",height:55}}>
                      {[1,2,3,4,5,6,7,8,9,10].map(yr=>{
                        const cum=solarSaving*12*yr, net=cum-solarCost, isPaid=net>=0;
                        const bh=Math.min(100,(cum/(solarCost*1.5))*100);
                        return (
                          <div key={yr} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
                            <div style={{width:"100%",height:`${bh}%`,background:isPaid?"#34d399":"#ffb800",borderRadius:"3px 3px 0 0",transition:"height .9s ease",boxShadow:isPaid?"0 0 7px #34d39944":"0 0 7px #ffb80044",minHeight:4}}/>
                            <div style={{fontSize:".52rem",color:isPaid?"#34d399":"#443300"}}>Y{yr}</div>
                          </div>
                        );
                      })}
                    </div>
                    <div style={{marginTop:7,fontSize:".7rem",color:"#664400"}}>💡 Break-even at ~{payback.toFixed(1)} years · then pure profit for {(10-payback).toFixed(1)}+ years</div>
                  </div>
                </div>
                <div style={{background:"#06100a",border:"1px solid #34d39918",borderRadius:14,padding:"15px 18px"}}>
                  {["✅ PM Surya Ghar scheme: up to ₹78,000 subsidy","✅ Net metering lets you sell surplus power to grid","✅ 30% tax depreciation benefit for businesses","✅ Panels last 25+ years with minimal maintenance"].map(t=>(
                    <div key={t} style={{fontSize:".78rem",color:"#34d399",lineHeight:2}}>{t}</div>
                  ))}
                </div>
              </div>
            )}

            {/* TIPS */}
            {tab==="tips" && (
              <div className="fi">
                <div style={{background:"#06100a",border:"1px solid #34d39918",borderRadius:12,padding:"13px 18px",marginBottom:18}}>
                  <div style={{fontSize:".8rem",color:"#34d399"}}>💚 Applying all tips could save up to <strong style={{fontFamily:"'Orbitron',monospace"}}>₹{Math.round(monthlyBill*.45).toLocaleString("en-IN")}</strong>/month!</div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(265px,1fr))",gap:13}}>
                  {TIPS.map((tip,i)=>(
                    <div key={i} className="tcrd" onMouseEnter={()=>setHovTip(i)} onMouseLeave={()=>setHovTip(null)}
                      style={{position:"relative",background:hovTip===i?"#06182a":"#06101e",border:`1px solid ${hovTip===i?"#00d4ff2a":"#111b2b"}`,borderRadius:14,padding:"19px",animation:`slideUp .5s ${i*.07}s ease both`}}>
                      <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,transparent,${PIE_COLORS[i%PIE_COLORS.length]},transparent)`,opacity:hovTip===i?1:0,transition:"opacity .3s"}}/>
                      <div style={{fontSize:"1.9rem",marginBottom:9}}>{tip.icon}</div>
                      <div style={{fontSize:".9rem",fontWeight:700,color:"#c8dce8",marginBottom:6}}>{tip.title}</div>
                      <div style={{fontSize:".76rem",color:"#4466aa",lineHeight:1.65,marginBottom:13}}>{tip.desc}</div>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:7}}>
                        <span style={{fontSize:".62rem",color:"#223344"}}>Potential saving</span>
                        <div style={{background:"#06100a",border:"1px solid #34d39928",borderRadius:5,padding:"3px 9px"}}>
                          <span style={{fontFamily:"'Orbitron',monospace",fontSize:".78rem",color:"#34d399",fontWeight:700}}>-{tip.saving}%</span>
                        </div>
                      </div>
                      <div style={{height:3,background:"#0a1520",borderRadius:2,overflow:"hidden"}}>
                        <div style={{height:"100%",width:hovTip===i?`${tip.saving}%`:"0%",background:"linear-gradient(90deg,#34d399,#00d4ff)",borderRadius:2,transition:"width .7s ease",boxShadow:"0 0 7px #34d39955"}}/>
                      </div>
                      <div style={{marginTop:5,fontSize:".65rem",color:"#1e4a2a"}}>Save ~₹{Math.round(monthlyBill*tip.saving/100)}/mo</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* HISTORY */}
            {tab==="history" && (
              <div className="fi">
                {history.length===0 ? (
                  <div style={{textAlign:"center",padding:"60px 20px",color:"#223344"}}>
                    <div style={{fontSize:"3rem",marginBottom:14,animation:"float 3s ease-in-out infinite"}}>🕘</div>
                    <div style={{fontSize:".92rem",marginBottom:7}}>No saved reports yet</div>
                    <div style={{fontSize:".75rem"}}>Go to Summary and click "Save Report"</div>
                  </div>
                ):(
                  <>
                    {history.length>=2 && (()=>{
                      const diff=history[0].bill-history[1].bill, pct=Math.abs((diff/history[1].bill)*100).toFixed(1);
                      return <div style={{background:diff>0?"#140808":"#06110a",border:`1px solid ${diff>0?"#ff6b6b1a":"#34d3991a"}`,borderRadius:12,padding:"13px 18px",marginBottom:16}}>
                        <span style={{fontSize:".8rem",color:diff>0?"#ff6b6b":"#34d399"}}>{diff>0?"📈":"📉"} vs last: {diff>0?"+":""}₹{Math.abs(diff).toLocaleString("en-IN")} ({diff>0?"+":"-"}{pct}%) {diff>0?"— Check tips!":"— Great improvement! 🎉"}</span>
                      </div>;
                    })()}
                    <div style={{background:"#06101e",border:"1px solid #111b2b",borderRadius:16,overflow:"hidden",marginBottom:18}}>
                      <div style={{display:"grid",gridTemplateColumns:"1.1fr 1.4fr 1fr 1fr 1fr .6fr .6fr",padding:"10px 14px",background:"#030810",gap:6}}>
                        {["Date","State","Units","Bill","CO₂","Devs","Grade"].map(h=>(
                          <div key={h} style={{fontSize:".58rem",color:"#223344",letterSpacing:".1em",fontWeight:700}}>{h}</div>
                        ))}
                      </div>
                      {history.map((row,i)=>(
                        <div key={row.id} className="hrow" style={{display:"grid",gridTemplateColumns:"1.1fr 1.4fr 1fr 1fr 1fr .6fr .6fr",padding:"11px 14px",borderTop:"1px solid #0a1520",gap:6,animation:`slideIn .4s ${i*.04}s ease both`}}>
                          <div style={{fontSize:".72rem",color:"#6677aa"}}>{row.date}</div>
                          <div style={{fontSize:".72rem",color:"#445566"}}>{row.state}</div>
                          <div style={{fontFamily:"'Orbitron',monospace",fontSize:".72rem",color:"#ffb800"}}>{row.units}</div>
                          <div style={{fontFamily:"'Orbitron',monospace",fontSize:".72rem",color:"#00d4ff",fontWeight:700}}>₹{row.bill.toLocaleString("en-IN")}</div>
                          <div style={{fontFamily:"'Orbitron',monospace",fontSize:".72rem",color:"#34d399"}}>{row.carbon}</div>
                          <div style={{fontSize:".72rem",color:"#445566"}}>{row.devices}</div>
                          <div style={{fontFamily:"'Orbitron',monospace",fontSize:".68rem",color:getGrade(row.units).color,fontWeight:700}}>{row.grade||"—"}</div>
                        </div>
                      ))}
                    </div>
                    {history.length>=2 && (
                      <div style={{background:"#06101e",border:"1px solid #111b2b",borderRadius:16,padding:"18px"}}>
                        <div style={{fontSize:".65rem",letterSpacing:".15em",color:"#225577",marginBottom:13,fontWeight:700}}>📈 BILL TREND</div>
                        <div style={{height:170}}>
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={[...history].reverse()} margin={{top:5,right:8,bottom:5,left:0}}>
                              <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#00d4ff" stopOpacity={.3}/><stop offset="100%" stopColor="#00d4ff" stopOpacity={0}/></linearGradient></defs>
                              <XAxis dataKey="date" tick={{fill:"#225577",fontSize:10,fontFamily:"Syne"}} axisLine={false} tickLine={false}/>
                              <YAxis tick={{fill:"#225577",fontSize:10}} axisLine={false} tickLine={false}/>
                              <Tooltip contentStyle={{background:"#080e1c",border:"1px solid #1e3a5f",borderRadius:8,fontFamily:"Syne",fontSize:".76rem"}} formatter={v=>[`₹${v}`,"Bill"]}/>
                              <Area type="monotone" dataKey="bill" stroke="#00d4ff" strokeWidth={2} fill="url(#ag)" dot={{fill:"#00d4ff",r:4}}/>
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    )}
                  </>
                )}
                <div style={{marginTop:16,textAlign:"right"}}>
                  <button onClick={saveReport} className="btn btn-blue" style={{padding:"10px 22px",fontFamily:"'Syne',sans-serif",fontSize:".8rem",borderRadius:10}}>💾 Save Current Report</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STICKY NAV */}
        {(phase==="setup"||phase==="results") && (
          <div style={{position:"fixed",bottom:0,left:0,right:0,background:"#030810f0",backdropFilter:"blur(18px)",borderTop:"1px solid #111b2b",padding:"9px 18px",display:"flex",alignItems:"center",justifyContent:"space-between",zIndex:60}}>
            <div style={{display:"flex",alignItems:"center",gap:7}}>
              <span style={{fontSize:"1rem"}}>⚡</span>
              <span style={{fontFamily:"'Orbitron',monospace",fontSize:".6rem",color:"#223344",letterSpacing:".06em"}}>WATT'S YOUR BILL</span>
            </div>
            <div style={{display:"flex",gap:16}}>
              {[["⚡",monthlyUnits.toFixed(1)+" kWh","#ffb800"],["₹",Math.round(monthlyBill).toLocaleString("en-IN"),"#00d4ff"],["🌱",Math.round(carbonKg)+" kg","#34d399"],[grade.grade,"GRADE",grade.color]].map(([ic,val,col])=>(
                <div key={val} style={{textAlign:"center"}}>
                  <div style={{fontFamily:"'Orbitron',monospace",fontSize:".76rem",fontWeight:700,color:col}}>{ic} {val}</div>
                </div>
              ))}
            </div>
            <button onClick={()=>setPhase("landing")} className="btn btn-ghost" style={{padding:"5px 11px",fontSize:".68rem"}}>Home</button>
          </div>
        )}

        {toast && <div className="toast">✅ Report saved to history!</div>}
      </div>
    </div>
  );
}
