<script lang="ts">
  import { game, numberCounts } from './store';
  
  function handleNumber(n: number) {
    game.setNumber(n);
  }
  
  function handleClear() {
    game.clearCell();
  }
</script>

<div class="flex flex-col gap-3">
  <div class="grid grid-cols-5 sm:grid-cols-9 gap-2">
    {#each [1,2,3,4,5,6,7,8,9] as n}
      {@const count = $numberCounts.get(n) || 0}
      {@const isComplete = count >= 9}
      <button
        class="number-button relative"
        on:click={() => handleNumber(n)}
        disabled={$game.isComplete || isComplete}
        aria-label="Enter {n}"
      >
        {n}
        {#if count > 0 && count < 9}
          <span class="absolute -top-1 -right-1 w-4 h-4 bg-sudoku-accent rounded-full text-[10px] flex items-center justify-center">
            {count}
          </span>
        {/if}
      </button>
    {/each}
  </div>
  
  <div class="flex gap-2 justify-center">
    <button
      class="action-button action-button-secondary flex items-center gap-2"
      on:click={handleClear}
      disabled={$game.isComplete}
    >
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
      </svg>
      Clear
    </button>
    
    <button
      class="action-button flex items-center gap-2"
      class:action-button-primary={$game.isNoteMode}
      class:action-button-secondary={!$game.isNoteMode}
      on:click={() => game.toggleNoteMode()}
    >
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
      </svg>
      Notes {$game.isNoteMode ? 'ON' : 'OFF'}
    </button>
    
    <button
      class="action-button action-button-secondary flex items-center gap-2"
      on:click={() => game.undo()}
      disabled={$game.historyIndex <= 0}
    >
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
      </svg>
      Undo
    </button>
  </div>
</div>
