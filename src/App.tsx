import { useMemo, useState } from "react";

type Product = {
  name: string;
  subtitle: string;
  category: string;
  mark: string;
  tone: string;
  status: "planned" | "active";
};

const products: Product[] = [
  { name: "ORVIA", subtitle: "اسناد و نوشتار", category: "بهره‌وری", mark: "O", tone: "coral", status: "planned" },
  { name: "VYRA", subtitle: "ارائه و روایت بصری", category: "بهره‌وری", mark: "V", tone: "lime", status: "planned" },
  { name: "ZENTIQ", subtitle: "صفحات گسترده و داده", category: "داده", mark: "Z", tone: "blue", status: "planned" },
  { name: "PIXORA", subtitle: "تصویر و طراحی", category: "خلاقیت", mark: "P", tone: "pink", status: "planned" },
  { name: "AUDIRA", subtitle: "ضبط و تدوین صدا", category: "رسانه", mark: "A", tone: "orange", status: "planned" },
  { name: "PERVA", subtitle: "مدیریت و ویرایش PDF", category: "بهره‌وری", mark: "P", tone: "violet", status: "planned" }
];

const categories = ["همه", "بهره‌وری", "خلاقیت", "رسانه", "داده"];

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("همه");
  const [dark, setDark] = useState(true);

  const filtered = useMemo(() => products.filter((product) => {
    const matchesCategory = category === "همه" || product.category === category;
    const text = (product.name + " " + product.subtitle).toLocaleLowerCase("fa");
    return matchesCategory && text.includes(query.toLocaleLowerCase("fa"));
  }), [category, query]);

  return (
    <main className={dark ? "shell dark" : "shell light"} dir="rtl">
      <aside className="sidebar">
        <div className="brand-lockup">
          <div className="brand-symbol"><span /><span /><span /></div>
          <div><strong>NEXORA</strong><small>ONE / COMMAND</small></div>
        </div>
        <div className="side-label">فضای کاری</div>
        <button className="nav-item selected"><span className="nav-glyph">⌂</span> خانه <kbd>⌘ 1</kbd></button>
        <button className="nav-item"><span className="nav-glyph">▦</span> همه برنامه‌ها</button>
        <button className="nav-item"><span className="nav-glyph">✳</span> هوش مصنوعی</button>
        <button className="nav-item"><span className="nav-glyph">◈</span> گالری تم‌ها</button>
        <div className="side-spacer" />
        <div className="offline-card"><span className="online-dot" /><div><b>حالت محلی فعال</b><small>بدون نیاز به اینترنت</small></div></div>
        <button className="nav-item"><span className="nav-glyph">⚙</span> تنظیمات</button>
        <div className="sidebar-foot">NEXORA / PREVIEW 0.1</div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div className="breadcrumb">NEXORA <span>/</span> فضای کاری</div>
          <div className="top-actions">
            <span className="local-pill"><i /> آفلاین</span>
            <button className="icon-button" aria-label="تغییر پوسته" onClick={() => setDark(!dark)}>{dark ? "☼" : "☾"}</button>
            <div className="avatar">N</div>
          </div>
        </header>

        <div className="content">
          <section className="welcome">
            <div className="welcome-copy">
              <div className="eyebrow"><span /> YOUR DIGITAL SPACE</div>
              <h1>همه‌چیز از اینجا<br /><em>شروع می‌شود.</em></h1>
              <p>به فضای کاری نکسورا خوش آمدی. ابزارهایت را پیدا کن، ایده‌هایت را بساز و مسیر خودت را ادامه بده.</p>
              <div className="welcome-meta"><span className="meta-mark">✳</span> یک اکوسیستم، انتخاب‌های بی‌نهایت <b>—</b> ساخته‌شده برای تو</div>
            </div>
            <div className="orbital-art" aria-hidden="true">
              <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
              <div className="core-shape"><span>N</span></div><i className="satellite sat-one" /><i className="satellite sat-two" /><i className="satellite sat-three" />
              <div className="art-caption">EXPLORE / CREATE / EVOLVE</div>
            </div>
            <div className="hero-index">01 <span>/ 04</span></div>
          </section>

          <section className="section-head">
            <div><div className="eyebrow">YOUR TOOLKIT</div><h2>برنامه‌های تو</h2></div>
            <span className="count-label">{products.length.toString().padStart(2, "0")} محصول در پیش‌نمایش</span>
          </section>

          <div className="toolbar">
            <div className="filters">{categories.map((item) => <button key={item} className={category === item ? "filter active" : "filter"} onClick={() => setCategory(item)}>{item}</button>)}</div>
            <label className="search"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="جست‌وجوی برنامه..." /></label>
          </div>

          <div className="product-grid">
            {filtered.map((product, index) => (
              <article className="product-card" key={product.name} style={{ animationDelay: index * 45 + "ms" }}>
                <div className="product-top"><div className={"product-mark " + product.tone}>{product.mark}</div><span className="more">···</span></div>
                <div className="product-info"><h3>{product.name}</h3><p>{product.subtitle}</p></div>
                <div className="product-bottom"><span className="status"><i /> در نقشه راه</span><span className="launch-arrow">↗</span></div>
              </article>
            ))}
            {filtered.length === 0 && <div className="empty-state">برنامه‌ای با این مشخصات پیدا نشد.</div>}
          </div>

          <footer className="footer"><span>© NEXORA — ساخته‌شده برای فراتر رفتن</span><span>LOCAL FIRST <b>·</b> PRIVACY BY DESIGN <b>·</b> V 0.1.0</span></footer>
        </div>
      </section>
    </main>
  );
}