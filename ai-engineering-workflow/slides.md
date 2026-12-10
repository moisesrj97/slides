---
theme: default
title: AI engineering workflow
colorSchema: light
transition: fade
fonts:
  sans: Shantell Sans
  serif: Caveat
  mono: JetBrains Mono
class: text-center
---

# My AI engineering workflow

<p class="subtitle">A learning story</p>

<style>
.subtitle {
  font-size: 1.6rem;
  transform: translate(10rem, 0.25rem) rotate(-10deg);
}
</style>

---
title: The beginning
---

<StageTitle>The beginning</StageTitle>

<div class="flex items-center justify-center gap-4 mt-36">
  <div v-click="2" class="relative">
    <div class="wb-box text-2xl">"Do something"</div>
    <div v-click="6" class="addition">+ Make no mistakes.</div>
  </div>
  <div v-click="3" class="flex items-center gap-4">
    <SketchArrow />
    <img src="/claude-logo.png" alt="Claude" class="logo">
  </div>
  <div v-click="4" class="flex items-center gap-4">
    <SketchArrow />
    <div class="relative">
      <div class="wb-box output">
        <span style="width: 90%" />
        <span style="width: 70%" />
        <span style="width: 80%" />
        <span style="width: 45%" />
      </div>
      <svg v-click="5" class="scribble" viewBox="0 0 200 120" fill="none" preserveAspectRatio="none">
        <path d="M 150 14 C 110 0 30 4 10 40 C -6 74 40 112 110 110 C 170 108 198 80 190 48 C 184 22 150 8 120 10" stroke="var(--wb-red)" stroke-width="3" stroke-linecap="round" />
      </svg>
    </div>
  </div>
</div>

<p v-click="[5, 7]" class="wb-note meh collapse-hidden">mmm… not quite what I wanted</p>
<p v-click="7" class="wb-note meh collapse-hidden">…still mediocre</p>

