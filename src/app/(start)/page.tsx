export default function Start() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `let locale="zh";try{if(localStorage.getItem("ain.locale")==="en")locale="en"}catch{}location.replace("/"+locale+"/"+location.search+location.hash)`,
        }}
      />
      <noscript>
        <meta httpEquiv="refresh" content="0;url=/zh/" />
      </noscript>
    </>
  );
}
