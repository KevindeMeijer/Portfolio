<script>
  import { facts } from '../data.js';
  import { reveal } from '../reveal.js';
  import RotatingFact from './RotatingFact.svelte';

  // Shown briefly when the hero's red, white, blue easter egg is triggered.
  let flag = $state(false);
</script>

<svelte:window ondutchflag={() => (flag = true)} />

<section class="facts-section">
  <div class="wrap">
    <div class="grid" use:reveal={{ delay: 50 }}>
      {#each facts as f}
        {#if Array.isArray(f.v)}
          <RotatingFact fact={f} />
        {:else}
          <div class="cell" style="background:{f.bg};">
            <div class="key" style="color:{f.sub};">{f.k}</div>
            <div class="value" style="color:{f.fg};">{f.v}</div>
          </div>
        {/if}
      {/each}
      {#if flag}
        <div class="flag" aria-hidden="true" onanimationend={(e) => e.target === e.currentTarget && (flag = false)}>
          <span class="band red"></span>
          <span class="band white"><span class="made">Made in the Netherlands</span></span>
          <span class="band blue"></span>
        </div>
      {/if}
    </div>
  </div>
</section>

<style>
  .facts-section {
    padding: clamp(24px, 4vh, 40px) 0 clamp(8px, 2vh, 24px);
  }

  .wrap {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 clamp(20px, 5vw, 72px);
  }

  /* Each cell starts at the width of its own content and grows to fill the
     row. When a row runs out of room, cells wrap to the next row and grow
     to fill that one too, on every screen size. */
  .grid {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    background: var(--ink);
    border: 4px solid var(--ink);
  }

  .grid {
    position: relative;
  }

  /* Dutch flag over the strip: bands wipe in, hold, wipe out. */
  .flag {
    position: absolute;
    /* 1px into the border so the cells' anti-aliased edges can't peek out. */
    inset: -1px 0;
    display: grid;
    grid-template-rows: repeat(3, 1fr);
    animation: flag-life 3.6s linear forwards;
  }

  .band {
    display: flex;
    align-items: center;
    justify-content: center;
    transform-origin: left;
    animation: band 3.4s cubic-bezier(0.65, 0, 0.35, 1) both;
  }

  .red { background: #ae1c28; }
  .white { background: #ffffff; animation-delay: 0.08s; }
  .blue { background: #21468b; animation-delay: 0.16s; }

  .made {
    font-family: 'Geist Mono', ui-monospace, monospace;
    font-size: 0.68rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #16150f;
  }

  @keyframes band {
    0% { transform: scaleX(0); transform-origin: left; }
    12% { transform: scaleX(1); transform-origin: left; }
    84% { transform: scaleX(1); transform-origin: right; }
    96%, 100% { transform: scaleX(0); transform-origin: right; }
  }

  /* Only here to end the effect once the last band is done. */
  @keyframes flag-life {
    to { opacity: 1; }
  }

  @media (prefers-reduced-motion: reduce) {
    .band {
      animation: none;
    }
  }

  /* :global so the rotating cell, a separate component, follows suit.
     max-width keeps a cell that's wider than the screen on it: its text
     wraps instead. */
  .grid > :global(*) {
    flex: 1 1 auto;
    max-width: 100%;
  }

  .cell {
    padding: 24px 24px 26px;
  }

  .key {
    font-family: 'Geist Mono', ui-monospace, monospace;
    font-size: 0.68rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  .value {
    margin-top: 10px;
    font-size: 1.02rem;
    font-weight: 500;
    letter-spacing: -0.01em;
  }
</style>
