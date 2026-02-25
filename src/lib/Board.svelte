<script lang="ts">
  import Cell from './Cell.svelte';
  import { game } from './store';
</script>

<div 
  class="grid grid-cols-9 border-2 border-slate-400 rounded-lg overflow-hidden shadow-2xl"
  role="grid"
  aria-label="Sudoku board"
>
  {#each Array(9) as _, row}
    {#each Array(9) as _, col}
      <Cell {row} {col} />
    {/each}
  {/each}
</div>

{#if $game.isPaused}
  <div class="absolute inset-0 bg-sudoku-bg/90 flex items-center justify-center rounded-lg">
    <div class="text-2xl font-bold text-slate-400">PAUSED</div>
  </div>
{/if}
