import { useEffect, useState } from "react";
import type { Lesson } from "./course";

type Props = { lesson: Lesson };
type VideoResource = { title: string; description: string; youtubeId?: string };
const videoLibrary: Record<string, VideoResource> = {
  "a1-01": {
    title: "BBC Learning English · آشنایی و معرفی خود",
    description: "نمونهٔ ویدئوی آموزشی برای شروع مکالمه و معرفی خود. پخش این ویدئو به اینترنت نیاز دارد.",
    youtubeId: "I_tRSrPru94",
  },
};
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
    setVoiceAvailable("speechSynthesis" in window);
    return () => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); };
  }, [lesson.id]);
  const play = (text: string) => {
    const ok = speak(text);
    setSpeaking(ok);
    if (ok) window.setTimeout(() => setSpeaking(false), Math.max(1300, text.length * 95));
  };
  const video = videoLibrary[lesson.id];
  return <section className="media-lesson" aria-label="درس ترکیبی تصویر، ویدئو، صوت و متن">
    <div className="media-head"><div><small>SEE · WATCH · LISTEN · READ</small><h2>مسیر یادگیری چهاررسانه‌ای</h2></div><span className="media-chip">۴ شیوه در یک درس</span></div>
    <div className="media-steps" aria-label="چهار مرحله یادگیری">
      <span className="step-active"><i>01</i> تصویر</span><span className={video ? "step-active" : ""}><i>02</i> ویدئو</span><span className="step-active"><i>03</i> صوت</span><span className="step-active"><i>04</i> متن</span>
    </div>
    <section className="media-module">
      <div className="media-module-heading"><span>01</span><div><small>LOOK & UNDERSTAND</small><b>تصویر مفهومی</b></div></div>
      <div className="visual-stage">
        {lesson.id === "a1-01" ? <div className="scene conversation-scene">
          <div className="scene-sun"/><div className="person person-one"><i/><b/><span/></div><div className="person person-two"><i/><b/><span/></div>
          <div className="speech-bubble bubble-one"><b>Hello!</b><small>سلام!</small></div><div className="speech-bubble bubble-two"><b>My name is Sara.</b><small>اسم من سارا است.</small></div>
          <div className="scene-caption">A FIRST MEETING · اولین آشنایی</div>
        </div> : lesson.id === "a1-02" ? <div className="scene alphabet-scene">
          <div className="alphabet-feature">Aa</div><div className="alphabet-side"><b>Bb</b><b>Cc</b><b>Dd</b><b>Ee</b><b>Ff</b></div><div className="scene-caption">26 LETTERS · 5 MAIN VOWELS</div>
        </div> : <div className="scene grammar-scene">
          <div className="grammar-node"><b>{lesson.vocabulary[0]?.word ?? "WORD"}</b><span>{lesson.vocabulary[0]?.meaning ?? "واژه"}</span><strong>01</strong></div>
          <div className="grammar-node"><b>{lesson.vocabulary[1]?.word ?? "PHRASE"}</b><span>{lesson.vocabulary[1]?.meaning ?? "عبارت"}</span><strong>02</strong></div>
          <div className="grammar-node"><b>{lesson.vocabulary[2]?.word ?? "PRACTICE"}</b><span>{lesson.vocabulary[2]?.meaning ?? "تمرین"}</span><strong>03</strong></div>
          <div className="scene-caption">VISUAL VOCABULARY · واژگان تصویری</div>
        </div>}
      </div>
      <p className="media-guidance">ابتدا تصویر را نگاه کن و مفهوم را حدس بزن؛ بعد سراغ ویدئو و تلفظ برو.</p>
    </section>
    <section className="media-module">
      <div className="media-module-heading"><span>02</span><div><small>WATCH & UNDERSTAND</small><b>ویدئوی آموزشی</b></div><em className={video ? "media-status available" : "media-status pending"}>{video ? "ویدئو موجود" : "در حال آماده‌سازی"}</em></div>
      {video?.youtubeId ? <>
        <div className="video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0&modestbranding=1`} title={video.title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>
        <div className="video-caption"><b>{video.title}</b><span>{video.description}</span><a href={`https://www.youtube.com/watch?v=${video.youtubeId}`} target="_blank" rel="noreferrer">باز کردن ویدئو در YouTube ↗</a></div>
      </> : <div className="video-coming"><b>ویدئوی اختصاصی «{lesson.title}» هنوز به این درس افزوده نشده است.</b><span>جایگاه ویدئو در ساختار همهٔ درس‌ها آماده است؛ برای تکمیل این بخش باید ویدئوی مرتبط، بازبینی‌شده و دارای مجوز انتخاب یا تولید شود. این قسمت را با ویدئوی نامرتبط یا منبع تأییدنشده پر نمی‌کنیم.</span></div>}
    </section>
    <section className="media-module">
      <div className="media-module-heading"><span>03</span><div><small>LISTEN & REPEAT</small><b>شنیدن و تکرار تلفظ</b></div><em className={voiceAvailable ? "media-status available" : "media-status pending"}>{voiceAvailable ? "صدای دستگاه" : "صوت در دسترس نیست"}</em></div>
      {lesson.phrases.slice(0, 4).map((phrase, index) => <div className="audio-line" key={phrase.en}><span>{String(index + 1).padStart(2, "0")}</span><div><b dir="ltr">{phrase.en}</b><small>{phrase.fa}</small></div><button type="button" disabled={!voiceAvailable} onClick={() => play(phrase.en)} aria-label={"پخش تلفظ " + phrase.en}>▶</button></div>)}
      <p className="audio-note">{speaking ? "در حال پخش تلفظ با صدای انگلیسی دستگاه…" : "فعلاً تلفظ با موتور گفتار دستگاه تولید می‌شود؛ صدای ضبط‌شدهٔ مدرس و فایل شنیداری اختصاصی هنوز در حال تولید است."}</p>
    </section>
    <section className="media-module">
      <div className="media-module-heading"><span>04</span><div><small>READ & PRACTICE</small><b>متن، معنی و واژگان</b></div></div>
      <div className="media-text-panel">
        <p className="media-objective">{lesson.objective}</p>
        {lesson.phrases.slice(0, 3).map((phrase) => <article key={phrase.en}><b dir="ltr">{phrase.en}</b><span>{phrase.fa}</span></article>)}
        <div className="media-word-row">{lesson.vocabulary.slice(0, 5).map((word) => <span key={word.word}><b dir="ltr">{word.word}</b><small>{word.meaning}</small></span>)}</div>
      </div>
    </section>
    <p className="media-flow-note">ترتیب پیشنهادی: تصویر را ببین ← ویدئو را تماشا کن ← گوش بده و تکرار کن ← متن را بخوان و تمرین را انجام بده.</p>
  </section>;
}
