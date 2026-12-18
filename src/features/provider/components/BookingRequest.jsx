import "./BookingRequest.css";

const PhoneIcon = () => <span className="icon-emoji">📞</span>;
const LocationIcon = () => <span className="icon-emoji">📍</span>;
const CalendarIcon = () => <span className="icon-emoji">📅</span>;
const CheckIcon = () => <span className="icon-emoji">✅</span>;
const XIcon = () => <span className="icon-emoji">❌</span>;
const FlagIcon = () => <span className="icon-emoji">🚩</span>;

function BookingRequest({ booking, onAccept, onReject, onComplete }) {
  const initial = booking.customerName.charAt(0).toUpperCase();

  return (
    <div className={`card booking-card status-${booking.status}`}>
      <div className="booking-card-left">
        <div className="booking-avatar">{initial}</div>

        <div className="booking-info">
          <div className="booking-info-top">
            <h3>{booking.customerName}</h3>
            <span className={`status-pill status-pill-${booking.status}`}>{booking.status}</span>
          </div>

          <p className="booking-detail"><PhoneIcon /> {booking.customerPhone}</p>
          <p className="booking-detail"><LocationIcon /> {booking.address}</p>
          <p className="booking-detail">
            <CalendarIcon /> {booking.date} · {booking.timeSlot}
          </p>
        </div>
      </div>

      <div className="booking-actions">
        {booking.status === "pending" && (
          <>
            <button className="btn btn-accept" onClick={() => onAccept(booking.id)}>
              <CheckIcon /> Accept
            </button>
            <button className="btn btn-reject" onClick={() => onReject(booking.id)}>
              <XIcon /> Reject
            </button>
          </>
        )}

        {booking.status === "accepted" && (
          <button className="btn btn-complete" onClick={() => onComplete(booking.id)}>
            <FlagIcon /> Mark Completed
          </button>
        )}
      </div>
    </div>
  );
}

export default BookingRequest;