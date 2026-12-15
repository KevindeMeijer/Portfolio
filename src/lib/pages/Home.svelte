<script>
  import { onMount, onDestroy } from 'svelte';
  import { beginRestore, finishRestore, leftHome } from '../scroll.js';
  import Header from '../components/Header.svelte';
  import Hero from '../components/Hero.svelte';
  import FactsStrip from '../components/FactsStrip.svelte';
  import Experience from '../components/Experience.svelte';
  import About from '../components/About.svelte';
  import Craft from '../components/Craft.svelte';
  import Photography from '../components/Photography.svelte';
  import StudiesAndCerts from '../components/StudiesAndCerts.svelte';
  import Footer from '../components/Footer.svelte';

  // Runs before the sections mount, so their reveal animations know we're
  // returning from a focus page.
  beginRestore();
  onMount(finishRestore);
  onDestroy(leftHome);
</script>

<div id="top">
  <Header />
  <Hero />
  <FactsStrip />
  <Experience />
  <About />
  <Craft />
  <Photography />
  <StudiesAndCerts />
  <Footer />
</div>

<style>
  #top {
    min-height: 100%;
    overflow-x: clip;
  }
</style>
