import { useEffect, useMemo, useState } from "react";
import { lessons, roadmap } from "./course";
import "./game-experience.css";

type Progress = { completed: string[]; answers: Record<string, number[]>; startedAt: string; masteredWords?: string[]; dailyDone?: string; dailyCompleted?: string[] };
const KEY = "lingua.english-course.v1";
const initial: Progress = { completed: [], answers: {}, startedAt: new Date().toISOString(), masteredWords: [], dailyDone: "", dailyCompleted: [] };
function readProgress(): Progress {
  try { const raw = localStorage.getItem(KEY); return raw ? { ...initial, ...JSON.parse(raw) } : initial; }
  catch { return initial; }
}
const nav = [{id:"home",label:"مسیر من",icon:"⌂"},{id:"lessons",label:"واحدها",icon:"▤"},{id:"words",label:"واژه‌ها",icon:"Aa"},{id:"practice",label:"تمرین روزانه",icon:"✦"}];
function Mascot({ mood="happy" }: {mood?:"happy"|"think"|"cheer"}) {
 return <svg className={"lx-mascot "+mood} viewBox="0 0 160 150" role="img" aria-label="نوری، راهنمای یادگیری">
  <path d="M37 67Q23 40 39 22Q55 29 62 45Q80 35 99 45Q111 26 128 23Q141 49 122 72Q132 111 108 128Q80 146 52 128Q28 109 37 67Z" fill="#7eaa61" stroke="#416c45" strokeWidth="4"/>
  <path d="M44 70Q52 47 80 48Q109 47 119 72Q124 103 104 119Q80 135 56 119Q37 101 44 70Z" fill="#c7dba4"/>
  <ellipse cx="64" cy="78" rx="7" ry="10" fill="#24372b"/><ellipse cx="98" cy="78" rx="7" ry="10" fill="#24372b"/>
  <circle cx="66" cy="74" r="2.5" fill="white"/><circle cx="100" cy="74" r="2.5" fill="white"/>
  {mood==="think"?<path d="M70 101Q81 94 91 101" fill="none" stroke="#416c45" strokeWidth="4" strokeLinecap="round"/>:<path d="M67 98Q80 113 96 98" fill="none" stroke="#416c45" strokeWidth="4" strokeLinecap="round"/>}
  <circle cx="48" cy="91" r="7" fill="#e89c79"/><circle cx="111" cy="91" r="7" fill="#e89c79"/>
 </svg>;
}
function todayKey(){ return new Date().toLocaleDateString("en-CA"); }
function speak(text:string){
 if(!("speechSynthesis" in window)) return;
 const isPersian=/[\\u0600-\\u06FF]/.test(text);
 const language=isPersian?"fa-IR":"en-US";
 const synth=window.speechSynthesis;
 synth.cancel();
 const utterance=new SpeechSynthesisUtterance(text);
 utterance.lang=language;
 utterance.rate=isPersian?0.9:0.82;
 const chooseVoice=()=>{
  const voices=synth.getVoices();
  const voice=voices.find(item=>item.lang.toLowerCase()===language.toLowerCase())
   ||voices.find(item=>item.lang.toLowerCase().startsWith(isPersian?"fa":"en"));
  if(voice) utterance.voice=voice;
 };
 chooseVoice();
 if(synth.getVoices().length===0) synth.addEventListener("voiceschanged",chooseVoice,{once:true});
 synth.speak(utterance);
}
function ProgressBar({value}:{value:number}){return <div className="lx-track"><i style={{width:value+"%"}}/></div>}
export default function App(){
 const [page,setPage]=useState("home");
 const [progress,setProgress]=useState<Progress>(readProgress);
 const [active,setActive]=useState("a1-01");
 const [step,setStep]=useState(0);
 const [answers,setAnswers]=useState<number[]>([]);
 const [selected,setSelected]=useState<number|null>(null);
 const [dailyIndex,setDailyIndex]=useState(0);
 const [dailyAnswer,setDailyAnswer]=useState<number|null>(null);
 const [wordIndex,setWordIndex]=useState(0);
 const [showMeaning,setShowMeaning]=useState(false);
 const [notice,setNotice]=useState("");
 const [reward,setReward]=useState(false);
 const lesson=lessons.find(x=>x.id===active)||lessons[0];
 const done=progress.completed.length;
 const correctAnswers=lessons.reduce((total,l)=>total+l.practice.reduce((count,q,i)=>count+((progress.answers[l.id]||[])[i]===q.answer?1:0),0),0);
 const xp=done*20+correctAnswers*2+(progress.dailyCompleted||[]).length*5;
 const words=useMemo(()=>lessons.flatMap(l=>l.vocabulary.map(v=>({...v,unit:l.unit}))),[]);
 const dailyPool=useMemo(()=>lessons.flatMap(l=>l.practice.map(q=>({...q,lesson:l.title}))),[]);
 const daily=dailyPool[dailyIndex%dailyPool.length];
 const save=(p:Progress)=>{setProgress(p);try{localStorage.setItem(KEY,JSON.stringify(p));}catch{setNotice("ذخیره‌سازی روی دستگاه انجام نشد.");}};
 const go=(id:string)=>{setPage(id);setNotice("");window.scrollTo({top:0,behavior:"smooth"});};
 const openLesson=(id:string)=>{setActive(id);setStep(0);setSelected(null);setAnswers(progress.answers[id]||[]);go("lesson");};
 const steps=useMemo(()=>[{kind:"welcome",title:"شروع درس"},{kind:"scene",title:"موقعیت واقعی"},...lesson.vocabulary.map((v,i)=>({kind:"word",title:v.word,index:i})),...lesson.phrases.map((p,i)=>({kind:"phrase",title:p.en,index:i})),...lesson.grammar.map((g,i)=>({kind:"grammar",title:g.title,index:i})),...lesson.practice.map((q,i)=>({kind:"quiz",title:"چالش "+(i+1),index:i})),{kind:"finish",title:"پایان درس"}],[lesson]);
 const current=steps[step]||steps[0];
 useEffect(()=>{setAnswers(progress.answers[active]||[]);},[active]);
 const answerQuiz=(n:number)=>{setSelected(n);const next=[...answers];const q=lesson.practice[(current as any).index];next[(current as any).index]=n;setAnswers(next);save({...progress,answers:{...progress.answers,[active]:next}});};
 const nextStep=()=>{setSelected(null);setStep(s=>Math.min(s+1,steps.length-1));};
 const finishLesson=()=>{if(!progress.completed.includes(active)){save({...progress,completed:[...progress.completed,active]});setReward(true);window.setTimeout(()=>setReward(false),2600);}go("home");};
 const markWord=()=>{const key=words[wordIndex].word;const known=progress.masteredWords||[];if(!known.includes(key))save({...progress,masteredWords:[...known,key]});setShowMeaning(false);setWordIndex(i=>(i+1)%words.length);};
 const dailyComplete=progress.dailyDone===todayKey();
 const currentQuestion=lesson.practice[(current as any).index||0];
 return <main className="lx-app" dir="rtl">
  <aside className="lx-sidebar">
   <button className="lx-brand" onClick={()=>go("home")}><span className="lx-brand-mark">L</span><span><b>LINGUA</b><small>LEARN BY PLAYING</small></span></button>
   <div className="lx-nav-label">فضای یادگیری</div>
   <nav>{nav.map(n=><button key={n.id} onClick={()=>go(n.id)} className={page===n.id?"active":""}><span>{n.icon}</span>{n.label}{n.id==="lessons"&&<small>{done}/{lessons.length}</small>}</button>)}</nav>
   <div className="lx-sidebar-bottom"><div className="lx-xp-box"><span>✦</span><div><b>{xp.toLocaleString("fa-IR")} XP</b><small>امتیاز تجربه</small></div></div><div className="lx-offline"><i/> پیشرفت روی همین دستگاه ذخیره می‌شود</div><small className="lx-version">NEXORA · LINGUA</small></div>
  </aside>
  <section className="lx-main">
   <header className="lx-top"><div className="lx-course"><b>🇬🇧</b><span><small>دورهٔ فعال</small><strong>انگلیسی · مسیر A1</strong></span></div><div className="lx-top-stats"><span>✦ {xp.toLocaleString("fa-IR")} <small>XP</small></span><span className="lx-level">A1</span><span className="lx-avatar">A</span></div></header>
   <div className="lx-content">
   {page==="home"&&<section className="lx-home">
    <div className="lx-welcome"><div className="lx-welcome-copy"><span className="lx-kicker">YOUR ENGLISH JOURNEY</span><h1>هر روز کمی انگلیسی،<br/><em>هر روز یک قدم جلوتر.</em></h1><p>درس‌های کوتاه را کامل کن، مهارت بساز و مسیرت را ادامه بده.</p><button className="lx-primary" onClick={()=>openLesson(lessons.find(l=>!progress.completed.includes(l.id))?.id||lessons[0].id)}>ادامهٔ یادگیری <b>←</b></button></div><div className="lx-mascot-area"><span className="lx-speech">آماده‌ای؟</span><Mascot/><small>نوری · راهنمای تو</small></div></div>
    <div className="lx-stat-row"><div><b>{done}/{lessons.length}</b><span>درس تکمیل‌شده</span></div><div><b>{xp.toLocaleString("fa-IR")}</b><span>امتیاز XP</span></div><div><b>{(progress.masteredWords||[]).length}</b><span>واژهٔ مرورشده</span></div></div>
    <div className="lx-section-head"><div><small>YOUR LEARNING PATH</small><h2>مسیر یادگیری</h2></div><button onClick={()=>go("lessons")}>همهٔ واحدها ←</button></div>
    <div className="lx-unit-banner"><span>UNIT 01 · A1</span><b>شروع از پایه</b><small>اولین قدم‌ها برای ارتباط به انگلیسی</small><ProgressBar value={Math.round(done/lessons.length*100)}/><small>{done} از {lessons.length} درس کامل شده</small></div>
    <div className="lx-path">{lessons.map((l,i)=>{const completed=progress.completed.includes(l.id);const activeLesson=l.id===(lessons.find(x=>!progress.completed.includes(x.id))?.id||lessons[0].id);return <button key={l.id} onClick={()=>openLesson(l.id)} className={"lx-path-item "+(completed?"done":activeLesson?"current":"")}><span className="lx-node">{completed?"✓":activeLesson?"▶":i+1}</span><span><small>LESSON {String(i+1).padStart(2,"0")} · {l.skill}</small><b>{l.title}</b><em>{l.minutes} دقیقه · +۲۰ XP</em></span><strong>{completed?"تکمیل‌شده":activeLesson?"شروع درس":"تمرین"}</strong></button>})}</div>
    <div className="lx-bottom-cards"><button className="lx-daily-card" onClick={()=>go("practice")}><span>✦</span><small>DAILY QUEST</small><b>{dailyComplete?"مأموریت امروز کامل شد!":"چالش روزانه‌ات منتظر توست"}</b><p>یک پرسش کوتاه را حل کن و تمرین روزانه را ثبت کن.</p><strong>{dailyComplete?"✓ انجام‌شده":"شروع چالش ←"}</strong></button><button className="lx-review-card" onClick={()=>go("words")}><span>Aa</span><small>WORD REVIEW</small><b>دفتر واژگان</b><p>کلمه‌ها را با فلش‌کارت مرور کن و موارد آشنا را علامت بزن.</p><strong>مرور واژه‌ها ←</strong></button></div>
    <div className="lx-roadmap"><div><small>THE BIG PICTURE</small><h2>مسیر شش‌سطحی انگلیسی</h2></div><div className="lx-levels">{roadmap.map((r,i)=><div key={r.level} className={i===0?"active":""}><b>{r.level}</b><span>{r.title}</span><small>{i===0?"در حال یادگیری":"در برنامهٔ توسعه"}</small></div>)}</div></div>
   </section>}
   {page==="lessons"&&<section className="lx-catalog"><div className="lx-page-title"><div><small>COURSE UNITS</small><h1>نقشهٔ دوره</h1><p>هر واحد یک مهارت را قدم‌به‌قدم به تو یاد می‌دهد.</p></div><span>{done}/{lessons.length}<small>درس کامل</small></span></div><div className="lx-unit-card"><b>A1 · شروع از پایه</b><p>۱۲ درس مقدماتی · مکالمه، واژگان، گرامر و شنیدن</p><ProgressBar value={done/lessons.length*100}/></div><div className="lx-lesson-grid">{lessons.map((l,i)=><button key={l.id} onClick={()=>openLesson(l.id)} className={progress.completed.includes(l.id)?"completed":""}><span className="lx-card-icon">{progress.completed.includes(l.id)?"✓":String(i+1).padStart(2,"0")}</span><small>LESSON {String(i+1).padStart(2,"0")} · {l.skill}</small><b>{l.title}</b><p>{l.subtitle}</p><footer><span>{l.minutes} دقیقه</span><strong>{progress.completed.includes(l.id)?"تکمیل‌شده ✓":"شروع ←"}</strong></footer></button>)}</div><div className="lx-future-levels">{roadmap.slice(1).map(r=><div key={r.level}><b>{r.level}</b><span><strong>{r.title}</strong><small>{r.description}</small></span><em>به‌زودی</em></div>)}</div></section>}
   {page==="lesson"&&<section className="lx-lesson">
    <div className="lx-lesson-bar"><button onClick={()=>go("home")}>✕ خروج از درس</button><div><span>UNIT 01 · A1</span><b>{lesson.title}</b></div><span className="lx-heart">♥ ۵</span></div>
    <div className="lx-lesson-progress"><ProgressBar value={step/(steps.length-1)*100}/><small>{step+1} از {steps.length} مرحله</small></div>
    <div className="lx-step-dots">{steps.map((s,i)=><i key={i} className={i<step?"past":i===step?"now":""}/>)}</div>
    <div className="lx-task">
     {current.kind==="welcome"&&<><div className="lx-character-line"><Mascot/><div><small>نوری می‌گوید</small><b>بیا این درس را با هم یاد بگیریم!</b></div></div><span className="lx-kicker">LESSON {String(lesson.unit).padStart(2,"0")}</span><h1>{lesson.title}</h1><p>{lesson.objective}</p><div className="lx-goal-note">در این درس: موقعیت واقعی، واژه‌ها، عبارت‌ها، گرامر و یک چالش کوتاه.</div><button className="lx-primary" onClick={nextStep}>شروع درس <b>←</b></button></>}
     {current.kind==="scene"&&<><span className="lx-kicker">REAL-LIFE CONTEXT</span><h1>اول موقعیت را درک کن</h1><div className="lx-scene"><div className="lx-scene-person">🙂<b dir="ltr">{lesson.phrases[0]?.en||lesson.title}</b><small>{lesson.phrases[0]?.fa||lesson.subtitle}</small></div><div className="lx-scene-person alt">👋<b dir="ltr">{lesson.phrases[1]?.en||lesson.objective}</b><small>{lesson.phrases[1]?.fa||"به موقعیت توجه کن."}</small></div><span>یک آشنایی ساده · A FIRST MEETING</span></div><p>به عبارت‌ها نگاه کن. در این موقعیت، دو نفر برای اولین بار با هم آشنا می‌شوند.</p><button className="lx-primary" onClick={nextStep}>متوجه شدم <b>←</b></button></>}
     {current.kind==="word"&&(()=>{const v=lesson.vocabulary[(current as any).index];return <><span className="lx-kicker">NEW WORD · {(current as any).index+1} / {lesson.vocabulary.length}</span><h1 className="lx-english">{v.word}</h1><p className="lx-translation">{v.meaning}</p><button className="lx-speak-persian" onClick={()=>speak(v.meaning)}>🔊 شنیدن معنی فارسی</button><div className="lx-example"><small>IN A SENTENCE</small><b dir="ltr">{v.example}</b><button onClick={()=>speak(v.example)}>🔊 شنیدن تلفظ</button></div><div className="lx-tip">یک بار گوش کن، بعد خودت با صدای بلند تکرار کن.</div><button className="lx-primary" onClick={nextStep}>واژهٔ بعدی <b>←</b></button></>})()}
     {current.kind==="phrase"&&(()=>{const p=lesson.phrases[(current as any).index];return <><span className="lx-kicker">USEFUL PHRASE · {(current as any).index+1} / {lesson.phrases.length}</span><div className="lx-phrase-card"><button onClick={()=>speak(p.en)}>🔊</button><h1 dir="ltr">{p.en}</h1><p>{p.fa}</p><button className="lx-speak-persian" onClick={()=>speak(p.fa)}>🔊 شنیدن فارسی</button></div><p>عبارت را بشنو و سعی کن بدون نگاه‌کردن به متن، آن را تکرار کنی.</p><button className="lx-primary" onClick={nextStep}>عبارت بعدی <b>←</b></button></>})()}
     {current.kind==="grammar"&&(()=>{const g=lesson.grammar[(current as any).index];return <><span className="lx-kicker">GRAMMAR · ساده و کاربردی</span><h1>{g.title}</h1><p>{g.explanation}</p><div className="lx-grammar-examples">{g.examples.map(ex=><code dir="ltr" key={ex}>{ex}</code>)}</div><div className="lx-tip">نکته: مثال‌ها را با صدای بلند بخوان؛ یادگیری با کاربرد بهتر می‌شود.</div><button className="lx-primary" onClick={nextStep}>ادامه به چالش <b>←</b></button></>})()}
     {current.kind==="quiz"&&<><span className="lx-kicker">QUICK CHALLENGE · {(current as any).index+1} / {lesson.practice.length}</span><h1>کدام پاسخ درست است؟</h1><div className="lx-question">{currentQuestion.prompt}</div><div className="lx-answers">{currentQuestion.options.map((o,i)=><button key={i} onClick={()=>answerQuiz(i)} className={selected===i?"selected":""}><span>{["A","B","C","D"][i]}</span>{o}</button>)}</div>{selected!==null&&<div className={selected===currentQuestion.answer?"lx-feedback good":"lx-feedback bad"}><b>{selected===currentQuestion.answer?"آفرین! پاسخ درست است.":"یک بار دیگر فکر کن."}</b><p>{selected===currentQuestion.answer?currentQuestion.explanation:"راهنمایی: "+currentQuestion.explanation}</p>{selected!==currentQuestion.answer&&<button onClick={()=>setSelected(null)}>دوباره تلاش می‌کنم</button>}</div>}<button className="lx-primary" disabled={selected!==currentQuestion.answer} onClick={nextStep}>ادامه <b>←</b></button></>}
     {current.kind==="finish"&&<><div className="lx-finish-art"><Mascot mood="cheer"/></div><span className="lx-kicker">LESSON COMPLETE</span><h1>یک قدم دیگر جلو رفتی!</h1><p>تو این درس را به پایان رساندی. ادامه بده؛ پیشرفت از همین قدم‌های کوچک ساخته می‌شود.</p><div className="lx-reward-line"><b>✦ +۲۰ XP</b><span>{lesson.title}</span></div><button className="lx-primary" onClick={finishLesson}>ثبت تکمیل درس <b>✓</b></button></>}
    </div>
    <div className="lx-lesson-bottom"><button disabled={step===0} onClick={()=>{setStep(s=>Math.max(0,s-1));setSelected(null);}}>مرحلهٔ قبل</button><span>هر مرحله را با تمرکز کامل کن</span><span>{current.kind==="quiz"?"برای ادامه، پاسخ درست را انتخاب کن.":"از دکمهٔ مرحله برای ادامه استفاده کن."}</span></div>
   </section>}
   {page==="words"&&<section className="lx-words"><div className="lx-page-title"><div><small>YOUR PERSONAL WORD BANK</small><h1>دفتر واژگان</h1><p>فلش‌کارت‌ها را مرور کن و واژه‌هایی را که بلدی علامت بزن.</p></div><span>{(progress.masteredWords||[]).length}/{words.length}<small>مرور شده</small></span></div><div className="lx-flash-wrap"><small>FLASHCARD · {wordIndex+1} / {words.length}</small><button className={"lx-flashcard "+(showMeaning?"revealed":"")} onClick={()=>setShowMeaning(v=>!v)}><span>{showMeaning?"معنی فارسی":"کلمهٔ انگلیسی"}</span><b dir="ltr">{showMeaning?words[wordIndex].meaning:words[wordIndex].word}</b><em>{showMeaning?words[wordIndex].example:"برای دیدن معنی، کارت را لمس کن"}</em></button><div className="lx-flash-actions"><button onClick={()=>{setShowMeaning(false);setWordIndex(i=>(i+words.length-1)%words.length);}}>قبلی</button><button onClick={()=>speak(words[wordIndex].word)}>🔊 شنیدن</button><button onClick={markWord}>بلدم ✓</button><button onClick={()=>{setShowMeaning(false);setWordIndex(i=>(i+1)%words.length);}}>بعدی ←</button></div></div><div className="lx-word-list">{words.slice(0,18).map((w,i)=><button key={w.word+i} onClick={()=>{setWordIndex(i);setShowMeaning(true);}}><b dir="ltr">{w.word}</b><span>{w.meaning}</span><small>{(progress.masteredWords||[]).includes(w.word)?"✓ مرور شده":"برای مرور انتخاب کن"}</small></button>)}</div></section>}
   {page==="practice"&&<section className="lx-practice"><div className="lx-page-title"><div><small>DAILY PRACTICE</small><h1>چالش روزانه</h1><p>یک سؤال کوتاه؛ یک فرصت برای فعال نگه‌داشتن زبان.</p></div><span>+۵ XP<small>جایزهٔ تمرین</small></span></div>{dailyComplete?<div className="lx-daily-done"><Mascot mood="cheer"/><h2>تمرین امروز انجام شد!</h2><p>عالیه. فردا هم چند دقیقه برای انگلیسی وقت بگذار.</p></div>:<div className="lx-daily-question"><div className="lx-daily-head"><span>DAILY CHALLENGE</span><b>{dailyIndex+1} / {dailyPool.length}</b></div><ProgressBar value={(dailyIndex+1)/dailyPool.length*100}/><small>از درس: {daily.lesson}</small><h2>{daily.prompt}</h2><div className="lx-answers">{daily.options.map((o,i)=><button key={i} className={dailyAnswer===i?"selected":""} onClick={()=>setDailyAnswer(i)}><span>{["A","B","C","D"][i]}</span>{o}</button>)}</div>{dailyAnswer!==null&&<div className={dailyAnswer===daily.answer?"lx-feedback good":"lx-feedback bad"}><b>{dailyAnswer===daily.answer?"درست گفتی!":"این پاسخ درست نیست."}</b><p>{daily.explanation}</p></div>}<div className="lx-daily-actions"><button onClick={()=>{setDailyIndex(i=>(i+1)%dailyPool.length);setDailyAnswer(null);}}>سؤال بعدی</button><button disabled={dailyAnswer!==daily.answer} onClick={()=>save({...progress,dailyDone:todayKey(),dailyCompleted:[...(progress.dailyCompleted||[]).filter(d=>d!==todayKey()),todayKey()]})}>ثبت تمرین امروز ✓</button></div></div>}<div className="lx-practice-note"><b>تمرین گفتاری</b><p>پس از پاسخ به چالش، یک عبارت از درس را با دکمهٔ شنیدن پخش کن و با صدای بلند تکرار کن. تشخیص و امتیازدهی خودکار تلفظ هنوز در این نسخه پیاده‌سازی نشده است.</p><button onClick={()=>openLesson(lessons[0].id)}>رفتن به تمرین مکالمه ←</button></div></section>}
   {notice&&<div className="lx-toast">{notice}<button onClick={()=>setNotice("")}>×</button></div>}
   </div>
   <footer className="lx-footer"><span>LINGUA · LEARN A LITTLE, GROW A LOT</span><span>آفلاین‌محور · پیشرفت محلی</span></footer>
  </section>
  <nav className="lx-mobile-nav">{nav.map(n=><button key={n.id} onClick={()=>go(n.id)} className={page===n.id?"active":""}><b>{n.icon}</b><small>{n.label}</small></button>)}</nav>
  {reward&&<div className="lx-reward-overlay"><div><Mascot mood="cheer"/><small>LESSON COMPLETED</small><h2>آفرین! عالی پیش رفتی.</h2><p>۲۰ امتیاز تجربه به دست آوردی.</p><button onClick={()=>setReward(false)}>ادامه می‌دم</button></div></div>}
 </main>;
}
