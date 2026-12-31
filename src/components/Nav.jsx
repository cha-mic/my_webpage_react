import { Link } from 'react-router-dom';

import './Nav.css';

export default function Nav() {
  return (
    <div className="nav-bar">
      <nav className="nav">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/Research">Research</Link></li>
          <li><Link to="/Portfolio">Portfolio</Link></li>
          <li><Link to="/Contact">Contact</Link></li>
        </ul>
      </nav>
    </div>
  );
}
