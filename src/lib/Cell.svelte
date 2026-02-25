<script lang="ts">
  import { game, errors } from './store';
  import { getRelatedCells, getSameValueCells } from './sudoku';
  
  export let row: number;
  export let col: number;
  
  $: cell = $game.board[row][col];
  $: isSelected = $game.selectedCell?.[0] === row && $game.selectedCell?.[1] === col;
  $: hasError = $errors.has(`${row},${col}`);
  
  $: isHighlighted = (() => {
    if (!$game.selectedCell) return false;
    const [selRow, selCol] = $game.selectedCell;
    if (selRow === row && selCol === col) return false;
    
    // Same row, column, or box
    const related = getRelatedCells(selRow, selCol);
    if (related.some(([r, c]) => r === row && c === col)) return true;
    
    // Same value
    const selectedValue = $game.board[selRow][selCol].value;
    if (selectedValue && cell.value === selectedValue) return true;
    
    return false;
  })();
  
  $: borderClasses = [
    (col === 2 || col === 5) ? 'border-right-thick' : '',
    (row === 2 || row === 5) ? 'border-bottom-thick' : '',
  ].filter(Boolean).join(' ');
  
  $: cellClasses = [
    'sudoku-cell',
    cell.given ? 'sudoku-cell-given' : 'sudoku-cell-input',
    isSelected ? 'sudoku-cell-selected' : '',
    hasError && !cell.given ? 'sudoku-cell-error' : '',
    isHighlighted && !isSelected ? 'sudoku-cell-highlight' : '',
    borderClasses,
  ].filter(Boolean).join(' ');
  
  function handleClick() {
    game.selectCell(row, col);
  }
  
  function handleKeyDown(e: KeyboardEvent) {
    if (e.key >= '1' && e.key <= '9') {
      game.setNumber(parseInt(e.key));
    } else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
      game.clearCell();
    } else if (e.key === 'ArrowUp' && row > 0) {
      game.selectCell(row - 1, col);
    } else if (e.key === 'ArrowDown' && row < 8) {
      game.selectCell(row + 1, col);
    } else if (e.key === 'ArrowLeft' && col > 0) {
      game.selectCell(row, col - 1);
    } else if (e.key === 'ArrowRight' && col < 8) {
      game.selectCell(row, col + 1);
    }
  }
</script>

<button
  class={cellClasses}
  on:click={handleClick}
  on:keydown={handleKeyDown}
  tabindex={isSelected ? 0 : -1}
  aria-label="Cell {row + 1}, {col + 1}"
  disabled={$game.isPaused}
>
  {#if cell.value}
    {cell.value}
  {:else if cell.notes.size > 0}
    <div class="grid grid-cols-3 gap-0 text-[8px] sm:text-[10px] text-slate-400 w-full h-full p-0.5">
      {#each [1,2,3,4,5,6,7,8,9] as n}
        <span class="flex items-center justify-center">
          {cell.notes.has(n) ? n : ''}
        </span>
      {/each}
    </div>
  {/if}
</button>
