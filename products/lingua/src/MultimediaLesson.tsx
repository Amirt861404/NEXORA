import { useEffect, useState } from "react";
import type { Lesson } from "./course";

type Props = { lesson: Lesson };

// Media is deliberately local-first. No remote video/audio is embedded here.
// Add a lesson asset only after it has been packaged locally and its licence verified.
const localMedia: Record<string, { video?: string; audio?: string }> = {};

function speak(text: string, rate = 0.82) {
  if (!( "speechSynthesis" in window)) return false;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = rate;
  const voices = window.speechSynthesis.getVoices();
  const english = voices.find((voice) => voice.lang.toLowerCase().startsWith("en-us")) ||
    voices.find((voice) => voice.lang.toLowerCase().startsWith("en"));
  if (english) utterance.voice = english;
  window.speechSynthesis.speak(utterance);
  return true;
}

export default function MultimediaLesson({ lesson }: Props) {
  const [speaking, setSpeaking] = useState(false);
  const [voiceAvailable, setVoiceAvailable] = useState(typeof window !== "undefined" && "speechSynthesis" in window);
  useEffect(() => {
    setVoiceAvailable("speechSynthesis" in window);
    return () => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); };
  }, [lesson.id]);
  const play = (text: string) => {
    const ok = speak(text);
    setSpeaking(ok);
    if (ok) window.setTimeout(() => setSpeaking(false), Math.max(1300, text.length * 95));
  };
  const assets = localMedia[lesson.id];
  return <section className="media-lesson" aria-label="درس ترکیبی تصویر، ویدئو، صوت و متن">
    <div className="media-head"><div><small>LEARN THROUGH REAL CONTEXT</small><h2>چهار تجربه، یک درس</h2></div><span className="media-chip">تصویر · ویدئو · صوت · متن</span></div>
    <div className="media-steps">
      <span className="step-active"><i>01</i> تصویر</span><span className={assets?.video ? "step-active" : ""}><i>02</i> ویدئو</span><span className="step-active"><i>03</i> صوت</span><span className="step-active"><i>04</i> متن</span>
    </div>
    <section className="media-module">
      <div className="media-module-heading"><span>01</span><div><small>OBSERVE THE CONTEXT</small><b>تصویر و موقعیت</b></div></div>
      <div className="visual-stage">
        {lesson.id === "a1-01" ? <div className="scene conversation-scene">
          <div className="scene-sun"/><div className="person person-one"><i/><b/><span/></div><div className="person person-two"><i/><b/><span/></div>
          <div className="speech-bubble bubble-one"><b>Hello!</b><small>سلام!</small></div><div className="speech-bubble bubble-two"><b>My name is Sara.</b><small>اسم من سارا است.</small></div>
          <div className="scene-caption">A FIRST MEETING · اولین آشنایی</div>
        </div> : lesson.id === "a1-02" ? <div className="scene alphabet-scene">
          <div className="alphabet-feature">Aa</div><div className="alphabet-side"><b>Bb</b><b>Cc</b><b>Dd</b><b>Ee</b><b>Ff</b></div><div className="scene-caption">26 LETTERS · 5 MAIN VOWELS</div>
        </div> : <div className="scene grammar-scene">
          {lesson.vocabulary.slice(0,3).map((word,index)=><div className="grammar-node" key={word.word}><b>{word.word}</b><span>{word.meaning}</span><strong>{String(index+1).padStart(2,"0")}</strong></div>)}
          <div className="scene-caption">VISUAL VOCABULARY · واژگان تصویری</div>
        </div>}
      </div>
      <p className="media-guidance">اول موقعیت را مشاهده کن، مفهوم را حدس بزن و بعد عبارت‌ها را با صدای بلند بخوان.</p>
    </section>
    <section className="media-module">
      <div className="media-module-heading"><span>02</span><div><small>WATCH & UNDERSTAND</small><b>ویدئوی آموزشی آفلاین</b></div><em className={assets?.video ? "media-status available" : "media-status pending"}>{assets?.video ? "محتوای محلی" : "محتوا هنوز آماده نیست"}</em></div>
      {assets?.video ? <video className="local-video" controls preload="metadata" src={assets.video}>مرورگر شما از پخش ویدئو پشتیبانی نمی‌کند.</video> :
        <div className="video-coming"><b>ویدئوی اختصاصی این درس هنوز در بستهٔ آفلاین قرار نگرفته است.</b><span>به‌جای پخش ویدئوی اینترنتی یا منبع تأییدنشده، این بخش تا آماده‌شدن محتوای مرتبط و دارای مجوز غیرفعال می‌ماند. هدف نهایی، ویدئوی محلی همراه زیرنویس و متن پیاده‌سازی‌شده است.</span></div>}
    </section>
    <section className="media-module">
      <div className="media-module-heading"><span>03</span><div><small>LISTEN & REPEAT</small><b>شنیدن و تمرین تلفظ</b></div><em className={voiceAvailable ? "media-status available" : "media-status pending"}>{voiceAvailable ? "صدای دستگاه" : "صوت در دسترس نیست"}</em></div>
      {lesson.phrases.slice(0,4).map((phrase,index)=><div className="audio-line" key={phrase.en}><span>{String(index+1).padStart(2,"0")}</span><div><b dir="ltr">{phrase.en}</b><small>{phrase.fa}</small></div><button type="button" disabled={!voiceAvailable} onClick={()=>play(phrase.en)} aria-label={"پخش تلفظ "+phrase.en}>▶</button></div>)}
      <p className="audio-note">{speaking ? "در حال پخش تلفظ…" : "این نسخه از موتور گفتار سیستم استفاده می‌کند؛ آفلاین‌بودن صدا به نصب بودن بستهٔ صدای انگلیسی روی دستگاه بستگی دارد. صدای ضبط‌شدهٔ مدرس هنوز اضافه نشده است."}</p>
    </section>
    <section className="media-module">
      <div className="media-module-heading"><span>04</span><div><small>READ & CONNECT</small><b>متن و معنی در بافت</b></div></div>
      <div className="media-text-panel">
        <p className="media-objective">{lesson.objective}</p>
        {lesson.phrases.slice(0,4).map((phrase)=><article key={phrase.en}><b dir="ltr">{phrase.en}</b><span>{phrase.fa}</span></article>)}
        <div className="media-word-row">{lesson.vocabulary.slice(0,5).map((word)=><span key={word.word}><b>{word.word}</b><small>{word.meaning}</small></span>)}</div>
      </div>
    </section>
  </section>;
}
