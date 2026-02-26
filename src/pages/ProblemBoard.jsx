import { useState } from 'react';
import { Target, Users, MessageSquare, Plus, ArrowRight, Zap } from 'lucide-react';
import './ProblemBoard.css';

const MOCK_PROBLEMS = [
    {
        id: 1,
        company: 'Nexus Logistics',
        title: 'Zero-Emission Last-Mile Drone Swarm Optimization',
        description: 'We need a decentralized algorithm for managing 100+ delivery drones in high-wind coastal urban environments with less than 2% packet loss in coordination.',
        reward: '$25,000 + Licensing',
        submissions: 12,
        tags: ['Robotics', 'Logistics', 'AI'],
        urgency: 'High'
    },
    {
        id: 2,
        company: 'GreenGrid Systems',
        title: 'Self-Healing Phase-Change Thermal Storage',
        description: 'Seeking a chemical solution for micro-encapsulated phase change materials that can withstand 50,000+ melt-freeze cycles without leakage or degradation.',
        reward: 'Research Grant + Equity',
        submissions: 5,
        tags: ['Material Science', 'Energy'],
        urgency: 'Medium'
    }
];

export default function ProblemBoard() {
    return (
        <div className="problem-board container">
            <div className="board-header">
                <div className="header-text">
                    <h1 className="h2 text-gradient">Problem Board</h1>
                    <p className="p-large">Investors and corporations posting real-world challenges waiting for your solutions.</p>
                </div>
                <button className="btn btn-primary">
                    <Plus size={20} />
                    Post a Problem
                </button>
            </div>

            <div className="problem-grid">
                {MOCK_PROBLEMS.map(problem => (
                    <div key={problem.id} className="problem-card glass-panel">
                        <div className="problem-meta">
                            <div className="company-badge">
                                <Users size={14} />
                                <span>{problem.company}</span>
                            </div>
                            <span className={`urgency-pill ${problem.urgency.toLowerCase()}`}>
                                <Zap size={12} />
                                {problem.urgency} Priority
                            </span>
                        </div>

                        <h3 className="h3 problem-title">{problem.title}</h3>
                        <p className="problem-desc">{problem.description}</p>

                        <div className="problem-tags">
                            {problem.tags.map(tag => (
                                <span key={tag} className="tag">{tag}</span>
                            ))}
                        </div>

                        <div className="problem-footer">
                            <div className="reward-info">
                                <span className="label">Potential Reward</span>
                                <span className="value">{problem.reward}</span>
                            </div>
                            <div className="action-area">
                                <div className="sub-count">
                                    <MessageSquare size={16} />
                                    <span>{problem.submissions} Solvers</span>
                                </div>
                                <button className="btn btn-secondary icon-btn-circle">
                                    <ArrowRight size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
