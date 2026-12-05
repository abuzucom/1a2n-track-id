/**
 * Production port. Windows Hyper-V, WSL, Docker, and WinNAT reserve port
 * blocks such as 8042-8141, which made the former 8080 default fail with
 * EACCES on affected machines.
 */
export const DEFAULT_PORT = 7380;

/**
 * Dev/simulator port, kept apart from production so a leftover dev server
 * can never collide with, or serve stale data to, the live overlay.
 */
export const DEV_PORT = 7390;

/** Resolve the listen port: TRACK_ID_PORT wins, else the mode default. */
export function resolvePort(env: NodeJS.ProcessEnv, dev: boolean): number {
  return Number(env.TRACK_ID_PORT ?? (dev ? DEV_PORT : DEFAULT_PORT));
}
