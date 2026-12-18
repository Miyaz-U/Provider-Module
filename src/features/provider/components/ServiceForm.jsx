import { useState } from "react";
import "./ServiceForm.css";

const emptyService = {
  title: "",
  description: "",
  category: "",
  price: "",
  duration: "",
  status: "active",
  image: ""
};
const MAX_IMAGE_SIZE_MB = 2;

// Existing mock data stores duration as a display string like "3 hours".
// This pulls just the leading number back out so it can pre-fill a
// number input when editing an existing service.
function parseDurationHours(durationValue) {
  if (durationValue === undefined || durationValue === null || durationValue === "") {
    return "";
  }
  const match = String(durationValue).match(/[\d.]+/);
  return match ? match[0] : "";
}

// Appends "hour" / "hours" to a raw number, handling singular correctly
// (e.g. 1 -> "1 hour", 2 -> "2 hours", 1.5 -> "1.5 hours").
function formatDuration(numericValue) {
  if (numericValue === "" || numericValue === null || numericValue === undefined) {
    return "";
  }
  const num = Number(numericValue);
  return `${num} ${num === 1 ? "hour" : "hours"}`;
}

function ServiceForm({ initialData, onSubmit, submitLabel = "Save" }) {
  const [formData, setFormData] = useState({
    ...emptyService,
    ...initialData,
    duration: parseDurationHours(initialData?.duration),
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    e.target.value = ""; // lets the user pick the same file again later
    if (!file) return;
  
    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({ ...prev, image: "Please choose an image file." }));
      return;
    }
  
    if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        image: `Image must be smaller than ${MAX_IMAGE_SIZE_MB} MB.`,
      }));
      return;
    }
  
    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({ ...prev, image: reader.result }));
      setErrors((prev) => ({ ...prev, image: "" }));
    };
    reader.readAsDataURL(file);
  };
  
  const handleRemoveImage = () => {
    setFormData((prev) => ({ ...prev, image: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Service title is required.";
    if (!formData.category.trim()) newErrors.category = "Category is required.";
    if (!formData.price || Number(formData.price) <= 0) newErrors.price = "Enter a valid price.";
    if (!formData.duration || Number(formData.duration) <= 0) {
      newErrors.duration = "Enter a valid number of hours.";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit({
      ...formData,
      price: Number(formData.price),
      duration: formatDuration(formData.duration),
    });
  };

  return (
    <form className="card service-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-group span-2">
          <label htmlFor="title">Service Title *</label>
          <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} className={errors.title ? "input-error" : ""}/>
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>

        <div className="form-group span-2">
          <label htmlFor="description">Description</label>
          <textarea id="description" name="description" rows="4" value={formData.description} onChange={handleChange}/>
        </div>

        <div className="form-group span-2">
          <label htmlFor="image">Service Image</label>
          <input type="file" id="image" name="image" accept="image/*" onChange={handleImageChange} className={errors.image ? "input-error" : ""}/>
            {errors.image && <span className="field-error">{errors.image}</span>}
            
            {formData.image && (
              <>
                <img src={formData.image} alt="Service preview" className="image-preview" />
                <button type="button" className="btn btn-remove-image" onClick={handleRemoveImage}>
                  Remove image
                </button>
              </>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <input type="text" id="category" name="category" value={formData.category} onChange={handleChange} className={errors.category ? "input-error" : ""}/>
          {errors.category && <span className="field-error">{errors.category}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={formData.status} onChange={handleChange}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="price">Price (₹) *</label>
          <input type="number" id="price" name="price" min="0" value={formData.price} onChange={handleChange} className={errors.price ? "input-error" : ""}/>
          {errors.price && <span className="field-error">{errors.price}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="duration">Duration (hours) *</label>
          <div className="duration-input-wrap">
            <input type="number" id="duration" name="duration" min="0" step="0.5" placeholder="e.g. 2" value={formData.duration} onChange={handleChange} className={errors.duration ? "input-error" : ""}/>
            <span className="duration-suffix">hours</span>
          </div>
          {errors.duration && <span className="field-error">{errors.duration}</span>}
        </div>
      </div>

      <button type="submit" className="btn btn-submit-service">
        {submitLabel}
      </button>
    </form>
  );
}

export default ServiceForm;