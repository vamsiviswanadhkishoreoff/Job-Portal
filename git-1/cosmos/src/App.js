import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import JobList from './components/JobList';
import AddJobForm from './components/AddJobForm';
import EditJobForm from './components/EditJobForm';
import './App.css'; // Make sure this exists

function App() {
  return (
    <Router>
      <Header />
      <nav className="nav-bar">
        <Link to="/">Home</Link>
        <Link to="/add">Add Job</Link>
      </nav>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<JobList />} />
          <Route path="/add" element={<AddJobForm />} />
          <Route path="/edit/:id" element={<EditJobForm />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
