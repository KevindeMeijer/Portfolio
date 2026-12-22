<script module>
  import centraalBeheer from '../logos/centraal-beheer.svg';
  import achmea from '../logos/achmea.svg';
  import devdroplets from '../logos/devdroplets.png';
  import hu from '../logos/hu.svg';
  import indicium from '../logos/indicium.svg';

  // Logos are drawn as a mask filled with currentColor, so they take the
  // surrounding text colour in both themes. Inside a link they fade to their
  // brand colour on hover or keyboard focus: `color`, or `dark` in dark mode.
  // Logos without a `color` keep the text colour there.
  // `ratio` is width / height of the file; `scale` evens out the optical size
  // between a stacked mark and a wide wordmark shown side by side.
  const logos = {
    'centraal-beheer': {
      src: centraalBeheer,
      ratio: 400 / 172.581,
      scale: 1,
      color: '#003615',
      dark: '#00e069',
    },
    achmea: { src: achmea, ratio: 75.703 / 14.051, scale: 0.46, color: '#cc0000' },
    // The supplied logo is white; these blues are based on its app icon background.
    devdroplets: {
      src: devdroplets,
      ratio: 1772 / 601,
      scale: 1.15,
      color: '#464ab5',
      dark: '#8f90f0',
    },
    indicium: { src: indicium, ratio: 152 / 122, scale: 1.25 },
    hu: { src: hu, ratio: 180 / 44, scale: 0.8 },
  };
</script>

<script>
  // `ids` are keys of `logos` above; `height` is the tallest logo in px.
  let { ids = [], height = 32 } = $props();
  let items = $derived(ids.map((id) => logos[id]).filter(Boolean));
</script>

{#if items.length}
  <div class="logos" style:--h="{height}px" aria-hidden="true">
    {#each items as logo, i}
      {#if i > 0}<span class="divider"></span>{/if}
      <span
        class="logo"
        style:--src={`url("${logo.src}")`}
        style:--brand-light={logo.color}
        style:--brand-dark={logo.dark ?? logo.color}
        style:height="calc(var(--h) * {logo.scale})"
        style:aspect-ratio={logo.ratio}
      ></span>
    {/each}
  </div>
{/if}

<style>
  .logos {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: calc(var(--h) * 0.4);
  }

  .logo {
    --brand: var(--brand-light, currentColor);
    display: block;
    flex: 0 0 auto;
    background-color: currentColor;
    -webkit-mask: var(--src) center / contain no-repeat;
    mask: var(--src) center / contain no-repeat;
    transition: background-color 0.35s ease;
  }

  :global(:root[data-theme='dark']) .logo {
    --brand: var(--brand-dark, currentColor);
  }

  :global(a:focus-visible) .logo {
    background-color: var(--brand);
  }

  /* Touch screens keep :hover stuck after a tap, so only real pointers get it. */
  @media (hover: hover) {
    :global(a:hover) .logo {
      background-color: var(--brand);
    }
  }

  .divider {
    width: 1px;
    height: calc(var(--h) * 0.7);
    background: var(--line-soft);
  }
</style>
