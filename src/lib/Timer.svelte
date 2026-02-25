<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { game } from './store';
  
  let elapsed = 0;
  let interval: ReturnType<typeof setInterval>;
  
  $: if ($game.isComplete || $game.isPaused) {
    clearInterval(interval);
  }
  
  onMount(() => {
    interval = setInterval(() => {
      if (!$game.isPaused && !$game.isComplete) {
        elapsed = Math.floor((Date.now() - $game.startTime) / 1000);
      }
    }, 1000);
  });
  
  onDestroy(() => {
    clearInterval(interval);
  });
  
  $: minutes = Math.floor(elapsed / 60);
  $: seconds = elapsed % 60;
  $: display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
</script>

<div class="flex items-center gap-2 text-lg font-mono">
  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
  <span>{display}</span>
  
  <button
    class="p-1 hover:bg-slate-700 rounded"
    on:click={() => game.togglePause()}
    aria-label={$game.isPaused ? 'Resume' : 'Pause'}
  >
    {#if $game.isPaused}
      <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M8 5v14l11-7z"/>
      </svg>
    {:else}
      <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
      </svg>
    {/if}
  </button>
</div>
