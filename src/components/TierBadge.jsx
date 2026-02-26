import { ShieldAlert, ShieldCheck, ShieldHalf, Shield } from 'lucide-react';

export default function TierBadge({ tier }) {
    const getTierConfig = (tierLevel) => {
        switch (tierLevel) {
            case 1:
                return {
                    label: 'Tier 1: Concept',
                    icon: <ShieldAlert size={14} />,
                    color: 'var(--tier-1)',
                    bg: 'rgba(100, 116, 139, 0.15)'
                };
            case 2:
                return {
                    label: 'Tier 2: Structure',
                    icon: <ShieldHalf size={14} />,
                    color: 'var(--tier-2)',
                    bg: 'rgba(59, 130, 246, 0.15)'
                };
            case 3:
                return {
                    label: 'Tier 3: Feasible',
                    icon: <Shield size={14} />,
                    color: 'var(--tier-3)',
                    bg: 'rgba(139, 92, 246, 0.15)'
                };
            case 4:
                return {
                    label: 'Tier 4: Viable',
                    icon: <ShieldCheck size={14} />,
                    color: 'var(--tier-4)',
                    bg: 'rgba(236, 72, 153, 0.15)'
                };
            default:
                return {
                    label: 'Unrated',
                    icon: <ShieldAlert size={14} />,
                    color: 'var(--text-muted)',
                    bg: 'rgba(255, 255, 255, 0.05)'
                };
        }
    };

    const config = getTierConfig(tier);

    return (
        <div
            className="tier-badge"
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 10px',
                borderRadius: '100px',
                fontSize: '0.75rem',
                fontWeight: '600',
                color: config.color,
                backgroundColor: config.bg,
                border: `1px solid ${config.color}40`,
            }}
        >
            {config.icon}
            <span>{config.label}</span>
        </div>
    );
}
