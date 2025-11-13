import React from "react";
import { tailwindClass } from "./tailwindClasses";

// Function to get the color of the streak based on the value
const GetStreakColor = (colour, showValue = false, value) => {
  let color = colour?.toLowerCase(); // Convert color to lowercase
  if (colour || value > 0) {
    if (color == "red") {
      return (
        <div className={tailwindClass.status_text_div}>
          <span className={tailwindClass.status_bg_red}></span>
          {showValue && value > 0 && (
            <span className={tailwindClass.status_text_red}>{value}</span>
          )}
        </div>
      );
    } else if (color == "green") {
      return (
        <div className={tailwindClass.status_text_div}>
          <span className={tailwindClass.status_bg_green}></span>
          {showValue && value > 0 && (
            <span className={tailwindClass.status_text_green}>{value}</span>
          )}
        </div>
      );
    } else {
      return (
        <div className={tailwindClass.status_text_div}>
          {color ? (
            <span className={tailwindClass.status_bg_yellow}></span>
          ) : (
            ""
          )}
          {showValue && value > 0 && (
            <span className={tailwindClass.status_text_yellow}>{value}</span>
          )}
        </div>
      );
    }
  } else {
    return <span className="text-colorDarkGrey">-</span>;
  }
};

export default GetStreakColor;
