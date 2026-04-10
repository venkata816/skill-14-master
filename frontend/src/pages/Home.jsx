import { Link } from 'react-router-dom';

function Home() {
  const username = localStorage.getItem('username');

  return (
    <div className="page-wrapper">
      <div className="home-hero">
        <div className="home-hero-icon">🏠</div>
        <h1>Welcome back, <span className="highlight">{username}</span>!</h1>
        <p className="home-subtitle">
          You are successfully logged in. Your session is active and secure.
        </p>

        <div className="home-cards">
          <div className="info-card">
            <div className="info-card-icon">👤</div>
            <h3>Your Profile</h3>
            <p>View and manage your complete account details.</p>
            <Link to="/profile" className="btn-secondary">View Profile</Link>
          </div>

          <div className="info-card">
            <div className="info-card-icon">🔒</div>
            <h3>Secure Session</h3>
            <p>Your authentication session is stored safely in local storage.</p>
          </div>

          <div className="info-card">
            <div className="info-card-icon">⚡</div>
            <h3>Fast & Reliable</h3>
            <p>Backed by a Spring Boot API with H2 in-memory database.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
