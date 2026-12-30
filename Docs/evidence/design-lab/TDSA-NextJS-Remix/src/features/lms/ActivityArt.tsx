export type Art = "walk" | "panel" | "quiz";

export function ActivityArt({ kind }: { kind: Art }) {
  return (
    <svg
      viewBox="0 0 260 130"
      aria-hidden="true"
      stroke="#212f3e"
      strokeWidth="1.5"
      strokeLinejoin="round"
    >
      <ellipse
        cx="134"
        cy="110"
        rx="63"
        ry="7"
        fill="#142332"
        stroke="none"
        opacity=".09"
      />
      {kind === "walk" && (
        <>
          <path d="M60 78l71-33 71 33v7l-71 33-71-33Z" fill="#788ea8" />
          <path d="M60 78l71-33 71 33-71 33Z" fill="#f2f7fc" />
          <path d="M72 78V44l59-27 58 27v34l-58-27Z" fill="#f4faff" />
          <path d="M131 17v34l58 27V44Z" fill="#a4b9d2" />
          <path d="M82 68V46l33-15v22ZM167 68V44l13 6v24Z" fill="#394e65" />
          <path d="M98 37v24m-16-5 33-15" stroke="#fff" />
          <path d="m103 69 32-15 26 12-32 15Z" fill="#ff634d" />
          <path
            d="m103 69 26 12v12l-26-12ZM129 81l32-15v12l-32 15Z"
            fill="#ce2032"
          />
          <path d="M123 62V48l15 7v14Z" fill="white" />
          <path
            d="M54 65V37L131 2l76 35v29M131 2v13m-77 22 77 36 76-36M131 73v48"
            fill="none"
            strokeDasharray="3 4"
            opacity=".5"
          />
        </>
      )}
      {kind === "panel" && (
        <>
          <path d="M77 27l17-8 83 10v79l-17 8L77 105Z" fill="#ac142a" />
          <path d="M77 27l83 10v79L77 105Z" fill="#f03b43" />
          <path d="M77 27l17-8 83 10-17 8Z" fill="#ff8476" />
          <path d="M90 44l57 7v40l-57-7Z" fill="#ffddd4" />
          <path d="M95 49l47 6v30l-47-6Z" fill="#fff7ec" />
          <circle cx="118" cy="67" r="8" fill="#ef4250" />
          <path d="m100 64 6 1m-3-4 4 4-4 3m33 2-6-1m3-3-4 3 4 4" fill="none" />
          <path d="m108 96 21 3" stroke="white" strokeWidth="3" />
          <path
            d="M184 35q15 12 8 30m0-38q21 16 10 44M67 44q-12 12-7 27m-1-35q-18 16-8 41"
            fill="none"
            stroke="#db2533"
            strokeWidth="2.5"
          />
        </>
      )}
      {kind === "quiz" && (
        <g transform="translate(128 65) rotate(13) translate(-128 -65)">
          <rect x="87" y="16" width="82" height="104" rx="6" fill="#38857b" />
          <rect x="87" y="12" width="82" height="104" rx="6" fill="#83b6a8" />
          <rect x="94" y="20" width="68" height="89" fill="#fffef6" />
          <path d="M111 15h10a7 7 0 0 1 14 0h10v12h-34Z" fill="#c8d9d7" />
          {[39, 62, 85].map((y) => (
            <g key={y} transform={"translate(103 " + y + ")"}>
              <rect width="12" height="12" fill="#d8ebe6" />
              <path d="M18 3h32M18 9h23" />
              {y < 85 && (
                <path
                  d="M2 4l4 5L15-3"
                  stroke="#177465"
                  fill="none"
                  strokeWidth="3"
                />
              )}
            </g>
          ))}
          <path d="M182 27h10v65l-5 11-5-11Z" fill="#f8614f" />
          <path d="M182 35h10m-10 57h10" />
        </g>
      )}
    </svg>
  );
}
