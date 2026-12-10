import type { FdpWrapper, MinecraftClientInfo } from '../types/tauri';

const KIND_LABELS: Record<string, string> = {
  lunar: 'LunarClient',
  forge: 'Forge',
  vanilla: 'Minecraft',
  minecraft: 'Minecraft',
};

/** Forge 1.8.9 titles its window "Minecraft 1.8.9", so it often arrives as vanilla. */
const FORGE_WINDOW_KINDS = new Set(['forge', 'vanilla', 'minecraft']);

function kindLabel(kind: string): string {
  return KIND_LABELS[kind] || kind || 'Minecraft';
}

/** Running JVMs eligible for FDPClient Inject for the selected wrapper profile. */
export function clientsForFdpInject(
  clients: MinecraftClientInfo[] | null | undefined,
  wrapper: FdpWrapper
): MinecraftClientInfo[] {
  const list = clients ?? [];
  if (wrapper === 'auto') return list;
  if (wrapper === 'forge') {
    return list.filter((client) => FORGE_WINDOW_KINDS.has(client.kind));
  }
  if (wrapper === 'lunar') {
    return list.filter((client) => client.kind === 'lunar');
  }
  return list.filter((client) => client.kind === wrapper);
}

export function injectTargetHint(wrapper: FdpWrapper): string {
  switch (wrapper) {
    case 'forge':
      return 'Forge 1.8.9';
    case 'lunar':
      return 'Lunar Client 1.8.9';
    case 'auto':
      return 'any open Minecraft window';
    default:
      return CLIENT_PROFILE_LABEL[wrapper] ?? wrapper;
  }
}

const CLIENT_PROFILE_LABEL: Partial<Record<FdpWrapper, string>> = {
  badlion: 'Badlion Client',
  cheatbreaker: 'CheatBreaker',
  cmclient: 'CMClient',
  vanilla: 'Vanilla Minecraft',
};

export function injectRunningButtonLabel(wrapper: FdpWrapper): string {
  switch (wrapper) {
    case 'forge':
      return 'Inject into running Forge';
    case 'lunar':
      return 'Inject into running Lunar';
    default:
      return 'Inject into running client';
  }
}

/** Dashboard / status line for detected inject targets. */
export function formatRunningInjectSummary(
  clients: MinecraftClientInfo[] | null | undefined,
  wrapper: FdpWrapper
): string {
  const matched = clientsForFdpInject(clients, wrapper);
  if (matched.length === 0) {
    const want = wrapper === 'lunar' ? 'Lunar' : 'Minecraft';
    return `No ${want} game running.`;
  }
  return matched.map((c) => `${kindLabel(c.kind)} · PID ${c.pid}`).join(' · ');
}
