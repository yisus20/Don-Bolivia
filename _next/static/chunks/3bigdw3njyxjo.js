(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,23300,e=>{"use strict";var t=e.i(43476),a=e.i(71645);let i="ÚLTIMA JAM DEL 2026 — MIDWEEKJAM",n="Invitación oficial a la ÚLTIMA JAM DEL 2026 (MIDWEEKJAM). Traje: cada quien es libre de llevar las bebidas que quiera tomar o compartir.",r="Club House Condominio Alameda (https://maps.app.goo.gl/2Vh1w6huxHY4Bnxc7)",o="20261129T000000Z",s="20261129T040000Z",d="CLUB HOUSE CONDOMINIO ALAMEDA",l="28 de Noviembre de 2026",c="20:00 hrs",p="https://maps.app.goo.gl/2Vh1w6huxHY4Bnxc7",m="TRAE ALGO PARA COMPARTIR",x="Cada quien es libre de llevar las bebidas que quiera tomar o compartir. ¡Trae algo para compartir con todos en la Jam!",u="28 de Noviembre · 20:00 hrs · Club House Condominio Alameda",f="https://api.counterapi.dev/v2/yisus20s-team-6309/asistire",g=11,h="midweekjam_rsvp_confirmed_v2",b="midweekjam_rsvp_cached_count_v2",v=e=>{if(!e||"object"!=typeof e)return null;let t=e.data&&"object"==typeof e.data?e.data:e;if("number"==typeof t.count)return t.count;let a=t.up_count,i=t.down_count;return"number"==typeof a?a-("number"==typeof i?i:0):null},w=[{key:"ubicacion",label:"UBICACIÓN",subtitle:"Club House Condominio Alameda · 20:00 hrs",image:"/midweekjam/gallery/jam_00.jpg"},{key:"traje",label:"TRAJE",subtitle:"Libre de llevar bebidas para tomar o compartir",image:"/midweekjam/gallery/jam_09.jpg"},{key:"rsvp",label:"CONFIRMAR ASISTENCIA",subtitle:"Confirma con un toque · Contador en tiempo real",image:"/midweekjam/gallery/jam_14.jpg"},{key:"calendario",label:"AGREGAR A CALENDARIO",subtitle:"Guarda fecha y hora en Google Calendar o tu teléfono",image:"/midweekjam/gallery/jam_16.jpg"},{key:"compartir",label:"COMPARTIR INVITACIÓN",subtitle:"Envía el link oficial de la página a tus amigos",image:"/midweekjam/gallery/jam_28.jpg"},{key:"ig_story",label:"DESCARGAR INVITACIÓN PARA IG",subtitle:"Arte vertical listo para subir a tus historias de Instagram",image:"/midweekjam/gallery/jam_34.jpg"},{key:"recuerdos",label:"VER RECUERDOS",subtitle:"Archivo visual de la Jam · 46 fotos en exploración infinita",image:"/midweekjam/gallery/jam_38.jpg"}],y=["LIVE SESSION","IMPROVISATION","GROOVE","BACKSTAGE","CROWD VIBES","LATE NIGHT","SOUNDCHECK","COLLECTIVE"],j=Array.from({length:48},(e,t)=>{let a=t%46,i=t%8,n=Math.floor(t/8),r=String(a+1).padStart(2,"0");return{id:`${t}-${r}`,src:`/midweekjam/gallery/jam_${String(a).padStart(2,"0")}.jpg`,thumb:`/midweekjam/thumbs/jam_${String(a).padStart(2,"0")}.jpg`,title:`MIDWEEKJAM #${r}`,tag:y[t%y.length]??"LIVE SESSION",x:290*i,y:365*n+i%2*18,w:280,h:355}});e.s(["MidweekJamInvitation",0,function(){let e=(0,a.useRef)(null),y=(0,a.useRef)(null),A=(0,a.useRef)(Array(36).fill(null)),N=(0,a.useRef)(-1),k=(0,a.useRef)(0),E=(0,a.useRef)(0),I=(0,a.useRef)(null),R=(0,a.useRef)(null),[C,S]=(0,a.useState)(0),[M,T]=(0,a.useState)(0),[L,O]=(0,a.useState)(0),[D,z]=(0,a.useState)(null),[P,$]=(0,a.useState)({w:1440,h:900,isMobile:!1}),[G,U]=(0,a.useState)(!1),[H,V]=(0,a.useState)(null),[J,W]=(0,a.useState)(g),[F,B]=(0,a.useState)(!1),[_,Y]=(0,a.useState)(!1),[K,q]=(0,a.useState)(!1),X=(0,a.useRef)(0),[Z,Q]=(0,a.useState)(!1),[ee,et]=(0,a.useState)(!1),ea=(0,a.useRef)(null),ei=(0,a.useRef)({}),en=(0,a.useRef)({x:-320,y:-180}),er=(0,a.useRef)({x:-320,y:-180}),eo=(0,a.useRef)(!1),es=(0,a.useRef)({x:0,y:0,ox:0,oy:0}),[ed,el]=(0,a.useState)(1),[ec,ep]=(0,a.useState)(null);(0,a.useEffect)(()=>{let e=()=>{$({w:window.innerWidth,h:window.innerHeight,isMobile:window.innerWidth<=768})};return e(),window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[]),(0,a.useEffect)(()=>{"true"===window.localStorage.getItem(h)&&B(!0);let e=window.localStorage.getItem(b);e&&!Number.isNaN(Number(e))&&W(Number(e));let t=!0,a=async()=>{try{let e=await fetch(`${f}?t=${Date.now()}`,{cache:"no-store"});if(!e.ok)return;let a=v(await e.json());if(t&&null!==a){let e=g+a,t=Date.now()-X.current<6e4;W(a=>{let i=t?Math.max(a,e):e;return window.localStorage.setItem(b,String(i)),i})}}catch{}};a();let i=window.setInterval(a,8e3);return()=>{t=!1,window.clearInterval(i)}},[]);let em=async()=>{if(!_&&!F){if("true"===window.localStorage.getItem(h))return void B(!0);window.localStorage.setItem(h,"true"),X.current=Date.now(),B(!0),Y(!0),W(e=>{let t=e+1;return window.localStorage.setItem(b,String(t)),t}),q(!0),window.setTimeout(()=>q(!1),650);try{let e=await fetch(`${f}/up?t=${Date.now()}`,{cache:"no-store"});if(e.ok){let t=v(await e.json());if(null!==t){let e=g+t;W(t=>{let a=Math.max(t,e);return window.localStorage.setItem(b,String(a)),a})}}}catch{}finally{Y(!1)}}},ex=e=>{let t=y.current;if(!t)return;let a=A.current[e];if(!a||!a.complete||0===a.naturalWidth)for(let t=1;t<36;t++){let i=e-t,n=e+t;if(i>=0&&A.current[i]?.complete&&A.current[i].naturalWidth>0){a=A.current[i];break}if(n<36&&A.current[n]?.complete&&A.current[n].naturalWidth>0){a=A.current[n];break}}if(!a||!a.complete||0===a.naturalWidth)return;(540!==t.width||720!==t.height)&&(t.width=540,t.height=720);let i=t.getContext("2d");if(!i)return;let n=a.naturalWidth/a.naturalHeight,r=540,o=720,s=0,d=0;n>.75?s=-((r=720*n)-540)/2:d=-((o=540/n)-720)/2,i.clearRect(0,0,540,720),i.drawImage(a,s,d,r,o),N.current=e};(0,a.useEffect)(()=>{let e=!1,t=t=>new Promise(a=>{if(A.current[t])return void a();let i=new Image;i.decoding="async",i.src=`/midweekjam/frames/frame_${String(Math.min(35,Math.max(0,t))).padStart(2,"0")}.jpg`,i.onload=async()=>{if(!e){if("function"==typeof i.decode)try{await i.decode()}catch{}e||(A.current[t]=i,(0===t||-1===N.current)&&ex(Math.round(E.current)),a())}},i.onerror=()=>a()});(async()=>{if(await t(0),e||(await Promise.all([4,8,12,16,20,24,28,32,35].map(e=>t(e))),e))return;let a=[];for(let e=1;e<36;e++)A.current[e]||a.push(e);await Promise.all(a.map(e=>t(e)))})();let a=0,i=()=>{let e=k.current,t=E.current,n=t+(e-t)*.28;E.current=.05>Math.abs(e-n)?e:n;let r=Math.min(35,Math.max(0,Math.round(E.current)));r!==N.current&&ex(r),a=requestAnimationFrame(i)};return a=requestAnimationFrame(i),()=>{e=!0,cancelAnimationFrame(a)}},[]),(0,a.useEffect)(()=>{let t=0,a=()=>{cancelAnimationFrame(t),t=requestAnimationFrame(()=>{if(!e.current)return;let t=e.current.getBoundingClientRect(),a=e.current.offsetHeight-window.innerHeight;if(a<=0)return;let i=Math.min(Math.max(-t.top/a,0),1);z(null);let n=Math.min(Math.max(i/.34,0),1);if(S(n),k.current=35*Math.min(Math.max(i/.32,0),1),null!==I.current)T(1),O(I.current);else if(n>=.96){T(1);let e=Math.min(Math.max((i-.33)/.67,0),.9999);O(Math.min(w.length-1,Math.floor(e*w.length)))}else T(0),O(0)})};return window.addEventListener("scroll",a,{passive:!0,capture:!0}),window.addEventListener("touchmove",a,{passive:!0}),window.addEventListener("resize",a,{passive:!0}),a(),()=>{window.removeEventListener("scroll",a,{capture:!0}),window.removeEventListener("touchmove",a),window.removeEventListener("resize",a),cancelAnimationFrame(t)}},[]),(0,a.useEffect)(()=>{let e=e=>{if("Escape"===e.key){if(ec)return void ep(null);V(null),U(!1)}};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[ec]),(0,a.useEffect)(()=>{if("recuerdos"!==H)return;let e=0,t=()=>{let a=en.current,i=er.current,n=a.x+(i.x-a.x)*.14,r=a.y+(i.y-a.y)*.14;en.current={x:n,y:r};let o=(n%2320+2320)%2320-2320,s=(r%2190+2190)%2190-2190;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let a=ei.current[`${e}-${t}`];a&&(a.style.transform=`translate3d(${(o+(t+1)*2320).toFixed(1)}px, ${(s+(e+1)*2190).toFixed(1)}px, 0)`)}e=requestAnimationFrame(t)};return e=requestAnimationFrame(t),()=>cancelAnimationFrame(e)},[H]);let eu=P.isMobile?Math.min(205,Math.round(.54*P.w)):260,ef=P.isMobile?Math.min(290,Math.round(.36*P.h)):370,eg=C>=.96,eh=P.isMobile||null===D?L:D,eb=(t,a)=>{if(I.current=a,R.current&&window.clearTimeout(R.current),R.current=window.setTimeout(()=>{I.current=null},680),z(null),S(1),T(1),O(a),U(!1),V(t),e.current){let t=e.current.getBoundingClientRect().top+window.scrollY,i=e.current.offsetHeight-window.innerHeight;if(i>0){let e=Math.round(t+(.33+.67*((a+.5)/w.length))*i);window.scrollTo({top:e,behavior:"smooth"})}}},ev=`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(i)}&dates=${o}/${s}&details=${encodeURIComponent(n)}&location=${encodeURIComponent(r)}`,ew=async()=>{let e=window.location.href;if(navigator.share)try{await navigator.share({title:"ÚLTIMA JAM DEL 2026 — MIDWEEKJAM",text:"Estás invitado/a a la ÚLTIMA JAM DEL 2026 (MIDWEEKJAM) a las 20:00 hrs en Club House Condominio Alameda. ¡Trae algo para compartir!",url:e});return}catch{}ey()},ey=async()=>{let e=window.location.href;try{await navigator.clipboard.writeText(e),Q(!0),window.setTimeout(()=>Q(!1),2600)}catch{Q(!0),window.setTimeout(()=>Q(!1),2600)}},ej=async()=>{et(!0);try{let e=await fetch("/midweekjam/invitacion-ig.jpg"),t=await e.blob(),a=URL.createObjectURL(t),i=document.createElement("a");i.download="ULTIMA-JAM-DEL-2026-INVITACION-IG.jpg",i.href=a,document.body.appendChild(i),i.click(),document.body.removeChild(i),URL.revokeObjectURL(a)}catch{let e=document.createElement("a");e.download="ULTIMA-JAM-DEL-2026-INVITACION-IG.jpg",e.href="/midweekjam/invitacion-ig.jpg",document.body.appendChild(e),e.click(),document.body.removeChild(e)}finally{window.setTimeout(()=>et(!1),500)}};return(0,t.jsxs)("div",{className:"dd-invitation-root",children:[(0,t.jsx)("style",{children:`
        .dd-invitation-root,
        .dd-invitation-root * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          -webkit-font-smoothing: antialiased;
        }

        .dd-invitation-root {
          background-color: #fefffa;
          color: #222223;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif;
          min-height: 100vh;
          min-height: 100dvh;
          position: relative;
        }

        /* ── NAVBAR & MACRO WORDMARKS (DOUBLE DIMANCHE ARCHITECTURE) ── */
        .dd-navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          height: 100dvh;
          z-index: 250;
          pointer-events: none;
        }

        .dd-navbar.dd-expanded {
          mix-blend-mode: difference;
        }

        .dd-top-wordmark {
          position: absolute;
          top: max(10px, env(safe-area-inset-top, 10px));
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          padding: 0 12px;
          text-align: center;
          pointer-events: none;
          user-select: none;
          transition: color 0.35s ease, opacity 0.4s ease;
        }

        .dd-bottom-wordmark {
          position: absolute;
          bottom: max(10px, env(safe-area-inset-bottom, 10px));
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          padding: 0 12px;
          text-align: center;
          pointer-events: none;
          user-select: none;
          transition: color 0.35s ease, opacity 0.4s ease;
        }

        .dd-macro-title {
          font-family: 'Space Grotesk', 'Plus Jakarta Sans', Arial, sans-serif;
          font-size: clamp(2.35rem, 11.4vw, 10.6rem);
          font-weight: 800;
          letter-spacing: -0.045em;
          line-height: 0.84;
          text-transform: uppercase;
          color: #222223;
          white-space: nowrap;
        }

        .dd-macro-title--top {
          display: inline-flex;
          align-items: flex-start;
          justify-content: center;
          gap: 0.22em;
        }

        .dd-jam-stack {
          display: inline-flex;
          flex-direction: column;
          align-items: stretch;
        }

        .dd-jam-word {
          display: block;
          line-height: 0.84;
        }

        .dd-jam-sub {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          margin-top: clamp(4px, 0.65vw, 10px);
          padding: 0 0.03em;
          font-family: 'Space Grotesk', 'Plus Jakarta Sans', Arial, sans-serif;
          font-size: clamp(0.62rem, 1.55vw, 1.55rem);
          font-weight: 700;
          line-height: 1;
          letter-spacing: 0;
          text-transform: uppercase;
          color: inherit;
        }

        .dd-jam-sub-space {
          display: inline-block;
          width: 0.35em;
        }

        .dd-navbar.dd-expanded .dd-macro-title {
          color: #fefffa;
        }

        /* ── TOP RIGHT CONTROLS (HAMBURGER) ── */
        .dd-top-bar {
          position: fixed;
          top: max(16px, env(safe-area-inset-top, 16px));
          right: 20px;
          z-index: 270;
          display: flex;
          align-items: center;
          pointer-events: auto;
        }

        .dd-burger {
          width: 42px;
          height: 42px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          cursor: pointer;
          padding: 8px;
          background: transparent;
          border: none;
          -webkit-tap-highlight-color: transparent;
        }

        .dd-burger span {
          display: block;
          width: 26px;
          height: 1.4px;
          background: #222223;
          transition: background 0.25s ease;
        }

        .dd-top-bar.is-expanded .dd-burger span {
          background: #fefffa;
        }

        /* ── STICKY SCROLL CONTAINER ── */
        .dd-wrapper {
          position: relative;
          height: 420vh;
          width: 100%;
        }

        .dd-sticky {
          position: sticky;
          top: 0;
          height: 100vh;
          height: 100dvh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: #fefffa;
        }

        /* ── CENTRAL EXPANDING IMAGE CARD ── */
        .dd-image-box {
          position: relative;
          overflow: hidden;
          z-index: 1;
          border-radius: 0;
          will-change: width, height;
          background: #222223;
        }

        .dd-img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0;
          transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .dd-img.dd-active {
          opacity: 1;
        }

        .dd-photos-layer {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 2;
          pointer-events: none;
          transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .dd-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(34, 34, 35, 0);
          pointer-events: none;
          z-index: 3;
        }

        /* ── SCROLL DOWN CHEVRON INDICATOR ── */
        .dd-arrow {
          position: absolute;
          z-index: 3;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
          pointer-events: none;
        }

        .dd-arrow svg {
          width: 14px;
          height: 14px;
          animation: dd-bounce 1.5s ease infinite;
        }

        .dd-arrow-text {
          font-size: 0.56rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #222223;
          opacity: 0.6;
          text-align: center;
          line-height: 1.25;
          font-weight: 500;
        }

        @keyframes dd-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }

        /* ── CENTRAL MENU LIST (APPEARS WHEN EXPANDED) ── */
        .dd-locations {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          padding: 88px 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.4s ease;
          z-index: 5;
        }

        .dd-locations.dd-visible {
          opacity: 1;
          pointer-events: auto;
        }

        .dd-loc {
          font-size: clamp(1.22rem, 3.55vw, 2.75rem);
          text-transform: uppercase;
          letter-spacing: -0.02em;
          cursor: pointer;
          padding: 4px 16px;
          line-height: 1.13;
          user-select: none;
          font-weight: 300;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: none;
          border: none;
          transition: opacity 0.32s ease, transform 0.32s ease;
          color: #fefffa;
          opacity: 0.32;
          mix-blend-mode: normal;
          -webkit-tap-highlight-color: transparent;
          text-align: center;
        }

        .dd-loc:hover,
        .dd-loc.dd-highlighted {
          color: #fefffa;
          opacity: 1;
          mix-blend-mode: difference;
        }

        .dd-live-pill {
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          padding: 2px 8px;
          border-radius: 999px;
          border: 1px solid rgba(254, 255, 250, 0.55);
          color: #fefffa;
          vertical-align: middle;
        }

        .dd-loc-sub {
          margin-top: 14px;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: rgba(254, 255, 250, 0.8);
          font-weight: 400;
          text-align: center;
          max-width: 88vw;
          line-height: 1.4;
          pointer-events: none;
        }

        .dd-loc-hint {
          margin-top: 6px;
          font-size: 9.5px;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: rgba(254, 255, 250, 0.48);
          text-align: center;
          pointer-events: none;
        }

        /* ── SLIDE-OVER RIGHT DRAWER ── */
        .dd-menu-overlay {
          position: fixed;
          inset: 0;
          background: rgba(34, 34, 35, 0.38);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.35s ease-out;
          z-index: 300;
        }

        .dd-menu-overlay.is-active {
          opacity: 1;
          pointer-events: auto;
        }

        .dd-menu-panel {
          position: fixed;
          top: 1vh;
          right: 1vh;
          width: min(760px, 50vw);
          height: 98vh;
          height: 98dvh;
          background: #fefffa;
          border-radius: 4px;
          transform: translateX(104%);
          opacity: 0;
          pointer-events: none;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 56px 50px 40px;
          transition: transform 0.55s cubic-bezier(0.19, 1, 0.22, 1), opacity 0.35s ease-out;
          z-index: 310;
          box-shadow: -12px 0 40px rgba(34, 34, 35, 0.12);
        }

        .dd-menu-panel.is-open {
          transform: translateX(0);
          opacity: 1;
          pointer-events: auto;
        }

        .dd-menu-close {
          position: absolute;
          top: max(22px, env(safe-area-inset-top, 22px));
          right: 24px;
          width: 44px;
          height: 44px;
          background: none;
          border: none;
          cursor: pointer;
          color: #222223;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0.75;
          transition: opacity 0.2s ease, transform 0.2s ease;
          -webkit-tap-highlight-color: transparent;
        }

        .dd-menu-close:hover {
          opacity: 1;
          transform: rotate(90deg);
        }

        .dd-drawer-list {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
          margin-top: 20px;
        }

        .dd-big-menu-item {
          font-size: clamp(1.3rem, 2.4vw, 2.05rem);
          font-weight: 400;
          text-transform: uppercase;
          letter-spacing: -0.01em;
          color: #222223;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
          line-height: 1.15;
          padding: 4px 0;
          transition: opacity 0.25s ease, transform 0.25s ease;
          -webkit-tap-highlight-color: transparent;
        }

        .dd-big-menu-item:hover {
          opacity: 0.45;
          transform: translateX(6px);
        }

        .dd-drawer-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: #222223;
          border-top: 1px solid rgba(34, 34, 35, 0.1);
          padding-top: 18px;
          padding-bottom: env(safe-area-inset-bottom, 0px);
        }

        /* ── MINIMALIST MODALS / CAJONES (#fefffa WHITE & #222223 BLACK) ── */
        .dd-booking-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(34, 34, 35, 0.6);
          backdrop-filter: blur(5px);
          -webkit-backdrop-filter: blur(5px);
          z-index: 400;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }

        .dd-booking-overlay.is-open {
          display: flex;
        }

        .dd-booking-modal {
          background: #fefffa;
          color: #222223;
          border-radius: 6px;
          width: 100%;
          max-width: 540px;
          max-height: 88vh;
          max-height: 88dvh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          box-shadow: 0 24px 60px rgba(34, 34, 35, 0.28);
          animation: dd-modal-in 0.28s cubic-bezier(0.19, 1, 0.22, 1);
        }

        .dd-modal-drag-bar {
          display: none;
        }

        @keyframes dd-modal-in {
          from {
            opacity: 0;
            transform: translateY(16px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .dd-modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 15px 18px;
          border-bottom: 1px solid rgba(34, 34, 35, 0.1);
          background: #fefffa;
          flex-shrink: 0;
        }

        .dd-modal-title {
          flex: 1;
          font-size: 13px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          text-align: center;
          color: #222223;
          margin-left: 34px;
        }

        .dd-modal-close-btn {
          background: none;
          border: none;
          cursor: pointer;
          width: 34px;
          height: 34px;
          border-radius: 5px;
          color: rgba(34, 34, 35, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s ease, color 0.15s ease;
          -webkit-tap-highlight-color: transparent;
        }

        .dd-modal-close-btn:hover {
          background: rgba(34, 34, 35, 0.06);
          color: #222223;
        }

        .dd-modal-body {
          padding: 22px 22px max(26px, env(safe-area-inset-bottom, 26px));
          display: flex;
          flex-direction: column;
          gap: 16px;
          overflow-y: auto;
          background: #fefffa;
        }

        /* ── EDITORIAL MINIMALIST CENTERED STATEMENT (TRAJE) ── */
        .dd-minimal-editorial {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #fefffa;
          min-height: 240px;
          padding: 46px 28px max(54px, env(safe-area-inset-bottom, 48px));
          text-align: center;
          gap: 14px;
        }

        .dd-minimal-badge {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          padding: 5px 12px;
          border: 1px solid rgba(34, 34, 35, 0.2);
          border-radius: 999px;
          color: #222223;
        }

        .dd-minimal-quote {
          font-size: clamp(1.22rem, 2.3vw, 1.55rem);
          font-weight: 300;
          color: #222223;
          letter-spacing: -0.01em;
          line-height: 1.45;
          max-width: 420px;
          margin: 0 auto;
          text-align: center;
        }

        .dd-modal-intro {
          font-size: 12px;
          color: rgba(34, 34, 35, 0.6);
          text-align: center;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          line-height: 1.5;
        }

        .dd-venue-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .dd-venue-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          min-height: 48px;
          padding: 15px 18px;
          border: 1.5px solid rgba(34, 34, 35, 0.16);
          border-radius: 5px;
          background: #fefffa;
          cursor: pointer;
          font-size: 12.5px;
          font-weight: 500;
          color: #222223;
          text-align: left;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          text-decoration: none;
          transition: border-color 0.15s ease, background 0.15s ease;
        }

        .dd-venue-btn:hover {
          border-color: #222223;
          background: rgba(34, 34, 35, 0.03);
        }

        .dd-info-card {
          border: 1.5px solid rgba(34, 34, 35, 0.12);
          border-radius: 5px;
          padding: 16px 18px;
          background: #fefffa;
          display: flex;
          flex-direction: column;
          gap: 11px;
        }

        .dd-info-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 14px;
          font-size: 13px;
          border-bottom: 1px solid rgba(34, 34, 35, 0.08);
          padding-bottom: 9px;
        }

        .dd-info-row:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .dd-info-label {
          color: rgba(34, 34, 35, 0.55);
          text-transform: uppercase;
          font-size: 11px;
          letter-spacing: 0.05em;
          flex-shrink: 0;
        }

        .dd-info-val {
          color: #222223;
          font-weight: 500;
          text-align: right;
          line-height: 1.35;
        }

        .dd-submit-btn {
          width: 100%;
          min-height: 48px;
          padding: 15px 18px;
          background: #222223;
          color: #fefffa;
          border: 1.5px solid #222223;
          border-radius: 5px;
          font-size: 12px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          cursor: pointer;
          transition: opacity 0.15s ease, transform 0.15s ease, background 0.15s ease, color 0.15s ease;
          text-align: center;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .dd-submit-btn:hover {
          opacity: 0.88;
        }

        .dd-submit-btn:active {
          transform: scale(0.985);
        }

        .dd-outline-btn {
          width: 100%;
          min-height: 48px;
          padding: 15px 18px;
          background: #fefffa;
          color: #222223;
          border: 1.5px solid #222223;
          border-radius: 5px;
          font-size: 12px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease;
          text-align: center;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .dd-outline-btn:hover {
          background: #222223;
          color: #fefffa;
        }

        /* ── RSVP LIVE COUNTER BOX ── */
        .dd-rsvp-counter-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 24px 18px 18px;
          border: 1.5px solid rgba(34, 34, 35, 0.12);
          border-radius: 6px;
          background: #fefffa;
          text-align: center;
        }

        .dd-rsvp-live-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 10.5px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: rgba(34, 34, 35, 0.65);
          margin-bottom: 8px;
        }

        .dd-rsvp-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #16a34a;
          box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.18);
          animation: dd-pulse-dot 1.8s infinite;
        }

        @keyframes dd-pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.55; transform: scale(1.18); }
        }

        .dd-rsvp-number {
          font-family: 'Space Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(3.4rem, 9vw, 4.6rem);
          font-weight: 800;
          line-height: 0.95;
          letter-spacing: -0.04em;
          color: #222223;
          transition: transform 0.35s cubic-bezier(0.19, 1, 0.22, 1);
        }

        .dd-rsvp-number.is-pulsing {
          transform: scale(1.16);
        }

        .dd-rsvp-sublabel {
          margin-top: 8px;
          font-size: 11.5px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: rgba(34, 34, 35, 0.58);
        }

        /* ── IG STORY PREVIEW CANVAS ── */
        .dd-ig-preview-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
        }

        .dd-ig-canvas {
          width: 210px;
          height: 373px;
          border-radius: 8px;
          border: 1px solid rgba(34, 34, 35, 0.16);
          box-shadow: 0 12px 30px rgba(34, 34, 35, 0.12);
          background: #fefffa;
        }

        /* ── COSMOS INFINITE CANVAS OVERLAY ("VER RECUERDOS") ── */
        .dd-cosmos-overlay {
          position: fixed;
          inset: 0;
          z-index: 500;
          background: #111112;
          color: #fefffa;
          overflow: hidden;
          user-select: none;
          touch-action: none;
          cursor: grab;
          animation: dd-fade-in 0.32s ease;
        }

        .dd-cosmos-overlay:active {
          cursor: grabbing;
        }

        @keyframes dd-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .dd-cosmos-topbar {
          position: fixed;
          top: max(16px, env(safe-area-inset-top, 16px));
          left: 20px;
          right: 20px;
          z-index: 520;
          display: flex;
          align-items: center;
          justify-content: space-between;
          pointer-events: none;
        }

        .dd-cosmos-brand {
          display: flex;
          flex-direction: column;
          gap: 2px;
          pointer-events: auto;
          background: rgba(17, 17, 18, 0.72);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          padding: 10px 14px;
          border-radius: 6px;
          border: 1px solid rgba(254, 255, 250, 0.12);
        }

        .dd-cosmos-brand-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .dd-cosmos-brand-sub {
          font-size: 10px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(254, 255, 250, 0.58);
        }

        .dd-cosmos-close {
          pointer-events: auto;
          background: rgba(254, 255, 250, 0.95);
          color: #111112;
          border: none;
          border-radius: 999px;
          padding: 10px 18px;
          font-size: 11.5px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.35);
        }

        .dd-cosmos-bottombar {
          position: fixed;
          bottom: max(18px, env(safe-area-inset-bottom, 18px));
          left: 50%;
          transform: translateX(-50%);
          z-index: 520;
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(17, 17, 18, 0.78);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          padding: 8px 14px;
          border-radius: 999px;
          border: 1px solid rgba(254, 255, 250, 0.14);
          pointer-events: auto;
        }

        .dd-cosmos-zoom-btn {
          background: rgba(254, 255, 250, 0.1);
          color: #fefffa;
          border: none;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .dd-cosmos-card {
          position: absolute;
          border-radius: 6px;
          overflow: hidden;
          background: #1d1d1f;
          border: 1px solid rgba(254, 255, 250, 0.1);
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
          transition: transform 0.28s cubic-bezier(0.19, 1, 0.22, 1), border-color 0.25s ease;
          cursor: pointer;
        }

        .dd-cosmos-card:hover {
          transform: scale(1.035);
          border-color: rgba(254, 255, 250, 0.45);
          z-index: 10;
        }

        .dd-cosmos-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          pointer-events: none;
        }

        .dd-cosmos-card-meta {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 24px 12px 10px;
          background: linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0) 100%);
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 8px;
          pointer-events: none;
        }

        .dd-cosmos-card-title {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #fefffa;
        }

        .dd-cosmos-card-tag {
          font-size: 9.5px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(254, 255, 250, 0.68);
          padding: 2px 6px;
          border-radius: 3px;
          background: rgba(254, 255, 250, 0.12);
        }

        /* ── OPTIMIZACI\xd3N M\xd3VIL (CELULARES) ── */
        @media (max-width: 991px) {
          .dd-menu-panel {
            width: 100vw;
            height: 100vh;
            height: 100dvh;
            top: 0;
            right: 0;
            border-radius: 0;
            padding: 64px 28px 30px;
          }
        }

        @media (max-width: 768px) {
          .dd-wrapper {
            height: 480vh;
          }

          .dd-macro-title {
            font-size: clamp(2.15rem, 13.4vw, 4.3rem);
            line-height: 0.86;
          }

          .dd-top-wordmark {
            top: max(14px, env(safe-area-inset-top, 14px));
          }

          .dd-bottom-wordmark {
            bottom: max(14px, env(safe-area-inset-bottom, 14px));
          }

          .dd-top-bar {
            top: max(12px, env(safe-area-inset-top, 12px));
            right: 12px;
          }

          .dd-locations {
            padding: 78px 12px;
            gap: 2px;
          }

          .dd-loc {
            font-size: clamp(1.08rem, 5.1vw, 1.75rem);
            padding: 5px 10px;
            line-height: 1.14;
          }

          .dd-loc-sub {
            margin-top: 10px;
            font-size: 10px;
            letter-spacing: 0.11em;
          }

          .dd-drawer-list {
            gap: 14px;
          }

          .dd-big-menu-item {
            font-size: clamp(1.25rem, 5.6vw, 1.85rem);
          }

          /* Cajones inferiores tipo Bottom Sheet nativo en celular */
          .dd-booking-overlay {
            align-items: flex-end;
            padding: 0;
          }

          .dd-booking-modal {
            max-width: 100%;
            border-radius: 16px 16px 0 0;
            max-height: 88dvh;
            animation: dd-sheet-up 0.32s cubic-bezier(0.19, 1, 0.22, 1);
          }

          .dd-modal-drag-bar {
            display: block;
            width: 38px;
            height: 4px;
            border-radius: 999px;
            background: rgba(34, 34, 35, 0.18);
            margin: 10px auto 2px;
            flex-shrink: 0;
          }

          @keyframes dd-sheet-up {
            from {
              transform: translateY(100%);
            }
            to {
              transform: translateY(0);
            }
          }

          .dd-modal-header {
            padding: 12px 16px 14px;
          }

          .dd-modal-body {
            padding: 18px 18px max(28px, env(safe-area-inset-bottom, 26px));
          }

          .dd-minimal-editorial {
            min-height: 210px;
            padding: 40px 22px max(48px, env(safe-area-inset-bottom, 42px));
          }
        }
      `}),(0,t.jsxs)("section",{className:`dd-navbar ${eg?"dd-expanded":""}`,children:[(0,t.jsx)("div",{className:"dd-top-wordmark",children:(0,t.jsxs)("h1",{className:"dd-macro-title dd-macro-title--top","aria-label":"ÚLTIMA JAM DEL 2026",children:[(0,t.jsx)("span",{children:"ÚLTIMA"}),(0,t.jsxs)("span",{className:"dd-jam-stack",children:[(0,t.jsx)("span",{className:"dd-jam-word",children:"JAM"}),(0,t.jsx)("span",{className:"dd-jam-sub","aria-hidden":"true",children:"DEL 2026".split("").map((e,a)=>" "===e?(0,t.jsx)("span",{className:"dd-jam-sub-space"},a):(0,t.jsx)("span",{children:e},a))})]})]})}),(0,t.jsx)("div",{className:"dd-bottom-wordmark",children:(0,t.jsx)("h2",{className:"dd-macro-title",children:"MIDWEEKJAM"})})]}),(0,t.jsx)("div",{className:`dd-top-bar ${eg?"is-expanded":""}`,children:(0,t.jsxs)("button",{type:"button",className:"dd-burger","aria-label":"Abrir menú de la invitación",onClick:()=>U(!0),children:[(0,t.jsx)("span",{}),(0,t.jsx)("span",{}),(0,t.jsx)("span",{})]})}),(0,t.jsx)("div",{ref:e,className:"dd-wrapper",children:(0,t.jsxs)("div",{className:"dd-sticky",children:[(0,t.jsxs)("div",{className:"dd-arrow",style:{top:`calc(50% + ${ef/2+(P.isMobile?14:22)}px)`,left:"50%",transform:"translateX(-50%)",opacity:Math.max(0,1-3.2*C)},children:[(0,t.jsx)("svg",{viewBox:"0 0 20 20",fill:"none",stroke:"#222223",strokeWidth:"1.5",children:(0,t.jsx)("path",{d:"M5 8 L10 13 L15 8"})}),(0,t.jsxs)("span",{className:"dd-arrow-text",children:["SCROLL",(0,t.jsx)("br",{}),"DOWN"]})]}),(0,t.jsxs)("div",{className:"dd-image-box",style:{width:eg?"100%":`calc(${eu}px + (100% - ${eu}px) * ${C.toFixed(4)})`,height:eg?"100%":`calc(${ef}px + (100% - ${ef}px) * ${C.toFixed(4)})`},children:[(0,t.jsx)("img",{src:"/midweekjam/frames/frame_00.jpg",alt:"Ultima Jam Midweekjam",fetchPriority:"high",className:`dd-img ${!eg?"dd-active":""}`}),(0,t.jsx)("canvas",{ref:y,width:540,height:720,className:`dd-img ${!eg?"dd-active":""}`}),(0,t.jsx)("div",{className:"dd-photos-layer",style:{opacity:Number((eg?1:M).toFixed(3))},children:w.map((e,a)=>(0,t.jsx)("img",{src:e.image,alt:e.label,className:`dd-img ${eg&&eh===a?"dd-active":""}`},e.key))}),(0,t.jsx)("div",{className:"dd-overlay",style:{background:`rgba(18, 18, 20, ${(.44*C).toFixed(3)})`}}),(0,t.jsxs)("div",{className:`dd-locations ${eg?"dd-visible":""}`,children:[w.map((e,a)=>(0,t.jsxs)("button",{type:"button",className:`dd-loc ${eh===a?"dd-highlighted":""}`,onPointerMove:e=>{"mouse"!==e.pointerType||P.isMobile||z(a)},onPointerLeave:e=>{"mouse"===e.pointerType&&z(null)},onClick:()=>eb(e.key,a),children:[(0,t.jsx)("span",{children:e.label}),"rsvp"===e.key&&(0,t.jsxs)("span",{className:"dd-live-pill",children:[J," ASISTIRÁN"]})]},e.key)),(0,t.jsx)("div",{className:"dd-loc-sub",children:w[eh]?.subtitle}),(0,t.jsx)("div",{className:"dd-loc-hint",children:"Toca una opción para abrir · Desliza para recorrer"})]})]})]})}),(0,t.jsx)("div",{className:`dd-menu-overlay ${G?"is-active":""}`,onClick:()=>U(!1)}),(0,t.jsxs)("aside",{className:`dd-menu-panel ${G?"is-open":""}`,children:[(0,t.jsx)("button",{type:"button",className:"dd-menu-close","aria-label":"Cerrar menú",onClick:()=>U(!1),children:(0,t.jsxs)("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.3",children:[(0,t.jsx)("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),(0,t.jsx)("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})}),(0,t.jsx)("div",{className:"dd-drawer-list",children:w.map((e,a)=>(0,t.jsx)("button",{type:"button",className:"dd-big-menu-item",onClick:()=>eb(e.key,a),children:e.label},e.key))}),(0,t.jsxs)("div",{className:"dd-drawer-footer",children:[(0,t.jsx)("span",{children:"ÚLTIMA JAM DEL 2026 · MIDWEEKJAM"}),(0,t.jsx)("span",{style:{opacity:.55},children:"28 NOV 2026 · 20:00H"})]})]}),(0,t.jsx)("div",{className:`dd-booking-overlay ${H&&"recuerdos"!==H?"is-open":""}`,onClick:()=>V(null),children:H&&"recuerdos"!==H&&(0,t.jsxs)("div",{className:"dd-booking-modal",role:"dialog","aria-modal":"true",onClick:e=>e.stopPropagation(),children:[(0,t.jsx)("div",{className:"dd-modal-drag-bar"}),(0,t.jsxs)("div",{className:"dd-modal-header",children:[(0,t.jsxs)("p",{className:"dd-modal-title",children:["ubicacion"===H&&"CUÁNDO Y DÓNDE","traje"===H&&"TRAJE · PARA COMPARTIR","rsvp"===H&&"CONFIRMAR ASISTENCIA","calendario"===H&&"AGREGAR A CALENDARIO","compartir"===H&&"COMPARTIR INVITACIÓN","ig_story"===H&&"HISTORIA PARA INSTAGRAM"]}),(0,t.jsx)("button",{type:"button",className:"dd-modal-close-btn","aria-label":"Cerrar",onClick:()=>V(null),children:(0,t.jsxs)("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,t.jsx)("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),(0,t.jsx)("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})})]}),"ubicacion"===H&&(0,t.jsxs)("div",{className:"dd-modal-body",children:[(0,t.jsx)("p",{className:"dd-modal-intro",children:"28 de Noviembre de 2026 · 20:00 hrs"}),(0,t.jsxs)("div",{className:"dd-info-card",children:[(0,t.jsxs)("div",{className:"dd-info-row",children:[(0,t.jsx)("span",{className:"dd-info-label",children:"Lugar"}),(0,t.jsx)("span",{className:"dd-info-val",children:d})]}),(0,t.jsxs)("div",{className:"dd-info-row",children:[(0,t.jsx)("span",{className:"dd-info-label",children:"Fecha"}),(0,t.jsx)("span",{className:"dd-info-val",children:l})]}),(0,t.jsxs)("div",{className:"dd-info-row",children:[(0,t.jsx)("span",{className:"dd-info-label",children:"Hora"}),(0,t.jsx)("span",{className:"dd-info-val",children:c})]})]}),(0,t.jsx)("div",{className:"dd-venue-list",children:(0,t.jsxs)("a",{href:p,target:"_blank",rel:"noopener noreferrer",className:"dd-venue-btn",children:[(0,t.jsx)("span",{children:"VER UBICACIÓN EN GOOGLE MAPS"}),(0,t.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:(0,t.jsx)("polyline",{points:"9 18 15 12 9 6"})})]})})]}),"traje"===H&&(0,t.jsxs)("div",{className:"dd-minimal-editorial",children:[(0,t.jsx)("span",{className:"dd-minimal-badge",children:m}),(0,t.jsx)("p",{className:"dd-minimal-quote",children:x})]}),"rsvp"===H&&(0,t.jsxs)("div",{className:"dd-modal-body",children:[(0,t.jsx)("p",{className:"dd-modal-intro",children:u}),(0,t.jsxs)("div",{className:"dd-rsvp-counter-box",children:[(0,t.jsxs)("span",{className:"dd-rsvp-live-tag",children:[(0,t.jsx)("span",{className:"dd-rsvp-live-dot"}),"EN TIEMPO REAL"]}),(0,t.jsx)("div",{className:`dd-rsvp-number ${K?"is-pulsing":""}`,children:J}),(0,t.jsx)("span",{className:"dd-rsvp-sublabel",children:"PERSONAS CONFIRMADAS PARA LA JAM"})]}),(0,t.jsx)("button",{type:"button",onClick:em,disabled:_||F,"aria-disabled":_||F,className:"dd-submit-btn",style:F?{opacity:.55,cursor:"default"}:void 0,children:F?"✓ YA CONFIRMASTE TU ASISTENCIA":"ASISTIRÉ (+1)"}),F&&(0,t.jsx)("p",{className:"dd-modal-intro",style:{fontSize:"11px"},children:"Solo se puede confirmar una vez por dispositivo"})]}),"calendario"===H&&(0,t.jsxs)("div",{className:"dd-modal-body",children:[(0,t.jsxs)("p",{className:"dd-modal-intro",children:["GUARDA LA FECHA Y HORA (",c,") EN TU CALENDARIO"]}),(0,t.jsxs)("div",{className:"dd-info-card",children:[(0,t.jsxs)("div",{className:"dd-info-row",children:[(0,t.jsx)("span",{className:"dd-info-label",children:"Evento"}),(0,t.jsx)("span",{className:"dd-info-val",children:i})]}),(0,t.jsxs)("div",{className:"dd-info-row",children:[(0,t.jsx)("span",{className:"dd-info-label",children:"Lugar"}),(0,t.jsx)("span",{className:"dd-info-val",children:d})]}),(0,t.jsxs)("div",{className:"dd-info-row",children:[(0,t.jsx)("span",{className:"dd-info-label",children:"Hora"}),(0,t.jsx)("span",{className:"dd-info-val",children:c})]})]}),(0,t.jsx)("a",{href:ev,target:"_blank",rel:"noopener noreferrer",className:"dd-submit-btn",children:"AGREGAR A GOOGLE CALENDAR"}),(0,t.jsx)("button",{type:"button",onClick:()=>{let e=new Blob([`BEGIN:VCALENDAR\r
VERSION:2.0\r
PRODID:-//MIDWEEKJAM//ULTIMA JAM//ES\r
CALSCALE:GREGORIAN\r
METHOD:PUBLISH\r
BEGIN:VEVENT\r
UID:ultimajam-midweekjam-2026@midweekjam.local\r
DTSTAMP:${o}\r
DTSTART:${o}\r
DTEND:${s}\r
SUMMARY:${i}\r
DESCRIPTION:${n}\r
LOCATION:${r}\r
END:VEVENT\r
END:VCALENDAR`],{type:"text/calendar;charset=utf-8"}),t=URL.createObjectURL(e),a=document.createElement("a");a.href=t,a.setAttribute("download","ultima-jam-midweekjam.ics"),document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(t)},className:"dd-outline-btn",children:"GUARDAR EN CALENDARIO DEL TELÉFONO (.ICS)"})]}),"compartir"===H&&(0,t.jsxs)("div",{className:"dd-modal-body",children:[(0,t.jsx)("p",{className:"dd-modal-intro",children:"COMPARTE EL LINK DE LA ULTIMA JAM CON TUS AMIGOS"}),(0,t.jsx)("button",{type:"button",onClick:ew,className:"dd-submit-btn",children:"COMPARTIR INVITACIÓN AHORA"}),(0,t.jsx)("button",{type:"button",onClick:ey,className:"dd-outline-btn",children:Z?"¡LINK COPIADO AL PORTAPAPELES!":"COPIAR LINK DE LA PÁGINA"})]}),"ig_story"===H&&(0,t.jsxs)("div",{className:"dd-modal-body",children:[(0,t.jsx)("p",{className:"dd-modal-intro",children:"DESCARGA EL ARTE OFICIAL (9:16) Y SÚBELO A TUS HISTORIAS DE INSTAGRAM"}),(0,t.jsx)("div",{className:"dd-ig-preview-wrap",children:(0,t.jsx)("img",{src:"/midweekjam/invitacion-ig.jpg",alt:"Invitación oficial ÚLTIMA JAM DEL 2026 para Instagram Stories",className:"dd-ig-canvas",style:{objectFit:"cover"}})}),(0,t.jsx)("button",{type:"button",onClick:ej,disabled:ee,className:"dd-submit-btn",children:ee?"PREPARANDO IMAGEN...":"DESCARGAR IMAGEN PARA IG STORIES"})]})]})}),"recuerdos"===H&&(0,t.jsxs)("div",{ref:ea,className:"dd-cosmos-overlay",onPointerDown:e=>{eo.current=!0,es.current={x:e.clientX,y:e.clientY,ox:er.current.x,oy:er.current.y}},onPointerMove:e=>{if(!eo.current)return;let t=(e.clientX-es.current.x)/ed,a=(e.clientY-es.current.y)/ed;er.current={x:es.current.ox+t,y:es.current.oy+a}},onPointerUp:()=>{eo.current=!1},onPointerCancel:()=>{eo.current=!1},onWheel:e=>{er.current={x:er.current.x-e.deltaX/ed,y:er.current.y-e.deltaY/ed}},children:[(0,t.jsxs)("div",{className:"dd-cosmos-topbar",children:[(0,t.jsxs)("div",{className:"dd-cosmos-brand",children:[(0,t.jsx)("span",{className:"dd-cosmos-brand-title",children:"MIDWEEKJAM · RECUERDOS"}),(0,t.jsx)("span",{className:"dd-cosmos-brand-sub",children:"Arrastra en cualquier dirección · Exploración infinita"})]}),(0,t.jsxs)("button",{type:"button",className:"dd-cosmos-close",onClick:()=>{ep(null),V(null)},children:[(0,t.jsx)("span",{children:"CERRAR GALERÍA"}),(0,t.jsxs)("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,t.jsx)("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),(0,t.jsx)("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})]})]}),(0,t.jsx)("div",{style:{position:"absolute",inset:0,transform:`scale(${ed})`,transformOrigin:"center center",transition:"transform 0.25s ease-out"},children:[-1,0,1].map(e=>[-1,0,1].map(a=>{let i=`${e}-${a}`,n=0===e&&0===a;return(0,t.jsx)("div",{ref:e=>{ei.current[i]=e},style:{position:"absolute",left:0,top:0,width:"2320px",height:"2190px",transform:`translate3d(${-320+(a+1)*2320}px, ${-180+(e+1)*2190}px, 0)`,willChange:"transform"},children:j.map(e=>(0,t.jsxs)("div",{className:"dd-cosmos-card",style:{left:`${e.x}px`,top:`${e.y}px`,width:`${e.w}px`,height:`${e.h}px`},onClick:t=>{t.stopPropagation(),ep(e)},children:[(0,t.jsx)("img",{src:e.thumb,alt:e.title,loading:n?"eager":"lazy",decoding:"async"}),(0,t.jsxs)("div",{className:"dd-cosmos-card-meta",children:[(0,t.jsx)("span",{className:"dd-cosmos-card-title",children:e.title}),(0,t.jsx)("span",{className:"dd-cosmos-card-tag",children:e.tag})]})]},`${i}-${e.id}`))},i)}))}),(0,t.jsxs)("div",{className:"dd-cosmos-bottombar",onPointerDown:e=>e.stopPropagation(),children:[(0,t.jsx)("button",{type:"button",className:"dd-cosmos-zoom-btn","aria-label":"Alejar",onClick:()=>el(e=>Math.max(.55,Number((e-.15).toFixed(2)))),children:"−"}),(0,t.jsxs)("span",{style:{fontSize:"11px",letterSpacing:"0.08em",minWidth:"52px",textAlign:"center"},children:[Math.round(100*ed),"%"]}),(0,t.jsx)("button",{type:"button",className:"dd-cosmos-zoom-btn","aria-label":"Acercar",onClick:()=>el(e=>Math.min(1.45,Number((e+.15).toFixed(2)))),children:"+"})]}),ec&&(0,t.jsxs)("div",{style:{position:"fixed",inset:0,zIndex:550,background:"rgba(10, 10, 11, 0.86)",backdropFilter:"blur(12px)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"24px"},onClick:()=>ep(null),children:[(0,t.jsx)("img",{src:ec.src,alt:ec.title,style:{maxWidth:"min(92vw, 680px)",maxHeight:"74dvh",borderRadius:"8px",objectFit:"contain",boxShadow:"0 24px 70px rgba(0,0,0,0.65)"}}),(0,t.jsxs)("div",{style:{marginTop:"14px",textAlign:"center"},children:[(0,t.jsx)("p",{style:{fontSize:"13px",fontWeight:600,letterSpacing:"0.08em",textTransform:"uppercase"},children:ec.title}),(0,t.jsxs)("p",{style:{fontSize:"11px",opacity:.6,letterSpacing:"0.08em",marginTop:"4px"},children:[ec.tag," · Toca en cualquier lugar para volver al lienzo"]})]})]})]})]})}])}]);