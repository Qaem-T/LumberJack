import './styles/base.css';
import './styles/lobby.css';
import './styles/game.css';

import { Game } from './game/Game.js';
import { Hud } from './ui/Hud.js';
import { GameOverPanel } from './ui/GameOverPanel.js';
import { Sfx } from './game/Audio.js';
import { fitStage } from './ui/fitStage.js';

const $ = (selector, root = document) => root.querySelector(selector);

const lobbyScreen = $('#lobby');
const gameScreen = $('#game');

const showLobby = () => {
  gameScreen.hidden = true;
  lobbyScreen.hidden = false;
};

const showGame = () => {
  lobbyScreen.hidden = true;
  gameScreen.hidden = false;
  applyFit();
};

// Keep the fixed-size stage scaled to the play area on every device.
const applyFit = fitStage($('#stage'), $('.stage-holder'));

const sfx = new Sfx();
document.querySelectorAll('.btn').forEach((btn) => {
  btn.addEventListener('click', () => sfx.playMenu());
});

const hud = new Hud({
  score: $('#score-value'),
  best: $('#best-value'),
  token: $('#token-value'),
  timeFill: $('#timebar-fill'),
  scorePop: $('#score-pop'),
});

let game;

const panel = new GameOverPanel({
  root: $('#gameover'),
  score: $('#go-score'),
  best: $('#go-best'),
  tokens: $('#go-tokens'),
  onRestart: () => game.start(),
  onLobby: () => {
    game.stop();
    panel.hide();
    showLobby();
  },
});

game = new Game({
  inputEl: $('.playfield'),
  treeRoot: $('#tree'),
  jackEl: $('#jack'),
  hud,
  panel,
  sfx,
});

$('#btn-play').addEventListener('click', () => {
  showGame();
  game.start();
});

showLobby();
