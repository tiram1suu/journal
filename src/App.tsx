import { useMemo, useRef, useState } from 'react';
import { LeafThrough, type LeafThroughHandle } from 'leafthrough/react';
import { ArrowLeft, ArrowRight, BookOpen, Grid3X3, Info, Palette, Sparkles, X } from 'lucide-react';
import { years, sources } from './data';

const ink = '#282720';
const paper = '#f6f3ec';
const muted = '#8b867c';
const allColors = years.flatMap(y => y.colors);

function escapeSvg(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function pageSvg(year: number, colors: {name:string;hex:string;note:string}[], mood: string, story: string, index: number) {
  const cover = index === 0;
  const back = index === years.length + 1;
  const safe = escapeSvg;
  const paletteStrip = allColors.map(c => c.hex).join(',');
  const mini = allColors.map((c,i) => `<rect x="${72+i*31}" y="1090" width="27" height="13" rx="2" fill="${c.hex}"/>`).join('');
  const chips = colors.map((c,i) => {
    const x = colors.length === 1 ? 72 : 72 + i*382;
    const w = colors.length === 1 ? 756 : 374;
    return `<rect x="${x}" y="340" width="${w}" height="400" rx="4" fill="${c.hex}"/>
      <text x="${x+24}" y="790" font-family="Arial,sans-serif" font-size="17" letter-spacing="2" fill="#77736b">${safe(c.name.toUpperCase())}</text>
      <text x="${x+24}" y="826" font-family="Arial,sans-serif" font-size="20" fill="#38362f">${safe(c.hex.toUpperCase())}</text>`;
  }).join('');
  let body = '';
  if (cover) {
    body = `
      <text x="72" y="270" font-family="Georgia,serif" font-size="104" fill="${ink}">Палитра</text>
      <text x="72" y="374" font-family="Georgia,serif" font-size="104" font-style="italic" fill="${ink}">десятилетия</text>
      <text x="78" y="440" font-family="Arial,sans-serif" font-size="18" letter-spacing="5" fill="${muted}">PANTONE COLOR OF THE YEAR</text>
      <rect x="72" y="510" width="756" height="390" fill="#d9c9b7"/>
      <path d="M72 510H324V900H72Z" fill="#a47764"/><path d="M324 510H576V900H324Z" fill="#f0eee9"/><path d="M576 510H828V900H576Z" fill="#6667ab"/>
      <text x="72" y="990" font-family="Georgia,serif" font-size="34" fill="${ink}">21 год визуальной истории.</text>
      <text x="72" y="1035" font-family="Arial,sans-serif" font-size="17" letter-spacing="3" fill="${muted}">2006 — 2026  /  ЦВЕТ КАК ЯЗЫК ЭПОХИ</text>`;
  } else if (back) {
    body = `
      <text x="72" y="230" font-family="Arial,sans-serif" font-size="18" letter-spacing="4" fill="${muted}">ПОСЛЕСЛОВИЕ</text>
      <text x="72" y="350" font-family="Georgia,serif" font-size="76" fill="${ink}">Цвет — это</text>
      <text x="72" y="438" font-family="Georgia,serif" font-size="76" font-style="italic" fill="${ink}">память времени.</text>
      <text x="72" y="535" font-family="Arial,sans-serif" font-size="22" fill="#68645c">От природных нейтралов к цифровым оттенкам,</text>
      <text x="72" y="570" font-family="Arial,sans-serif" font-size="22" fill="#68645c">от уверенности к заботе — палитра меняется</text>
      <text x="72" y="605" font-family="Arial,sans-serif" font-size="22" fill="#68645c">вместе с тем, как меняемся мы.</text>
      <rect x="72" y="700" width="756" height="180" rx="3" fill="#e9e4da"/>
      ${allColors.map((c,i)=>`<rect x="${72+(i%21)*36}" y="${700+Math.floor(i/21)*90}" width="32" height="180" fill="${c.hex}"/>`).join('')}
      <text x="72" y="990" font-family="Georgia,serif" font-size="30" fill="${ink}">Конец выпуска · 01 / 2026</text>`;
  } else {
    const col = colors[0];
    body = `
      <text x="72" y="222" font-family="Georgia,serif" font-size="124" fill="${ink}">${year}</text>
      <text x="78" y="270" font-family="Arial,sans-serif" font-size="18" letter-spacing="4" fill="${muted}">ЦВЕТ ГОДА  /  ${String(index).padStart(2,'0')}</text>
      ${chips}
      <text x="72" y="900" font-family="Georgia,serif" font-size="38" fill="${ink}">${safe(mood)}</text>
      <text x="72" y="950" font-family="Arial,sans-serif" font-size="19" fill="#6f6a61">${safe(story.slice(0,88))}</text>
      <text x="72" y="980" font-family="Arial,sans-serif" font-size="19" fill="#6f6a61">${safe(story.slice(88,176))}</text>
      <path d="M72 1030H828" stroke="#d7d1c6" stroke-width="2"/>
      ${mini}`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
    <rect width="900" height="1200" fill="${paper}"/>
    <text x="72" y="76" font-family="Arial,sans-serif" font-size="16" letter-spacing="4" fill="${muted}">P A L I T R A   /   ${cover?'SPECIAL EDITION':back?'ENDPAPER':'PANTONE COLOR ARCHIVE'}</text>
    <path d="M72 104H828" stroke="#d5d0c6" stroke-width="2"/>
    ${body}
    <text x="828" y="1150" text-anchor="end" font-family="Arial,sans-serif" font-size="15" letter-spacing="2" fill="#aaa397">PALITRA  •  ${index+1}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

export default function App() {
  const book = useRef<LeafThroughHandle>(null);
  const [page,setPage] = useState(0);
  const [showIndex,setShowIndex] = useState(false);
  const pages = useMemo(() => [
    pageSvg(0,[],'','',0),
    ...years.map((y,i)=>pageSvg(y.year,y.colors,y.mood,y.story,i+1)),
    pageSvg(0,[],'','',years.length+1)
  ],[]);
  const isCover = page === 0;
  const isBack = page >= years.length + 1;
  const activeYear = years[Math.min(Math.max(page-1,0),years.length-1)];
  const progress = Math.min(100, ((page+1)/pages.length)*100);
  const next = () => book.current?.next();
  const prev = () => book.current?.prev();

  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark"><Palette size={16}/></span> PALITRA <span className="brand-light">/ JOURNAL</span></a>
      <div className="top-meta"><span>ИССЛЕДОВАНИЕ ЦВЕТА</span><i/> ВЫПУСК № 01 · 2026</div>
      <button className="index-toggle" onClick={()=>setShowIndex(v=>!v)}><Grid3X3 size={15}/><span>Содержание</span></button>
    </header>

    <section className="intro">
      <div className="eyebrow"><Sparkles size={13}/> ЦВЕТ КАК ОТРАЖЕНИЕ ВРЕМЕНИ</div>
      <h1>21 год. <em>Одна палитра.</em></h1>
      <p>Архив Pantone Color of the Year — визуальная хроника настроений с 2006 по 2026 год.</p>
      <div className="intro-rule"><span>2006</span><i/><span>2026</span></div>
    </section>

    <section className="reader">
      <div className="reader-top"><span><BookOpen size={14}/> ИНТЕРАКТИВНЫЙ АРХИВ</span><span className="counter">{String(Math.min(page+1,pages.length)).padStart(2,'0')} <b>/</b> {String(pages.length).padStart(2,'0')}</span></div>
      <div className="book-stage"><div className="book-halo"/><LeafThrough ref={book} pages={pages} layout="spread" style={{height:'min(68vh, 760px)',width:'100%'}} onPageChange={(d:any)=>setPage(d.page)} label="Палитра десятилетия — журнал о цветах Pantone"/></div>
      <div className="reader-controls">
        <button className="round-control" onClick={prev} aria-label="Предыдущая страница"><ArrowLeft size={18}/></button>
        <div className="progress-wrap"><div className="progress-track"><div className="progress-fill" style={{width:`${progress}%`}}/></div><span>{isCover?'ОБЛОЖКА':isBack?'ПОСЛЕСЛОВИЕ':activeYear.year+' · '+activeYear.mood.toUpperCase()}</span></div>
        <button className="round-control dark" onClick={next} aria-label="Следующая страница"><ArrowRight size={18}/></button>
      </div>
      <p className="reader-hint">Листайте мышью, касанием или стрелками</p>
    </section>

    {!isCover && !isBack && <section className="year-note">
      <div><span className="eyebrow">ЗАМЕТКИ К ГОДУ</span><h2>{activeYear.year} <em>{activeYear.mood}</em></h2><p>{activeYear.story}</p><span className="note-index">PANTONE COLOR OF THE YEAR · {String(activeYear.year).slice(2)}</span></div>
      <div className="swatch-list">{activeYear.colors.map(c=><div className="swatch" key={c.name}><span style={{background:c.hex}}/><div><b>{c.name}</b><small>{c.hex} · {c.note}</small></div></div>)}</div>
    </section>}

    <section className="palette-story">
      <div className="section-heading"><div><span className="eyebrow">21 ГОД В ОДНОМ ВЗГЛЯДЕ</span><h2>Как менялся <em>цвет времени</em></h2></div><p>Каждый год — отдельный оттенок эпохи. Вместе они складываются в визуальную историю.</p></div>
      <div className="timeline" aria-label="Палитра Pantone с 2006 по 2026 год">
        {years.map(y=><button key={y.year} className="timeline-year" title={`${y.year}: ${y.colors.map(c=>c.name).join(' / ')}`} onClick={()=>{book.current?.goTo(years.findIndex(v=>v.year===y.year)+1);setPage(years.findIndex(v=>v.year===y.year)+1);window.scrollTo({top:0,behavior:'smooth'});}}>
          <span className="timeline-swatch">{y.colors.map((c,i)=><i key={c.name} style={{background:c.hex,flex:1}}/>)}</span><small>{String(y.year).slice(2)}</small>
        </button>)}
      </div>
      <div className="timeline-labels"><span>2006 · Sand Dollar</span><span>2026 · Cloud Dancer</span></div>
      <div className="palette-foot"><span>{allColors.length} ОБРАЗЦА</span><span>21 ГОД</span><span>2 ДВОЙНЫХ ЦВЕТОВЫХ ДУЭТА</span></div>
    </section>

    <footer><div className="footer-left"><Info size={14}/> HEX-коды — экранные ориентиры, не замена физическим образцам Pantone.</div><div>ИСТОЧНИКИ — В КОНЦЕ СТРАНИЦЫ</div></footer>
    {showIndex && <div className="overlay" onClick={()=>setShowIndex(false)}><aside className="index-panel" onClick={e=>e.stopPropagation()}>
      <div className="panel-head"><div><span className="eyebrow">НАВИГАЦИЯ ПО ВЫПУСКУ</span><h2>Содержание</h2></div><button className="close" onClick={()=>setShowIndex(false)}><X/></button></div>
      <button className="index-item" onClick={()=>{book.current?.goTo(0);setPage(0);setShowIndex(false)}}><b>00</b><span>Обложка</span><small>Вступление</small></button>
      {years.map((y,i)=><button className="index-item" key={y.year} onClick={()=>{book.current?.goTo(i+1);setPage(i+1);setShowIndex(false)}}><b>{String(i+1).padStart(2,'0')}</b><span>{y.year} · {y.colors.map(c=>c.name).join(' / ')}</span><small>{y.mood}</small><i style={{background:y.colors[0].hex}}/></button>)}
      <button className="index-item" onClick={()=>{book.current?.goTo(years.length+1);setPage(years.length+1);setShowIndex(false)}}><b>22</b><span>Послесловие</span><small>Цвет как память времени</small></button>
    </aside></div>}
    <section className="sources"><span>ИСТОЧНИКИ И ДАЛЬНЕЙШЕЕ ЧТЕНИЕ</span>{sources.map(s=><a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.label} ↗</a>)}</section>
  </main>;
}
