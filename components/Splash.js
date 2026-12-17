// Pantalla de carga: solo CSS, así se quita sola aunque falle el JavaScript.
// El script corre antes de pintar y la omite si ya se vio en esta visita.
const script = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem("bl-splash")){d.dataset.splash="skip";return}sessionStorage.setItem("bl-splash","1")}catch(e){}setTimeout(function(){d.dataset.splash="done"},2700)})()`;

export default function Splash() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div className="splash" aria-hidden="true">
        <img className="splash-mark" src="/img/mark.png" alt="" />
        <span className="splash-line" />
        <img className="splash-word" src="/img/wordmark.png" alt="" />
      </div>
    </>
  );
}
