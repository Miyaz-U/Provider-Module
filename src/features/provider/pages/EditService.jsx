import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, Link } from "react-router-dom";
import { fetchProviderServices, editService } from "../providerSlice";
import ServiceForm from "../components/ServiceForm";
import Skeleton from "../components/Skeleton";
import "./ServiceFormPage.css";

function EditService() {
  const { serviceId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { services, loading } = useSelector((state) => state.provider);

  useEffect(() => {
    if (services.length === 0) {
      dispatch(fetchProviderServices());
    }
  }, [dispatch, services.length]);

  const service = services.find((s) => s.id === serviceId);

  const handleUpdateService = async (updatedFields) => {
    await dispatch(editService({ serviceId, updatedFields }));
    navigate("/services");
  };

  if (loading) {
    const fieldSkeleton = (labelWidth, inputHeight = "38px") => (
      <>
        <Skeleton width={labelWidth} height="0.85rem" style={{ marginBottom: "0.5rem" }} />
        <Skeleton height={inputHeight} radius="10px" />
      </>
    );

    return (
      <div className="service-form-page">
        <div className="page-header">
          <Link to="/services" className="back-link">← Back to Services</Link>
          <h1>Edit Service</h1>
          <Skeleton width="260px" height="1rem" style={{ marginTop: "0.5rem" }} />
        </div>

        <div className="card service-form">
          <div className="form-grid">
            <div className="form-group span-2">{fieldSkeleton("110px")}</div>
            <div className="form-group span-2">{fieldSkeleton("90px", "96px")}</div>
            <div className="form-group">{fieldSkeleton("80px")}</div>
            <div className="form-group">{fieldSkeleton("60px")}</div>
            <div className="form-group">{fieldSkeleton("90px")}</div>
            <div className="form-group">{fieldSkeleton("120px")}</div>
          </div>

          <Skeleton width="140px" height="40px" radius="10px" />
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="service-form-page">
        <div className="page-header">
          <Link to="/services" className="back-link">← Back to Services</Link>
          <h1>Service Not Found</h1>
          <p className="page-subtitle">The service you're trying to edit doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="service-form-page">
      <div className="page-header">
        <Link to="/services" className="back-link">← Back to Services</Link>
        <h1>Edit Service</h1>
        <p className="page-subtitle">Update the details for "{service.title}".</p>
      </div>

      <ServiceForm initialData={service} onSubmit={handleUpdateService} submitLabel="Update Service"/>
    </div>
  );
}

export default EditService;