<script lang="ts">
  import { flagUrl } from "./flags";

  let { code, size = 1.6, eager = false }: { code?: string; size?: number; eager?: boolean } =
    $props();
  const src = $derived(flagUrl(code));
</script>

{#if src}
  <img
    class="flag"
    {src}
    alt=""
    width="32"
    height="24"
    style:width="{size}em"
    loading={eager ? "eager" : "lazy"}
    decoding="async"
  />
{/if}

<style>
  .flag {
    flex: none;
    height: auto;
    aspect-ratio: 4 / 3;
    border-radius: 2px;
    box-shadow: 0 0 0 1px rgb(0 0 0 / 0.1);
    object-fit: cover;
  }
</style>
