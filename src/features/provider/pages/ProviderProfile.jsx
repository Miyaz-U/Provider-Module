// src/features/provider/pages/ProviderProfile.jsx

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchProviderProfile, saveProviderProfile, fetchProviderReviews, fetchProviderServices, fetchProviderBookings } from "../providerSlice";
import ReviewsList from "../components/ReviewsList";
import Skeleton from "../components/Skeleton";
import "./ProviderProfile.css";

const MailIcon = () => <span className="icon-emoji">📧</span>;

const PhoneIcon = () => <span className="icon-emoji">📞</span>;

const TagIcon = () => <span className="icon-emoji">🏷️</span>;

const StarIcon = () => <span className="icon-emoji">⭐</span>;

const EditIcon = () => <span className="icon-emoji">✏️</span>;

const CheckCircleIcon = () => <span className="icon-emoji">✅</span>;

const WalletIcon = () => <span className="icon-emoji">💰</span>;

const UsersIcon = () => <span className="icon-emoji">👥</span>;

function ProviderProfile() {
  const dispatch = useDispatch();
  const { profile, reviews, services, bookings, loading, error } = useSelector(
    (state) => state.provider
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "",
    bio: ""
  });

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    dispatch(fetchProviderProfile());
    dispatch(fetchProviderReviews());
    dispatch(fetchProviderServices());
    dispatch(fetchProviderBookings());
  }, [dispatch]);

  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        category: profile.category,
        bio: profile.bio
      });
    }
  }, [profile]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    dispatch(saveProviderProfile(formData));
    setIsEditing(false);
  };

  if (loading && !profile) {
    return (
      <div className="provider-profile">
        <div className="page-header">
          <h1>My Profile</h1>
          <p className="page-subtitle">Manage your public profile and view customer feedback.</p>
        </div>

        <div className="profile-grid">
          {/* Profile card skeleton */}
          <div className="card profile-card">
            <div className="profile-avatar-block">
              <Skeleton width="72px" height="72px" circle style={{ margin: "0 auto 0.75rem" }} />
              <Skeleton width="150px" height="1.2rem" style={{ margin: "0 auto 0.6rem" }} />
              <Skeleton width="110px" height="1.2rem" radius="999px" style={{ margin: "0 auto" }} />
            </div>

            <Skeleton width="130px" height="1rem" style={{ margin: "0 auto 1.25rem" }} />

            <Skeleton width="85%" height="0.85rem" style={{ marginBottom: "0.7rem" }} />
            <Skeleton width="60%" height="0.85rem" style={{ marginBottom: "1.25rem" }} />

            <Skeleton width="100%" height="0.8rem" style={{ marginBottom: "0.5rem" }} />
            <Skeleton width="75%" height="0.8rem" style={{ marginBottom: "1.25rem" }} />

            <Skeleton height="38px" radius="10px" />
          </div>

          {/* Reviews card skeleton */}
          <div className="card reviews-card">
            <Skeleton width="150px" height="1.1rem" style={{ marginBottom: "1rem" }} />
            {[1, 2, 3].map((n) => (
              <div key={n} style={{ display: "flex", gap: "0.75rem", marginBottom: "1.25rem" }}>
                <Skeleton width="38px" height="38px" circle style={{ flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <Skeleton width="30%" height="0.9rem" />
                  <Skeleton width="20%" height="0.8rem" style={{ marginTop: "0.5rem" }} />
                  <Skeleton width="70%" height="0.8rem" style={{ marginTop: "0.5rem" }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance stats skeleton */}
        <div className="profile-stats-grid">
          {[1, 2, 3].map((n) => (
            <div key={n} className="card perf-stat-card">
              <Skeleton width="48px" height="48px" radius="10px" />
              <div style={{ flex: 1 }}>
                <Skeleton width="60%" height="0.85rem" />
                <Skeleton width="40%" height="1.4rem" style={{ marginTop: "0.5rem" }} />
              </div>
            </div>
          ))}
        </div>

        {/* Services summary skeleton */}
        <div className="card services-summary-card">
          <Skeleton width="120px" height="1.1rem" style={{ marginBottom: "1rem" }} />
          {[1, 2, 3].map((n) => (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
              <Skeleton width="34px" height="34px" radius="10px" style={{ flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <Skeleton width="30%" height="0.9rem" />
                <Skeleton width="15%" height="0.75rem" style={{ marginTop: "0.4rem" }} />
              </div>
              <Skeleton width="60px" height="1.2rem" radius="999px" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return <p className="profile-message profile-error">Error: {error}</p>;
  }

  const initial = profile ? profile.name.charAt(0).toUpperCase() : "?";

  // Performance stats derived from existing bookings/services state
  const completedBookings = bookings.filter((b) => b.status === "completed");
  const totalEarnings = completedBookings.reduce((sum, booking) => {
    const service = services.find((s) => s.id === booking.serviceId);
    return sum + (service ? service.price : 0);
  }, 0);
  const uniqueCustomers = new Set(bookings.map((b) => b.customerName)).size;

  const performanceStats = [
    { 
      label: "Completed Bookings", 
      value: completedBookings.length, 
      icon: <CheckCircleIcon />, 
      tone: "success" 
    },
    { 
      label: "Total Earnings", 
      value: `₹${totalEarnings}`, 
      icon: <WalletIcon />, 
      tone: "primary" 
    },
    { 
      label: "Customers Served", 
      value: uniqueCustomers, 
      icon: <UsersIcon />, 
      tone: "info" 
    }
  ];

  return (
    <div className="provider-profile">
      <div className="page-header">
        <h1>My Profile</h1>
        <p className="page-subtitle">Manage your public profile and view customer feedback.</p>
      </div>

      <div className="profile-grid">
        {/* Left: Profile card */}
        <div className="card profile-card">
          {!isEditing ? (
            <>
              <div className="profile-avatar-block">
                <div className="profile-avatar">{initial}</div>
                <h2 className="profile-name">{profile?.name}</h2>
                <span className="profile-category-badge">
                  <TagIcon /> {profile?.category}
                </span>
              </div>

              <div className="profile-rating-row">
                <StarIcon />
                <span className="profile-rating-value">{profile?.rating}</span>
                <span className="profile-rating-count">({profile?.totalReviews} reviews)</span>
              </div>

              <div className="profile-detail-list">
                <p className="profile-detail"><MailIcon /> {profile?.email}</p>
                <p className="profile-detail"><PhoneIcon /> {profile?.phone}</p>
              </div>

              {profile?.bio && (
                <p className="profile-bio">{profile.bio}</p>
              )}

              <button className="btn btn-edit-profile" onClick={() => setIsEditing(true)}>
                <EditIcon /> Edit Profile
              </button>
            </>
          ) : (
            <form className="profile-form" onSubmit={handleSave}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange}/>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange}/>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input type="text" id="phone" name="phone" value={formData.phone} onChange={handleChange}/>
              </div>

              <div className="form-group">
                <label htmlFor="category">Category</label>
                <input type="text" id="category" name="category" value={formData.category} onChange={handleChange}/>
              </div>

              <div className="form-group">
                <label htmlFor="bio">Bio</label>
                <textarea id="bio" name="bio" rows="3" value={formData.bio} onChange={handleChange}/>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-save-profile">
                  Save Changes
                </button>
                <button type="button" className="btn btn-cancel-profile" onClick={() => setIsEditing(false)}>
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right: Reviews card */}
        <div className="card reviews-card">
          <h2 className="section-title">Customer Reviews</h2>
          <ReviewsList reviews={reviews} />
        </div>
      </div>

      {/* Performance Stats */}
      <div className="profile-stats-grid">
        {performanceStats.map((stat) => (
          <div key={stat.label} className="card perf-stat-card">
            <div className={`perf-stat-icon perf-stat-icon-${stat.tone}`}>{stat.icon}</div>
            <div>
              <p className="perf-stat-label">{stat.label}</p>
              <p className="perf-stat-value">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Services Summary */}
      <div className="card services-summary-card">
        <div className="section-header">
          <h2 className="section-title">My Services</h2>
          <Link to="/services" className="section-link">Manage →</Link>
        </div>

        {services.length === 0 ? (
          <p className="empty-text">No services added yet.</p>
        ) : (
          <div className="services-summary-list">
            {services.map((service) => (
              <div key={service.id} className="services-summary-item">
                <div className="services-summary-label">
                  <span className="services-summary-icon"><TagIcon /></span>
                  <div>
                    <p className="services-summary-title">{service.title}</p>
                    <p className="services-summary-meta">{service.category}</p>
                  </div>
                </div>
                <div className="services-summary-right">
                  <span className={`status-pill status-pill-${service.status}`}>
                    {service.status}
                  </span>
                  <span className="services-summary-price">₹{service.price}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProviderProfile;