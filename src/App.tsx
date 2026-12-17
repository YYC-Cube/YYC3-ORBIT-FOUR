import { useRef, useState } from 'react'
import TableViews from './TableViews'

const pieces = [
  {
    id: 'binary', number: '01', count: '2 BALLS', name: 'Binary Stars', label: '쌍둥이 별',
    description: '같은 라임 컬러와 소용돌이 무늬를 입힌 한 쌍의 공. 별 두 개가 서로의 주위를 도는 쌍성계에서 영감을 받았습니다.',
    color: '#d7fa72',
  },
  {
    id: 'nebula', number: '02', count: '1 BALL', name: 'Nebula', label: '보라빛 가스 행성',
    description: '짙은 보라색 바탕 위에 밝은 띠를 둘러 가스 행성의 대기층을 표현했습니다. 라임색 한 쌍이나 은백색 달과 쉽게 구별됩니다.',
    color: '#b699f7',
  },
  {
    id: 'lunar', number: '03', count: '1 BALL', name: 'Lunar', label: '은백색 위성',
    description: '은백색 표면의 둥근 크레이터는 달의 지형을 본떴습니다. 다른 공과 색뿐 아니라 무늬로도 구분됩니다.',
    color: '#e6e7f3',
  },
  {
    id: 'vector', number: '04', count: '1 CUE', name: 'Vector Cue', label: '궤도 큐',
    description: '테이블 프레임과 같은 짙은 흑연색에 라임색 링을 더했습니다. 가늘게 뻗은 샤프트는 화면 속 궤도선과 어울립니다.',
    color: '#d7fa72',
  },
] as const

type Piece = (typeof pieces)[number]

function Arrow({ direction = 'up' }: { direction?: 'up' | 'down' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" width="16" height="16">
      <path d={direction === 'down' ? 'M10 3.5v12m-5-5 5 5 5-5' : 'M5 15 15 5M6 5h9v9'} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function OrbitMark({ className }: { className?: string }) {
  return (
    <svg className={className} width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="8.8" stroke="currentColor" strokeWidth="1.25" />
      <ellipse cx="16" cy="16" rx="15.1" ry="5.7" transform="rotate(-36 16 16)" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="25" cy="7" r="2.35" fill="currentColor" />
    </svg>
  )
}

function ProductArt({ piece, instance }: { piece: Piece; instance: string }) {
  const uid = `${piece.id}-${instance}`
  const paint = (name: string) => `url(#${uid}-${name})`
  const twin = piece.id === 'binary'
  const moon = piece.id === 'lunar'
  const planets = twin ? [{ x: 123, y: 46, r: 25 }, { x: 176, y: 52, r: 25 }] : [{ x: 150, y: 49, r: 30 }]

  return (
    <svg className="product-art" viewBox="0 0 300 102" aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}-glow`}>
          <stop stopColor={piece.color} stopOpacity=".14" />
          <stop offset="1" stopColor={piece.color} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-body`} cx=".31" cy=".25" r=".75">
          <stop stopColor={twin ? '#e9ffad' : moon ? '#f4f3ff' : '#e8d7ff'} />
          <stop offset=".36" stopColor={twin ? '#add43e' : moon ? '#b7b8ca' : '#9c72e1'} />
          <stop offset=".72" stopColor={twin ? '#526e16' : moon ? '#626478' : '#543280'} />
          <stop offset="1" stopColor={twin ? '#1e290c' : moon ? '#272939' : '#231533'} />
        </radialGradient>
        <linearGradient id={`${uid}-cue`} x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#9497a9" />
          <stop offset=".35" stopColor="#474955" />
          <stop offset="1" stopColor="#16171c" />
        </linearGradient>
        <radialGradient id={`${uid}-crater`} cx=".65" cy=".77">
          <stop stopColor="#e8e6f4" stopOpacity=".65" />
          <stop offset=".68" stopColor="#2c3145" stopOpacity=".48" />
          <stop offset="1" stopColor="#22283c" stopOpacity="0" />
        </radialGradient>
        <filter id={`${uid}-texture`}>
          <feTurbulence type="fractalNoise" baseFrequency=".09 .21" numOctaves="3" seed={twin ? 9 : 3} />
        </filter>
        {planets.map(({ x, y, r }, index) => (
          <clipPath id={`${uid}-clip${index}`} key={x}><circle cx={x} cy={y} r={r} /></clipPath>
        ))}
      </defs>

      <ellipse cx="150" cy="56" rx="98" ry="50" fill={paint('glow')} />
      <g fill="none" stroke={piece.color} strokeWidth=".65" opacity=".22">
        <ellipse cx="150" cy="56" rx="108" ry="21" transform="rotate(-11 150 56)" strokeDasharray="2 4" />
        <path d="M37 54h12m-6-6v12m208-18h9m-4.5-4.5v9M58 76h3m184-5h3" />
      </g>
      <circle cx="225" cy="31" r="1.6" fill={piece.color} opacity=".85" />
      {piece.id === 'vector' ? (
        <g transform="rotate(-14 150 51)">
          <ellipse cx="150" cy="61" rx="91" ry="3" fill="#07080c" opacity=".65" />
          <path d="M56 46.5c-3 0-3 9 0 9l101-1.5 84-2.4v-2.2L157 48Z" fill={paint('cue')} stroke="#9b9eac" strokeWidth=".55" />
          <path d="M56 47v8m6-8v8m79-7v6.4m4-6.4v6.3m11-6.3v6m79-4.7v2.4" stroke="#d9f980" strokeWidth="1.4" />
          <path d="m158 49 81 .9" stroke="#ccc7d4" opacity=".68" strokeWidth=".55" />
          <path d="M69 47.5h63v7H69z" fill="#11141b" opacity=".57" />
          <path d="M73 48.5h54m-54 4h54" stroke="#a2a5bc" strokeDasharray="1 2" strokeWidth=".6" opacity=".65" />
        </g>
      ) : planets.map(({ x, y, r }, index) => (
        <g key={x}>
          <ellipse cx={x + 4} cy={y + r + 4} rx={r * 1.06} ry="4" fill="#07080c" opacity=".7" />
          <circle cx={x} cy={y} r={r} fill={paint('body')} stroke={piece.color} strokeWidth=".45" strokeOpacity=".6" />
          <g clipPath={paint(`clip${index}`)}>
            <rect x={x - r} y={y - r} width={2 * r} height={2 * r} filter={paint('texture')} style={{ mixBlendMode: 'soft-light' }} opacity=".62" />
            {!moon && (
              <g transform={`translate(${x} ${y}) rotate(${twin ? -23 + index * 7 : -19})`} fill="none" stroke={piece.color} opacity=".45">
                <path d="M-34-14C-12-2 4-21 35-15M-34-6C-20 3 3-12 19-11S29-9 35-10M-34 2C-8 14 5-9 35-2M-35 12C-12 21 7 4 36 7M-35 19C-5 26 9 13 38 16" strokeWidth={twin ? '1.2' : '2'} />
                <path d="M-33-8C-7 2 3-15 34-12M-33 11C-7 15 3 0 34 3" strokeWidth="3" opacity=".45" />
              </g>
            )}
            {moon && [[-11, -10, 6], [9, 2, 5], [-5, 9, 8], [14, -12, 3], [-19, 6, 4], [8, 18, 3], [17, 12, 6], [-1, -19, 3]].map(([dx, dy, size]) => (
              <circle key={dx} cx={x + dx} cy={y + dy} r={size} fill={paint('crater')} />
            ))}
          </g>
        </g>
      ))}
    </svg>
  )
}

