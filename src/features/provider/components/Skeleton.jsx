// src/features/provider/components/Skeleton.jsx

import "./Skeleton.css";

// A single grey "placeholder" block with a shimmer animation.
// Combine several of these to mimic the layout of a page while it loads.
function Skeleton({ width = "100%", height = "1rem", radius, circle = false, style }) {
  return (
    <div className="skeleton" style={{ width, height, borderRadius: circle ? "50%" : radius, ...style }} />
  );
}

export default Skeleton;