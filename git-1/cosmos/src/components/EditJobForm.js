import React, { useState, useEffect } from 'react';
import './EditJobForm.css';

const EditJobForm = ({ job, onClose, onUpdate }) => {
  const [formData, setFormData] = useState(null);

  useEffect(() => {
  console.log('Form data:', formData); // ✅ See what will be submitted
}, [formData]);

  useEffect(() => {
  console.log('Incoming job:', job); // ✅ See what was passed from JobList
  if (job) {
    setFormData({
      postId: job.postId || '',
      postProfile: job.postProfile || '',
      postDesc: job.postDesc || '',
      reqExperience: job.reqExperience || '',
      postTechStack: Array.isArray(job.postTechStack) ? job.postTechStack : []
    });
  }
}, [job]);


 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'reqExperience' ? parseInt(value) : value
    }));
  };

  const handleTechStackChange = (e) => {
    const techArray = e.target.value.split(',').map(t => t.trim());
    setFormData(prev => ({ ...prev, postTechStack: techArray }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`http://localhost:8080/api/jobs/${formData.postId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      alert('Job updated successfully!');
      onUpdate();
      onClose();
    } catch (err) {
      console.error('Error updating job:', err);
      alert('Failed to update job.');
    }
  };

  if (!formData) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Edit Job</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="postProfile"
            value={formData.postProfile}
            onChange={handleChange}
            placeholder="Job Title"
            required
          />
          <textarea
            name="postDesc"
            value={formData.postDesc}
            onChange={handleChange}
            placeholder="Job Description"
            required
          />
          <input
            type="number"
            name="reqExperience"
            value={formData.reqExperience}
            onChange={handleChange}
            placeholder="Experience"
            required
          />
          <input
            type="text"
            name="postTechStack"
            value={(formData.postTechStack || []).join(', ')}
            onChange={handleTechStackChange}
            placeholder="Tech Stack (comma-separated)"
            required
          />
          <div className="modal-actions">
            <button type="submit">Save</button>
            <button type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditJobForm;
