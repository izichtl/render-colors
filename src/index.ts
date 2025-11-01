type LogType = 'success' | 'error' | 'warn' | 'info' | 'default';

interface LogFunction {
  (text: any, type?: LogType): void;
  success: (text: any) => void;
  error: (text: any) => void;
  warn: (text: any) => void;
  info: (text: any) => void;
}

const isBrowser =
  typeof window !== 'undefined' && typeof document !== 'undefined';
const isNode = typeof process !== 'undefined' && process.versions?.node;

const browserStyles: Record<LogType, string> = {
  success:
    'color:#fff;background:#5ea36e;font-weight:600;padding:2px 6px;border-radius:4px;',
  error:
    'color:#fff;background:#d36771;font-weight:600;padding:2px 6px;border-radius:4px;',
  warn: 'color:#000;background:#efc33d;font-weight:600;padding:2px 6px;border-radius:4px;',
  info: 'color:#fff;background:#4fa5b2;font-weight:600;padding:2px 6px;border-radius:4px;',
  default:
    'color:#fff;background:#8b8b8b;font-weight:600;padding:2px 6px;border-radius:4px;',
};

const nodeColors: Record<LogType, string> = {
  success: '\x1b[38;5;71m',
  error: '\x1b[38;5;174m',
  warn: '\x1b[38;5;220m',
  info: '\x1b[38;5;74m',
  default: '\x1b[38;5;245m',
};

export const log: LogFunction = ((input: any, type: LogType = 'default') => {
  let text: string;

  if (typeof input === 'object') text = JSON.stringify(input, null, 2);
  else text = String(input);

  if (isBrowser) console.log(`%c${text}`, browserStyles[type]);
  else if (isNode) console.log(`${nodeColors[type]}${text}\x1b[0m`);
  else console.log(text);
}) as LogFunction;

log.success = (t) => log(t, 'success');
log.error = (t) => log(t, 'error');
log.warn = (t) => log(t, 'warn');
log.info = (t) => log(t, 'info');

declare global {
  var log: LogFunction | undefined;
}

if (isNode && typeof globalThis !== 'undefined' && !globalThis.log) {
  globalThis.log = log;
}

if (isBrowser && typeof window !== 'undefined' && !(window as any).log) {
  (window as any).log = log;
}

export default log;
