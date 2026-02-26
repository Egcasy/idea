import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Landing from './pages/Landing';
import Feed from './pages/Feed';
import ProblemBoard from './pages/ProblemBoard';
import AIEvalLab from './pages/AIEvalLab';
import CreatorStudio from './pages/CreatorStudio';
import ContractRoom from './pages/ContractRoom';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import Community from './pages/Community';
import MarketInsights from './pages/MarketInsights';
import NotificationCenter from './components/NotificationCenter';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Navigation />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/problems" element={<ProblemBoard />} />
          <Route path="/ai-lab" element={<AIEvalLab />} />
          <Route path="/studio" element={<CreatorStudio />} />
          <Route path="/contracts" element={<ContractRoom />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/community" element={<Community />} />
          <Route path="/insights" element={<MarketInsights />} />
        </Routes>
        <NotificationCenter />
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <span className="h3">IdeaExchange</span>
            <p className="p-large" style={{ fontSize: '1rem', marginTop: '8px' }}>
              Visibility ≠ Access
            </p>
          </div>
          <div className="footer-links">
            <span>© 2026 IdeaExchange</span>
            <Link to="/legal" className="btn-ghost" style={{ padding: '0 8px' }}>Terms</Link>
            <Link to="/legal" className="btn-ghost" style={{ padding: '0 8px' }}>Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
