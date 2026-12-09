<script lang="ts">
  import type { IUser } from "../services/api";

  // Without `u`, renders a same-sized loading placeholder.
  let { u, rank }: { u?: IUser; rank: number } = $props();

  const followers = new Intl.NumberFormat("en");
  const medal = $derived(rank <= 3 ? `medal-${rank}` : "");
</script>

{#if !u}
  <div class="card skeleton">
    <span class="rank {medal}">{rank}</span>
    <div class="avatar"></div>
    <div class="body">
      <div class="line name-line"></div>
      <div class="line login-line"></div>
      <div class="line"></div>
      <div class="line short"></div>
    </div>
    <div class="followers"><div class="line login-line"></div></div>
  </div>
{:else}
{@const name = u.name || u.login}
{@const profile = `https://github.com/${u.login}`}
<article class="card" id={u.login}>
  <a class="rank {medal}" href={`#${u.login}`} aria-label={`Rank ${rank}`}>{rank}</a>

  <img
    class="avatar"
    src={`https://avatars.githubusercontent.com/${u.login}?s=320`}
    alt=""
    width="320"
    height="320"
    loading={rank <= 6 ? "eager" : "lazy"}
    decoding="async"
  />

  <div class="body">
    <h3 class="name">
      <a href={profile} target="_blank" rel="noopener noreferrer">{name}</a>
    </h3>
    <p class="login">@{u.login}</p>
    {#if u.bio}<p class="bio">{u.bio}</p>{/if}
  </div>

  <p class="followers">
    <svg viewBox="0 0 24 24" aria-hidden="true"
      ><path
        d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-3.34 0-10 1.67-10 5v3h20v-3c0-3.33-6.66-5-10-5Z"
      /></svg
    >
    <strong>{followers.format(u.followers.totalCount)}</strong> followers
  </p>
</article>
{/if}

<style>
  .card {
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 0.85rem;
    scroll-margin-top: 1.5rem;
    transition:
      box-shadow 0.15s,
      transform 0.15s,
      border-color 0.15s;
  }
  .card:hover,
  .card:focus-within,
  .card:target {
    border-color: var(--accent);
    box-shadow: var(--shadow);
    transform: translateY(-2px);
  }
  .avatar {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 1;
    object-fit: cover;
    background: var(--border);
  }
  .rank {
    position: absolute;
    z-index: 2;
    top: 0.75rem;
    left: 0.75rem;
    display: grid;
    place-items: center;
    min-width: 2.6rem;
    height: 2.6rem;
    padding: 0 0.5rem;
    font-size: 1.15rem;
    font-weight: 800;
    color: #fff;
    text-decoration: none;
    background: rgb(24 24 27 / 0.85);
    border: 2px solid rgb(255 255 255 / 0.9);
    border-radius: 999px;
    box-shadow: 0 2px 6px rgb(0 0 0 / 0.25);
  }
  .rank:hover {
    background: rgb(24 24 27);
  }
  .medal-1 {
    color: #3d2c00;
    background: linear-gradient(135deg, #ffe680, #f5b700);
  }
  .medal-2 {
    color: #1f2937;
    background: linear-gradient(135deg, #f3f4f6, #b8bec8);
  }
  .medal-3 {
    color: #fff;
    background: linear-gradient(135deg, #d99559, #9a5a26);
  }
  .medal-1:hover,
  .medal-2:hover,
  .medal-3:hover {
    filter: brightness(1.05);
  }
  .body {
    flex: 1;
    padding: 1rem 1.1rem 0.5rem;
  }
  .name {
    margin: 0;
    font-size: 1.15rem;
    line-height: 1.3;
  }
  .name a {
    color: var(--text);
    text-decoration: none;
  }
  /* Stretch the profile link over the whole card; the rank badge sits above it. */
  .name a::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
  }
  .name a:focus-visible {
    outline: none;
  }
  .card:has(.name a:focus-visible) {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
  .login {
    margin: 0.15rem 0 0;
    font-size: 0.9rem;
    color: var(--text-muted);
  }
  .bio {
    margin: 0.6rem 0 0;
    font-size: 0.925rem;
    line-height: 1.45;
    color: var(--text-soft);
    display: -webkit-box;
    -webkit-line-clamp: 3;
    line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    overflow-wrap: anywhere;
  }
  .followers {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    margin: 0;
    padding: 0.75rem 1.1rem;
    font-size: 0.9rem;
    color: var(--text-muted);
    border-top: 1px solid var(--border);
  }
  .followers strong {
    color: var(--text);
  }
  .followers svg {
    width: 1rem;
    height: 1rem;
    fill: currentColor;
  }

  .skeleton .rank {
    opacity: 0.6;
  }
  .line {
    height: 0.8rem;
    margin-top: 0.55rem;
    border-radius: 4px;
    background: var(--border);
  }
  .name-line {
    width: 60%;
    height: 1.1rem;
    margin-top: 0.2rem;
  }
  .login-line {
    width: 40%;
  }
  .short {
    width: 75%;
  }
  .followers .line {
    margin: 0;
  }
  .skeleton .avatar,
  .skeleton .line {
    animation: pulse 1.4s ease-in-out infinite;
  }
  @keyframes pulse {
    50% {
      opacity: 0.5;
    }
  }

  /* Narrow screens: compact rows instead of full-width avatars. */
  @media (max-width: 34rem) {
    .card {
      display: grid;
      grid-template-columns: 5rem 1fr;
      grid-template-areas:
        "avatar body"
        "avatar followers";
      column-gap: 0.9rem;
      align-items: start;
      padding: 0.85rem;
    }
    .avatar {
      grid-area: avatar;
      width: 5rem;
      border-radius: 0.6rem;
    }
    .rank {
      top: 0.35rem;
      left: 0.35rem;
      min-width: 1.9rem;
      height: 1.9rem;
      font-size: 0.9rem;
      border-width: 1.5px;
    }
    .body {
      grid-area: body;
      padding: 0;
    }
    .name {
      font-size: 1.05rem;
    }
    .bio {
      margin-top: 0.35rem;
      -webkit-line-clamp: 2;
      line-clamp: 2;
    }
    .followers {
      grid-area: followers;
      padding: 0.5rem 0 0;
      border-top: 0;
    }
  }
</style>
