import { marginAt, simulateMargin, type WarmReply, type WarmRequest } from './simulator-run';

// ARCHITECTURE §11.1 (slider p95 ≤ 16 ms, else a Web Worker): warms the simulator's steps off the main thread, so a
// slider move only renders an answer the engine already gave. Same engine, same Facts; results go back one by one.

self.addEventListener('message', (event: MessageEvent<WarmRequest>) => {
  const { facts, indexes, fallback } = event.data;
  for (const index of indexes) {
    const reply: WarmReply = { index, result: simulateMargin(facts, marginAt(index, fallback)) };
    self.postMessage(reply);
  }
});
