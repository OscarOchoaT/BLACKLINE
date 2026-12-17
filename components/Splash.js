// Pantalla de carga: solo CSS, así se quita sola aunque falle el JavaScript.
// El script corre antes de pintar y la omite si ya se vio en esta visita.
const script = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem("bl-splash")){d.dataset.splash="skip";return}sessionStorage.setItem("bl-splash","1")}catch(e){}setTimeout(function(){d.dataset.splash="done"},4500)})()`;

export default function Splash() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div className="splash" aria-hidden="true">
        <img className="splash-mark" src="/img/mark.png" alt="" />
        <span className="splash-line" />
        <div className="splash-reveal">
          <img className="splash-word" src="/img/wordmark.png" alt="" />
          <img className="splash-group" src="/img/group.png" alt="" />
        </div>
        <svg className="splash-car" viewBox="0 0 600 180">
          <defs>
            <linearGradient id="rim" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#dfe6f2" stopOpacity=".95" />
              <stop offset=".55" stopColor="#8fa9d4" stopOpacity=".25" />
              <stop offset="1" stopColor="#8fa9d4" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity=".55" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path fill="url(#beam)" d="M578 108 L900 72 L900 168 L578 118 Z" />
          <path fill="#030304" stroke="url(#rim)" strokeWidth="1.6" d="M20 130 C17 108 24 96 48 91 L112 82 C158 48 204 30 276 29 C346 29 384 45 436 80 L522 91 C564 97 586 108 585 126 L580 140 L535 142 A49 49 0 0 0 437 142 L175 142 A49 49 0 0 0 77 142 L28 139 Z" />
          <path fill="#141a26" d="M142 80 C178 53 214 40 270 39 L270 79 Z M282 39 C340 40 374 52 414 79 L282 79 Z" />
          {[126, 486].map(x => (
            <g key={x} fill="#030304" stroke="#8fa9d4" strokeOpacity=".45">
              <circle cx={x} cy="142" r="37" />
              <circle cx={x} cy="142" r="22" strokeDasharray="9 5" strokeWidth="3" />
            </g>
          ))}
          <path stroke="#fff" strokeWidth="4" strokeLinecap="round" d="M556 105 L579 111" />
          <path stroke="#c8323c" strokeWidth="4" strokeLinecap="round" d="M23 104 L40 100" />
        </svg>
      </div>
    </>
  );
}
