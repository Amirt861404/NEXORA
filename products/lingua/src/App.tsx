import { useEffect, useMemo, useState } from "react";
import { lessons, roadmap } from "./course";
import MultimediaLesson from "./MultimediaLesson";

type Progress = { completed: string[]; answers: Record<string, number[]>; startedAt: string };
const KEY = "lingua.english-course.v1";
const initial: Progress = { completed: [], answers: {}, startedAt: new Date().toISOString() };
function readProgress(): Progress {
  try { const raw = localStorage.getItem(KEY); return raw ? { ...initial, ...JSON.parse(raw) } : initial; }
  catch { return initial; }
}
const navigation = [
  { id: "home", label: "مسیر یادگیری", icon: "⌂" },
  { id: "lessons", label: "همه درس‌ها", icon: "▦" },
  { id: "words", label: "دفتر واژگان", icon: "Aa" },
  { id: "practice", label: "تمرین روزانه", icon: "✦" }
];
function Mascot({ mood = "happy", small = false }: { mood?: "happy" | "cheer" | "think"; small?: boolean }) {
  return <svg className={small ? "mascot mascot-small" : "mascot"} viewBox="0 0 160 150" role="img" aria-label="شخصیت راهنمای لینگوا">
    <ellipse cx="80" cy="139" rx="43" ry="7" fill="#263d2c" opacity=".12"/>
    <path d="M37 67 Q23 40 39 22 Q55 29 62 45 Q80 35 99 45 Q111 26 128 23 Q141 49 122 72 Q132 111 108 128 Q80 146 52 128 Q28 109 37 67Z" fill="#78a85d" stroke="#416c45" strokeWidth="4" strokeLinejoin="round"/>
    <path d="M44 70 Q52 47 80 48 Q109 47 119 72 Q124 103 104 119 Q80 135 56 119 Q37 101 44 70Z" fill="#a8cc7c"/>
    <ellipse cx="64" cy="78" rx="7" ry="10" fill="#24372b"/><ellipse cx="98" cy="78" rx="7" ry="10" fill="#24372b"/>
    <circle cx="66" cy="74" r="2.5" fill="#fff"/><circle cx="100" cy="74" r="2.5" fill="#fff"/>
    {mood === "think" ? <path d="M70 101 Q81 94 91 101" fill="none" stroke="#416c45" strokeWidth="4" strokeLinecap="round"/> : <path d="M67 98 Q80 113 96 98" fill="none" stroke="#416c45" strokeWidth="4" strokeLinecap="round"/>}
    <circle cx="48" cy="91" r="7" fill="#e89c79" opacity=".7"/><circle cx="111" cy="91" r="7" fill="#e89c79" opacity=".7"/>
    {mood === "cheer" && <path d="M28 34 L16 22 M132 35 L145 22" stroke="#d58a45" strokeWidth="5" strokeLinecap="round"/>}
    <path d="M48 124 Q40 137 31 132 M112 124 Q120 137 129 132" fill="none" stroke="#416c45" strokeWidth="7" strokeLinecap="round"/>
  </svg>;
}
export default function App() {
  const [page, setPage] = useState("home");
  const [progress, setProgress] = useState<Progress>(readProgress);
  const [active, setActive] = useState("a1-01");
  const [answers, setAnswers] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [notice, setNotice] = useState("");
  const [showReward, setShowReward] = useState(false);
  const lesson = lessons.find(x => x.id === active) || lessons[0];
  const done = progress.completed.length;
  const percent = Math.round(done / lessons.length * 100);
  const score = lesson.practice.length ? Math.round(lesson.practice.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0) / lesson.practice.length * 100) : 0;
  const xp = done * 20 + Object.values(progress.answers).reduce((n, arr) => n + arr.filter(x => x !== undefined).length * 2, 0);
  const allWords = useMemo(() => lessons.flatMap(l => l.vocabulary.map(v => ({ ...v, unit: l.unit }))), []);
  const next = lessons.find(l => !progress.completed.includes(l.id)) || lessons[0];
  useEffect(() => { setAnswers(progress.answers[active] || []); setChecked(false); }, [active]);
  useEffect(() => { if (!notice) return; const timer = window.setTimeout(() => setNotice(""), 3200); return () => window.clearTimeout(timer); }, [notice]);
  const save = (nextProgress: Progress) => {
    setProgress(nextProgress);
    try { localStorage.setItem(KEY, JSON.stringify(nextProgress)); }
    catch { setNotice("ذخیره‌سازی روی دستگاه انجام نشد."); }
  };
  const openLesson = (id: string) => { setActive(id); setPage("lesson"); setNotice(""); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const choose = (question: number, option: number) => {
    const updated = [...answers]; updated[question] = option; setAnswers(updated); setChecked(false);
    save({ ...progress, answers: { ...progress.answers, [active]: updated } });
  };
  const complete = () => {
    if (score < 60) { setNotice("برای دریافت جایزه، حداقل ۶۰٪ پاسخ‌ها را درست انتخاب کن."); return; }
    if (!progress.completed.includes(active)) {
      save({ ...progress, completed: [...progress.completed, active] });
      setShowReward(true);
      window.setTimeout(() => setShowReward(false), 2400);
    }
  };
  const switchPage = (id: string) => { setPage(id); setNotice(""); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return <main className="lingua-app" dir="rtl">
    <aside className="side-nav">
      <button className="brand-lockup" onClick={() => switchPage("home")} aria-label="صفحه اصلی لینگوا">
        <span className="brand-symbol"><span/><i/></span><span><b>LINGUA</b><small>LEARN BY PLAYING</small></span>
      </button>
      <div className="nav-caption">فضای یادگیری من</div>
      <nav>{navigation.map(item => <button key={item.id} onClick={() => switchPage(item.id)} className={page === item.id ? "nav-link selected" : "nav-link"}><span className="nav-icon">{item.icon}</span><b>{item.label}</b>{item.id === "lessons" && <small>{done}/{lessons.length}</small>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="streak-mini"><span className="flame">✦</span><div><b>{xp.toLocaleString("fa-IR")} XP</b><small>امتیازهای جمع‌شده</small></div></div><div className="offline-pill"><i/> قابل استفاده با محتوای ذخیره‌شده</div><small className="side-version">NEXORA · LINGUA</small></div>
    </aside>
    <section className="app-main">
      <header className="app-topbar"><div className="top-course"><span className="course-dot">EN</span><div><small>دورهٔ فعال</small><b>انگلیسی · سطح مقدماتی</b></div></div><div className="top-metrics"><span className="metric-pill xp-pill">✦ {xp.toLocaleString("fa-IR")} <small>XP</small></span><span className="metric-pill level-pill">A1 <small>سطح فعلی</small></span><div className="profile-dot">A</div></div></header>
      <div className="app-content">
        {page === "home" && <>
          <section className="home-hero">
            <div className="hero-copy"><span className="eyebrow"><i/> ماجراجویی انگلیسی تو شروع شده</span><h1>هر روز یک قدم،<br/><em>یک قدم به انگلیسی نزدیک‌تر!</em></h1><p>درس‌های کوتاه، بازی‌های هوشمند و تمرین واقعی؛ از اولین سلام تا مکالمهٔ روان.</p><button className="cta-button" onClick={() => openLesson(next.id)}>ادامهٔ مسیر <span>←</span></button><div className="hero-proof"><span>✓</span> پیشرفتت روی همین دستگاه ذخیره می‌شود</div></div>
            <div className="hero-mascot-wrap"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="speech-tag">سلام! آماده‌ای؟</div><Mascot mood="cheer"/><div className="mascot-name">نوری <small>دوست یادگیری تو</small></div><span className="sparkle sparkle-a">✦</span><span className="sparkle sparkle-b">✧</span></div>
            <div className="hero-bottom-label">LINGUA · YOUR DAILY ENGLISH QUEST</div>
          </section>
          <div className="welcome-strip"><Mascot small/><div><b>سلام، زبان‌آموز پرتلاش!</b><span>فقط ۱۰ دقیقه تمرین امروز می‌تواند تفاوت بزرگی بسازد.</span></div><span className="strip-badge">مأموریت امروز</span></div>
          <section className="section-block"><div className="section-heading"><div><small>YOUR LEARNING PATH</small><h2>مسیر یادگیری تو</h2></div><span>{done.toLocaleString("fa-IR")} از {lessons.length.toLocaleString("fa-IR")} درس</span></div>
            <div className="path-progress"><div><b>مرحلهٔ اول · شروع انگلیسی</b><span>{percent.toLocaleString("fa-IR")}٪ کامل شده</span></div><div className="path-track"><i style={{width: percent + "%"}}/></div></div>
            <div className="learning-path">{lessons.map((item, index) => {
              const isDone = progress.completed.includes(item.id);
              const isNext = !isDone && item.id === next.id;
              return <div className={"path-row " + (isDone ? "path-done " : "") + (isNext ? "path-current" : "")} key={item.id}>
                <span className="path-connector"/>
                <button className="path-node" onClick={() => openLesson(item.id)} aria-label={"شروع درس " + item.title}>{isDone ? "✓" : isNext ? "▶" : String(index + 1).toLocaleString("fa-IR")}</button>
                <button className="path-lesson-card" onClick={() => openLesson(item.id)}><span className="path-unit">درس {String(index + 1).padStart(2, "0").replace(/[0-9]/g, d => "۰۱۲۳۴۵۶۷۸۹"[Number(d)])}</span><b>{item.title}</b><small>{item.subtitle}</small></button>
                <span className="path-xp">+۲۰ XP</span>
              </div>;
            })}</div>
          </section>
          <section className="section-block lower-grid"><article className="daily-quest"><div className="quest-icon">✦</div><small>DAILY QUEST</small><h3>مأموریت امروز</h3><p>یک درس را کامل کن و ۲۰ امتیاز تجربه بگیر.</p><div className="quest-progress"><i style={{width: done > 0 ? "100%" : "0%"}}/></div><span>{done > 0 ? "مأموریت انجام شده" : "۰ از ۱ درس تکمیل شده"}</span><button onClick={() => openLesson(next.id)}>شروع مأموریت ←</button></article><article className="progress-summary"><div className="summary-head"><div><small>YOUR ACHIEVEMENT</small><h3>رشد تو تا اینجا</h3></div><div className="level-stamp">A1</div></div><div className="summary-number">{percent.toLocaleString("fa-IR")}<small>٪</small></div><div className="summary-track"><i style={{width: percent + "%"}}/></div><div className="summary-foot"><span>{allWords.length.toLocaleString("fa-IR")} واژه در دوره</span><span>{done.toLocaleString("fa-IR")} درس تمام‌شده</span></div></article></section>
        </>}
        {page === "lessons" && <><div className="page-intro"><div><small>THE COURSE MAP</small><h1>همهٔ درس‌ها</h1><p>هر خانه یک مهارت تازه؛ با ریتم خودت جلو برو.</p></div><div className="intro-counter"><b>{done}/{lessons.length}</b><small>تکمیل‌شده</small></div></div><div className="lesson-catalog">{lessons.map((item, index) => <button key={item.id} onClick={() => openLesson(item.id)} className={progress.completed.includes(item.id) ? "catalog-card is-complete" : "catalog-card"}><span className="catalog-number">{progress.completed.includes(item.id) ? "✓" : String(index + 1).padStart(2, "0")}</span><span className="catalog-copy"><small>LESSON {String(index + 1).padStart(2, "0")} · A1</small><b>{item.title}</b><span>{item.subtitle}</span></span><span className="catalog-duration">{item.minutes} دقیقه</span><span className="catalog-arrow">←</span></button>)}</div></>}
        {page === "lesson" && <><div className="lesson-topline"><button className="back-link" onClick={() => switchPage("home")}>→ بازگشت به مسیر</button><span>A1 · LESSON {String(lesson.unit).padStart(2, "0")}</span></div><div className="lesson-heading"><div><small>قدم بعدی در مسیر تو</small><h1>{lesson.title}</h1><p>{lesson.subtitle}</p></div><div className="lesson-time-bubble">⏱ {lesson.minutes} دقیقه</div></div><div className="lesson-goal"><span>🎯</span><div><b>هدف این درس</b><p>{lesson.objective}</p></div></div><MultimediaLesson lesson={lesson}/><section className="lesson-panel"><div className="panel-title"><span className="panel-icon">Aa</span><div><small>NEW WORDS</small><h2>واژه‌های تازه</h2></div></div><div className="vocab-grid">{lesson.vocabulary.map(v => <article key={v.word}><b dir="ltr">{v.word}</b><span>{v.meaning}</span><small dir="ltr">{v.example}</small></article>)}</div></section><section className="lesson-panel"><div className="panel-title"><span className="panel-icon">“</span><div><small>SAY IT NATURALLY</small><h2>این‌طور بگو</h2></div></div><div className="phrase-list">{lesson.phrases.map(p => <article key={p.en}><b dir="ltr">{p.en}</b><span>{p.fa}</span></article>)}</div></section><section className="lesson-panel"><div className="panel-title"><span className="panel-icon">✎</span><div><small>GRAMMAR MADE EASY</small><h2>گرامر ساده و کاربردی</h2></div></div>{lesson.grammar.map(g => <article className="grammar-card" key={g.title}><b>{g.title}</b><p>{g.explanation}</p><div>{g.examples.map(ex => <code key={ex} dir="ltr">{ex}</code>)}</div></article>)}</section><section className="lesson-panel quiz-panel"><div className="panel-title"><span className="panel-icon">?</span><div><small>QUICK CHALLENGE</small><h2>چالش کوتاه</h2></div><span className="quiz-reward">✦ +۲۰ XP</span></div>{lesson.practice.map((q, i) => <article className="question" key={i}><b>{i + 1}. {q.prompt}</b><div className="options">{q.options.map((option, j) => <button key={j} onClick={() => choose(i, j)} className={answers[i] === j ? "option selected" : "option"}><span>{String.fromCharCode(65 + j)}</span>{option}</button>)}</div>{checked && <p className={answers[i] === q.answer ? "answer-good" : "answer-note"}>{answers[i] === q.answer ? "آفرین، درست گفتی! " : "جواب درست: " + q.options[q.answer] + ". "}{q.explanation}</p>}</article>)}<div className="quiz-footer"><button className="check-button" onClick={() => {setChecked(true); setNotice("نتیجهٔ تو: " + score + "٪");}}>بررسی جواب‌ها</button><span>{checked ? score.toLocaleString("fa-IR") + "٪ پاسخ درست" : "همهٔ سؤال‌ها را جواب بده"}</span></div></section><div className="lesson-completion"><div><b>آماده‌ای این مرحله را ثبت کنی؟</b><span>برای دریافت امتیاز، حداقل ۶۰٪ چالش را درست پاسخ بده.</span></div><button className="cta-button" disabled={progress.completed.includes(active)} onClick={complete}>{progress.completed.includes(active) ? "این درس کامل شده ✓" : "تکمیل درس و دریافت جایزه"}</button></div></>}
        {page === "words" && <><div className="page-intro"><div><small>YOUR WORD BOOK</small><h1>دفتر واژگان</h1><p>کلمه‌ها را در جمله ببین و معنی‌شان را به خاطر بسپار.</p></div><div className="intro-counter"><b>{allWords.length}</b><small>واژه</small></div></div><div className="word-list">{allWords.map((word, index) => <article key={word.word + index}><div><b dir="ltr">{word.word}</b><small dir="ltr">{word.example}</small></div><span>{word.meaning}</span><i>A1 · {word.unit}</i><button onClick={() => openLesson(lessons[word.unit - 1]?.id || lessons[0].id)} aria-label="رفتن به درس">←</button></article>)}</div></>}
        {page === "practice" && <><div className="page-intro"><div><small>DAILY PRACTICE</small><h1>تمرین روزانه</h1><p>سه تمرین کوچک برای فعال نگه‌داشتن انگلیسی تو.</p></div></div><div className="practice-grid"><article className="practice-card speak-card"><span className="practice-emoji">🗣</span><small>01 · SPEAKING</small><h2>خودت را معرفی کن</h2><p dir="ltr">Hello! My name is ___. I am from ___. I am learning English.</p><span>جای خالی‌ها را با اطلاعات خودت پر کن و با صدای بلند بگو.</span></article><article className="practice-card"><span className="practice-emoji">✍</span><small>02 · WRITING</small><h2>سه جمله دربارهٔ خودت</h2><textarea placeholder={"My name is ...\nI am from ...\nI like ..."} /></article><article className="practice-card"><span className="practice-emoji">🎧</span><small>03 · LISTENING</small><h2>گوش کن و تکرار کن</h2><p>یک درس را باز کن و دکمهٔ پخش عبارت‌ها را بزن. صدای در دسترس به موتور گفتار دستگاه وابسته است.</p><button className="outline-button" onClick={() => openLesson(next.id)}>رفتن به تمرین شنیداری ←</button></article></div></>}
        {notice && <div className="toast-message" role="status">{notice}<button onClick={() => setNotice("")}>×</button></div>}
      </div>
      <footer className="app-footer"><span>LINGUA · LEARN A LITTLE, GROW A LOT</span><span>آفلاین‌محور · پیشرفت محلی</span></footer>
    </section>
    {showReward && <div className="reward-overlay"><div className="reward-card"><span className="reward-burst">✦</span><Mascot mood="cheer"/><small>LEVEL UP YOUR SKILLS</small><h2>آفرین! یک قدم جلوتر رفتی</h2><p>۲۰ امتیاز تجربه به دست آوردی.</p><button onClick={() => setShowReward(false)}>ادامه می‌دم!</button></div></div>}
    <nav className="mobile-nav">{navigation.map(item => <button key={item.id} onClick={() => switchPage(item.id)} className={page === item.id ? "mobile-active" : ""}><span>{item.icon}</span><small>{item.label}</small></button>)}</nav>
  </main>;
}