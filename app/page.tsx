"use client";

import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";

type Emotion = { label: string; face: string; color: string };
type Entry = { id: number; createdAt: string; emotion?: string; intensity?: number; memo?: string };
type StoneSpot = { left: string; bottom: string; size: number; rotate: number };

const emotions: Emotion[] = [
  { label: "우울해요", face: "﹏﹏", color: "tone-clay" },
  { label: "불안해요", face: "•́ ₃ •̀", color: "tone-sand" },
  { label: "무기력해요", face: "－ －", color: "tone-stone" },
  { label: "지쳤어요", face: "ᴗ ᴗ", color: "tone-moss" },
  { label: "외로워요", face: "·  ·", color: "tone-blue" },
  { label: "답답해요", face: "╥﹏╥", color: "tone-lilac" },
  { label: "화가 나요", face: "•̀ᴗ•́", color: "tone-rose" },
  { label: "서운해요", face: "˘̩̩̩ε˘̩̩̩", color: "tone-peach" },
  { label: "멍해요", face: "•  •", color: "tone-cream" },
  { label: "복잡해요", face: "×  ×", color: "tone-olive" },
  { label: "편안해요", face: "⌒  ⌒", color: "tone-apricot" },
  { label: "조용해요", face: "˘  ˘", color: "tone-beige" },
  { label: "조금 나아졌어요", face: "⌒ᴗ⌒", color: "tone-coral" },
  { label: "행복해요", face: "•ᴗ•", color: "tone-yellow" },
  { label: "감사해요", face: "˶ᵔ ᵕ ᵔ˶", color: "tone-green" },
  { label: "기대돼요", face: "✦  ✦", color: "tone-sky" },
  { label: "뿌듯해요", face: "˶•̀ ᴗ •́˶", color: "tone-orange" },
  { label: "사랑스러워요", face: "♡  ♡", color: "tone-pink" },
  { label: "모르겠어요", face: "?  ?", color: "tone-gray" },
  { label: "아무 느낌 없어요", face: "－ －", color: "tone-neutral" },
];

const sampleEntries: Entry[] = [
  { id: 1, createdAt: "2026-12-18", emotion: "지쳤어요", intensity: 3, memo: "오늘은 일찍 집에 왔다." },
  { id: 2, createdAt: "2026-12-12", emotion: "조용해요", memo: "창문을 열어두었다." },
];

const stoneSpots: StoneSpot[] = [
  { left: "57%", bottom: "18%", size: 0.72, rotate: -8 },
  { left: "69%", bottom: "14%", size: 0.56, rotate: 9 },
  { left: "43%", bottom: "11%", size: 0.5, rotate: -14 },
  { left: "80%", bottom: "9%", size: 0.42, rotate: 6 },
];

function formatDate(date: string) {
  return new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric", weekday: "short" }).format(new Date(`${date}T12:00:00`));
}

