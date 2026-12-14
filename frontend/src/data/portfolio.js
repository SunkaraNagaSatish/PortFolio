/**
 * Barrel re-export — keeps every existing `from '../data/portfolio'` import working.
 * Actual data lives in focused modules under src/data/.
 */
export { contact, heroWords, highlights, tickerStack, nowBuilding } from './profile';
export { components, genaiCards, metrics, badges } from './skills';
export { deployLog, deployments } from './projects';
export { navLinks, bootLines } from './navigation';
