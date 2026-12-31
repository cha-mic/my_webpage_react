import logo from '../figs/haguruma_gear4_yellow.webp';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <img src={logo} className="header-logo" alt="logo (gear)" />
      <div className="logo">
        <h1>Michihisa Ohara</h1>
        Welcome to my webpage
      </div>
      <img src={logo} className="header-logo" alt="logo (gear)" />
    </header>
  );
}
