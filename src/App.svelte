<script lang="ts">
  import countries from "./assets/countries.json";
  import Countries from "./lib/Countries.svelte";
  import CountryUsers from "./lib/CountryUsers.svelte";
  import Footer from "./lib/Footer.svelte";
  import Header from "./lib/Header.svelte";
  import NotFound from "./lib/NotFound.svelte";
  import { route } from "./lib/router.svelte";

  function decode(segment: string) {
    try {
      return decodeURIComponent(segment);
    } catch {
      return null;
    }
  }

  const segments = $derived(route.path.split("/").filter(Boolean));
  const country = $derived(
    segments.length === 1 ? decode(segments[0])?.trim().toLowerCase() : null
  );
  const code = $derived(
    country ? (countries as Record<string, string>)[country] : undefined
  );
</script>

<Header compact={segments.length > 0} />

<main id="main">
  {#if segments.length === 0}
    <Countries />
  {:else if country}
    {#key country}
      <CountryUsers {country} {code} />
    {/key}
  {:else}
    <NotFound />
  {/if}
</main>

<Footer />
