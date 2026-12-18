import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { createService } from "../providerSlice";
import ServiceForm from "../components/ServiceForm";
import "./ServiceFormPage.css";

function AddService() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAddService = async (serviceData) => {
    await dispatch(createService(serviceData));
    navigate("/services");
  };

  return (
    <div className="service-form-page">
      <div className="page-header">
        <Link to="/services" className="back-link">← Back to Services</Link>
        <h1>Add New Service</h1>
        <p className="page-subtitle">Fill in the details of the service you'd like to offer.</p>
      </div>

      <ServiceForm onSubmit={handleAddService} submitLabel="Add Service" />
    </div>
  );
}

export default AddService;