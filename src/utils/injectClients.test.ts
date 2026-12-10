import { describe, expect, it } from 'vitest';
import { clientsForFdpInject, formatRunningInjectSummary } from './injectClients';

describe('injectClients', () => {
  const sample = [
    { pid: 100, name: 'javaw.exe', kind: 'forge', title: 'Forge' },
    { pid: 200, name: 'javaw.exe', kind: 'lunar', title: 'Lunar' },
  ];

  it('filters Forge when wrapper is forge', () => {
    expect(clientsForFdpInject(sample, 'forge').map((c) => c.pid)).toEqual([100]);
  });

  it('includes Lunar and Forge when wrapper is auto', () => {
    expect(clientsForFdpInject(sample, 'auto').map((c) => c.pid)).toEqual([100, 200]);
  });

  it('formats running summary for Forge profile', () => {
    expect(formatRunningInjectSummary(sample, 'forge')).toContain('PID 100');
    expect(formatRunningInjectSummary([], 'forge')).toContain('No Forge');
  });
});
