// src/features/provider/pages/ProviderServices.jsx

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchProviderServices, removeService } from "../providerSlice";
import Skeleton from "../components/Skeleton";
import "./ProviderServices.css";

const ITEMS_PER_PAGE = 6;

const PlusIcon = () => <span className="icon-emoji">➕</span>;

const EditIcon = () => <span className="icon-emoji">✏️</span>;

const TrashIcon = () => <span className="icon-emoji">🗑️</span>;

const ClockIcon = () => <span className="icon-emoji">🕒</span>;

const TagIcon = () => <span className="icon-emoji">🏷️</span>;

function ProviderServices() {
  const dispatch = useDispatch();
  const { services, loading, error } = useSelector((state) => state.provider);

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(fetchProviderServices());
  }, [dispatch]);

  // If services shrink (e.g. after a delete) and the current page no
  // longer has any items, step back to a valid page.
  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(services.length / ITEMS_PER_PAGE));
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [services.length, currentPage]);

  const handleDelete = (serviceId) => {
    const confirmed = window.confirm("Are you sure you want to delete this service?");
    if (confirmed) {
      dispatch(removeService(serviceId));
    }
  };

  if (loading) {
    return (
      <div className="provider-services">
        <div className="page-header services-header">
          <div>
            <h1>My Services</h1>
            <p className="page-subtitle">Manage the services you offer to customers.</p>
          </div>
          <Link to="/services/add" className="btn btn-add">
            <PlusIcon /> Add Service
          </Link>
        </div>

        <div className="services-grid">
          {[1, 2, 3].map((n) => (
            <div key={n} className="card service-card">
              <Skeleton height="140px" radius="0" />

              <div className="service-card-body">
                <div className="service-card-top">
                  <Skeleton width="40px" height="40px" radius="10px" />
                  <Skeleton width="60px" height="1.2rem" radius="999px" />
                </div>

                <Skeleton width="65%" height="1.1rem" style={{ marginBottom: "0.6rem" }} />
                <Skeleton width="100%" height="0.8rem" style={{ marginBottom: "0.4rem" }} />
                <Skeleton width="80%" height="0.8rem" style={{ marginBottom: "1rem" }} />

                <div className="service-meta">
                  <Skeleton width="90px" height="1.1rem" radius="999px" />
                  <Skeleton width="60px" height="0.9rem" />
                </div>

                <div className="service-card-bottom">
                  <Skeleton width="70px" height="1.4rem" />
                  <div className="service-actions">
                    <Skeleton width="96px" height="30px" radius="10px" />
                    <Skeleton width="96px" height="30px" radius="10px" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return <p className="services-message services-error">Error: {error}</p>;
  }

  const totalPages = Math.max(1, Math.ceil(services.length / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedServices = services.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="provider-services">
      <div className="page-header services-header">
        <div>
          <h1>My Services</h1>
          <p className="page-subtitle">Manage the services you offer to customers.</p>
        </div>
        <Link to="/services/add" className="btn btn-add">
          <PlusIcon /> Add Service
        </Link>
      </div>

      {services.length === 0 ? (
        <p className="services-message">No services added yet.</p>
      ) : (
        <>
          <div className="services-grid">
            {paginatedServices.map((service) => (
              <div key={service.id} className="card service-card">
                <img src={service.image} alt={service.title} className="service-image"/>

                <div className="service-card-body">
                  <div className="service-card-top">
                    <div className="service-icon"><TagIcon /></div>
                    <span className={`status-pill status-pill-${service.status}`}>
                      {service.status}
                    </span>
                  </div>

                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>

                  <div className="service-meta">
                    <span className="service-category">{service.category}</span>
                    <span className="service-duration"><ClockIcon /> {service.duration}</span>
                  </div>

                  <div className="service-card-bottom">
                    <span className="service-price">₹{service.price}</span>
                    <div className="service-actions">
                      <Link to={`/services/edit/${service.id}`} className="btn btn-edit">
                        <EditIcon /> Edit
                      </Link>
                      <button className="btn btn-delete" onClick={() => handleDelete(service.id)}>
                        <TrashIcon /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button className="btn btn-page-nav" onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>
                ← Prev
              </button>

              <div className="pagination-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button key={page} className={`page-number ${page === currentPage ? "page-number-active" : ""}`} onClick={() => goToPage(page)}>
                    {page}
                  </button>
                ))}
              </div>

              <button className="btn btn-page-nav" onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default ProviderServices;