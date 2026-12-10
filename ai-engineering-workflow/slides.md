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

# The beginning

<div class="flex items-center justify-center gap-4 mt-36">
  <div class="relative">
    <div class="wb-box text-2xl">"Do something"</div>
    <div v-click="4" class="addition">+ Make no mistakes.</div>
  </div>
  <div v-click="1" class="flex items-center gap-4">
    <SketchArrow />
    <img src="/claude-logo.png" alt="Claude" class="logo">
  </div>
  <div v-click="2" class="flex items-center gap-4">
    <SketchArrow />
    <div class="relative">
      <div class="wb-box output">
        <span style="width: 90%" />
        <span style="width: 70%" />
        <span style="width: 80%" />
        <span style="width: 45%" />
      </div>
      <svg v-click="3" class="scribble" viewBox="0 0 200 120" fill="none" preserveAspectRatio="none">
        <path d="M 150 14 C 110 0 30 4 10 40 C -6 74 40 112 110 110 C 170 108 198 80 190 48 C 184 22 150 8 120 10" stroke="var(--wb-red)" stroke-width="3" stroke-linecap="round" />
      </svg>
    </div>
  </div>
</div>

<p v-click="[3, 5]" class="wb-note meh collapse-hidden">mmm… not quite what I wanted</p>
<p v-click="5" class="wb-note meh collapse-hidden">…still mediocre</p>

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
