import { createRunnerSim } from '../runner/createRunnerSim.js';

export const runnerGame = createRunnerSim();
if (typeof window !== 'undefined' && import.meta.env?.DEV) {
  window.__fireflipper = { runner: runnerGame };
}
