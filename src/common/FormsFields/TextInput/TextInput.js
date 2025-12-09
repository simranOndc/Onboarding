import { useEffect, useState } from "react";
import { checkValidation, excludeSybmbols } from "../../../utils/common";
import EyeCross from "../../icons/EyeCross";
import EyeShow from "../../icons/EyeShow";
import TickIcon from "../../icons/TickIcon";
import { InputBox } from "./styled";

const TextInput = ({
  title = "",
  type, //input type (text, number etc)
  label, //text display on screen
  hideShowIcon = false, // show hide icon for password
  name, // input attribute name
  placeholder,
  value,
  onChange,
  className, // pass any extra classname to add
  errorMessage, // error message to display on screen
  validationType, //validation type (email | name | mobile | gst | pan | alpha | alphaWithSpace | number)
  disable,
  field = "",
  register,
  required,
  generatedCaptcha = "",
  onKeyDown = () => {},
  maxLength = 100,
  onBlur = () => {},
  onFocus = () => {},
  showError = false,
  showVerifyBtn = false,
  verified = false,
  verifySubmit = () => {},
  disableVerify = false,
  SHOW_PLACEHOLDER = true,
  autoComplete = true,
  allowSpecialCharacters = false, // Allow special characters in input
}) => {
  // State variables for managing form data and error handling
  const [inputType, setInputType] = useState(type || "text");
  const [validationError, setValidationError] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Function to check for errors in form fields
    if (showError) {
      setError(true);
      setValidationError(true);
    } else {
      setError(false);
      setValidationError(false);
    }
  }, [showError]);

  useEffect(() => {
    // Function to check for errors in form fields
    setValidationError(
      checkValidation(validationType, value, generatedCaptcha)
    );
  }, [value, validationType]);

  // Function to toggle password visibility
  const togglePassword = (e) => {
    if (
      inputType === "password" &&
      (e._reactName === "onTouchStart" || e._reactName === "onMouseDown")
    ) {
      setInputType("text");
    } else if (inputType === "text" && e._reactName === "onMouseUp") {
      setInputType("password");
    }
  };

  // Function to leave password area
  const leavePasswordArea = () => {
    if (type === "password" && inputType === "text") {
      setInputType("password");
    }
  };

  // Function to handle user input
  const onInputChange = (e) => {
    if (disable) return;
    if (
      allowSpecialCharacters ||
      type === "password" ||
      name === "public_key"
    ) {
      onChange(e);
    } else if (!isSymbolPresent(e.target.value)) {
      onChange(e);
    }
  };

  // Function to check for errors in form fields by checking for symbols
  const isSymbolPresent = (value) => {
    let symbolPresent = false;
    excludeSybmbols.forEach((symbol) => {
      if (value?.includes(symbol)) {
        symbolPresent = true;
      }
    });
    return symbolPresent;
  };
  return (
    <>
      <div
        className={`font-[400] top-label  ${
          !SHOW_PLACEHOLDER ? "block md:hidden" : "hidden"
        }`}
      >
        {label}
        {required ? <sup className="ondc-required text-[#e12e2e]"> *</sup> : ""}
      </div>
      <InputBox
        title={title}
        className={`${className} ${error && validationError && "ondc-error"} ${
          disable ? "disabled" : ""
        }`}
      >
        <div title={label} className="relative" onBlur={leavePasswordArea}>
          <input
            name={name || ""}
            type={inputType}
            placeholder={placeholder || " "}
            value={value}
            onChange={onInputChange}
            autoComplete={
              inputType === "password" && autoComplete === false
                ? "new-password"
                : "off"
            }
            maxLength={maxLength}
            onBlur={() => {
              onBlur();
              setError(
                checkValidation(validationType, value, generatedCaptcha)
              );
            }}
            onKeyDown={onKeyDown}
            onFocus={onFocus}
            {...(field ? { ...register(field) } : "")}
            disabled={disable ? "disabled" : ""}
          />
          {label && (
            <label
              htmlFor="name"
              className={`font-[400] flex ${
                SHOW_PLACEHOLDER ? "" : "hidden md:flex"
              }`}
            >
              <span className="lable-text"> {label}</span>
              {required ? (
                <sup className="ondc-required text-[#e12e2e]"> *</sup>
              ) : (
                ""
              )}
            </label>
          )}
          {hideShowIcon === false && type === "password" && value ? (
            <div
              onMouseDown={togglePassword}
              onMouseUp={togglePassword}
              onTouchStart={togglePassword}
              onTouchEnd={togglePassword}
            >
              {inputType === "password" ? (
                <span className="cursor-pointer absolute right-10p top-16p">
                  <EyeCross />
                </span>
              ) : (
                <span className="cursor-pointer absolute right-14p top-[11px]">
                  <EyeShow />
                </span>
              )}
            </div>
          ) : (
            ""
          )}
          {showVerifyBtn ? (
            <div
              className={`absolute right-14p top-[12px] capitalize text-xs font-bold ${
                disableVerify || error || validationError ? "disable" : ""
              }`}
              onClick={!verified && verifySubmit}
            >
              {verified ? (
                <span className="cursor-default flex items-center gap-4p  text-[#317021]">
                  Verified <TickIcon />
                </span>
              ) : (
                <span className="cursor-pointer text-colorDarkBlue">
                  Verify
                </span>
              )}
            </div>
          ) : (
            ""
          )}
        </div>
        {error && validationError && (
          <div className="text-errorColor ondc-error-msg">
            {errorMessage || `Please enter valid info`}
          </div>
        )}
      </InputBox>
    </>
  );
};

export default TextInput;
