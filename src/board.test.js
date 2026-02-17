import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Board } from './board'; 

describe('Minesweeper Board Logic', () => {
  let game;

  beforeEach(() => {
    document.body.innerHTML = `
      <div id="app-buscaminas">
        <div id="banner-text"></div>
        <div id="title"></div>
        <div id="board-img">
            <div id="head">
                <span id="minas-number">00</span>
                <span id="minutos">00</span>
                <span id="segundos">00</span>
            </div>
            <div id="board"></div> 
        </div>
        <button id="status-display">INICIAR</button>
        <button id="exit"></button>
      </div>
    `;

    global.Audio = function() {
      this.play = vi.fn().mockResolvedValue();
      this.pause = vi.fn();
      this.currentTime = 0;
      this.loop = false;
      this.volume = 1;
    };

    vi.stubGlobal('import.meta', { env: { BASE_URL: '/' } });

    vi.mock('./utils', () => ({
      mezclar: vi.fn((arr) => arr),
      radar: vi.fn()
    }));

    const boardElement = document.querySelector("#board");
    if (!boardElement) {
        throw new Error("¡El test no encuentra el elemento #board en el DOM!");
    }

    game = new Board(6, 6);
  });
  it('debe inicializar correctamente y encontrar los elementos del DOM', () => {
    expect(game.board).not.toBeNull();
    expect(game.statusButton.textContent).toBe('INICIAR');
  });

  it('debe llenar this.newBoxes después de renderizar', () => {
    game.mixCels();
    game.renderCels();
    
    game.getMinesPosition(); 
    
    expect(game.newBoxes.length).toBe(36);
    
    expect(game.newBoxes[0]).toBeInstanceOf(HTMLElement);
  });

  it('debe actualizar el flujo a "lost" al tocar una mina', () => {
    game.mixCels();
    game.renderCels();
    game.getMinesPosition();

    const celdaConMina = Array.from(game.newBoxes).find(box => box.dataset.tieneMina === "true");
    
    const mockEvent = {
      preventDefault: vi.fn(),
      target: celdaConMina
    };

    game.handleCels(mockEvent);
    
    expect(game.gameStatus).toBe("lost");
    expect(document.querySelector("#status-display").textContent).toBe("Reiniciar");
  });
});