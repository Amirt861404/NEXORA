import { useEffect, useState } from "react";

type StudioTheme = { id: string; name: string; note: string; bg: string; panel: string; accent: string; coral: string; text: string };
const themes: StudioTheme[] = [
  { id:"field", name:"Field Notes", note:"سبز جنگلی · کاغذ عاجی · برنز", bg:"#20251e", panel:"#2a3027", accent:"#b5bd8a", coral:"#c38c65", text:"#f1eadb" },
  { id:"porcelain", name:"Porcelain & Olive", note:"عاجی گرم · زیتونی · مسی", bg:"#eee8da", panel:"#faf6ed", accent:"#6f7950", coral:"#a66f4f", text:"#292d25" },
  { id:"clay", name:"Clay Workshop", note:"خاک رس · زغال · برنج کهنه", bg:"#29231e", panel:"#352b24", accent:"#d1a078", coral:"#b56f54", text:"#f3e8d9" },
  { id:"ink", name:"Ink & Brass", note:"جوهر تیره · برنج مات · کاغذ", bg:"#202322", panel:"#2b302c", accent:"#c2ae7b", coral:"#8d9a78", text:"#eee9dc" }
];

export default function DesignStudio() {
  const [theme, setTheme] = useState("field");
  const [density, setDensity] = useState("balanced");
  const [motion, setMotion] = useState(true);
  const [iconStyle, setIconStyle] = useState("dimensional");
  const [accent, setAccent] = useState("#b5bd8a");
  const [saved, setSaved] = useState(false);
  const active = themes.find(t => t.id === theme) ?? themes[0];

  useEffect(() => {
    try {
      const raw = localStorage.getItem("nexora.design-profile.v1");
      if (raw) {
        const p = JSON.parse(raw) as {theme?:string;density?:string;motion?:boolean;iconStyle?:string;accent?:string};
        if (p.theme && themes.some(t => t.id === p.theme)) setTheme(p.theme);
        if (p.density) setDensity(p.density);
        if (typeof p.motion === "boolean") setMotion(p.motion);
        if (p.iconStyle) setIconStyle(p.iconStyle);
        if (p.accent) setAccent(p.accent);
      }
    } catch { /* Keep safe defaults if local preferences are unavailable. */ }
  }, []);

  useEffect(() => {
    const shell = document.querySelector<HTMLElement>(".shell");
    if (!shell) return;
    shell.style.setProperty("--bg", active.bg);
    shell.style.setProperty("--panel", active.panel);
    shell.style.setProperty("--panel2", active.panel);
    shell.style.setProperty("--text", active.text);
    shell.style.setProperty("--muted", active.id === "porcelain" ? "#777267" : "#b7b09f");
    shell.style.setProperty("--line", active.id === "porcelain" ? "#d9cfbd" : "#45483d");
    shell.style.setProperty("--accent", accent);
    shell.style.setProperty("--coral", active.coral);
    shell.dataset.density = density;
    shell.dataset.iconStyle = iconStyle;
    shell.dataset.motion = String(motion);
  }, [active, accent, density, iconStyle, motion]);

  const save = () => {
    try {
      localStorage.setItem("nexora.design-profile.v1", JSON.stringify({theme,density,motion,iconStyle,accent}));
      setSaved(true);
    } catch { setSaved(false); }
  };

  return <section className="design-studio" dir="rtl">
    <header className="studio-heading">
      <div><div className="eyebrow">NEXORA / DESIGN SYSTEM</div><h1>استودیوی طراحی</h1><p>ظاهر فضای کاری را با کنترل دقیق رنگ، تراکم، آیکون و حرکت تنظیم کن.</p></div>
      <div className="studio-version"><span className="studio-live-dot"/> PERSONAL DESIGN PROFILE <b>01</b></div>
    </header>
    <div className="studio-layout">
      <div className="studio-controls">
        <section className="studio-section">
          <div className="studio-section-head"><div><span>01 / COLOR LANGUAGE</span><h2>زبان بصری و تم</h2></div><i>◒</i></div>
          <div className="theme-options">{themes.map(t=><button key={t.id} className={theme===t.id?"theme-option active":"theme-option"} onClick={()=>{setTheme(t.id);setAccent(t.accent);setSaved(false);}}><span className="theme-swatch" style={{background:t.bg}}><i style={{background:t.accent}}/><b style={{background:t.coral}}/></span><span><strong>{t.name}</strong><small>{t.note}</small></span><em>{theme===t.id?"✓":"＋"}</em></button>)}</div>
          <div className="accent-row"><label>رنگ تأکیدی سفارشی</label><div className="accent-picker"><input aria-label="رنگ تأکیدی" type="color" value={accent} onChange={e=>{setAccent(e.target.value);setSaved(false);}}/><code>{accent.toUpperCase()}</code></div></div>
        </section>
        <section className="studio-section">
          <div className="studio-section-head"><div><span>02 / SPATIAL RHYTHM</span><h2>تراکم و چیدمان</h2></div><i>▤</i></div>
          <div className="studio-choice-row">{[{id:"compact",label:"فشرده",sub:"اطلاعات بیشتر"},{id:"balanced",label:"متعادل",sub:"پیشنهاد نکسورا"},{id:"relaxed",label:"باز و خلوت",sub:"فضای تنفس بیشتر"}].map(x=><button key={x.id} className={density===x.id?"studio-choice active":"studio-choice"} onClick={()=>{setDensity(x.id);setSaved(false);}}><b>{x.label}</b><small>{x.sub}</small><span>{density===x.id?"●":"○"}</span></button>)}</div>
        </section>
        <section className="studio-section">
          <div className="studio-section-head"><div><span>03 / ICONOGRAPHY</span><h2>شخصیت آیکون‌ها</h2></div><i>◇</i></div>
          <div className="studio-choice-row">{[{id:"dimensional",label:"لایه‌دار",sub:"عمق و نور ظریف"},{id:"line",label:"خطی دقیق",sub:"مینیمال و فنی"},{id:"solid",label:"توپر",sub:"واضح و پرکنتراست"}].map(x=><button key={x.id} className={iconStyle===x.id?"studio-choice active":"studio-choice"} onClick={()=>{setIconStyle(x.id);setSaved(false);}}><b>{x.label}</b><small>{x.sub}</small><span>{iconStyle===x.id?"●":"○"}</span></button>)}</div>
        </section>
        <section className="studio-section studio-motion-row"><div><span>04 / MOTION SYSTEM</span><h2>حرکت و انیمیشن</h2><p>حرکت‌های رابط را فعال نگه دار یا برای تجربه آرام‌تر خاموش کن.</p></div><button className={motion?"motion-toggle on":"motion-toggle"} onClick={()=>{setMotion(!motion);setSaved(false);}} aria-pressed={motion}><i/></button></section>
        <div className="studio-save-row"><span role="status">{saved?"پروفایل در این دستگاه ذخیره شد.":"تغییرات فعلاً در پیش‌نمایش هستند."}</span><button onClick={save}>ذخیره پروفایل <b>↗</b></button></div>
      </div>
      <aside className="studio-preview-wrap">
        <div className="preview-topline"><span>LIVE PREVIEW</span><span>LOCAL / 01</span></div>
        <div className={"studio-preview density-"+density} style={{background:active.bg,color:active.text,"--preview-panel":active.panel,"--preview-accent":accent,"--preview-coral":active.coral} as React.CSSProperties}>
          <div className="preview-appbar"><div className="preview-brand"><span className="preview-logo"><i/><b/></span><strong>NEXORA</strong></div><span className="preview-menu">•••</span></div>
          <div className="preview-body"><div className="preview-side"><i/><i/><i/><i/></div><div className="preview-main"><span className="preview-kicker">THE COMMAND ATELIER</span><h3>فضای کاری،<br/><em>با امضای تو.</em></h3><p>یک تجربه منسجم، آرام و دقیق.</p><div className="preview-action">شروع تجربه <b>↗</b></div><div className="preview-cards"><div><span className="preview-glyph glyph-a">✳</span><b>هوشمندی</b><small>کنترل و تمرکز</small></div><div><span className="preview-glyph glyph-b">◈</span><b>طراحی</b><small>جزئیات بصری</small></div><div><span className="preview-glyph glyph-c">⌘</span><b>ابزارها</b><small>فضای یکپارچه</small></div></div></div></div>
          <div className="preview-footer"><span><i/> LOCAL-FIRST</span><span>DESIGNED TO FOCUS</span></div>
        </div>
        <div className="preview-caption"><span>01</span><div><b>پیش‌نمایش زنده رابط</b><small>رنگ و تراکم انتخاب‌شده در همین نمونه دیده می‌شود.</small></div></div>
        <div className="studio-principles"><div><b>01</b><span>هویت ثابت برند</span></div><div><b>02</b><span>شخصی‌سازی برگشت‌پذیر</span></div><div><b>03</b><span>حرکت کم‌مصرف و دسترس‌پذیر</span></div></div>
      </aside>
    </div>
  </section>;
}
