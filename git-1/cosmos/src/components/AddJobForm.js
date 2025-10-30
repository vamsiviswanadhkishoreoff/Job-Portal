import React, { useState } from 'react';
import axios from 'axios';

const AddJobForm = () => {
  const [formData, setFormData] = useState({
    postProfile: '',
    postDesc: '',
    reqExperience: '',
    postTechStack: ''
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const payload = {
      postProfile: formData.postProfile,
      postDesc: formData.postDesc,
      reqExperience: parseInt(formData.reqExperience),
      postTechStack: formData.postTechStack.split(',').map(s => s.trim())
    };

    axios.post('http://localhost:8080/api/jobs', payload)
      .then(() => alert('Job added successfully!'))
      .catch(err => console.error('Error:', err));
  };

  return (
    <form className="job-form" onSubmit={handleSubmit}>
      <h2>Add a New Job</h2>

      <label>Job Title</label>
      <input name="postProfile" onChange={handleChange} required />

      <label>Description</label>
      <input name="postDesc" onChange={handleChange} required />

      <label>Experience (years)</label>
      <input name="reqExperience" type="number" onChange={handleChange} required />

      <label>Tech Stack (comma-separated)</label>
      <input name="postTechStack" onChange={handleChange} required />

      <button type="submit">Submit</button>
    </form>
  );
};

export default AddJobForm;
