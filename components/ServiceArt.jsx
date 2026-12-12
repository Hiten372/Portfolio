// Each illustration uses the card's accent for its glass face and shadow.
const models = {
  stack: (
    <>
      {[32, 16, 0].map((y) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path d="M10 26v6q0 3 4 5l30 15q6 3 12 0l30-15q4-2 4-5v-6Z" />
          <path
            fill="url(#stack-face)"
            stroke="white"
            strokeOpacity=".65"
            d="M14 22 44 7q6-3 12 0l30 15q8 4 0 8L56 45q-6 3-12 0L14 30q-8-4 0-8Z"
          />
        </g>
      ))}
      <path
        d="m44 20-12 6 12 6m12-12 12 6-12 6"
        fill="none"
        stroke="white"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  devices: (
    <g transform="translate(8 24) skewY(-12)">
      <rect width="73" height="56" rx="8" />
      <rect
        x="4"
        y="2"
        width="72"
        height="56"
        rx="8"
        fill="url(#devices-face)"
        stroke="white"
        strokeOpacity=".7"
      />
      <path d="M4 15h72" stroke="white" strokeOpacity=".8" />
      <path
        d="M13 9h12"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="0 6"
      />
      <rect
        x="13"
        y="23"
        width="17"
        height="26"
        rx="3"
        fill="white"
        fillOpacity=".82"
      />
      <path
        d="M37 26h20m-20 7h14m-14 7h9"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="53" y="27" width="30" height="51" rx="7" />
      <rect
        x="57"
        y="29"
        width="29"
        height="50"
        rx="6"
        fill="url(#devices-face)"
        stroke="white"
      />
      <path d="M68 73h7" stroke="white" strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  database: (
    <>
      {[48, 28, 8].map((y) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path d="M15 14v15a35 13 0 0 0 70 0V14Z" />
          <ellipse
            cx="50"
            cy="14"
            rx="35"
            ry="13"
            fill="url(#database-face)"
            stroke="white"
            strokeOpacity=".7"
          />
          <circle cx="28" cy="31" r="2.2" fill="white" />
          <circle cx="36" cy="33" r="2.2" fill="white" fillOpacity=".65" />
        </g>
      ))}
    </>
  ),
  cloud: (
    <>
      <path
        id="cloud-shape"
        d="M26 76a21 21 0 0 1-3-42 26 26 0 0 1 50 4 19 19 0 0 1-1 38Z"
      />
      <use
        href="#cloud-shape"
        transform="translate(5 -6)"
        fill="url(#cloud-face)"
        stroke="white"
        strokeOpacity=".7"
      />
      <path
        d="M53 58V32L42 43m11-11 11 11"
        fill="none"
        stroke="white"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
};

export default function ServiceArt({ model }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 96" className="service-art">
      <defs>
        <linearGradient id={model + "-edge"}>
          <stop stopColor="currentColor" />
          <stop offset=".52" stopColor="var(--shade)" />
          <stop offset="1" stopColor="currentColor" />
        </linearGradient>
        <linearGradient id={model + "-face"} x2=".65" y2="1">
          <stop stopColor="white" />
          <stop offset=".27" stopColor="var(--glint)" />
          <stop offset="1" stopColor="currentColor" />
        </linearGradient>
      </defs>
      <g fill={`url(#${model}-edge)`}>{models[model]}</g>
    </svg>
  );
}
