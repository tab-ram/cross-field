"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Calendar,
  CircleDollarSign,
  Cpu,
  Layers,
  LineChart,
  Navigation,
  PieChart as PieIcon,
  Target,
  TrendingUp,
  Zap,
  Info,
} from "lucide-react";
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as ReTooltip,
} from "recharts";

// --- 역사적 데이터 기반 파동 상수 (FIXED) ---
const WAVE_CONST = {
  KITCHEN: { base: 2023, period: 4 },
  JUGLAR: { base: 2020, period: 10 },
  KUZNETS: { base: 2021, period: 20 },
  KONDRATIEV: { base: 2020, period: 60 },
};

// --- 실시간 앵커 데이터 (2026.08) ---
const ANCHOR = {
  ndx: 29847.24,
  ndxDiff: 1.42,
  gspc: 6842.12,
  gspcDiff: 0.85,
  tnx: 4.63,
  dxy: 106.82,
  usdkrw: 1423.71,
  fearGreed: 74,
};

export default function CrossFieldFinal() {
  const [tab, setTab] = useState<"LIVE" | "PLANNER" | "GUIDE">("LIVE");
  const [curAge, setCurAge] = useState<number>(17);
  const [hopeAge, setHopeAge] = useState<number>(30);
  const [cash, setCash] = useState<number>(100000000);
  const [market, setMarket] = useState({ ...ANCHOR, loading: true });
  const [activeNode, setActiveNode] = useState<number | null>(null);
  const [allocWave, setAllocWave] = useState<keyof typeof WAVE_CONST | "CRASH" | "REVOLUTION">("JUGLAR");

  // --- 실시간 데이터 시뮬레이션 (5초 주기) ---
  useEffect(() => {
    const itv = setInterval(() => {
      setMarket((p) => ({
        ...p,
        ndx: ANCHOR.ndx + (Math.random() * 8 - 4),
        gspc: ANCHOR.gspc + (Math.random() * 2 - 1),
        usdkrw: ANCHOR.usdkrw + (Math.random() * 1.2 - 0.6),
        loading: false,
      }));
    }, 5000);
    return () => clearInterval(itv);
  }, []);

  // --- 엄격한 100분율 수학 엔진 ---
  const curYear = 2026;
  const targetYear = curYear + (hopeAge - curAge);

  const waveMatrix = useMemo(() => {
    return Object.entries(WAVE_CONST).map(([key, p]) => {
      const elapsed = targetYear - p.base;
      const prog = Math.round((((elapsed % p.period) + p.period) % p.period) / p.period * 100);
      
      let phase = "";
      if (prog === 50) phase = "정점 (Peak)";
      else if (prog === 0 || prog === 100) phase = "저점 (Trough) 전환기";
      else if (prog < 25) phase = "도약기 (Leap)";
      else if (prog < 50) phase = "상승기 (Expansion)";
      else if (prog < 75) phase = "수축기 (Contraction)";
      else phase = "하강기 (Decline)";

      return { key, prog, phase, name: key };
    });
  }, [targetYear]);

  // --- 자산 배분 엔진 ---
  const allocation = useMemo(() => {
    const config = {
      KITCHEN: { g: 40, s: 30, l: 10, c: 20 },
      JUGLAR: { g: 80, s: 5, l: 5, c: 10 },
      KUZNETS: { g: 10, s: 10, l: 10, c: 70 },
      KONDRATIEV: { g: 70, s: 10, l: 10, c: 10 },
      CRASH: { g: 80, s: 5, l: 5, c: 10 },
      REVOLUTION: { g: 70, s: 10, l: 10, c: 10 },
    }[allocWave === "JUGLAR" ? "CRASH" : allocWave === "KONDRATIEV" ? "REVOLUTION" : allocWave] || { g: 50, s: 20, l: 10, c: 20 };

    return [
      { name: "성장자산 (Stock)", value: (cash * config.g) / 100, color: "#10B981" },
      { name: "단기채권 (Short)", value: (cash * config.s) / 100, color: "#3B82F6" },
      { name: "장기채권 (Long)", value: (cash * config.l) / 100, color: "#8B5CF6" },
      { name: "현금방어 (Cash)", value: (cash * config.c) / 100, color: "#FACC15" },
    ];
  }, [allocWave, cash]);

  const f2 = (n: number) => n.toFixed(2);
  const kw = (n: number) => new Intl.NumberFormat("ko-KR").format(Math.floor(n));

  return (
    <div className="min-h-screen bg-[#06080B] text-slate-200 font-sans selection:bg-emerald-500/30 pb-10">
      {/* BRANDING HEADER */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#06080B]/90 backdrop-blur-xl px-4 md:px-8 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.5)] shrink-0">
              <Layers className="text-black" size={22} fill="black" />
            </div>
            <h1 className="text-lg font-black tracking-tighter text-emerald-400 italic">CROSS FIELD</h1>
          </div>
          <div className="flex rounded-full bg-white/5 p-1 border border-white/10 scale-90 md:scale-100">
            {(["LIVE", "PLANNER", "GUIDE"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`rounded-full px-4 md:px-6 py-2 text-[11px] font-black transition-all ${tab === t ? "bg-white/10 text-emerald-400 shadow-xl" : "text-slate-500 hover:text-slate-300"}`}>
                {t === "LIVE" ? "실시간 지표" : t === "PLANNER" ? "인생 플래너" : "파동 가이드"}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 md:px-8 py-8 space-y-8">
        {/* TAB 1: LIVE DASHBOARD */}
        {tab === "LIVE" && (
          <div className="space-y-6 animate-in fade-in duration-700">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <LiveCard label="나스닥 100" sub="NASDAQ 100 / ^NDX" val={f2(market.ndx)} diff={market.ndxDiff} />
              <LiveCard label="S&P 500" sub="S&P 500 / ^GSPC" val={f2(market.gspc)} diff={market.gspcDiff} />
              <LiveCard label="미국채 10년물" sub="US 10Y Yield / ^TNX" val={`${f2(market.tnx)}%`} diff={0.08} isWarn />
              <LiveCard label="달러 인덱스" sub="US Dollar Index / DX-Y" val={f2(market.dxy)} diff={0.15} />
              <LiveCard label="원/달러 환율" sub="USD/KRW Currency" val={`${f2(market.usdkrw)}원`} diff={-0.32} />
              <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/5 p-6 flex flex-col justify-center">
                <span className="text-[10px] font-black text-emerald-400 uppercase mb-2">Market Sentiment</span>
                <h3 className="text-xl font-black text-white italic">Strong Leap Phase</h3>
              </div>
            </div>
            <div className="rounded-3xl border border-white/5 bg-[#101216] p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Fear & Greed Index</span>
                <span className="font-mono text-xl font-black text-emerald-400">{market.fearGreed}</span>
              </div>
              <div className="relative h-3 w-full rounded-full bg-slate-800 overflow-hidden">
                <div className="absolute top-0 h-full bg-gradient-to-r from-red-500 via-yellow-400 to-emerald-500" style={{ width: `${market.fearGreed}%` }} />
                <div className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_white]" style={{ left: `${market.fearGreed}%` }} />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PLANNER & MATRIX */}
        {tab === "PLANNER" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* INPUTS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <InputBox label="현재 나이" val={curAge} set={setCurAge} icon={<Navigation size={14}/>} />
              <InputBox label="희망 분석 나이" val={hopeAge} set={setHopeAge} icon={<Target size={14}/>} />
              <InputBox label="보유 현금" val={cash} set={setCash} icon={<CircleDollarSign size={14}/>} isL />
            </div>

            {/* BRIEFING */}
            <div className="rounded-3xl border border-white/5 bg-gradient-to-br from-[#12151B] to-[#06080B] p-6 md:p-8">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-black text-white uppercase tracking-widest italic"><TrendingUp className="text-emerald-400" size={18}/> 맞춤형 경제 브리핑</h3>
              <div className="space-y-4 text-sm md:text-base leading-relaxed text-slate-300 font-medium">
                <p>
                  <span className="text-emerald-400 font-black">현재 {curAge}세(2026년) 상황:</span> 고금리 누적 충격이 실물로 번지는 <span className="text-red-400 font-bold">주글라 수축기 후반부</span>와 AI 혁명이 고개를 드는 <span className="text-emerald-400 font-bold">콘드라티예프 6차 도약기 초입</span>에 정면으로 위치해 있습니다.
                </p>
                <p className="border-t border-white/5 pt-4">
                  <span className="text-blue-400 font-black">향후 타임라인:</span> 4년 뒤({curAge+4}세/2030년)에는 10년 주기 설비 과열이 터지는 <span className="underline decoration-red-500/50">[주글라 파동 대바닥]</span>이 도래하며, 14년 뒤({curAge+14}세/2040년)에는 인구 구조 및 부동산 공급 절정이 맞물리는 <span className="underline decoration-blue-500/50">[쿠즈네츠 파동 부동산 최바닥]</span>이 도래합니다.
                </p>
              </div>
            </div>

            {/* TIMELINE (TOUCH TOGGLE) */}
            <div className="rounded-3xl border border-white/5 bg-[#0A0C10] p-6 md:p-10">
              <h3 className="mb-12 text-sm font-black text-white uppercase tracking-widest flex items-center gap-2"><BarChart3 className="text-emerald-400" size={18}/> 유동성 로드맵 (Touch Node)</h3>
              <div className="relative flex justify-between items-center px-4 md:px-12">
                <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 -translate-y-1/2" />
                {[
                  { a: curAge, y: 2026, t: "현재: 고금리 리스크 관리 및 AI 성장주 중심 포트폴리오 운용 시기" },
                  { a: curAge + 4, y: 2030, t: "2030년: 부채 청산 주기 바닥. 우량 기술주 및 지수 헐값 매집 골든타임" },
                  { a: curAge + 10, y: 2036, t: "2036년: 중기 확장기 정점 통과. 자산 일부 현금화 및 안전자산 이동" },
                  { a: curAge + 20, y: 2046, t: "2046년: 쿠즈네츠 장기 바닥. 부동산 실물 자산 비중 극대화 시기" }
                ].map((n, i) => (
                  <TimelineNode key={i} n={n} i={i} active={activeNode === i} onClick={() => setActiveNode(activeNode === i ? null : i)} />
                ))}
              </div>
            </div>

            {/* MATRIX & PIE */}
            <div className="grid lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 rounded-3xl border border-white/5 bg-[#0A0C10] p-6 md:p-8">
                <h3 className="mb-8 text-sm font-black text-white uppercase tracking-widest flex items-center gap-2"><Layers className="text-emerald-400" size={18}/> {hopeAge}세 ({targetYear}년) 파동 매트릭스</h3>
                <div className="space-y-6">
                  {waveMatrix.map((c) => (
                    <div key={c.key} className="space-y-2">
                      <div className="flex justify-between items-end">
                        <span className="text-xs font-black text-white">{c.name} <span className="text-[10px] text-slate-500 font-bold ml-2">{c.phase}</span></span>
                        <span className="font-mono text-sm font-black text-emerald-400">{c.prog}%</span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-white/5 overflow-hidden">
                        <div className={`h-full transition-all duration-1000 ${c.key === 'JUGLAR' ? 'bg-red-500' : c.key === 'KONDRATIEV' ? 'bg-emerald-500' : 'bg-slate-700'}`} style={{ width: `${c.prog}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-3xl border border-white/5 bg-[#0A0C10] p-6 md:p-8">
                <h3 className="mb-6 text-sm font-black text-white uppercase tracking-widest flex items-center gap-2"><PieIcon className="text-emerald-400" size={18}/> 자산 배분 스위칭</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {(["KITCHEN", "JUGLAR", "KUZNETS", "KONDRATIEV"] as const).map(k => (
                    <button key={k} onClick={() => setAllocWave(k)} className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all ${allocWave === k ? "bg-emerald-500 text-black" : "bg-white/5 text-slate-500 hover:text-slate-300"}`}>{k}</button>
                  ))}
                </div>
                <div className="h-56 mb-8">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={allocation} innerRadius={60} outerRadius={85} paddingAngle={5} dataKey="value" stroke="none">
                        {allocation.map((e, idx) => <Cell key={idx} fill={e.color} />)}
                      </Pie>
                      <ReTooltip contentStyle={{backgroundColor:'#06080B', border:'none', borderRadius:'12px'}} itemStyle={{fontSize:'12px', fontWeight:'bold'}} formatter={(v:any)=>`${kw(v)}원`}/>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2">
                  {allocation.map((item, i) => (
                    <div key={i} className="flex justify-between items-center p-3 rounded-xl bg-black/20 border border-white/5">
                      <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400"><div className="h-2 w-2 rounded-full" style={{backgroundColor:item.color}}/> {item.name}</div>
                      <span className="font-mono text-xs font-black text-white">{kw(item.value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ENCYCLOPEDIA */}
        {tab === "GUIDE" && (
          <div className="grid gap-6 md:grid-cols-2 animate-in fade-in duration-700">
            <GuideCard 
              title="키친 파동 (Kitchin)" 
              sub="3~4년 주기 | 단기 재고 변동"
              desc="기업의 단기 재고 변동과 공급망 불일치 원인 분석. 재고 과잉 시 투자를 줄여 경기가 잠시 꺾입니다."
              step="[도약] 재고 감소 및 출하 증가. [수축] 재고 정점 및 지수 정체. [하강] 공장 가동률 저하 및 지수 조정."
            />
            <GuideCard 
              title="주글라 파동 (Juglar)" 
              sub="8~10년 주기 | 설비투자 및 부채"
              desc="대규모 설비 투자 및 부채 거품 청산 원인 분석. 고금리를 버티지 못한 연쇄 부도가 폭락장을 만듭니다."
              step="[도약] 신규 설비 투자 및 대세 상승. [수축] 금리 인상 및 마진 축소. [하강] 한계 기업 도산 및 우량주 매집 기회."
              isRed
            />
            <GuideCard 
              title="쿠즈네츠 파동 (Kuznets)" 
              sub="15~25년 주기 | 부동산 및 인구"
              desc="인구 구조 변화와 건축 사이클 원인 분석. 주택 수요 정점과 공급 물량이 맞물릴 때 자산 시장의 기둥이 흔들립니다."
              step="[도약] 주택 수요 유입 및 건설 활황. [수축] 가격 고점 인식 및 거래 급감. [하강] 인구 절벽 및 부동산 매수 적기."
            />
            <GuideCard 
              title="콘드라티예프 (Kondratiev)" 
              sub="45~60년 주기 | 기술 패러다임"
              desc="인류 패러다임을 바꾸는 세기말적 기술 혁신 원인 분석. 현재는 제6차 AI 및 로봇공학이 지배합니다."
              step="[도약] 신기술 등장으로 기술주 수백 배 폭등. [수축] 시장 포화 및 독점 규제 시작. [하강] 기술 거품 해소 및 세대 교체."
              isGreen
            />
          </div>
        )}
      </main>
    </div>
  );
}

// --- SUB COMPONENTS ---

function LiveCard({ label, sub, val, diff, isWarn }: any) {
  return (
    <div className="rounded-3xl border border-white/5 bg-[#101216] p-6 hover:border-emerald-500/30 transition-all group">
      <div className="mb-4 flex justify-between items-start">
        <div><span className="block text-[10px] font-black text-white uppercase tracking-tighter">{label}</span><span className="text-[9px] font-bold text-slate-600">{sub}</span></div>
        <div className="h-8 w-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-500 group-hover:text-emerald-400 transition-colors"><Activity size={14}/></div>
      </div>
      <div className="flex justify-between items-end">
        <div className={`font-mono text-2xl font-black tracking-tighter ${isWarn ? 'text-red-400' : 'text-white'}`}>{val}</div>
        <div className={`flex items-center text-xs font-black ${diff > 0 ? 'text-emerald-400' : 'text-red-400'}`}>{diff > 0 ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>}{Math.abs(diff).toFixed(2)}%</div>
      </div>
    </div>
  );
}

function InputBox({ label, val, set, icon, isL }: any) {
  return (
    <div className="rounded-2xl border border-white/5 bg-[#101216] p-5 focus-within:border-emerald-500/30 transition-all">
      <div className="flex items-center gap-2 text-[10px] font-black text-slate-600 uppercase mb-2">{icon} {label}</div>
      <input type="number" value={val} onChange={(e)=>set(Number(e.target.value))} className={`w-full bg-transparent font-mono font-black text-white outline-none ${isL ? 'text-2xl' : 'text-xl'}`} />
    </div>
  );
}

function TimelineNode({ n, i, active, onClick }: any) {
  return (
    <div className="relative flex flex-col items-center group">
      <button onClick={onClick} className={`z-10 h-10 w-10 md:h-12 md:w-12 rounded-full border-4 border-[#06080B] flex items-center justify-center transition-all ${i === 0 ? 'bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.5)] animate-pulse' : 'bg-slate-800 hover:bg-slate-700'}`}>
        <Zap size={18} className={i === 0 ? 'text-black' : 'text-slate-500'} />
      </button>
      <div className="mt-3 flex flex-col items-center">
        <span className={`text-[11px] font-black ${i === 0 ? 'text-emerald-400' : 'text-slate-500'}`}>{n.a}세</span>
        <span className="text-[9px] font-bold text-slate-700">{n.y}년</span>
      </div>
      
      {/* TOOLTIP TOGGLE */}
      {active && (
        <div className="absolute bottom-full mb-6 left-1/2 -translate-x-1/2 w-48 md:w-64 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl z-50 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
          <p className="text-[11px] md:text-xs text-slate-200 font-medium leading-relaxed">{n.t}</p>
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-white/10" />
        </div>
      )}
    </div>
  );
}

function GuideCard({ title, sub, desc, step, isRed, isGreen }: any) {
  return (
    <div className={`rounded-3xl border p-8 space-y-6 transition-all ${isRed ? 'border-red-500/40 bg-red-500/5' : isGreen ? 'border-emerald-500/40 bg-emerald-500/5' : 'border-white/5 bg-[#101216] opacity-60'}`}>
      <div className="flex gap-4">
        <div className={`h-12 w-12 rounded-2xl flex items-center justify-center ${isRed ? 'bg-red-500' : isGreen ? 'bg-emerald-500' : 'bg-white/5'} text-black`}>
          <Cpu size={24} fill={isRed || isGreen ? "black" : "transparent"} />
        </div>
        <div>
          <h4 className="font-black text-white text-lg">{title}</h4>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{sub}</span>
        </div>
      </div>
      <div className="space-y-4">
        <p className="text-xs text-slate-300 leading-relaxed font-medium">{desc}</p>
        <div className="p-4 rounded-2xl bg-black/40 border border-white/5">
          <span className="text-[10px] font-black text-slate-600 uppercase block mb-1 tracking-tighter">Phase Definition</span>
          <p className="text-[11px] text-slate-400 font-medium italic">"{step}"</p>
        </div>
      </div>
    </div>
  );
}