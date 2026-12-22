import type { ReactNode } from "react";

const glyphs: Record<string, ReactNode> = {
  VYRA: <><path d="M10 39 22 17l9 15 8-11 15 18"/><path d="M10 47h44"/></>,
  ORVIA: <><path d="M12 15h18a7 7 0 0 1 7 7v28a7 7 0 0 0-7-7H12z"/><path d="M52 15H37v35a7 7 0 0 1 7-7h8z"/><path d="M18 24h12M18 31h12"/></>,
  ZENTIQ: <><rect x="12" y="12" width="40" height="40" rx="4"/><path d="M25 12v40M39 12v40M12 25h40M12 39h40"/></>,
  PIXORA: <><circle cx="32" cy="32" r="20"/><circle cx="32" cy="32" r="8"/><path d="m32 12 5 12M52 32l-12 5M32 52l-5-12M12 32l12-5"/></>,
  MOVIX: <><rect x="11" y="15" width="42" height="34" rx="4"/><path d="M21 15v34M43 15v34M11 25h10M43 25h10M11 39h10M43 39h10"/><path d="m28 25 12 7-12 7z"/></>,
  QORVA: <><circle cx="15" cy="18" r="5"/><circle cx="49" cy="18" r="5"/><circle cx="32" cy="47" r="5"/><path d="m20 21 9 20M44 21l-9 20M20 18h24"/></>,
  PERVA: <><path d="M17 10h22l10 10v34H17z"/><path d="M39 10v12h10M24 31h18M24 38h18M24 45h12"/></>,
  FYLOR: <><path d="M9 21h18l5 6h23v23H9z"/><path d="M9 21v-6h17l5 6"/><path d="M21 36h22M21 43h15"/></>,
  NOTIVA: <><path d="M17 11h30v42H17z"/><path d="M24 22h16M24 30h16M24 38h11"/><path d="m37 46 5 5 9-11"/></>,
  SCANO: <><path d="M14 24V14h10M40 14h10v10M50 40v10H40M24 50H14V40"/><path d="M20 32h24M24 26h16M24 38h16"/></>,
  SNAPIO: <><path d="M11 21h9l4-6h16l4 6h9v29H11z"/><circle cx="32" cy="35" r="9"/><path d="m27 35 4 4 7-8"/></>,
  FINORA: <><path d="M13 49V31h9v18M27 49V21h9v28M41 49V12h9v37"/><path d="M10 53h44"/></>,
  VECTRA: <><path d="m32 10 21 42H11z"/><path d="m32 10 0 42M11 52l42-26"/></>,
  AUDIRA: <><path d="M10 29h7l5-12 8 30 7-24 6 13h11"/><path d="M10 48h44"/></>,
  EDUVIA: <><path d="M9 20 32 10l23 10-23 10z"/><path d="M18 26v14c8 8 20 8 28 0V26M55 20v17"/></>,
  MINDORA: <><circle cx="32" cy="32" r="7"/><circle cx="13" cy="15" r="4"/><circle cx="51" cy="15" r="4"/><circle cx="13" cy="49" r="4"/><circle cx="51" cy="49" r="4"/><path d="m27 27-11-9m21 9 11-9m-21 15-11 9m21-9 11 9"/></>,
  FORMIA: <><rect x="13" y="10" width="38" height="44" rx="5"/><path d="M22 22h20M22 31h4m7 0h9M22 41h4m7 0h9"/></>,
  ARCHIVA: <><path d="M10 19h44v10H10zM14 29h36v25H14z"/><path d="M24 37h16M24 44h16M20 14h24"/></>,
  VAULTA: <><rect x="13" y="27" width="38" height="27" rx="5"/><path d="M21 27v-8a11 11 0 0 1 22 0v8M32 37v8"/></>,
  LINGORA: <><path d="M12 15h40M32 15v8M19 23c4 13 13 21 26 25M45 23c-4 13-13 21-26 25"/><path d="M14 53h36"/></>,
  CLIPORA: <><path d="M22 19v-5h20v5"/><path d="M19 19h26v34H19z"/><path d="m25 35 5 5 10-12"/></>,
  MODORA: <><path d="m32 10 18 10v22L32 52 14 42V20z"/><path d="m14 20 18 11 18-11M32 31v21"/></>,
  DATIVO: <><ellipse cx="32" cy="16" rx="19" ry="7"/><path d="M13 16v30c0 4 9 8 19 8s19-4 19-8V16M13 31c0 4 9 8 19 8s19-4 19-8"/></>,
  MAILORA: <><rect x="10" y="17" width="44" height="31" rx="4"/><path d="m12 20 20 16 20-16"/></>,
  MEETRA: <><circle cx="24" cy="23" r="8"/><circle cx="43" cy="26" r="6"/><path d="M9 51c1-10 7-15 15-15s14 5 15 15M38 39c8-2 14 2 16 10"/></>,
  TIMORA: <><circle cx="32" cy="33" r="21"/><path d="M32 19v15l11 7M24 8h16"/></>,
  "NEXORA CRM": <><circle cx="32" cy="18" r="7"/><circle cx="15" cy="44" r="6"/><circle cx="49" cy="44" r="6"/><path d="M28 25 19 38m17-13 9 13M21 44h22"/></>,
  "NEXORA ERP": <><rect x="10" y="10" width="17" height="17" rx="3"/><rect x="37" y="10" width="17" height="17" rx="3"/><rect x="10" y="37" width="17" height="17" rx="3"/><rect x="37" y="37" width="17" height="17" rx="3"/><path d="M27 18h10M18 27v10M46 27v10M27 46h10"/></>,
  "NEXORA SHIELD": <><path d="M32 9 50 16v14c0 12-8 20-18 25-10-5-18-13-18-25V16z"/><path d="m23 32 6 6 12-14"/></>,
  "NEXORA BACKUP": <><path d="M17 23a18 18 0 0 1 31-5l4 5"/><path d="M52 14v9H43M47 41a18 18 0 0 1-31 5l-4-5"/><path d="M12 50v-9h9"/></>,
  "NEXORA SYSTEM": <><circle cx="32" cy="32" r="9"/><path d="M32 9v8m0 30v8M9 32h8m30 0h8M16 16l6 6m20 20 6 6m0-32-6 6m-20 20-6 6"/></>,
  "NEXORA RESEARCH": <><circle cx="27" cy="27" r="15"/><path d="m38 38 13 13M19 27h16M27 19v16"/></>,
  "NEXORA BROWSER": <><circle cx="32" cy="32" r="22"/><path d="M10 32h44M32 10c13 13 13 31 0 44M32 10c-13 13-13 31 0 44"/></>,
  "NEXORA CODE": <><path d="m23 19-14 13 14 13M41 19l14 13-14 13M36 13 28 51"/></>,
  "NEXORA WEB": <><rect x="9" y="12" width="46" height="39" rx="4"/><path d="M9 22h46M18 17h1m6 0h1m6 0h1M20 32h24M20 39h17"/></>,
  "NEXORA LIBRARY": <><path d="M13 14h10v38H13zM27 11h10v41H27zM41 17h10v35H41z"/><path d="M16 21h4m10-3h4m10 5h4"/></>,
  "NEXORA FORGE": <><path d="M13 48 32 12l19 36z"/><path d="m22 31 20 0M18 40h28"/></>,
  "NEXORA APIORA": <><path d="M10 20h15l7 12-7 12H10M54 20H39l-7 12 7 12h15"/><circle cx="32" cy="32" r="4"/></>,
  "NEXORA TESTORA": <><path d="m13 33 12 12 26-28"/><path d="M32 10a22 22 0 1 0 22 22"/></>,
  "NEXORA TRACE": <><path d="M10 44h10l7-25 9 32 7-20h11"/><circle cx="27" cy="19" r="3"/></>,
  "NEXORA DEPLOYA": <><path d="M32 52V19M20 31l12-12 12 12"/><path d="M13 44v9h38v-9"/></>,
  "NEXORA CONTAINRA": <><path d="m32 10 19 11v22L32 54 13 43V21z"/><path d="m13 21 19 11 19-11M32 32v22M22 16l19 11"/></>,
  "NEXORA TERMINA": <><rect x="9" y="13" width="46" height="38" rx="5"/><path d="m19 25 9 7-9 7M33 40h12"/></>,
  "NEXORA DOCORA": <><path d="M16 10h23l10 10v34H16z"/><path d="M39 10v12h10M23 32h18M23 40h18M23 48h11"/></>,
  "NEXORA SECORE": <><path d="M32 9 50 18v12c0 11-8 19-18 25-10-6-18-14-18-25V18z"/><path d="M23 32h18M32 23v18"/></>,
  "NEXORA OBSERVA": <><path d="M7 32s9-16 25-16 25 16 25 16-9 16-25 16S7 32 7 32z"/><circle cx="32" cy="32" r="7"/></>,
  "NEXORA BUILDA": <><path d="M12 12h40v40H12z"/><path d="M32 12v40M12 32h40M22 22h0m20 20h0"/></>,
  "NEXORA LINGUA": <><path d="M11 17h25v20H22l-8 8v-8h-3z"/><path d="M28 29h25v20H42l-8 7v-7h-6z"/></>,
  "NEXORA MUSIC": <><path d="M37 12v30a8 8 0 1 1-6-8V19l19-5v23a8 8 0 1 1-6-8V12z"/></>,
  "NEXORA VIDEO": <><rect x="10" y="14" width="44" height="36" rx="5"/><path d="m26 23 16 9-16 9z"/></>,
  UXORA: <><rect x="10" y="11" width="44" height="42" rx="6"/><path d="M18 20h28M18 28h13M18 37h8M35 35l6 6 8-11"/></>,
  ANIMORA: <><circle cx="18" cy="32" r="5"/><circle cx="32" cy="19" r="5"/><circle cx="46" cy="32" r="5"/><circle cx="32" cy="45" r="5"/><path d="m22 28 6-5m8 0 6 5m0 8-6 5m-8 0-6-5"/></>,
  CADORA: <><path d="M10 50 32 11l22 39z"/><path d="M18 39h28M25 27h14M32 11v39"/></>,
  ARTORA: <><path d="M32 10c-13 0-23 9-23 22 0 11 8 20 19 20h5c4 0 6-4 4-7-2-3 0-6 4-6h4c7 0 10-6 8-13-3-10-11-16-21-16z"/><circle cx="20" cy="27" r="2"/><circle cx="30" cy="20" r="2"/><circle cx="41" cy="25" r="2"/></>,
  SCULPTA: <><path d="M32 9c-10 0-17 8-17 18 0 7 4 11 4 17 0 5 5 9 13 9s13-4 13-9c0-6 4-10 4-17 0-10-7-18-17-18z"/><path d="M23 27c3-4 6-5 9-5s6 1 9 5M25 39c4 3 10 3 14 0"/></>
};