<style>
/* Hidden clicks normally keep their space; these swap in place instead. */
.collapse-hidden.slidev-vclick-hidden {
  display: none;
}
.addition {
  font-family: 'Caveat', cursive;
  font-size: 2rem;
  line-height: 1.1;
  color: var(--wb-orange);
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 1rem;
  white-space: nowrap;
  transform: rotate(-4deg);
}
.logo {
  width: 4.5rem;
  height: 4.5rem;
}
.scribble {
  position: absolute;
  inset: -1.6rem -2rem;
  width: calc(100% + 4rem);
  height: calc(100% + 3.2rem);
  pointer-events: none;
}
.output {
  width: 9rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
.output span {
  height: 0.45rem;
  border-radius: 999px;
  background: var(--wb-grid);
}
.meh {
  color: var(--wb-red);
  font-size: 2rem;
  text-align: right;
  margin-top: 2.5rem;
  margin-right: 4rem;
  transform: rotate(-4deg);
}
</style>

---
title: I have a plan
---

<StageTitle>I have a plan</StageTitle>

<div class="flex items-center justify-center gap-3 mt-24">
  <div v-click="2" class="frame">
    <span class="frame-label">plan mode</span>
    <div class="chat">
      <div class="bubble me prompt">"I want to build..."</div>
      <div class="bubble ai"><span style="width: 85%" /><span style="width: 55%" /></div>
      <div v-click="3" class="bubble me"><span style="width: 70%" /></div>
      <div v-click="3" class="bubble ai"><span style="width: 90%" /><span style="width: 40%" /></div>
      <div v-click="3" class="bubble me"><span style="width: 60%" /></div>
    </div>
    <p v-click="3" class="note refine">refine… refine… refine…</p>
  </div>
  <div v-click="4" class="flex items-center gap-3">
    <SketchArrow :width="60" />
    <div class="wb-box violet plan">
      <span class="plan-title">plan</span>
      <div class="item"><i /><span style="width: 85%" /></div>
      <div class="item"><i /><span style="width: 60%" /></div>
      <div class="item"><i /><span style="width: 75%" /></div>
      <div class="item"><i /><span style="width: 50%" /></div>
    </div>
  </div>
  <div v-click="5" class="flex items-center gap-3">
    <SketchArrow :width="60" />
    <div class="frame exec">
      <span class="frame-label">fresh context</span>
      <img src="/claude-logo.png" alt="Claude" class="logo">
    </div>
  </div>
  <div v-click="6" class="flex items-center gap-3 relative">
    <SketchArrow :width="60" />
    <div class="wb-box green output">
      <span style="width: 90%" />
      <span style="width: 70%" />
      <span style="width: 80%" />
      <svg class="check" viewBox="0 0 40 32" fill="none">
        <path d="M 4 17 L 14 27 L 36 4" stroke="var(--wb-green)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </div>
    <p class="note better">much better!</p>
  </div>
</div>

<p v-click="7" class="wb-note coda">And for some time, that was it...</p>

<style>
.frame {
  position: relative;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem 1rem 1rem;
  border: 2.5px dashed var(--wb-ink-soft);
  border-radius: var(--wb-sketch-radius);
}
.frame-label {
  position: absolute;
  top: -1.1rem;
  left: 1rem;
  padding: 0 0.4rem;
  font-family: 'Caveat', cursive;
  font-size: 1.4rem;
  color: var(--wb-ink-soft);
  background: var(--wb-paper);
  white-space: nowrap;
}
.exec {
  padding: 1.75rem 2.25rem 1.25rem;
}
.chat {
  width: 9.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.bubble {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.4rem 0.6rem;
  border: 2px solid var(--wb-ink);
  border-radius: 0.9rem;
  font-size: 0.85rem;
}
.bubble.prompt {
  margin-right: 0;
  white-space: nowrap;
}
.bubble.me:not(.prompt) {
  margin-right: 1.25rem;
}
.bubble.ai {
  margin-left: 1.25rem;
  border-color: var(--wb-violet);
  background: var(--wb-violet-fill);
}
.bubble span {
  height: 0.35rem;
  border-radius: 999px;
  background: var(--wb-grid);
}
.bubble.ai span {
  background: #c9b8f5;
}
.plan {
  width: 7rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.6rem 0.8rem 0.8rem;
}
.plan-title {
  font-family: 'Caveat', cursive;
  font-size: 1.4rem;
  line-height: 1;
  color: var(--wb-violet);
}
.item {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}
.item i {
  flex: none;
  width: 0.6rem;
  height: 0.6rem;
  border: 2px solid var(--wb-violet);
  border-radius: 2px;
}
.item span {
  height: 0.35rem;
  border-radius: 999px;
  background: #c9b8f5;
}
.logo {
  width: 3.5rem;
  height: 3.5rem;
}
.output {
  position: relative;
  width: 7rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
.output span {
  height: 0.45rem;
  border-radius: 999px;
  background: #a9e3b4;
}
.check {
  position: absolute;
  right: -1.2rem;
  top: -1.4rem;
  width: 2.5rem;
}
.note {
  position: absolute;
  top: calc(100% + 0.75rem);
  font-family: 'Caveat', cursive;
  font-size: 1.8rem;
  white-space: nowrap;
  transform: rotate(-4deg);
}
.refine {
  left: 1.5rem;
  color: var(--wb-violet);
}
.better {
  right: 0;
  color: var(--wb-green);
}
.coda {
  position: absolute;
  right: 2.5rem;
  bottom: 1.75rem;
  font-size: 2rem;
}
</style>

---
title: FOMO
---

<div class="wall" :class="{ dim: $clicks >= 4 }">
  <span v-click="1" class="chip" style="left: 8%; top: 7%; --r: -6deg">Gentle-AI</span>
  <span v-click="1" class="chip" style="left: 26%; top: 7%; --r: 0deg">BMAD-METHOD</span>
  <span v-click="3" class="jargon" style="left: 54%; top: 10%; --r: 2deg">spec-anchored</span>
  <span v-click="2" class="chip" style="left: 73%; top: 5%; --r: -5deg">AGENTS.md</span>
  <span v-click="1" class="chip" style="left: 93%; top: 8%; --r: -3deg">OpenSpec</span>
  <span v-click="3" class="jargon" style="left: 20%; top: 21%; --r: 0deg">context engineering</span>
  <span v-click="2" class="chip" style="left: 39%; top: 15%; --r: -0deg">Letta</span>
  <span v-click="3" class="jargon" style="left: 77%; top: 18%; --r: -1deg">meta-prompting</span>
  <span v-click="1" class="chip" style="left: 5%; top: 33%; --r: 3deg">GSD 2</span>
  <span v-click="1" class="chip" style="left: 16%; top: 33%; --r: 0deg">cc-sdd</span>
  <span v-click="2" class="chip" style="left: 32%; top: 33%; --r: -1deg">Graphiti</span>
  <span v-click="2" class="chip" style="left: 64%; top: 34%; --r: 3deg">Mem0</span>
  <span v-click="1" class="chip" style="left: 94%; top: 27%; --r: 3deg">Agent OS</span>
  <span v-click="1" class="chip" style="left: 18%; top: 46%; --r: 2deg">Task Master AI</span>
  <span v-click="1" class="chip" style="left: 79%; top: 42%; --r: -6deg">GitHub Spec Kit</span>
  <span v-click="1" class="chip" style="left: 96%; top: 41%; --r: 2deg">Kiro</span>
  <span v-click="2" class="chip" style="left: 34%; top: 54%; --r: -6deg">Cognee</span>
  <span v-click="2" class="chip" style="left: 65%; top: 58%; --r: -1deg">Engram</span>
  <span v-click="1" class="chip" style="left: 82%; top: 59%; --r: 0deg">Get Shit Done</span>
  <span v-click="3" class="jargon" style="left: 14%; top: 63%; --r: -1deg">agentic agile</span>
  <span v-click="2" class="chip" style="left: 37%; top: 66%; --r: 6deg">claude-mem</span>
  <span v-click="1" class="chip" style="left: 55%; top: 69%; --r: 2deg">Superpowers</span>
  <span v-click="1" class="chip" style="left: 95%; top: 74%; --r: 2deg">Tessl</span>
  <span v-click="1" class="chip" style="left: 7%; top: 79%; --r: -1deg">Conductor</span>
  <span v-click="3" class="jargon" style="left: 30%; top: 80%; --r: 3deg">temporal knowledge graph</span>
  <span v-click="2" class="chip" style="left: 53%; top: 82%; --r: -2deg">Serena</span>
  <span v-click="2" class="chip" style="left: 77%; top: 77%; --r: 4deg">Cline Memory Bank</span>
  <span v-click="2" class="chip" style="left: 4%; top: 95%; --r: 4deg">Zep</span>
  <span v-click="3" class="jargon" style="left: 17%; top: 94%; --r: -5deg">context rot</span>
  <span v-click="2" class="chip" style="left: 41%; top: 93%; --r: -0deg">Supermemory</span>
  <span v-click="2" class="chip" style="left: 67%; top: 93%; --r: 0deg">Basic Memory</span>
  <span v-click="1" class="chip" style="left: 92%; top: 93%; --r: 2deg">Spec Kitty</span>
</div>

<img src="/me.png" alt="Me" class="me">

<p v-click="4" class="which">…which one is <em>the one</em>?</p>
<p v-click="5" class="answer">None of them… at least for me</p>

<style>
.wall {
  position: absolute;
  inset: 2.5rem 3rem 2rem;
  transition: opacity 0.6s ease;
}
.wall.dim {
  opacity: 0.25;
}
.chip,
.jargon {
  position: absolute;
  white-space: nowrap;
  translate: -50% -50%;
  rotate: var(--r);
}
.chip {
  padding: 0.3rem 0.8rem;
  font-size: 1rem;
  border: 2px solid var(--wb-ink);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-paper);
}
.jargon {
  font-family: 'Caveat', cursive;
  font-size: 1.7rem;
  color: var(--wb-orange);
}
.me {
  position: absolute;
  left: 50%;
  top: 42%;
  translate: -50% -50%;
  width: 6.5rem;
}
.which {
  position: absolute;
  left: 50%;
  top: 62%;
  translate: -50% -50%;
  rotate: -3deg;
  margin: 0;
  font-family: 'Caveat', cursive;
  font-size: 2.6rem;
  white-space: nowrap;
  padding: 0.2rem 1.5rem;
  background: var(--wb-paper);
  border-radius: 999px;
  box-shadow: 0 0 1.5rem 1rem var(--wb-paper);
}
.answer {
  position: absolute;
  left: 50%;
  top: 76%;
  translate: -50% -50%;
  rotate: -2deg;
  margin: 0;
  padding: 0.2rem 1.5rem;
  font-family: 'Caveat', cursive;
  font-size: 2rem;
  color: var(--wb-ink-soft);
  white-space: nowrap;
  background: var(--wb-paper);
  border-radius: 999px;
  box-shadow: 0 0 1.5rem 1rem var(--wb-paper);
}
.which em {
  font-style: normal;
  color: var(--wb-red);
}
</style>

---
title: Matt Pocock
---

<div class="hero">
  <svg class="halo" :class="{ landed: $clicks >= 1 }" viewBox="0 0 200 50" fill="none">
    <ellipse cx="100" cy="25" rx="92" ry="17" stroke="var(--wb-orange)" stroke-width="5" />
    <path d="M 14 30 C 40 46 160 46 188 28" stroke="var(--wb-orange-fill)" stroke-width="3" stroke-linecap="round" />
  </svg>
  <img src="/matt-pocock.jpg" alt="Matt Pocock" class="photo">
  <p class="name">Matt Pocock</p>
</div>

<div v-click="2" class="skill" style="left: 14%; top: 24%; --r: -6deg; transition-delay: 0s">/grill-me</div>
<div v-click="2" class="skill" style="left: 84%; top: 28%; --r: 5deg; transition-delay: 0.25s">/to-spec</div>
<div v-click="2" class="skill" style="left: 18%; top: 72%; --r: 4deg; transition-delay: 0.5s">/to-tickets</div>
<div v-click="2" class="skill" style="left: 82%; top: 74%; --r: -5deg; transition-delay: 0.75s">/prototype</div>
<div v-click="2" class="skill" style="left: 50%; top: 88%; --r: 2deg; transition-delay: 1s">/implement</div>
<div v-click="3" class="skill minor" style="left: 27%; top: 10%; --r: -3deg; transition-delay: 0.00s">/domain-modeling</div>
<div v-click="3" class="skill minor" style="left: 82%; top: 12%; --r: 4deg; transition-delay: 0.12s">/tdd</div>
<div v-click="3" class="skill minor" style="left: 8%; top: 49%; --r: -4deg; transition-delay: 0.24s">/triage</div>
<div v-click="3" class="skill minor" style="left: 28%; top: 52%; --r: 3deg; transition-delay: 0.36s">/grilling</div>
<div v-click="3" class="skill minor" style="left: 88%; top: 52%; --r: -3deg; transition-delay: 0.48s">/wayfinder</div>
<div v-click="3" class="skill minor" style="left: 22%; top: 92%; --r: 2deg; transition-delay: 0.60s">/improve-codebase-architecture</div>
<div v-click="3" class="skill minor" style="left: 80%; top: 92%; --r: -4deg; transition-delay: 0.72s">/handoff</div>
<div v-click="4" class="skill" style="left: 50%; top: 9%; --r: -3deg">/retro<span v-click="5" class="later">more on this later</span></div>

<style>
.hero {
  position: absolute;
  left: 50%;
  top: 52%;
  translate: -50% -50%;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.photo {
  width: 13rem;
  height: 13rem;
  object-fit: cover;
  border: 3px solid var(--wb-ink);
  border-radius: var(--wb-sketch-radius);
}
.name {
  margin: 0.5rem 0 0;
  font-family: 'Caveat', cursive;
  font-size: 1.8rem;
  line-height: 1;
}
.halo {
  position: absolute;
  z-index: 1;
  top: 0.4rem;
  margin-left: -0.6rem;
  width: 7rem;
  opacity: 0;
  translate: 0 -14rem;
  rotate: -6deg;
  transition: translate 1.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.8s ease;
}
.halo.landed {
  opacity: 1;
  translate: 0 0;
}
.skill {
  position: absolute;
  translate: -50% -50%;
  rotate: var(--r);
  padding: 0.6rem 1.1rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 1.3rem;
  border: 2.5px solid var(--wb-violet);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-violet-fill);
}
.skill.minor {
  padding: 0.25rem 0.7rem;
  font-size: 0.9rem;
  color: var(--wb-ink-soft);
  border: 2px dashed var(--wb-ink-soft);
  background: var(--wb-paper);
}
.later {
  position: absolute;
  left: calc(100% - 1.5rem);
  top: 125%;
  translate: 0 -50%;
  rotate: -14deg;
  transform-origin: left center;
  font-family: 'Caveat', cursive;
  font-size: 1.5rem;
  color: var(--wb-orange);
  white-space: nowrap;
}
</style>

---
title: I have a better plan
clicks: 8
---

<h1>I have a <span class="upgrade" :class="{ shown: $clicks >= 7 }">better<svg viewBox="0 0 100 12" fill="none" preserveAspectRatio="none"><path d="M 3 8 C 30 3 70 2 97 6" stroke="var(--wb-orange)" stroke-width="3" stroke-linecap="round" /></svg></span> plan</h1>

<div class="flow">
  <div class="stage">
    <span class="tag" :class="{ gone: $clicks < 1 }">/grill-me</span>
    <div class="frame">
      <span class="frame-label" :class="{ gone: $clicks >= 1 }">plan mode</span>
      <div class="chat">
        <div class="bubble me prompt">"I want to build..."</div>
        <div class="bubble ai"><span style="width: 85%" /><span style="width: 55%" /></div>
        <div class="bubble me"><span style="width: 70%" /></div>
        <div class="bubble ai"><span style="width: 90%" /><span style="width: 40%" /></div>
        <div class="bubble me"><span style="width: 60%" /></div>
      </div>
    </div>
    <p class="note refine" :class="{ gone: $clicks >= 1 }">refine… refine… refine…</p>
    <div class="proto" :class="{ gone: $clicks < 2 }">
      <div class="wireframe">
        <b />
        <i style="width: 80%" />
        <i style="width: 55%" />
      </div>
      <span class="tag tag-below">/prototype</span>
    </div>
  </div>

  <SketchArrow :width="50" />

  <div class="stage">
    <span class="tag" :class="{ gone: $clicks < 3 }">/to-spec</span>
    <div class="wb-box violet doc">
      <span class="doc-title">
        <span :class="{ gone: $clicks >= 3 }">plan</span>
        <span :class="{ gone: $clicks < 3 }">spec</span>
      </span>
      <div class="item"><i /><span style="width: 85%" /></div>
      <div class="item"><i /><span style="width: 60%" /></div>
      <div class="item"><i /><span style="width: 75%" /></div>
      <div class="item"><i /><span style="width: 50%" /></div>
      <div class="item extra" :class="{ shown: $clicks >= 3 }"><i /><span style="width: 80%" /></div>
      <div class="item extra" :class="{ shown: $clicks >= 3 }"><i /><span style="width: 65%" /></div>
    </div>
  </div>

  <div class="insert" :class="{ shown: $clicks >= 4 }">
    <SketchArrow :width="50" />
    <div class="stage">
      <span class="tag">/to-tickets</span>
      <div class="tickets">
        <div class="ticket"><i /><span style="width: 70%" /></div>
        <div class="ticket"><i /><span style="width: 55%" /></div>
        <div class="ticket"><i /><span style="width: 80%" /></div>
      </div>
    </div>
  </div>

  <SketchArrow :width="50" />

  <div class="stage">
    <span class="tag" :class="{ gone: $clicks < 5 }">/implement</span>
    <div class="contexts" :class="{ many: $clicks >= 5 }">
      <div class="ctx back" />
      <div class="ctx mid" />
      <div class="ctx front">
        <span class="frame-label" :class="{ gone: $clicks >= 5 }">fresh context</span>
        <img src="/claude-logo.png" alt="Claude">
      </div>
    </div>
  </div>

  <div class="insert" :class="{ shown: $clicks >= 6 }">
    <SketchArrow :width="50" />
    <div class="stage">
      <span class="tag">/code-review</span>
      <div class="review">
        <div class="code">
          <span style="width: 70%" />
          <span style="width: 85%; margin-left: 0.6rem" />
          <span style="width: 55%; margin-left: 0.6rem" />
          <span style="width: 40%" />
        </div>
        <svg class="lens" viewBox="0 0 48 48" fill="none">
          <circle cx="19" cy="19" r="13" stroke="var(--wb-ink)" stroke-width="3.5" fill="var(--wb-paper)" fill-opacity="0.6" />
          <path d="M 29 29 L 44 44" stroke="var(--wb-ink)" stroke-width="4.5" stroke-linecap="round" />
        </svg>
      </div>
    </div>
  </div>

  <SketchArrow :width="50" />

  <div class="stage">
    <div class="wb-box green output">
      <span style="width: 90%" />
      <span style="width: 70%" />
      <span style="width: 80%" />
      <svg class="check" viewBox="0 0 40 32" fill="none">
        <path d="M 4 17 L 14 27 L 36 4" stroke="var(--wb-green)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </div>
    <p class="note better" :class="{ gone: $clicks >= 1 }">much better!</p>
  </div>
</div>


<p class="wb-note coda" :class="{ gone: $clicks < 8 }">And once again, this worked for a while...</p>

<style>
.upgrade {
  position: relative;
  display: inline-block;
  max-width: 0;
  margin-right: -0.3em;
  opacity: 0;
  overflow-x: clip;
  vertical-align: bottom;
  font-family: 'Caveat', cursive;
  font-size: 1.35em;
  line-height: 1;
  color: var(--wb-orange);
  white-space: nowrap;
  rotate: -5deg;
  transition: max-width 0.6s ease, margin-right 0.6s ease, opacity 0.4s ease 0.2s;
}
.upgrade.shown {
  max-width: 5em;
  margin-right: 0;
  opacity: 1;
}
.upgrade svg {
  position: absolute;
  left: 0;
  bottom: -0.1em;
  width: 100%;
  height: 0.3em;
}
.gone {
  opacity: 0 !important;
}
.doc-title > span,
.tag,
.frame-label,
.note,
.proto {
  transition: opacity 0.5s ease;
}
.coda {
  position: absolute;
  right: 2.5rem;
  bottom: 1.75rem;
  margin: 0;
  font-size: 2rem;
  transition: opacity 0.5s ease;
}
.flow {
  zoom: 0.82;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  margin-top: 9rem;
}
.stage {
  position: relative;
  height: 12rem;
  display: flex;
  align-items: center;
}
.tag {
  position: absolute;
  bottom: calc(100% + 0.25rem);
  left: 50%;
  translate: -50% 0;
  padding: 0.15rem 0.6rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.9rem;
  white-space: nowrap;
  border: 2px solid var(--wb-violet);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-violet-fill);
}
.tag-below {
  top: calc(100% + 0.5rem);
  bottom: auto;
}
.frame {
  position: relative;
  padding: 1.1rem 0.8rem 0.8rem;
  border: 2.5px dashed var(--wb-ink-soft);
  border-radius: var(--wb-sketch-radius);
}
.frame-label {
  position: absolute;
  top: -1.1rem;
  left: 0.8rem;
  padding: 0 0.4rem;
  font-family: 'Caveat', cursive;
  font-size: 1.4rem;
  color: var(--wb-ink-soft);
  white-space: nowrap;
  background: var(--wb-paper);
}
.chat {
  width: 9.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
.bubble {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.35rem 0.55rem;
  border: 2px solid var(--wb-ink);
  border-radius: 0.8rem;
  font-size: 0.8rem;
}
.bubble.prompt {
  white-space: nowrap;
}
.bubble.me:not(.prompt) {
  margin-right: 1.25rem;
}
.bubble.ai {
  margin-left: 1.25rem;
  border-color: var(--wb-violet);
  background: var(--wb-violet-fill);
}
.bubble span {
  height: 0.3rem;
  border-radius: 999px;
  background: var(--wb-grid);
}
.bubble.ai span {
  background: #c9b8f5;
}
.note {
  position: absolute;
  top: calc(100% - 0.5rem);
  margin: 0;
  font-family: 'Caveat', cursive;
  font-size: 1.6rem;
  white-space: nowrap;
  rotate: -4deg;
}
.refine {
  left: 0.5rem;
  color: var(--wb-violet);
}
.better {
  right: 0;
  top: calc(50% + 3.5rem);
  color: var(--wb-green);
}
.proto {
  position: absolute;
  right: -2.25rem;
  bottom: -0.5rem;
  rotate: 6deg;
}
.wireframe {
  width: 5rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.4rem;
  border: 2px solid var(--wb-ink);
  border-radius: 4px;
  background: var(--wb-paper);
}
.wireframe b {
  height: 1.4rem;
  border: 1.5px dashed var(--wb-ink-soft);
  border-radius: 3px;
}
.wireframe i {
  height: 0.3rem;
  border-radius: 999px;
  background: var(--wb-grid);
}
.doc {
  width: 6.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 0.5rem 0.75rem 0.8rem;
}
.doc-title {
  display: grid;
  font-family: 'Caveat', cursive;
  font-size: 1.3rem;
  line-height: 1;
  color: var(--wb-violet);
}
.doc-title > span {
  grid-area: 1 / 1;
}
.item {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}
.item.extra {
  max-height: 0;
  margin-top: -0.45rem;
  opacity: 0;
  overflow: hidden;
  transition: max-height 0.5s ease, margin-top 0.5s ease, opacity 0.5s ease;
}
.item.extra.shown {
  max-height: 1rem;
  margin-top: 0;
  opacity: 1;
}
.item i,
.ticket i {
  flex: none;
  width: 0.6rem;
  height: 0.6rem;
  border: 2px solid var(--wb-violet);
  border-radius: 2px;
}
.item span,
.ticket span {
  height: 0.3rem;
  border-radius: 999px;
  background: #c9b8f5;
}
.insert {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  max-width: 0;
  margin-left: -0.6rem;
  opacity: 0;
  overflow-x: clip;
  transition: max-width 0.7s ease, margin-left 0.7s ease, opacity 0.5s ease 0.2s;
}
.insert.shown {
  max-width: 14rem;
  margin-left: 0;
  opacity: 1;
}
.tickets {
  position: relative;
  width: 7.5rem;
  height: 7rem;
}
.ticket {
  position: absolute;
  left: 0.6rem;
  width: 5.5rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 0.6rem;
  border: 2px solid var(--wb-violet);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-violet-fill);
}
.ticket:nth-child(1) { top: 0.4rem; rotate: -4deg; }
.ticket:nth-child(2) { top: 2.7rem; left: 1.1rem; rotate: 3deg; }
.ticket:nth-child(3) { top: 5rem; rotate: -2deg; }
.contexts {
  position: relative;
  width: 7rem;
  height: 6rem;
}
.ctx {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  width: 5rem;
  height: 5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2.5px dashed var(--wb-ink-soft);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-paper);
  transition: top 0.6s ease, left 0.6s ease, opacity 0.4s ease;
}
.ctx.back,
.ctx.mid {
  opacity: 0;
}
.many .ctx.back { top: 0; left: 1.5rem; opacity: 1; }
.many .ctx.mid { top: 0.75rem; left: 0.75rem; opacity: 1; }
.many .ctx.front { top: 1.5rem; left: 0; }
.ctx img {
  width: 3rem;
  height: 3rem;
}
.review {
  position: relative;
  width: 8.75rem;
}
.code {
  width: 5.5rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.7rem 0.7rem 0.9rem;
  border: 2px solid var(--wb-ink);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-code);
}
.code span {
  height: 0.3rem;
  border-radius: 999px;
  background: #cfccc4;
}
.lens {
  position: absolute;
  right: 0.2rem;
  bottom: -1.1rem;
  width: 3rem;
  rotate: -8deg;
}
.output {
  position: relative;
  width: 6rem;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}
