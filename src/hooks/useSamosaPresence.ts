import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export type DiscordStatus = 'online' | 'idle' | 'dnd' | 'offline';

export interface SamosaPresence {
  userId: string;
  username: string;
  globalName: string;
  avatarUrl: string;
  status: DiscordStatus;
}

const DISCORD_USER_ID = '1517531053789544499';
const WS_GATEWAY_URL = 'wss://samosa-dq4s.onrender.com/api/v1/ws';
const REST_ENDPOINT_URL = `https://samosa-dq4s.onrender.com/api/v1/users/${DISCORD_USER_ID}`;

const VALID_STATUSES: ReadonlySet<string> = new Set(['online', 'idle', 'dnd', 'offline']);

function normalizeStatus(raw: unknown): DiscordStatus {
  if (typeof raw === 'string' && VALID_STATUSES.has(raw)) {
    return raw as DiscordStatus;
  }
  return 'offline';
}

function parsePresencePayload(payload: any): Partial<SamosaPresence> | null {
  if (!payload || typeof payload !== 'object') return null;

  const entry =
    payload.user && payload.user.id === DISCORD_USER_ID
      ? payload
      : payload[DISCORD_USER_ID]
      ? payload[DISCORD_USER_ID]
      : payload.discord_status
      ? payload
      : null;

  if (!entry) return null;

  return {
    userId: entry.user?.id || DISCORD_USER_ID,
    username: entry.user?.username || PROFILE.discordHandle,
    globalName: entry.user?.global_name || PROFILE.name,
    avatarUrl: entry.user?.avatar_url || PROFILE.avatarUrl,
    status: normalizeStatus(entry.discord_status),
  };
}

export function useSamosaPresence(): SamosaPresence {
  const [presence, setPresence] = useState<SamosaPresence>({
    userId: DISCORD_USER_ID,
    username: PROFILE.discordHandle,
    globalName: PROFILE.name,
    avatarUrl: PROFILE.avatarUrl,
    status: 'offline',
  });

  const wsConnectedRef = useRef(false);

  useEffect(() => {
    let unmounted = false;
    let ws: WebSocket | null = null;
    let reconnectTimer: number | null = null;
    let pollTimer: number | null = null;
    let heartbeatTimer: number | null = null;

    const applyUpdate = (partial: Partial<SamosaPresence> | null) => {
      if (!partial || unmounted) return;
      setPresence((prev) => ({ ...prev, ...partial }));
    };

    const fetchRestSnapshot = async () => {
      try {
        const res = await fetch(REST_ENDPOINT_URL);
        if (!res.ok) return;
        const json = await res.json();
        if (json?.data) {
          applyUpdate(parsePresencePayload(json.data));
        }
      } catch {
        // Ignore transient network errors during REST hydration/polling
      }
    };

    const startPollingFallback = () => {
      if (pollTimer !== null || unmounted) return;
      fetchRestSnapshot();
      pollTimer = window.setInterval(() => {
        if (!wsConnectedRef.current) {
          fetchRestSnapshot();
        }
      }, 15000);
    };

    const stopPollingFallback = () => {
      if (pollTimer !== null) {
        clearInterval(pollTimer);
        pollTimer = null;
      }
    };

    const stopHeartbeat = () => {
      if (heartbeatTimer !== null) {
        clearInterval(heartbeatTimer);
        heartbeatTimer = null;
      }
    };

    const connectWebSocket = () => {
      if (unmounted) return;

      if (typeof WebSocket === 'undefined') {
        startPollingFallback();
        return;
      }

      try {
        ws = new WebSocket(WS_GATEWAY_URL);

        ws.onopen = () => {
          if (unmounted || !ws) return;
          wsConnectedRef.current = true;
          stopPollingFallback();
          ws.send(
            JSON.stringify({
              op: 'subscribe',
              user_id: DISCORD_USER_ID,
            })
          );
        };

        ws.onmessage = (event: MessageEvent) => {
          if (unmounted) return;
          try {
            const msg = JSON.parse(event.data);
            if (msg?.op === 'HELLO' && typeof msg.heartbeat_interval === 'number') {
              stopHeartbeat();
              heartbeatTimer = window.setInterval(() => {
                if (ws && ws.readyState === WebSocket.OPEN) {
                  ws.send(JSON.stringify({ op: 'heartbeat' }));
                }
              }, msg.heartbeat_interval);
            } else if (msg?.op === 'INIT_STATE' || msg?.op === 'PRESENCE_UPDATE') {
              applyUpdate(parsePresencePayload(msg.data));
            } else if (msg?.op === 'PRESENCE_OFFLINE') {
              if (!msg.data?.user_id || msg.data.user_id === DISCORD_USER_ID) {
                applyUpdate({ status: 'offline' });
              }
            }
          } catch {
            // Ignore malformed socket frames
          }
        };

        ws.onerror = () => {
          wsConnectedRef.current = false;
          stopHeartbeat();
          startPollingFallback();
          if (ws && ws.readyState !== WebSocket.CLOSED) {
            ws.close();
          }
        };

        ws.onclose = () => {
          wsConnectedRef.current = false;
          stopHeartbeat();
          if (!unmounted) {
            startPollingFallback();
            reconnectTimer = window.setTimeout(connectWebSocket, 6000);
          }
        };
      } catch {
        wsConnectedRef.current = false;
        stopHeartbeat();
        startPollingFallback();
      }
    };

    // Hydrate immediately from REST while WebSocket handshakes
    fetchRestSnapshot();
    connectWebSocket();

    return () => {
      unmounted = true;
      stopPollingFallback();
      stopHeartbeat();
      if (reconnectTimer !== null) clearTimeout(reconnectTimer);
      if (ws) {
        ws.onclose = null;
        ws.onerror = null;
        ws.close();
      }
    };
  }, []);

  return presence;
}