export function ProductGlyph({ name, className = "" }: { name: string; className?: string }) {
  const paths = glyphs[name] ?? <><path d="M12 32 32 12l20 20-20 20z"/><circle cx="32" cy="32" r="7"/></>;
  return <svg className={className} viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{paths}</svg>;
}

export function NexoraMark({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <linearGradient id="nexoraPrismA" x1="8" y1="8" x2="55" y2="57" gradientUnits="userSpaceOnUse"><stop stopColor="#F5FFC4"/><stop offset=".5" stopColor="#D9F36B"/><stop offset="1" stopColor="#8FAF39"/></linearGradient>
      <linearGradient id="nexoraPrismB" x1="10" y1="8" x2="47" y2="55" gradientUnits="userSpaceOnUse"><stop stopColor="#FFC4AE"/><stop offset="1" stopColor="#F07860"/></linearGradient>
      <linearGradient id="nexoraPrismC" x1="48" y1="8" x2="15" y2="56" gradientUnits="userSpaceOnUse"><stop stopColor="#D9CCFF"/><stop offset="1" stopColor="#8C76D8"/></linearGradient>
    </defs>
    <path d="M32 3.8 58.2 19v26L32 60.2 5.8 45V19z" fill="#1c2020" stroke="#ffffff" strokeOpacity=".2" strokeWidth="1.2"/>
    <path d="m32 9.5 20.8 12v21L32 54.5 11.2 42.5v-21z" fill="none" stroke="url(#nexoraPrismA)" strokeOpacity=".55" strokeWidth="1.1"/>
    <path d="m32 12 15.7 9.1v18.2L32 48.4l-15.7-9.1V21.1z" fill="url(#nexoraPrismA)"/>
    <path d="m32 12 15.7 9.1L32 30.2l-15.7-9.1z" fill="#F3FFD0"/>
    <path d="m16.3 21.1 15.7 9.1v18.2l-15.7-9.1z" fill="url(#nexoraPrismB)"/>
    <path d="m32 30.2 15.7-9.1v18.2L32 48.4z" fill="url(#nexoraPrismC)"/>
    <path d="m32 30.2 15.7-9.1-4.9 18.2L32 48.4z" fill="#8D78D7" opacity=".4"/>
    <circle cx="51.5" cy="11" r="3.1" fill="#FF806E"/>
    <path d="M8 51.5h13" stroke="#D9F36B" strokeWidth="1.5" strokeLinecap="round" opacity=".65"/>
  </svg>;
}
