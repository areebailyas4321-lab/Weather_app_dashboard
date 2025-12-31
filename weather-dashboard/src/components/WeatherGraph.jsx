import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const WeatherGraph = ({ data }) => {
    const { unit } = useContext(AppContext);
    const [hoveredData, setHoveredData] = useState(null);

    if (!data || data.length === 0) return null;
    const width = 600;
    const height = 300;
    const padding = 40;

    const temps = data.map(d => d.temp);
    const minTemp = Math.min(...temps) - 2;
    const maxTemp = Math.max(...temps) + 2

    const xScale = (index) => padding + (index * (width - 2 * padding) / (data.length - 1));
    const yScale = (temp) => height - padding - ((temp - minTemp) * (height - 2 * padding) / (maxTemp - minTemp));

    // Generate path
    const pathD = data.map((d, i) =>
        `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScale(d.temp)}`
    ).join(' ');

    const convertTemp = (temp) => {
        if (unit === 'K') return temp.toFixed(1);
        if (unit === 'C') return (temp - 273.15).toFixed(1);
        return ((temp - 273.15) * 9 / 5 + 32).toFixed(1);
    };

    return (
        <div className="weather-graph-container" style={{ position: 'relative' }}>
            <h3>Hourly Forecast</h3>
            <svg viewBox={`0 0 ${width} ${height}`} className="weather-graph" style={{ width: '100%', height: 'auto' }}>
    
                <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="rgba(250, 246, 246, 0.3)" strokeWidth="1" />
                <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="rgba(241, 235, 235, 0.3)" strokeWidth="1" />

            
                <path d={pathD} fill="none" stroke="#fff" strokeWidth="3" className="graph-line" />

    
                {data.map((d, i) => (
                    <g
                        key={i}
                        className="graph-point"
                        onMouseEnter={() => setHoveredData({ ...d, x: xScale(i), y: yScale(d.temp) })}
                        onMouseLeave={() => setHoveredData(null)}
                    >
                        <circle cx={xScale(i)} cy={yScale(d.temp)} r="6" fill="#fff" style={{ transition: 'r 0.3s' }} />
                        <circle cx={xScale(i)} cy={yScale(d.temp)} r="15" fill="transparent" style={{ cursor: 'pointer' }} />


                        <text x={xScale(i)} y={height - padding + 20} textAnchor="middle" fill="rgba(255,255,255,0.9)" fontSize="12" fontWeight="500">
                            {d.time.split(' ')[0]} {d.time.split(' ')[1]}
                        </text>
                    </g>
                ))}
            </svg>

    
            {hoveredData && (
                <div style={{
                    position: 'absolute',
                    top: '10px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'rgba(0, 0, 0, 0.7)',
                    padding: '10px 15px',
                    borderRadius: '12px',
                    color: '#fff',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    pointerEvents: 'none',
                    backdropFilter: 'blur(5px)',
                    zIndex: 10,
                    boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
                }}>
                    <span style={{ fontSize: '2rem', lineHeight: 1 }}>{hoveredData.icon}</span>
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{convertTemp(hoveredData.temp)}°</span>
                    <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>{hoveredData.condition}</span>
                    <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>{hoveredData.time}</span>
                </div>
            )}
        </div>
    );
};

export default WeatherGraph;
