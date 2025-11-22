import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './DashboardPage.css';
import api from '../../shared/utils/api';

const DashboardPage = () => {
  const [stats, setStats] = useState({
    totalAppraisals: 0,
    pendingAppraisals: 0,
    totalEnergyPoints: 0,
    completedAppraisals: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // const response = await api.get('/dashboard/stats');
      // setStats(response.data);
      
      // Mock data
      setStats({
        totalAppraisals: 45,
        pendingAppraisals: 12,
        totalEnergyPoints: 1250,
        completedAppraisals: 33,
      });
      setLoading(false);
    } catch (error) {
      console.error('Error fetching stats:', error);
      setLoading(false);
    }
  };

  const linkCards = [
    { path: '/appraisals', label: 'Appraisals', color: 'blue' },
    { path: '/appraisal-templates', label: 'Templates', color: 'green' },
    { path: '/energy-point-rules', label: 'Energy Rules', color: 'yellow' },
    { path: '/energy-point-logs', label: 'Energy Logs', color: 'purple' },
    { path: '/manual-reviews', label: 'Manual Reviews', color: 'orange' },
    { path: '/leaderboard', label: 'Leaderboard', color: 'red' },
  ];

  if (loading) {
    return <div className="dashboard-loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-content">
            <h3>Total Appraisals</h3>
            <p className="stat-value">{stats.totalAppraisals}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <h3>Pending Appraisals</h3>
            <p className="stat-value">{stats.pendingAppraisals}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <h3>Completed</h3>
            <p className="stat-value">{stats.completedAppraisals}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <h3>Total Energy Points</h3>
            <p className="stat-value">{stats.totalEnergyPoints}</p>
          </div>
        </div>
      </div>

      <div className="link-cards-section">
        <h2>Quick Links</h2>
        <div className="link-cards-grid">
          {linkCards.map((card) => (
            <Link key={card.path} to={card.path} className={`link-card link-card-${card.color}`}>
              <div className="link-card-label">{card.label}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
