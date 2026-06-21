import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getTaskById, updateTask } from '../api/taskApi';
import './TaskForm.css';

function EditTask() {
  const { id } = useParams();
  const [form, setForm] = useState({ title: '', description: '', status: 'TODO' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getTaskById(id)
      .then((res) => setForm(res.data))
      .catch(() => setError('Failed to load task.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) { setError('Title is required.'); return; }
    updateTask(id, form)
      .then(() => navigate('/'))
      .catch(() => setError('Failed to update task.'));
  };

  if (loading) return <div className="center-msg">Loading...</div>;

  return (
    <div className="form-container">
      <h2>Edit Task</h2>
      {error && <p className="form-error">{error}</p>}
      <form onSubmit={handleSubmit} className="task-form">
        <label>Title *</label>
        <input name="title" value={form.title} onChange={handleChange} placeholder="Task title" />

        <label>Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} rows={4} />

        <label>Status</label>
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="TODO">TODO</option>
          <option value="IN PROGRESS">IN PROGRESS</option>
          <option value="DONE">DONE</option>
        </select>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">Update Task</button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default EditTask;
