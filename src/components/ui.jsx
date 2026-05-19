import React from 'react';

export function Stars({ count, max = 5 }) {
  return (
    <span>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < count ? 'star' : 'star empty'}>★</span>
      ))}
    </span>
  );
}

export function SectionTitle({ children, icon }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16 }}>
      {icon && <span style={{ fontSize:'1.1rem' }}>{icon}</span>}
      <h2 style={{ fontFamily:"'Cinzel',serif", color:'var(--gold)', fontSize:'0.88rem', letterSpacing:'0.12em', textTransform:'uppercase' }}>
        {children}
      </h2>
    </div>
  );
}

export function ResultBlock({ type = 'neu', icon, text, children }) {
  const cls = { positive:'result-pos', negative:'result-neg', neutral:'result-neu', info:'result-info' };
  return (
    <div className={`result-block ${cls[type] || 'result-neu'}`}>
      {icon && <span style={{ marginRight:8 }}>{icon}</span>}
      {text}
      {children}
    </div>
  );
}

export function Tag({ color = 'gold', children }) {
  const cls = { gold:'badge-gold', green:'badge-green', red:'badge-red', blue:'badge-blue', purple:'badge-purple', orange:'badge-orange' };
  return <span className={`badge ${cls[color] || 'badge-gold'}`}>{children}</span>;
}

export function Divider() {
  return <div className="divider" />;
}

export function PlanetColor({ planet }) {
  const COLORS = {
    Surya:'#E8A020',Chandra:'#7EC8E8',Kuja:'#E84040',Budha:'#4DC860',
    Guru:'#E8D040',Sukra:'#E880C0',Sani:'#9090B0',Rahu:'#9040C0',Ketu:'#C07040'
  };
  return COLORS[planet] || 'var(--gold)';
}
