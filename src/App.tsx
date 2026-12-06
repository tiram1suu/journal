import { useMemo, useRef, useState } from 'react';
import { LeafThrough, type LeafThroughHandle } from 'leafthrough/react';
import { ArrowLeft, ArrowRight, BookOpen, Grid3X3, Palette, Sparkles, X } from 'lucide-react';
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
  const primary = colors[0]?.hex ?? '#a47764';
  const secondary = colors[1]?.hex ?? '#d9c9b7';
  const isPair = colors.length > 1;
  const colorCards = colors.map((c,i) => {
    const x = isPair ? 72 + i*390 : 72;
    const w = isPair ? 366 : 756;
    return `<rect x="${x}" y="390" width="${w}" height="350" rx="3" fill="${c.hex}"/>
      <text x="${x+22}" y="778" font-family="Arial,sans-serif" font-size="16" letter-spacing="2" fill="#77736b">${safe(c.name.toUpperCase())}</text>
      <text x="${x+22}" y="812" font-family="Arial,sans-serif" font-size="20" fill="#38362f">${safe(c.hex.toUpperCase())}</text>`;
  }).join('');
  const chips = colors.map((c,i)=>`<rect x="${72+i*150}" y="1050" width="130" height="22" rx="2" fill="${c.hex}"/>`).join('');
  const variant = (index - 1 + 5) % 5;
  const art = [
    `<rect x="520" y="145" width="290" height="210" fill="${secondary}" opacity=".72"/>
      <circle cx="650" cy="275" r="118" fill="${primary}"/>
      <circle cx="650" cy="275" r="74" fill="none" stroke="#f6f3ec" stroke-width="2"/>
      <path d="M75 345 C210 175 340 190 430 330 S650 465 825 300" fill="none" stroke="${primary}" stroke-width="24" opacity=".22"/>`,
    `<rect x="72" y="145" width="756" height="210" fill="${primary}"/>
      <path d="M72 320 L300 145 L520 355 L700 170 L828 285" fill="none" stroke="#f6f3ec" stroke-width="34" opacity=".72"/>
      <circle cx="700" cy="250" r="92" fill="${secondary}" opacity=".9"/>
      <path d="M95 175H430M95 205H340M95 235H280" stroke="#f6f3ec" stroke-width="5" opacity=".6"/>`,
    `<circle cx="260" cy="250" r="150" fill="${primary}"/>
      <circle cx="260" cy="250" r="108" fill="none" stroke="${secondary}" stroke-width="32"/>
      <circle cx="260" cy="250" r="55" fill="${paper}"/>
      <path d="M480 145H828V355H480Z" fill="${secondary}"/>
      <path d="M515 180H790M515 220H760M515 260H730M515 300H700" stroke="${primary}" stroke-width="14" opacity=".72"/>`,
    `<rect x="72" y="145" width="756" height="210" fill="${secondary}"/>
      <path d="M72 355V270 Q170 90 270 270 T470 270 T670 270 T828 270 V355Z" fill="${primary}"/>
      <path d="M72 310 Q170 130 270 310 T470 310 T670 310 T828 310" fill="none" stroke="#f6f3ec" stroke-width="5" opacity=".7"/>
      <circle cx="690" cy="205" r="46" fill="${paper}" opacity=".88"/>`,
    `<rect x="72" y="145" width="756" height="210" fill="${primary}"/>
      ${Array.from({length:12},(_,i)=>`<rect x="${92+i*62}" y="${160+(i%3)*18}" width="42" height="${160-(i%3)*28}" fill="${i%2===0?secondary:paper}" opacity=".88"/>`).join('')}
      <path d="M72 345H828" stroke="#f6f3ec" stroke-width="4" opacity=".75"/>`
  ][variant];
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
    const titleX = variant === 1 || variant === 3 ? 72 : 72;
    body = `
      ${art}
      <text x="72" y="365" font-family="Georgia,serif" font-size="126" fill="${ink}">${year}</text>
      <text x="78" y="385" font-family="Arial,sans-serif" font-size="16" letter-spacing="4" fill="${muted}">PANTONE COLOR OF THE YEAR</text>
      ${colorCards}
      <text x="72" y="890" font-family="Georgia,serif" font-size="42" fill="${ink}">${safe(mood)}</text>
      <text x="72" y="944" font-family="Arial,sans-serif" font-size="20" fill="#6f6a61">${safe(story.slice(0,88))}</text>
      <text x="72" y="976" font-family="Arial,sans-serif" font-size="20" fill="#6f6a61">${safe(story.slice(88,176))}</text>
      <path d="M72 1015H828" stroke="#d7d1c6" stroke-width="2"/>
      <text x="72" y="1045" font-family="Arial,sans-serif" font-size="14" letter-spacing="3" fill="${muted}">ОТТЕНОК ЭПОХИ  /  ${String(index).padStart(2,'0')}</text>
      ${chips}`;

  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
    <rect width="900" height="1200" fill="${paper}"/>
    <path d="M0 0H900V1200H0Z" fill="url(#grain)" opacity=".035"/>
    <defs><pattern id="grain" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="3" cy="4" r="1" fill="#282720"/><circle cx="13" cy="12" r=".7" fill="#282720"/></pattern></defs>
    <text x="72" y="76" font-family="Arial,sans-serif" font-size="16" letter-spacing="4" fill="${muted}">P A L I T R A   /   ${cover?'SPECIAL EDITION':back?'ENDPAPER':'COLOR STORIES'}</text>
    <path d="M72 104H828" stroke="#d5d0c6" stroke-width="2"/>
    ${body}
    <text x="828" y="1150" text-anchor="end" font-family="Arial,sans-serif" font-size="15" letter-spacing="2" fill="#aaa397">PALITRA  /  ${index+1}</text>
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
      <div className="book-stage"><div className="book-halo"/><LeafThrough ref={book} pages={pages} layout="auto" style={{height:'94svh',width:'100%'}} onPageChange={(d:any)=>setPage(d.page)} label="Палитра десятилетия — журнал о цветах Pantone"/></div>
      <div className="reader-controls">
        <button className="round-control" onClick={prev} aria-label="Предыдущая страница"><ArrowLeft size={18}/></button>
        <div className="progress-wrap"><div className="progress-track"><div className="progress-fill" style={{width:`${progress}%`}}/></div><span>{isCover?'ОБЛОЖКА':isBack?'ПОСЛЕСЛОВИЕ':activeYear.year+' · '+activeYear.mood.toUpperCase()}</span></div>
        <button className="round-control dark" onClick={next} aria-label="Следующая страница"><ArrowRight size={18}/></button>
      </div>
      <p className="reader-hint">Листайте мышью, касанием или стрелками</p>
    </section>

    {showIndex && <div className="overlay" onClick={()=>setShowIndex(false)}><aside className="index-panel" onClick={e=>e.stopPropagation()}>
      <div className="panel-head"><div><span className="eyebrow">НАВИГАЦИЯ ПО ВЫПУСКУ</span><h2>Содержание</h2></div><button className="close" onClick={()=>setShowIndex(false)}><X/></button></div>
      <button className="index-item" onClick={()=>{book.current?.goTo(0);setPage(0);setShowIndex(false)}}><b>00</b><span>Обложка</span><small>Вступление</small></button>
      {years.map((y,i)=><button className="index-item" key={y.year} onClick={()=>{book.current?.goTo(i+1);setPage(i+1);setShowIndex(false)}}><b>{String(i+1).padStart(2,'0')}</b><span>{y.year} · {y.colors.map(c=>c.name).join(' / ')}</span><small>{y.mood}</small><i style={{background:y.colors[0].hex}}/></button>)}
      <button className="index-item" onClick={()=>{book.current?.goTo(years.length+1);setPage(years.length+1);setShowIndex(false)}}><b>22</b><span>Послесловие</span><small>Цвет как память времени</small></button>
    </aside></div>}
    <section className="sources"><div className="sources-heading"><span className="sources-kicker">СПРАВОЧНЫЕ МАТЕРИАЛЫ</span><h2>Источники и чтение</h2><p>Материалы, использованные для подготовки цветового архива.</p></div><ol className="sources-list">{sources.map((s,i)=><li key={s.url}><span className="source-number">{String(i+1).padStart(2,'0')}</span><a href={s.url} target="_blank" rel="noreferrer"><span>{s.label}</span><small>{new URL(s.url).hostname.replace(/^www\./,'')}</small></a></li>)}</ol></section>
  </main>;
}
