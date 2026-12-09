<script lang="ts">
  import countries from "../assets/countries.json";
  import Flag from "./Flag.svelte";
  import { countryPath, link } from "./router.svelte";
  import { countryLabel, SITE_NAME, setPageMeta } from "./seo";

  const all = Object.entries(countries as Record<string, string>);
  let query = $state("");
  const filtered = $derived(
    all.filter(([name]) => name.includes(query.trim().toLowerCase()))
  );

  $effect(() => {
    setPageMeta({
      title: `${SITE_NAME} by Country`,
      description:
        "See the 50 most followed GitHub users in Egypt, India, the United States and 120+ other countries.",
      path: "/",
    });
  });
</script>

<section class="container">
  <div class="toolbar">
    <h2 class="section-title">Pick a country</h2>
    <label class="search">
      <span class="visually-hidden">Search countries</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"
        ><path
          d="M10 2a8 8 0 0 1 6.32 12.9l5.39 5.4-1.41 1.4-5.4-5.39A8 8 0 1 1 10 2Zm0 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z"
        /></svg
      >
      <input
        type="search"
        placeholder="Search {all.length} countries"
        bind:value={query}
        autocomplete="off"
      />
    </label>
  </div>

  {#if filtered.length}
    <ul class="country-grid">
      {#each filtered as [name, code] (name)}
        <li>
          <a class="country" href={countryPath(name)} use:link>
            <Flag {code} />
            <span class="country-name">{countryLabel(name)}</span>
          </a>
        </li>
      {/each}
    </ul>
  {:else}
    <p class="empty">No country matches “{query}”.</p>
  {/if}
</section>

<style>
  .toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }
  .search {
    position: relative;
    flex: 0 1 20rem;
  }
  .search svg {
    position: absolute;
    left: 0.75rem;
    top: 50%;
    width: 1.1rem;
    height: 1.1rem;
    transform: translateY(-50%);
    fill: var(--text-muted);
  }
  .search input {
    width: 100%;
    padding: 0.65rem 0.75rem 0.65rem 2.4rem;
    font: inherit;
    color: var(--text);
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 0.6rem;
  }
  .search input:focus {
    outline: 2px solid var(--accent);
    outline-offset: 1px;
  }
  .country-grid {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(11.5rem, 1fr));
    gap: 0.6rem;
  }
  .country {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    padding: 0.7rem 0.9rem;
    color: var(--text);
    text-decoration: none;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 0.6rem;
    transition:
      border-color 0.15s,
      transform 0.15s,
      box-shadow 0.15s;
  }
  .country:hover,
  .country:focus-visible {
    border-color: var(--accent);
    box-shadow: var(--shadow);
    transform: translateY(-1px);
  }
  .country-name {
    font-weight: 600;
  }
  .empty {
    color: var(--text-muted);
    text-align: center;
    padding: 2rem 0;
  }
</style>
