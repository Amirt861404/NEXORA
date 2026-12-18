import { useEffect, useMemo, useState } from "react";
import { invoke } from "@tauri-apps/api/core";

type AppCenterData = { catalogVersion: number; products: Array<{ productId: string; displayName: string; status: string; package: null | { version: string } }>; installedProductIds: string[] };

type Product = {
  name: string;
  subtitle: string;
  category: string;
  mark: string;
  tone: string;
  state: "planned" | "preview";
};

const products: Product[] = [
  { name: "ORVIA", subtitle: "اسناد، نوشتن و نشر", category: "بهره‌وری", mark: "O", tone: "coral", state: "planned" },
  { name: "VYRA", subtitle: "ارائه و روایت بصری", category: "بهره‌وری", mark: "V", tone: "lime", state: "planned" },
  { name: "ZENTIQ", subtitle: "صفحات گسترده و تحلیل داده", category: "داده", mark: "Z", tone: "blue", state: "planned" },
  { name: "PIXORA", subtitle: "ویرایش تصویر و طراحی", category: "خلاقیت", mark: "P", tone: "pink", state: "planned" },
  { name: "AUDIRA", subtitle: "ضبط و تدوین صدا", category: "رسانه", mark: "A", tone: "orange", state: "planned" },
  { name: "PERVA", subtitle: "مدیریت و ویرایش PDF", category: "بهره‌وری", mark: "P", tone: "violet", state: "planned" }
];

