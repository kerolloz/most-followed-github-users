<script lang="ts">
  import colors from "../assets/colors.json";
  import type { IUser } from "../services/api";
  export let u: IUser;
  export let rank: number;
  $: name = u.name || u.login;
  $: userProfile = `https://github.com/${u.login}`;
  $: avatarUrl = `https://avatars.githubusercontent.com/${u.login}`;
  $: color = colors[rank < colors.length ? rank : colors.length - 1];

  // Scroll to the card ourselves: a real hash navigation fires popstate,
  // which makes svelte-routing scroll back to the top of the page.
  function focusCard(event: MouseEvent) {
    event.preventDefault();
    document.getElementById(u.login)?.scrollIntoView({ behavior: "smooth" });
    history.replaceState(history.state, "", `#${u.login}`);
  }
</script>

<div class="ui link card" id={u.login}>
  <a class="item" href={`#${u.login}`} on:click={focusCard}>
    <div class={`left floating ui circular label ${color} text huge`}>
      {rank + 1}
    </div>
  </a>

  <a class="ui image" href={userProfile} target="_blank" rel="noopener noreferrer">
    <img src={avatarUrl} alt={name} width="348" height="348" />
  </a>

  <div class="content">
    <a class="header" href={userProfile} target="_blank" rel="noopener noreferrer"
      >{name}</a
    >
    <div class="meta">
      <span class="date text-bold">@{u.login}</span>
    </div>

    <div class="description">{u.bio}</div>
  </div>
  <div class="extra content">
    <i class="user icon" />
    {u.followers.totalCount} Followers
  </div>
</div>
