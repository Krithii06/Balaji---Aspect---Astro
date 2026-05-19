import React, { useState, useMemo } from 'react';
import SouthIndianChart from '../components/SouthIndianChart';
import { Stars, SectionTitle, ResultBlock, Tag, Divider } from '../components/ui';
import {
  RASHIS, PLANETS, BIRTH_STARS, DASA_YEARS, DASA_ORDER, DIKBALA_HOUSE,
  getPlanetDignity, getThikaBalam, analyzeYogas, analyzeCareer,
  analyzeMarriage, analyzeForeign, analyzeParentsHealth,
  calculateDasa, getCurrentDasha, getBhuktis, getRashiOfHouse,
  aspectsHouse, aspectsEachOther
} from '../data/engine';

const PLANET_COLORS = {
  Surya:'#E8A020',Chandra:'#7EC8E8',Kuja:'#E84040',Budha:'#4DC860',
  Guru:'#E8D040',Sukra:'#E880C0',Sani:'#9090B0',Rahu:'#9040C0',Ketu:'#C07040'
};
const PLIST = ['Surya','Chandra','Kuja','Budha','Guru','Sukra','Sani','Rahu','Ketu'];

const initChart = {
  ascendant:'Mesha', gender:'male', birthStar:'', birthYear:1990,
  vargottama:[], retrograde:[], combust:[],
  planets:{ Surya:'',Chandra:'',Kuja:'',Budha:'',Guru:'',Sukra:'',Sani:'',Rahu:'',Ketu:'' },
  degrees:{ Surya:'',Chandra:'',Kuja:'',Budha:'',Guru:'',Sukra:'',Sani:'',Rahu:'',Ketu:'' },
  navamsa:{ Surya:'',Chandra:'',Kuja:'',Budha:'',Guru:'',Sukra:'',Sani:'',Rahu:'',Ketu:'' },
};

function toggle(arr, v){ return arr.includes(v) ? arr.filter(x=>x!==v) : [...arr,v]; }

const TABS = [
  { id:'chart',   label:'Chart',    tamil:'ஜாதகம்',   icon:'⬡' },
  { id:'yogas',   label:'Yogas',    tamil:'யோகங்கள்', icon:'★' },
  { id:'career',  label:'Career',   tamil:'தொழில்',   icon:'💼' },
  { id:'marriage',label:'Marriage', tamil:'திருமணம்', icon:'💍' },
  { id:'foreign', label:'Foreign',  tamil:'வெளிநாடு', icon:'✈' },
  { id:'parents', label:'Parents',  tamil:'பெற்றோர்', icon:'👨‍👩‍👧' },
  { id:'dasha',   label:'Dasha',    tamil:'தசை',      icon:'⏳' },
];

