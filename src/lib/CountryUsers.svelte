<script lang="ts">
  import { link } from "svelte-routing";
  import api from "../services/api";
  import User from "./User.svelte";

  export let country: string;
  $: name = country.toLowerCase();
  // Refetch whenever the route param changes: svelte-routing reuses this
  // component when navigating between countries.
  $: users = api.getMostFollowedUsers(name);
</script>

<div>
  {#await users}
    <h2>
      Loading users for <span class="ui text large bold country-name"
        >{name}</span
      >...
    </h2>
    <div class="ui basic huge segment loading" />
  {:then users}
    <div class="ui segment basic my-segment">
      <a href="/" class="ui left labeled icon button" use:link>
        <i class="left arrow icon" />
        Back
      </a>
      <div class="current-country">
        <i class={`medium ${name} flag`} />
        <span class="ui text large country-name">{name}</span>
      </div>
    </div>

    <div class="ui three stackable cards">
      {#each users as u, i (u.login)}
        <User {u} rank={i} />
      {/each}
    </div>
  {:catch error}
    <div class="ui segment basic huge">
      <span class="ui error text large">
        {error.message}
      </span>
    </div>
  {/await}
</div>

<style>
  .my-segment {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    margin: 2rem 0;
  }
  .current-country {
    display: flex;
    align-items: center;
  }
</style>
