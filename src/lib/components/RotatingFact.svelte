<script>
  import { cubicInOut, quartOut } from 'svelte/easing';

  // A facts cell whose value cycles through a list. The thin bar along the
  // bottom is the timer: when its fill reaches the end, the next item rises
  // in. Hovering or keyboard focus pauses it, clicking skips ahead, and it
  // waits while the strip is off screen or the tab is in the background.
  // An item is a plain string, shown under the cell's own label, or
  // { k, v } to give that item a label of its own.
  let { fact } = $props();

  let items = $derived(
    fact.v.map((item) =>
      typeof item === 'string' ? { k: fact.k, v: item } : { k: item.k ?? fact.k, v: item.v }
    )
  );

  const INTERVAL_MS = 4500;

  const reducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let index = $state(0);
  let hovering = $state(false);
  let focused = $state(false);
  let offscreen = $state('IntersectionObserver' in window);
  let tabHidden = $state(document.hidden);
  let paused = $derived(hovering || focused || offscreen || tabHidden);

  const pad = (n) => String(n).padStart(2, '0');

  function next() {
    index = (index + 1) % items.length;
  }

  // Old value lifts out of the top while the new one rises from below, a beat
  // later, the same stagger as the flag's bands.
  function lift(node) {
    return {
      duration: reducedMotion ? 0 : 420,
      easing: cubicInOut,
      css: (t, u) => `transform: translateY(${-110 * u}%)`,
    };
  }

  function rise(node) {
    return {
      delay: reducedMotion ? 0 : 80,
      duration: reducedMotion ? 0 : 700,
      easing: quartOut,
      css: (t, u) => `transform: translateY(${110 * u}%)`,
    };
  }

  function watchVisibility(node) {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([entry]) => (offscreen = !entry.isIntersecting));
    io.observe(node);
    return { destroy: () => io.disconnect() };
  }
</script>

<svelte:document onvisibilitychange={() => (tabHidden = document.hidden)} />

<button
  type="button"
  class="cell"
  style="background:{fact.bg};"
  use:watchVisibility
  onclick={next}
  onpointerenter={(e) => e.pointerType === 'mouse' && (hovering = true)}
  onpointerleave={() => (hovering = false)}
  onfocus={(e) => (focused = e.currentTarget.matches(':focus-visible'))}
  onblur={() => (focused = false)}
>
  <span class="key" style="color:{fact.sub};">
    <!-- Keyed on the text, not the index: items that share a label leave it
         standing still. -->
    <span class="labels">
      {#each items as item}
        <span class="label sizer" aria-hidden="true">{item.k}</span>
      {/each}
      {#key items[index].k}
        <span class="label" in:rise out:lift>{items[index].k}</span>
      {/key}
    </span>
    <span class="count">{pad(index + 1)} / {pad(items.length)}</span>
  </span>

  <span class="values" style="color:{fact.fg};">
    <!-- Every item sits invisibly in the same spot, so the cell is always as
         tall as the longest one and the strip never jumps. -->
    {#each items as item}
      <span class="value sizer" aria-hidden="true">{item.v}</span>
    {/each}
    {#key index}
      <span class="value" in:rise out:lift>{items[index].v}</span>
    {/key}
  </span>

  {#key index}
    <span
      class="timer"
      class:paused
      style="--interval:{INTERVAL_MS}ms; background:{fact.fg};"
      onanimationend={next}
    ></span>
  {/key}
</button>

<style>
  .cell {
    position: relative;
    /* Buttons centre their content vertically; stack it from the top like
       the other cells so the labels line up when the row is taller. */
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    width: 100%;
    container-type: inline-size;
    padding: 24px 24px 26px;
    border: 0;
    font: inherit;
    text-align: left;
    cursor: pointer;
  }

  .cell:focus-visible {
    outline: 3px solid var(--ink);
    outline-offset: -3px;
  }

  .key {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    font-family: 'Geist Mono', ui-monospace, monospace;
    font-size: 0.68rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  .labels {
    display: grid;
    overflow: hidden;
  }

  .label {
    grid-area: 1 / 1;
  }

  .count {
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
    opacity: 0.72;
  }

  /* No room for the counter beside the label: drop it rather than let the
     label wrap and push this cell's text out of line with the others. */
  @container (max-width: 190px) {
    .count {
      display: none;
    }
  }

  .values {
    display: grid;
    margin-top: 10px;
    overflow: hidden;
    /* Room for emoji and descenders inside the clip. */
    padding-bottom: 0.15em;
    margin-bottom: -0.15em;
  }

  .value {
    grid-area: 1 / 1;
    align-self: start;
    font-size: 1.02rem;
    font-weight: 500;
    letter-spacing: -0.01em;
  }

  .sizer {
    visibility: hidden;
  }

  .timer {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 3px;
    opacity: 0.55;
    transform-origin: left;
    animation: fill var(--interval) linear both;
  }

  .timer.paused {
    animation-play-state: paused;
  }

  @keyframes fill {
    from { transform: scaleX(0); }
    to { transform: scaleX(1); }
  }

  @media (prefers-reduced-motion: reduce) {
    /* Keep the timer running so the items still change, just don't show it. */
    .timer {
      opacity: 0;
    }
  }
</style>
