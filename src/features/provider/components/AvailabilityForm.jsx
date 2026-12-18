import { useState } from "react";
import "./AvailabilityForm.css";

const CheckIcon = () => <span className="icon-emoji">✅</span>;

const PlusIcon = () => <span className="icon-emoji">➕</span>;

const XIcon = () => <span className="icon-emoji">❌</span>;

const AlertIcon = () => <span className="icon-emoji">⚠️</span>;

let slotIdCounter = 0;
function nextSlotId() {
  slotIdCounter += 1;
  return `slot_${slotIdCounter}`;
}

// Converts a 24-hour "HH:MM" (from <input type="time">) into a
// display string like "9:00 AM" (matching the existing mock data format).
function to12Hour(time24) {
  if (!time24) return "";
  const [hourStr, minuteStr] = time24.split(":");
  let hour = parseInt(hourStr, 10);
  const period = hour >= 12 ? "PM" : "AM";
  hour = hour % 12;
  if (hour === 0) hour = 12;
  return `${hour}:${minuteStr} ${period}`;
}

// Converts a display string like "9:00 AM" back into 24-hour "HH:MM"
// so it can pre-fill an <input type="time">.
function to24Hour(time12) {
  if (!time12) return "";
  const match = time12.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return "";
  let [, hourStr, minuteStr, period] = match;
  let hour = parseInt(hourStr, 10);
  if (period.toUpperCase() === "PM" && hour !== 12) hour += 12;
  if (period.toUpperCase() === "AM" && hour === 12) hour = 0;
  return `${String(hour).padStart(2, "0")}:${minuteStr}`;
}

// Parses "9:00 AM - 12:00 PM" into { start: "09:00", end: "12:00" }
function parseSlotString(slotString) {
  const [startPart, endPart] = slotString.split(" - ");
  return {
    id: nextSlotId(),
    start: to24Hour(startPart),
    end: to24Hour(endPart),
  };
}

function AvailabilityForm({ dayData, onSave }) {
  const [isAvailable, setIsAvailable] = useState(dayData.isAvailable);
  const [slots, setSlots] = useState(
    dayData.slots.length > 0
      ? dayData.slots.map(parseSlotString)
      : [{ id: nextSlotId(), start: "", end: "" }]
  );
  const [justSaved, setJustSaved] = useState(false);
  const [error, setError] = useState("");

  const handleToggle = () => {
    setIsAvailable((prev) => !prev);
    setError("");
    setJustSaved(false);
  };

  const handleSlotChange = (slotId, field, value) => {
    setSlots((prev) =>
      prev.map((slot) => (slot.id === slotId ? { ...slot, [field]: value } : slot))
    );
    setError("");
    setJustSaved(false);
  };

  const handleAddSlot = () => {
    setSlots((prev) => [...prev, { id: nextSlotId(), start: "", end: "" }]);
    setError("");
    setJustSaved(false);
  };

  const handleRemoveSlot = (slotId) => {
    setSlots((prev) => prev.filter((slot) => slot.id !== slotId));
    setError("");
    setJustSaved(false);
  };

  const handleSave = () => {
    if (!isAvailable) {
      onSave(dayData.day, { isAvailable: false, slots: [] });
      setJustSaved(true);
      setError("");
      return;
    }

    // Every visible slot row must have both a start and end time.
    // A row left completely blank (e.g. just added and not filled in
    // yet) blocks save too -- it must be filled in or removed with ✕.
    const hasIncompleteSlot = slots.some((slot) => !slot.start || !slot.end);

    if (hasIncompleteSlot) {
      setError("Please fill in both start and end time for every slot, or remove empty slots before saving.");
      return;
    }

    const completeSlots = slots;

    if (completeSlots.length === 0) {
      setError("Add at least one time slot, or turn availability off for this day.");
      return;
    }

    // Check start time is before end time for every slot.
    const hasInvalidRange = completeSlots.some((slot) => slot.start >= slot.end);
    if (hasInvalidRange) {
      setError("Start time must be earlier than end time in every slot.");
      return;
    }

    const formattedSlots = completeSlots.map(
      (slot) => `${to12Hour(slot.start)} - ${to12Hour(slot.end)}`
    );

    onSave(dayData.day, {
      isAvailable: true,
      slots: formattedSlots
    });

    setError("");
    setJustSaved(true);
  };

  return (
    <div className={`card availability-row ${isAvailable ? "availability-row-on" : "availability-row-off"}`}>
      <div className="availability-row-header">
        <label className="availability-toggle">
          <input type="checkbox" checked={isAvailable} onChange={handleToggle}/>
          <span className="toggle-track">
            <span className="toggle-thumb" />
          </span>
        </label>

        <span className="availability-day-name">{dayData.day}</span>

        <button className={`btn btn-save-day ${justSaved ? "btn-save-day-success" : ""}`} onClick={handleSave}>
          {justSaved ? <><CheckIcon /> Saved</> : "Save"}
        </button>
      </div>

      {isAvailable && (
        <div className="slots-editor">
          {slots.map((slot) => (
            <div key={slot.id} className="slot-row">
              <input type="time" className="slot-time-input" value={slot.start} onChange={(e) => handleSlotChange(slot.id, "start", e.target.value)}/>
              <span className="slot-separator">to</span>
              <input type="time" className="slot-time-input" value={slot.end} onChange={(e) => handleSlotChange(slot.id, "end", e.target.value)}/>
              <button type="button" className="btn-remove-slot" onClick={() => handleRemoveSlot(slot.id)} title="Remove this slot">
                <XIcon />
              </button>
            </div>
          ))}

          <button type="button" className="btn-add-slot" onClick={handleAddSlot}>
            <PlusIcon /> Add time slot
          </button>
        </div>
      )}

      {error && (
        <p className="availability-error-text">
          <AlertIcon /> {error}
        </p>
      )}
    </div>
  );
}

export default AvailabilityForm;