'use client';

import { useState } from 'react';
import curriculum from './curriculum.json';
import { useCurriculumProgress } from './CurriculumProgress';
import NavIcon from './NavIcon';

const samples = [[8, 3, 6, 1, 4], [4, 3, 6, 1, 8], [4, 1, 6, 3, 8]];
const captions = ['Start at the two ends.', 'Swap the ends. Move both pointers in.', 'Swap indices 1 and 3. The middle stays put.'];

function LinkArrow({ className }) {
  return <svg className={className} aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 12.5 12.5 3.5M5 3.5h7.5V11"/></svg>;
}

function ArrayPreview() {
  const [step, setStep] = useState(0);
  const focus = step === 0 ? [0, 4] : step === 1 ? [1, 3] : [2, 2];
  return (
    <div className="array-preview">
      <div className="array-preview-top"><span><i aria-hidden="true" /> ARRAY WARM-UP</span><span>{step + 1} / {samples.length}</span></div>
      <div className="array-preview-title">Reverse in place</div>
      <div className="array-preview-grid" aria-label={'Array: ' + samples[step].join(', ')}>
        {samples[step].map((n, i) => (
          <div className={focus.includes(i) ? 'is-focused' : undefined} key={i}><small>{i}</small><strong>{n}</strong></div>
        ))}
      </div>
      <div className="array-preview-bottom"><span aria-live="polite">{captions[step]}</span><button type="button" onClick={() => setStep((step + 1) % samples.length)}>{step === 2 ? 'Reset' : 'Step →'}</button></div>
    </div>
  );
}

export default function LearningDashboard() {
  const rows = useCurriculumProgress();
  if (!rows) return <div className="studio-dashboard"><p role="status">Loading your learning dashboard…</p></div>;
  const latest = rows.at(-1);
  const day = latest?.day || 1;
  const topic = curriculum.find(x => x.day === day);
  const base = '/curriculum/' + day;
  const answered = rows.reduce((n, r) => n + r.attempted, 0);
  const correct = rows.reduce((n, r) => n + r.correct, 0);
  const solved = rows.reduce((n, r) => n + r.solved.filter(Boolean).length, 0);
  const total = rows.reduce((n, r) => n + r.lesson.practice.length, 0);
  const q = latest?.lesson.quiz.length || 0;
  const done = latest?.solved.filter(Boolean).length || 0;
  const steps = [
    ['01','Concept notes','Read the explanations and dry-run the examples','notes'],
    ['02','Knowledge check',(latest?.attempted || 0) + ' of ' + q + ' answered','quiz'],
    ['03','Coding practice',done + ' of ' + (latest?.lesson.practice.length || 0) + ' solved','practice'],
    ['04','Extra practice','Try more problems without the walkthrough','more']
  ];

  return (
    <div className="studio-dashboard">
      <div className="studio-heading">
        <div><span className="studio-kicker">YOUR JAVA STUDY PLAN</span><h1>Learning dashboard</h1></div>
        <a className="studio-link" href="/curriculum">View the 60-day roadmap <LinkArrow /></a>
      </div>
      <div className="studio-hero">
        <div className="studio-hero-copy">
          <p className="studio-kicker"><span>DAY {String(day).padStart(2, '0')}</span> LATEST LESSON</p>
          <h2>{latest?.lesson.title || (topic?.topic + ': ' + topic?.subtopic)}</h2>
          <p>{topic?.algorithms.slice(0, 4).join(' · ')}</p>
          <a className="studio-cta" href={base}>Start Day {day} <span aria-hidden="true">→</span></a>
        </div>
        <ArrayPreview />
      </div>
      <div className="studio-stats" aria-label="Your progress">
        <div><small>Lessons available</small><strong>{rows.length}<span> / {curriculum.length}</span></strong></div>
        <div><small>Quiz accuracy</small><strong>{answered ? Math.round(correct / answered * 100) + '%' : '—'}</strong></div>
        <div><small>Coding solved</small><strong>{solved}<span> / {total}</span></strong></div>
      </div>
      <div className="studio-columns">
        <div>
          <div className="studio-section-title"><h2>Day {day} study session</h2><span>4 PARTS</span></div>
          <div className="studio-list">{steps.map(([n,title,sub,view]) => (
            <a key={n} href={base + '?section=' + view}><span className="studio-index">{n}</span><span className="studio-row-copy"><strong>{title}</strong><small>{sub}</small></span><LinkArrow className="studio-arrow" /></a>
          ))}</div>
        </div>
        <div>
          <div className="studio-section-title"><h2>Coming next</h2><span>PREVIEW</span></div>
          <div className="studio-list">{curriculum.filter(x => x.day > day).slice(0, 3).map(x => (
            <div key={x.day}><span className="studio-index">{String(x.day).padStart(2,'0')}</span><span className="studio-row-copy"><strong>{x.subtopic}</strong><small>{x.topic}</small></span></div>
          ))}</div>
          <div className="studio-tools">
            <a href="/playground"><NavIcon name="Learn"/> Java Playground <LinkArrow /></a>
            <a href="/?view=Progress"><NavIcon name="My progress"/> My progress <LinkArrow /></a>
          </div>
        </div>
      </div>
      <p className="studio-foot">Your progress is saved on this device.</p>
    </div>
  );
}
