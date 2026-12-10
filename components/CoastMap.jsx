'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { eastPorts, westPorts } from '@/lib/site'
import { INDIA_COASTLINE, INDIA_OUTLINE } from '@/lib/india-map'

const K = 20
const LON0 = 67
const LAT0 = 37.8
const W = (98 - LON0) * K
const H = (LAT0 - 6.6) * K
const proj = (lat, lon) => [(lon - LON0) * K, (LAT0 - lat) * K]
const outline = INDIA_OUTLINE
const coastPath = INDIA_COASTLINE

const all = [
  ...westPorts.map((p) => ({ ...p, coast: 'west' })),
  ...eastPorts.map((p) => ({ ...p, coast: 'east' })),
]
// [dx, dy, anchor] label offsets (viewBox units) so clustered ports stay legible
const labelPos = {
  'Deendayal Port': [-12, -6, 'end'],
  'Mumbai Port': [-12, -4, 'end'],
  'Jawaharlal Nehru Port': [-12, 18, 'end'],
  'Mormugao Port': [-12, 5, 'end'],
  'New Mangalore Port': [-12, 5, 'end'],
  'Cochin Port': [-12, 6, 'end'],
  'V.O. Chidambaranar Port': [12, 16, 'start'],
  'Chennai Port': [12, 16, 'start'],
  'Kamarajar Port': [12, -4, 'start'],
  'Visakhapatnam Port': [12, 6, 'start'],
  'Paradip Port': [12, 8, 'start'],
  'Syama Prasad Mookerjee Port': [12, -6, 'start'],
}
const short = (n) =>
  n.replace(' Port', '').replace('Syama Prasad Mookerjee', 'S.P. Mookerjee (Kolkata)')

export function CoastMap({ active, onHover, className }) {
  const reduce = useReducedMotion()
  return (
    <svg
      viewBox={`-70 0 ${W + 110} ${H + 30}`}
      className={className}
      role="img"
      aria-labelledby="india-map-title"
    >
      <title id="india-map-title">
        Stylised map of India with the listed western and eastern coast ports marked
      </title>
      <defs>
        <linearGradient id="landFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#17465b" stopOpacity="0.35" />
          <stop offset="1" stopColor="#17465b" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id="coastStroke" x1="0" x2="1">
          <stop offset="0" stopColor="#e6ebeb" />
          <stop offset="0.5" stopColor="#ffffff" />
          <stop offset="1" stopColor="#8fb3c2" />
        </linearGradient>
        <pattern id="landDots" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="1.1" fill="#c5d0d0" fillOpacity="0.22" />
        </pattern>
      </defs>

      {/* Sea labels */}
      <text x="-60" y="650" className="fill-silver/35 font-label text-[15px] tracking-[0.45em]">
        ARABIAN SEA
      </text>
      <text x="420" y="580" className="fill-silver/35 font-label text-[15px] tracking-[0.45em]">
        BAY OF BENGAL
      </text>

      {/* Land */}
      <motion.g
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      >
        <path
          d={outline}
          fill="url(#landFill)"
          stroke="#c5d0d0"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path d={outline} fill="url(#landDots)" />
      </motion.g>

      {/* Coastline highlight */}
      <motion.path
        d={coastPath}
        fill="none"
        stroke="url(#coastStroke)"
        strokeWidth="2.2"
        strokeLinejoin="round"
        strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.4, ease: 'easeInOut', delay: 0.3 }}
      />

      {all.map((p, idx) => {
        const [x, y] = proj(p.lat, p.lon)
        const isActive = active === p.name
        const west = p.coast === 'west'
        const [dx, dy, anchor] = labelPos[p.name]
        const color = west ? '#e6ebeb' : '#8fb3c2'
        return (
          <motion.g
            key={p.name}
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.2 + idx * 0.07, duration: 0.5 }}
            onMouseEnter={() => onHover?.(p.name)}
            onMouseLeave={() => onHover?.(null)}
          >
            <rect
              x={x - 5}
              y={y - 5}
              width="10"
              height="10"
              transform={`rotate(45 ${x} ${y})`}
              fill={isActive ? '#ffffff' : color}
              stroke="#06131d"
              strokeWidth="2"
            />
            <circle
              cx={x}
              cy={y}
              r="7"
              fill="none"
              stroke={color}
              className="animate-ping-slow"
              style={{
                transformOrigin: `${x}px ${y}px`,
                transformBox: 'view-box',
                animationDelay: `${idx * 0.22}s`,
              }}
            />
            {isActive && (
              <rect
                x={x - 11}
                y={y - 11}
                width="22"
                height="22"
                fill="none"
                stroke="#fff"
                strokeWidth="1.5"
              />
            )}
            <text
              x={x + dx}
              y={y + dy}
              textAnchor={anchor}
              className={`font-label text-[19px] tracking-[0.03em] transition-colors ${isActive ? 'fill-white font-semibold' : west ? 'fill-silver' : 'fill-[#a9c7d3]'}`}
            >
              {short(p.name)}
            </text>
          </motion.g>
        )
      })}
    </svg>
  )
}
