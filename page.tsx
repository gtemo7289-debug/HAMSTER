'use client';

import { useMemo, useState } from 'react';

const videos = [
  { id: 1, title: 'فيديو تجريبي مرخص', category: 'الأكثر مشاهدة', description: 'مكان مخصص لمحتوى تجريبي مرخص.' },
  { id: 2, title: 'عرض توضيحي للمنصة', category: 'جديد', description: 'بطاقة تجريبية لتوضيح شكل الموقع.' },
  { id: 3, title: 'محتوى تجريبي', category: 'مميز', description: 'استبدل هذا العنصر بفيديو تملك حق نشره.' }
];

export default function Home() {
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('الكل');
  const categories = ['الكل', 'الأكثر مشاهدة', 'جديد', 'مميز'];
  const filtered = useMemo(() => videos.filter(v =>
    (category === 'الكل' || v.category === category) &&
    v.title.toLowerCase().includes(query.toLowerCase())
  ), [query, category]);

  if (!ageConfirmed) return <main className="gate"><section className="gateCard">
    <div className="brand">HAMSTER</div><h1>محتوى للبالغين فقط</h1>
    <p>هذه شاشة تأكيد عمر أولية وليست وسيلة تحقق قانونية من العمر.</p>
    <button onClick={() => setAgeConfirmed(true)}>أؤكد أن عمري 18 عامًا أو أكثر</button>
    <p className="muted">إذا لم تكن بالغًا، غادر هذه الصفحة.</p>
  </section></main>;

  return <main className="page">
    <header><div className="brand">HAMSTER</div><span>منصة الفيديو</span></header>
    <section className="hero"><p className="eyebrow">مرحبًا بك</p><h1>اكتشف الفيديوهات</h1><p>واجهة تجريبية قابلة للتطوير.</p></section>
    <section className="controls">
      <input aria-label="بحث" placeholder="ابحث عن فيديو..." value={query} onChange={e => setQuery(e.target.value)} />
      <div className="categories">{categories.map(c => <button className={category === c ? 'active' : ''} key={c} onClick={() => setCategory(c)}>{c}</button>)}</div>
    </section>
    <section className="grid">{filtered.map(v => <article className="video" key={v.id}>
      <div className="thumb"><span>▶</span></div><div className="videoInfo"><small>{v.category}</small><h2>{v.title}</h2><p>{v.description}</p></div>
    </article>)}</section>
    <footer>HAMSTER · نسخة أولية للتطوير</footer>
  </main>;
}
