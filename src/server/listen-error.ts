/**
 * Friendly message for a failed listen, or null when the error is not one we
 * explain (caller rethrows those).
 */
export function formatListenError(err: unknown, port: number): string | null {
  const code = typeof err === 'object' && err !== null ? (err as { code?: string }).code : undefined;
  if (code === 'EADDRINUSE') {
    return (
      `Port ${port} is already in use. Is the overlay server already running?\n` +
      `Close the other window, or set TRACK_ID_PORT to use a different port.`
    );
  }
  // On Windows, Hyper-V, WSL, Docker, and WinNAT reserve port ranges at boot.
  // A port inside one of them fails with EACCES even though nothing uses it.
  if (code === 'EACCES') {
    return (
      `Windows denied access to port ${port}. The port is likely inside a reserved range.\n` +
      `Check with: netsh interface ipv4 show excludedportrange protocol=tcp\n` +
      `Restart WinNAT as administrator (net stop winnat, then net start winnat),\n` +
      `or set TRACK_ID_PORT to use a different port.`
    );
  }
  return null;
}
