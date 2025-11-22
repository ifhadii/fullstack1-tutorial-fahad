import React, { useState, useEffect } from 'react';
import './Leaderboard.css';
import api from '../../shared/utils/api';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('all'); // all, monthly, yearly

  useEffect(() => {
    fetchLeaderboard();
  }, [timeRange]);

  const fetchLeaderboard = async () => {
    try {
      // const response = await api.get(`/leaderboard?range=${timeRange}`);
      // setLeaderboard(response.data);
      
      // Mock data
      setLeaderboard([
        {
          id: 1,
          employee_id: 1,
          employee_name: 'John Doe',
          total_points: 1250,
          rank: 1,
          avatar: null,
        },
        {
          id: 2,
          employee_id: 2,
          employee_name: 'Jane Smith',
          total_points: 980,
          rank: 2,
          avatar: null,
        },
        {
          id: 3,
          employee_id: 3,
          employee_name: 'Bob Johnson',
          total_points: 850,
          rank: 3,
          avatar: null,
        },
        {
          id: 4,
          employee_id: 4,
          employee_name: 'Alice Williams',
          total_points: 720,
          rank: 4,
          avatar: null,
        },
        {
          id: 5,
          employee_id: 5,
          employee_name: 'Charlie Brown',
          total_points: 650,
          rank: 5,
          avatar: null,
        },
      ]);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
      setLoading(false);
    }
  };

  const getRankIcon = (rank) => {
    return `#${rank}`;
  };

  const getRankClass = (rank) => {
    if (rank === 1) return 'rank-first';
    if (rank === 2) return 'rank-second';
    if (rank === 3) return 'rank-third';
    return '';
  };

  return (
    <div className="leaderboard-container">
      <header className="leaderboard-header">
        <h1>Leaderboard</h1>
        <div className="time-range-selector">
          <label>Time Range:</label>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="time-range-select"
          >
            <option value="all">All Time</option>
            <option value="monthly">This Month</option>
            <option value="yearly">This Year</option>
          </select>
        </div>
      </header>

      {loading ? (
        <div className="loading">Loading leaderboard...</div>
      ) : (
        <div className="leaderboard-content">
          <div className="top-three">
            {leaderboard.slice(0, 3).map((entry, index) => {
              if (index === 1) {
                // Second place
                return (
                  <div key={entry.id} className={`podium-item ${getRankClass(entry.rank)}`}>
                    <div className="podium-rank">{getRankIcon(entry.rank)}</div>
                    <div className="podium-avatar">
                      {entry.avatar ? (
                        <img src={entry.avatar} alt={entry.employee_name} />
                      ) : (
                        <div className="avatar-placeholder">
                          {entry.employee_name.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div className="podium-name">{entry.employee_name}</div>
                    <div className="podium-points">{entry.total_points.toLocaleString()} pts</div>
                  </div>
                );
              }
              return null;
            })}
            {leaderboard.slice(0, 3).map((entry, index) => {
              if (index === 0) {
                // First place
                return (
                  <div key={entry.id} className={`podium-item ${getRankClass(entry.rank)}`}>
                    <div className="podium-rank">{getRankIcon(entry.rank)}</div>
                    <div className="podium-avatar">
                      {entry.avatar ? (
                        <img src={entry.avatar} alt={entry.employee_name} />
                      ) : (
                        <div className="avatar-placeholder">
                          {entry.employee_name.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div className="podium-name">{entry.employee_name}</div>
                    <div className="podium-points">{entry.total_points.toLocaleString()} pts</div>
                  </div>
                );
              }
              return null;
            })}
            {leaderboard.slice(0, 3).map((entry, index) => {
              if (index === 2) {
                // Third place
                return (
                  <div key={entry.id} className={`podium-item ${getRankClass(entry.rank)}`}>
                    <div className="podium-rank">{getRankIcon(entry.rank)}</div>
                    <div className="podium-avatar">
                      {entry.avatar ? (
                        <img src={entry.avatar} alt={entry.employee_name} />
                      ) : (
                        <div className="avatar-placeholder">
                          {entry.employee_name.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div className="podium-name">{entry.employee_name}</div>
                    <div className="podium-points">{entry.total_points.toLocaleString()} pts</div>
                  </div>
                );
              }
              return null;
            })}
          </div>

          <div className="leaderboard-list">
            <h2>Full Rankings</h2>
            <table className="leaderboard-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Employee</th>
                  <th>Total Points</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((entry) => (
                  <tr key={entry.id} className={getRankClass(entry.rank)}>
                    <td className="rank-cell">
                      <span className="rank-number">{getRankIcon(entry.rank)}</span>
                    </td>
                    <td className="employee-cell">
                      <div className="employee-info">
                        {entry.avatar ? (
                          <img src={entry.avatar} alt={entry.employee_name} className="employee-avatar" />
                        ) : (
                          <div className="avatar-placeholder small">
                            {entry.employee_name.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <span>{entry.employee_name}</span>
                      </div>
                    </td>
                    <td className="points-cell">{entry.total_points.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;

