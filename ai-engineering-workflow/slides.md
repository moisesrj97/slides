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

<img src="/me.png" alt="" class="cover-me">

<style>
.subtitle {
  font-size: 1.6rem;
  transform: translate(10rem, 0.25rem) rotate(-10deg);
}
.cover-me {
  position: absolute;
  left: 2.5rem;
  bottom: 1.75rem;
  width: 5.5rem;
  rotate: -4deg;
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
<div v-click="3" class="skill slot" style="left: 50%; top: 9%; --r: -3deg; transition-delay: 0.84s">/retro</div>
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
.skill.slot {
  color: transparent;
  border: 2.5px dotted var(--wb-ink-soft);
  background: none;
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

---
title: The spark
clicks: 3
---

<div class="spark-chart">
  <svg viewBox="0 0 640 330" fill="none">
    <path d="M 50 20 L 50 280 L 610 280" stroke="var(--wb-ink)" stroke-width="2.5" stroke-linecap="round" />
    <text x="600" y="306" text-anchor="end" class="axis">time</text>
    <g :class="{ drawn: $clicks >= 1 }">
      <path class="line" pathLength="1" d="M 60 262 C 220 250 330 150 520 52" stroke="var(--wb-violet)" stroke-width="4" stroke-linecap="round" />
      <text x="525" y="38" text-anchor="end" class="label ai">code written by AI</text>
      <path class="line" pathLength="1" d="M 60 62 C 220 70 360 170 500 228" stroke="var(--wb-ink-soft)" stroke-width="4" stroke-linecap="round" />
      <text x="70" y="44" class="label craft">my excitement</text>
    </g>
    <g :class="{ drawn: $clicks >= 2 }">
      <path class="line slow" pathLength="1" d="M 500 228 C 530 210 550 140 585 70" stroke="var(--wb-orange)" stroke-width="5" stroke-linecap="round" />
      <path class="flash" d="M 500 204 L 500 190 M 500 252 L 500 266 M 476 228 L 462 228 M 524 228 L 538 228 M 483 211 L 473 201 M 517 245 L 527 255 M 483 245 L 473 255 M 517 211 L 527 201" stroke="var(--wb-orange)" stroke-width="3.5" stroke-linecap="round" />
      <path class="flash" d="M 585 70 L 572 76 M 585 70 L 589 84" stroke="var(--wb-orange)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
    </g>
  </svg>
  <p class="spark-note" :class="{ shown: $clicks >= 3 }">…until wanting to do it better lit the spark again</p>
</div>

<style>
.spark-chart {
  position: relative;
  width: 40rem;
  margin: 2.5rem auto 0;
}
.spark-chart svg {
  width: 100%;
}
.axis,
.label {
  font-family: 'Caveat', cursive;
  stroke: none;
}
.axis {
  font-size: 22px;
  fill: var(--wb-ink-soft);
}
.label {
  font-size: 30px;
}
.label.ai {
  fill: var(--wb-violet);
}
.label.craft {
  fill: var(--wb-ink-soft);
}
/* The round linecap leaves a dot where an undrawn line ends, so it is also hidden. */
.line {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  opacity: 0;
  transition: stroke-dashoffset 1.4s ease, opacity 0.1s;
}
.line.slow {
  transition-duration: 0.9s, 0.1s;
  transition-delay: 0.2s;
}
.label,
.flash {
  opacity: 0;
  transition: opacity 0.4s ease 0.9s;
}
.drawn .line {
  stroke-dashoffset: 0;
  opacity: 1;
}
.drawn .label,
.drawn .flash {
  opacity: 1;
}
.spark-note {
  position: absolute;
  right: -2rem;
  bottom: -1.5rem;
  margin: 0;
  font-family: 'Caveat', cursive;
  font-size: 2.2rem;
  color: var(--wb-orange);
  white-space: nowrap;
  rotate: -3deg;
  opacity: 0;
  transition: opacity 0.5s ease;
}
.spark-note.shown {
  opacity: 1;
}
</style>

---
title: The review loop
---

<StageTitle>The review loop</StageTitle>

<div class="loop-flow" :class="{ dim: $clicks >= 8 }">
  <div v-click="2" class="wb-box violet spec">
    <span class="spec-title">spec</span>
    <div class="row"><i /><span style="width: 85%" /></div>
    <div class="row"><i /><span style="width: 60%" /></div>
    <div class="row"><i /><span style="width: 75%" /></div>
  </div>
  <div v-click="3" class="flex items-center gap-3">
    <div class="skill-step">
      <SketchArrow :width="130" />
      <span class="origin"><code>/implement-spec-in-stack</code><em>no longer exists</em></span>
    </div>
    <div class="wb-box green feature">
      <span style="width: 90%" />
      <span style="width: 70%" />
      <span style="width: 80%" />
      <svg class="done" viewBox="0 0 40 32" fill="none">
        <path d="M 4 17 L 14 27 L 36 4" stroke="var(--wb-green)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </div>
  </div>
  <div v-click="4" class="flex items-center gap-3">
    <SketchArrow :width="60" />
    <div class="debate">
      <div class="agent">
        <div class="wb-box violet face">
          <svg viewBox="0 0 48 48" fill="none">
            <circle cx="20" cy="20" r="12" stroke="var(--wb-violet)" stroke-width="3.5" />
            <path d="M 29 29 L 42 42" stroke="var(--wb-violet)" stroke-width="4" stroke-linecap="round" />
          </svg>
        </div>
        <span class="role">reviewer</span>
      </div>
      <div class="exchange">
        <svg viewBox="0 0 140 110" fill="none">
          <path d="M 10 42 Q 70 4 130 42" stroke="var(--wb-red)" stroke-width="2.5" stroke-linecap="round" />
          <path d="M 116 38 L 130 42 L 124 28" stroke="var(--wb-red)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M 130 68 Q 70 106 10 68" stroke="var(--wb-ink)" stroke-width="2.5" stroke-linecap="round" />
          <path d="M 24 72 L 10 68 L 16 82" stroke="var(--wb-ink)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span class="say attack">bug!</span>
        <span class="say defend">not a bug</span>
        <span v-click="5" class="rounds">×5</span>
      </div>
      <div class="agent">
        <div class="wb-box violet face">
          <svg viewBox="0 0 48 48" fill="none">
            <path d="M 24 5 L 40 11 C 40 26 35 37 24 43 C 13 37 8 26 8 11 Z" stroke="var(--wb-violet)" stroke-width="3.5" stroke-linejoin="round" />
          </svg>
        </div>
        <span class="role">defender</span>
      </div>
      <p class="until">…until both agree</p>
    </div>
  </div>
  <div v-click="5" class="flex items-center gap-3">
    <SketchArrow :width="60" />
    <div class="fixes">
      <span v-for="n in 5" :key="n" class="fix">fix #{{ n }}</span>
      <svg v-click="7" class="strike" viewBox="0 0 100 160" fill="none" preserveAspectRatio="none">
        <path d="M 8 10 L 92 150 M 92 12 L 10 148" stroke="var(--wb-red)" stroke-width="5" stroke-linecap="round" />
      </svg>
      <span v-click="7" class="reverted">reverted</span>
    </div>
  </div>
</div>

<p v-click="[6, 7]" class="wb-note verdict potential collapse-hidden">this has potential!</p>
<p v-click="[7, 8]" class="wb-note verdict creep collapse-hidden">…both agreed it was all scope creep, born from an older problem</p>

<div v-click="8" class="lessons">
  <div class="wb-box green lesson">
    Reviewing in a loop works
    <span class="credit">— backed by ideas from mega.dev</span>
  </div>
  <div class="wb-box red lesson">
    Risk: scope creep
  </div>
</div>

<style>
.collapse-hidden.slidev-vclick-hidden {
  display: none;
}
.loop-flow {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 9rem;
  zoom: 0.85;
  transition: opacity 0.5s ease;
}
.loop-flow.dim {
  opacity: 0.2;
}
.spec {
  position: relative;
  width: 7rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.6rem 0.8rem 0.8rem;
}
.spec-title {
  font-family: 'Caveat', cursive;
  font-size: 1.4rem;
  line-height: 1;
  color: var(--wb-violet);
}
.skill-step {
  position: relative;
}
.feature {
  position: relative;
  width: 7rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
.feature span {
  height: 0.45rem;
  border-radius: 999px;
  background: #a9e3b4;
}
.origin {
  position: absolute;
  bottom: calc(100% + 2.6rem);
  left: 50%;
  translate: -50% 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  white-space: nowrap;
}
.origin code {
  padding: 0.1rem 0.5rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.95rem;
  color: var(--wb-violet);
  background: none;
  border: 2px dashed var(--wb-violet);
  border-radius: var(--wb-sketch-radius);
}
.origin em {
  order: -1;
  font-family: 'Caveat', cursive;
  font-style: normal;
  font-size: 1.2rem;
  line-height: 1.1;
  color: var(--wb-ink-soft);
  rotate: -4deg;
}
.row {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}
.row i {
  flex: none;
  width: 0.6rem;
  height: 0.6rem;
  border: 2px solid var(--wb-violet);
  border-radius: 2px;
}
.row span {
  height: 0.35rem;
  border-radius: 999px;
  background: #c9b8f5;
}
.done {
  position: absolute;
  right: -1.1rem;
  top: -1.3rem;
  width: 2.3rem;
}
.debate {
  position: relative;
  display: flex;
  align-items: center;
}
.agent {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
}
.face {
  padding: 0.7rem;
}
.face svg {
  width: 3rem;
  height: 3rem;
}
.role {
  font-family: 'Caveat', cursive;
  font-size: 1.5rem;
  line-height: 1;
}
.exchange {
  position: relative;
  width: 9rem;
  margin-bottom: 1.8rem;
}
.say {
  position: absolute;
  left: 50%;
  translate: -50% 0;
  font-family: 'Caveat', cursive;
  font-size: 1.4rem;
  line-height: 1;
  white-space: nowrap;
}
.attack {
  top: -1.1rem;
  color: var(--wb-red);
}
.defend {
  bottom: -0.9rem;
}
.rounds {
  position: absolute;
  left: 50%;
  top: 50%;
  translate: -50% -50%;
  font-family: 'Caveat', cursive;
  font-size: 2.2rem;
  font-weight: 700;
  line-height: 1;
}
.until {
  position: absolute;
  top: calc(100% + 0.6rem);
  left: 50%;
  translate: -50% 0;
  margin: 0;
  font-family: 'Caveat', cursive;
  font-size: 1.5rem;
  color: var(--wb-ink-soft);
  white-space: nowrap;
}
.fixes {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
.fix {
  padding: 0.1rem 0.6rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  border: 2px solid var(--wb-ink);
  border-radius: var(--wb-sketch-radius);
}
.strike {
  position: absolute;
  inset: -0.4rem -0.6rem;
  width: calc(100% + 1.2rem);
  height: calc(100% + 0.8rem);
}
.reverted {
  position: absolute;
  left: 50%;
  top: 50%;
  translate: -50% -50%;
  rotate: -12deg;
  padding: 0.1rem 0.6rem;
  font-family: 'Caveat', cursive;
  font-size: 1.6rem;
  line-height: 1.1;
  color: var(--wb-red);
  border: 2.5px solid var(--wb-red);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-red-fill);
}
.verdict {
  position: absolute;
  right: 2.5rem;
  bottom: 2rem;
  margin: 0;
  font-size: 2rem;
  rotate: -2deg;
}
.potential {
  color: var(--wb-green);
}
.creep {
  max-width: 34rem;
  text-align: right;
  text-wrap: balance;
  line-height: 1.1;
}
.lessons {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3.5rem;
}
.lesson {
  border-radius: 1.4rem 0.6rem 1.2rem 0.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem 1.75rem;
  font-size: 1.6rem;
  font-weight: 600;
}
.lesson:first-child {
  rotate: -3deg;
}
.lesson:last-child {
  rotate: 3deg;
}
.credit {
  font-family: 'Caveat', cursive;
  font-size: 1.3rem;
  font-weight: 400;
  color: var(--wb-ink-soft);
}
</style>

---
title: Can I trust it?
---

<StageTitle>Can I trust it?</StageTitle>

<div class="intro" :class="{ gone: $clicks >= 4 }">
  <div v-click="2">
  <div class="card" :class="{ solo: $clicks < 3 }">
    <div class="browser">
      <div class="bar"><i /><i /><i /><span>localhost:3000</span></div>
      <div class="checks">
        <div><b class="done" /><span style="width: 70%" /></div>
        <div><b class="done" /><span style="width: 55%" /></div>
        <div><b /><span style="width: 80%" /></div>
        <div><b /><span style="width: 45%" /></div>
      </div>
    </div>
    <p class="caption">I tested every feature by hand</p>
  </div>
  </div>
  <div v-click="3" class="banter">
    <div class="claude-spot">
      <img src="/claude-logo.png" alt="Claude">
      <span class="bubble ai">Done! Tested it,<br>works perfectly.</span>
    </div>
    <div class="me-spot">
      <span class="bubble mine">Sure you did.</span>
    </div>
  </div>
</div>

<div class="trust">
  <div class="ladder-col" :class="{ bare: $clicks < 4 }">
    <span class="ladder-label">the trust ladder</span>
    <div class="ladder">
      <svg viewBox="0 0 120 300" fill="none">
        <path d="M 22 6 L 18 296 M 98 4 L 102 294" stroke="var(--wb-ink)" stroke-width="4" stroke-linecap="round" />
        <path d="M 21 40 L 99 38 M 20 92 L 100 90 M 20 144 L 100 143 M 19 196 L 101 194 M 19 248 L 101 247" stroke="var(--wb-ink)" stroke-width="3.5" stroke-linecap="round" />
      </svg>
      <img src="/me.png" alt="" class="climber" :class="{ hidden: $clicks < 3, talking: $clicks < 4, up: $clicks >= 9 }">
    </div>
    <span class="credit"><img src="/poteto.png" alt=""><img src="/matt-pocock.jpg" alt="">poteto & Matt Pocock</span>
  </div>
  <div class="stage">
    <div class="ask" :class="{ gone: $clicks >= 7 }">
      <p v-click="5" class="question">What do I need to trust it?</p>
      <p v-click="6" class="answer">Evidence.</p>
    </div>
    <div class="tools" :class="{ gone: $clicks < 7 }">
      <div class="kit">
        <div class="term">
          <code>$ dev:doctor</code>
          <div><b>✓</b><span style="width: 70%" /></div>
          <div><b>✓</b><span style="width: 50%" /></div>
          <div><b>✓</b><span style="width: 60%" /></div>
          <span class="pair">expanding an existing script made by a colleague<svg viewBox="0 0 60 50" fill="none"><path d="M 50 6 Q 20 8 14 40" stroke="var(--wb-ink-soft)" stroke-width="2.5" stroke-linecap="round" /><path d="M 6 30 L 14 42 L 22 31" stroke="var(--wb-ink-soft)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" /></svg></span>
        </div>
        <div v-click="8" class="skill-card">
          <code>/verify-local</code>
          <b class="part">apps</b>
          <b class="part">recipes</b>
          <b class="part">known issues</b>
        </div>
      </div>
      <div v-click="9" class="flex items-center gap-3">
        <SketchArrow :width="60" />
        <div class="evidence">
          <div class="proof">
            <svg viewBox="0 0 48 36" fill="none">
              <rect x="3" y="3" width="42" height="30" rx="3" stroke="var(--wb-green)" stroke-width="3" />
              <path d="M 8 28 L 19 16 L 27 24 L 32 19 L 40 28" stroke="var(--wb-green)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
              <circle cx="34" cy="11" r="3" fill="var(--wb-green)" />
            </svg>
            <span>screenshots</span>
          </div>
          <div class="proof">
            <svg viewBox="0 0 48 36" fill="none">
              <rect x="3" y="3" width="42" height="30" rx="3" stroke="var(--wb-green)" stroke-width="3" />
              <path d="M 19 11 L 31 18 L 19 25 Z" stroke="var(--wb-green)" stroke-width="3" stroke-linejoin="round" fill="var(--wb-green-fill)" />
            </svg>
            <span>videos</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<p v-click="10" class="wb-note coda">their PRs had better evidence than mine ever did</p>

<style>
.trust {
  display: flex;
  gap: 2.5rem;
  margin-top: 2.5rem;
}
.ladder-col {
  flex: none;
  width: 10rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
}
.ladder-label {
  font-family: 'Caveat', cursive;
  font-size: 1.6rem;
  line-height: 1;
}
.ladder {
  position: relative;
  width: 5.5rem;
}
.ladder svg {
  width: 100%;
}
.climber {
  position: absolute;
  left: 50%;
  bottom: -0.5rem;
  width: 3.8rem;
  translate: -50% 0;
  transition: translate 1.2s ease, scale 1.2s ease, opacity 0.5s ease;
}
.climber.up {
  translate: -50% -8.5rem;
}
.climber.talking {
  translate: calc(-50% + 37.9rem) 0;
  scale: 1.4;
}
.climber.hidden {
  opacity: 0;
}
.ladder-label,
.ladder svg,
.credit {
  transition: opacity 0.5s ease 0.6s;
}
.bare .ladder-label,
.bare .ladder svg,
.bare .credit {
  opacity: 0;
  transition-delay: 0s;
}
.intro {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4rem;
  padding-top: 3rem;
  transition: opacity 0.5s ease;
}
.card {
  transition: translate 0.6s ease, opacity 0.3s ease;
}
.card.solo {
  translate: 9.8rem 0;
}
.card {
  width: 15rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.caption {
  margin: 1rem 0 0;
  font-size: 1.15rem;
  line-height: 1.3;
  text-align: center;
  text-wrap: balance;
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
.banter {
  display: flex;
  align-items: flex-end;
  gap: 5rem;
  padding-top: 4rem;
}
.me-spot,
.claude-spot {
  position: relative;
  width: 5.3rem;
  height: 5.6rem;
  display: flex;
  align-items: center;
  justify-content: center;
}
.claude-spot img {
  width: 4.2rem;
}
.bubble {
  position: absolute;
  bottom: calc(100% + 0.6rem);
  padding: 0.35rem 0.8rem;
  font-family: 'Caveat', cursive;
  font-size: 1.5rem;
  line-height: 1.1;
  white-space: nowrap;
  border: 2px solid var(--wb-ink);
  background: var(--wb-paper);
}
.bubble.mine {
  left: 1.5rem;
  border-radius: 0.9rem 0.9rem 0.1rem 0.9rem;
  rotate: -3deg;
}
.bubble.ai {
  right: -1.5rem;
  bottom: calc(100% + 3.4rem);
  border-color: var(--wb-violet);
  background: var(--wb-violet-fill);
  border-radius: 0.9rem 0.9rem 0.9rem 0.1rem;
  rotate: 2deg;
}
.credit {
  display: flex;
  align-items: center;
  margin-top: 0.4rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  color: var(--wb-ink-soft);
  white-space: nowrap;
}
.credit img {
  width: 1.7rem;
  height: 1.7rem;
  object-fit: cover;
  border: 2px solid var(--wb-ink);
  border-radius: 50%;
}
.credit img + img {
  margin-left: -0.5rem;
  margin-right: 0.4rem;
}
.stage {
  flex: 1;
  display: grid;
  align-items: center;
  justify-items: center;
}
.ask,
.tools {
  grid-area: 1 / 1;
  transition: opacity 0.5s ease;
}
.gone {
  opacity: 0;
}
.ask {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}
.question {
  margin: 0;
  font-size: 2.2rem;
}
.answer {
  margin: 0;
  font-family: 'Caveat', cursive;
  font-size: 4.5rem;
  line-height: 1;
  color: var(--wb-green);
  rotate: -3deg;
}
.tools {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.kit {
  position: relative;
  width: 19.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
}
.term {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.6rem 0.9rem 0.8rem;
  border: 2.5px solid var(--wb-ink);
  border-radius: 0.5rem;
  background: var(--wb-code);
}
.term code,
.skill-card code {
  padding: 0;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.95rem;
  background: none;
}
.term div {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.term b {
  font-size: 0.8rem;
  color: var(--wb-green);
}
.term div span {
  height: 0.35rem;
  border-radius: 999px;
  background: var(--wb-grid);
}
.pair {
  position: absolute;
  bottom: calc(100% + 1.3rem);
  left: 7rem;
  font-family: 'Caveat', cursive;
  font-size: 1.4rem;
  line-height: 1;
  color: var(--wb-ink-soft);
  white-space: nowrap;
  rotate: -2deg;
}
.pair svg {
  position: absolute;
  right: 100%;
  top: 0.2rem;
  margin-right: 0.1rem;
  width: 3rem;
}
.skill-card {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 0.6rem 0.9rem 0.8rem;
  border: 2.5px solid var(--wb-violet);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-violet-fill);
}
.skill-card code {
  color: var(--wb-violet);
}
.part {
  font-size: 1rem;
  line-height: 1.2;
  color: var(--wb-violet);
}
.evidence {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.proof {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  padding: 0.6rem 1rem 0.4rem;
  border: 2.5px solid var(--wb-green);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-green-fill);
}
.proof svg {
  width: 3rem;
}
.proof span {
  font-family: 'Caveat', cursive;
  font-size: 1.3rem;
  line-height: 1;
}
.coda {
  position: absolute;
  right: 2.5rem;
  bottom: 1.5rem;
  margin: 0;
  font-size: 2rem;
}
</style>

---
title: Evidence in the PR
---

# Evidence in the PR

<div class="shots">
  <figure v-click="1" class="shot left">
    <img src="/evidence-screenshot.png" alt="QA section of a PR with a screenshot of the feature running locally">
    <figcaption>screenshots of each scenario</figcaption>
  </figure>
  <figure v-click="2" class="shot right">
    <img src="/evidence-video.png" alt="PR description with a recorded video of a QA scenario">
    <figcaption>videos of each flow</figcaption>
  </figure>
</div>

<p v-click="3" class="wb-note coda">uploaded to the PR, so reviewers see it working</p>

<style>
.shots {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 2.5rem;
  margin-top: 1.5rem;
}
.shot {
  width: 24rem;
  margin: 0;
  padding: 0.6rem 0.6rem 0;
  border: 2.5px solid var(--wb-ink);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-paper);
}
.shot.left {
  rotate: -2deg;
}
.shot.right {
  margin-top: 1.5rem;
  rotate: 2deg;
}
.shot img {
  width: 100%;
  max-height: 19rem;
  object-fit: cover;
  object-position: top;
  border-radius: 0.2rem;
}
.shot figcaption {
  padding: 0.2rem 0 0.3rem;
  text-align: center;
  font-family: 'Caveat', cursive;
  font-size: 1.5rem;
  color: var(--wb-green);
}
.coda {
  position: absolute;
  right: 2.5rem;
  bottom: 1.2rem;
  margin: 0;
  font-size: 1.8rem;
}
</style>

---
title: Merge risk
---

# Merge risk

what users suffer if it fails

<div class="risk">
  <div class="lights">
    <div class="housing">
      <i class="lamp green" :class="{ lit: $clicks >= 1 }" />
      <i class="lamp yellow" :class="{ lit: $clicks >= 2 }" />
      <i class="lamp red" :class="{ lit: $clicks >= 3 }" />
    </div>
    <div class="labels">
      <p v-click="1">nobody notices, or it's behind a flag</p>
      <p v-click="2">a secondary flow breaks, <span class="revert">a revert fixes it</span></p>
      <p v-click="3">a main flow breaks, or <span class="revert">a revert isn't enough</span></p>
    </div>
  </div>
  <div v-click="4" class="pr-card">
    <span class="pr-head">## How to revert</span>
    <span class="pr-line">Revert this PR.</span>
    <span class="pr-alt">or the steps: migrations, data, flags, consumers</span>
    <span class="pr-head">## Merge risk</span>
    <span class="pr-line"><i class="dot" /> Medium</span>
    <span class="pr-alt">each reason cites the code it rests on</span>
  </div>
</div>

<style>
.risk {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4rem;
  margin-top: 3rem;
}
.lights {
  display: flex;
  gap: 1.5rem;
}
.housing {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem 0.9rem;
  border: 3px solid var(--wb-ink);
  border-radius: 2.5rem 2.2rem 2.6rem 2.3rem;
  background: var(--wb-paper);
}
.lamp {
  width: 3.6rem;
  height: 3.6rem;
  border: 3px solid var(--wb-ink-soft);
  border-radius: 50%;
  background: var(--wb-grid);
  transition: background 0.3s, border-color 0.3s;
}
.lamp.green.lit { border-color: var(--wb-green); background: var(--wb-green-fill); }
.lamp.yellow.lit { border-color: var(--wb-orange); background: var(--wb-orange-fill); }
.lamp.red.lit { border-color: var(--wb-red); background: var(--wb-red-fill); }
.labels {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  width: 23rem;
}
.labels p {
  margin: 0;
  font-size: 1.15rem;
  line-height: 1.3;
}
.revert {
  font-family: 'Caveat', cursive;
  font-size: 1.5rem;
  color: var(--wb-ink-soft);
}
.pr-card {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  width: 20rem;
  padding: 0.9rem 1.2rem 1rem;
  border: 2.5px solid var(--wb-ink);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-code);
  rotate: 1.5deg;
}
.pr-head {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.95rem;
  font-weight: 600;
}
.pr-head:not(:first-child) {
  margin-top: 0.7rem;
}
.pr-line {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 1.05rem;
}
.pr-alt {
  font-family: 'Caveat', cursive;
  font-size: 1.35rem;
  line-height: 1;
  color: var(--wb-ink-soft);
}
.dot {
  width: 0.9rem;
  height: 0.9rem;
  border: 2px solid var(--wb-orange);
  border-radius: 50%;
  background: var(--wb-orange-fill);
}
</style>

---
title: Don't stand still
---

<StageTitle>Don't stand still</StageTitle>

<div class="why" :class="{ gone: $clicks >= 4 }">
  <div v-click="2" class="run">
    <div class="seg on">
      <span class="who"><img src="/me.png" alt="">hands-on</span>
      <span class="what">refine it together</span>
    </div>
    <div class="seg off">
      <span class="who"><img src="/claude-logo.png" alt="">hands-off</span>
      <span class="what">the agent works alone</span>
      <div class="stuck" :class="{ shown: $clicks >= 3 }"><span>stuck on one friction</span></div>
      <span class="tick" style="left: 0">0h</span>
      <span class="tick" style="left: 33.3%">1h</span>
      <span class="tick" style="left: 66.6%">2h</span>
      <span class="tick" style="left: 100%">3h</span>
    </div>
  </div>
  <p v-click="3" class="again">2 of 3 hours waiting… on a friction it would likely hit again</p>
</div>

<div class="manual" :class="{ gone: $clicks >= 6 }">
  <div v-click="4" class="manual-inner">
    <span class="cmd">/retro</span>
    <span class="by"><img src="/matt-pocock.jpg" alt="">Matt Pocock</span>
    <p v-click="5" class="catch">…but I had to remember to run it</p>
  </div>
</div>

<div class="loop" :class="{ gone: $clicks < 6 }">
  <svg class="arcs" viewBox="0 0 736 368" fill="none">
    <g v-click="7">
      <path d="M 450 45 Q 600 60 615 140" stroke="var(--wb-ink)" stroke-width="2.5" stroke-linecap="round" />
      <path d="M 606 128 L 615 141 L 624 127" stroke="var(--wb-ink)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    </g>
    <g v-click="8">
      <path d="M 615 230 Q 600 310 460 320" stroke="var(--wb-ink)" stroke-width="2.5" stroke-linecap="round" />
      <path d="M 474 312 L 460 320 L 474 328" stroke="var(--wb-ink)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    </g>
    <g v-click="9">
      <path d="M 276 320 Q 130 310 120 230" stroke="var(--wb-ink)" stroke-width="2.5" stroke-linecap="round" />
      <path d="M 111 243 L 120 230 L 128 244" stroke="var(--wb-ink)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    </g>
    <g v-click="10">
      <path d="M 120 140 Q 135 60 286 45" stroke="var(--wb-orange)" stroke-width="3" stroke-linecap="round" />
      <path d="M 272 37 L 286 45 L 272 52" stroke="var(--wb-orange)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    </g>
  </svg>

  <div class="node n-top">
    <div class="wb-box session"><img src="/claude-logo.png" alt="">agent session</div>
  </div>
  <div v-click="7" class="node n-right">
    <span class="cmd">/retro-with-docs</span>
    <span class="when">at the end of every session<br>+ a daily sweep for the rest</span>
  </div>
  <div v-click="8" class="node n-bottom">
    <svg class="pile" viewBox="0 0 64 52" fill="none">
      <rect x="14" y="4" width="40" height="30" rx="2" stroke="var(--wb-ink)" stroke-width="2.5" fill="var(--wb-paper)" />
      <rect x="9" y="10" width="40" height="30" rx="2" stroke="var(--wb-ink)" stroke-width="2.5" fill="var(--wb-paper)" />
      <rect x="4" y="16" width="40" height="30" rx="2" stroke="var(--wb-ink)" stroke-width="2.5" fill="var(--wb-paper)" />
      <path d="M 11 26 L 36 26 M 11 33 L 30 33" stroke="var(--wb-grid)" stroke-width="3" stroke-linecap="round" />
    </svg>
    <span class="when">findings pile up</span>
  </div>
  <div v-click="9" class="node n-left">
    <span class="cmd">/retro-digest</span>
    <span class="when">every Monday</span>
  </div>
  <div v-click="10" class="gate">
    <img src="/me.png" alt="">
    <span>I approve<br>the fixes</span>
  </div>

  <div v-click="11" class="stats">
    <span><b>583</b> retros</span>
    <span><b>289</b> findings fixed</span>
    <em>in 5 weeks</em>
  </div>
</div>

<p v-click="12" class="credit-note">my own idea at first, later backed by Kent&nbsp;C.&nbsp;Dodds' “frictions” in the mega.dev course</p>

<style>
.why {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3.2rem;
  transition: opacity 0.5s ease;
}
.run {
  display: flex;
  align-items: stretch;
}
.seg {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.2rem;
  height: 5rem;
  padding: 0 1rem;
  border: 2.5px solid var(--wb-ink);
}
.seg.on {
  width: 11.5rem;
  border-radius: 0.6rem 0 0 0.6rem;
  background: var(--wb-paper);
}
.seg.off {
  width: 33rem;
  margin-left: -2.5px;
  border-color: var(--wb-violet);
  border-radius: 0 0.6rem 0.6rem 0;
  background: var(--wb-violet-fill);
}
.who {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  white-space: nowrap;
  font-size: 1.15rem;
  font-weight: 700;
}
.who img {
  flex: none;
  width: 1.8rem;
}
.seg .what {
  white-space: nowrap;
  font-family: 'Caveat', cursive;
  font-size: 1.3rem;
  line-height: 1;
  color: var(--wb-ink-soft);
}
.stuck {
  position: absolute;
  left: 33.3%;
  top: -2.5px;
  bottom: -2.5px;
  width: 66.7%;
  border: 3px solid var(--wb-red);
  border-radius: 0.3rem;
  background: repeating-linear-gradient(-45deg, color-mix(in srgb, var(--wb-red) 25%, transparent) 0 0.2rem, transparent 0.2rem 0.8rem), var(--wb-red-fill);
  opacity: 0;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.9s ease, opacity 0.2s;
}
.stuck.shown {
  opacity: 1;
  transform: scaleX(1);
}
.stuck span {
  position: absolute;
  left: 50%;
  top: -2.2rem;
  translate: -50% 0;
  font-family: 'Caveat', cursive;
  font-size: 1.6rem;
  color: var(--wb-red);
  white-space: nowrap;
}
.tick {
  position: absolute;
  top: calc(100% + 0.3rem);
  translate: -50% 0;
  font-family: 'Caveat', cursive;
  font-size: 1.1rem;
  color: var(--wb-ink-soft);
}
.again {
  margin: 0;
  font-family: 'Caveat', cursive;
  font-size: 2rem;
  color: var(--wb-red);
  rotate: -2deg;
}
.gone {
  opacity: 0;
  pointer-events: none;
}
.manual,
.loop {
  transition: opacity 0.5s ease;
}
.manual {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.manual-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
}
.cmd {
  padding: 0.25rem 0.8rem;
  font-family: 'JetBrains Mono', monospace;
  color: var(--wb-violet);
  white-space: nowrap;
  border: 2.5px solid var(--wb-violet);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-violet-fill);
}
.manual .cmd {
  font-size: 2rem;
}
.by {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  color: var(--wb-ink-soft);
}
.by img {
  width: 1.9rem;
  height: 1.9rem;
  object-fit: cover;
  border: 2px solid var(--wb-ink);
  border-radius: 50%;
}
.catch {
  margin: 1rem 0 0;
  font-family: 'Caveat', cursive;
  font-size: 2.2rem;
  color: var(--wb-orange);
  rotate: -3deg;
}
.loop {
  position: relative;
  width: 46rem;
  height: 23rem;
  margin: 1.5rem auto 0;
}
.arcs {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.node {
  position: absolute;
  translate: -50% -50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
}
.n-top { left: 50%; top: 13.6%; }
.n-right { left: 84.2%; top: 50%; }
.n-bottom { left: 50%; top: 86.4%; }
.n-left { left: 15.8%; top: 50%; }
.node .cmd {
  font-size: 1rem;
}
.when {
  font-family: 'Caveat', cursive;
  font-size: 1.3rem;
  line-height: 1.05;
  text-align: center;
  color: var(--wb-ink-soft);
  white-space: nowrap;
}
.session {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 1rem;
  font-size: 1.05rem;
  white-space: nowrap;
}
.session img {
  width: 1.8rem;
}
.pile {
  width: 3.6rem;
}
.gate {
  position: absolute;
  left: -3%;
  top: 14%;
  display: flex;
  align-items: center;
  gap: 0.3rem;
  rotate: -4deg;
}
.gate img {
  width: 2.6rem;
}
.gate span {
  font-family: 'Caveat', cursive;
  font-size: 1.5rem;
  line-height: 1;
  color: var(--wb-orange);
  white-space: nowrap;
}
.stats {
  position: absolute;
  left: 50%;
  top: 50%;
  translate: -50% -50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1.15;
  font-size: 1.3rem;
}
.stats b {
  font-size: 2rem;
}
.credit-note {
  position: absolute;
  right: 2.5rem;
  bottom: 1.4rem;
  max-width: 27rem;
  margin: 0;
  text-align: right;
  text-wrap: balance;
  font-family: 'Caveat', cursive;
  font-size: 1.4rem;
  line-height: 1.1;
  color: var(--wb-ink-soft);
  rotate: -2deg;
}
.stats em {
  font-family: 'Caveat', cursive;
  font-style: normal;
  font-size: 1.4rem;
  color: var(--wb-ink-soft);
}
</style>

---
title: Make them mine
---

<StageTitle>Make them mine</StageTitle>

<div class="problems" :class="{ gone: $clicks >= 4 }">
  <div v-click="2" class="card">
    <div class="pic">
      <span class="chip own">/retro-with-docs</span>
      <SketchArrow :width="50" />
      <span class="chip theirs"><img src="/matt-pocock.jpg" alt="">/grill-me</span>
      <span class="tag">not mine!</span>
    </div>
    <p class="caption">Retros kept suggesting changes to skills that weren't mine</p>
  </div>
  <div v-click="3" class="card">
    <div class="pic stack">
      <span class="chip">/grill-me</span>
      <span class="chip">/to-spec</span>
      <span class="chip">/implement</span>
      <svg class="crack" viewBox="0 0 40 120" fill="none">
        <path d="M 22 2 L 12 34 L 26 52 L 10 84 L 24 118" stroke="var(--wb-red)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <span class="tag">updated<br>upstream!</span>
    </div>
    <p class="caption">Upstream changes kept breaking my setup</p>
  </div>
</div>

<div class="vendor" :class="{ gone: $clicks < 4 }">
  <svg class="arcs" viewBox="0 0 736 352" fill="none">
    <path d="M 236 200 L 470 200" stroke="var(--wb-ink)" stroke-width="2.5" stroke-linecap="round" />
    <path d="M 456 191 L 471 200 L 456 209" stroke="var(--wb-ink)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    <g v-click="5">
      <path d="M 610 320 L 610 268" stroke="var(--wb-violet)" stroke-width="2.5" stroke-linecap="round" />
      <path d="M 601 281 L 610 267 L 619 281" stroke="var(--wb-violet)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    </g>
    <g v-click="6">
      <path d="M 130 120 Q 360 -30 590 120" stroke="var(--wb-ink-soft)" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="8 8" />
      <path d="M 574 117 L 591 121 L 585 104" stroke="var(--wb-ink-soft)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    </g>
  </svg>

  <div class="upstream">
    <span class="box-title">upstream</span>
    <div class="author"><img src="/matt-pocock.jpg" alt="">mattpocock <b>×14</b></div>
    <div class="author">overment <b>×1</b></div>
    <div class="author">noel-lopez <b>×1</b></div>
    <div class="author">cursor (pstack) <b>×1</b></div>
  </div>

  <div class="pull">
    <span class="chip own">/pull-skill</span>
    <span class="hint">copy · pin @sha · licence</span>
  </div>

  <div class="mine">
    <span class="box-title">my skills repo</span>
    <code>skills/upstream/</code>
    <span class="count">17 skills, now mine</span>
  </div>

  <div v-click="5" class="retro-in">
    <span class="chip own">/retro-digest</span>
    <span class="hint">fixes them like my own</span>
  </div>

  <div v-click="6" class="sync">
    <span class="chip own">/sync-upstream</span>
    <span class="hint">upstream changes are ideas to weigh, not patches</span>
  </div>
</div>

<style>
.gone {
  opacity: 0;
  pointer-events: none;
}
.problems,
.vendor {
  transition: opacity 0.5s ease;
}
.problems {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4rem;
  padding-top: 2rem;
}
.card {
  width: 21rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.pic {
  position: relative;
  height: 9rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}
.caption {
  margin: 1rem 0 0;
  font-size: 1.15rem;
  line-height: 1.3;
  text-align: center;
  text-wrap: balance;
}
.chip {
  flex: none;
  width: max-content;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.15rem 0.6rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  white-space: nowrap;
  border: 2px solid var(--wb-ink);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-paper);
}
.chip.own {
  color: var(--wb-violet);
  border-color: var(--wb-violet);
  background: var(--wb-violet-fill);
}
.chip img {
  width: 1.3rem;
  height: 1.3rem;
  object-fit: cover;
  border-radius: 50%;
}
.tag {
  position: absolute;
  padding: 0.2rem 0.6rem;
  line-height: 1;
  text-align: center;
  font-family: 'Caveat', cursive;
  font-size: 1.4rem;
  color: var(--wb-red);
  white-space: nowrap;
  border: 2px solid var(--wb-red);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-red-fill);
}
.card:first-child .tag {
  right: -0.5rem;
  top: 1.2rem;
  rotate: 6deg;
}
.stack {
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.5rem;
  margin-right: 6rem;
}
.crack {
  position: absolute;
  left: 1.6rem;
  top: 1.2rem;
  height: 6.5rem;
}
.stack .tag {
  left: calc(100% + 1rem);
  top: 50%;
  translate: 0 -50%;
  rotate: -6deg;
}
.vendor {
  position: relative;
  width: 46rem;
  height: 22rem;
  margin: 1rem auto 0;
}
.arcs {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.upstream,
.mine {
  position: absolute;
  top: 50%;
  translate: 0 -40%;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.7rem 1rem 0.9rem;
  border: 2.5px solid var(--wb-ink);
  border-radius: var(--wb-sketch-radius);
}
.upstream {
  left: 0;
  width: 14rem;
  border-style: dashed;
  border-color: var(--wb-ink-soft);
}
.mine {
  right: 0;
  width: 15rem;
  align-items: center;
  border-color: var(--wb-violet);
  background: var(--wb-violet-fill);
}
.box-title {
  font-family: 'Caveat', cursive;
  font-size: 1.4rem;
  line-height: 1;
  color: var(--wb-ink-soft);
}
.mine .box-title {
  color: var(--wb-violet);
}
.author {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
}
.author b {
  margin-left: auto;
  font-weight: 600;
}
.author img {
  width: 1.4rem;
  height: 1.4rem;
  object-fit: cover;
  border: 1.5px solid var(--wb-ink);
  border-radius: 50%;
}
.mine code {
  padding: 0;
  font-family: 'JetBrains Mono', monospace;
  font-size: 1rem;
  background: none;
}
.count {
  font-size: 1.05rem;
  font-weight: 600;
}
.pull,
.retro-in,
.sync {
  position: absolute;
  translate: -50% 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
}
.pull { left: 48%; top: 41%; }
.retro-in { left: 83%; top: 92%; }
.sync { left: 49%; top: -2%; }
.hint {
  font-family: 'Caveat', cursive;
  font-size: 1.3rem;
  line-height: 1;
  color: var(--wb-ink-soft);
  white-space: nowrap;
}
.pull .hint {
  order: 1;
  margin-top: 2.2rem;
}
</style>

---
title: Ticket to PR, today
---

<StageTitle>Ticket to PR, today</StageTitle>

<script setup lang="ts">
const wayfinderTickets = [
  { id: 1, type: 'research', human: false, wave: 1, x: 200, y: 70 },
  { id: 2, type: 'grilling', human: true, wave: 1, x: 200, y: 200 },
  { id: 3, type: 'prototype', human: true, wave: 2, x: 400, y: 78 },
  { id: 4, type: 'task', human: false, wave: 2, x: 400, y: 195 },
  { id: 5, type: 'grilling', human: true, wave: 3, x: 590, y: 136 },
]
</script>


<div class="refine-stage" :class="{ gone: $clicks >= 8, mapped: $clicks >= 3 && $clicks < 7 }">
  <div v-click="2" class="refine">
    <span class="lead">always refined first</span>
    <span class="sources">
      <span class="chip wf">/wayfinder</span>
      <span class="chip">/grilling</span>
    </span>
    <svg class="merge" viewBox="0 0 40 64" fill="none">
      <path d="M 3 15 C 18 15 20 32 34 32 M 3 49 C 18 49 20 32 34 32" stroke="var(--wb-ink-soft)" stroke-width="2" stroke-linecap="round" />
      <path d="M 28 27 L 35 32 L 28 37" stroke="var(--wb-ink-soft)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <span class="chip">/to-spec</span><b>→</b>
    <span class="chip">/to-tickets</span><b>→</b>
    <span class="ticket">ticket</span>
  </div>

  <div class="map" :class="[`at-${Math.min(Math.max($clicks, 3), 7)}`, { shown: $clicks >= 3 }]">
    <span class="map-label">the map: one issue on the tracker</span>
    <svg class="route" viewBox="0 0 800 272" fill="none">
      <path pathLength="1" d="M 62 136 C 120 120 150 80 200 70 C 280 60 330 190 400 195 C 480 200 520 140 590 136 C 650 132 690 136 730 136" stroke="var(--wb-green)" stroke-width="4" stroke-linecap="round" />
    </svg>
    <div class="fog"><i /><i /><i /></div>
    <span class="fog-label">fog of war</span>
    <div class="spot start"><img src="/me.png" alt=""><span>loose idea</span></div>
    <div class="spot flag">
      <svg viewBox="0 0 40 48" fill="none">
        <path d="M 8 46 L 8 4" stroke="var(--wb-ink)" stroke-width="3.5" stroke-linecap="round" />
        <path d="M 9 5 L 34 11 L 9 20 Z" stroke="var(--wb-green)" stroke-width="3" stroke-linejoin="round" fill="var(--wb-green-fill)" />
      </svg>
      <span>destination</span>
    </div>
    <div v-for="t in wayfinderTickets" :key="t.id" class="dt" :class="`wave-${t.wave}`" :style="{ left: `${t.x}px`, top: `${t.y}px` }">
      <img :src="t.human ? '/me.png' : '/claude-logo.png'" alt="">
      <span>{{ t.type }}</span>
      <svg class="done" viewBox="0 0 40 32" fill="none"><path d="M 4 17 L 14 27 L 36 4" stroke="var(--wb-green)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" /></svg>
    </div>
  </div>

  <div class="map-notes" :class="{ shown: $clicks >= 3 }">
    <span :class="{ on: $clicks === 3 }">an idea too big for one session, a destination, fog in between</span>
    <span :class="{ on: $clicks === 4 }">the frontier: decisions I can already state, not tasks</span>
    <span :class="{ on: $clicks === 5 || $clicks === 6 }">one ticket per session · each answer clears fog and uncovers the next</span>
    <span :class="{ on: $clicks >= 7 }">the way is clear: on to /to-spec</span>
  </div>
</div>

<div class="pipeline">
  <div class="stations">
    <div v-click="8" class="st">
      <img src="/me.png" alt="" class="gate">
      <span class="ph">brief</span>
      <span class="agent">briefer</span>
      <span class="what">reads the ticket and the code, asks me once</span>
    </div>
    <div v-click="9" class="hop">
      <SketchArrow :width="28" />
      <div class="st">
        <span class="ph">implement</span>
        <span class="agent">implementer</span>
        <span class="what">tidy first, then TDD</span>
      </div>
    </div>
    <div v-click="10" class="hop">
      <SketchArrow :width="28" />
      <div class="st">
        <span class="ph">review</span>
        <span class="agent">cleanup · security</span>
        <span class="agent">pair-review, by another model if possible</span>
        <span class="what">loops until no findings</span>
      </div>
    </div>
    <div v-click="11" class="hop">
      <SketchArrow :width="28" />
      <div class="st">
        <span class="ph">verify</span>
        <span class="agent">verifier</span>
        <span class="what">drives the real app, records evidence</span>
      </div>
    </div>
    <div v-click="12" class="hop">
      <SketchArrow :width="28" />
      <div class="st green">
        <span class="ph">PR + CI</span>
        <span class="agent">merge risk · fix loop</span>
        <span class="what">opens the PR, fixes red checks</span>
        <span class="retro">+ retro & metrics</span>
      </div>
    </div>
    <div v-click="13" class="hop">
      <SketchArrow :width="28" />
      <div class="st human">
        <img src="/me.png" alt="" class="gate">
        <span class="ph">merge</span>
        <span class="what">reviewers & merge are mine</span>
      </div>
    </div>
  </div>

  <div v-click="15" class="shortcut">
    <svg viewBox="0 0 520 44" fill="none" preserveAspectRatio="none">
      <path d="M 6 4 Q 20 38 120 38 L 400 38 Q 500 38 514 6" stroke="var(--wb-ink-soft)" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="7 7" />
      <path d="M 504 12 L 514 4 L 517 17" stroke="var(--wb-ink-soft)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <span>trivial change? a light flow: one agent, one review · ~18 min</span>
  </div>

  <div v-click="14" class="conductor">
    <b>orchestrator</b>
    <span>hands each phase to a role agent · reads their reports, not their work</span>
  </div>

  <div class="footer">
    <p v-click="16" class="stats"><b>94</b> runs · <b>57 min</b> median · <b>~6 min</b> waiting on me</p>
  </div>
</div>

<style>
.pipeline {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 3.4rem;
}
.refine-stage {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.5s ease;
}
.refine-stage.gone {
  opacity: 0;
}
.refine-stage > .refine {
  transition: transform 0.7s ease;
}
.refine-stage.mapped > .refine,
.refine-stage:has(.map.at-7) > .refine {
  transform: translateY(-7.4rem);
}
.refine .lead {
  transition: opacity 0.4s ease;
}
.refine-stage.mapped .lead,
.refine-stage:has(.map.at-7) .lead {
  opacity: 0;
}
.refine .sources {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.5rem;
  text-align: center;
}
.refine .merge {
  width: 2.5rem;
  height: 3.2rem;
  margin-right: 0.2rem;
}
.refine .chip,
.refine b,
.refine .merge,
.refine .ticket {
  transition: opacity 0.5s ease;
}
.mapped .refine .chip:not(.wf),
.mapped .refine b,
.mapped .refine .merge,
.mapped .refine .ticket {
  opacity: 0.25;
}
.map {
  position: absolute;
  left: 50%;
  top: 13.4rem;
  width: 800px;
  height: 272px;
  translate: -50% 0;
  border: 2.5px dashed var(--wb-ink-soft);
  border-radius: var(--wb-sketch-radius);
  opacity: 0;
  transition: opacity 0.6s ease;
}
.map.shown {
  opacity: 1;
}
.map-label {
  position: absolute;
  top: -1rem;
  left: 1.2rem;
  padding: 0 0.4rem;
  font-family: 'Caveat', cursive;
  font-size: 1.3rem;
  color: var(--wb-ink-soft);
  background: var(--wb-paper);
}
.route {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.route path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  opacity: 0;
  transition: stroke-dashoffset 1.4s ease 0.4s, opacity 0.1s 0.4s;
}
.at-7 .route path {
  stroke-dashoffset: 0;
  opacity: 1;
}
.fog {
  --fog-left: 90px;
  position: absolute;
  top: 14px;
  bottom: 14px;
  left: var(--fog-left);
  right: 90px;
  transition: left 1s ease, opacity 0.8s ease;
}
.at-4 .fog { --fog-left: 285px; }
.at-5 .fog { --fog-left: 485px; }
.at-6 .fog { --fog-left: 665px; }
.at-7 .fog { opacity: 0; }
.fog i {
  position: absolute;
  border-radius: 50%;
  background: #d9d7d0;
  filter: blur(14px);
}
.fog i:nth-child(1) { inset: 0 20% 8% 0; }
.fog i:nth-child(2) { inset: 18% 0 0 25%; }
.fog i:nth-child(3) { inset: 10% 8% 12% 8%; background: #cfcdc5; }
.fog-label {
  position: absolute;
  left: calc(var(--fog-left, 90px) + (710px - var(--fog-left, 90px)) / 2);
  top: 50%;
  translate: -50% -50%;
  font-family: 'Caveat', cursive;
  font-size: 1.6rem;
  color: var(--wb-ink-soft);
  white-space: nowrap;
  transition: left 1s ease, opacity 0.5s ease;
}
.at-4 .fog-label { --fog-left: 285px; }
.at-5 .fog-label { --fog-left: 485px; }
.at-6 .fog-label,
.at-7 .fog-label { opacity: 0; }
.spot {
  position: absolute;
  top: 136px;
  translate: -50% -50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.1rem;
  font-family: 'Caveat', cursive;
  font-size: 1.3rem;
  line-height: 1;
  white-space: nowrap;
}
.spot.start { left: 40px; }
.spot.flag { left: 750px; color: var(--wb-green); }
.spot img { width: 2.4rem; }
.spot svg { width: 2.2rem; }
.dt {
  position: absolute;
  z-index: 1;
  translate: -50% -50%;
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.6rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  color: var(--wb-violet);
  border: 2px solid var(--wb-violet);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-violet-fill);
  opacity: 0;
  scale: 0.8;
  transition: opacity 0.5s ease 0.5s, scale 0.5s ease 0.5s, border-color 0.4s, background 0.4s, color 0.4s;
}
.dt img {
  width: 1.3rem;
}
.dt .done {
  position: absolute;
  right: -0.9rem;
  top: -0.9rem;
  width: 1.6rem;
  opacity: 0;
  transition: opacity 0.4s ease;
}
.at-4 .wave-1,
.at-5 .wave-1, .at-5 .wave-2,
.at-6 .dt,
.at-7 .dt {
  opacity: 1;
  scale: 1;
}
.at-5 .wave-1, .at-6 .wave-1, .at-6 .wave-2, .at-7 .dt {
  color: var(--wb-ink-soft);
  border-color: var(--wb-green);
  background: var(--wb-green-fill);
}
.at-5 .wave-1 .done, .at-6 .wave-1 .done, .at-6 .wave-2 .done, .at-7 .dt .done {
  opacity: 1;
}
.map-notes {
  position: absolute;
  left: 50%;
  top: 31.7rem;
  translate: -50% 0;
  display: grid;
  opacity: 0;
  transition: opacity 0.5s ease;
}
.map-notes.shown {
  opacity: 1;
}
.map-notes span {
  grid-area: 1 / 1;
  text-align: center;
  font-family: 'Caveat', cursive;
  font-size: 1.6rem;
  color: var(--wb-ink-soft);
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.4s ease;
}
.map-notes span.on {
  opacity: 1;
}
.refine {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  zoom: 1.3;
}
.refine .lead {
  width: 100%;
  margin-bottom: 0.3rem;
  text-align: center;
  font-family: 'Caveat', cursive;
  font-size: 1.4rem;
  color: var(--wb-ink-soft);
}
.refine .chip {
  padding: 0.05rem 0.5rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  color: var(--wb-violet);
  border: 2px solid var(--wb-violet);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-violet-fill);
}
.refine b {
  font-weight: 400;
  color: var(--wb-ink-soft);
}
.refine .ticket {
  padding: 0.05rem 0.6rem;
  font-size: 0.95rem;
  font-weight: 700;
  border: 2px solid var(--wb-ink);
  border-radius: 0.2rem;
}
.conductor {
  margin-top: 0.6rem;
  display: flex;
  align-items: baseline;
  gap: 0.8rem;
  padding: 0.4rem 1.2rem;
  border: 2.5px solid var(--wb-violet);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-violet-fill);
}
.conductor b {
  font-size: 1.15rem;
  color: var(--wb-violet);
}
.conductor span {
  font-family: 'Caveat', cursive;
  font-size: 1.3rem;
  color: var(--wb-ink-soft);
}
.stations {
  display: flex;
  align-items: stretch;
  margin-top: 1.8rem;
}
.hop {
  display: flex;
  align-items: stretch;
}
.hop > svg {
  align-self: center;
}
.st {
  position: relative;
  width: 7.6rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.5rem 0.6rem 0.6rem;
  border: 2.5px solid var(--wb-ink);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-paper);
}
.st.green {
  border-color: var(--wb-green);
  background: var(--wb-green-fill);
}
.st.human {
  width: 6.4rem;
  border-color: var(--wb-orange);
  background: var(--wb-orange-fill);
}
.ph {
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.1;
}
.agent {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.62rem;
  line-height: 1.3;
}
.what {
  margin-top: 0.15rem;
  font-family: 'Caveat', cursive;
  font-size: 1.15rem;
  line-height: 1;
  color: var(--wb-ink-soft);
}
.retro {
  margin-top: 0.2rem;
  font-family: 'Caveat', cursive;
  font-size: 1.15rem;
  line-height: 1;
  color: var(--wb-violet);
}
.gate {
  position: absolute;
  top: -1.9rem;
  right: -0.6rem;
  width: 2.4rem;
}
.shortcut {
  position: relative;
  width: 33rem;
  margin: 0.3rem 0 0 -9rem;
}
.shortcut svg {
  width: 100%;
  height: 2.6rem;
}
.shortcut span {
  display: block;
  margin-top: -0.2rem;
  text-align: center;
  font-family: 'Caveat', cursive;
  font-size: 1.35rem;
  color: var(--wb-ink-soft);
}
.footer {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: baseline;
  margin-top: 1rem;
}
.stats {
  margin: 0;
}
.stats {
  font-size: 1.05rem;
}
.stats b {
  font-size: 1.3rem;
}
</style>

---
title: Several tickets at once
---

<StageTitle>Several tickets at once</StageTitle>

<div class="batch">
  <div v-click="2" class="intake">
    <div class="tickets">
      <span v-for="t in ['T1', 'T2', 'T3', 'T4']" :key="t" class="tk">{{ t }}</span>
      <img v-click="3" src="/me.png" alt="" class="round">
    </div>
  </div>

  <div v-click="4" class="flex items-center">
    <SketchArrow :width="56" />
  </div>

  <div v-click="4">
  <div class="lanes" :class="{ checked: $clicks >= 6, ready: $clicks >= 7 }">
    <div class="lane">
      <span class="lane-tag">parallel</span>
      <div class="pr">T1</div>
    </div>
    <div class="lane">
      <span class="lane-tag">stacked</span>
      <div v-click="5" class="pr">T3</div>
      <div class="pr">T2</div>
    </div>
    <div class="lane">
      <span class="lane-tag">parallel</span>
      <div class="pr">T4</div>
    </div>
    <div class="main">main</div>
    <span class="state draft">draft PRs</span>
    <span class="state ok">all green → ready together</span>
    <img v-click="7" src="/me.png" alt="" class="gate">
  </div>
  </div>
</div>

<p v-click="8" class="fine">at most 3 agents at a time<br><span v-click="9" class="why">one checkout with GitButler branches, because the monorepo is too heavy for worktrees</span></p>

<style>
.batch {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 5.5rem;
  zoom: 1.15;
}
.intake {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.2rem;
}
.tickets {
  display: grid;
  grid-template-columns: repeat(2, auto);
  gap: 0.5rem;
}
.tk {
  padding: 0.3rem 0.8rem;
  font-weight: 700;
  border: 2px solid var(--wb-ink);
  border-radius: 0.2rem;
  background: var(--wb-paper);
}
.tickets {
  position: relative;
}
.round {
  position: absolute;
  left: -2.2rem;
  bottom: -2.4rem;
  width: 3.2rem;
}
.lanes {
  position: relative;
  display: flex;
  align-items: flex-end;
  gap: 2.5rem;
  padding: 0 1.5rem 2.2rem;
}
.lane {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
}
.lane-tag {
  margin-bottom: 0.2rem;
  font-family: 'Caveat', cursive;
  font-size: 1.3rem;
  line-height: 1;
  color: var(--wb-ink-soft);
}
.pr {
  position: relative;
  width: 6.5rem;
  padding: 0.5rem 0;
  text-align: center;
  font-weight: 700;
  border: 2.5px dashed var(--wb-ink-soft);
  border-radius: var(--wb-sketch-radius);
  background: var(--wb-paper);
  transition: border-color 0.4s ease, background 0.4s ease;
}
.pr::after {
  content: '✓';
  position: absolute;
  right: -0.7rem;
  top: -0.8rem;
  font-size: 1.2rem;
  color: var(--wb-green);
  opacity: 0;
  transition: opacity 0.3s ease;
}
.checked .pr::after {
  opacity: 1;
}
.ready .pr {
  border-style: solid;
  border-color: var(--wb-green);
  background: var(--wb-green-fill);
}
.main {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 1.2rem;
  padding-left: 0.2rem;
  border-top: 3px solid var(--wb-ink);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  line-height: 1.6;
}
.state {
  position: absolute;
  right: 0;
  bottom: -0.4rem;
  font-family: 'Caveat', cursive;
  font-size: 1.35rem;
  white-space: nowrap;
  transition: opacity 0.4s ease;
}
.state.draft {
  color: var(--wb-ink-soft);
}
.state.ok {
  color: var(--wb-green);
  opacity: 0;
}
.checked .state.draft {
  opacity: 0;
}
.checked .state.ok {
  opacity: 1;
}
.gate {
  position: absolute;
  right: 2.5rem;
  bottom: -3.6rem;
  width: 3.2rem;
}
.fine {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 1.5rem;
  margin: 0;
  text-align: center;
  font-family: 'Caveat', cursive;
  font-size: 2rem;
  color: var(--wb-ink);
  line-height: 1.1;
}
.why {
  font-size: 1.45rem;
  color: var(--wb-ink-soft);
}
</style>

---
title: Four pillars
---

<StageTitle>Four pillars</StageTitle>

<div class="temple">
  <div v-click="2" class="roof">
    <svg viewBox="0 0 600 80" fill="none" preserveAspectRatio="none">
      <path d="M 8 76 L 300 6 L 592 74 Z" stroke="var(--wb-ink)" stroke-width="3" stroke-linejoin="round" fill="var(--wb-paper)" />
    </svg>
    <span>my workflow</span>
  </div>
  <div class="columns">
    <div v-click="3" class="pillar">
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M 5 11 L 17 6 L 31 11 L 43 6 L 43 37 L 31 42 L 17 37 L 5 42 Z" stroke="var(--wb-blue)" stroke-width="3.5" stroke-linejoin="round" />
        <path d="M 17 6 L 17 37 M 31 11 L 31 42" stroke="var(--wb-blue)" stroke-width="2.5" />
        <path d="M 9 33 Q 15 22 22 25 Q 30 28 37 14" stroke="var(--wb-blue)" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="3 4" />
      </svg>
      <span>refine before building</span>
    </div>
    <div v-click="4" class="pillar">
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M 38 18 A 15 15 0 0 0 10 20" stroke="var(--wb-red)" stroke-width="3.5" stroke-linecap="round" />
        <path d="M 30 17 L 39 19 L 41 10" stroke="var(--wb-red)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M 10 30 A 15 15 0 0 0 38 28" stroke="var(--wb-red)" stroke-width="3.5" stroke-linecap="round" />
        <path d="M 18 31 L 9 29 L 7 38" stroke="var(--wb-red)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <span>review loop</span>
    </div>
    <div v-click="5" class="pillar">
      <svg viewBox="0 0 48 48" fill="none">
        <rect x="4" y="8" width="40" height="32" rx="3" stroke="var(--wb-green)" stroke-width="3.5" />
        <path d="M 4 16 L 44 16" stroke="var(--wb-green)" stroke-width="3" />
        <path d="M 15 28 L 21 34 L 33 22" stroke="var(--wb-green)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <span>real app e2e verification</span>
    </div>
    <div v-click="6" class="pillar">
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M 24 6 C 13 6 8 14 9 22 C 10 28 15 31 16 37 L 32 37 C 33 31 38 28 39 22 C 40 14 35 6 24 6 Z" stroke="var(--wb-violet)" stroke-width="3.5" stroke-linejoin="round" />
        <path d="M 18 43 L 30 43" stroke="var(--wb-violet)" stroke-width="3.5" stroke-linecap="round" />
      </svg>
      <span>continuous improvement (retro)</span>
    </div>
  </div>
  <div v-click="2" class="base" />
</div>

<style>
.temple {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 3.2rem;
}
.roof {
  position: relative;
  width: 44rem;
  height: 5rem;
}
.roof svg {
  width: 100%;
  height: 100%;
}
.roof span {
  position: absolute;
  left: 50%;
  bottom: 0.6rem;
  translate: -50% 0;
  font-family: 'Caveat', cursive;
  font-size: 1.7rem;
  color: var(--wb-ink-soft);
  white-space: nowrap;
}
.columns {
  display: flex;
  gap: 1.6rem;
  margin-top: 0.4rem;
}
.pillar {
  width: 9.2rem;
  height: 13rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 0 0.6rem;
  border: 2.5px solid var(--wb-ink);
  border-radius: 0.4rem 0.4rem 0.2rem 0.2rem;
  background: repeating-linear-gradient(90deg, transparent 0 1.9rem, var(--wb-grid) 1.9rem 2.05rem);
}
.pillar svg {
  width: 3.2rem;
  padding: 0.2rem;
  background: var(--wb-paper);
}
.pillar span {
  padding: 0.2rem 0.3rem;
  text-align: center;
  font-size: 1.1rem;
  font-weight: 600;
  line-height: 1.2;
  background: var(--wb-paper);
}
.base {
  width: 46rem;
  height: 1rem;
  margin-top: 0.4rem;
  border: 2.5px solid var(--wb-ink);
  border-radius: 0.2rem;
}
</style>

---
title: Where are you?
---

<StageTitle class="title-fade" :class="{ dim: $clicks >= 6 }">Where are you?</StageTitle>

<div class="journey" :class="{ dim: $clicks >= 6 }">
  <div v-click="2" class="stairs">
    <svg viewBox="0 0 864 240" fill="none">
      <path d="M 0 220 H 96 V 194 H 192 V 168 H 288 V 142 H 384 V 116 H 480 V 90 H 576 V 64 H 672 V 38 H 768" stroke="var(--wb-ink)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 768 38 V 12 H 864" stroke="var(--wb-ink-soft)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="7 7" />
    </svg>
    <span class="step" style="left: 48px; top: 220px">make no mistakes</span>
    <span class="step" style="left: 144px; top: 194px">plan mode</span>
    <span class="step" style="left: 240px; top: 168px">borrowed skills</span>
    <span class="step" style="left: 336px; top: 142px">review loop</span>
    <span class="step" style="left: 432px; top: 116px">evidence</span>
    <span class="step" style="left: 528px; top: 90px">retros on autopilot</span>
    <span class="step" style="left: 624px; top: 64px">skills of my own</span>
    <span class="step" style="left: 720px; top: 38px">the pipeline</span>
    <span class="step future" style="left: 816px; top: 12px">“the factory”</span>
    <img src="/me.png" alt="" class="me-top">
    <span class="for-now">me, for now</span>
  </div>
  <div v-click="3" class="pin"><span>you?</span></div>
  <p v-click="4" class="ok">no step is wrong: it's all learning</p>
  <p v-click="5" class="next">what do you need for the next step?</p>
</div>

<div v-click="6" class="yours">
  <span class="big">Make it yours</span>
  <span class="small">I only trust this process because it's how I work</span>
</div>

<style>
.journey {
  position: relative;
  width: 54rem;
  height: 22rem;
  margin: 1.5rem auto 0;
  transition: opacity 0.5s ease;
}
.journey.dim,
.title-fade.dim {
  opacity: 0.08;
}
.title-fade {
  transition: opacity 0.5s ease;
}
.stairs {
  position: absolute;
  left: 0;
  top: 5rem;
  width: 864px;
  height: 240px;
}
.stairs svg {
  width: 100%;
  height: 100%;
}
.step {
  position: absolute;
  width: 5.6rem;
  translate: -50% -100%;
  padding-bottom: 0.3rem;
  text-align: center;
  font-family: 'Caveat', cursive;
  font-size: 1.2rem;
  line-height: 1;
}
.step.future {
  color: var(--wb-ink-soft);
}
.me-top {
  position: absolute;
  left: 720px;
  top: 14px;
  width: 3rem;
  translate: -50% -100%;
}
.for-now {
  position: absolute;
  left: 720px;
  top: -36px;
  translate: -50% -100%;
  font-family: 'Caveat', cursive;
  font-size: 1.1rem;
  color: var(--wb-ink-soft);
  white-space: nowrap;
}
.pin {
  position: absolute;
  left: 48px;
  top: calc(5rem + 220px - 2.6rem);
  translate: -50% -100%;
  animation: climb 9s ease-in-out infinite;
}
.pin span {
  display: block;
  translate: -50% 0;
  padding: 0.1rem 0.6rem;
  font-family: 'Caveat', cursive;
  font-size: 1.4rem;
  color: var(--wb-orange);
  border: 2.5px solid var(--wb-orange);
  border-radius: 0.8rem 0.8rem 0.8rem 0.1rem;
  background: var(--wb-orange-fill);
}
@keyframes climb {
  0.0% { transform: translate(0px, 0px); }
  16.7% { transform: translate(96px, -26px); }
  33.3% { transform: translate(192px, -52px); }
  50.0% { transform: translate(288px, -78px); }
  66.7% { transform: translate(384px, -104px); }
  83.3% { transform: translate(480px, -130px); }
  100.0% { transform: translate(576px, -156px); }
}
.ok,
.next {
  position: absolute;
  margin: 0;
  font-family: 'Caveat', cursive;
  font-size: 1.8rem;
}
.ok {
  left: 0;
  top: 0.5rem;
  color: var(--wb-green);
  rotate: -2deg;
}
.next {
  right: 0;
  bottom: 0;
  color: var(--wb-orange);
  rotate: -2deg;
}
.yours {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
}
.yours .big {
  font-family: 'Caveat', cursive;
  font-size: 5rem;
  line-height: 1;
  color: var(--wb-violet);
  rotate: -3deg;
}
.yours .small {
  font-size: 1.3rem;
  color: var(--wb-ink-soft);
}
</style>

---
title: Thank you
---

<div class="thanks">
  <img src="/me.png" alt="" class="me-wave">
  <div class="words">
    <span class="big">Thank you!</span>
    <span class="small">for your time</span>
  </div>
</div>

<div class="mottos">
  <span v-click="1">Stay focused</span>
  <span v-click="2">Stay in the loop</span>
  <span v-click="3">Stay <span class="circled">human<svg viewBox="0 0 120 50" fill="none" preserveAspectRatio="none"><path d="M 92 6 C 60 -2 12 4 6 24 C 0 44 50 50 88 44 C 118 38 120 14 96 8 C 84 5 70 5 62 7" stroke="var(--wb-red)" stroke-width="3" stroke-linecap="round" /></svg></span></span>
</div>

<style>
.thanks {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
}
.me-wave {
  width: 9rem;
  rotate: -6deg;
}
.words {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
.big {
  font-family: 'Caveat', cursive;
  font-size: 6rem;
  line-height: 1;
  color: var(--wb-violet);
  rotate: -3deg;
}
.small {
  margin-left: 0.5rem;
  font-size: 1.5rem;
  color: var(--wb-ink-soft);
}
.mottos {
  position: absolute;
  right: 3rem;
  bottom: 2rem;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
  rotate: -6deg;
}
.mottos span {
  font-family: 'Caveat', cursive;
  font-size: 1.9rem;
  line-height: 1;
  color: var(--wb-ink);
  white-space: nowrap;
}
.mottos .circled {
  position: relative;
  font-size: inherit;
}
.circled svg {
  position: absolute;
  inset: -0.35rem -0.55rem -0.25rem -0.45rem;
  width: calc(100% + 1rem);
  height: calc(100% + 0.6rem);
  pointer-events: none;
}
.mottos span:nth-child(2) { margin-right: 0.8rem; }
.mottos span:nth-child(3) { margin-right: 0.3rem; }
</style>
