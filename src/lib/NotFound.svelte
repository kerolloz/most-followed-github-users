<script lang="ts">
  import { link } from "./router.svelte";
  import { SITE_NAME } from "./seo";

  $effect(() => {
    document.title = `Page not found | ${SITE_NAME}`;
  });
</script>

<svelte:head>
  <meta name="robots" content="noindex" />
</svelte:head>

<section class="container not-found">
  <h2>Page not found</h2>
  <p>That page doesn’t exist.</p>
  <a href="/" class="button" use:link>Browse countries</a>
</section>

<style>
  .not-found {
    text-align: center;
    padding: 4rem 1rem;
  }
  h2 {
    margin: 0 0 0.5rem;
    font-size: 2rem;
  }
  p {
    color: var(--text-muted);
    margin: 0 0 1.5rem;
  }
</style>
