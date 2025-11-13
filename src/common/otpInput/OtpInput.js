import React, { useRef, useState } from "react";
import Timer from "../timer";
import { OtpInputBox } from "./styled";

const OtpInputs = (props) => {
  const {
    otp,
    setMobileOtpValue = () => {},
    setMailValue = () => {},
    resendOTP,
    className,
  } = props;
  // State variables for managing OTP input
  const [otpNumber, setOtpNumber] = useState(["", "", "", "", "", ""]);
  const [resetCounter, setResetCounter] = useState(1);
  const inputRefs = [
    useRef(),
    useRef(),
    useRef(),
    useRef(),
    useRef(),
    useRef(),
  ];
  // Function to handle pasting OTP from clipboard
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData("text/plain");
    const pastedValues = pastedText.split("").slice(0, 6);

    // Update the OTP array with the pasted values
    const updatedOTP = [...otpNumber];
    pastedValues.forEach((value, index) => {
      if (/^\d*$/.test(value)) {
        updatedOTP[index] = value;
      }
    });

    setOtpNumber(updatedOTP);
    if (otp === "emailOtp") {
      setMailValue(updatedOTP);
    } else {
      setMobileOtpValue(updatedOTP);
    }
    // Set focus on the last input field
    inputRefs[5].current.focus();
  };
  const inputfocus = (elmnt, index) => {
    let temp = [...otpNumber];
    const previousValue = temp[index];
    const value = elmnt.key;
    if (
      (isNaN(+value) && value !== "Backspace" && value !== "Delete") ||
      value == " "
    )
      return;
    if (value === "Backspace" || value === "Delete") {
      temp[index] = "";
    } else {
      temp[index] = value;
    }
    setOtpNumber(temp);
    if (otp === "emailOtp") {
      setMailValue(temp);
    } else {
      setMobileOtpValue(temp);
    }
    if (value === "Delete" || value === "Backspace") {
      const next = elmnt.target.tabIndex - 2;
      if (next > -1 && !previousValue) {
        elmnt.target.form.elements[next].focus();
      }
    } else {
      const next = elmnt.target.tabIndex;
      if (next < 6) {
        elmnt.target.form.elements[next].focus();
      }
    }
  };

  return (
    <OtpInputBox>
      <div>
        <form className="otpInput text-center flex justify-between gap-x-8p">
          {otpNumber.map((item, i) => (
            <input
              key={i}
              type="text"
              inputMode="numeric"
              maxLength={1}
              className={`otp-input text-center ${className}`}
              tabIndex={i + 1}
              pattern="[0-9]"
              onKeyUp={(e) => inputfocus(e, i)}
              autoFocus={i === 0 && true}
              autoComplete="off"
              value={item || ""}
              placeholder=" "
              onPaste={handlePaste}
              ref={inputRefs[i]}
            />
          ))}
        </form>
      </div>
      <div className="flex justify-end timerOtp">
        <span className="timer">
          <Timer
            submitMobileNumber={() => {
              resendOTP();
              setOtpNumber(["", "", "", "", "", ""]);
              setResetCounter((prv) => prv + 1);
            }}
            resetCounter={resetCounter}
            duration={60}
          />
        </span>
        <span className="resendOtp hidden" onClick={() => resendOTP()}>
          Resend OTP
        </span>
      </div>
    </OtpInputBox>
  );
};

export default OtpInputs;
