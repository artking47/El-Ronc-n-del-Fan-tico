import React from 'react';
import { Anchor, Crown, Waves, Swords, Flame, Mountain, Bird, Compass } from 'lucide-react';

// ── Team Color Map (LVBP Official Palette) ──
export const TEAM_COLORS = {
  magallanes: '#0070FF',
  caracas:    '#1E293B',
  lara:       '#DC2626',
  laguaira:   '#0EA5E9',
  zulia:      '#D97706',
  aragua:     '#CA8A04',
  margarita:  '#059669',
  anzoategui: '#DB2777',
};

// ── Get team color from full name string ──
export const getTeamColor = (team) => {
  if (team.includes('Magallanes')) return TEAM_COLORS.magallanes;
  if (team.includes('Caracas') || team.includes('Leones')) return TEAM_COLORS.caracas;
  if (team.includes('Lara') || team.includes('Cardenales')) return TEAM_COLORS.lara;
  if (team.includes('Guaira') || team.includes('Tiburones')) return TEAM_COLORS.laguaira;
  if (team.includes('Zulia') || team.includes('Águilas')) return TEAM_COLORS.zulia;
  if (team.includes('Aragua') || team.includes('Tigres')) return TEAM_COLORS.aragua;
  if (team.includes('Margarita') || team.includes('Bravos')) return TEAM_COLORS.margarita;
  if (team.includes('Anzoátegui') || team.includes('Caribes')) return TEAM_COLORS.anzoategui;
  return '#64748B';
};

// ── Get team initials from full name ──
export const getTeamInitials = (team) => {
  if (team.includes('Magallanes')) return 'MAG';
  if (team.includes('Caracas') || team.includes('Leones')) return 'CCS';
  if (team.includes('Lara') || team.includes('Cardenales')) return 'LAR';
  if (team.includes('Guaira') || team.includes('Tiburones')) return 'LAG';
  if (team.includes('Zulia') || team.includes('Águilas')) return 'ZUL';
  if (team.includes('Aragua') || team.includes('Tigres')) return 'ARA';
  if (team.includes('Margarita') || team.includes('Bravos')) return 'MAR';
  if (team.includes('Anzoátegui') || team.includes('Caribes')) return 'ANZ';
  return team.substring(0, 3).toUpperCase();
};

// ── Get the Lucide icon component for a team ──
const getTeamIcon = (team) => {
  if (team.includes('Magallanes')) return Anchor;
  if (team.includes('Caracas') || team.includes('Leones')) return Crown;
  if (team.includes('Lara') || team.includes('Cardenales')) return Bird;
  if (team.includes('Guaira') || team.includes('Tiburones')) return Waves;
  if (team.includes('Zulia') || team.includes('Águilas')) return Bird;
  if (team.includes('Aragua') || team.includes('Tigres')) return Flame;
  if (team.includes('Margarita') || team.includes('Bravos')) return Mountain;
  if (team.includes('Anzoátegui') || team.includes('Caribes')) return Compass;
  return Swords;
};

// ── Professional Team Badge (iOS style monogram) ──
export function TeamBadge({ team, size = 36 }) {
  const color = getTeamColor(team);
  const initials = getTeamInitials(team);
  const Icon = getTeamIcon(team);
  const iconSize = Math.round(size * 0.42);

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: size >= 48 ? '14px' : '10px',
        background: `linear-gradient(145deg, ${color}, ${color}dd)`,
        color: '#FFFFFF',
        fontWeight: 800,
        fontSize: `${Math.round(size * 0.22)}px`,
        fontFamily: 'Montserrat, sans-serif',
        boxShadow: `0 2px 8px ${color}44`,
        flexShrink: 0,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Icon size={iconSize} strokeWidth={2.5} />
    </div>
  );
}

// ── Large Team Logo (for scoreboards and hero sections) ──
export function TeamLogo({ team, size = 56 }) {
  const color = getTeamColor(team);
  const Icon = getTeamIcon(team);
  const iconSize = Math.round(size * 0.5);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: Math.round(size * 0.12),
      }}
    >
      <div
        style={{
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: Math.round(size * 0.26),
          background: `linear-gradient(145deg, ${color}18, ${color}08)`,
          border: `2px solid ${color}30`,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          color: color,
        }}
      >
        <Icon size={iconSize} strokeWidth={2} />
      </div>
    </div>
  );
}

// ── Inline team icon (small, for text context like tables) ──
export function TeamIcon({ team, size = 18 }) {
  const color = getTeamColor(team);
  const Icon = getTeamIcon(team);

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: color,
      }}
    >
      <Icon size={size} strokeWidth={2.5} />
    </span>
  );
}

export default TeamBadge;
