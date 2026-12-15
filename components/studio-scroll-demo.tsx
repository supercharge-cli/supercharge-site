'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import styles from './studio-scroll-demo.module.css';

const scenes = [
  { label: 'Prompt', file: 'Agent / New task', title: 'Give the agent a clear goal.',
    detail: 'Describe what should happen in the repo you already have open.',
    lines: ['› Show a helpful message when search has no results.', 'Keep the query in the input so people can refine it.'] },
  { label: 'Inspect', file: 'src/search/results.tsx', title: 'Find the right place to change.',
    detail: 'The agent reads the results component and checks the existing tests.',
    lines: ['Read  src/search/results.tsx', 'Read  tests/search-results.test.tsx', 'Found the empty-results branch.'] },
  { label: 'Diff', file: 'src/search/results.tsx', title: 'Review the change in context.',
    detail: 'See what was added without leaving the workspace.',
    lines: ['  if (!results.length) {', '−   return null;', '+   return <p>No matches. Try a different search.</p>;', '  }'] },
  { label: 'Verify', file: 'Terminal / Search tests', title: 'See the tests pass.',
    detail: 'Check the terminal output before accepting the result.',
    lines: ['$ npm test -- search-results', '✓ shows a message when results are empty', '✓ preserves the search query', '✓ renders matching results', '3 tests passed'] },
  { label: 'Preview', file: 'Browser / localhost:3000', title: 'See the fix in the browser.',
    detail: 'Try a query with no matches. The empty state appears and the query stays in the field.',
    lines: ['Search: nebulox', 'No matches. Try a different search.', 'The search query is still editable.'] },
  { label: 'Review', file: 'Source control / Working tree', title: 'Review the change before committing.',
    detail: 'Check the two changed files and the test results. Nothing is committed automatically.',
    lines: ['M  src/search/results.tsx', 'M  tests/search-results.test.tsx', '✓  3 tests passed', 'Ready for review'] },
] as const;

const beats = [.07, .235, .40, .625, .79, .985];
const scrubQuery = '(min-width: 760px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)';

