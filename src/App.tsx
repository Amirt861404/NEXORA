import { useEffect, useMemo, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { NexoraMark, ProductGlyph } from "./ProductGlyph";
import DesignStudio from "./DesignStudio";

type AppCenterData = { catalogVersion: number; products: Array<{ productId: string; displayName: string; description: string; category: string; status: string; package: null | { version: string } }>; installedProductIds: string[] };

type Product = {
  name: string;
  subtitle: string;
  category: string;
  mark: string;
  tone: string;
  state: "planned" | "preview";
};

const products: Product[] = [
  { name: "VYRA", subtitle: "ارائه، اسلاید و روایت بصری", category: "بهره‌وری", mark: "V", tone: "coral", state: "planned" },
  { name: "ORVIA", subtitle: "اسناد، نوشتن، نشر و صفحه‌آرایی", category: "بهره‌وری", mark: "O", tone: "lime", state: "planned" },
  { name: "ZENTIQ", subtitle: "صفحات گسترده و تحلیل داده", category: "داده", mark: "Z", tone: "blue", state: "planned" },
  { name: "PIXORA", subtitle: "ویرایش تصویر و طراحی گرافیک", category: "خلاقیت", mark: "P", tone: "pink", state: "planned" },
  { name: "MOVIX", subtitle: "تدوین ویدئو و موشن‌گرافیک", category: "رسانه", mark: "M", tone: "orange", state: "planned" },
  { name: "QORVA", subtitle: "مدیریت پروژه، دیاگرام و گردش کار", category: "بهره‌وری", mark: "Q", tone: "violet", state: "planned" },
  { name: "PERVA", subtitle: "خواندن، ویرایش و مدیریت PDF", category: "بهره‌وری", mark: "P", tone: "coral", state: "planned" },
  { name: "FYLOR", subtitle: "مدیریت فایل و اسناد", category: "بهره‌وری", mark: "F", tone: "lime", state: "planned" },
  { name: "NOTIVA", subtitle: "یادداشت و مدیریت دانش", category: "بهره‌وری", mark: "N", tone: "blue", state: "planned" },
  { name: "SCANO", subtitle: "اسکن و تشخیص متن OCR", category: "بهره‌وری", mark: "S", tone: "pink", state: "planned" },
  { name: "SNAPIO", subtitle: "اسکرین‌شات و ضبط صفحه", category: "رسانه", mark: "S", tone: "orange", state: "planned" },
  { name: "FINORA", subtitle: "حسابداری و مدیریت مالی", category: "مالی", mark: "F", tone: "violet", state: "planned" },
  { name: "VECTRA", subtitle: "طراحی برداری و لوگو", category: "خلاقیت", mark: "V", tone: "coral", state: "planned" },
  { name: "AUDIRA", subtitle: "ضبط، تدوین و میکس صدا", category: "رسانه", mark: "A", tone: "lime", state: "planned" },
  { name: "EDUVIA", subtitle: "آموزش و محتوای آموزشی", category: "آموزش", mark: "E", tone: "blue", state: "planned" },
  { name: "MINDORA", subtitle: "نقشه ذهنی و ایده‌پردازی", category: "بهره‌وری", mark: "M", tone: "pink", state: "planned" },
  { name: "FORMIA", subtitle: "فرم‌ساز و نظرسنجی", category: "بهره‌وری", mark: "F", tone: "orange", state: "planned" },
  { name: "ARCHIVA", subtitle: "فشرده‌سازی و مدیریت آرشیو", category: "ابزارهای سیستم", mark: "A", tone: "violet", state: "planned" },
  { name: "VAULTA", subtitle: "مدیریت رمزها و اطلاعات محرمانه", category: "امنیت", mark: "V", tone: "coral", state: "planned" },
  { name: "LINGORA", subtitle: "ترجمه و فرهنگ لغت", category: "زبان", mark: "L", tone: "lime", state: "planned" },
  { name: "CLIPORA", subtitle: "مدیریت کلیپ‌بورد", category: "ابزارهای سیستم", mark: "C", tone: "blue", state: "planned" },
  { name: "MODORA", subtitle: "طراحی سه‌بعدی و رندر", category: "خلاقیت", mark: "M", tone: "pink", state: "planned" },
  { name: "DATIVO", subtitle: "مدیریت پایگاه داده", category: "توسعه‌دهندگان", mark: "D", tone: "orange", state: "planned" },
  { name: "MAILORA", subtitle: "ایمیل و تقویم کاری", category: "بهره‌وری", mark: "M", tone: "violet", state: "planned" },
  { name: "MEETRA", subtitle: "جلسات آنلاین و کنفرانس", category: "ارتباطات", mark: "M", tone: "coral", state: "planned" },
  { name: "TIMORA", subtitle: "مدیریت زمان و تمرکز", category: "بهره‌وری", mark: "T", tone: "lime", state: "planned" },
  { name: "NEXORA CRM", subtitle: "مدیریت مشتریان و فروش", category: "کسب‌وکار", mark: "N", tone: "blue", state: "planned" },
  { name: "NEXORA ERP", subtitle: "مدیریت منابع و فرایندهای سازمانی", category: "کسب‌وکار", mark: "N", tone: "pink", state: "planned" },
  { name: "NEXORA SHIELD", subtitle: "امنیت و حفاظت سیستم", category: "امنیت", mark: "N", tone: "orange", state: "planned" },
  { name: "NEXORA BACKUP", subtitle: "پشتیبان‌گیری و بازیابی", category: "ابزارهای سیستم", mark: "N", tone: "violet", state: "planned" },
  { name: "NEXORA SYSTEM", subtitle: "مدیریت و نگهداری سیستم", category: "ابزارهای سیستم", mark: "N", tone: "coral", state: "planned" },
  { name: "NEXORA RESEARCH", subtitle: "پژوهش و مدیریت منابع علمی", category: "آموزش", mark: "N", tone: "lime", state: "planned" },
  { name: "NEXORA BROWSER", subtitle: "مرورگر اینترنت و دستیار وب", category: "اینترنت", mark: "N", tone: "blue", state: "planned" },
  { name: "NEXORA CODE", subtitle: "محیط برنامه‌نویسی و IDE", category: "توسعه‌دهندگان", mark: "N", tone: "pink", state: "planned" },
  { name: "NEXORA WEB", subtitle: "طراحی و ساخت وب‌سایت", category: "توسعه‌دهندگان", mark: "N", tone: "orange", state: "planned" },
  { name: "NEXORA LIBRARY", subtitle: "کتابخانه دیجیتال و مطالعه کتاب", category: "آموزش", mark: "N", tone: "violet", state: "planned" },
  { name: "NEXORA FORGE", subtitle: "Git، مخازن کد و Code Review", category: "توسعه‌دهندگان", mark: "N", tone: "coral", state: "planned" },
  { name: "NEXORA APIORA", subtitle: "طراحی و تست API", category: "توسعه‌دهندگان", mark: "N", tone: "lime", state: "planned" },
  { name: "NEXORA TESTORA", subtitle: "تست نرم‌افزار", category: "توسعه‌دهندگان", mark: "N", tone: "blue", state: "planned" },
  { name: "NEXORA TRACE", subtitle: "دیباگ، پروفایلینگ و تحلیل عملکرد", category: "توسعه‌دهندگان", mark: "N", tone: "pink", state: "planned" },
  { name: "NEXORA DEPLOYA", subtitle: "Build، CI/CD و انتشار", category: "توسعه‌دهندگان", mark: "N", tone: "orange", state: "planned" },
  { name: "NEXORA CONTAINRA", subtitle: "Docker، کانتینرها و Kubernetes", category: "توسعه‌دهندگان", mark: "N", tone: "violet", state: "planned" },
  { name: "NEXORA TERMINA", subtitle: "ترمینال حرفه‌ای و SSH", category: "توسعه‌دهندگان", mark: "N", tone: "coral", state: "planned" },
  { name: "NEXORA DOCORA", subtitle: "مستندسازی کد و API", category: "توسعه‌دهندگان", mark: "N", tone: "lime", state: "planned" },
  { name: "NEXORA SECORE", subtitle: "امنیت کد و اسکن وابستگی‌ها", category: "توسعه‌دهندگان", mark: "N", tone: "blue", state: "planned" },
  { name: "NEXORA OBSERVA", subtitle: "مانیتورینگ، Log، Metrics و Tracing", category: "توسعه‌دهندگان", mark: "N", tone: "pink", state: "planned" },
  { name: "NEXORA BUILDA", subtitle: "ساخت اپلیکیشن با Low-code و No-code", category: "توسعه‌دهندگان", mark: "N", tone: "orange", state: "planned" },
  { name: "NEXORA LINGUA", subtitle: "آموزش زبان از پایه تا پیشرفته", category: "زبان", mark: "N", tone: "violet", state: "planned" },
  { name: "NEXORA MUSIC", subtitle: "پخش و مدیریت کتابخانه موسیقی", category: "رسانه", mark: "N", tone: "coral", state: "planned" },
  { name: "NEXORA VIDEO", subtitle: "پخش و مدیریت کتابخانه ویدئو", category: "رسانه", mark: "N", tone: "lime", state: "planned" } ,
  { name: "UXORA", subtitle: "طراحی رابط و تجربه کاربری، وایرفریم و پروتوتایپ", category: "گرافیک و طراحی", mark: "U", tone: "coral", state: "planned" },
  { name: "ANIMORA", subtitle: "انیمیشن دوبعدی، موشن و ریگینگ", category: "گرافیک و طراحی", mark: "A", tone: "lime", state: "planned" },
  { name: "CADORA", subtitle: "طراحی مهندسی و نقشه‌کشی CAD", category: "مهندسی", mark: "C", tone: "blue", state: "planned" },
  { name: "ARTORA", subtitle: "نقاشی دیجیتال و تصویرسازی", category: "گرافیک و طراحی", mark: "A", tone: "pink", state: "planned" },
  { name: "SCULPTA", subtitle: "مجسمه‌سازی دیجیتال و طراحی شخصیت سه‌بعدی", category: "گرافیک و طراحی", mark: "S", tone: "orange", state: "planned" }
];

const productIdFor = (name: string) => name.toLocaleLowerCase("en").replace(/\s+/g, "-");

const categories = ["همه", "بهره‌وری", "خلاقیت", "رسانه", "داده", "مالی", "آموزش", "ابزارهای سیستم", "امنیت", "زبان", "توسعه‌دهندگان", "ارتباطات", "کسب‌وکار", "اینترنت", "گرافیک و طراحی", "مهندسی"];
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
  const [showFoundingCredits, setShowFoundingCredits] = useState(() => {
    try { return localStorage.getItem("nexora.founding-credits.v1") !== "seen"; }
    catch { return true; }
  });

  const enterNexora = () => {
    try { localStorage.setItem("nexora.founding-credits.v1", "seen"); } catch { /* Continue when storage is unavailable. */ }
    setShowFoundingCredits(false);
  };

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
          <NexoraMark className="brand-symbol" />
          <div><strong>NEXORA</strong><small>ONE / COMMAND</small></div>
        </button>
        <div className="side-label">فضای کاری</div>
        {[
          ["خانه", "⌂"], ["مرکز برنامه‌ها", "▦"], ["هوش مصنوعی", "✳"], ["گالری تم‌ها", "◈"]
        ].map(([label, glyph]) => (
          <button key={label} className={activeNav === label ? "nav-item selected" : "nav-item"} onClick={() => (setActiveNav(label), setNotice(label === "خانه" || label === "مرکز برنامه‌ها" || label === "گالری تم‌ها" ? "" : "این بخش در نقشه راه NEXORA قرار دارد."))}>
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
          {activeNav === "گالری تم‌ها" ? <DesignStudio /> : activeNav === "مرکز برنامه‌ها" ? (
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
              <div className="catalog-heading"><div><div className="eyebrow">EXPLORE PRODUCTS</div><h2>کاتالوگ برنامه‌ها</h2></div><span className="catalog-state"><i/> {products.length.toLocaleString("fa-IR")} محصول ثبت‌شده · انتشار بسته‌ها مرحله‌ای خواهد بود</span></div>
              <div className="registry-status" role="status">{appCenterData ? `رجیستری محلی آماده است · ${appCenterData.installedProductIds.length} برنامه ثبت‌شده · کاتالوگ ${appCenterData.catalogVersion}` : registryError || "در حال خواندن رجیستری محلی..."}</div>
              <div className="catalog-grid">
                {products.map((product) => <article className="catalog-card" key={product.name}><div className="catalog-card-top"><div className={"product-mark " + product.tone}><ProductGlyph name={product.name} /></div><span className="catalog-category">{product.category}</span></div><h3>{product.name}</h3><p>{product.subtitle}</p><div className="catalog-card-bottom"><span className="package-unavailable">{appCenterData?.installedProductIds.includes(productIdFor(product.name)) ? "نصب‌شده" : appCenterData?.products.find((entry) => entry.productId === productIdFor(product.name))?.package ? "بسته آماده نصب" : "بسته نصب منتشر نشده"}</span><button className={appCenterData?.installedProductIds.includes(productIdFor(product.name)) ? "registry-action" : ""} disabled={!appCenterData?.installedProductIds.includes(productIdFor(product.name)) && !appCenterData?.products.find((entry) => entry.productId === productIdFor(product.name))?.package} onClick={() => { const id = productIdFor(product.name); const action = appCenterData?.installedProductIds.includes(id) ? "uninstall_product" : "install_product"; invoke<string>(action, { productId: id }).then(() => invoke<AppCenterData>("get_app_center_data")).then(setAppCenterData).catch((error: unknown) => setRegistryError(String(error))); }}>{appCenterData?.installedProductIds.includes(productIdFor(product.name)) ? "حذف نصب" : appCenterData?.products.find((entry) => entry.productId === productIdFor(product.name))?.package ? "نصب" : "به‌زودی"}</button></div></article>)}
              </div>
              <div className="distribution-note"><b>چرا هنوز نصب فعال نیست؟</b><span>برای نصب واقعی، هر محصول به بسته مستقل، نسخه سازگار و فایل انتشار معتبر نیاز دارد. زیرساخت نصب در NEXORA ONE پیاده‌سازی شده است؛ تا زمانی که بسته واقعی و قابل‌راستی‌آزمایی هر محصول منتشر نشود، دکمه نصب آن غیرفعال می‌ماند.</span></div>
            </section>
          ) : <>
          <section className="welcome creative-hero">
            <div className="hero-copy">
              <div className="hero-kicker"><span className="hero-kicker-line"/><span>THE CREATIVE OPERATING SPACE</span><b>01 / 05</b></div>
              <h1>ایده‌ها را<br/><em>به حرکت</em> درآور.</h1>
              <p>مرکز فرماندهی NEXORA؛ نقطه اتصال ابزارها، پروژه‌ها و جریان‌های کاری تو. یک فضای منعطف برای فکرکردن، ساختن و پیش‌رفتن.</p>
              <div className="welcome-actions">
                <button className="primary-action" onClick={goToProducts}>ورود به جهان برنامه‌ها <span>↗</span></button>
                <button className="hero-secondary" onClick={() => setActiveNav("گالری تم‌ها")}>شخصی‌سازی فضا <span>✳</span></button>
              </div>
              <div className="hero-proof"><span><i/> LOCAL BY DESIGN</span><span>ONE ECOSYSTEM / MANY POSSIBILITIES</span></div>
            </div>
            <div className="hero-artwork" aria-hidden="true">
              <div className="hero-art-grid"/>
              <div className="hero-ring ring-one"/><div className="hero-ring ring-two"/><div className="hero-ring ring-three"/>
              <div className="hero-disc disc-back"/><div className="hero-disc disc-front"/>
              <svg className="hero-emblem" viewBox="0 0 360 360">
                <defs>
                  <linearGradient id="heroLime" x1="60" y1="30" x2="300" y2="330" gradientUnits="userSpaceOnUse"><stop stopColor="#F4FFB9"/><stop offset=".48" stopColor="#D8F36A"/><stop offset="1" stopColor="#8FAF39"/></linearGradient>
                  <linearGradient id="heroCoral" x1="65" y1="50" x2="290" y2="300" gradientUnits="userSpaceOnUse"><stop stopColor="#FFC4AD"/><stop offset="1" stopColor="#F07860"/></linearGradient>
                  <linearGradient id="heroLilac" x1="290" y1="35" x2="80" y2="320" gradientUnits="userSpaceOnUse"><stop stopColor="#D5C7FF"/><stop offset="1" stopColor="#8D78D7"/></linearGradient>
                </defs>
                <path d="M180 28 306 101 306 247 180 320 54 247 54 101Z" fill="none" stroke="#F5F2E8" strokeOpacity=".18" strokeWidth="1.5"/>
                <path d="m180 52 96 55v111l-96 55-96-55V107z" fill="#D8F36A" fillOpacity=".06" stroke="#D8F36A" strokeOpacity=".35"/>
                <path d="m180 72 74 43v86l-74 43-74-43v-86z" fill="url(#heroLime)"/>
                <path d="m180 72 74 43-74 43-74-43z" fill="#F3FFD0"/>
                <path d="m180 158 74-43v86l-74 43z" fill="#A5C54A"/>
                <path d="m106 115 74 43v86l-74-43z" fill="url(#heroCoral)"/>
                <path d="m180 158 74-43-23 89-51 40z" fill="url(#heroLilac)" opacity=".92"/>
                <path d="m180 158 0 86-74-43v-86z" fill="#F07860" opacity=".28"/>
                <circle cx="180" cy="158" r="8" fill="#fff"/>
              </svg>
              <div className="hero-float hero-float-top"><span className="float-spark">✳</span><div><b>CREATE</b><small>از ایده تا اجرا</small></div></div>
              <div className="hero-float hero-float-bottom"><span className="float-wave">⌁</span><div><b>CONNECTED</b><small>یکپارچگی هوشمند</small></div></div>
              <span className="art-coordinate coord-a">47° 22' N</span><span className="art-coordinate coord-b">N / 001</span>
            </div>
            <div className="hero-bottomline"><span>EXPLORE <i>✳</i> CREATE <i>✳</i> EVOLVE</span><span>NEXORA ONE — COMMAND SPACE</span></div>
          </section>

          {notice && <div className="notice" role="status"><span>{notice}</span><button onClick={() => setNotice("")}>×</button></div>}

          <section className="quick-section creative-quick">
            <div className="section-head"><div><div className="eyebrow">YOUR SPACE / YOUR TOOLS</div><h2>شروع سریع</h2></div><span className="count-label">چهار مسیر برای ادامه‌دادن</span></div>
            <div className="quick-grid">
              {quickLinks.map((item,index) => <button className={"quick-card quick-card-"+index} key={item.title} onClick={() => item.title === "همه برنامه‌ها" ? (setActiveNav("مرکز برنامه‌ها"), setNotice("")) : item.title === "شخصی‌سازی" ? (setActiveNav("گالری تم‌ها"), setNotice("")) : setNotice("این بخش در نسخه‌های بعدی فعال می‌شود.")}>
                <span className={"quick-icon " + item.tone}><span>{item.icon}</span><i/></span><span className="quick-copy"><b>{item.title}</b><small>{item.detail}</small></span><span className="quick-arrow">↗</span><span className="quick-index">0{index+1}</span>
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
                  <div className="product-top"><div className={"product-mark " + product.tone}><ProductGlyph name={product.name} /></div><span className="product-code">N / {String(index + 1).padStart(2, "0")}</span></div>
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

      {showFoundingCredits && (
        <section className="founding-overlay" role="dialog" aria-modal="true" aria-labelledby="founding-title" dir="ltr">
          <div className="founding-panel">
            <div className="founding-brand"><span className="founding-mark"><NexoraMark /></span><span>NEXORA</span></div>
            <p className="founding-kicker">THE PEOPLE & TECHNOLOGY BEHIND NEXORA</p>
            <h1 id="founding-title">یک ایده، یک همکاری، یک آغاز</h1>
            <p className="founding-intro">داستان NEXORA با یک چشم‌انداز انسانی و کمک هوش مصنوعی در مسیر توسعه آغاز شد.</p>
            <div className="founding-credits">
              <article className="founding-credit founding-founder">
                <span className="founding-role">FOUNDER & IDEA CREATOR</span>
                <strong>AMIR</strong>
                <small>بنیان‌گذار و ایده‌پرداز NEXORA</small>
              </article>
              <article className="founding-credit">
                <span className="founding-role">AI DEVELOPMENT ASSISTANT</span>
                <strong>ChatGPT</strong>
                <small>دستیار هوش مصنوعی در طراحی و کدنویسی · OpenAI</small>
              </article>
              <article className="founding-credit">
                <span className="founding-role">CODE & BUILD PLATFORM</span>
                <strong>GitHub</strong>
                <small>زیرساخت میزبانی کد و ساخت خودکار برنامه</small>
              </article>
            </div>
            <p className="founding-tagline">HUMAN VISION. AI COLLABORATION. REAL CREATION.</p>
            <button className="founding-enter" onClick={enterNexora}>ورود به NEXORA <span aria-hidden="true">↗</span></button>
            <p className="founding-note">معرفی نقش ابزارها و زیرساخت‌های مورد استفاده؛ بدون ادعای حمایت یا مشارکت رسمی شرکت‌ها.</p>
          </div>
        </section>
      )}
      <style>{`
        .founding-overlay{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;padding:22px;background:rgba(8,10,10,.88);backdrop-filter:blur(14px);animation:foundingFade .35s ease both}
        .founding-panel{width:min(760px,100%);max-height:calc(100vh - 44px);overflow:auto;padding:clamp(24px,5vw,52px);border:1px solid #3a4138;border-radius:18px;background:radial-gradient(ellipse at 50% 0%,#d5f36a12,transparent 45%),#171b1b;color:#f1f0e8;text-align:center;box-shadow:0 30px 100px #0008;animation:foundingRise .45s ease both}
        .founding-brand{display:flex;align-items:center;justify-content:center;gap:12px;font:800 17px Arial,sans-serif;letter-spacing:4px;color:#f1f0e8}
        .founding-mark{width:38px;height:38px;display:grid;place-items:center;background:#d5f36a;color:#171b1b;border-radius:10px;font:800 23px Arial,sans-serif;letter-spacing:0;transform:rotate(-7deg)}
        .founding-kicker{margin:25px 0 9px;color:#d5f36a;font:9px Arial,sans-serif;letter-spacing:2px}
        .founding-panel h1{margin:0;font-size:clamp(23px,4vw,34px);line-height:1.6;letter-spacing:0;color:#f1f0e8}
        .founding-intro{max-width:520px;margin:8px auto 26px;color:#aeb5aa;font-size:12px;line-height:2;direction:rtl}
        .founding-credits{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;text-align:center}
        .founding-credit{min-height:145px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:17px 10px;border:1px solid #343c34;border-radius:11px;background:#202622}
        .founding-founder{border-color:#a7c65a80;background:linear-gradient(150deg,#d5f36a12,#202622 65%)}
        .founding-role{font:8px Arial,sans-serif;letter-spacing:1.1px;color:#a9b39e;line-height:1.5}
        .founding-credit strong{font:700 clamp(17px,3vw,23px) Arial,sans-serif;color:#d5f36a;letter-spacing:.3px}
        .founding-credit small{font-size:10px;line-height:1.8;color:#c0c6bb;direction:rtl}
        .founding-tagline{margin:24px 0 17px;color:#aeb5aa;font:8px Arial,sans-serif;letter-spacing:1.8px}
        .founding-enter{min-width:190px;padding:12px 19px;border:0;border-radius:7px;background:#d5f36a;color:#1c2415;font-weight:800;font-size:12px;cursor:pointer;transition:transform .2s,filter .2s}
        .founding-enter:hover{transform:translateY(-2px);filter:brightness(1.06)}
        .founding-enter span{padding-left:12px}
        .founding-note{margin:16px 0 0;color:#7f897e;font-size:9px;line-height:1.8;direction:rtl}
        @keyframes foundingFade{from{opacity:0}to{opacity:1}}
        @keyframes foundingRise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        @media(max-width:620px){.founding-credits{grid-template-columns:1fr}.founding-credit{min-height:105px}.founding-panel{padding:24px 18px}.founding-kicker{font-size:8px}}
        @media(prefers-reduced-motion:reduce){.founding-overlay,.founding-panel{animation:none}}
      `}</style>
    </main>
  );
}
