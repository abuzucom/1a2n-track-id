import { describe, expect, it } from 'vitest';
import { DEFAULT_PORT, DEV_PORT, resolvePort } from './port.js';

// Windows Hyper-V, WSL, Docker, and WinNAT reserve port blocks such as
// 8042-8141, which made the old 8080 and 8090 defaults unbindable.
const OBSERVED_RESERVED_RANGES: ReadonlyArray<readonly [number, number]> = [
  [1143, 1742],
  [1953, 2052],
  [2180, 2279],
  [8042, 8141],
  [50000, 50059],
];

function isInObservedReservedRange(port: number): boolean {
  return OBSERVED_RESERVED_RANGES.some(([start, end]) => port >= start && port <= end);
}

describe('resolvePort', () => {
  it('uses 7380 in production and 7390 in dev', () => {
    expect(DEFAULT_PORT).toBe(7380);
    expect(DEV_PORT).toBe(7390);
    expect(resolvePort({}, false)).toBe(7380);
    expect(resolvePort({}, true)).toBe(7390);
  });

  it('keeps both defaults outside the observed Windows reserved ranges', () => {
    expect(isInObservedReservedRange(DEFAULT_PORT)).toBe(false);
    expect(isInObservedReservedRange(DEV_PORT)).toBe(false);
  });

  it('lets TRACK_ID_PORT override both defaults', () => {
    expect(resolvePort({ TRACK_ID_PORT: '9000' }, false)).toBe(9000);
    expect(resolvePort({ TRACK_ID_PORT: '9000' }, true)).toBe(9000);
  });
});