// This single workspace stays mounted. The scroll position reveals its actual parts,
// rather than starting a new clock or swapping one workstation card for another.
function StudioFilm({ active }: { active: number }) {
  const terminalLines = scenes[3].lines.slice(1);
  return <div className={styles.film} aria-hidden="true">
    <div className={styles.hud} data-part="hud">
      <span>SC.DEV <b> / </b> WORKSPACE TELEMETRY</span>
      <span>CHAPTER <strong>{String(active + 1).padStart(2,'0')}</strong> / {String(scenes.length).padStart(2,'0')}</span>
    </div>
    <div className={styles.readout}>
      <span className={styles.readoutIndex}>{String(active + 1).padStart(2,'0')}</span>
      <span className={styles.readoutLabel}>{['PROMPT LOCKED','REPOSITORY SCAN','PATCH APPLIED','CHECKS COMPLETE','BROWSER PREVIEW','READY FOR REVIEW'][active]}</span>
    </div>
    <div className={styles.signal}/>
    <div className={styles.optics}>
      <svg viewBox="0 0 1000 470" preserveAspectRatio="xMidYMid slice" className={styles.schematic}>
        <defs><pattern id="studio-optic-grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M 25 0 H 0 V 25" fill="none" stroke="currentColor" strokeWidth=".65"/></pattern></defs>
        <rect width="1000" height="470" fill="url(#studio-optic-grid)" opacity=".23"/>
        <path className={styles.orbit} d="M252 331C119 253 238 97 473 89s441 99 313 228c-94 95-361 85-475 42Z" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 8"/>
        <path className={styles.trace} pathLength="1" d="M34 327H142l63-65H331l60-56h158l54-54h159l60-60h143M89 412h172l54-48h174l70-63h193l81-75h107M108 103h166l51 46h88l35 31h201l59 53h98l48 48h97" fill="none" stroke="currentColor" strokeWidth="1.4"/>
        <circle className={styles.pulseCore} cx="500" cy="235" r="166" fill="none" stroke="currentColor" strokeWidth="1"/>
        <circle className={styles.pulseHalo} cx="500" cy="235" r="169" fill="none" stroke="currentColor" strokeWidth="1"/>
      </svg>
    </div>
    <div className={styles.cinePlate}><div className={styles.cineMeta}><span>SUPERCHARGE / WORKFLOW VISUALIZER</span><span>01—06 • SCROLL TO SCRUB</span></div><div className={styles.cineScreen}>

    <aside className={styles.filmRail}>
      <div className={styles.railBrand}><b>◆</b><span>workspace<span> / studio-demo</span></span></div>
      <div className={styles.railRule}/>
      <div className={styles.treeHeading}>EXPLORER</div>
      <div className={styles.treeFolder}>⌄ &nbsp; src / search</div>
      <div className={styles.treeFile} data-part="file">◇ &nbsp; results.tsx</div>
      <div className={styles.treeFolder}>⌄ &nbsp; tests</div>
      <div className={styles.treeTest}>◇ &nbsp; search-results.test.tsx</div>
      <div className={styles.agentBubble} data-part="prompt">
        <span>AGENT / TASK</span>
        <p>Show a helpful message when search has no results.</p>
        <i/>
      </div>
    </aside>
    <div className={styles.filmMain}>
      <div className={styles.filmTab}><span>◇ &nbsp; results.tsx</span><span>TypeScript · Search</span></div>
      <div className={styles.filmCode}>
        <div><span>14</span><code><i>export function</i> SearchResults({'{'} results {'}'}) {'{'}</code></div>
        <div><span>15</span><code>  <i>if</i> (!results.length) {'{'}</code></div>
        <div className={styles.oldLine}><span>16</span><code>    <i>return</i> null;</code></div>
        <div className={styles.newLine} data-part="diff"><span>+</span><code>    <i>return</i> &lt;p&gt;No matches. Try a different search.&lt;/p&gt;;</code></div>
        <div><span>17</span><code>  {'}'}</code></div>
        <div><span>18</span><code>  <i>return</i> &lt;ResultsList items={'{'}results{'}'} /&gt;;</code></div>
        <div><span>19</span><code>{'}'}</code></div>
      </div>
      <div className={styles.filmTerminal} data-part="terminal">
        <div className={styles.terminalHead}><span>TERMINAL</span><span className={styles.terminalBadge} data-part="success">● &nbsp; PASSED</span></div>
        <code>$ npm test -- search-results</code>
        <div className={styles.finishGlyph} data-part="finish"><svg viewBox="0 0 72 72" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><circle cx="36" cy="36" r="31" pathLength="1" strokeWidth="1.25"/><path d="m21 36 10 10 20-21" pathLength="1" strokeWidth="3"/></svg></div>
        <div className={styles.terminalOutput}>{terminalLines.map((line, i)=><code key={line} style={{'--row':i} as CSSProperties}>{line}</code>)}</div>
      </div>
    </div>
    </div></div>
    <div className={styles.browserShot} data-part="preview">
      <div className={styles.browserChrome}><span>● ● ●</span><code>localhost:3000 / search</code><span>↻</span></div>
      <div className={styles.browserPage}>
        <span className={styles.browserEyebrow}>LIVE PREVIEW &nbsp; / &nbsp; SEARCH</span>
        <strong>Try the empty state.</strong>
        <div className={styles.searchField}><span>⌕</span> <code>nebulox</code> <i/></div>
        <div className={styles.emptyResult} data-part="empty"><span>⌁</span><div><b>No matches.</b><small>Try a different search.</small></div></div>
      </div>
    </div>
    <div className={styles.reviewShot} data-part="review">
      <div className={styles.reviewMeta}><span>⑂ &nbsp; feature/search-empty-state</span><span>WORKING TREE</span></div>
      <div className={styles.reviewHeading}><span>↳</span><div><small>SUPERCHARGE STUDIO</small><strong>Ready for review.</strong></div></div>
      <div className={styles.reviewFiles}>
        <code><b>M</b> src/search/results.tsx</code><code><b>M</b> tests/search-results.test.tsx</code>
      </div>
      <div className={styles.reviewFoot}><span>✓ 3 tests passed</span><span>Not committed</span></div>
    </div>
  </div>;
}

