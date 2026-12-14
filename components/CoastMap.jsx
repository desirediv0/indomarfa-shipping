'use client'

import { Fragment } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ports } from '@/lib/site'
import { INDIA_COASTLINE, INDIA_OUTLINE } from '@/lib/india-map'

// Same projection the outline was generated with (see lib/india-map.js).
const K = 20
const LON0 = 67
const LAT0 = 37.8
const proj = ([lat, lon]) => [(lon - LON0) * K, (LAT0 - lat) * K]

// Gujarat is drawn again, enlarged, in the Arabian Sea so its 14 ports stay legible.
const GUJ = { lon0: 68.85, lon1: 72.95, lat0: 20.65, lat1: 23.25 }
const [GX0, GY0] = proj([GUJ.lat1, GUJ.lon0])
const [GX1, GY1] = proj([GUJ.lat0, GUJ.lon1])
const INSET = { x: -114, y: 440, s: 2.75 }
const inGujarat = (p) => ['kutch', 'surat', 'jamnagar'].includes(p.region)
const toInset = ([x, y]) => [INSET.x + (x - GX0) * INSET.s, INSET.y + (y - GY0) * INSET.s]
const INSET_W = (GX1 - GX0) * INSET.s
const INSET_H = (GY1 - GY0) * INSET.s

// Default labels on the main map: nearby ports share one label so nothing collides.
// [x, y] in viewBox units; west labels sit inland, east labels out at sea.
const labels = [
  { at: [129, 379], ports: ['Mumbai', 'JNPT', 'Dharamtar'] },
  { at: [134, 414], ports: ['Jaigarh', 'Angre'] },
  { at: [146, 448], ports: ['Redi', 'Mormugao'] },
  { at: [166, 502], ports: ['New Mangalore'] },
  { at: [195, 561], ports: ['Kochi'] },
  { at: [234, 586], ports: ['Tuticorin'] },
  { at: [277, 496], ports: ['Chennai', 'Ennore'] },
  { at: [316, 422], ports: ['Kakinada'] },
  { at: [336, 405], ports: ['Vizag', 'Gangavaram'] },
  { at: [369, 375], ports: ['Gopalpur'] },
  { at: [404, 357], ports: ['Paradip'] },
  { at: [410, 342], ports: ['Dhamra'] },
  { at: [438, 309], ports: ['Kolkata', 'Haldia'] },
  { at: [434, 330], ports: ['Sagar & Diamond Harbour'], text: 'Sagar · Diamond Hbr' },
]

const WEST = '#e6ebeb'
const EAST = '#8fb3c2'

