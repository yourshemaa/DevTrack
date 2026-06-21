import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTasks, deleteTask } from '../api/taskApi';
import './Dashboard.css';

const STATUS_COLORS = {
  TODO: '#6c757d',
  'IN PROGRESS': '#0d6efd',
  DONE: '#198754',
};

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTasks = () => {
    setLoading(true);
    getTasks()
      .then((res) => setTasks(res.data))
      .catch(() => setError('Failed to load tasks. Is the backend running?'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleDelete = (id) => {
    if (!window.confirm('Delete this task?')) return;
    deleteTask(id).then(fetchTasks).catch(() => setError('Delete failed.'));
  };

  const filtered = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="center-msg">Loading tasks...</div>;
  if (error) return <div className="center-msg error">{error}</div>;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>All Tasks <span className="badge">{filtered.length}</span></h2>
        <input
          className="search-input"
          placeholder="🔍 Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="no-tasks">No tasks found. <Link to="/add">Add one!</Link></p>
      ) : (
        <div className="task-grid">
          {filtered.map((task) => (
            <div className="task-card" key={task.id}>
              <div className="card-header">
                <span
                  className="status-badge"
                  style={{ background: STATUS_COLORS[task.status] || '#aaa' }}
                >
                  {task.status}
                </span>
              </div>
              <h3 className="task-title">{task.title}</h3>
              <p className="task-desc">{task.description || 'No description.'}</p>
              <div className="card-actions">
                <Link to={`/edit/${task.id}`} className="btn btn-edit">Edit</Link>
                <button className="btn btn-delete" onClick={() => handleDelete(task.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
