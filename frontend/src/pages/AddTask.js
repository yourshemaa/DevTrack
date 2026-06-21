import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTask } from '../api/taskApi';
import './TaskForm.css';

function AddTask() {
  const [form, setForm] = useState({ title: '', description: '', status: 'TODO' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) { setError('Title is required.'); return; }
    createTask(form)
      .then(() => navigate('/'))
      .catch(() => setError('Failed to create task.'));
  };

  return (
    <div className="form-container">
      <h2>Add New Task</h2>
      {error && <p className="form-error">{error}</p>}
      <form onSubmit={handleSubmit} className="task-form">
        <label>Title *</label>
        <input name="title" value={form.title} onChange={handleChange} placeholder="Task title" />

        <label>Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Task description" rows={4} />

        <label>Status</label>
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="TODO">TODO</option>
          <option value="IN PROGRESS">IN PROGRESS</option>
          <option value="DONE">DONE</option>
        </select>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">Create Task</button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default AddTask;
