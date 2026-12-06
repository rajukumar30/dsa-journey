'use client';

import { useState } from 'react';
import NavIcon from '../NavIcon';
import curriculum from '../curriculum.json';
import { useCurriculumProgress } from '../CurriculumProgress';

export default function Curriculum() {
  const [query, setQuery] = useState('');
  const [availableOnly, setAvailableOnly] = useState(false);
  const rows = useCurriculumProgress();
  const available = new Set(rows?.map(row => row.day) || []);
  const search = query.toLowerCase().trim();
  const filtered = curriculum.filter(d => (!availableOnly || available.has(d.day)) &&
    [d.day, 'day ' + d.day, d.topic, d.subtopic, d.practice, ...d.algorithms].some(value => String(value).toLowerCase().includes(search)));
  const groups = [...new Set(filtered.map(d => d.topic))];
  const links = [['Dashboard','/'],['Learn','/curriculum/' + (rows?.at(-1)?.day || 1)],['Curriculum','/curriculum'],['My progress','/?view=Progress']];

  return <>
    <header className="top"><a className="brand" href="/"><span className="logo" aria-hidden="true">[ ]</span><strong>DSA Journey</strong></a><span className="headercaption">JAVA LEARNING WORKSPACE</span></header>
    <nav className="navigation" aria-label="Main navigation">{links.map(([label, href]) => <a key={label} href={href} aria-current={label === 'Curriculum' ? 'page' : undefined}><NavIcon name={label}/><span className="navlabel">{label}</span></a>)}</nav>
    <main className="studio-roadmap">
      <div className="studio-roadmap-hero"><span className="studio-kicker">THE 60-DAY PATH</span><h1>Curriculum</h1><p>Find the topic you want to study, see what’s available now, or look ahead to what’s next.</p></div>
      <div className="studio-search-panel">
        <label htmlFor="topic-search">Find a day, topic or algorithm</label>
        <input id="topic-search" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Try “binary search” or “day 2”"/>
        <div className="studio-filters">
          <button type="button" aria-pressed={!availableOnly} onClick={() => setAvailableOnly(false)}>All days</button>
          <button type="button" aria-pressed={availableOnly} onClick={() => setAvailableOnly(true)}>Available now{rows ? ' (' + available.size + ')' : ''}</button>
          <small role="status">{filtered.length} {filtered.length === 1 ? 'day' : 'days'}</small>
        </div>
      </div>
      {groups.length === 0 && <p>No days match your filters.</p>}
      {groups.map(topic => <section key={topic} className="studio-road-group"><h2>{topic}</h2>
        {filtered.filter(d => d.topic === topic).map(d => <details key={d.day}>
          <summary><span className="studio-index">{String(d.day).padStart(2,'0')}</span><strong>{d.subtopic}</strong>{rows && <span className="studio-status" data-ready={available.has(d.day)}>{available.has(d.day) ? 'Available' : 'Upcoming'}</span>}<span className="studio-disclosure" aria-hidden="true">+</span></summary>
          <div className="studio-road-detail"><p>{d.algorithms.join(' · ')}</p><p>Suggested practice: {d.practice}</p><a href={'/curriculum/' + d.day}>{available.has(d.day) ? 'Open Day ' + d.day : 'View syllabus'} →</a></div>
        </details>)}
      </section>)}
    </main>
  </>;
}
