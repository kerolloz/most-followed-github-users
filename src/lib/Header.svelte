<script lang="ts">
  import { link } from "./router.svelte";

  let { compact = false }: { compact?: boolean } = $props();
</script>

<header class="site-header" class:compact>
  <div class="container">
    {#if compact}
      <a class="brand" href="/" use:link>Most Followed GitHub Users</a>
    {:else}
      <h1 class="brand">Most Followed GitHub Users</h1>
      <p class="tagline">
        Discover the 50 most followed GitHub developers in your country.
      </p>
    {/if}
  </div>
</header>

<style>
  .site-header {
    background: var(--surface-dark);
    color: #fff;
    text-align: center;
    padding: 3rem 0 2.75rem;
  }
  .site-header.compact {
    padding: 1rem 0;
  }
  .brand {
    margin: 0;
    font-size: clamp(1.75rem, 4vw, 2.5rem);
    font-weight: 800;
    letter-spacing: -0.02em;
    color: var(--accent-on-dark);
    text-decoration: none;
  }
  .compact .brand {
    font-size: 1.25rem;
  }
  .compact .brand:hover {
    text-decoration: underline;
  }
  .tagline {
    margin: 0.75rem auto 0;
    max-width: 36rem;
    font-size: 1.125rem;
    color: #d4d4d8;
  }
</style>
