import './HeaderStyle.css';
import logo from './areez-logo.png';

export default function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <img src={logo} alt="Areez Logo" className="header-logo" />
      </div>
    </header>
  );
}
