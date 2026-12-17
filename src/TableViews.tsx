function TableElevation({ side = false }: { side?: boolean }) {
  const width = side ? 186 : 354
  const end = width - 12
  const id = side ? 'side' : 'front'

  return (
    <svg viewBox={`0 0 ${width} 107`} aria-hidden="true">
      <defs>
        <linearGradient id={`table-${id}-metal`} x2="0" y2="1">
          <stop stopColor="#55596b" />
          <stop offset=".24" stopColor="#333644" />
          <stop offset="1" stopColor="#171923" />
        </linearGradient>
      </defs>
      <path d={`M4 94H${width - 4} M${width / 2} 8v88`} stroke="#6a6b83" strokeOpacity=".55" strokeDasharray="3 5" />
      <g fill={`url(#table-${id}-metal)`} stroke="#6f7285" strokeWidth=".9">
        <path d={`M25 37h24L38 90H26z M${end - 37} 37h24l-1 53h-12z`} />
        <path d={`M12 23H${end}l-5 16H17z`} />
        <rect x="12" y="18" width={width - 24} height="7" rx="2" />
      </g>
      <path d={`M19 30H${end - 7}`} stroke="#d6fa75" strokeWidth="4" opacity=".2" />
      <path d={`M19 30H${end - 7}`} stroke="#d6fa75" strokeWidth="1.1" />
      <path d={`M27 89h10m${end - 63} 0h10`} stroke="#aaaac0" strokeWidth="1.2" />
      <path d={`M${width / 2 - 5} 35h10`} stroke="#85849a" />
    </svg>
  )
}

export default function TableViews() {
  return (
    <figure className="table-sheet" aria-label="포켓 없는 4구 당구대의 위, 앞, 오른쪽 모습">
      <figcaption className="sheet-header">
        <span><b>FIG. 01</b> / ORBIT CAROM TABLE</span>
        <span>ORTHOGRAPHIC STUDY</span>
      </figcaption>
      <div className="sheet-grid">
        <div className="sheet-view" role="img" aria-label="평면도: 직사각형의 보라색 천과 포켓 없는 레일">
          <div className="view-label"><span>01</span> 평면도 <b>TOP</b></div>
          <svg viewBox="0 0 354 186" aria-hidden="true">
            <defs>
              <radialGradient id="table-felt" cx=".51" cy=".42" r=".73">
                <stop stopColor="#382454" />
                <stop offset="1" stopColor="#161328" />
              </radialGradient>
              <clipPath id="table-felt-clip"><rect x="33" y="29" width="288" height="128" rx="3" /></clipPath>
            </defs>
            <rect x="12" y="11" width="330" height="164" rx="8" fill="#252734" stroke="#77798a" />
            <rect x="17" y="16" width="320" height="154" rx="5" fill="none" stroke="#4a4e61" />
            <rect x="28" y="24" width="298" height="138" rx="4" fill="#161823" stroke="#7e72a0" />
            <rect x="33" y="29" width="288" height="128" rx="3" fill="url(#table-felt)" stroke="#5a4679" />
            <g clipPath="url(#table-felt-clip)">
              <g fill="#c5b6eb">
                {Array.from({ length: 52 }, (_, index) => (
                  <circle key={index} cx={36 + (index * 71) % 283} cy={32 + (index * index * 23 + index * 17) % 123} r={index % 9 === 0 ? '.85' : '.43'} opacity={.22 + (index % 7) * .073} />
                ))}
              </g>
              <path d="M34 138Q133 53 309 44M34 143Q150 77 323 62" fill="none" stroke="#b894ef" strokeWidth=".7" opacity=".19" />
            </g>
            <path d="M55 93H299M177 40v106" stroke="#8c7da8" strokeWidth=".65" strokeDasharray="3 5" opacity=".65" />
            <path d="m173 93 4-4 4 4-4 4z" fill="#a694c3" />
            <path d="M30 13h294m-294 160h294" stroke="#d6fa75" strokeWidth=".85" opacity=".82" />
            <path d="M58 20h3m57 0h3m55 0h3m56 0h3m57 0h3M58 166h3m57 0h3m55 0h3m56 0h3m57 0h3" stroke="#d0cbdd" strokeWidth="1.3" />
          </svg>
        </div>
        <div className="sheet-notes">
          <svg viewBox="0 0 80 58" width="68" height="48" aria-hidden="true">
            <circle cx="40" cy="29" r="21" fill="none" stroke="currentColor" strokeDasharray="2 4" />
            <ellipse cx="40" cy="29" rx="33" ry="12" transform="rotate(-24 40 29)" fill="none" stroke="currentColor" />
            <circle cx="68" cy="14" r="2" fill="currentColor" />
            <path d="M36 29h8m-4-4v8" stroke="currentColor" />
          </svg>
          <span>POCKETLESS CAROM</span>
          <p>별을 새긴 보랏빛 천<br />라임색 조명과 흑연색 프레임</p>
        </div>
        <div className="sheet-view" role="img" aria-label="정면도: 긴 레일과 테이퍼형 다리">
          <div className="view-label"><span>02</span> 정면도 <b>FRONT</b></div>
          <TableElevation />
        </div>
        <div className="sheet-view" role="img" aria-label="우측면도: 오른쪽 짧은 레일과 테이퍼형 다리">
          <div className="view-label"><span>03</span> 우측면도 <b>RIGHT</b></div>
          <TableElevation side />
        </div>
      </div>
    </figure>
  )
}
