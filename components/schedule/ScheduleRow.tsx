import { memo } from 'react';
import { ScheduleItem } from '@/types';

const TIER_STYLES = {
  I: { icon: '✦', color: '#CD7F32', bg: 'rgba(205, 127, 50, 0.15)', border: 'rgba(205, 127, 50, 0.4)' },
  II: { icon: '🔥', color: '#FFA500', bg: 'rgba(255, 165, 0, 0.15)', border: 'rgba(255, 165, 0, 0.4)' },
  FLAGSHIP: { icon: '⚡', color: '#FFD700', bg: 'rgba(255, 215, 0, 0.15)', border: 'rgba(255, 215, 0, 0.4)' },
};

function ScheduleRowComponent({ item }: { item: ScheduleItem }) {
  const tierStyle = item.level ? TIER_STYLES[item.level] : null;

  return (
    <div className="glass-card group !rounded-xl max-w-3xl mx-auto">
      {/* Desktop Layout */}
      <div className="hidden sm:flex items-center gap-4 p-6" style={{ minHeight: '72px' }}>
        {/* Category icon - no background */}
        {item.icon && (
          <span className="text-3xl sm:text-4xl shrink-0">
            {item.icon}
          </span>
        )}
        
        {/* Event info */}
        <div className="flex-grow min-w-0">
          <h4
            className="text-base font-bold text-white truncate"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {item.event}
          </h4>
          {item.themeName && (
            <p className="text-xs italic truncate" style={{ color: '#7FE7F0' }}>
              {item.themeName}
            </p>
          )}
        </div>
        
        {/* Time & Venue */}
        <div className="flex flex-col items-end gap-1.5 shrink-0 min-w-[120px]">
          <span className="flex items-center gap-1.5 text-xs text-slate-400">
            <span className="text-[#F2C66D]/60">🕐</span>
            {item.time}
          </span>
          {item.venue && (
            <span className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className="text-[#F2C66D]/40">📍</span>
              {item.venue}
            </span>
          )}
        </div>
        
        {/* Tier badge */}
        {tierStyle && (
          <span
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shrink-0"
            style={{
              background: tierStyle.bg,
              color: tierStyle.color,
              border: `1px solid ${tierStyle.border}`,
              backdropFilter: 'blur(8px)',
              marginRight: '0.5rem',
            }}
          >
            <span style={{ fontSize: '0.85rem' }}>{tierStyle.icon}</span>
            {item.level === 'FLAGSHIP' ? 'FLAGSHIP' : `LEVEL ${item.level}`}
          </span>
        )}
      </div>

      {/* Mobile Layout - Fixed spacing and text overflow */}
      <div className="sm:hidden" style={{ padding: '20px' }}>
        {/* Header Row */}
        <div className="flex items-start gap-3 mb-4">
          {/* Icon - no background */}
          {item.icon && (
            <span className="text-3xl shrink-0">
              {item.icon}
            </span>
          )}
          
          {/* Event Name - Allow wrapping, no truncation */}
          <div style={{ flex: '1', minWidth: '0' }}>
            <h4
              className="font-bold text-white mb-2"
              style={{ 
                fontFamily: 'var(--font-heading)',
                fontSize: '15px',
                lineHeight: '1.4',
                wordBreak: 'break-word'
              }}
            >
              {item.event}
            </h4>
            {item.themeName && (
              <p 
                className="italic" 
                style={{ 
                  color: '#7FE7F0',
                  fontSize: '13px',
                  lineHeight: '1.3',
                  wordBreak: 'break-word'
                }}
              >
                {item.themeName}
              </p>
            )}
          </div>
          
          {/* Tier Badge - Fixed size */}
          {tierStyle && (
            <span
              className="font-bold uppercase shrink-0"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 10px',
                borderRadius: '8px',
                background: tierStyle.bg,
                color: tierStyle.color,
                border: `1px solid ${tierStyle.border}`,
                fontSize: '10px',
                letterSpacing: '0.5px',
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ fontSize: '12px' }}>{tierStyle.icon}</span>
              <span>{item.level === 'FLAGSHIP' ? 'FLAG' : `L${item.level}`}</span>
            </span>
          )}
        </div>
        
        {/* Time & Venue Row - Better spacing */}
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
            paddingTop: '16px',
            marginTop: '16px',
            borderTop: '1px solid rgba(148, 163, 184, 0.15)'
          }}
        >
          {/* Time */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '16px' }}>🕐</span>
            <span 
              className="font-medium text-slate-300"
              style={{ 
                fontSize: '13px',
                lineHeight: '1.2',
                wordBreak: 'break-word'
              }}
            >
              {item.time}
            </span>
          </div>
          
          {/* Venue */}
          {item.venue && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '16px' }}>📍</span>
              <span 
                className="font-medium text-slate-300"
                style={{ 
                  fontSize: '13px',
                  lineHeight: '1.2',
                  wordBreak: 'break-word',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}
              >
                {item.venue}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Memoize component to prevent unnecessary re-renders
export const ScheduleRow = memo(ScheduleRowComponent);
export default ScheduleRow;
