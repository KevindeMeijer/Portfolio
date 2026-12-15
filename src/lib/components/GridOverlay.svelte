<script>
  // Easter egg: press Shift+G to show the layout grid, like a layout grid in Figma.
  // The outer edges match the site's content width (1280px max, same side
  // padding as every section); the columns and 8px baseline are the reference
  // grid on top of that.

  let visible = $state(false);
  let width = $state(0);
  let height = $state(0);

  const columns = $derived(width < 640 ? 4 : width < 1024 ? 8 : 12);

  function onKeydown(event) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target;
    if (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;

    if (event.shiftKey && event.key.toLowerCase() === 'g') visible = !visible;
    else if (event.key === 'Escape') visible = false;
  }
</script>

<svelte:window onkeydown={onKeydown} bind:innerWidth={width} bind:innerHeight={height} />

{#if visible}
  <div class="overlay" aria-hidden="true">
    <div class="baseline"></div>
    <div class="container">
      <div class="columns" style="--cols: {columns};">
        {#each { length: columns } as _}
          <span></span>
        {/each}
      </div>
    </div>
  </div>

  <div class="label" role="status">
    <span class="swatch" aria-hidden="true"></span>
    Layout grid · {columns} col · 8px baseline · {width}×{height}
    <span class="hint">Shift+G to hide</span>
  </div>
{/if}

<style>
  .overlay {
    position: fixed;
    inset: 0;
    z-index: 9500;
    pointer-events: none;
    animation: fade 0.2s ease;
  }

  .baseline {
    position: absolute;
    inset: 0;
    background-image: repeating-linear-gradient(
      to bottom,
      transparent 0 7px,
      rgba(30, 79, 163, 0.12) 7px 8px
    );
  }

  /* Same box as .wrap in every section. */
  .container {
    position: relative;
    height: 100%;
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 clamp(20px, 5vw, 72px);
    outline: 1px dashed rgba(30, 79, 163, 0.55);
    outline-offset: -1px;
  }

  .columns {
    display: grid;
    grid-template-columns: repeat(var(--cols), 1fr);
    gap: clamp(12px, 2vw, 24px);
    height: 100%;
  }

  .columns span {
    background: rgba(224, 49, 42, 0.09);
    border-inline: 1px solid rgba(224, 49, 42, 0.28);
  }

  .label {
    position: fixed;
    right: clamp(16px, 3vw, 32px);
    bottom: clamp(16px, 3vw, 32px);
    z-index: 9501;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 13px;
    background: var(--ink);
    color: var(--page);
    font-family: 'Geist Mono', ui-monospace, monospace;
    font-size: 0.72rem;
    letter-spacing: 0.04em;
    pointer-events: none;
    animation: fade 0.2s ease;
  }

  .swatch {
    width: 10px;
    height: 10px;
    background: #e0312a;
  }

  .hint {
    opacity: 0.75;
    padding-left: 10px;
    border-left: 1px solid currentColor;
  }

  @keyframes fade {
    from {
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .overlay,
    .label {
      animation: none;
    }
  }
</style>
