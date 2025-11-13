import React from "react";
import { Link } from "react-router-dom";

// Common component for sending mail links
const MailTo = ({
  mail,
  label = "",
  className = "underline text-colorDarkBlue font-bold",
}) => {
  return (
    <Link
      to="#"
      onClick={(e) => {
        window.location = `mailto:${mail}`;
        e.preventDefault();
      }}
      className={className}
    >
      {label || mail}
    </Link>
  );
};

export default MailTo;
