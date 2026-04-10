import { useEffect, useState } from 'react';
import { getUserById } from '../api';

function Profile() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    getUserById(userId)
      .then((res) => {
        setUser(res.data);
      })
      .catch(() => {
        setError('Failed to load profile. Please try again.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-wrapper">
        <div className="alert alert-error" style={{ maxWidth: '500px', margin: '2rem auto' }}>
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="profile-card">
        <div className="profile-avatar">
          {user.fullName?.charAt(0).toUpperCase()}
        </div>
        <h1>{user.fullName}</h1>
        <p className="profile-username">@{user.username}</p>

        <div className="profile-details">
          <div className="profile-detail-row">
            <div className="detail-icon">📧</div>
            <div>
              <span className="detail-label">Email</span>
              <span className="detail-value">{user.email}</span>
            </div>
          </div>

          <div className="profile-detail-row">
            <div className="detail-icon">🆔</div>
            <div>
              <span className="detail-label">User ID</span>
              <span className="detail-value">#{user.id}</span>
            </div>
          </div>

          <div className="profile-detail-row">
            <div className="detail-icon">👤</div>
            <div>
              <span className="detail-label">Username</span>
              <span className="detail-value">{user.username}</span>
            </div>
          </div>
        </div>

        <div className="profile-badge">✅ Verified Account</div>
      </div>
    </div>
  );
}

export default Profile;
