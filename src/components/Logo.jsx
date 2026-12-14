/**
 * FoodBridge Brand Logo Component
 * Supports:
 * - variant="icon": Square green stylized F + fork icon mark (/logo-icon.png)
 * - variant="full": Complete horizontal FoodBridge logo (/logo.png)
 */
function Logo({ size = 32, variant = "icon", className = "" }) {
  const isFull = variant === "full";

  return (
    <img
      src={isFull ? "/logo.png" : "/logo-icon.png"}
      alt="FoodBridge"
      className={className}
      style={{
        height: `${size}px`,
        width: isFull ? "auto" : `${size}px`,
        display: "block",
        objectFit: "contain",
      }}
    />
  );
}

export default Logo;
