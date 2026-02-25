import { writable, derived } from 'svelte/store';
import type { Board, Difficulty } from './sudoku';
import { generatePuzzle, validateBoard, isComplete, getNumberCounts } from './sudoku';

type GameState = {
  board: Board;
  selectedCell: [number, number] | null;
  difficulty: Difficulty;
  isNoteMode: boolean;
  history: Board[];
  historyIndex: number;
  startTime: number;
  isComplete: boolean;
  isPaused: boolean;
};

function createGameStore() {
  const initialState: GameState = {
    board: generatePuzzle('medium'),
    selectedCell: null,
    difficulty: 'medium',
    isNoteMode: false,
    history: [],
    historyIndex: -1,
    startTime: Date.now(),
    isComplete: false,
    isPaused: false,
  };

  const { subscribe, set, update } = writable<GameState>(initialState);

  function saveToHistory(state: GameState): GameState {
    const newHistory = state.history.slice(0, state.historyIndex + 1);
    newHistory.push(JSON.parse(JSON.stringify(state.board)));
    return {
      ...state,
      history: newHistory.slice(-50), // Keep last 50 states
      historyIndex: newHistory.length - 1,
    };
  }

  return {
    subscribe,
    
    newGame: (difficulty: Difficulty) => {
      set({
        board: generatePuzzle(difficulty),
        selectedCell: null,
        difficulty,
        isNoteMode: false,
        history: [],
        historyIndex: -1,
        startTime: Date.now(),
        isComplete: false,
        isPaused: false,
      });
    },

    selectCell: (row: number, col: number) => {
      update(state => ({
        ...state,
        selectedCell: [row, col],
      }));
    },

    clearSelection: () => {
      update(state => ({
        ...state,
        selectedCell: null,
      }));
    },

    setNumber: (num: number) => {
      update(state => {
        if (!state.selectedCell || state.isComplete) return state;
        
        const [row, col] = state.selectedCell;
        const cell = state.board[row][col];
        
        if (cell.given) return state;

        const newBoard = state.board.map(r => r.map(c => ({ ...c, notes: new Set(c.notes) })));
        
        if (state.isNoteMode) {
          // Toggle note
          const notes = newBoard[row][col].notes;
          if (notes.has(num)) {
            notes.delete(num);
          } else {
            notes.add(num);
          }
          newBoard[row][col].value = null;
        } else {
          // Set value
          newBoard[row][col].value = num;
          newBoard[row][col].notes.clear();
          
          // Remove notes from related cells
          for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
              if (r === row || c === col || 
                  (Math.floor(r/3) === Math.floor(row/3) && Math.floor(c/3) === Math.floor(col/3))) {
                newBoard[r][c].notes.delete(num);
              }
            }
          }
        }
        
        const newState = saveToHistory({
          ...state,
          board: newBoard,
          isComplete: isComplete(newBoard),
        });
        
        return newState;
      });
    },

    clearCell: () => {
      update(state => {
        if (!state.selectedCell || state.isComplete) return state;
        
        const [row, col] = state.selectedCell;
        const cell = state.board[row][col];
        
        if (cell.given) return state;

        const newBoard = state.board.map(r => r.map(c => ({ ...c, notes: new Set(c.notes) })));
        newBoard[row][col].value = null;
        newBoard[row][col].notes.clear();
        
        return saveToHistory({
          ...state,
          board: newBoard,
        });
      });
    },

    toggleNoteMode: () => {
      update(state => ({
        ...state,
        isNoteMode: !state.isNoteMode,
      }));
    },

    undo: () => {
      update(state => {
        if (state.historyIndex <= 0) return state;
        const newIndex = state.historyIndex - 1;
        const board = JSON.parse(JSON.stringify(state.history[newIndex]));
        // Restore Set objects for notes
        for (let r = 0; r < 9; r++) {
          for (let c = 0; c < 9; c++) {
            board[r][c].notes = new Set(board[r][c].notes);
          }
        }
        return {
          ...state,
          board,
          historyIndex: newIndex,
          isComplete: false,
        };
      });
    },

    togglePause: () => {
      update(state => ({
        ...state,
        isPaused: !state.isPaused,
      }));
    },
  };
}

export const game = createGameStore();

// Derived stores
export const errors = derived(game, $game => {
  const { errors } = validateBoard($game.board);
  return new Set(errors.map(([r, c]) => `${r},${c}`));
});

export const numberCounts = derived(game, $game => getNumberCounts($game.board));
