import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProviderBookings, changeBookingStatus } from "../providerSlice";
import BookingRequest from "../components/BookingRequest";
import Skeleton from "../components/Skeleton";
import "./ProviderBookings.css";

const ITEMS_PER_PAGE = 5;

function ProviderBookings() {
  const dispatch = useDispatch();
  const { bookings, loading, error } = useSelector((state) => state.provider);

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(fetchProviderBookings());
  }, [dispatch]);

  // If bookings shrink (e.g. after filtering in the future) and the
  // current page no longer has any items, step back to a valid page.
  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(bookings.length / ITEMS_PER_PAGE));
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [bookings.length, currentPage]);

  const handleAccept = (bookingId) => {
    dispatch(changeBookingStatus({ bookingId, newStatus: "accepted" }));
  };

  const handleReject = (bookingId) => {
    dispatch(changeBookingStatus({ bookingId, newStatus: "rejected" }));
  };

  const handleComplete = (bookingId) => {
    dispatch(changeBookingStatus({ bookingId, newStatus: "completed" }));
  };

  if (loading) {
    return (
      <div className="provider-bookings">
        <div className="page-header">
          <h1>Incoming Bookings</h1>
          <p className="page-subtitle">Manage your booking requests from customers.</p>
        </div>

        <div className="bookings-list">
          {[1, 2, 3].map((n) => (
            <div key={n} className="card booking-card">
              <div className="booking-card-left">
                <Skeleton width="44px" height="44px" circle />
                <div className="booking-info" style={{ width: "280px" }}>
                  <Skeleton width="50%" height="1rem" />
                  <Skeleton width="40%" height="0.8rem" style={{ marginTop: "0.7rem" }} />
                  <Skeleton width="70%" height="0.8rem" style={{ marginTop: "0.5rem" }} />
                  <Skeleton width="60%" height="0.8rem" style={{ marginTop: "0.5rem" }} />
                </div>
              </div>

              <div className="booking-actions">
                <Skeleton width="100px" height="34px" radius="10px" />
                <Skeleton width="100px" height="34px" radius="10px" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return <p className="bookings-message bookings-error">Error: {error}</p>;
  }

  const totalPages = Math.max(1, Math.ceil(bookings.length / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedBookings = bookings.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="provider-bookings">
      <div className="page-header">
        <h1>Incoming Bookings</h1>
        <p className="page-subtitle">Manage your booking requests from customers.</p>
      </div>

      {bookings.length === 0 ? (
        <p className="bookings-message">No bookings yet.</p>
      ) : (
        <>
          <div className="bookings-list">
            {paginatedBookings.map((booking) => (
              <BookingRequest key={booking.id} booking={booking} onAccept={handleAccept} onReject={handleReject} onComplete={handleComplete} />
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

export default ProviderBookings;