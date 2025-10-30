import React, { useEffect, useState } from 'react';
import axios from 'axios';
import EditJobForm from './EditJobForm';
import { useNavigate } from 'react-router-dom';

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingJob, setEditingJob] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = () => {
    axios.get('http://localhost:8080/api/jobs')
      .then(res => setJobs(res.data))
      .catch(err => console.error('Error fetching jobs:', err));
  };

  const handleSearch = () => {
    if (searchTerm.trim() === '') {
      fetchJobs();
    } else {
      axios.get(`http://localhost:8080/api/jobs/search?keyword=${searchTerm}`)
        .then(res => setJobs(res.data))
        .catch(err => console.error('Error searching jobs:', err));
    }
  };

  const handleEdit = (job) => {
    setEditingJob(job); // Open modal with selected job
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      axios.delete(`http://localhost:8080/api/jobs/${id}`)
        .then(() => {
          setJobs(prev => prev.filter(job => job.postId !== id));
          alert('Job deleted successfully!');
        })
        .catch(err => {
          console.error('Error deleting job:', err);
          alert('Failed to delete job.');
        });
    }
  };

  return (
    <section>
      <h2>Available Jobs</h2>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by profile or tech"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {jobs.length === 0 ? (
        <p>No jobs found.</p>
      ) : (
        <div className="job-grid">
          {jobs.map(job => (
            <div className="job-card" key={job.postId}>
              <h3>{job.postProfile}</h3>
              <p>{job.postDesc}</p>
              <p><strong>Experience:</strong> {job.reqExperience} years</p>
              <p><strong>Tech Stack:</strong> {job.postTechStack.join(', ')}</p>
              <div className="job-actions">
                <button onClick={() => handleEdit(job)}>Edit</button>
                <button onClick={() => handleDelete(job.postId)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editingJob && (
        <EditJobForm
          job={editingJob}
          onClose={() => setEditingJob(null)}
          onUpdate={fetchJobs}
        />
      )}
    </section>
  );
};

export default JobList;
