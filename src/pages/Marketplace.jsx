import { useState } from 'react';
import { TrendingUp, ArrowUpRight, ArrowDownRight, Briefcase, Activity, Zap, DollarSign } from 'lucide-react';
import './Marketplace.css';

const MOCK_TOKENS = [
    {
        id: 1,
        title: 'Graphene Desalination (IP042)',
        price: '$2.45',
        change: '+12.4%',
        positive: true,
        volume: '$1.2M',
        marketCap: '$24M',
        tier: 4
    },
    {
        id: 2,
        title: 'Solid State Battery Arch (IP089)',
        price: '$1.12',
        change: '-2.1%',
        positive: false,
        volume: '$840K',
        marketCap: '$11M',
        tier: 3
    },
    {
        id: 3,
        title: 'Kinetic Harvesting (IP124)',
        price: '$0.85',
        change: '+5.8%',
        positive: true,
        volume: '$520K',
        marketCap: '$4.2M',
        tier: 3
    }
];

export default function Marketplace() {
    return (
        <div className="marketplace container">
            <div className="market-header">
                <h1 className="h2 text-gradient">IP Marketplace</h1>
                <p className="p-large">Trade fractional micro-equity tokens in Tier 3/4 verified innovations.</p>
            </div>

            <div className="market-overview grid-3">
                <div className="stats-card glass-panel">
                    <Activity size={24} className="text-gradient" />
                    <div className="stats-info">
                        <span>Global IP Volume</span>
                        <strong>$4.2B USD</strong>
                    </div>
                </div>
                <div className="stats-card glass-panel">
                    <TrendingUp size={24} style={{ color: 'var(--success)' }} />
                    <div className="stats-info">
                        <span>Avg Yield Rate</span>
                        <strong>7.2% APR</strong>
                    </div>
                </div>
                <div className="stats-card glass-panel">
                    <Briefcase size={24} className="text-secondary" />
                    <div className="stats-info">
                        <span>Active IP Tokens</span>
                        <strong>12,480</strong>
                    </div>
                </div>
            </div>

            <div className="market-layout">
                <main className="market-list">
                    <div className="table-header">
                        <span>Asset</span>
                        <span>Price</span>
                        <span>24h Change</span>
                        <span>Volume</span>
                        <span>Action</span>
                    </div>

                    {MOCK_TOKENS.map(token => (
                        <div key={token.id} className="token-row glass-panel">
                            <div className="token-asset">
                                <div className={`token-icon tier-${token.tier}`}>
                                    <Zap size={18} />
                                </div>
                                <div className="token-info">
                                    <strong>{token.title}</strong>
                                    <span>Tier {token.tier} Verified</span>
                                </div>
                            </div>

                            <div className="token-price">{token.price}</div>

                            <div className={`token-change ${token.positive ? 'up' : 'down'}`}>
                                {token.positive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                                {token.change}
                            </div>

                            <div className="token-volume">{token.volume}</div>

                            <div className="token-action">
                                <button className="btn btn-primary btn-sm">Trade</button>
                            </div>
                        </div>
                    ))}
                </main>

                <aside className="market-sidebar">
                    <div className="sidebar-section glass-panel">
                        <h3 className="h3">Hot Drops</h3>
                        <p className="text-secondary small">Newly tokenized IP entering the secondary market.</p>
                        <div className="hot-list">
                            <div className="hot-item">
                                <div className="item-meta">
                                    <strong>Modular Fusion (v2)</strong>
                                    <span>Starting at $0.05</span>
                                </div>
                                <button className="btn btn-secondary btn-xs">View</button>
                            </div>
                            <div className="hot-item">
                                <div className="item-meta">
                                    <strong>Quantum AI Encryption</strong>
                                    <span>Starting at $1.50</span>
                                </div>
                                <button className="btn btn-secondary btn-xs">View</button>
                            </div>
                        </div>
                    </div>

                    <div className="market-education glass-panel">
                        <h4 className="sidebar-title">Market Governance</h4>
                        <p className="small text-muted">Trading micro-equity involves implementation risks. AI Arbitration governs all secondary market liquidity events.</p>
                        <button className="btn btn-ghost btn-sm">Read Guidelines</button>
                    </div>
                </aside>
            </div>
        </div>
    );
}
