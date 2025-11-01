import type { LogFunction } from './index';

declare global {
  // eslint-disable-next-line no-var
  var log: LogFunction;
  interface Window {
    log: LogFunction;
  }
}

export {};
