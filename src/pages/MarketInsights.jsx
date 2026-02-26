import { Share2, TrendingUp, Info, ExternalLink, Map as MapIcon } from 'lucide-react';
import './MarketInsights.css';

export default function MarketInsights() {
    return (
        <div className="market-insights container">
            <div className="insights-header">
                <h1 className="h2">AI Market Insights</h1>
                <p className="text-secondary">Real-time domain analysis and competitor mapping for all IP sectors.</p>
            </div>

            <div className="insights-grid">
                <div className="insight-card map-view glass-panel">
                    <div className="card-header">
                        <h3 className="h3">Global IP Density Map</h3>
                        <MapIcon size={20} className="text-muted" />
                    </div>
                    <div className="simulated-map">
                        {/* Visual simulation of a heatmap/map */}
                        <div className="map-blob blue" style={{ top: '20%', left: '30%', width: '120px', height: '120px' }}></div>
                        <div className="map-blob purple" style={{ top: '50%', left: '60%', width: '180px', height: '180px' }}></div>
                        <div className="map-blob pink" style={{ top: '10%', left: '70%', width: '90px', height: '90px' }}></div>
                        <div className="map-label" style={{ top: '25%', left: '35%' }}>Energy</div>
                        <div className="map-label" style={{ top: '55%', left: '65%' }}>Biotech</div>
                        <div className="map-label" style={{ top: '15%', left: '75%' }}>AI/ML</div>
                    </div>
                </div>

                <div className="insight-card metrics-view glass-panel">
                    <h3 className="h3">Strategic Gaps</h3>
                    <p className="small text-muted mb-4">Under-served sectors identified by the AI Gatekeeper.</p>
                    <div className="gap-list">
                        <div className="gap-item">
                            <div className="gap-info">
                                <strong>Sub-surface Carbon Sequestration</strong>
                                <div className="progress-bg"><div className="progress-fill" style={{ width: '15%' }}></div></div>
                            </div>
                            <span className="gap-status low">15% Coverage</span>
                        </div>
                        <div className="gap-item">
                            <div className="gap-info">
                                <strong>Modular Nuclear Micro-Reactors</strong>
                                <div className="progress-bg"><div className="progress-fill" style={{ width: '42%' }}></div></div>
                            </div>
                            <span className="gap-status med">42% Coverage</span>
                        </div>
                    </div>
                </div>

                <div className="insight-card trending-sectors glass-panel">
                    <h3 className="h3">Investor Velocity</h3>
                    <div className="velocity-chart">
                        <div className="bar-set">
                            <div className="bar" style={{ height: '40%' }}></div>
                            <div className="bar" style={{ height: '70%' }}></div>
                            <div className="bar" style={{ height: '55%' }}></div>
                            <div className="bar" style={{ height: '90%' }}></div>
                            <div className="bar" style={{ height: '30%' }}></div>
                        </div>
                        <div className="chart-labels">
                            <span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span><span>Now</span>
                        </div>
                    </div>
                    <div className="velocity-meta">
                        <TrendingUp size={16} className="text-success" />
                        <span>+24% Year-over-Year Growth</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
