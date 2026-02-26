import { useState, useEffect } from 'react';
import { Bell, Info, CheckCircle, AlertTriangle, X } from 'lucide-react';
import './NotificationCenter.css';

export default function NotificationCenter() {
    const [notifications, setNotifications] = useState([
        { id: 1, type: 'info', text: 'New Investor Problem: Arctic Logistics Gaps', time: 'Just now' },
        { id: 2, type: 'success', text: 'IP Token (IP042) Yield Distributed', time: '10m ago' },
        { id: 3, type: 'warning', text: 'Reputation Audit starting in 2h', time: '1h ago' }
    ]);

    const removeNotification = (id) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    if (notifications.length === 0) return null;

    return (
        <div className="notification-center">
            {notifications.map(n => (
                <div key={n.id} className={`notification-item glass-panel ${n.type} animate-slide-in`}>
                    <div className="notif-icon">
                        {n.type === 'info' && <Bell size={18} />}
                        {n.type === 'success' && <CheckCircle size={18} />}
                        {n.type === 'warning' && <AlertTriangle size={18} />}
                    </div>
                    <div className="notif-content">
                        <p className="notif-text">{n.text}</p>
                        <span className="notif-time">{n.time}</span>
                    </div>
                    <button className="notif-close" onClick={() => removeNotification(n.id)}>
                        <X size={14} />
                    </button>
                </div>
            ))}
        </div>
    );
}