export default function Home() {
  const [entries, setEntries] = useState<Entry[]>(sampleEntries);
  const [mode, setMode] = useState<"home" | "write" | "archive">("home");
  const [selectedEmotion, setSelectedEmotion] = useState<Emotion | undefined>();
  const [intensity, setIntensity] = useState<number>();
  const [memo, setMemo] = useState("");
  const [saved, setSaved] = useState(false);
  const [stones, setStones] = useState<number[]>([]);
  const [activeStone, setActiveStone] = useState<number | null>(null);
  const [hedgehogMessage, setHedgehogMessage] = useState("도치와 돌이 조용히 곁에 있어요.");

  useEffect(() => {
    const savedEntries = window.localStorage.getItem("dochigyeot-entries");
    if (savedEntries) setEntries(JSON.parse(savedEntries));
  }, []);

  const today = useMemo(() => new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric", weekday: "short" }).format(new Date()), []);
  const canSave = Boolean(selectedEmotion || intensity || memo.trim());

  function saveEntry() {
    if (!canSave) return;
    const next = [{ id: Date.now(), createdAt: new Date().toISOString().slice(0, 10), emotion: selectedEmotion?.label, intensity, memo: memo.trim() }, ...entries];
    setEntries(next);
    window.localStorage.setItem("dochigyeot-entries", JSON.stringify(next));
    setSaved(true);
  }

  function resetWriter() {
    setSelectedEmotion(undefined);
    setIntensity(undefined);
    setMemo("");
    setSaved(false);
  }

  function addStone() {
    if (stones.length >= stoneSpots.length) return;
    setStones((current) => [...current, current.length]);
    setHedgehogMessage("돌 하나가 더 곁에 놓였어요.");
  }

  function touchStone(index: number) {
    setActiveStone(index);
    setHedgehogMessage(index % 2 === 0 ? "도치가 돌을 살짝 바라봐요." : "돌이 따뜻해졌어요.");
    window.setTimeout(() => setActiveStone(null), 700);
  }

  return (
    <main className="app-shell">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />
      <section className="phone-frame">
        <header className="topbar">
          <button className="brand" onClick={() => { resetWriter(); setMode("home"); }} aria-label="홈으로 이동">
            <span className="brand-dot">◌</span> 도치곁
          </button>
          <button className="archive-link" onClick={() => setMode(mode === "archive" ? "home" : "archive")}>{mode === "archive" ? "돌아가기" : "기록 보기"}</button>
        </header>

        {mode === "home" && (
          <div className="home-view fade-in">
            <div className="greeting"><span>{today}</span><span className="tiny-spark">✦</span></div>
            <div className="hero-copy"><p>오늘의 흔적을</p><h1>하나만 남겨볼까요?</h1></div>
            <div className="scene interactive-scene" onClick={() => setHedgehogMessage("오늘도 여기서 잠깐 쉬어가요.")}>
              <img className="main-scene-image" src="/illustrations/dochigyeot-main.png" alt="색연필로 그린 따뜻한 방과 작은 고슴도치" />
              {stones.map((stoneIndex) => {
                const spot = stoneSpots[stoneIndex];
                return <button key={stoneIndex} className={`scene-stone ${activeStone === stoneIndex ? "is-petted" : ""}`} style={{ left: spot.left, bottom: spot.bottom, "--stone-scale": spot.size, "--stone-rotate": `${spot.rotate}deg` } as CSSProperties} onClick={(event) => { event.stopPropagation(); touchStone(stoneIndex); }} aria-label={`${stoneIndex + 1}번째 돌 만져보기`}><img src="/illustrations/stone-character.png" alt="" /></button>;
              })}
            </div>
            <div className="scene-actions"><button className="stone-button" onClick={addStone} disabled={stones.length >= stoneSpots.length}>돌 하나 더 놓기 <span>＋</span></button><span className="stone-count">{stones.length} / {stoneSpots.length}</span></div>
            <p className="scene-note">{hedgehogMessage}</p>
            <button className="primary-button" onClick={() => setMode("write")}>기록 남기기 <span>→</span></button>
            <p className="quiet-note">길게 쓰지 않아도 괜찮아요.</p>
          </div>
        )}

        {mode === "write" && (
          <div className="write-view fade-in">
            {!saved ? <>
              <button className="back-button" onClick={() => { resetWriter(); setMode("home"); }}>← 홈으로</button>
              <div className="write-heading"><span className="mini-dochi"><img src="/illustrations/hedgehog-character.png" alt="" /></span><div><p>오늘은 어떤가요?</p><h2>하나만 골라도 충분해요.</h2></div></div>
              <section className="input-section"><label htmlFor="emotion-select">감정 <small>선택</small></label><p className="input-hint">지금 가장 가까운 마음 하나를 골라주세요.</p><div className="emotion-select-wrap"><span className="emotion-select-face" aria-hidden="true">{selectedEmotion?.face ?? "·  ·"}</span><select id="emotion-select" value={selectedEmotion?.label ?? ""} onChange={(event) => setSelectedEmotion(emotions.find((emotion) => emotion.label === event.target.value))}><option value="">지금 마음을 골라주세요</option>{emotions.map((emotion) => <option key={emotion.label} value={emotion.label}>{emotion.face}  {emotion.label}</option>)}</select></div></section>
              <section className="input-section"><label>강도 <small>선택</small></label><div className="intensity-scroll" role="group" aria-label="감정 강도 선택">{[1, 2, 3, 4, 5].map((level) => <button key={level} className={intensity === level ? "selected" : ""} onClick={() => setIntensity(level)} aria-label={`강도 ${level}`}><i style={{ width: `${24 + level * 5}px`, height: `${24 + level * 5}px` }} />{level}</button>)}</div></section>
              <section className="input-section"><label htmlFor="memo">메모 <small>선택</small></label><textarea id="memo" value={memo} onChange={(event) => setMemo(event.target.value)} placeholder="오늘의 한 단어 또는 짧은 문장" maxLength={240} /></section>
              <button className={`primary-button save-button ${!canSave ? "disabled" : ""}`} onClick={saveEntry}>이대로 남기기 <span>→</span></button>
            </> : <div className="saved-state"><div className="saved-illustration"><div className="saved-dochi"><img src="/illustrations/hedgehog-character.png" alt="" /></div><div className="saved-stone"><img src="/illustrations/stone-character.png" alt="" /></div></div><p>오늘의 흔적을 남겼어요.</p><h2>지금은 더 하지 않아도 괜찮아요.</h2><button className="secondary-button" onClick={() => { resetWriter(); setMode("home"); }}>홈으로 돌아가기</button></div>}
          </div>
        )}

        {mode === "archive" && (
          <div className="archive-view fade-in"><div className="archive-heading"><p>천천히 돌아보는 곳</p><h2>남겨둔 흔적들</h2></div><div className="entry-list">{entries.map((entry) => <article className="entry-card" key={entry.id}><div className="entry-date">{formatDate(entry.createdAt)}</div>{entry.emotion && <span className="entry-emotion">{entry.emotion}</span>}{entry.intensity && <span className="entry-intensity">강도 {entry.intensity}</span>}{entry.memo && <p>{entry.memo}</p>}</article>)}</div>{entries.length === 0 && <p className="empty-state">아직 남겨둔 흔적이 없어요.<br />급하지 않게, 하나씩 남겨보세요.</p>}</div>
        )}
      </section>
    </main>
  );
}

