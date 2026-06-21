import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">⚡ DevTrack</Link>
      <div className="navbar-links">
        <Link to="/">Dashboard</Link>
        <Link to="/add">+ Add Task</Link>
      </div>
    </nav>
  );
}

export default Navbar;