export function CoastMap({ active, onHover, className }) {
  const reduce = useReducedMotion()
  const activePort = ports.find((p) => p.name === active)
  const fadeIn = (delay, duration = 0.5) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0 },
          whileInView: { opacity: 1 },
          viewport: { once: true },
          transition: { delay, duration },
        }

  return (
    <svg
      viewBox="-120 0 780 654"
      className={className}
      role="img"
      aria-labelledby="india-map-title"
      onMouseLeave={() => onHover?.(null)}
    >
      <title id="india-map-title">{`Map of India marking the ${ports.length} ports in INDOMARFA’s coverage on the western and eastern coasts, with an enlarged view of Gujarat`}</title>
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
        <clipPath id="gujClip">
          <rect x={GX0} y={GY0} width={GX1 - GX0} height={GY1 - GY0} />
        </clipPath>
      </defs>

      {/* Sea labels */}
      <text x="-110" y="640" className="fill-silver/35 font-label text-[15px] tracking-[0.45em]">
        ARABIAN SEA
      </text>
      <text x="440" y="560" className="fill-silver/35 font-label text-[15px] tracking-[0.45em]">
        BAY OF BENGAL
      </text>

      {/* Land */}
      <motion.g {...fadeIn(0, 1.2)}>
        <path
          d={INDIA_OUTLINE}
          fill="url(#landFill)"
          stroke="#c5d0d0"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path d={INDIA_OUTLINE} fill="url(#landDots)" />
      </motion.g>

      {/* Coastline highlight */}
      <motion.path
        d={INDIA_COASTLINE}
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

      {/* Gujarat inset: frame on the main map, leader, enlarged copy */}
      <motion.g {...fadeIn(1)}>
        <rect
          x={GX0}
          y={GY0}
          width={GX1 - GX0}
          height={GY1 - GY0}
          fill="none"
          stroke="#c5d0d0"
          strokeOpacity="0.45"
          strokeDasharray="3 3"
        />
        <line
          x1={GX0}
          y1={GY1}
          x2={INSET.x + 40}
          y2={INSET.y}
          stroke="#c5d0d0"
          strokeOpacity="0.3"
          strokeDasharray="3 3"
        />
        <text
          x={INSET.x}
          y={INSET.y - 8}
          className="fill-silver/70 font-label text-[13px] font-semibold tracking-[0.3em]"
        >
          GUJARAT · ENLARGED
        </text>
        <rect
          x={INSET.x}
          y={INSET.y}
          width={INSET_W}
          height={INSET_H}
          fill="#06131d"
          fillOpacity="0.85"
          stroke="#c5d0d0"
          strokeOpacity="0.5"
        />
        <g
          transform={`translate(${INSET.x} ${INSET.y}) scale(${INSET.s}) translate(${-GX0} ${-GY0})`}
        >
          <g clipPath="url(#gujClip)">
            <path
              d={INDIA_OUTLINE}
              fill="#17465b"
              fillOpacity="0.4"
              stroke="#c5d0d0"
              strokeOpacity="0.35"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={INDIA_COASTLINE}
              fill="none"
              stroke={WEST}
              strokeWidth="1.6"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        </g>
      </motion.g>

      {/* Default (grouped) labels */}
      {labels.map((l) => {
        const isActive = l.ports.includes(active)
        const east = ports.find((p) => p.name === l.ports[0])?.coast === 'east'
        return (
          <text
            key={l.ports[0]}
            x={l.at[0]}
            y={l.at[1]}
            paintOrder="stroke"
            stroke="#06131d"
            strokeWidth="4"
            strokeLinejoin="round"
            className={`pointer-events-none font-label text-[15px] tracking-[0.04em] transition-opacity duration-300 ${
              isActive ? 'fill-white font-semibold' : east ? 'fill-[#a9c7d3]' : 'fill-silver'
            } ${active && !isActive ? 'opacity-25' : 'opacity-100'}`}
          >
            {isActive ? active : l.text || l.ports.join(' · ')}
          </text>
        )
      })}

      {/* Markers: main map for every port, plus the inset for Gujarat */}
      <motion.g {...fadeIn(1.2, 0.8)}>
        {ports.map((p) =>
          p.points.map((pt, k) => {
            const xy = proj(pt)
            const guj = inGujarat(p)
            return (
              <Fragment key={`${p.name}-${k}`}>
                <Marker
                  xy={xy}
                  port={p}
                  active={active === p.name}
                  dim={!!active && active !== p.name}
                  size={guj ? 2.6 : 4.6}
                  onHover={onHover}
                />
                {guj && (
                  <Marker
                    xy={toInset(xy)}
                    port={p}
                    active={active === p.name}
                    dim={!!active && active !== p.name}
                    size={3.6}
                    onHover={onHover}
                  />
                )}
              </Fragment>
            )
          }),
        )}
      </motion.g>

      {/* Label for the active Gujarat port (inside the inset) */}
      {activePort && inGujarat(activePort) && (
        <InsetLabel port={activePort} xy={toInset(proj(activePort.points[0]))} />
      )}
    </svg>
  )
}

function Marker({ xy: [x, y], port, active, dim, size, onHover }) {
  const color = port.coast === 'west' ? WEST : EAST
  const r = active ? 6 : size
  return (
    <g
      onMouseEnter={() => onHover?.(port.name)}
      className={`cursor-pointer transition-opacity duration-300 ${dim ? 'opacity-40' : ''}`}
    >
      <circle cx={x} cy={y} r="9" fill="transparent" />
      {active && (
        <>
          <circle
            cx={x}
            cy={y}
            r="8"
            fill="none"
            stroke={color}
            className="animate-ping-slow"
            style={{ transformOrigin: `${x}px ${y}px`, transformBox: 'view-box' }}
          />
          <rect
            x={x - 11}
            y={y - 11}
            width="22"
            height="22"
            fill="none"
            stroke="#fff"
            strokeWidth="1.5"
          />
        </>
      )}
      <rect
        x={x - r}
        y={y - r}
        width={r * 2}
        height={r * 2}
        transform={`rotate(45 ${x} ${y})`}
        fill={active ? '#ffffff' : color}
        stroke="#06131d"
        strokeWidth="1.5"
      />
    </g>
  )
}

function InsetLabel({ port, xy: [x, y] }) {
  // Keep the label inside the inset: left-half ports label to the right, and vice versa.
  const right = x < INSET.x + INSET_W / 2
  return (
    <text
      x={x + (right ? 14 : -14)}
      y={y + 5}
      textAnchor={right ? 'start' : 'end'}
      paintOrder="stroke"
      stroke="#06131d"
      strokeWidth="4"
      strokeLinejoin="round"
      className="pointer-events-none fill-white font-label text-[15px] font-semibold tracking-[0.04em]"
    >
      {port.name}
    </text>
  )
}
