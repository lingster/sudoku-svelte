<script lang="ts">
  import { game } from './store';
  import type { Difficulty } from './sudoku';
  
  export let time: string;
  
  function playAgain(difficulty: Difficulty) {
    game.newGame(difficulty);
  }
</script>

{#if $game.isComplete}
  <div class="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
    <div class="bg-sudoku-cell rounded-2xl p-8 max-w-md w-full text-center shadow-2xl border border-slate-600">
      <div class="text-6xl mb-4">🎉</div>
      <h2 class="text-3xl font-bold mb-2 text-white">Congratulations!</h2>
      <p class="text-slate-400 mb-6">
        You solved the {$game.difficulty} puzzle in <span class="text-sudoku-accent font-bold">{time}</span>
      </p>
      
      <div class="flex flex-col gap-3">
        <button
          class="action-button action-button-primary w-full py-3"
          on:click={() => playAgain($game.difficulty)}
        >
          Play Again ({$game.difficulty})
        </button>
        
        <div class="flex gap-2">
          <button
            class="action-button action-button-secondary flex-1"
            on:click={() => playAgain('easy')}
          >
            Easy
          </button>
          <button
            class="action-button action-button-secondary flex-1"
            on:click={() => playAgain('medium')}
          >
            Medium
          </button>
          <button
            class="action-button action-button-secondary flex-1"
            on:click={() => playAgain('hard')}
          >
            Hard
          </button>
        </div>
      </div>
    </div>
  </div>
{/if}
