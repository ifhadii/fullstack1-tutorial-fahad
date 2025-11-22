import React, { useState, useEffect } from 'react';
import './EnergyPointLogs.css';
import api from '../../shared/utils/api';

const EnergyPointLogs = () => {
  const [logs, setLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [users, setUsers] = useState([]);
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    user_id: '',
    rule_id: '',
  });

  useEffect(() => {
    fetchLogs();
    fetchUsers();
    fetchRules();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, logs]);

  const fetchLogs = async () => {
    try {
      // const response = await api.get('/energy-point-logs');
      // setLogs(response.data);
      
      // Mock data
      setLogs([
        {
          id: 1,
          user_id: 1,
          user_name: 'John Doe',
          rule_id: 1,
          rule_name: 'Complete Task',
          points: 10,
          reference_doctype: 'Task',
          reference_name: 'Task #123',
          type: 'auto',
          created_at: '2024-01-15T10:30:00',
        },
        {
          id: 2,
          user_id: 2,
          user_name: 'Jane Smith',
          rule_id: 2,
          rule_name: 'Submit Review',
          points: 5,
          reference_doctype: 'Review',
          reference_name: 'Review #456',
          type: 'auto',
          created_at: '2024-01-16T14:20:00',
        },
        {
          id: 3,
          user_id: 1,
          user_name: 'John Doe',
          rule_id: null,
          rule_name: 'Manual Review',
          points: 20,
          reference_doctype: 'Manual',
          reference_name: 'Appreciation',
          type: 'manual',
          created_at: '2024-01-17T09:15:00',
        },
      ]);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching logs:', error);
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      // const response = await api.get('/employees');
      // setUsers(response.data);
      
      // Mock data
      setUsers([
        { id: 1, full_name: 'John Doe', email: 'john@example.com' },
        { id: 2, full_name: 'Jane Smith', email: 'jane@example.com' },
      ]);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchRules = async () => {
    try {
      // const response = await api.get('/energy-point-rules');
      // setRules(response.data);
      
      // Mock data
      setRules([
        { id: 1, name: 'Complete Task' },
        { id: 2, name: 'Submit Review' },
      ]);
    } catch (error) {
      console.error('Error fetching rules:', error);
    }
  };

  const applyFilters = () => {
    let filtered = [...logs];

    if (filters.user_id) {
      filtered = filtered.filter(log => log.user_id === parseInt(filters.user_id));
    }

    if (filters.rule_id) {
      filtered = filtered.filter(log => log.rule_id === parseInt(filters.rule_id));
    }

    setFilteredLogs(filtered);
  };

  const handleFilterChange = (field, value) => {
    setFilters({ ...filters, [field]: value });
  };

  const clearFilters = () => {
    setFilters({ user_id: '', rule_id: '' });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="energy-logs-container">
      <header className="energy-logs-header">
        <h1>Energy Point Logs</h1>
      </header>

      <div className="filters-section">
        <div className="filters-grid">
          <div className="filter-group">
            <label>Filter by User</label>
            <select
              value={filters.user_id}
              onChange={(e) => handleFilterChange('user_id', e.target.value)}
            >
              <option value="">All Users</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.full_name}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Filter by Rule</label>
            <select
              value={filters.rule_id}
              onChange={(e) => handleFilterChange('rule_id', e.target.value)}
            >
              <option value="">All Rules</option>
              {rules.map((rule) => (
                <option key={rule.id} value={rule.id}>
                  {rule.name}
                </option>
              ))}
              <option value="manual">Manual Reviews</option>
            </select>
          </div>

          <div className="filter-actions">
            <button className="btn-clear" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading logs...</div>
      ) : (
        <div className="logs-table-container">
          <div className="logs-summary">
            <span>Total Logs: {filteredLogs.length}</span>
            <span>Total Points: {filteredLogs.reduce((sum, log) => sum + log.points, 0)}</span>
          </div>
          <table className="logs-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Rule</th>
                <th>Points</th>
                <th>Type</th>
                <th>Reference</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan="7" className="no-data">
                    No logs found
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id}>
                    <td>{log.id}</td>
                    <td>{log.user_name || `User #${log.user_id}`}</td>
                    <td>{log.rule_name || 'N/A'}</td>
                    <td className="points-cell">{log.points}</td>
                    <td>
                      <span className={`type-badge ${log.type}`}>
                        {log.type === 'auto' ? 'Auto' : 'Manual'}
                      </span>
                    </td>
                    <td>{log.reference_name || 'N/A'}</td>
                    <td>{formatDate(log.created_at)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default EnergyPointLogs;

