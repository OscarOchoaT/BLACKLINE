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
        {/* Mercedes-Maybach S 680 (foto real oscurecida). La cola es el borde izquierdo */}
        <div className="splash-car">
          <img src="/img/s680.webp" alt="" fetchPriority="high" />
          <img className="wheel rear" src="/img/s680-rear.webp" alt="" fetchPriority="high" />
          <img className="wheel front" src="/img/s680-front.webp" alt="" fetchPriority="high" />
        </div>
      </div>
    </>
  );
}
