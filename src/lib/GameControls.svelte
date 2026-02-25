<script lang="ts">
  import { game } from './store';
  import type { Difficulty } from './sudoku';
  
  const difficulties: { value: Difficulty; label: string }[] = [
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' },
    { value: 'expert', label: 'Expert' },
  ];
  
  function newGame(difficulty: Difficulty) {
    if (confirm(`Start a new ${difficulty} game?`)) {
      game.newGame(difficulty);
    }
  }
</script>

<div class="flex flex-wrap gap-2 justify-center">
  {#each difficulties as { value, label }}
    <button
      class="action-button"
      class:action-button-primary={$game.difficulty === value}
      class:action-button-secondary={$game.difficulty !== value}
      on:click={() => newGame(value)}
    >
      {label}
    </button>
  {/each}
</div>
