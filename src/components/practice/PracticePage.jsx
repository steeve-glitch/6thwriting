import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, PenLine } from 'lucide-react';
import { grammar, vocabulary, normalise } from '../../practice/sets';
import logo from '../../assets/StJohnsLogo.png';
import { practiceRouteFromPath } from '../../practice/route';

/**
 * Grammar and vocabulary practice, reachable at /grammar and /vocabulary
 * (and /grammar/<set-id>) so stjohnsenglish.com can link straight in.
 * No sign-in and nothing saved: the class novels app needs a name, this doesn't.
 */

const KINDS = {
  grammar: { label: 'Grammar practice', sets: grammar, icon: PenLine, blurb: 'Short drills on the structures 6th grade covers this year. Read the rule, then try the questions: you get instant feedback.' },
  vocabulary: { label: 'Vocabulary builder', sets: vocabulary, icon: BookOpen, blurb: 'The words from your units and novels. Read the list, then test yourself until they stick.' },
};


function go(path, setRoute) {
  window.history.pushState({}, '', path);
  setRoute(practiceRouteFromPath(path));
  window.scrollTo(0, 0);
}

export default function PracticePage({ initialRoute, onHome }) {
  const [route, setRoute] = useState(initialRoute);

  useEffect(() => {
    const onPop = () => {
      const r = practiceRouteFromPath(window.location.pathname);
      if (r) setRoute(r);
      else onHome();
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [onHome]);

  const kind = KINDS[route.kind];
  const set = route.setId ? kind.sets.find((s) => s.id === route.setId) : null;
  const other = route.kind === 'grammar' ? 'vocabulary' : 'grammar';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3 flex-wrap">
          <a href="https://stjohnsenglish.com" title="Back to St John's English" aria-label="Back to St John's English home page">
            <img src={logo} alt="St John's School crest" className="h-9 w-auto" />
          </a>
          <button
            onClick={onHome}
            className="text-sm font-semibold text-slate-600 hover:text-slate-900"
          >
            6th Writing
          </button>
          <span className="text-slate-300">/</span>
          <button
            onClick={() => go(`/${route.kind}`, setRoute)}
            className="text-sm font-semibold text-slate-900"
          >
            {kind.label}
          </button>
          <button
            onClick={() => go(`/${other}`, setRoute)}
            className="ml-auto text-sm font-medium text-pink-700 hover:text-pink-900"
          >
            {KINDS[other].label} →
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        {set ? (
          <SetView key={set.id} set={set} onBack={() => go(`/${route.kind}`, setRoute)} />
        ) : route.setId ? (
          <p className="text-slate-600">
            That set doesn’t exist.{' '}
            <button className="underline" onClick={() => go(`/${route.kind}`, setRoute)}>See all sets</button>
          </p>
        ) : (
          <SetList kind={kind} kindId={route.kind} onPick={(id) => go(`/${route.kind}/${id}`, setRoute)} />
        )}
      </main>
    </div>
  );
}

function SetList({ kind, kindId, onPick }) {
  const Icon = kind.icon;
  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3">
        <div className="w-11 h-11 rounded-xl bg-pink-100 text-pink-700 flex items-center justify-center shrink-0">
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">{kind.label}</h1>
          <p className="text-slate-600 mt-1">{kind.blurb}</p>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {kind.sets.map((s) => (
          <button
            key={s.id}
            onClick={() => onPick(s.id)}
            className="text-left bg-white rounded-2xl border border-slate-200 p-4 hover:border-pink-400 hover:shadow-sm transition group"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-pink-700">{s.unit}</p>
            <p className="font-bold mt-1 flex items-center gap-2">
              {s.title}
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-pink-600 transition" />
            </p>
            <p className="text-sm text-slate-600 mt-1">{s.summary}</p>
            <p className="text-xs text-slate-500 mt-2">{s.questions.length} questions</p>
          </button>
        ))}
      </div>
      <p className="text-xs text-slate-500">
        Nothing is saved: practise as often as you like. {kindId === 'grammar' ? 'Grammar' : 'Vocabulary'} sets follow the 6th-grade units.
      </p>
    </div>
  );
}

function SetView({ set, onBack }) {
  const [started, setStarted] = useState(false);
  return (
    <div className="space-y-5">
      <button onClick={onBack} className="text-sm text-slate-600 hover:text-slate-900 inline-flex items-center gap-1">
        <ArrowLeft className="w-4 h-4" /> All sets
      </button>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-pink-700">{set.unit}</p>
        <h1 className="text-2xl font-bold mt-1">{set.title}</h1>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 p-5">
        <ul className="space-y-2 text-sm text-slate-800 list-disc pl-5">
          {set.intro.map((line, i) => <li key={i}>{line}</li>)}
        </ul>
        {set.introEs && (
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer text-slate-600">Ayuda en español</summary>
            <p className="mt-2 text-slate-700">{set.introEs}</p>
          </details>
        )}
      </div>
      {started ? (
        <QuizRunner set={set} onBack={onBack} />
      ) : (
        <button
          onClick={() => setStarted(true)}
          className="px-6 py-3 rounded-xl bg-pink-700 text-white font-semibold hover:bg-pink-800 transition"
        >
          Start the questions
        </button>
      )}
    </div>
  );
}

