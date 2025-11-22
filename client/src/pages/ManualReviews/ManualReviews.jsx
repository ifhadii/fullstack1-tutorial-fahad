import React, { useState, useEffect } from 'react';
import './ManualReviews.css';
import api from '../../shared/utils/api';

const ManualReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [formData, setFormData] = useState({
    employee_id: '',
    type: 'appreciation',
    points: 0,
    reason: '',
  });

  useEffect(() => {
    fetchReviews();
    fetchEmployees();
  }, []);

  const fetchReviews = async () => {
    try {
      // const response = await api.get('/manual-reviews');
      // setReviews(response.data);
      
      // Mock data
      setReviews([
        {
          id: 1,
          employee_id: 1,
          employee_name: 'John Doe',
          type: 'appreciation',
          points: 20,
          reason: 'Excellent work on the project delivery',
          created_by: 'Admin',
          created_at: '2024-01-15T10:30:00',
        },
        {
          id: 2,
          employee_id: 2,
          employee_name: 'Jane Smith',
          type: 'criticism',
          points: -10,
          reason: 'Missed deadline on task completion',
          created_by: 'Manager',
          created_at: '2024-01-16T14:20:00',
        },
      ]);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      // const response = await api.get('/employees');
      // setEmployees(response.data);
      
      // Mock data
      setEmployees([
        { id: 1, full_name: 'John Doe', email: 'john@example.com' },
        { id: 2, full_name: 'Jane Smith', email: 'jane@example.com' },
      ]);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.points === 0) {
      alert('Points cannot be zero');
      return;
    }

    try {
      if (editingReview) {
        // await api.put(`/manual-reviews/${editingReview.id}`, formData);
        console.log('Update review:', formData);
      } else {
        // await api.post('/manual-reviews', formData);
        console.log('Create review:', formData);
      }
      setShowModal(false);
      setEditingReview(null);
      setFormData({
        employee_id: '',
        type: 'appreciation',
        points: 0,
        reason: '',
      });
      fetchReviews();
    } catch (error) {
      console.error('Error saving review:', error);
    }
  };

  const handleEdit = (review) => {
    setEditingReview(review);
    setFormData({
      employee_id: review.employee_id,
      type: review.type,
      points: Math.abs(review.points),
      reason: review.reason,
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        // await api.delete(`/manual-reviews/${id}`);
        fetchReviews();
      } catch (error) {
        console.error('Error deleting review:', error);
      }
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="manual-reviews-container">
      <header className="manual-reviews-header">
        <h1>Manual Reviews</h1>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          Add Review
        </button>
      </header>

      {loading ? (
        <div className="loading">Loading reviews...</div>
      ) : (
        <div className="reviews-table-container">
          <table className="reviews-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Employee</th>
                <th>Type</th>
                <th>Points</th>
                <th>Reason</th>
                <th>Created By</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((review) => (
                <tr key={review.id}>
                  <td>{review.id}</td>
                  <td>{review.employee_name || `Employee #${review.employee_id}`}</td>
                  <td>
                    <span className={`type-badge ${review.type}`}>
                      {review.type === 'appreciation' ? 'Appreciation' : 'Criticism'}
                    </span>
                  </td>
                  <td className={`points-cell ${review.points > 0 ? 'positive' : 'negative'}`}>
                    {review.points > 0 ? '+' : ''}{review.points}
                  </td>
                  <td className="reason-cell">{review.reason}</td>
                  <td>{review.created_by}</td>
                  <td>{formatDate(review.created_at)}</td>
                  <td>
                    <button className="btn-edit" onClick={() => handleEdit(review)}>
                      Edit
                    </button>
                    <button className="btn-delete" onClick={() => handleDelete(review.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{editingReview ? 'Edit Review' : 'Add Manual Review'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Employee *</label>
                <select
                  value={formData.employee_id}
                  onChange={(e) => setFormData({ ...formData, employee_id: e.target.value })}
                  required
                >
                  <option value="">Select Employee</option>
                  {employees.map((employee) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.full_name} ({employee.email})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Type *</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  required
                >
                  <option value="appreciation">Appreciation</option>
                  <option value="criticism">Criticism</option>
                </select>
              </div>

              <div className="form-group">
                <label>Points *</label>
                <input
                  type="number"
                  value={formData.points}
                  onChange={(e) => setFormData({ ...formData, points: parseInt(e.target.value) || 0 })}
                  required
                  min="1"
                  placeholder="Enter points"
                />
                <small className="form-hint">
                  {formData.type === 'appreciation' 
                    ? 'Positive points will be added' 
                    : 'Points will be deducted (enter as positive number)'}
                </small>
              </div>

              <div className="form-group">
                <label>Reason *</label>
                <textarea
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  rows="4"
                  required
                  placeholder="Enter reason for appreciation or criticism..."
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary">Save</button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setShowModal(false);
                    setEditingReview(null);
                    setFormData({
                      employee_id: '',
                      type: 'appreciation',
                      points: 0,
                      reason: '',
                    });
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManualReviews;

