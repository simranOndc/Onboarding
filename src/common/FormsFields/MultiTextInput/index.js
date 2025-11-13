import React, { useEffect, useState } from "react";
import { checkValidation } from "../../../utils/common";
import CloseIcon from "../../icons/CloseIcon";
import { InputBox } from "./styled";

const MultiTextInput = ({
  type = "text", //input type (text, number etc)
  label, //text display on screen
  name, // input attribute name
  placeholder,
  value,
  onChange,
  className, // pass any extra classname to add
  errorMessage, // error message to display on screen
  validationType, //validation type (email | name | mobile | gst | pan | alpha | number)
  disable,
  field = "",
  register,
  required,
  generatedCaptcha = "",
  onKeyDown = () => {},
  addTagData = [],
  tagDeleteHandler = () => {},
}) => {
  // State variables for managing form data and error handling
  const [validationError, setValidationError] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Function to check for errors in form fields
    setValidationError(
      checkValidation(validationType, value, generatedCaptcha)
    );
  }, [value, validationType]);
  return (
    <InputBox
      className={`${className} ${error && validationError && "ondc-error"} ${
        disable ? "disabled" : ""
      }`}
    >
      <div className="relative">
        <input
          name={name || ""}
          type={type}
          placeholder={placeholder || " "}
          value={value}
          onChange={onChange}
          autoComplete="off"
          onBlur={() => {
            setError(checkValidation(validationType, value, generatedCaptcha));
          }}
          onKeyDown={onKeyDown}
          {...(field ? { ...register(field) } : "")}
          disabled={disable ? "disabled" : ""}
        />
        {label && (
          <label htmlFor="name" className="font-[400]">
            {label}
            {required ? <sup className="ondc-required"> *</sup> : ""}
          </label>
        )}
      </div>
      <div className="flex flex-wrap pt-6p">
        {addTagData != "" &&
          addTagData.length > 0 &&
          addTagData.map((el, index) => {
            return (
              <span
                key={index}
                className="flex pl-4p py-2p rounded-[4px] text-sm mr-[5px] text-colorDarkBlue bg-bgDarkBlue/10"
              >
                {el}
                <span
                  className="ml-4p cursor-pointer"
                  onClick={() => tagDeleteHandler(el, index)}
                >
                  <CloseIcon width="18" height="18" />
                </span>
              </span>
            );
          })}
      </div>
      {error && validationError && (
        <div className="text-errorColor ondc-error-msg">
          {errorMessage || `Please enter valid info`}
        </div>
      )}
    </InputBox>
  );
};

export default MultiTextInput;