.output span {
  height: 0.4rem;
  border-radius: 999px;
  background: #a9e3b4;
}
.check {
  position: absolute;
  right: -1.1rem;
  top: -1.3rem;
  width: 2.3rem;
}
</style>

---
title: Friction
---

<div class="cards" :class="{ dim: $clicks >= 4 }">
  <div v-click="1" class="card">
    <div class="pic pr">
      <div class="pr-box">
        <span class="pr-title">PR #142</span>
        <span style="width: 85%" />
        <span style="width: 65%" />
        <span style="width: 75%" />
      </div>
      <div class="comment c1">bug!</div>
      <div class="comment c2">this breaks…</div>
    </div>
    <p class="caption">Teammates found the bugs</p>
  </div>
  <div v-click="2" class="card">
    <div class="pic local">
      <div class="browser">
        <div class="bar"><i /><i /><i /><span>localhost:3000</span></div>
        <div class="checks">
          <div><b class="done" /><span style="width: 70%" /></div>
          <div><b class="done" /><span style="width: 55%" /></div>
          <div><b /><span style="width: 80%" /></div>
          <div><b /><span style="width: 45%" /></div>
        </div>
      </div>
    </div>
    <p class="caption">I tested every feature by hand</p>
  </div>
  <div v-click="3" class="card">
    <div class="pic tied">
      <div class="chips">
        <span class="chip">/grill-me</span>
        <span class="chip">/to-spec</span>
        <span class="chip">/implement</span>
      </div>
      <div class="changed">updated<br>upstream!</div>
    </div>
    <p class="caption">Tied to someone else's skills</p>
  </div>