export function StudioScrollDemo() {
  const track = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [enhanced, setEnhanced] = useState(false);

  useEffect(() => {
    const node = track.current;
    const sticky = pin.current;
    if (!node || !sticky) return;
    const media = window.matchMedia(scrubQuery);
    let frame = 0;
    let current = -1;
    let inView = true;

    const update = () => {
      frame = 0;
      if (!media.matches || !inView) return;
      const area = node.getBoundingClientRect();
      const inset = Number.parseFloat(getComputedStyle(sticky).top) || 0;
      const span = Math.max(1, area.height - sticky.offsetHeight);
      const progress = Math.min(1, Math.max(0, (inset - area.top) / span));
      const step = Math.min(scenes.length - 1, Math.floor(progress * scenes.length));
      const smooth = (value: number, from: number, to: number) => {
        const x = Math.min(1, Math.max(0, (value - from) / (to - from)));
        return x * x * (3 - 2 * x);
      };
      node.style.setProperty('--demo-progress', String(progress));
      const ramp = (from: number, to: number) => smooth(progress * 1.5, from, to);
      const spread = ramp(.06, .52) * (1 - ramp(.56, .95));
      const undocked = ramp(.64, .77) * (1 - ramp(.78, .95));
      node.style.setProperty('--spread', String(spread));
      node.style.setProperty('--replace', String(smooth(progress, .63, .77)));
      node.style.setProperty('--preview', String(smooth(progress, .64, .78)));
      node.style.setProperty('--empty', String(smooth(progress, .73, .82)));
      node.style.setProperty('--review', String(smooth(progress, .81, .955)));
      node.style.setProperty('--lock2', String(smooth(progress, .88, .99)));
      node.style.setProperty('--pan', String(ramp(.36, .72) * (1 - ramp(.72, .98))));
      node.style.setProperty('--dive', String(ramp(.33, .58) * (1 - ramp(.70, .98))));
      node.style.setProperty('--beam', String(ramp(.12, .25) * (1 - ramp(.36, .55))));
      node.style.setProperty('--undocked', String(undocked));
      node.style.setProperty('--test-run', String(ramp(.79, .97)));
      node.style.setProperty('--wire', String(ramp(.09, .84)));
      node.style.setProperty('--lock', String(ramp(.68, .97)));
      node.style.setProperty('--flare', String(ramp(.86, .99)));
      node.style.setProperty('--prompt', String(.66 + .34 * ramp(0, .17)));
      node.style.setProperty('--scan', String(ramp(.17, .47)));
      node.style.setProperty('--diff', String(ramp(.43, .70)));
      node.style.setProperty('--verify', String(ramp(.68, .94)));
      node.style.setProperty('--success', String(ramp(.91, .985)));
      if (step !== current) {
        current = step;
        setActive(step);
      }
    };

    const queue = () => {
      if (media.matches && inView && !frame) frame = requestAnimationFrame(update);
    };

    const change = () => {
      current = -1;
      node.style.removeProperty('--demo-progress');
      queue();
    };

    const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) {
        // A large scroll or anchor navigation can cross the entire section in one jump.
        inView = true;
        update();
        inView = false;
      } else queue();
    }, { rootMargin: '100px 0px' }) : null;

    const enhance = requestAnimationFrame(() => {
      setEnhanced(true);
      queue();
    });
    observer?.observe(node);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    media.addEventListener('change', change);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(enhance);
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      media.removeEventListener('change', change);
    };
  }, []);

  function select(index: number) {
    const node = track.current;
    const sticky = pin.current;
    if (node && sticky && window.matchMedia(scrubQuery).matches) {
      const area = node.getBoundingClientRect();
      const inset = Number.parseFloat(getComputedStyle(sticky).top) || 0;
      const span = Math.max(1, area.height - sticky.offsetHeight);
      window.scrollTo({ top: window.scrollY + area.top - inset + span * beats[index], behavior: 'instant' });
    }
    setActive(index);
  }

  return <section className={`wrap ${styles.demo}`} aria-labelledby="studio-scroll-title" data-studio-demo>
    <header className={styles.intro}>
      <div>
        <span className="quiet-label">Inside Supercharge Studio</span>
        <h2 id="studio-scroll-title">From prompt to ready to commit.</h2>
        <p>Follow one change through the editor, terminal, browser, and final review.</p>
      </div>
      <a className={styles.skip} href="#walkthrough">Skip to the real recording <span aria-hidden="true">↘</span></a>
    </header>
    <div className={styles.track} ref={track} data-enhanced={enhanced ? 'true' : undefined} data-step={active}>
      <div className={styles.pin} ref={pin}>
        <div className={styles.frame}>
          <div className={styles.titlebar}><span className={styles.lights} aria-hidden="true"><i/><i/><i/></span><span>Supercharge Studio</span><span className={styles.example}>Illustrative demo</span></div>
          <div className={styles.steps} role="group" aria-label="Studio walkthrough steps">
            {scenes.map((scene, i) => <button type="button" key={scene.label} aria-pressed={active === i} aria-controls={`studio-scene-${i}`} onClick={() => select(i)}><span aria-hidden="true">0{i+1}</span>{scene.label}</button>)}
          </div>
          <div className={styles.progress} aria-hidden="true"><div style={{ '--step-progress': (active + 1) / scenes.length } as CSSProperties}/></div>
          <StudioFilm active={active}/>
          <div className={styles.scenes}>
            {scenes.map((scene,i) => <article id={`studio-scene-${i}`} key={scene.label} className={styles.scene} data-active={active === i} hidden={enhanced && active !== i}>
              <div className={styles.copy}><span className={styles.kicker}>0{i+1} / {scene.label}</span><h3>{scene.title}</h3><p>{scene.detail}</p></div>
              <div className={styles.editor}><div className={styles.file}>{scene.file}</div><div className={styles.code}>
                {scene.lines.map((line,j) => <div key={line} className={line.startsWith('+') || line.startsWith('✓') ? styles.added : line.startsWith('−') ? styles.removed : undefined}><span aria-hidden="true">{String(j + 1).padStart(2,'0')}</span><code>{line}</code></div>)}
              </div></div>
            </article>)}
          </div>
          <div className={styles.footer}><span className={styles.tapHint}>Choose a step to explore</span><span>0{active+1} / 0{scenes.length}</span></div>
        </div>
      </div>
    </div>
  </section>;
}
