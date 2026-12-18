import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchProviderProfile, fetchProviderServices, fetchProviderBookings, fetchAvailability } from "../providerSlice";
import Skeleton from "../components/Skeleton";
import "./ProviderDashboard.css";

// Small inline icons (no external library needed)
const ServiceIcon = () => <span className="icon-emoji">🧰</span>;

const ClockIcon = () => <span className="icon-emoji">🕒</span>;

const CheckIcon = () => <span className="icon-emoji">✅</span>;

const StarIcon = () => <span className="icon-emoji">⭐</span>;

const PlusIcon = () => <span className="icon-emoji">➕</span>;

const ListIcon = () => <span className="icon-emoji">📋</span>;

const CalendarIcon = () => <span className="icon-emoji">📅</span>;

const TagIcon = () => <span className="icon-emoji">🏷️</span>;

const STATUS_COLORS = {
  pending: "var(--color-warning)",
  accepted: "var(--color-info)",
  completed: "var(--color-success)",
  rejected: "var(--color-danger)"
};

function ProviderDashboard() {
  const dispatch = useDispatch();

  const { profile, services, bookings, availability, loading, error } = useSelector(
    (state) => state.provider
  );

  useEffect(() => {
    dispatch(fetchProviderProfile());
    dispatch(fetchProviderServices());
    dispatch(fetchProviderBookings());
    dispatch(fetchAvailability());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="provider-dashboard">
        <div className="dashboard-header">
          <Skeleton width="280px" height="1.8rem" />
          <Skeleton width="220px" height="1rem" style={{ marginTop: "0.6rem" }} />
        </div>

        <div className="stats-grid">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="card stat-card">
              <Skeleton width="48px" height="48px" radius="10px" />
              <div style={{ flex: 1 }}>
                <Skeleton width="60%" height="0.85rem" />
                <Skeleton width="35%" height="1.6rem" style={{ marginTop: "0.5rem" }} />
              </div>
            </div>
          ))}
        </div>

        <div className="card section-card">
          <Skeleton width="140px" height="1.1rem" />
          <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.9rem" }}>
            <Skeleton width="130px" height="38px" radius="10px" />
            <Skeleton width="130px" height="38px" radius="10px" />
            <Skeleton width="130px" height="38px" radius="10px" />
          </div>
        </div>

        <div className="dashboard-columns">
          {[1, 2].map((n) => (
            <div key={n} className="card section-card">
              <Skeleton width="160px" height="1.1rem" />
              {[1, 2, 3].map((row) => (
                <div key={row} style={{ marginTop: "1rem" }}>
                  <Skeleton width="55%" height="0.95rem" />
                  <Skeleton width="35%" height="0.75rem" style={{ marginTop: "0.4rem" }} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return <p className="dashboard-message dashboard-error">Error: {error}</p>;
  }

  const totalServices = services.length;
  const pendingBookings = bookings.filter((b) => b.status === "pending").length;
  const activeBookings = bookings.filter((b) => b.status === "accepted").length;
  const rating = profile ? profile.rating : "-";

  const stats = [
    { 
        label: "Total Services", 
        value: totalServices, 
        icon: <ServiceIcon />, 
        tone: "primary" 
    },
    { 
        label: "Pending Bookings", 
        value: pendingBookings, 
        icon: <ClockIcon />, 
        tone: "warning" 
    },
    { 
        label: "Active Bookings", 
        value: activeBookings, 
        icon: <CheckIcon />, 
        tone: "info" 
    },
    { 
        label: "Rating", 
        value: rating, 
        icon: <StarIcon />, 
        tone: "success" 
    }
  ];

  // Recent bookings: latest 4 by requestedOn date
  const recentBookings = [...bookings].sort((a, b) => new Date(b.requestedOn) - new Date(a.requestedOn)).slice(0, 4);

  // Status breakdown for the simple bar chart
  const statusCounts = ["pending", "accepted", "completed", "rejected"].map((status) => ({
    status,
    count: bookings.filter((b) => b.status === status).length,
  }));
  const maxCount = Math.max(...statusCounts.map((s) => s.count), 1);

  // Active services preview
  const activeServices = services.filter((s) => s.status === "active").slice(0, 4);

  // Availability summary
  const availableDaysCount = availability.filter((a) => a.isAvailable).length;

  return (
    <div className="provider-dashboard">
      <div className="dashboard-header">
        <h1>Welcome back, {profile ? profile.name.split(" ")[0] : "Provider"} 👋</h1>
        <p className="dashboard-subtitle">Here's a summary of your activity today.</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="card stat-card">
            <div className={`stat-icon stat-icon-${stat.tone}`}>{stat.icon}</div>
            <div>
              <p className="stat-label">{stat.label}</p>
              <p className="stat-value">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="card section-card">
        <h2 className="section-title">Quick Actions</h2>
        <div className="quick-actions">
          <Link to="/services/add" className="btn btn-quick btn-quick-primary">
            <PlusIcon /> Add Service
          </Link>
          <Link to="/bookings" className="btn btn-quick btn-quick-secondary">
            <ListIcon /> View Bookings
          </Link>
          <Link to="/availability" className="btn btn-quick btn-quick-secondary">
            <CalendarIcon /> Set Availability
          </Link>
        </div>
      </div>

      <div className="dashboard-columns">
        {/* Recent Bookings */}
        <div className="card section-card">
          <div className="section-header">
            <h2 className="section-title">Recent Bookings</h2>
            <Link to="/bookings" className="section-link">View all →</Link>
          </div>

          {recentBookings.length === 0 ? (
            <p className="empty-text">No bookings yet.</p>
          ) : (
            <div className="recent-list">
              {recentBookings.map((b) => (
                <div key={b.id} className="recent-item">
                  <div>
                    <p className="recent-name">{b.customerName}</p>
                    <p className="recent-meta">{b.date} · {b.timeSlot}</p>
                  </div>
                  <span className={`status-pill status-pill-${b.status}`}>{b.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bookings by Status chart */}
        <div className="card section-card">
          <h2 className="section-title">Bookings by Status</h2>
          <div className="bar-chart">
            {statusCounts.map(({ status, count }) => (
              <div key={status} className="bar-row">
                <span className="bar-label">{status}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${(count / maxCount) * 100}%`, background: STATUS_COLORS[status] }}/>
                </div>
                <span className="bar-count">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="dashboard-columns">
        {/* Active Services */}
        <div className="card section-card">
          <div className="section-header">
            <h2 className="section-title">Active Services</h2>
            <Link to="/services" className="section-link">View all →</Link>
          </div>

          {activeServices.length === 0 ? (
            <p className="empty-text">No active services yet.</p>
          ) : (
            <div className="recent-list">
              {activeServices.map((service) => (
                <div key={service.id} className="recent-item">
                  <div className="service-item-label">
                    <span className="service-item-icon"><TagIcon /></span>
                    <div>
                      <p className="recent-name">{service.title}</p>
                      <p className="recent-meta">{service.category} · {service.duration}</p>
                    </div>
                  </div>
                  <span className="recent-price">₹{service.price}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Availability Summary */}
        <div className="card section-card">
          <div className="section-header">
            <h2 className="section-title">This Week's Availability</h2>
            <Link to="/availability" className="section-link">Manage →</Link>
          </div>

          <p className="availability-summary-text">
            You're available <strong>{availableDaysCount} day{availableDaysCount !== 1 ? "s" : ""}</strong> this week.
          </p>

          <div className="availability-chip-row">
            {availability.map((day) => (
              <span key={day.day} className={`day-chip ${day.isAvailable ? "day-chip-on" : "day-chip-off"}`} title={day.isAvailable ? day.slots.join(", ") : "Not available"}>
                {day.day.slice(0, 3)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProviderDashboard;