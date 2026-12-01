import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { DiscordStatus, SamosaPresence } from '../hooks/useSamosaPresence';

const STATUS_DOT_COLORS: Record<DiscordStatus, string> = {
  online: '#23a55a',
  idle: '#f0b232',
  dnd: '#f23f43',
  offline: '#80848e',
};

interface DiscordPresenceBadgeProps {
  presence: SamosaPresence;
  compact?: boolean;
}

export const DiscordPresenceBadge: React.FC<DiscordPresenceBadgeProps> = ({
  presence,
  compact = false,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(presence.username);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const dotColor = STATUS_DOT_COLORS[presence.status] || STATUS_DOT_COLORS.offline;

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`${
        compact ? 'sketch-pill px-3 py-1.5 text-xs' : 'sketch-box-soft px-3.5 py-2 text-sm'
      } bg-[#f5f1e8] hover:bg-[#ebe5d8] text-[#1e1d1a] font-medium inline-flex items-center gap-2.5 transition-colors cursor-pointer`}
      aria-label={`Discord ${presence.username} (${presence.status})`}
      title={`Copy Discord username: ${presence.username}`}
    >
      <span className="relative inline-flex shrink-0">
        <img
          src={presence.avatarUrl}
          alt={presence.username}
          className={`${compact ? 'w-5 h-5' : 'w-6 h-6'} rounded-full object-cover border border-[#2b2924]`}
        />
        <span
          className={`absolute -bottom-0.5 -right-0.5 ${
            compact ? 'w-2.5 h-2.5' : 'w-3 h-3'
          } rounded-full ring-2 ring-[#f5f1e8] transition-colors duration-300`}
          style={{ backgroundColor: dotColor }}
          data-discord-status={presence.status}
        />
      </span>

      <span className="font-mono-code text-xs sm:text-sm">
        {copied ? `Copied ${presence.username}` : presence.username}
      </span>

      {copied ? (
        <Check className="w-3.5 h-3.5 text-[#587b69]" />
      ) : (
        <Copy className="w-3.5 h-3.5 text-[#67635a]" />
      )}
    </button>
  );
};