export default function App() {
  const [selected, setSelected] = useState<Piece | null>(null)
  const detail = useRef<HTMLDialogElement>(null)

  function openPiece(piece: Piece) {
    setSelected(piece)
    detail.current?.showModal()
  }

  return (
    <>
      <header className="site-header" id="top">
        <div className="shell header-inner">
          <a href="#top" className="wordmark" aria-label="Orbit Four 홈"><OrbitMark /> ORBIT<span>/</span>FOUR</a>
          <nav aria-label="주 메뉴">
            <a href="#overview">OVERVIEW</a>
            <a href="#collection">COLLECTION</a>
          </nav>
          <div className="edition"><i /> CONCEPT EDITION <span>01</span></div>
        </div>
      </header>

      <main>
        <section className="hero" id="overview" aria-labelledby="hero-title">
          <div className="shell hero-inner">
            <div className="hero-content">
              <div className="eyebrow"><span /> THE COSMIC CAROM SET</div>
              <h1 id="hero-title">ORBIT<br /><em>FOUR<span>.</span></em></h1>
              <p>우주를 모티프로 한 4구 당구 세트.<br />한 쌍의 별, 가스 행성, 그리고 은빛 위성을 담았습니다.</p>
              <a className="collection-link" href="#collection">컬렉션 보기 <Arrow direction="down" /></a>
            </div>
            <TableViews />
          </div>
        </section>

        <section className="shell collection" id="collection" aria-labelledby="collection-title">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span /> 01 / THE EQUIPMENT</div>
              <h2 id="collection-title">The Collection<span>.</span></h2>
            </div>
            <div className="collection-meta" aria-label="공 구성: 2개, 1개, 1개">
              <div className="legend" aria-hidden="true"><i /><i /><b /><i /><b /><i /></div>
              <span>4 BALLS <b>/</b> 1 CUE</span>
            </div>
          </div>
          <div className="collection-grid">
            {pieces.map((piece) => (
              <button className="product-card" key={piece.id} onClick={() => openPiece(piece)} aria-haspopup="dialog">
                <div className="card-top"><span>/{piece.number}</span><span className="count" style={{ color: piece.color }}>{piece.count}</span></div>
                <ProductArt piece={piece} instance="card" />
                <div className="card-bottom">
                  <div><h3>{piece.name}</h3><p>{piece.label}</p></div>
                  <span className="card-arrow"><Arrow /></span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      <footer className="shell footer"><span>ORBIT / FOUR</span><span>CAROM DESIGN STUDY — 01</span></footer>

      <dialog ref={detail} className="piece-dialog" aria-labelledby="piece-title">
        {selected && (
          <div className="detail-layout">
            <div className="card-top"><span>/{selected.number} <span style={{ color: selected.color }}>{selected.count}</span></span><button className="close-button" onClick={() => detail.current?.close()} aria-label="닫기" autoFocus><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.5" /></svg></button></div>
            <ProductArt piece={selected} instance="detail" />
            <h2 id="piece-title">{selected.name}</h2>
            <p className="detail-label" style={{ color: selected.color }}>{selected.label}</p>
            <p>{selected.description}</p>
          </div>
        )}
      </dialog>
    </>
  )
}
