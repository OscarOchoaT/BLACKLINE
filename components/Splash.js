// Pantalla de carga: solo CSS, así se quita sola aunque falle el JavaScript.
// El script corre antes de pintar y la omite si ya se vio en esta visita.
const script = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem("bl-splash")){d.dataset.splash="skip";return}sessionStorage.setItem("bl-splash","1")}catch(e){}setTimeout(function(){d.dataset.splash="done"},4500)})()`;

export default function Splash() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div className="splash" aria-hidden="true">
        <span className="splash-haze" />
        <span className="splash-trail" />
        <div className="splash-reveal">
          <img className="splash-mark" src="/img/mark.png" alt="" />
          <img className="splash-word" src="/img/wordmark.png" alt="" />
          <img className="splash-group" src="/img/group.png" alt="" />
        </div>
        <span className="splash-line" />
        {/* Mercedes-Maybach S 680 de perfil (calcado de foto). La cola empieza en x=0 */}
        <svg className="splash-car" viewBox="0 0 1818 505">
          <path d="M1723 410C1724 399 1728 355 1728 335C1728 315 1724 282 1721 268C1718 254 1714 247 1706 240C1698 233 1689 227 1668 220C1647 213 1589 197 1558 190C1527 183 1479 174 1448 170C1417 166 1367 163 1338 161C1309 159 1272 164 1243 154C1214 144 1167 106 1138 90C1109 74 1068 52 1043 42C1018 32 987 22 963 17C939 12 904 7 873 5C842 3 784 0 748 0C712 0 652 3 618 5C584 7 537 12 508 16C479 20 445 27 418 36C391 45 345 64 318 76C291 88 254 109 230 117C206 125 176 126 153 129C130 132 85 134 70 138C55 142 56 143 50 156C44 169 35 213 28 232C21 251 8 273 4 292C0 311 -1 348 2 362C5 376 6 383 23 390C40 397 88 407 118 412C148 417 218 423 235 425A128 128 0 1 1 479 425L483 442L818 447L1348 447L1355 425A128 128 0 1 1 1599 425L1633 445Z" />
          <path className="glass" d="M1223 181C1215 174 1186 148 1168 135C1150 122 1119 103 1098 92C1077 81 1041 63 1018 55C995 47 967 40 938 36C909 32 852 31 818 30C784 29 731 29 698 30C665 31 616 35 588 40C560 45 524 53 503 62C482 71 459 87 443 100C427 113 398 146 390 154L483 157L818 160L1118 174ZM850 38 L880 160M815 37 L820 160M510 62 L488 154" />
          <path className="mirror" d="M1166 158C1163 135 1128 124 1096 130C1090 150 1094 166 1106 170L1158 172Z" />
          <path className="chrome" d="M1313 416 L1218 412 L818 406 L518 397M198 381 L53 357M1726 372 L1678 392M968 214 L898 209M578 208 L508 204" />
          <path className="tail" d="M130 200 L92 192 L38 196 L30 232" />
          {[357, 1477].map(x => (
            <g key={x} className="wheel">
              <circle cx={x} cy="388" r="116" />
              <circle className="rim" cx={x} cy="388" r="95" />
              {Array.from({ length: 20 }, (_, i) => <path key={i} className="spoke" d={`M${x} 364v-69`} transform={`rotate(${i * 18} ${x} 388)`} />)}
              <circle className="hub" cx={x} cy="388" r="26" />
            </g>
          ))}
        </svg>
      </div>
    </>
  );
}
