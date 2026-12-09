import type { FdpWrapper, MinecraftClientInfo } from '../types/tauri';

const KIND_LABELS: Record<string, string> = {
  lunar: 'LunarClient',
  forge: 'Forge',
};

function kindLabel(kind: string): string {
  return KIND_LABELS[kind] || kind || 'Minecraft';
}

/** Running JVMs eligible for FDPClient Inject for the selected wrapper profile. */
export function clientsForFdpInject(
  clients: MinecraftClientInfo[] | null | undefined,
  wrapper: FdpWrapper
): MinecraftClientInfo[] {
  const list = clients ?? [];
  if (wrapper === 'auto') {
    return list.filter((client) => client.kind === 'lunar' || client.kind === 'forge');
  }
  if (wrapper === 'lunar' || wrapper === 'forge') {
    return list.filter((client) => client.kind === wrapper);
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
      return 'Lunar Client or Forge 1.8.9';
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
    const want =
      wrapper === 'forge' ? 'Forge' : wrapper === 'lunar' ? 'Lunar' : 'Lunar or Forge';
    return `No ${want} game running.`;
  }
  return matched.map((c) => `${kindLabel(c.kind)} · PID ${c.pid}`).join(' · ');
}