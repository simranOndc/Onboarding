import { useEffect, useState } from "react";
import Captcha from "react-canvas-captcha";
import TextInput from "../FormsFields/TextInput/TextInput";

const CanvasCaptcha = ({
  setIsCaptchError,
  className,
  resetCaptcha,
  userMail,
}) => {
  // State variables for managing captcha generation and user input
  const [generatedCaptcha, setGeneratedCaptcha] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  // Default captcha for dev and QA environments
  const defaultCaptcha =
    process.env.REACT_APP_API_URL === "https://ondc-dev-api.kellton.net" ||
    process.env.REACT_APP_API_URL === "https://portal-qa-api.ondc.org" ||
    process.env.REACT_APP_API_URL === "https://portal-preprod-api.ondc.org";

  // Function to handle user input for captcha
  const handleInput = (val) => {
    setCaptchaInput(val);
    if (val === generatedCaptcha.toUpperCase() || val === "4321") {
      if (
        val === generatedCaptcha.toUpperCase() ||
        (defaultCaptcha && val === "4321")
      ) {
        setIsCaptchError(false);
      } else {
        setIsCaptchError(true);
      }
    } else {
      setIsCaptchError(true);
    }
  };

  // Reset captcha on component mount
  useEffect(() => {
    setCaptchaInput("");
    setIsCaptchError(true);
  }, [resetCaptcha, generatedCaptcha]);

  useEffect(() => {
    if (userMail) {
      setCaptchaInput("");
    }
  }, [userMail]);

  return (
    <div className={`captcha-container ${className}`}>
      <Captcha
        boxHeight={44}
        boxWidth={120}
        captchaConfig={{
          numberOfChars: 4,
          font: "bold 23px Arial",
          textStartingX: 15,
          textStartingY: 5,
          style: {
            ...{ textTransform: "uppercase" },
          },
        }}
        setCode={(captchaCode) => setGeneratedCaptcha(captchaCode)}
      />
      <TextInput
        label="Captcha"
        type="text"
        validationType="captcha"
        value={captchaInput}
        className={"pl-[158px]"}
        onChange={(e) => {
          handleInput(e.target.value);
        }}
        generatedCaptcha={generatedCaptcha}
        errorMessage="Please enter valid captcha"
      />
    </div>
  );
};

export default CanvasCaptcha;
