const Loader = ({ className, size = 14, color = "white" }) => {
  return (
    <div
      className={`${className} animate-spin rounded-full border-2 border-t-transparent border-[${color}]`}
      style={{
        height: `${size || 17}px`,
        width: `${size || 17}px`,
        minHeight: `${size || 17}px`,
      }}
    ></div>
  );
};

export default Loader;
