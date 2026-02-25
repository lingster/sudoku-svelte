<script lang="ts">
  import { onMount } from 'svelte';
  import Board from './lib/Board.svelte';
  import NumberPad from './lib/NumberPad.svelte';
  import Timer from './lib/Timer.svelte';
  import GameControls from './lib/GameControls.svelte';
  import WinModal from './lib/WinModal.svelte';
  import { game } from './lib/store';
  
  let timerDisplay = '00:00';
  
  // Global keyboard handler
  function handleKeydown(e: KeyboardEvent) {
    if ($game.selectedCell && !$game.isComplete && !$game.isPaused) {
      if (e.key >= '1' && e.key <= '9') {
        game.setNumber(parseInt(e.key));
        e.preventDefault();
      } else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
        game.clearCell();
        e.preventDefault();
      } else if (e.key === 'n' || e.key === 'N') {
        game.toggleNoteMode();
        e.preventDefault();
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        game.undo();
        e.preventDefault();
      } else if (e.key === 'Escape') {
        game.clearSelection();
        e.preventDefault();
      }
    }
    
    // Arrow key navigation
    if ($game.selectedCell) {
      const [row, col] = $game.selectedCell;
      if (e.key === 'ArrowUp' && row > 0) {
        game.selectCell(row - 1, col);
        e.preventDefault();
      } else if (e.key === 'ArrowDown' && row < 8) {
        game.selectCell(row + 1, col);
        e.preventDefault();
      } else if (e.key === 'ArrowLeft' && col > 0) {
        game.selectCell(row, col - 1);
        e.preventDefault();
      } else if (e.key === 'ArrowRight' && col < 8) {
        game.selectCell(row, col + 1);
        e.preventDefault();
      }
    }
  }
  
  // Click outside to deselect
  function handleClick(e: MouseEvent) {
    const target = e.target as HTMLElement;
    if (!target.closest('.sudoku-cell') && !target.closest('.number-button') && !target.closest('.action-button')) {
      game.clearSelection();
    }
  }
</script>

<svelte:window on:keydown={handleKeydown} />

<main 
  class="min-h-screen flex flex-col items-center justify-center p-4 gap-6"
  on:click={handleClick}
  role="main"
>
  <header class="text-center">
    <h1 class="text-4xl font-bold bg-gradient-to-r from-sudoku-accent to-pink-500 bg-clip-text text-transparent">
      Sudoku
    </h1>
    <p class="text-slate-400 mt-1">A classic number puzzle</p>
  </header>
  
  <div class="flex items-center justify-between w-full max-w-md">
    <Timer bind:timerDisplay />
    <span class="px-3 py-1 bg-sudoku-cell rounded-full text-sm capitalize">
      {$game.difficulty}
    </span>
  </div>
  
  <div class="relative">
    <Board />
  </div>
  
  <NumberPad />
  
  <GameControls />
  
  <footer class="text-slate-500 text-sm mt-4">
    <p>Use arrow keys to navigate • Press N for notes mode • Ctrl+Z to undo</p>
  </footer>
  
  <WinModal time={timerDisplay} />
</main>