const categories = ["همه", "بهره‌وری", "خلاقیت", "رسانه", "داده"];
const quickLinks = [
  { title: "همه برنامه‌ها", detail: "مرور محصولات اکوسیستم", icon: "▦", tone: "plum" },
  { title: "NEXORA INTELLIGENCE", detail: "مرکز هوش مصنوعی محلی", icon: "✳", tone: "green" },
  { title: "فضای کاری من", detail: "پروژه‌ها و فعالیت‌ها", icon: "◫", tone: "amber" },
  { title: "شخصی‌سازی", detail: "تم، ظاهر و دسترس‌پذیری", icon: "◈", tone: "blue" }
];

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("همه");
  const [dark, setDark] = useState(true);
  const [activeNav, setActiveNav] = useState("خانه");
  const [notice, setNotice] = useState("");
  const [edition, setEdition] = useState<"modular" | "complete">("modular");
  const [appCenterData, setAppCenterData] = useState<AppCenterData | null>(null);
  const [registryError, setRegistryError] = useState("");

  useEffect(() => {
    invoke<AppCenterData>("get_app_center_data")
      .then(setAppCenterData)
      .catch(() => setRegistryError("رجیستری محلی فقط در نسخه دسکتاپ قابل دسترسی است."));
  }, []);

  const filtered = useMemo(() => products.filter((product) => {
    const matchesCategory = category === "همه" || product.category === category;
    const text = (product.name + " " + product.subtitle).toLocaleLowerCase("fa");
    return matchesCategory && text.includes(query.toLocaleLowerCase("fa"));
  }), [category, query]);

  const goToProducts = () => {
    setActiveNav("برنامه‌ها");
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className={dark ? "shell dark" : "shell light"} dir="rtl">
      <aside className="sidebar">
        <button className="brand-lockup" onClick={() => { setActiveNav("خانه"); window.scrollTo({ top: 0, behavior: "smooth" }); }} aria-label="بازگشت به خانه">
          <div className="brand-symbol"><span /><span /><span /></div>
          <div><strong>NEXORA</strong><small>ONE / COMMAND</small></div>
        </button>
        <div className="side-label">فضای کاری</div>
        {[
          ["خانه", "⌂"], ["مرکز برنامه‌ها", "▦"], ["هوش مصنوعی", "✳"], ["گالری تم‌ها", "◈"]
        ].map(([label, glyph]) => (
          <button key={label} className={activeNav === label ? "nav-item selected" : "nav-item"} onClick={() => label === "مرکز برنامه‌ها" ? (setActiveNav(label), setNotice("")) : (setActiveNav(label), setNotice(label === "خانه" ? "" : "این بخش در نقشه راه NEXORA قرار دارد."))}>
            <span className="nav-glyph">{glyph}</span>{label}
            {label === "خانه" && <kbd>⌘ 1</kbd>}
          </button>
        ))}
        <div className="side-spacer" />
        <div className="offline-card"><span className="online-dot" /><div><b>آماده برای کار محلی</b><small>هسته لانچر بدون حساب اجباری</small></div></div>
        <button className="nav-item" onClick={() => setNotice("تنظیمات کامل در مرحله بعد اضافه می‌شود.")}><span className="nav-glyph">⚙</span>تنظیمات</button>
        <div className="sidebar-foot">NEXORA / PREVIEW 0.2</div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div className="breadcrumb">NEXORA <span>/</span> فضای کاری</div>
          <div className="top-actions">
            <span className="local-pill"><i /> محلی</span>
            <button className="icon-button" aria-label="تغییر پوسته" onClick={() => setDark(!dark)}>{dark ? "☼" : "☾"}</button>
            <div className="avatar">N</div>
          </div>
        </header>

        <div className="content">
          {activeNav === "مرکز برنامه‌ها" ? (
            <section className="app-center-page">
              <div className="app-center-heading">
                <div><div className="eyebrow">NEXORA APP CENTER</div><h1>مرکز برنامه‌ها</h1><p>برنامه‌های نکسورا را ببین، نسخه نصب موردنظرت را انتخاب کن و مجموعه خودت را بساز.</p></div>
                <div className="app-center-stamp">N / STORE<br/><span>LOCAL-FIRST</span></div>
              </div>
              <div className="edition-heading"><div><div className="eyebrow">CHOOSE YOUR EXPERIENCE</div><h2>نسخه مرکز فرماندهی</h2></div><span className="count-label">این انتخاب، پروفایل نصب را مشخص می‌کند</span></div>
              <div className="edition-grid">
                <button className={edition === "modular" ? "edition-card chosen" : "edition-card"} onClick={() => setEdition("modular")}>
                  <span className="edition-radio">{edition === "modular" ? "●" : "○"}</span><span className="edition-tag">FLEXIBLE SETUP</span><h3>Modular Edition</h3><p>خود NEXORA ONE و اجزای ضروری نصب می‌شوند؛ برنامه‌ها را هر زمان جداگانه انتخاب می‌کنی.</p><b>نصب انتخابی برنامه‌ها</b>
                </button>
                <button className={edition === "complete" ? "edition-card chosen" : "edition-card"} onClick={() => setEdition("complete")}>
                  <span className="edition-radio">{edition === "complete" ? "●" : "○"}</span><span className="edition-tag">FULL EXPERIENCE</span><h3>Complete Edition</h3><p>برای دریافت مجموعه کامل برنامه‌های سازگار نکسورا در یک فرایند نصب واحد.</p><b>مجموعه کامل محصولات</b>
                </button>
              </div>
              <div className="catalog-heading"><div><div className="eyebrow">EXPLORE PRODUCTS</div><h2>کاتالوگ برنامه‌ها</h2></div><span className="catalog-state"><i/> کاتالوگ نمایشی · بسته‌ها هنوز منتشر نشده‌اند</span></div>
              <div className="registry-status" role="status">{appCenterData ? `رجیستری محلی آماده است · ${appCenterData.installedProductIds.length} برنامه ثبت‌شده · کاتالوگ ${appCenterData.catalogVersion}` : registryError || "در حال خواندن رجیستری محلی..."}</div>
              <div className="catalog-grid">
                {products.map((product) => <article className="catalog-card" key={product.name}><div className="catalog-card-top"><div className={"product-mark " + product.tone}>{product.mark}</div><span className="catalog-category">{product.category}</span></div><h3>{product.name}</h3><p>{product.subtitle}</p><div className="catalog-card-bottom"><span className="package-unavailable">{appCenterData?.installedProductIds.includes(product.name.toLowerCase()) ? "نصب‌شده" : appCenterData?.products.find((entry) => entry.productId === product.name.toLowerCase())?.package ? "بسته آماده نصب" : "بسته نصب منتشر نشده"}</span><button className={appCenterData?.installedProductIds.includes(product.name.toLowerCase()) ? "registry-action" : ""} disabled={!appCenterData?.installedProductIds.includes(product.name.toLowerCase()) && !appCenterData?.products.find((entry) => entry.productId === product.name.toLowerCase())?.package} onClick={() => { const id = product.name.toLowerCase(); const action = appCenterData?.installedProductIds.includes(id) ? "uninstall_product" : "install_product"; invoke<string>(action, { productId: id }).then(() => invoke<AppCenterData>("get_app_center_data")).then(setAppCenterData).catch((error: unknown) => setRegistryError(String(error))); }}>{appCenterData?.installedProductIds.includes(product.name.toLowerCase()) ? "حذف نصب" : appCenterData?.products.find((entry) => entry.productId === product.name.toLowerCase())?.package ? "نصب" : "به‌زودی"}</button></div></article>)}
              </div>
              <div className="distribution-note"><b>چرا هنوز نصب فعال نیست؟</b><span>برای نصب واقعی، هر محصول به بسته مستقل، نسخه سازگار و فایل انتشار معتبر نیاز دارد. این بخش اکنون رابط اولیه و انتخاب Edition را نشان می‌دهد؛ دانلود و نصب خودکار هنوز پیاده‌سازی نشده است.</span></div>
            </section>
          ) : <>
          <section className="welcome">
            <div className="welcome-copy">
              <div className="eyebrow"><span /> THE NEXT SPACE IS YOURS</div>
              <h1>مرزها را کنار بزن.<br /><em>از اینجا آغاز کن.</em></h1>
              <p>مرکز فرماندهی اکوسیستم نکسورا؛ جایی برای دسترسی به ابزارها، ساختن ایده‌ها و شکل‌دادن به جریان کار خودت.</p>
              <div className="welcome-actions">
                <button className="primary-action" onClick={goToProducts}>کاوش برنامه‌ها <span>↗</span></button>
                <span className="welcome-meta">یک فضای کاری، انتخاب‌های بی‌نهایت</span>
              </div>
            </div>
            <div className="orbital-art" aria-hidden="true">
              <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
              <div className="core-shape"><span>N</span></div><i className="satellite sat-one" /><i className="satellite sat-two" /><i className="satellite sat-three" />
              <div className="art-caption">EXPLORE / CREATE / EVOLVE</div>
            </div>
            <div className="hero-index">N° 01 <span>/ NEXORA ONE</span></div>
          </section>

          {notice && <div className="notice" role="status"><span>{notice}</span><button onClick={() => setNotice("")}>×</button></div>}

          <section className="quick-section">
            <div className="section-head"><div><div className="eyebrow">YOUR CONTROL CENTER</div><h2>دسترسی سریع</h2></div><span className="count-label">فضای تو، با ریتم تو</span></div>
            <div className="quick-grid">
              {quickLinks.map((item) => <button className="quick-card" key={item.title} onClick={() => item.title === "همه برنامه‌ها" ? (setActiveNav("مرکز برنامه‌ها"), setNotice("")) : setNotice("این بخش در نسخه‌های بعدی فعال می‌شود.")}>
                <span className={"quick-icon " + item.tone}>{item.icon}</span><span className="quick-copy"><b>{item.title}</b><small>{item.detail}</small></span><span className="quick-arrow">↗</span>
              </button>)}
            </div>
          </section>

          <section id="products" className="products-section">
            <div className="section-head"><div><div className="eyebrow">THE NEXORA ECOSYSTEM</div><h2>برنامه‌های اکوسیستم</h2></div><span className="count-label">{filtered.length.toString().padStart(2, "0")} از {products.length.toString().padStart(2, "0")} مورد نمایشی</span></div>
            <div className="toolbar">
              <div className="filters">{categories.map((item) => <button key={item} className={category === item ? "filter active" : "filter"} onClick={() => setCategory(item)}>{item}</button>)}</div>
              <label className="search"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="جست‌وجوی برنامه..." aria-label="جست‌وجوی برنامه‌ها" /></label>
            </div>
            <div className="product-grid">
              {filtered.map((product, index) => (
                <article className="product-card" key={product.name} style={{ animationDelay: index * 45 + "ms" }}>
                  <div className="product-top"><div className={"product-mark " + product.tone}>{product.mark}</div><span className="product-code">N / {String(index + 1).padStart(2, "0")}</span></div>
                  <div className="product-info"><h3>{product.name}</h3><p>{product.subtitle}</p></div>
                  <div className="product-bottom"><span className="status"><i /> در نقشه راه</span><span className="launch-arrow">↗</span></div>
                </article>
              ))}
              {filtered.length === 0 && <div className="empty-state">برنامه‌ای با این مشخصات پیدا نشد.</div>}
            </div>
          </section>

          <section className="bottom-grid">
            <article className="feature-panel">
              <div className="panel-kicker">BUILT AROUND YOU</div><div className="feature-symbol">✳</div>
              <h3>فضای دیجیتال،<br /><em>با انتخاب تو.</em></h3>
              <p>نکسورا با رویکرد محلی و حریم خصوصی‌محور طراحی می‌شود؛ کنترل تجربه همیشه دست توست.</p>
            </article>
            <article className="updates-panel">
              <div className="panel-heading"><div><div className="eyebrow">WHAT'S NEXT</div><h3>در مسیر ساخت</h3></div><span className="update-mark">↗</span></div>
              <div className="update-row"><span className="update-number">01</span><div><b>تکمیل تجربه دسکتاپ</b><small>بهبود تعامل‌ها و واکنش‌گرایی</small></div><i /></div>
              <div className="update-row"><span className="update-number">02</span><div><b>هسته NEXORA CORE</b><small>پایه یکپارچگی محصولات</small></div><i /></div>
              <div className="update-row"><span className="update-number">03</span><div><b>هوش مصنوعی محلی</b><small>بررسی مدل‌ها و سخت‌افزار</small></div><i /></div>
            </article>
          </section>

          <footer className="footer"><span>© NEXORA — ساخته‌شده برای فراتر رفتن</span><span>LOCAL FIRST <b>·</b> PRIVACY BY DESIGN <b>·</b> V 0.2.0</span></footer>
          </>}
        </div>
      </section>
    </main>
  );
}
