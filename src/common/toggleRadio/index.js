import React from "react";
import "./style.css";

const ToggleRadio = ({ setIsToggle, isToggle, title, className = "" }) => {
  const clickHandler = () => {
    setIsToggle(!isToggle); // Set the toggle value
  };
  return (
    <div className={`flex items-center ${className}`}>
      <span className="text-[14px] font-bold text-[#838383]">{title}</span>
      <div className="card">
        <label className="cursor-pointer creative-checkbox green">
          <input
            className={isToggle ? "checked" : ""}
            type="checkbox"
            onClick={() => clickHandler()}
          />
          <i></i>
        </label>
      </div>
    </div>
  );
};

export default ToggleRadio;
