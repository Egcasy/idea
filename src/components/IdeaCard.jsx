import { useState } from 'react';
import { Bookmark, MessageSquare, ChevronRight, Eye } from 'lucide-react';
import TierBadge from './TierBadge';
import './IdeaCard.css';

export default function IdeaCard({ idea }) {
    const [isInterested, setIsInterested] = useState(false);

    const toggleInterest = (e) => {
        e.preventDefault();
        setIsInterested(!isInterested);
    };

    return (
        <div className="idea-card glass-panel">
            <div className="card-header">
                <div className="card-meta">
                    <span className="category-tag">{idea.category}</span>
                    <span className="dot-separator">•</span>
                    <span className="time-ago">{idea.timeAgo}</span>
                </div>
                <button className="btn-icon">
                    <Bookmark size={18} className="text-muted" />
                </button>
            </div>

            <div className="card-body">
                <h3 className="h3 card-title">{idea.title}</h3>
                <p className="card-abstract">{idea.abstract}</p>

                <div className="card-metrics">
                    <TierBadge tier={idea.tier} />

                    {idea.tags && (
                        <div className="idea-tags">
                            {idea.tags.map(tag => (
                                <span key={tag} className="small-tag">#{tag}</span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="card-footer">
                <div className="footer-left">
                    <div className="stat">
                        <Eye size={16} />
                        <span>{idea.views}</span>
                    </div>
                    <div className="stat">
                        <MessageSquare size={16} />
                        <span>{idea.comments}</span>
                    </div>
                </div>

                <div className="footer-right">
                    <button
                        className={`btn btn-action ${isInterested ? 'interested' : ''}`}
                        onClick={toggleInterest}
                    >
                        {isInterested ? 'Interest Sent' : 'Show Interest'}
                    </button>
                    <button className="btn-icon primary-icon">
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}
