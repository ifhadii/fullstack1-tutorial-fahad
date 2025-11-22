import React, { useState, useEffect } from 'react';
import './AppraisalTemplates.css';
import api from '../../shared/utils/api';

const AppraisalTemplates = () => {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    kras: [{ name: '', weightage: 0 }],
  });

  useEffect(() => {
    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
    try {
      // const response = await api.get('/appraisal-templates');
      // setTemplates(response.data);
      
      // Mock data
      setTemplates([
        {
          id: 1,
          name: 'Annual Review',
          description: 'Annual performance review template',
          kras: [
            { id: 1, name: 'Technical Skills', weightage: 30 },
            { id: 2, name: 'Communication', weightage: 20 },
            { id: 3, name: 'Teamwork', weightage: 25 },
            { id: 4, name: 'Leadership', weightage: 25 },
          ],
        },
      ]);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching templates:', error);
      setLoading(false);
    }
  };

  const handleAddKRA = () => {
    setFormData({
      ...formData,
      kras: [...formData.kras, { name: '', weightage: 0 }],
    });
  };

  const handleRemoveKRA = (index) => {
    const newKras = formData.kras.filter((_, i) => i !== index);
    setFormData({ ...formData, kras: newKras });
  };

  const handleKRAChange = (index, field, value) => {
    const newKras = [...formData.kras];
    newKras[index][field] = field === 'weightage' ? parseFloat(value) || 0 : value;
    setFormData({ ...formData, kras: newKras });
  };

  const validateWeightage = () => {
    const total = formData.kras.reduce((sum, kra) => sum + (parseFloat(kra.weightage) || 0), 0);
    return Math.abs(total - 100) < 0.01; // Allow small floating point differences
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateWeightage()) {
      alert('Total weightage must equal 100%');
      return;
    }

    try {
      if (editingTemplate) {
        // await api.put(`/appraisal-templates/${editingTemplate.id}`, formData);
        console.log('Update template:', formData);
      } else {
        // await api.post('/appraisal-templates', formData);
        console.log('Create template:', formData);
      }
      setShowModal(false);
      setEditingTemplate(null);
      setFormData({
        name: '',
        description: '',
        kras: [{ name: '', weightage: 0 }],
      });
      fetchTemplates();
    } catch (error) {
      console.error('Error saving template:', error);
    }
  };

  const handleEdit = (template) => {
    setEditingTemplate(template);
    setFormData({
      name: template.name,
      description: template.description || '',
      kras: template.kras.length > 0 
        ? template.kras.map(k => ({ name: k.name, weightage: k.weightage }))
        : [{ name: '', weightage: 0 }],
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this template?')) {
      try {
        // await api.delete(`/appraisal-templates/${id}`);
        fetchTemplates();
      } catch (error) {
        console.error('Error deleting template:', error);
      }
    }
  };

  const totalWeightage = formData.kras.reduce((sum, kra) => sum + (parseFloat(kra.weightage) || 0), 0);

  return (
    <div className="templates-container">
      <header className="templates-header">
        <h1>Appraisal Templates</h1>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          Create Template
        </button>
      </header>

      {loading ? (
        <div className="loading">Loading templates...</div>
      ) : (
        <div className="templates-grid">
          {templates.map((template) => (
            <div key={template.id} className="template-card">
              <div className="template-header">
                <h3>{template.name}</h3>
                <div className="template-actions">
                  <button className="btn-edit" onClick={() => handleEdit(template)}>
                    Edit
                  </button>
                  <button className="btn-delete" onClick={() => handleDelete(template.id)}>
                    Delete
                  </button>
                </div>
              </div>
              {template.description && (
                <p className="template-description">{template.description}</p>
              )}
              <div className="kras-section">
                <h4>Key Result Areas (KRAs)</h4>
                <ul className="kras-list">
                  {template.kras.map((kra, idx) => (
                    <li key={idx} className="kra-item">
                      <span className="kra-name">{kra.name}</span>
                      <span className="kra-weightage">{kra.weightage}%</span>
                    </li>
                  ))}
                </ul>
                <div className="total-weightage">
                  Total: {template.kras.reduce((sum, k) => sum + (k.weightage || 0), 0)}%
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content modal-large" onClick={(e) => e.stopPropagation()}>
            <h2>{editingTemplate ? 'Edit Template' : 'Create Template'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Template Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="e.g., Annual Review"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows="3"
                  placeholder="Template description..."
                />
              </div>

              <div className="form-group">
                <div className="kras-header">
                  <label>Key Result Areas (KRAs) *</label>
                  <button type="button" className="btn-add-kra" onClick={handleAddKRA}>
                    + Add KRA
                  </button>
                </div>
                <div className="kras-form-list">
                  {formData.kras.map((kra, index) => (
                    <div key={index} className="kra-form-item">
                      <input
                        type="text"
                        value={kra.name}
                        onChange={(e) => handleKRAChange(index, 'name', e.target.value)}
                        placeholder="KRA Name"
                        required
                        className="kra-name-input"
                      />
                      <input
                        type="number"
                        value={kra.weightage}
                        onChange={(e) => handleKRAChange(index, 'weightage', e.target.value)}
                        placeholder="Weightage %"
                        min="0"
                        max="100"
                        step="0.1"
                        required
                        className="kra-weightage-input"
                      />
                      {formData.kras.length > 1 && (
                        <button
                          type="button"
                          className="btn-remove-kra"
                          onClick={() => handleRemoveKRA(index)}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <div className={`weightage-total ${validateWeightage() ? 'valid' : 'invalid'}`}>
                  Total Weightage: {totalWeightage.toFixed(1)}% 
                  {!validateWeightage() && <span className="error-text"> (Must equal 100%)</span>}
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary" disabled={!validateWeightage()}>
                  Save
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setShowModal(false);
                    setEditingTemplate(null);
                    setFormData({
                      name: '',
                      description: '',
                      kras: [{ name: '', weightage: 0 }],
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

export default AppraisalTemplates;

