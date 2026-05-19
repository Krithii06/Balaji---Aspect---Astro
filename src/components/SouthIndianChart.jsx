import React from 'react';
import { RASHIS } from '../data/engine';

const POSITIONS = [
  {rashi:12,r:1,c:1},{rashi:1,r:1,c:2},{rashi:2,r:1,c:3},{rashi:3,r:1,c:4},
  {rashi:11,r:2,c:1},{rashi:4,r:2,c:4},
  {rashi:10,r:3,c:1},{rashi:5,r:3,c:4},
  {rashi:9,r:4,c:1},{rashi:8,r:4,c:2},{rashi:7,r:4,c:3},{rashi:6,r:4,c:4},
];

const PLANET_CLR = {
  Surya:'#E8A020',Chandra:'#7EC8E8',Kuja:'#E84040',Budha:'#4DC860',
  Guru:'#E8D040',Sukra:'#E880C0',Sani:'#9090B0',Rahu:'#9040C0',Ketu:'#C07040',Lagna:'#C9A84C'
};
const ABBREV = {Surya:'Su',Chandra:'Mo',Kuja:'Ma',Budha:'Me',Guru:'Ju',Sukra:'Ve',Sani:'Sa',Rahu:'Ra',Ketu:'Ke',Lagna:'As'};
const TAMIL_ABBREV = {Surya:'சூ',Chandra:'சந்',Kuja:'செவ்',Budha:'பு',Guru:'கு',Sukra:'சுக்',Sani:'ச',Rahu:'ரா',Ketu:'கே',Lagna:'ல'};

export default function SouthIndianChart({ ascendant, planets, showTamil = false, size = 360 }) {
  const cell = Math.floor(size / 4);
  const gap = 1;
  const ascIdx = RASHIS.findIndex(r => r.name === ascendant);

  const getPlanetsInRashi = (rashiNum) => {
    const result = [];
    if (rashiNum === (ascIdx === -1 ? 0 : ascIdx) + 1) result.push('Lagna');
    Object.entries(planets || {}).forEach(([planet, house]) => {
      if (!house) return;
      const rashiOfPlanet = ((ascIdx + Number(house) - 1) % 12) + 1;
      if (rashiOfPlanet === rashiNum) result.push(planet);
    });
    return result;
  };

  const getHouseNum = (rashiNum) => ((rashiNum - (ascIdx + 1) + 12) % 12) + 1;

  return (
    <div style={{display:'inline-block',border:'2px solid var(--gold)',background:'var(--surface2)',boxShadow:'0 0 20px rgba(201,168,76,0.15)',borderRadius:2}}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{display:'block'}}>
        {/* Grid lines */}
        {[1,2,3].map(i=><line key={`h${i}`} x1={0} y1={i*cell} x2={size} y2={i*cell} stroke="rgba(201,168,76,0.3)" strokeWidth="1"/>)}
        {[1,2,3].map(i=><line key={`v${i}`} x1={i*cell} y1={0} x2={i*cell} y2={size} stroke="rgba(201,168,76,0.3)" strokeWidth="1"/>)}
        {/* Center diagonals */}
        <line x1={cell} y1={cell} x2={cell*3} y2={cell*3} stroke="rgba(201,168,76,0.2)" strokeWidth="0.5"/>
        <line x1={cell*3} y1={cell} x2={cell} y2={cell*3} stroke="rgba(201,168,76,0.2)" strokeWidth="0.5"/>
        {/* Center text */}
        <text x={size/2} y={size/2-8} textAnchor="middle" fill="rgba(201,168,76,0.5)" fontSize="11" fontFamily="Cinzel">RASI</text>
        <text x={size/2} y={size/2+8} textAnchor="middle" fill="rgba(201,168,76,0.5)" fontSize="11" fontFamily="Cinzel">CHART</text>

        {POSITIONS.map(({rashi,r,c})=>{
          const x=(c-1)*cell, y=(r-1)*cell;
          const planetsHere = getPlanetsInRashi(rashi);
          const houseNum = getHouseNum(rashi);
          const isAscHouse = houseNum === 1;
          const rashiInfo = RASHIS.find(ri=>ri.num===rashi);
          return (
            <g key={rashi}>
              {isAscHouse && <rect x={x+1} y={y+1} width={cell-2} height={cell-2} fill="rgba(201,168,76,0.04)"/>}
              {/* Rashi number */}
              <text x={x+5} y={y+14} fill="rgba(201,168,76,0.45)" fontSize="9" fontFamily="Cinzel">{rashi}</text>
              {/* House number */}
              <text x={x+cell-5} y={y+cell-5} textAnchor="end" fill="rgba(201,168,76,0.55)" fontSize="9" fontFamily="Cinzel">H{houseNum}</text>
              {/* Rashi name */}
              <text x={x+cell/2} y={y+26} textAnchor="middle" fill="rgba(189,180,154,0.5)" fontSize="8" fontFamily={showTamil?"Noto Sans Tamil,sans-serif":"Cinzel"}>
                {showTamil ? rashiInfo?.tamil : rashi}
              </text>
              {/* Planets */}
              {planetsHere.map((planet,idx)=>{
                const col=idx%2, row=Math.floor(idx/2);
                const px=x+6+col*((cell-12)/2), py=y+34+row*16;
                return (
                  <g key={planet}>
                    <rect x={px-1} y={py-11} width={(cell-12)/2-2} height={13} rx={2} fill={`${PLANET_CLR[planet]}22`}/>
                    <text x={px+(cell-12)/4-3} y={py} textAnchor="middle"
                      fill={PLANET_CLR[planet]} fontSize="10" fontFamily="Cinzel" fontWeight="700">
                      {showTamil ? TAMIL_ABBREV[planet] : ABBREV[planet]}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
