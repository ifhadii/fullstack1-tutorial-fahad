import React, { useState, useEffect } from 'react';
import './EnergyPointRules.css';
import api from '../../shared/utils/api';

const EnergyPointRules = () => {
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingRule, setEditingRule] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    reference_doctype: '',
    document_event: '',
    points: 0,
    multiplier_field: '',
    max_points: null,
    apply_only_once: false,
  });

  useEffect(() => {
    fetchRules();
  }, []);

  const fetchRules = async () => {
    try {
      // const response = await api.get('/energy-point-rules');
      // setRules(response.data);
      
      // Mock data
      setRules([
        {
          id: 1,
          name: 'Complete Task',
          reference_doctype: 'Task',
          document_event: 'on_submit',
          points: 10,
          multiplier_field: '',
          max_points: null,
          apply_only_once: false,
        },
        {
          id: 2,
          name: 'Submit Review',
          reference_doctype: 'Review',
          document_event: 'on_submit',
          points: 5,
          multiplier_field: '',
          max_points: 50,
          apply_only_once: true,
        },
      ]);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching rules:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingRule) {
        // await api.put(`/energy-point-rules/${editingRule.id}`, formData);
        console.log('Update rule:', formData);
      } else {
        // await api.post('/energy-point-rules', formData);
        console.log('Create rule:', formData);
      }
      setShowModal(false);
      setEditingRule(null);
      setFormData({
        name: '',
        reference_doctype: '',
        document_event: '',
        points: 0,
        multiplier_field: '',
        max_points: null,
        apply_only_once: false,
      });
      fetchRules();
    } catch (error) {
      console.error('Error saving rule:', error);
    }
  };

  const handleEdit = (rule) => {
    setEditingRule(rule);
    setFormData(rule);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this rule?')) {
      try {
        // await api.delete(`/energy-point-rules/${id}`);
        fetchRules();
      } catch (error) {
        console.error('Error deleting rule:', error);
      }
    }
  };

  return (
    <div className="energy-rules-container">
      <header className="energy-rules-header">
        <h1>Energy Point Rules</h1>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          Create Rule
        </button>
      </header>

      {loading ? (
        <div className="loading">Loading rules...</div>
      ) : (
        <div className="rules-grid">
          {rules.map((rule) => (
            <div key={rule.id} className="rule-card">
              <div className="rule-header">
                <h3>{rule.name}</h3>
                <div className="rule-actions">
                  <button className="btn-edit" onClick={() => handleEdit(rule)}>
                    Edit
                  </button>
                  <button className="btn-delete" onClick={() => handleDelete(rule.id)}>
                    Delete
                  </button>
                </div>
              </div>
              <div className="rule-details">
                <div className="rule-detail-item">
                  <span className="detail-label">DocType:</span>
                  <span className="detail-value">{rule.reference_doctype || 'N/A'}</span>
                </div>
                <div className="rule-detail-item">
                  <span className="detail-label">Event:</span>
                  <span className="detail-value">{rule.document_event || 'N/A'}</span>
                </div>
                <div className="rule-detail-item">
                  <span className="detail-label">Points:</span>
                  <span className="detail-value points-value">{rule.points}</span>
                </div>
                {rule.multiplier_field && (
                  <div className="rule-detail-item">
                    <span className="detail-label">Multiplier Field:</span>
                    <span className="detail-value">{rule.multiplier_field}</span>
                  </div>
                )}
                {rule.max_points && (
                  <div className="rule-detail-item">
                    <span className="detail-label">Max Points:</span>
                    <span className="detail-value">{rule.max_points}</span>
                  </div>
                )}
                <div className="rule-detail-item">
                  <span className="detail-label">Apply Once:</span>
                  <span className={`detail-value ${rule.apply_only_once ? 'yes' : 'no'}`}>
                    {rule.apply_only_once ? 'Yes' : 'No'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{editingRule ? 'Edit Rule' : 'Create Rule'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Rule Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="e.g., Complete Task"
                />
              </div>

              <div className="form-group">
                <label>Reference DocType *</label>
                <input
                  type="text"
                  value={formData.reference_doctype}
                  onChange={(e) => setFormData({ ...formData, reference_doctype: e.target.value })}
                  required
                  placeholder="e.g., Task, Review, Appraisal"
                />
              </div>

              <div className="form-group">
                <label>Document Event *</label>
                <select
                  value={formData.document_event}
                  onChange={(e) => setFormData({ ...formData, document_event: e.target.value })}
                  required
                >
                  <option value="">Select Event</option>
                  <option value="on_create">On Create</option>
                  <option value="on_submit">On Submit</option>
                  <option value="on_close">On Close</option>
                  <option value="custom">Custom Condition</option>
                </select>
              </div>

              <div className="form-group">
                <label>Points *</label>
                <input
                  type="number"
                  value={formData.points}
                  onChange={(e) => setFormData({ ...formData, points: parseInt(e.target.value) || 0 })}
                  required
                  min="0"
                  placeholder="0"
                />
              </div>

              <div className="form-group">
                <label>Multiplier Field</label>
                <input
                  type="text"
                  value={formData.multiplier_field}
                  onChange={(e) => setFormData({ ...formData, multiplier_field: e.target.value })}
                  placeholder="Field name to multiply points (optional)"
                />
              </div>

              <div className="form-group">
                <label>Max Points</label>
                <input
                  type="number"
                  value={formData.max_points || ''}
                  onChange={(e) => setFormData({ ...formData, max_points: e.target.value ? parseInt(e.target.value) : null })}
                  min="0"
                  placeholder="Leave empty for no limit"
                />
              </div>

              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.apply_only_once}
                    onChange={(e) => setFormData({ ...formData, apply_only_once: e.target.checked })}
                  />
                  Apply Only Once
                </label>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary">Save</button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setShowModal(false);
                    setEditingRule(null);
                    setFormData({
                      name: '',
                      reference_doctype: '',
                      document_event: '',
                      points: 0,
                      multiplier_field: '',
                      max_points: null,
                      apply_only_once: false,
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

export default EnergyPointRules;

