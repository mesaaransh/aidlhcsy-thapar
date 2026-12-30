import "./Header.css"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCaretDown, faBars, faTimes, faCalendarDays } from "@fortawesome/free-solid-svg-icons";
import { useState, useEffect } from "react";

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = location.pathname === "/";

  const scrollToDates = () => {
    const doScroll = () => {
      const el = document.getElementById('dates');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    if (isHome) {
      doScroll();
    } else {
      navigate('/');
      setTimeout(doScroll, 350);
    }
  };

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Detect scroll for navbar bg change
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled || !isHome ? 'navbar-solid' : 'navbar-transparent'}`}>
      <div className="navbarInner">
        <Link to="/" className="navBrand">
          <img src="/aidl-logo-nav.png" alt="AIDL-HCSY Logo" className="navLogo" />
        </Link>

        <div className="navMobileActions">
          <button
            className="datesBtn"
            onClick={scrollToDates}
            aria-label="Jump to Important Dates"
          >
            <FontAwesomeIcon icon={faCalendarDays} />
            <span>Dates</span>
          </button>

          <button
            className="hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <FontAwesomeIcon icon={mobileOpen ? faTimes : faBars} />
          </button>
        </div>

        <ul className={`navLinks ${mobileOpen ? 'navOpen' : ''}`}>
          <li><Link to='/'>Home</Link></li>

          <li className="dropdown">
            <span>About Us <FontAwesomeIcon icon={faCaretDown} /></span>
            <ul className="dropdown-menu">
              <li><Link to="/about-thapar">About TIET</Link></li>
              <li><Link to="/about-patiala">About Patiala</Link></li>
            </ul>
          </li>

          {/* <li className="dropdown">
            <span>Committee <FontAwesomeIcon icon={faCaretDown} /></span>
            <ul className="dropdown-menu">
              <li><Link to="/OrgCommittee">Organizing Committee</Link></li>
              <li><Link to="/SupCommittee">Supporting Committee</Link></li>
              <li><Link to="/tpc">Technical Program Committee</Link></li>
              <li><Link to="/SOCommittee">Section Oversight Committee</Link></li>
            </ul>
          </li> */}

          <li><Link to='/authors'>Author's Area</Link></li>

          <li><Link to='/registration'>Registration</Link></li>
          <li><Link to='/venue'>Venue</Link></li>
            <li className="dropdown">
            <span>Committee <FontAwesomeIcon icon={faCaretDown} /></span>
            <ul className="dropdown-menu">
              <li><Link to="/OrgCommittee">Organizing Committee</Link></li>
              <li><Link to="/SupCommittee">Supporting Committee</Link></li>
              <li><Link to="/tpc">Technical Program Committee</Link></li>
              <li><Link to="/SOCommittee">Section Oversight Committee</Link></li>
            </ul>
          </li>
        </ul>
      </div>
    </nav>
  );
}