</div>

<div v-click="4" class="hype">
  <div class="postit stat">
    <span class="num">2.5k</span>
    <span class="unit">PRs / month</span>
    <span class="who">— this is just crazy</span>
    <span class="source"><img src="/poteto.png" alt="">lauren (@poteto)</span>
  </div>
  <span v-click="5" class="postit buzz b1">software factories<span class="who">— no unions</span></span>
  <span v-click="5" class="postit buzz b2">agents shipping 24/7<span class="who">— startup with 3 active users</span></span>
  <span v-click="5" class="postit buzz b3">10x output<span class="who">— your cousin, the vibe coder</span></span>
</div>

<div v-click="6" class="idea">
  <svg class="bulb" viewBox="0 0 48 64" fill="none">
    <path d="M 24 6 C 11 6 5 16 6 26 C 7 34 14 38 15 46 L 33 46 C 34 38 41 34 42 26 C 43 16 37 6 24 6 Z" stroke="var(--wb-green)" stroke-width="3.5" stroke-linejoin="round" fill="var(--wb-green-fill)" />
    <path d="M 17 52 L 31 52 M 19 58 L 29 58" stroke="var(--wb-green)" stroke-width="3.5" stroke-linecap="round" />
  </svg>
  <span>I can improve this</span>
</div>

