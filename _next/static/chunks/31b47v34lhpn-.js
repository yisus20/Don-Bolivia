(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,95085,e=>{"use strict";var t=e.i(43476),i=e.i(71645);let a="CUMPLE",n="CLUB HOUSE CONDOMINIO ALAMEDA",r="28 de Noviembre de 2026",o="17:00 hrs",d="https://maps.app.goo.gl/2Vh1w6huxHY4Bnxc7",s="Una mezcla cool",l="https://open.spotify.com/playlist/7sAs5cVEux8pu0ZlD3yq42?si=zKozzWHARVy75CRWmTcaAQ&utm_source=copy-link&pt=9e5416b3a93c9ec7c3a1e255594edde0&pi=JU0j6UEYSamGg",c="7sAs5cVEux8pu0ZlD3yq42",p="Tranqui, tu presencia es el mejor regalo.",m="Ven como quieras jaja",x="Sábado 28 de Noviembre · 17:00 hrs · Club House Condominio Alameda",h="59169423857",f="Gracias! confirmo mi asistencia!",u="Gracias, no podre asistir en esta ocación",g="Midweekjam",b="https://www.midweekjam.xn--dimems-tta.com",v="IR A MIDWEEKJAM",w=[{key:"ubicacion",label:"UBICACIÓN",subtitle:"Club House Condominio Alameda · 28 Nov · 17:00 hrs",image:"/invitacion/ubicacion.jpg"},{key:"playlist",label:"PLAYLIST",subtitle:"Música: Una mezcla cool · Spotify",image:"https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1920&q=85"},{key:"regalos",label:"MESA DE REGALOS",subtitle:"Tranqui, tu presencia es el mejor regalo",image:"/invitacion/regalos-liminal-rojo.jpg"},{key:"dresscode",label:"DRESS CODE",subtitle:"Ven como quieras jaja",image:"/invitacion/dresscode.jpg"},{key:"rsvp",label:"CONFIRMAR ASISTENCIA",subtitle:"RSVP vía WhatsApp · +591 69423857",image:"/invitacion/rsvp.jpg"},{key:"after",label:"AFTER",subtitle:"Midweekjam",image:"/invitacion/after-jazz.jpg"}];e.s(["BirthdayInvitation",0,function(){let e=(0,i.useRef)(null),y=(0,i.useRef)(null),j=(0,i.useRef)(Array(36).fill(null)),k=(0,i.useRef)(-1),N=(0,i.useRef)(0),E=(0,i.useRef)(0),A=(0,i.useRef)(null),C=(0,i.useRef)(null),[S,R]=(0,i.useState)(0),[M,I]=(0,i.useState)(0),[L,z]=(0,i.useState)(0),[T,O]=(0,i.useState)(null),[D,P]=(0,i.useState)({w:1440,h:900,isMobile:!1}),[B,$]=(0,i.useState)(!1),[H,W]=(0,i.useState)(null);(0,i.useEffect)(()=>{let e=()=>{P({w:window.innerWidth,h:window.innerHeight,isMobile:window.innerWidth<=768})};return e(),window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[]);let U=e=>{let t=y.current;if(!t)return;let i=j.current[e];if(!i||!i.complete||0===i.naturalWidth)for(let t=1;t<36;t++){let a=e-t,n=e+t;if(a>=0&&j.current[a]?.complete&&j.current[a].naturalWidth>0){i=j.current[a];break}if(n<36&&j.current[n]?.complete&&j.current[n].naturalWidth>0){i=j.current[n];break}}if(!i||!i.complete||0===i.naturalWidth)return;(t.width!==i.naturalWidth||t.height!==i.naturalHeight)&&(t.width=i.naturalWidth,t.height=i.naturalHeight);let a=t.getContext("2d");a&&(a.drawImage(i,0,0,t.width,t.height),k.current=e)};(0,i.useEffect)(()=>{let e=!1,t=t=>new Promise(i=>{if(j.current[t])return void i();let a=new Image;a.decoding="async",a.src=`/invitacion/frames/frame_${String(Math.min(35,Math.max(0,t))).padStart(2,"0")}.jpg`,a.onload=()=>{e||(j.current[t]=a,(0===t||-1===k.current)&&U(Math.round(E.current)),i())},a.onerror=()=>i()});(async()=>{if(await t(0),e||(await Promise.all([4,8,12,16,20,24,28,32,35].map(e=>t(e))),e))return;let i=[];for(let e=1;e<36;e++)j.current[e]||i.push(e);await Promise.all(i.map(e=>t(e)))})();let i=0,a=()=>{let e=N.current,t=E.current,n=t+(e-t)*.28;E.current=.05>Math.abs(e-n)?e:n;let r=Math.min(35,Math.max(0,Math.round(E.current)));r!==k.current&&U(r),i=requestAnimationFrame(a)};return i=requestAnimationFrame(a),()=>{e=!0,cancelAnimationFrame(i)}},[]),(0,i.useEffect)(()=>{let t=0,i=()=>{cancelAnimationFrame(t),t=requestAnimationFrame(()=>{if(!e.current)return;let t=e.current.getBoundingClientRect(),i=e.current.offsetHeight-window.innerHeight;if(i<=0)return;let a=Math.min(Math.max(-t.top/i,0),1);O(null);let n=Math.min(Math.max(a/.34,0),1);if(R(n),N.current=35*Math.min(Math.max(a/.32,0),1),null!==A.current)I(1),z(A.current);else if(n>=.96){I(1);let e=Math.min(Math.max((a-.33)/.67,0),.9999);z(Math.min(w.length-1,Math.floor(e*w.length)))}else I(0),z(0)})};return window.addEventListener("scroll",i,{passive:!0,capture:!0}),window.addEventListener("touchmove",i,{passive:!0}),window.addEventListener("resize",i,{passive:!0}),i(),()=>{window.removeEventListener("scroll",i,{capture:!0}),window.removeEventListener("touchmove",i),window.removeEventListener("resize",i),cancelAnimationFrame(t)}},[]),(0,i.useEffect)(()=>{let e=e=>{"Escape"===e.key&&(W(null),$(!1))};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[]);let F=D.isMobile?Math.min(205,Math.round(.54*D.w)):260,Y=D.isMobile?Math.min(290,Math.round(.36*D.h)):370,q=S>=.96,G=D.isMobile||null===T?L:T,V=(t,i)=>{if(A.current=i,C.current&&window.clearTimeout(C.current),C.current=window.setTimeout(()=>{A.current=null},680),O(null),R(1),I(1),z(i),$(!1),W(t),e.current){let t=e.current.getBoundingClientRect().top+window.scrollY,a=e.current.offsetHeight-window.innerHeight;if(a>0){let e=Math.round(t+(.33+.67*((i+.5)/w.length))*a);window.scrollTo({top:e,behavior:"smooth"})}}},_=`https://wa.me/${h}?text=${encodeURIComponent(f)}`,K=`https://wa.me/${h}?text=${encodeURIComponent(u)}`;return(0,t.jsxs)("div",{className:"dd-invitation-root",children:[(0,t.jsx)("style",{children:`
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
          font-size: clamp(3.4rem, 13.5vw, 12.2rem);
          font-weight: 800;
          letter-spacing: -0.045em;
          line-height: 0.84;
          text-transform: uppercase;
          color: #222223;
          white-space: nowrap;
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
          height: 380vh;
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
          padding: 96px 16px;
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
          font-size: clamp(1.45rem, 4.3vw, 3.25rem);
          text-transform: uppercase;
          letter-spacing: -0.02em;
          cursor: pointer;
          padding: 5px 16px;
          line-height: 1.14;
          user-select: none;
          font-weight: 300;
          text-decoration: none;
          display: block;
          background: none;
          border: none;
          transition: opacity 0.32s ease, transform 0.32s ease;
          color: #fefffa;
          opacity: 0.32;
          mix-blend-mode: normal;
          -webkit-tap-highlight-color: transparent;
        }

        .dd-loc:hover,
        .dd-loc.dd-highlighted {
          color: #fefffa;
          opacity: 1;
          mix-blend-mode: difference;
        }

        .dd-loc-sub {
          margin-top: 16px;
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
          gap: 14px;
          margin-top: 20px;
        }

        .dd-big-menu-item {
          font-size: clamp(1.5rem, 2.8vw, 2.35rem);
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

        /* ── EDITORIAL MINIMALIST CENTERED STATEMENT (REGALOS, DRESS CODE, AFTER) ── */
        .dd-minimal-editorial {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #fefffa;
          min-height: 230px;
          padding: 58px 28px max(64px, env(safe-area-inset-bottom, 58px));
          text-align: center;
        }

        .dd-minimal-quote {
          font-size: clamp(1.3rem, 2.5vw, 1.7rem);
          font-weight: 300;
          color: #222223;
          letter-spacing: -0.01em;
          line-height: 1.42;
          max-width: 400px;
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
          transition: opacity 0.15s ease, background 0.15s ease, color 0.15s ease;
          text-align: center;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .dd-submit-btn:hover {
          opacity: 0.88;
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
        }

        .dd-outline-btn:hover {
          background: #222223;
          color: #fefffa;
        }

        .dd-rsvp-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          padding-top: 6px;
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
            height: 450vh;
          }

          .dd-macro-title {
            font-size: clamp(3.15rem, 18.2vw, 5.2rem);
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
            padding: 84px 14px;
            gap: 2px;
          }

          .dd-loc {
            font-size: clamp(1.3rem, 6.2vw, 2.05rem);
            padding: 6px 12px;
            line-height: 1.15;
          }

          .dd-loc-sub {
            margin-top: 12px;
            font-size: 10px;
            letter-spacing: 0.11em;
          }

          .dd-drawer-list {
            gap: 16px;
          }

          .dd-big-menu-item {
            font-size: clamp(1.45rem, 6.5vw, 2rem);
          }

          /* Cajones inferiores tipo Bottom Sheet nativo en celular */
          .dd-booking-overlay {
            align-items: flex-end;
            padding: 0;
          }

          .dd-booking-modal {
            max-width: 100%;
            border-radius: 16px 16px 0 0;
            max-height: 86dvh;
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
            padding: 46px 22px max(54px, env(safe-area-inset-bottom, 48px));
          }

          .dd-rsvp-actions {
            grid-template-columns: 1fr;
            gap: 10px;
          }
        }
      `}),(0,t.jsxs)("section",{className:`dd-navbar ${q?"dd-expanded":""}`,children:[(0,t.jsx)("div",{className:"dd-top-wordmark",children:(0,t.jsx)("h1",{className:"dd-macro-title",children:a})}),(0,t.jsx)("div",{className:"dd-bottom-wordmark",children:(0,t.jsx)("h2",{className:"dd-macro-title",children:"YISUS"})})]}),(0,t.jsx)("div",{className:`dd-top-bar ${q?"is-expanded":""}`,children:(0,t.jsxs)("button",{type:"button",className:"dd-burger","aria-label":"Abrir menú de la invitación",onClick:()=>$(!0),children:[(0,t.jsx)("span",{}),(0,t.jsx)("span",{}),(0,t.jsx)("span",{})]})}),(0,t.jsx)("div",{ref:e,className:"dd-wrapper",children:(0,t.jsxs)("div",{className:"dd-sticky",children:[(0,t.jsxs)("div",{className:"dd-arrow",style:{top:`calc(50% + ${Y/2+(D.isMobile?14:22)}px)`,left:"50%",transform:"translateX(-50%)",opacity:Math.max(0,1-3.2*S)},children:[(0,t.jsx)("svg",{viewBox:"0 0 20 20",fill:"none",stroke:"#222223",strokeWidth:"1.5",children:(0,t.jsx)("path",{d:"M5 8 L10 13 L15 8"})}),(0,t.jsxs)("span",{className:"dd-arrow-text",children:["SCROLL",(0,t.jsx)("br",{}),"DOWN"]})]}),(0,t.jsxs)("div",{className:"dd-image-box",style:{width:q?"100%":`calc(${F}px + (100% - ${F}px) * ${S.toFixed(4)})`,height:q?"100%":`calc(${Y}px + (100% - ${Y}px) * ${S.toFixed(4)})`},children:[(0,t.jsx)("img",{src:"/invitacion/frames/frame_00.jpg",alt:"Cumple Yisus",fetchPriority:"high",className:`dd-img ${!q?"dd-active":""}`}),(0,t.jsx)("canvas",{ref:y,width:461,height:820,className:`dd-img ${!q?"dd-active":""}`}),(0,t.jsx)("div",{className:"dd-photos-layer",style:{opacity:Number((q?1:M).toFixed(3))},children:w.map((e,i)=>(0,t.jsx)("img",{src:e.image,alt:e.label,className:`dd-img ${q&&G===i?"dd-active":""}`},e.key))}),(0,t.jsx)("div",{className:"dd-overlay",style:{background:`rgba(34, 34, 35, ${(.32*S).toFixed(3)})`}}),(0,t.jsxs)("div",{className:`dd-locations ${q?"dd-visible":""}`,children:[w.map((e,i)=>(0,t.jsx)("button",{type:"button",className:`dd-loc ${G===i?"dd-highlighted":""}`,onPointerMove:e=>{"mouse"!==e.pointerType||D.isMobile||O(i)},onPointerLeave:e=>{"mouse"===e.pointerType&&O(null)},onClick:()=>V(e.key,i),children:e.label},e.key)),(0,t.jsx)("div",{className:"dd-loc-sub",children:w[G]?.subtitle}),(0,t.jsx)("div",{className:"dd-loc-hint",children:"Toca una opción para abrir · Desliza para recorrer"})]})]})]})}),(0,t.jsx)("div",{className:`dd-menu-overlay ${B?"is-active":""}`,onClick:()=>$(!1)}),(0,t.jsxs)("aside",{className:`dd-menu-panel ${B?"is-open":""}`,children:[(0,t.jsx)("button",{type:"button",className:"dd-menu-close","aria-label":"Cerrar menú",onClick:()=>$(!1),children:(0,t.jsxs)("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.3",children:[(0,t.jsx)("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),(0,t.jsx)("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})}),(0,t.jsx)("div",{className:"dd-drawer-list",children:w.map((e,i)=>(0,t.jsx)("button",{type:"button",className:"dd-big-menu-item",onClick:()=>V(e.key,i),children:e.label},e.key))}),(0,t.jsxs)("div",{className:"dd-drawer-footer",children:[(0,t.jsxs)("span",{children:["YISUS"," · ",a]}),(0,t.jsx)("span",{style:{opacity:.55},children:"SÁB 28 NOV 2026 · 17:00H"})]})]}),(0,t.jsx)("div",{className:`dd-booking-overlay ${H?"is-open":""}`,onClick:()=>W(null),children:H&&(0,t.jsxs)("div",{className:"dd-booking-modal",role:"dialog","aria-modal":"true",onClick:e=>e.stopPropagation(),children:[(0,t.jsx)("div",{className:"dd-modal-drag-bar"}),(0,t.jsxs)("div",{className:"dd-modal-header",children:[(0,t.jsxs)("p",{className:"dd-modal-title",children:["ubicacion"===H&&"CUÁNDO Y DÓNDE","playlist"===H&&"PLAYLIST DE LA FIESTA","regalos"===H&&"MESA DE REGALOS","dresscode"===H&&"DRESS CODE","rsvp"===H&&"CONFIRMAR ASISTENCIA","after"===H&&"MIDWEEKJAM"]}),(0,t.jsx)("button",{type:"button",className:"dd-modal-close-btn","aria-label":"Cerrar",onClick:()=>W(null),children:(0,t.jsxs)("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,t.jsx)("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),(0,t.jsx)("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})})]}),"ubicacion"===H&&(0,t.jsxs)("div",{className:"dd-modal-body",children:[(0,t.jsx)("p",{className:"dd-modal-intro",children:"Sábado 28 de Noviembre de 2026 · 17:00 hrs"}),(0,t.jsxs)("div",{className:"dd-info-card",children:[(0,t.jsxs)("div",{className:"dd-info-row",children:[(0,t.jsx)("span",{className:"dd-info-label",children:"Lugar"}),(0,t.jsx)("span",{className:"dd-info-val",children:n})]}),(0,t.jsxs)("div",{className:"dd-info-row",children:[(0,t.jsx)("span",{className:"dd-info-label",children:"Fecha"}),(0,t.jsx)("span",{className:"dd-info-val",children:r})]}),(0,t.jsxs)("div",{className:"dd-info-row",children:[(0,t.jsx)("span",{className:"dd-info-label",children:"Hora"}),(0,t.jsx)("span",{className:"dd-info-val",children:o})]})]}),(0,t.jsx)("div",{className:"dd-venue-list",children:(0,t.jsxs)("a",{href:d,target:"_blank",rel:"noopener noreferrer",className:"dd-venue-btn",children:[(0,t.jsx)("span",{children:"VER UBICACIÓN EN GOOGLE MAPS"}),(0,t.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:(0,t.jsx)("polyline",{points:"9 18 15 12 9 6"})})]})})]}),"playlist"===H&&(0,t.jsxs)("div",{className:"dd-modal-body",children:[(0,t.jsxs)("p",{className:"dd-modal-intro",children:["ESTILO: ",s]}),(0,t.jsxs)("div",{className:"dd-info-card",children:[(0,t.jsxs)("div",{className:"dd-info-row",children:[(0,t.jsx)("span",{className:"dd-info-label",children:"Estilo"}),(0,t.jsx)("span",{className:"dd-info-val",children:s})]}),(0,t.jsxs)("div",{className:"dd-info-row",children:[(0,t.jsx)("span",{className:"dd-info-label",children:"Plataforma"}),(0,t.jsx)("span",{className:"dd-info-val",children:"Spotify (Colaborativa)"})]})]}),(0,t.jsx)("div",{style:{borderRadius:"5px",overflow:"hidden",border:"1px solid rgba(34,34,35,0.12)"},children:(0,t.jsx)("iframe",{src:`https://open.spotify.com/embed/playlist/${c}?utm_source=generator&theme=0`,width:"100%",height:"152",frameBorder:"0",allow:"autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture",loading:"lazy",title:"Spotify Playlist"})}),(0,t.jsx)("a",{href:l,target:"_blank",rel:"noopener noreferrer",className:"dd-submit-btn",children:"ABRIR PLAYLIST COLABORATIVA EN SPOTIFY"})]}),"regalos"===H&&(0,t.jsx)("div",{className:"dd-minimal-editorial",children:(0,t.jsx)("p",{className:"dd-minimal-quote",children:p})}),"dresscode"===H&&(0,t.jsx)("div",{className:"dd-minimal-editorial",children:(0,t.jsx)("p",{className:"dd-minimal-quote",children:m})}),"rsvp"===H&&(0,t.jsxs)("div",{className:"dd-modal-body",children:[(0,t.jsx)("p",{className:"dd-modal-intro",children:x}),(0,t.jsxs)("div",{className:"dd-rsvp-actions",children:[(0,t.jsx)("a",{href:_,target:"_blank",rel:"noopener noreferrer",className:"dd-submit-btn",children:"CONFIRMO"}),(0,t.jsx)("a",{href:K,target:"_blank",rel:"noopener noreferrer",className:"dd-outline-btn",children:"NO PODRÉ"})]})]}),"after"===H&&(0,t.jsxs)("div",{className:"dd-modal-body",style:{paddingTop:"28px",paddingBottom:"32px",gap:"22px"},children:[(0,t.jsx)("p",{className:"dd-minimal-quote",children:g}),(0,t.jsx)("a",{href:b,target:"_blank",rel:"noopener noreferrer",className:"dd-submit-btn",children:v})]})]})})]})}])}]);