import React, { useState, useEffect } from 'react';
import './Appraisals.css';
import api from '../../shared/utils/api';

const Appraisals = () => {
  const [appraisals, setAppraisals] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingAppraisal, setEditingAppraisal] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [formData, setFormData] = useState({
    template_id: '',
    employee_id: '',
    evaluator_id: '',
    date_from: '',
    date_to: '',
    status: 'Draft',
    remarks: '',
    kra_scores: [],
  });

  useEffect(() => {
    fetchAppraisals();
    fetchTemplates();
    fetchEmployees();
  }, []);

  const fetchAppraisals = async () => {
    try {
      // const response = await api.get('/appraisals');
      // setAppraisals(response.data);
      
      // Mock data
      setAppraisals([
        {
          id: 1,
          template_id: 1,
          employee_id: 1,
          evaluator_id: 2,
          date_from: '2024-01-01',
          date_to: '2024-12-31',
          status: 'Completed',
          total_score: 85.5,
          kra_scores: [
            { kra_id: 1, kra_name: 'Technical Skills', score: 85, weightage: 30 },
            { kra_id: 2, kra_name: 'Communication', score: 90, weightage: 20 },
            { kra_id: 3, kra_name: 'Teamwork', score: 80, weightage: 25 },
            { kra_id: 4, kra_name: 'Leadership', score: 88, weightage: 25 },
          ],
        },
      ]);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching appraisals:', error);
      setLoading(false);
    }
  };

  const fetchTemplates = async () => {
    try {
      // const response = await api.get('/appraisal-templates');
      // setTemplates(response.data);
      
      // Mock data
      setTemplates([
        {
          id: 1,
          name: 'Annual Review',
          kras: [
            { id: 1, name: 'Technical Skills', weightage: 30 },
            { id: 2, name: 'Communication', weightage: 20 },
            { id: 3, name: 'Teamwork', weightage: 25 },
            { id: 4, name: 'Leadership', weightage: 25 },
          ],
        },
      ]);
    } catch (error) {
      console.error('Error fetching templates:', error);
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

  const handleTemplateChange = (templateId) => {
    const template = templates.find(t => t.id === parseInt(templateId));
    setSelectedTemplate(template);
    setFormData({
      ...formData,
      template_id: templateId,
      kra_scores: template
        ? template.kras.map(kra => ({
            kra_id: kra.id,
            kra_name: kra.name,
            score: 0,
            weightage: kra.weightage,
          }))
        : [],
    });
  };

  const handleKRAScoreChange = (kraId, score) => {
    const newScores = formData.kra_scores.map(kra =>
      kra.kra_id === kraId ? { ...kra, score: parseFloat(score) || 0 } : kra
    );
    setFormData({ ...formData, kra_scores: newScores });
  };

  const calculateTotalScore = () => {
    if (formData.kra_scores.length === 0) return 0;
    
    const total = formData.kra_scores.reduce((sum, kra) => {
      const weightedScore = (kra.score * kra.weightage) / 100;
      return sum + weightedScore;
    }, 0);
    
    return total.toFixed(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const totalScore = calculateTotalScore();
    const submissionData = {
      ...formData,
      total_score: parseFloat(totalScore),
    };

    try {
      if (editingAppraisal) {
        // await api.put(`/appraisals/${editingAppraisal.id}`, submissionData);
        console.log('Update appraisal:', submissionData);
      } else {
        // await api.post('/appraisals', submissionData);
        console.log('Create appraisal:', submissionData);
      }
      setShowModal(false);
      setEditingAppraisal(null);
      setSelectedTemplate(null);
      setFormData({
        template_id: '',
        employee_id: '',
        evaluator_id: '',
        date_from: '',
        date_to: '',
        status: 'Draft',
        remarks: '',
        kra_scores: [],
      });
      fetchAppraisals();
    } catch (error) {
      console.error('Error saving appraisal:', error);
    }
  };

  const handleEdit = (appraisal) => {
    const template = templates.find(t => t.id === appraisal.template_id);
    setEditingAppraisal(appraisal);
    setSelectedTemplate(template);
    setFormData({
      template_id: appraisal.template_id,
      employee_id: appraisal.employee_id,
      evaluator_id: appraisal.evaluator_id,
      date_from: appraisal.date_from,
      date_to: appraisal.date_to,
      status: appraisal.status,
      remarks: appraisal.remarks || '',
      kra_scores: appraisal.kra_scores || [],
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this appraisal?')) {
      try {
        // await api.delete(`/appraisals/${id}`);
        fetchAppraisals();
      } catch (error) {
        console.error('Error deleting appraisal:', error);
      }
    }
  };

  return (
    <div className="appraisals-container">
      <header className="appraisals-header">
        <h1>Appraisals</h1>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          Create Appraisal
        </button>
      </header>

      {loading ? (
        <div className="loading">Loading appraisals...</div>
      ) : (
        <div className="appraisals-table-container">
          <table className="appraisals-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Template</th>
                <th>Employee</th>
                <th>Evaluator</th>
                <th>Period</th>
                <th>Status</th>
                <th>Total Score</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appraisals.map((appraisal) => {
                const template = templates.find(t => t.id === appraisal.template_id);
                const employee = employees.find(e => e.id === appraisal.employee_id);
                return (
                  <tr key={appraisal.id}>
                    <td>{appraisal.id}</td>
                    <td>{template?.name || 'N/A'}</td>
                    <td>{employee?.full_name || appraisal.employee_id}</td>
                    <td>{appraisal.evaluator_id}</td>
                    <td>
                      {appraisal.date_from} to {appraisal.date_to}
                    </td>
                    <td>
                      <span className={`status-badge ${appraisal.status.toLowerCase().replace(' ', '-')}`}>
                        {appraisal.status}
                      </span>
                    </td>
                    <td className="score-cell">{appraisal.total_score || 0}</td>
                    <td>
                      <button className="btn-edit" onClick={() => handleEdit(appraisal)}>
                        Edit
                      </button>
                      <button className="btn-delete" onClick={() => handleDelete(appraisal.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content modal-large" onClick={(e) => e.stopPropagation()}>
            <h2>{editingAppraisal ? 'Edit Appraisal' : 'Create Appraisal'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Template *</label>
                <select
                  value={formData.template_id}
                  onChange={(e) => handleTemplateChange(e.target.value)}
                  required
                >
                  <option value="">Select Template</option>
                  {templates.map((template) => (
                    <option key={template.id} value={template.id}>
                      {template.name}
                    </option>
                  ))}
                </select>
              </div>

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
                <label>Evaluator ID</label>
                <input
                  type="number"
                  value={formData.evaluator_id}
                  onChange={(e) => setFormData({ ...formData, evaluator_id: e.target.value })}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Date From *</label>
                  <input
                    type="date"
                    value={formData.date_from}
                    onChange={(e) => setFormData({ ...formData, date_from: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Date To *</label>
                  <input
                    type="date"
                    value={formData.date_to}
                    onChange={(e) => setFormData({ ...formData, date_to: e.target.value })}
                    required
                  />
                </div>
              </div>

              {selectedTemplate && formData.kra_scores.length > 0 && (
                <div className="form-group">
                  <label>KRA Scores *</label>
                  <div className="kra-scores-section">
                    {formData.kra_scores.map((kra) => (
                      <div key={kra.kra_id} className="kra-score-item">
                        <div className="kra-score-info">
                          <span className="kra-name">{kra.kra_name}</span>
                          <span className="kra-weightage">Weight: {kra.weightage}%</span>
                        </div>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          step="0.1"
                          value={kra.score}
                          onChange={(e) => handleKRAScoreChange(kra.kra_id, e.target.value)}
                          placeholder="Score (0-100)"
                          required
                          className="kra-score-input"
                        />
                        <div className="kra-weighted-score">
                          Weighted: {((kra.score * kra.weightage) / 100).toFixed(2)}
                        </div>
                      </div>
                    ))}
                    <div className="total-score-display">
                      <strong>Total Score: {calculateTotalScore()}</strong>
                    </div>
                  </div>
                </div>
              )}

              <div className="form-group">
                <label>Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="Draft">Draft</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div className="form-group">
                <label>Remarks</label>
                <textarea
                  value={formData.remarks}
                  onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                  rows="4"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary">Save</button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setShowModal(false);
                    setEditingAppraisal(null);
                    setSelectedTemplate(null);
                    setFormData({
                      template_id: '',
                      employee_id: '',
                      evaluator_id: '',
                      date_from: '',
                      date_to: '',
                      status: 'Draft',
                      remarks: '',
                      kra_scores: [],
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

export default Appraisals;
