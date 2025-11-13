import React, { useState } from "react";
import CheckBoxOutline, { CheckBoxFilled } from "../../icons/CheckBox";
import InfoIcon from "../../icons/InfoIcon";
import CommonPopup from "../../popup";
import { CheckBox } from "./checkBoxStyle";

const CheckboxInput = (props) => {
  const {
    id, // optional - id should be unique
    name, // name of input field
    value, //optional
    label, // label to show on screen
    checked, // true | false
    onChange,
    disabled = false,
    className, // optional extra classname
    // error,
    // errorMessage,
    infoIcon,
    infoDescription,
    title,
    submitBtn,
  } = props;
  const [showInfo, setShowInfo] = useState(false);
  const showDescription = () => {
    setShowInfo(true);
  };
  return (
    <>
      <CheckBox className={className}>
        <input
          type="checkbox"
          id={id || name || ""}
          name={name}
          value={value || ""}
          checked={checked}
          onChange={onChange}
          disabled={disabled}
        />
        <label htmlFor={name}>
          <CheckBoxOutline />
          <CheckBoxFilled /> {label}
        </label>
        {infoIcon && infoDescription && (
          <span onClick={showDescription}>
            <InfoIcon
              width="20"
              height="20px"
              className="!h-[24px] cursor-pointer absolute right-[-27px]"
            />
          </span>
        )}
      </CheckBox>
      {showInfo && (
        <CommonPopup
          setShowInfo={setShowInfo}
          description={infoDescription}
          title={title}
          submitBtn={submitBtn}
        />
      )}
    </>
  );
};

export default CheckboxInput;
