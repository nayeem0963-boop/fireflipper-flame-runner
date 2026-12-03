import { runnerGame } from '../systems/game/gameInstance.js';

export function getActiveSim() {
  return runnerGame;
}

export function useGameSim() {
  return runnerGame;
}
