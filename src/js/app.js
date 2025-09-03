import Game, { GameSavingData, readGameSaving as loadGame, writeGameSaving as saveGame } from './game';

const game = new Game();
game.start();

const hero = new GameSavingData();
console.log('Welcome, Hero');
