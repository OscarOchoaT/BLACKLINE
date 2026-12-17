// "/" envía al idioma guardado o al del navegador; sin JavaScript, a español.
const script = `var l;try{l=localStorage.getItem("lang")}catch(e){}l=l||navigator.language.slice(0,2);if(["es","en","pt","fr","zh"].indexOf(l)<0)l="es";location.replace("/"+l+"/")`;
export default function Root() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <noscript><meta httpEquiv="refresh" content="0;url=/es/" /></noscript>
    </>
  );
}
