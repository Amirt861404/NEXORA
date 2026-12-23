import { useEffect, useState } from "react";
import type { Lesson } from "./course";

type Props = { lesson: Lesson };
function speak(text: string, rate = 0.82) {
  if (!("speechSynthesis" in window)) return false;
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
    const update = () => setVoiceAvailable("speechSynthesis" in window);
    update();
    return () => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); };
  }, [lesson.id]);
  const play = (text: string) => {
    const ok = speak(text);
    setSpeaking(ok);
    if (ok) window.setTimeout(() => setSpeaking(false), Math.max(1300, text.length * 95));
  };
  return <section className="media-lesson" aria-label="آموزش تصویری و صوتی">
    <div className="media-head"><div><small>SEE · READ · LISTEN</small><h2>یادگیری چندرسانه‌ای</h2></div><span className="media-chip">تصویر + متن + صدا</span></div>
    <div className="visual-stage">
      {lesson.id === "a1-01" ? <div className="scene conversation-scene">
        <div className="scene-sun"/><div className="person person-one"><i/><b/><span/></div><div className="person person-two"><i/><b/><span/></div>
        <div className="speech-bubble bubble-one"><b>Hello!</b><small>سلام!</small></div><div className="speech-bubble bubble-two"><b>My name is Sara.</b><small>اسم من سارا است.</small></div>
        <div className="scene-caption">A FIRST MEETING · اولین آشنایی</div>
      </div> : lesson.id === "a1-02" ? <div className="scene alphabet-scene">
        <div className="alphabet-feature">Aa</div><div className="alphabet-side"><b>Bb</b><b>Cc</b><b>Dd</b><b>Ee</b><b>Ff</b></div><div className="scene-caption">26 LETTERS · 5 MAIN VOWELS</div>
      </div> : <div className="scene grammar-scene">
        <div className="grammar-node"><b>I</b><span>من</span><strong>AM</strong></div><div className="grammar-node"><b>HE / SHE / IT</b><span>او / آن</span><strong>IS</strong></div><div className="grammar-node"><b>YOU / WE / THEY</b><span>تو / ما / آن‌ها</span><strong>ARE</strong></div><div className="scene-caption">BUILD A SENTENCE · جمله بساز</div>
      </div>}
    </div>
    <div className="media-instructions"><span>01</span><p>اول تصویر را ببین و مفهوم را حدس بزن؛ سپس عبارت انگلیسی را بخوان و معنی فارسی را مرور کن.</p></div>
    <div className="video-practice">
      <div className="audio-title"><div><small>WATCH & UNDERSTAND</small><b>ویدئوی آموزشی درس</b></div><span className="voice-status">ویدئوی آنلاین</span></div>
      {lesson.id === "a1-01" ? <>
        <div className="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/I_tRSrPru94?rel=0&modestbranding=1" title="BBC Learning English — How to introduce yourself" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>
        <div className="video-caption"><b>BBC Learning English · Easy English Conversations</b><span>مکالمهٔ معرفی خود و آشنایی — برای دیدن ویدئو اتصال اینترنت لازم است.</span><a href="https://www.youtube.com/watch?v=I_tRSrPru94" target="_blank" rel="noreferrer">باز کردن ویدئو در YouTube ↗</a></div>
      </> : <div className="video-coming"><b>بخش ویدئوی این درس</b><span>برای این درس هنوز ویدئوی منتخب و دارای مجوز به مجموعه اضافه نشده است. محتوای تصویری، متنی و تمرین تلفظ آن در دسترس است.</span></div>}
    </div>
    <div className="audio-practice">
      <div className="audio-title"><div><small>LISTEN & REPEAT</small><b>به تلفظ گوش بده و تکرار کن</b></div><span className={voiceAvailable ? "voice-status ready" : "voice-status"}>{voiceAvailable ? "صدای دستگاه" : "صوت در دسترس نیست"}</span></div>
      {lesson.phrases.slice(0, 3).map((phrase, index) => <div className="audio-line" key={phrase.en}><span>{String(index + 1).padStart(2, "0")}</span><div><b dir="ltr">{phrase.en}</b><small>{phrase.fa}</small></div><button type="button" disabled={!voiceAvailable} onClick={() => play(phrase.en)} aria-label={"پخش تلفظ " + phrase.en}>▶</button></div>)}
      <p className="audio-note">{speaking ? "در حال پخش تلفظ با صدای انگلیسی دستگاه…" : "تلفظ با موتور گفتار سیستم انجام می‌شود؛ نوع صدا و امکان استفادهٔ آفلاین به دستگاه و بستهٔ صوتی نصب‌شده بستگی دارد."}</p>
    </div>
  </section>;
}