<style>
.cards {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 6.5rem;
}
.card {
  width: 15rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.pic {
  position: relative;
  width: 100%;
  height: 10rem;
  display: flex;
  align-items: center;
  justify-content: center;
}
.caption {
  margin: 1rem 0 0;
  font-size: 1.15rem;
  line-height: 1.3;
  text-align: center;
  text-wrap: balance;
}
.pr-box {
  width: 9rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.7rem 0.9rem 1rem;
  border: 2.5px solid var(--wb-ink);
  border-radius: var(--wb-sketch-radius);
}
.pr-title {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
}
.pr-box span:not(.pr-title) {
  height: 0.35rem;
  border-radius: 999px;
  background: var(--wb-grid);
}
.comment {
  position: absolute;
  padding: 0.2rem 0.6rem;
  font-family: 'Caveat', cursive;
  font-size: 1.3rem;
  line-height: 1.1;
  color: var(--wb-red);
  white-space: nowrap;
  border: 2px solid var(--wb-red);
  border-radius: 0.8rem 0.8rem 0.8rem 0.1rem;
  background: var(--wb-red-fill);
}
.c1 {
  top: 0.4rem;
  right: 0.3rem;
  rotate: 6deg;
}
.c2 {
  bottom: 0.3rem;
  left: 0;
  rotate: -5deg;
}
.browser {
  width: 11rem;
  border: 2.5px solid var(--wb-ink);
  border-radius: 0.5rem;
  overflow: hidden;
}
.bar {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.3rem 0.5rem;
  border-bottom: 2px solid var(--wb-ink);
  background: var(--wb-code);
}
.bar i {
  width: 0.45rem;
  height: 0.45rem;
  border: 1.5px solid var(--wb-ink);
  border-radius: 50%;
}
.bar span {
  margin-left: 0.4rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
}
.checks {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 0.7rem 0.8rem 0.8rem;
}
.checks div {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.checks b {
  flex: none;
  width: 0.8rem;
  height: 0.8rem;
  border: 2px solid var(--wb-ink);
  border-radius: 3px;
}
.checks b.done {
  background: linear-gradient(45deg, transparent 42%, var(--wb-red) 42%, var(--wb-red) 58%, transparent 58%),
    linear-gradient(-45deg, transparent 42%, var(--wb-red) 42%, var(--wb-red) 58%, transparent 58%);
}
.checks span {
  height: 0.35rem;
  border-radius: 999px;
  background: var(--wb-grid);
}
.chips {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
  margin-right: 5.5rem;
}
.chip {
  padding: 0.15rem 0.6rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  border: 2px solid var(--wb-ink);
  border-radius: var(--wb-sketch-radius);
}
.changed {
  position: absolute;
  right: 0;
  top: 50%;
  translate: 0 -50%;
  padding: 0.2rem 0.6rem;
  line-height: 1;
  text-align: center;
  font-family: 'Caveat', cursive;
  font-size: 1.3rem;
  color: var(--wb-red);
  white-space: nowrap;
  border: 2px solid var(--wb-red);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-red-fill);
  rotate: -6deg;
}
.cards {
  transition: opacity 0.5s ease;
}
.cards.dim {
  opacity: 0.2;
}
.hype {
  position: absolute;
  inset: 0;
}
.postit {
  position: absolute;
  padding: 0.6rem 1.2rem;
  border: 3px solid var(--wb-orange);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-orange-fill);
}
.stat {
  left: 5%;
  bottom: 7%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.7rem 1.6rem 0.8rem;
  rotate: -3deg;
}
.num {
  font-size: 3rem;
  font-weight: 700;
  line-height: 1;
}
.unit {
  font-size: 1.1rem;
}
.who {
  margin-top: 0.2rem;
  font-weight: 400;
  font-family: 'Caveat', cursive;
  font-size: 1.3rem;
  color: var(--wb-ink-soft);
}
.source {
  position: absolute;
  bottom: calc(100% + 0.4rem);
  left: 0.25rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  white-space: nowrap;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  color: var(--wb-ink-soft);
}
.source img {
  width: 1.9rem;
  height: 1.9rem;
  border: 2px solid var(--wb-ink);
  border-radius: 50%;
}
.buzz {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 1.25rem;
  font-weight: 600;
  white-space: nowrap;
}
.b1 { left: 6%; top: 9%; rotate: -5deg; }
.b2 { right: 5%; top: 11%; rotate: 4deg; }
.b3 { right: 8%; bottom: 10%; rotate: -3deg; }
.idea {
  position: absolute;
  left: 50%;
  top: 50%;
  translate: -50% -50%;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.5rem 1.5rem;
  border-radius: 999px;
  background: var(--wb-paper);
  box-shadow: 0 0 2rem 1.5rem var(--wb-paper);
}
.idea span {
  font-family: 'Caveat', cursive;
  font-size: 3.4rem;
  color: var(--wb-green);
  white-space: nowrap;
  rotate: -3deg;
}
.bulb {
  width: 3rem;
}
</style>
