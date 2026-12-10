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
