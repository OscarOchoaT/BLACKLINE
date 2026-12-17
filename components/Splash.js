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
        {/* silueta de limusina; la cola empieza en x=0, donde va apareciendo el logo */}
        <svg className="splash-car" viewBox="0 0 720 200">
          <path d="M8 170C2 160 1 140 4 118C5 96 8 80 20 72C40 63 80 61 128 59C152 57 170 50 196 36C228 14 268 5 330 4C382 3 418 9 446 22C478 39 504 57 528 68C580 72 640 76 690 86C708 90 716 98 716 112L719 148C719 164 712 176 698 176L650 176A54 54 0 1 0 552 176L203 176A54 54 0 1 0 105 176L30 176C18 176 12 174 8 170Z" />
          {/* ventanas y línea de cintura, apenas insinuadas */}
          <path className="glass" d="M205 62C234 30 270 15 330 14C378 13 410 19 436 30C460 43 482 58 498 68L205 68ZM262 25L256 68M352 14L352 68M20 92C200 80 520 82 712 104" />
          {[154, 601].map(x => (
            <g key={x} className="wheel">
              <circle cx={x} cy="153" r="47" />
              <circle className="rim" cx={x} cy="153" r="31" />
              {[0, 72, 144, 216, 288].map(a => <path key={a} className="spoke" d={`M${x} 153v-30`} transform={`rotate(${a} ${x} 153)`} />)}
              <circle className="hub" cx={x} cy="153" r="8" />
            </g>
          ))}
        </svg>
      </div>
    </>
  );
}
