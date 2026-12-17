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
        {/* solo la sombra: la cola empieza en x=0, donde va apareciendo el logo */}
        <svg className="splash-car" viewBox="0 0 640 170">
          <path d="M2 118C1 101 5 89 14 82C24 68 58 64 126 55C172 28 222 11 304 11C378 12 420 30 468 61C540 67 596 76 620 88C635 96 640 108 638 124C637 136 630 142 616 142L550 142A45 45 0 1 0 460 142L173 142A45 45 0 1 0 83 142L22 142C9 140 3 131 2 118Z" />
          <circle cx="128" cy="132" r="36" />
          <circle cx="505" cy="132" r="36" />
        </svg>
      </div>
    </>
  );
}
