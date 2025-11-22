import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import api from '../../shared/utils/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    totalAppraisals: 0,
    activeAppraisals: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch statistics from API
      // const response = await api.get('/dashboard/stats');
      // setStats(response.data);
      
      // Mock data for now
      setStats({
        totalEmployees: 150,
        totalDepartments: 12,
        totalAppraisals: 45,
        activeAppraisals: 8,
      });
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="dashboard-loading">Loading dashboard data...</div>;
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <p className="dashboard-subtitle">Welcome to the HR Management System</p>
      </header>

      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon employees">
              <span>👥</span>
            </div>
            <div className="stat-info">
              <h3>Total Employees</h3>
              <p className="stat-value">{stats.totalEmployees}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon departments">
              <span>🏢</span>
            </div>
            <div className="stat-info">
              <h3>Departments</h3>
              <p className="stat-value">{stats.totalDepartments}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon appraisals">
              <span>📊</span>
            </div>
            <div className="stat-info">
              <h3>Total Appraisals</h3>
              <p className="stat-value">{stats.totalAppraisals}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon active">
              <span>✅</span>
            </div>
            <div className="stat-info">
              <h3>Active Appraisals</h3>
              <p className="stat-value">{stats.activeAppraisals}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <button className="action-btn">Add Employee</button>
          <button className="action-btn">Create Appraisal</button>
          <button className="action-btn">View Reports</button>
          <button className="action-btn">Manage Roles</button>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;