export default function AnalysisPage() {
  const [chart, setChart] = useState(initChart);
  const [analyzed, setAnalyzed] = useState(false);
  const [tab, setTab] = useState('chart');
  const [showTamil, setShowTamil] = useState(false);
  const [expandedDasa, setExpandedDasa] = useState(null);

  const upd = (field, val) => setChart(c => ({ ...c, [field]: val }));
  const updP = (planet, val) => setChart(c => ({ ...c, planets: { ...c.planets, [planet]: val } }));
  const updDeg = (planet, val) => setChart(c => ({ ...c, degrees: { ...c.degrees, [planet]: val } }));
  const updNav = (planet, val) => setChart(c => ({ ...c, navamsa: { ...c.navamsa, [planet]: val } }));
  const togVarg = (p) => setChart(c => ({ ...c, vargottama: toggle(c.vargottama||[], p) }));
  const togRetro = (p) => setChart(c => ({ ...c, retrograde: toggle(c.retrograde||[], p) }));
  const togCombust = (p) => setChart(c => ({ ...c, combust: toggle(c.combust||[], p) }));

  const ascIdx = RASHIS.findIndex(r => r.name === chart.ascendant);

  // Compute all analysis
  const dignity = useMemo(() => {
    const d = {};
    PLIST.forEach(pid => {
      if (chart.planets[pid]) {
        d[pid] = getPlanetDignity(pid, chart.planets[pid], chart.ascendant, chart.vargottama, chart.retrograde, chart.combust);
      }
    });
    return d;
  }, [chart]);

  const dasas = useMemo(() => chart.birthStar && chart.birthYear ? calculateDasa(chart.birthStar, chart.birthYear) : null, [chart.birthStar, chart.birthYear]);
  const currentDasha = useMemo(() => getCurrentDasha(dasas), [dasas]);
  const thika = useMemo(() => analyzed ? getThikaBalam(chart.planets, chart.vargottama, chart.ascendant, dignity) : [], [chart, dignity, analyzed]);
  const yogas = useMemo(() => analyzed ? analyzeYogas(chart.planets, chart.ascendant, chart.vargottama, dignity) : [], [chart, dignity, analyzed]);
  const career = useMemo(() => analyzed ? analyzeCareer(chart.planets, chart.ascendant, dignity) : null, [chart, dignity, analyzed]);
  const marriage = useMemo(() => analyzed ? analyzeMarriage(chart.planets, chart.ascendant, chart.gender, chart.vargottama) : [], [chart, analyzed]);
  const foreign = useMemo(() => analyzed ? analyzeForeign(chart.planets, chart.ascendant, dasas) : [], [chart, dasas, analyzed]);
  const parentsHealth = useMemo(() => analyzed ? analyzeParentsHealth(chart.planets, chart.ascendant, chart.gender, dignity) : null, [chart, dignity, analyzed]);

  const getHouseRashi = (h) => h ? RASHIS[(ascIdx + Number(h) - 1) % 12] : null;

  const inputSection = (
    <div style={{ display:'grid', gap:16 }}>
      {/* Basic */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:12 }}>
        <div>
          <label className={showTamil?'tamil':''}>Ascendant {showTamil&&'(லக்னம்)'}</label>
          <select value={chart.ascendant} onChange={e=>upd('ascendant',e.target.value)}>
            {RASHIS.map(r=><option key={r.name} value={r.name}>{showTamil?r.tamil:r.name} ({r.english})</option>)}
          </select>
        </div>
        <div>
          <label>Gender</label>
          <select value={chart.gender} onChange={e=>upd('gender',e.target.value)}>
            <option value="male">Male</option><option value="female">Female</option>
          </select>
        </div>
        <div>
          <label className={showTamil?'tamil':''}>Birth Star {showTamil&&'(நட்சத்திரம்)'}</label>
          <select value={chart.birthStar} onChange={e=>upd('birthStar',e.target.value)}>
            <option value="">-- Select --</option>
            {BIRTH_STARS.map(s=><option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label>Birth Year</label>
          <input type="number" value={chart.birthYear} onChange={e=>upd('birthYear',e.target.value)} min="1900" max="2030"/>
        </div>
      </div>

      {/* Planet table */}
      <div style={{ overflowX:'auto' }}>
        <table style={{ width:'100%', borderCollapse:'collapse', fontSize:'0.82rem', minWidth:700 }}>
          <thead>
            <tr style={{ borderBottom:'1px solid var(--border)', background:'var(--surface3)' }}>
              {['Planet / கிரகம்','House','Degree°','Navamsa Rashi','Vargottama ✦','Retro ℞','Combust 🔥'].map(h=>(
                <th key={h} style={{ padding:'8px 10px', textAlign:'left', color:'var(--gold)', fontFamily:"'Cinzel',serif", fontSize:'0.68rem', letterSpacing:'0.06em', whiteSpace:'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PLIST.map(pid=>{
              const pl = PLANETS.find(p=>p.id===pid);
              const h = chart.planets[pid];
              const rashiHere = h ? getHouseRashi(h) : null;
              const isVarg = (chart.vargottama||[]).includes(pid);
              const isRetro = (chart.retrograde||[]).includes(pid);
              const isCombust = (chart.combust||[]).includes(pid);
              return (
                <tr key={pid} style={{ borderBottom:'1px solid rgba(201,168,76,0.08)', transition:'background 0.2s' }}
                  onMouseEnter={e=>e.currentTarget.style.background='rgba(201,168,76,0.03)'}
                  onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                  <td style={{ padding:'8px 10px' }}>
                    <div style={{ display:'flex', flexDirection:'column', gap:1 }}>
                      <span style={{ color:PLANET_COLORS[pid], fontFamily:"'Cinzel',serif", fontWeight:600, fontSize:'0.85rem' }}>{pid}</span>
                      <span className="tamil" style={{ color:'var(--text3)', fontSize:'0.72rem' }}>{pl.tamil}</span>
                    </div>
                  </td>
                  <td style={{ padding:'8px 10px' }}>
                    <select value={h||''} onChange={e=>updP(pid,e.target.value)} style={{ width:80, fontSize:'0.8rem', padding:'4px 6px' }}>
                      <option value="">—</option>
                      {Array.from({length:12},(_,i)=>i+1).map(n=>(
                        <option key={n} value={n}>H{n} · {RASHIS[(ascIdx+n-1)%12]?.name}</option>
                      ))}
                    </select>
                    {rashiHere && <div style={{ fontSize:'0.7rem', color:'var(--text3)', marginTop:2 }}>{rashiHere.name}</div>}
                  </td>
                  <td style={{ padding:'8px 10px' }}>
                    <input type="number" value={chart.degrees[pid]||''} onChange={e=>updDeg(pid,e.target.value)}
                      placeholder="0-30" min="0" max="30" style={{ width:70, fontSize:'0.8rem', padding:'4px 6px' }}/>
                  </td>
                  <td style={{ padding:'8px 10px' }}>
                    <select value={chart.navamsa[pid]||''} onChange={e=>updNav(pid,e.target.value)} style={{ width:120, fontSize:'0.78rem', padding:'4px 6px' }}>
                      <option value="">— Navamsa —</option>
                      {RASHIS.map(r=><option key={r.name} value={r.name}>{r.name}</option>)}
                    </select>
                  </td>
                  <td style={{ padding:'8px 10px', textAlign:'center' }}>
                    <input type="checkbox" checked={isVarg} onChange={()=>togVarg(pid)} style={{ width:15,height:15,accentColor:'gold',cursor:'pointer' }}/>
                  </td>
                  <td style={{ padding:'8px 10px', textAlign:'center' }}>
                    <input type="checkbox" checked={isRetro} onChange={()=>togRetro(pid)} style={{ width:15,height:15,accentColor:'#FF8C42',cursor:'pointer' }}/>
                  </td>
                  <td style={{ padding:'8px 10px', textAlign:'center' }}>
                    <input type="checkbox" checked={isCombust} onChange={()=>togCombust(pid)} style={{ width:15,height:15,accentColor:'var(--red)',cursor:'pointer' }}/>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div style={{ display:'flex', gap:12, flexWrap:'wrap', alignItems:'center' }}>
        <button className="btn-gold" onClick={()=>{ setAnalyzed(true); setTab('chart'); }}>
          Analyze Chart — ஜாதகம் பாருங்கள்
        </button>
        <button className="btn-sm" onClick={()=>setShowTamil(!showTamil)}>
          {showTamil?'English':'தமிழ்'} Labels
        </button>
        <button className="btn-sm" style={{ color:'var(--red)' }} onClick={()=>{ setChart(initChart); setAnalyzed(false); }}>
          Reset
        </button>
      </div>
    </div>
  );

  const planetTableSection = (
    <div style={{ overflowX:'auto' }}>
      <table style={{ width:'100%', borderCollapse:'collapse', fontSize:'0.82rem' }}>
        <thead>
          <tr style={{ borderBottom:'2px solid var(--gold)', background:'var(--surface3)' }}>
            {['Planet','Tamil','House','Rashi','Degree','Dignity Status','★ Strength','Dikbala','Vargottama','Navamsa','Retro/Combust'].map(h=>(
              <th key={h} style={{ padding:'9px 10px', textAlign:'left', color:'var(--gold)', fontFamily:"'Cinzel',serif", fontSize:'0.68rem', letterSpacing:'0.06em', whiteSpace:'nowrap' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {PLIST.map(pid=>{
            const pl = PLANETS.find(p=>p.id===pid);
            const h = chart.planets[pid];
            if (!h) return null;
            const d = dignity[pid];
            const rashiHere = getHouseRashi(h);
            const deg = chart.degrees[pid];
            const nav = chart.navamsa[pid];
            const isRetro = (chart.retrograde||[]).includes(pid);
            const isCombust = (chart.combust||[]).includes(pid);
            return (
              <tr key={pid} style={{ borderBottom:'1px solid rgba(201,168,76,0.08)' }}>
                <td style={{ padding:'8px 10px', color:PLANET_COLORS[pid], fontFamily:"'Cinzel',serif", fontWeight:600 }}>{pid}</td>
                <td style={{ padding:'8px 10px' }}><span className="tamil" style={{ color:'var(--text2)', fontSize:'0.85rem' }}>{pl.tamil}</span></td>
                <td style={{ padding:'8px 10px', color:'var(--text2)' }}>H{h}</td>
                <td style={{ padding:'8px 10px', color:'var(--text)' }}>{rashiHere?.name}<div style={{ fontSize:'0.7rem', color:'var(--text3)' }} className="tamil">{rashiHere?.tamil}</div></td>
                <td style={{ padding:'8px 10px', color:'var(--text2)' }}>{deg ? `${deg}°` : '—'}</td>
                <td style={{ padding:'8px 10px' }}>
                  <span style={{ color: d?.statusColor || 'var(--text3)', fontSize:'0.8rem', fontWeight:600 }}>{d?.statusLabel || 'Normal'}</span>
                </td>
                <td style={{ padding:'8px 10px' }}><Stars count={d?.stars || 2}/></td>
                <td style={{ padding:'8px 10px', textAlign:'center' }}>
                  {d?.hasDikbala ? <span className="badge badge-purple">✓ Dikbala</span> : <span style={{ color:'var(--text3)', fontSize:'0.75rem' }}>—</span>}
                </td>
                <td style={{ padding:'8px 10px', textAlign:'center' }}>
                  {d?.isVargottama ? <span className="badge badge-gold">⊗ Vargottama</span> : <span style={{ color:'var(--text3)', fontSize:'0.75rem' }}>—</span>}
                </td>
                <td style={{ padding:'8px 10px', color:'var(--text2)', fontSize:'0.8rem' }}>{nav || '—'}</td>
                <td style={{ padding:'8px 10px' }}>
                  {isRetro && <span className="badge badge-orange" style={{ marginRight:4 }}>℞</span>}
                  {isCombust && <span className="badge badge-red">🔥</span>}
                  {!isRetro && !isCombust && <span style={{ color:'var(--text3)', fontSize:'0.75rem' }}>—</span>}
                </td>
              </tr>
            );
          }).filter(Boolean)}
        </tbody>
      </table>
    </div>
  );

  const chartTab = (
    <div style={{ display:'grid', gap:20 }}>
      {/* Current Dasha Banner */}
      {currentDasha && (
        <div style={{ background:'rgba(201,168,76,0.08)', border:'1px solid var(--gold)', borderRadius:6, padding:'12px 18px', display:'flex', gap:16, alignItems:'center', flexWrap:'wrap' }}>
          <span style={{ color:'var(--gold)', fontFamily:"'Cinzel',serif", fontSize:'0.78rem' }}>✦ CURRENT DASHA</span>
          <span style={{ color:PLANET_COLORS[currentDasha.lord], fontFamily:"'Cinzel',serif", fontSize:'1.1rem' }}>{currentDasha.lord}</span>
          <span style={{ color:'var(--text2)', fontSize:'0.85rem' }}>{Math.round(currentDasha.start)} – {Math.round(currentDasha.end)}</span>
          <span className="tamil" style={{ color:'var(--text3)', fontSize:'0.82rem' }}>{PLANETS.find(p=>p.id===currentDasha.lord)?.tamil} தசை</span>
        </div>
      )}

      <div style={{ display:'grid', gridTemplateColumns:'auto 1fr', gap:20, alignItems:'start' }}>
        <SouthIndianChart ascendant={chart.ascendant} planets={chart.planets} showTamil={showTamil} size={340}/>
        <div style={{ display:'grid', gap:12 }}>
          {/* Ascendant info */}
          {(() => {
            const asc = RASHIS.find(r=>r.name===chart.ascendant);
            const ll = asc?.lord;
            const llDignity = ll ? dignity[ll] : null;
            return asc ? (
              <div className="card-sm">
                <div style={{ fontFamily:"'Cinzel',serif", color:'var(--gold)', fontSize:'0.8rem', marginBottom:10 }}>
                  LAGNA — {asc.name} <span className="tamil">({asc.tamil})</span>
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, fontSize:'0.82rem', color:'var(--text2)' }}>
                  <div><span style={{ color:'var(--gold)' }}>Lord:</span> {asc.lord}</div>
                  <div><span style={{ color:'var(--gold)' }}>Element:</span> {asc.element}</div>
                  <div><span style={{ color:'var(--gold)' }}>Direction:</span> {asc.direction}</div>
                  <div><span style={{ color:'var(--gold)' }}>Nature:</span> {asc.nature}</div>
                </div>
                {llDignity && (
                  <div style={{ marginTop:8, padding:'6px 10px', background:'rgba(201,168,76,0.08)', borderRadius:3, fontSize:'0.8rem' }}>
                    <span style={{ color:'var(--gold)' }}>Lagna Lord {ll}: </span>
                    <span style={{ color:llDignity.statusColor, fontWeight:600 }}>{llDignity.statusLabel}</span>
                    <Stars count={llDignity.stars}/>
                    {llDignity.isExalted && <span style={{ color:'var(--green)', marginLeft:6 }}>→ DESTINY IS STRONG. Freewill works perfectly!</span>}
                  </div>
                )}
              </div>
            ) : null;
          })()}
          {/* Legend */}
          <div className="card-sm">
            <div style={{ fontFamily:"'Cinzel',serif", color:'var(--gold)', fontSize:'0.72rem', letterSpacing:'0.1em', marginBottom:8 }}>PLANET LEGEND</div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {PLIST.map(pid=>{
                const pl=PLANETS.find(p=>p.id===pid);
                return (
                  <div key={pid} style={{ display:'flex', alignItems:'center', gap:4, fontSize:'0.75rem' }}>
                    <span style={{ color:PLANET_COLORS[pid], fontWeight:700 }}>{pid.slice(0,2)}</span>
                    <span className="tamil" style={{ color:'var(--text3)' }}>{pl.tamil}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Planet Table */}
      <div className="card">
        <SectionTitle icon="📊">Planet Table — Rasi, Degree, House, Dignity</SectionTitle>
        {planetTableSection}
      </div>

      {/* Thika Balam */}
      {thika.length > 0 && (
        <div className="card">
          <SectionTitle icon="⚡">Thika Balam — Positional Strength</SectionTitle>
          <div style={{ display:'grid', gap:10 }}>
            {thika.map((t,i)=>(
              <div key={i} style={{
                padding:'12px 16px', borderLeft:`3px solid ${t.stars===5?'#FFD700':'var(--gold)'}`,
                background:t.stars===5?'rgba(255,215,0,0.06)':'rgba(201,168,76,0.04)',
                borderRadius:'0 4px 4px 0'
              }}>
                <div style={{ display:'flex', gap:12, alignItems:'center', marginBottom:6, flexWrap:'wrap' }}>
                  <span style={{ color:PLANET_COLORS[t.planet]||'var(--gold)', fontFamily:"'Cinzel',serif", fontWeight:600 }}>{t.rule}</span>
                  <Stars count={t.stars}/>
                  {t.exalt && <span className="badge badge-green">Exalted</span>}
                  {t.varg && <span className="badge badge-gold">Vargottama</span>}
                  {t.stars===5 && <span className="badge" style={{ background:'rgba(255,215,0,0.15)', color:'#FFD700', border:'1px solid rgba(255,215,0,0.4)' }}>⭐ 5-STAR POWER</span>}
                  {t.isLagnaLord && <span className="badge badge-green">Lagna Lord</span>}
                </div>
                <div style={{ color:'var(--text)', fontSize:'0.88rem', lineHeight:1.6 }}>{t.explanation}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const yogasTab = (
    <div style={{ display:'grid', gap:12 }}>
      <SectionTitle icon="★">Planetary Yogas — யோகங்கள்</SectionTitle>
      {yogas.length === 0 && <div className="card-sm" style={{ color:'var(--text2)' }}>Enter planet placements and click Analyze to find yogas.</div>}
      {yogas.map((y,i)=>(
        <div key={i} style={{
          padding:'14px 18px',
          border:`1px solid ${y.type==='positive'?'rgba(76,175,118,0.3)':y.type==='negative'?'rgba(207,74,74,0.3)':'rgba(201,168,76,0.3)'}`,
          borderLeft:`4px solid ${y.type==='positive'?'var(--green)':y.type==='negative'?'var(--red)':'var(--gold)'}`,
          background:'var(--surface)', borderRadius:'0 6px 6px 0'
        }}>
          <div style={{ display:'flex', gap:12, alignItems:'center', marginBottom:8, flexWrap:'wrap' }}>
            <span style={{ fontFamily:"'Cinzel',serif", color:y.type==='positive'?'var(--green)':y.type==='negative'?'var(--red)':'var(--gold)', fontSize:'0.92rem' }}>★ {y.name}</span>
            <span className="tamil" style={{ color:'var(--text3)', fontSize:'0.82rem' }}>{y.tamil}</span>
            <Stars count={y.stars}/>
            <span className={`badge ${y.type==='positive'?'badge-green':y.type==='negative'?'badge-red':'badge-gold'}`}>
              {y.type==='positive'?'Beneficial':y.type==='negative'?'Challenging':'Mixed'}
            </span>
          </div>
          <div style={{ color:'var(--text)', fontSize:'0.88rem', lineHeight:1.7 }}>{y.desc}</div>
          {y.detail && <div style={{ color:'var(--gold)', fontSize:'0.82rem', marginTop:6, fontStyle:'italic' }}>{y.detail}</div>}
        </div>
      ))}
      {/* Reference table */}
      <div className="card" style={{ marginTop:8 }}>
        <div style={{ fontFamily:"'Cinzel',serif", color:'var(--gold)', fontSize:'0.8rem', marginBottom:14 }}>YOGA REFERENCE</div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:10 }}>
          {[
            {name:'Gaja Kesari',desc:'Jupiter ↔ Moon: Wealth, fame, intelligence'},
            {name:'Guru Mangal',desc:'Jupiter ↔ Mars: Strongest body, courage + wisdom'},
            {name:'Chandra Mangal',desc:'Moon ↔ Mars: Hardworker, material gains'},
            {name:'Dhana Yoga',desc:'Venus ↔ Saturn: Wealthy life, own house/vehicle'},
            {name:'Moksha Yoga',desc:'Jupiter ↔ Ketu: Spiritual liberation'},
            {name:'Shatrunjaya',desc:'Mars in 6th: Defeats all enemies'},
            {name:'Venus-Rahu',desc:'Conjunction: SC/ST lower caste marriage'},
            {name:'Venus-Ketu',desc:'Conjunction: Brahmin/FC higher caste marriage'},
          ].map(y=>(
            <div key={y.name} style={{ padding:'8px 12px', background:'var(--surface2)', borderRadius:4, fontSize:'0.82rem' }}>
              <div style={{ color:'var(--gold)', fontFamily:"'Cinzel',serif", marginBottom:3 }}>★ {y.name}</div>
              <div style={{ color:'var(--text2)' }}>{y.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const careerTab = career ? (
    <div style={{ display:'grid', gap:20 }}>
      <SectionTitle icon="💼">Career — தொழில்</SectionTitle>

      {/* 10th house */}
      <div className="card">
        <div style={{ fontFamily:"'Cinzel',serif", color:'var(--gold)', fontSize:'0.8rem', marginBottom:12 }}>10TH HOUSE ANALYSIS</div>
        <div style={{ fontSize:'0.88rem', color:'var(--text2)', lineHeight:1.7 }}>
          <div style={{ marginBottom:8 }}>
            <strong style={{ color:'var(--gold)' }}>Planets in 10th house: </strong>
            {career.tenth.length>0 ? career.tenth.map(pid=>(
              <span key={pid} style={{ marginRight:8 }}>
                <span style={{ color:PLANET_COLORS[pid], fontWeight:700 }}>{pid}</span>
                {dignity[pid] && <Stars count={dignity[pid].stars}/>}
              </span>
            )) : <span style={{ color:'var(--text3)' }}>None</span>}
          </div>
          {career.strong.map((s,i)=><div key={i} className="result-block result-pos" style={{ marginBottom:8 }}>{s}</div>)}
          {career.warnings.map((w,i)=><div key={i} className="result-block result-neg" style={{ marginBottom:8 }}>{w}</div>)}
          {career.jupitersInfluence && <div className="result-block result-neu">{career.jupitersInfluence}</div>}
        </div>
      </div>

      {/* Saturn career */}
      {career.saturnCareer?.length > 0 && (
        <div className="card">
          <div style={{ fontFamily:"'Cinzel',serif", color:'var(--gold)', fontSize:'0.8rem', marginBottom:12 }}>SATURN-BASED CAREER DIRECTIONS</div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
            {career.saturnCareer.map(c=><span key={c} className="badge badge-purple">{c}</span>)}
          </div>
        </div>
      )}

      {/* Element-based careers */}
      {career.elements?.map((el,i)=>(
        <div key={i} className="card" style={{ borderLeft:`3px solid ${el.color}` }}>
          <div style={{ display:'flex', gap:10, alignItems:'center', marginBottom:14 }}>
            <span style={{ fontSize:'1.2rem' }}>{el.icon}</span>
            <div>
              <div style={{ fontFamily:"'Cinzel',serif", color:'var(--gold)', fontSize:'0.82rem' }}>{el.label}</div>
              <div style={{ color:'var(--text3)', fontSize:'0.75rem' }}>Based on 10th house element & Jupiter aspects</div>
            </div>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:8 }}>
            {el.jobs.map(job=>(
              <div key={job} style={{ padding:'6px 12px', background:'var(--surface2)', borderRadius:4, fontSize:'0.83rem', color:'var(--text2)', borderLeft:`2px solid ${el.color}44` }}>
                → {job}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  ) : <div className="card-sm" style={{ color:'var(--text2)' }}>Click Analyze to see career predictions.</div>;

  const marriageTab = (
    <div style={{ display:'grid', gap:12 }}>
      <SectionTitle icon="💍">Marriage — திருமணம்</SectionTitle>
      {marriage.length===0 && <div className="card-sm" style={{ color:'var(--text2)' }}>Click Analyze to see marriage predictions.</div>}
      {marriage.map((m,i)=>(
        <div key={i} className={`result-block ${m.type==='positive'?'result-pos':m.type==='negative'?'result-neg':m.type==='info'?'result-info':'result-neu'}`}>
          <span style={{ marginRight:8 }}>{m.icon}</span>{m.text}
        </div>
      ))}
      {/* Marriage rules reference */}
      <div className="card" style={{ marginTop:8 }}>
        <div style={{ fontFamily:"'Cinzel',serif", color:'var(--gold)', fontSize:'0.8rem', marginBottom:12 }}>MARRIAGE RULES REFERENCE</div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:10, fontSize:'0.82rem' }}>
          {[
            {r:'Saturn/Mars in 7th from Lagna+Moon',e:'Marriage after 30'},
            {r:'Venus + Rahu conjunction',e:'SC/ST lower caste marriage; intimacy difficulties'},
            {r:'Venus + Ketu conjunction',e:'Brahmin/FC higher caste marriage'},
            {r:'7th lord in 12th house',e:'Foreign/intercaste/interreligion marriage'},
            {r:'Sun + Mercury both aspect 7th',e:'Cousin / within-family marriage'},
            {r:'Mercury + Ketu conjunction/aspect',e:'Love marriage possible'},
            {r:'7th Dasha or Venus Dasha',e:'Love attaining / marriage timing'},
            {r:'Venus Debilitated',e:'Relationship challenges, intimacy issues'},
          ].map(rule=>(
            <div key={rule.r} style={{ padding:'8px 12px', background:'var(--surface2)', borderRadius:4 }}>
              <div style={{ color:'var(--gold)' }}>◆ {rule.r}</div>
              <div style={{ color:'var(--text2)', marginTop:3 }}>{rule.e}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const foreignTab = (
    <div style={{ display:'grid', gap:12 }}>
      <SectionTitle icon="✈">Foreign Travel — வெளிநாடு</SectionTitle>
      {foreign.length===0 && <div className="card-sm" style={{ color:'var(--text2)' }}>Click Analyze to see foreign travel predictions.</div>}
      {foreign.map((f,i)=>(
        <div key={i} className={`result-block ${f.type==='positive'?'result-pos':f.type==='negative'?'result-neg':f.type==='info'?'result-info':'result-neu'}`}
          style={f.isDashaHeader?{background:'var(--surface3)',fontWeight:600,color:'var(--gold)'}:{}}
          >
          {!f.isDasha && <span style={{ marginRight:8 }}>{f.icon}</span>}
          {f.isDasha && <span style={{ marginRight:8, marginLeft:16 }}>{f.icon}</span>}
          <span style={{ fontWeight: f.isActive?700:400, color: f.isActive?'var(--gold-light)':'inherit' }}>{f.text}</span>
        </div>
      ))}
    </div>
  );

  const parentsTab = parentsHealth ? (
    <div style={{ display:'grid', gap:20 }}>
      <SectionTitle icon="👨‍👩‍👧">Parents & Health — பெற்றோர் & ஆரோக்கியம்</SectionTitle>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
        <div className="card">
          <div style={{ fontFamily:"'Cinzel',serif", color:'#E8A020', fontSize:'0.82rem', marginBottom:12 }}>☉ FATHER — அப்பா</div>
          {parentsHealth.father.map((f,i)=><div key={i} className={`result-block ${f.type==='positive'?'result-pos':f.type==='negative'?'result-neg':'result-neu'}`}>{f.text}</div>)}
        </div>
        <div className="card">
          <div style={{ fontFamily:"'Cinzel',serif", color:'#7EC8E8', fontSize:'0.82rem', marginBottom:12 }}>☽ MOTHER — அம்மா</div>
          {parentsHealth.mother.map((m,i)=><div key={i} className={`result-block ${m.type==='positive'?'result-pos':m.type==='negative'?'result-neg':'result-neu'}`}>{m.text}</div>)}
        </div>
      </div>
      <div className="card">
        <div style={{ fontFamily:"'Cinzel',serif", color:'var(--red)', fontSize:'0.82rem', marginBottom:12 }}>⚕ HEALTH INDICATORS</div>
        {PLIST.map(pid=>{
          const pl = PLANETS.find(p=>p.id===pid);
          const h = chart.planets[pid];
          if (!h) return null;
          const d = dignity[pid];
          if (!d) return null;
          if (!d.isDebilitated && !d.isRetrograde && !d.isCombust) return null;
          return (
            <div key={pid} className="result-block result-neg" style={{ marginBottom:6 }}>
              <strong style={{ color:PLANET_COLORS[pid] }}>{pid}</strong>: {d.statusLabel} → {pl.disease}
            </div>
          );
        }).filter(Boolean)}
        {parentsHealth.health.map((h,i)=><div key={i} className={`result-block ${h.type==='negative'?'result-neg':'result-neu'}`} style={{ marginBottom:6 }}>{h.text}</div>)}
        {parentsHealth.health.length===0 && <div style={{ color:'var(--text2)', fontSize:'0.85rem' }}>No major health afflictions detected from planetary aspects.</div>}
      </div>
      <div className="card">
        <div style={{ fontFamily:"'Cinzel',serif", color:'var(--accent)', fontSize:'0.82rem', marginBottom:12 }}>💫 LIBIDO & SEXUALITY</div>
        {parentsHealth.libido.map((l,i)=><div key={i} className={`result-block ${l.type==='positive'?'result-pos':l.type==='negative'?'result-neg':'result-neu'}`} style={{ marginBottom:6 }}>{l.text}</div>)}
      </div>
    </div>
  ) : <div className="card-sm" style={{ color:'var(--text2)' }}>Click Analyze to see parent & health predictions.</div>;

  const dashaTab = (
    <div style={{ display:'grid', gap:16 }}>
      <SectionTitle icon="⏳">Dasha Periods — தசை காலம்</SectionTitle>
      {!dasas && <div className="card-sm" style={{ color:'var(--text2)' }}>Select Birth Star and Birth Year to see Dasha periods.</div>}
      {dasas && dasas.map(d=>{
        const now = new Date().getFullYear();
        const isActive = d.start<=now && d.end>now;
        const isPast = d.end<=now;
        const pl = PLANETS.find(p=>p.id===d.lord);
        const isExpanded = expandedDasa === d.lord;
        return (
          <div key={d.lord} style={{
            border:`1px solid ${isActive?PLANET_COLORS[d.lord]:'var(--border)'}`,
            borderLeft:`4px solid ${PLANET_COLORS[d.lord]}`,
            borderRadius:'0 6px 6px 0',
            background:isActive?`${PLANET_COLORS[d.lord]}08`:'var(--surface)',
            overflow:'hidden'
          }}>
            <div onClick={()=>setExpandedDasa(isExpanded?null:d.lord)}
              style={{ padding:'12px 18px', cursor:'pointer', display:'flex', gap:16, alignItems:'center', flexWrap:'wrap' }}>
              <span style={{ color:PLANET_COLORS[d.lord], fontFamily:"'Cinzel',serif", fontSize:'1rem', minWidth:80 }}>{d.lord}</span>
              <span className="tamil" style={{ color:'var(--text3)', fontSize:'0.82rem' }}>{pl?.tamil}</span>
              <span style={{ color:'var(--text2)', fontSize:'0.85rem' }}>{Math.round(d.start)} – {Math.round(d.end)} ({d.years} yrs)</span>
              {isActive && <span style={{ background:`${PLANET_COLORS[d.lord]}30`, color:PLANET_COLORS[d.lord], padding:'2px 10px', borderRadius:10, fontSize:'0.72rem', fontFamily:"'Cinzel',serif" }}>● ACTIVE NOW</span>}
              {isPast && <span style={{ color:'var(--text3)', fontSize:'0.72rem' }}>Completed</span>}
              {!isActive&&!isPast && <span style={{ color:'var(--text3)', fontSize:'0.72rem' }}>Upcoming</span>}
              <span style={{ marginLeft:'auto', color:'var(--text3)' }}>{isExpanded?'▲':'▼'}</span>
            </div>
            {isExpanded && (
              <div style={{ padding:'0 18px 16px', borderTop:'1px solid var(--border)' }}>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginTop:14, fontSize:'0.83rem', color:'var(--text2)' }}>
                  <div><strong style={{ color:'var(--gold)' }}>Karaka:</strong> {pl?.karaka}</div>
                  <div><strong style={{ color:'var(--gold)' }}>Body Part:</strong> {pl?.bodyPart}</div>
                  <div><strong style={{ color:'var(--gold)' }}>Disease:</strong> {pl?.disease}</div>
                  <div><strong style={{ color:'var(--gold)' }}>Profession:</strong> {pl?.profession}</div>
                </div>
                <div style={{ marginTop:14 }}>
                  <div style={{ fontFamily:"'Cinzel',serif", color:'var(--gold)', fontSize:'0.72rem', marginBottom:8 }}>BHUKTI SUB-PERIODS</div>
                  <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(180px,1fr))', gap:6 }}>
                    {getBhuktis(d.lord, d.start).map(b=>{
                      const bActive = b.start<=now && b.end>now;
                      return (
                        <div key={b.lord} style={{
                          padding:'5px 10px', borderRadius:4, fontSize:'0.78rem',
                          background:bActive?`${PLANET_COLORS[b.lord]}20`:'var(--surface2)',
                          border:bActive?`1px solid ${PLANET_COLORS[b.lord]}88`:'1px solid transparent',
                          display:'flex', justifyContent:'space-between', alignItems:'center'
                        }}>
                          <span style={{ color:PLANET_COLORS[b.lord], fontWeight:600 }}>{b.lord}</span>
                          <span style={{ color:'var(--text3)' }}>{parseFloat(b.start).toFixed(0)}–{parseFloat(b.end).toFixed(0)}</span>
                          {bActive&&<span style={{ color:PLANET_COLORS[b.lord] }}>●</span>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  const TAB_CONTENT = { chart:chartTab, yogas:yogasTab, career:careerTab, marriage:marriageTab, foreign:foreignTab, parents:parentsTab, dasha:dashaTab };

  return (
    <div style={{ maxWidth:1200, margin:'0 auto', padding:'24px 16px' }}>
      {/* Header */}
      <div style={{ textAlign:'center', marginBottom:28 }}>
        <div style={{ fontSize:'1.8rem', color:'var(--gold)', marginBottom:8 }}>☽ ✦ ☉</div>
        <h1 style={{ fontSize:'clamp(1.4rem,4vw,2rem)', color:'var(--gold)', letterSpacing:'0.1em', marginBottom:6 }}>NADI JYOTISH</h1>
        <div className="tamil" style={{ color:'var(--gold-light)', fontSize:'1rem', marginBottom:4 }}>நாடி ஜோதிடம்</div>
        <div style={{ color:'var(--text2)', fontSize:'0.85rem' }}>பிருகு-நந்தி நாடி — Graha Karakatva Analysis</div>
      </div>

      {/* Input */}
      <div className="card" style={{ marginBottom:24 }}>
        <SectionTitle icon="✍">Enter Birth Chart — ஜாதக விவரம்</SectionTitle>
        {inputSection}
      </div>

      {/* Tabs */}
      {analyzed && (
        <div className="fade-in">
          <div style={{ display:'flex', gap:4, flexWrap:'wrap', marginBottom:16, borderBottom:'1px solid var(--border)', paddingBottom:0 }}>
            {TABS.map(t=>(
              <button key={t.id} onClick={()=>setTab(t.id)}
                style={{
                  background:'transparent', border:'none', padding:'10px 16px',
                  fontFamily:"'Cinzel',serif", fontSize:'0.75rem', letterSpacing:'0.06em',
                  color:tab===t.id?'var(--gold)':'var(--text3)',
                  borderBottom:`2px solid ${tab===t.id?'var(--gold)':'transparent'}`,
                  cursor:'pointer', transition:'all 0.2s', whiteSpace:'nowrap'
                }}>
                <span style={{ marginRight:6 }}>{t.icon}</span>{t.label}
                <span className="tamil" style={{ marginLeft:6, fontSize:'0.7rem', color: tab===t.id?'var(--gold)':'var(--text3)' }}>({t.tamil})</span>
              </button>
            ))}
          </div>
          <div style={{ minHeight:400 }}>
            {TAB_CONTENT[tab]}
          </div>
        </div>
      )}
    </div>
  );
}
