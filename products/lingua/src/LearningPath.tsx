import type { Lesson } from "./course";

type Props = {
  lessons: Lesson[];
  completed: string[];
  nextId: string;
  percent: number;
  xp: number;
  openLesson: (id: string) => void;
};

export default function LearningPath({ lessons, completed, nextId, percent, xp, openLesson }: Props) {
  const done = completed.length;
  return <div className="duo-home">
    <section className="duo-top-card">
      <div className="duo-top-copy">
        <span className="duo-kicker">مسیر یادگیری · انگلیسی A1</span>
        <h1>هر روز کمی انگلیسی،<br/><strong>هر روز یک پیشرفت واقعی.</strong></h1>
        <p>درس بعدی‌ات منتظر توست. کوتاه تمرین کن، جواب بده و ستاره بگیر.</p>
        <button className="duo-primary" onClick={() => openLesson(nextId)}>ادامهٔ یادگیری <span>←</span></button>
      </div>
      <div className="duo-mascot-scene" aria-label="نوری، همراه یادگیری">
        <div className="duo-sun"/><div className="duo-cloud cloud-a"/><div className="duo-cloud cloud-b"/>
        <div className="duo-mascot"><span className="duo-eye eye-a"/><span className="duo-eye eye-b"/><span className="duo-smile"/></div>
        <span className="duo-speech">بزن بریم!</span><span className="duo-star star-a">✦</span><span className="duo-star star-b">✧</span>
      </div>
      <div className="duo-xp-ribbon"><b>{xp.toLocaleString("fa-IR")} XP</b><span>امتیاز تجربهٔ تو</span></div>
    </section>

    <section className="duo-stats" aria-label="آمار یادگیری">
      <div className="duo-stat"><span className="stat-coin">✦</span><div><b>{xp.toLocaleString("fa-IR")}</b><small>امتیاز تجربه</small></div></div>
      <div className="duo-stat"><span className="stat-flame">↗</span><div><b>{done.toLocaleString("fa-IR")}</b><small>درس تکمیل‌شده</small></div></div>
      <div className="duo-stat"><span className="stat-cup">★</span><div><b>{percent.toLocaleString("fa-IR")}٪</b><small>پیشرفت مرحله</small></div></div>
    </section>

    <section className="duo-unit-head">
      <div><small>مرحلهٔ اول · BEGINNER</small><h2>شروع انگلیسی</h2><p>از اولین سلام تا اولین مکالمه</p></div>
      <div className="duo-unit-progress"><b>{done}/{lessons.length}</b><span>درس</span></div>
    </section>
    <div className="duo-progress-track"><i style={{width: percent + "%"}}/></div>

    <section className="duo-path" aria-label="مسیر درس‌ها">
      <div className="duo-path-line"/>
      {lessons.map((lesson,index) => {
        const isDone = completed.includes(lesson.id);
        const isCurrent = lesson.id === nextId;
        const side = index % 2 === 0 ? "path-left" : "path-right";
        return <div className={"duo-step " + side + (isDone ? " is-done" : "") + (isCurrent ? " is-current" : "")} key={lesson.id}>
          <div className="duo-step-label"><small>درس {String(index+1).padStart(2,"0").replace(/[0-9]/g,d=>"۰۱۲۳۴۵۶۷۸۹"[Number(d)])}</small><b>{lesson.title}</b><span>{lesson.skill} · {lesson.minutes} دقیقه</span></div>
          <button className="duo-node" onClick={() => openLesson(lesson.id)} aria-label={"شروع درس "+lesson.title}>
            {isDone ? "✓" : isCurrent ? "▶" : index % 3 === 1 ? "★" : "✦"}
          </button>
          {isCurrent && <span className="duo-current-tag">درس بعدی</span>}
          {isDone && <span className="duo-done-tag">تکمیل شد</span>}
        </div>;
      })}
      <div className="duo-finish"><span>🏁</span><b>پایان مرحلهٔ شروع</b><small>بعد از تکمیل این مسیر، مرحلهٔ بعدی باز می‌شود.</small></div>
    </section>

    <section className="duo-daily-card">
      <div className="daily-icon">☀</div><div><small>ماموریت امروز</small><b>یک درس را کامل کن</b><span>با یک تمرین کوتاه، زنجیرهٔ یادگیری‌ات را ادامه بده.</span></div>
      <button onClick={() => openLesson(nextId)}>شروع <span>←</span></button>
    </section>
    <p className="duo-disclaimer">پیشرفت و امتیازها روی همین دستگاه ذخیره می‌شوند.</p>
  </div>;
}
