import { useEffect, useState } from "react";
import { checkValidation } from "../../../utils/common";
import { TextAreaBox } from "./styled";

const TextArea = ({
  // type, //input type (text, number etc)
  label, //text display on screen
  name, // input attribute name
  id,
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
  maxLength = 2500,
  SHOW_PLACEHOLDER = true,
  bottomMessage = "",
}) => {
  // State variables for managing form data and error handling
  const [validationError, setValidationError] = useState(false);
  const [error, setError] = useState(false);

  // Function to check for errors in form fields
  useEffect(() => {
    setValidationError(
      checkValidation(validationType, value, generatedCaptcha)
    );
  }, [value, validationType]);

  // Function to handle user input
  const onInputChange = (e) => {
    if (disable) return;
    onChange(e);
  };

  return (
    <TextAreaBox
      className={`${className} ${error && validationError && "ondc-error"} ${
        disable ? "disabled" : ""
      }`}
    >
      <div
        htmlFor="name"
        className={`font-[400] top-label  ${
          !SHOW_PLACEHOLDER ? "flex items-center md:hidden" : "hidden"
        }`}
      >
        <span className="lable-text-">{label}</span>
        {required ? <sup className="ondc-required"> *</sup> : ""}
      </div>

      <div className="relative" title={label}>
        <textarea
          name={name || ""}
          id={id || ""}
          type="textarea"
          placeholder={placeholder || " "}
          value={value}
          onChange={onInputChange}
          autoComplete="off"
          maxLength={maxLength}
          onBlur={() => {
            setError(checkValidation(validationType, value, generatedCaptcha));
          }}
          onKeyDown={onKeyDown}
          {...(field ? { ...register(field) } : "")}
        ></textarea>
        {label && (
          <label
            htmlFor="name"
            className={`font-[400]   flex ${
              SHOW_PLACEHOLDER ? "" : "hidden  md:flex"
            }`}
          >
            <span className="lable-text"> {label}</span>
            {required ? <sup className="ondc-required"> *</sup> : ""}
          </label>
        )}
      </div>
      {error && validationError && (
        <div className="text-errorColor ondc-error-msg">
          {errorMessage || `Please enter valid info`}
        </div>
      )}
      {bottomMessage && (
        <div className="text-[#838383] text-right mt-[8px] text-[14px] leading-[20px]">
          {bottomMessage}
        </div>
      )}
    </TextAreaBox>
  );
};

export default TextArea;