function isRight(q, picked, typed) {
  return q.kind === 'choice' ? picked === q.answer : q.answers.some((a) => normalise(a) === normalise(typed));
}

function QuizRunner({ set, onBack }) {
  const [order, setOrder] = useState(() => set.questions.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState(null);
  const [typed, setTyped] = useState('');
  const [checked, setChecked] = useState(false);
  const [wrong, setWrong] = useState([]);
  const [firstScore, setFirstScore] = useState(null);

  const done = pos >= order.length;
  const q = done ? null : set.questions[order[pos]];
  const correct = !!q && checked && isRight(q, picked, typed);

  function check() {
    if (!isRight(q, picked, typed)) setWrong((w) => [...w, order[pos]]);
    setChecked(true);
  }
  function next() {
    if (pos + 1 >= order.length && firstScore === null) setFirstScore(order.length - wrong.length);
    setPos(pos + 1);
    setPicked(null);
    setTyped('');
    setChecked(false);
  }

  const btn = 'px-5 py-2.5 rounded-xl font-semibold text-sm transition';
  const primary = `${btn} bg-pink-700 text-white hover:bg-pink-800 disabled:opacity-40`;
  const secondary = `${btn} border border-slate-300 text-slate-700 bg-white hover:bg-slate-50`;

  if (done) {
    const allRight = wrong.length === 0;
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center space-y-4">
        {firstScore !== null && (
          <p className="text-2xl font-bold">{firstScore} / {set.questions.length} first time</p>
        )}
        <p className="text-slate-600">
          {allRight ? 'Every question is now right. Well done!' : `${wrong.length} still to fix. Try just those again.`}
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          {!allRight && (
            <button className={primary} onClick={() => { setOrder(wrong); setWrong([]); setPos(0); }}>
              Retry the ones I missed
            </button>
          )}
          <button className={secondary} onClick={() => { setOrder(set.questions.map((_, i) => i)); setWrong([]); setFirstScore(null); setPos(0); }}>
            Start again
          </button>
          <button className={secondary} onClick={onBack}>Choose another set</button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
          <div className="h-full bg-pink-600 transition-all" style={{ width: `${(pos / order.length) * 100}%` }} />
        </div>
        <span className="text-xs text-slate-500">{pos + 1} / {order.length}</span>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
        <p className="font-medium leading-relaxed">{q.prompt}</p>
        {q.kind === 'choice' ? (
          <div className="flex flex-col gap-2">
            {q.options.map((opt, i) => {
              const isAnswer = checked && i === q.answer;
              const isWrongPick = checked && picked === i && !isAnswer;
              const cls = isAnswer
                ? 'bg-emerald-50 border-emerald-500 font-medium'
                : isWrongPick
                  ? 'bg-rose-50 border-rose-400'
                  : picked === i
                    ? 'bg-pink-50 border-pink-500'
                    : 'bg-white border-slate-200 hover:border-slate-400';
              return (
                <button
                  key={i}
                  disabled={checked}
                  onClick={() => setPicked(i)}
                  className={`text-left text-sm px-4 py-2.5 rounded-xl border-2 text-slate-900 transition ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        ) : (
          <input
            type="text"
            value={typed}
            disabled={checked}
            onChange={(e) => setTyped(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && typed.trim() && !checked) check(); }}
            placeholder="Type your answer…"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="w-full rounded-xl border-2 border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:border-pink-500"
          />
        )}
        {checked && (
          <div className={`rounded-xl px-4 py-3 text-sm text-slate-900 ${correct ? 'bg-emerald-50' : 'bg-amber-50'}`}>
            <p className="font-semibold mb-0.5">{correct ? '✓ Correct' : 'Not quite'}</p>
            {!correct && q.kind === 'type' && (
              <p className="mb-1">Answer: <span className="font-medium">{q.answers[0]}</span></p>
            )}
            <p>{q.explain}</p>
          </div>
        )}
        {!checked ? (
          <button className={primary} onClick={check} disabled={q.kind === 'choice' ? picked === null : !typed.trim()}>
            Check
          </button>
        ) : (
          <button className={primary} onClick={next}>
            {pos + 1 < order.length ? 'Next →' : 'See my score'}
          </button>
        )}
      </div>
    </div>
  );
}
