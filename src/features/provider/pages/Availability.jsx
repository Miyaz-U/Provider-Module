import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAvailability, saveAvailability } from "../providerSlice";
import AvailabilityForm from "../components/AvailabilityForm";
import Skeleton from "../components/Skeleton";
import "./Availability.css";

function Availability() {
  const dispatch = useDispatch();
  const { availability, loading, error } = useSelector((state) => state.provider);

  useEffect(() => {
    dispatch(fetchAvailability());
  }, [dispatch]);

  const handleSaveDay = (day, updatedFields) => {
    dispatch(saveAvailability({ day, updatedFields }));
  };

  if (loading) {
    return (
      <div className="provider-availability">
        <div className="page-header">
          <h1>My Availability</h1>
          <p className="page-subtitle">
            Toggle a day on/off and set your available time slots (comma-separated).
          </p>
        </div>

        <Skeleton height="42px" radius="10px" style={{ marginBottom: "1.25rem" }} />

        <div className="availability-list">
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            <div key={n} className="card availability-row">
              <div className="availability-row-header">
                <Skeleton width="42px" height="24px" radius="999px" />
                <Skeleton width="110px" height="1rem" style={{ flex: 1, maxWidth: "110px" }} />
                <Skeleton width="90px" height="34px" radius="10px" style={{ marginLeft: "auto" }} />
              </div>

              <div style={{ paddingLeft: "calc(42px + 1.25rem)" }}>
                <Skeleton width="260px" height="34px" radius="10px" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return <p className="availability-message availability-error">Error: {error}</p>;
  }

  const availableDaysCount = availability.filter((a) => a.isAvailable).length;

  return (
    <div className="provider-availability">
      <div className="page-header">
        <h1>My Availability</h1>
        <p className="page-subtitle">
          Toggle a day on/off and set your available time slots (comma-separated).
        </p>
      </div>

      <div className="availability-summary-banner card">
        You're currently available <strong>{availableDaysCount} of 7 days</strong> this week.
      </div>

      <div className="availability-list">
        {availability.map((dayData) => (
          <AvailabilityForm key={dayData.day} dayData={dayData} onSave={handleSaveDay}/>
        ))}
      </div>
    </div>
  );
}

export default Availability;