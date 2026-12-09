<script lang="ts">
  import api, { type IUser } from "../services/api";
  import { countryPath, link } from "./router.svelte";
  import { countryLabel, SITE_NAME, setPageMeta } from "./seo";
  import Flag from "./Flag.svelte";
  import User from "./User.svelte";

  let { country, code }: { country: string; code?: string } = $props();

  // App wraps this component in {#key country}, so each country gets a
  // fresh instance and a fresh request.
  let attempt = $state(0);
  const users: Promise<IUser[]> = $derived.by(() => {
    attempt;
    return api.getMostFollowedUsers(country);
  });

  const label = $derived(countryLabel(country));

  $effect(() => {
    setPageMeta({
      title: `Most Followed GitHub Users in ${label} | ${SITE_NAME}`,
      description: `The top 50 most followed GitHub users in ${label}, ranked by follower count.`,
      path: countryPath(country),
    });
  });
</script>

<section class="container">
  <div class="page-head">
    <a href="/" class="button" use:link>
      <svg viewBox="0 0 24 24" aria-hidden="true"
        ><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z" /></svg
      >
      All countries
    </a>
    <h2 class="page-title">
      <Flag {code} size={1.5} eager />
      <span>Most followed in {label}</span>
    </h2>
  </div>

  {#await users}
    <p class="visually-hidden" role="status">Loading users for {label}…</p>
    <!-- Placeholder cards keep the layout stable while the list loads. -->
    <ol class="user-grid" aria-hidden="true">
      {#each Array(8) as _, i (i)}
        <li><User rank={i + 1} /></li>
      {/each}
    </ol>
  {:then users}
    {#if users.length}
      <ol class="user-grid">
        {#each users as u, i (u.login)}
          <li><User {u} rank={i + 1} /></li>
        {/each}
      </ol>
    {:else}
      <p class="state">No users found for {label}.</p>
    {/if}
  {:catch error}
    <div class="state error" role="alert">
      <p>{error.message}</p>
      <button class="button" onclick={() => attempt++}>Try again</button>
    </div>
  {/await}
</section>

<style>
  .page-head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem 1.5rem;
    margin-bottom: 1.75rem;
  }
  .page-title {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin: 0;
    font-size: clamp(1.35rem, 3vw, 1.85rem);
  }
  .user-grid {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(15rem, 100%), 1fr));
    gap: clamp(0.75rem, 2vw, 1.25rem);
  }
  .state {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    padding: 4rem 1rem;
    font-size: 1.15rem;
    color: var(--text-muted);
    text-align: center;
  }
  .state p {
    margin: 0;
  }
  .error {
    color: var(--danger);
  }
</style>
