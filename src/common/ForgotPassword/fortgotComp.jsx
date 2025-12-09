import { useEffect, useState } from "react";
import swal from "sweetalert";
import { apiCallPost } from "../../utils/api";
import { emailPattern, isEmpty } from "../../utils/common";
import { URLS } from "../../utils/endpoints";
import CanvasCaptcha from "../Captcha";
import TextInput from "../FormsFields/TextInput/TextInput";
import SlickSlider from "../login/slider";
import MailTo from "../mailTo";
import SubmitBtn from "../submitBtn";
import { tailwindClass } from "./tailwindClasses";

const FortgotComp = () => {
  // State variables for managing form data and error handling
  const [emailData, setEmailData] = useState("");
  const [error, setError] = useState(false);
  const [isCaptchError, setIsCaptchError] = useState(true);
  const [resetCaptcha, setResetCaptcha] = useState(true);
  const [renderCaptcha, setRenderCaptcha] = useState(true);

  // Function to handle user input for email field
  const forgotPassword = async () => {
    setResetCaptcha(!resetCaptcha);
    if (!emailData || !emailPattern.test(emailData)) {
      setError(true);
    } else {
      let payload = {
        email: emailData?.toLowerCase(),
      };
      const data = await apiCallPost(URLS.POST_FORGOT_PASSWORD, payload, true);
      changeCaptcha();
      if (data?.data?.status === "success") {
        swal({
          text: data?.data?.data?.message,
          buttons: {
            yes: {
              text: "Ok",
              value: true,
            },
            closeModal: true,
          },
        });
        setEmailData("");
        setError(false);
      } else {
        setError(false);
      }
    }
  };

  // Function to check for errors in form fields
  const formValid = () => {
    let mail = emailData.trim();
    let iValid;
    if (isEmpty(mail) || !emailPattern.test(mail) || isCaptchError) {
      iValid = false;
    } else {
      iValid = true;
    }
    return iValid;
  };
  useEffect(() => {
    formValid();
  }, [emailData]);

  // Function to change captcha
  const changeCaptcha = () => {
    setRenderCaptcha(false);
    setTimeout(() => {
      setRenderCaptcha(true);
    }, 7);
  };

  return (
    <div className="container-fluid">
      <div className={`${tailwindClass.signin_wrapper}`}>
        <div className={`${tailwindClass.signin_left}`}>
          <SlickSlider />
          <div className={`${tailwindClass.signin_footer} hidden md:hidden'`}>
            If you have any query contact us at{" "}
            <MailTo mail="team@ondc.org" label="team@ondc.org" />
          </div>
        </div>
        <div className={`${tailwindClass.signin_right}`}>
          <div
            className={`${tailwindClass.signin_rightInner}`}
            autoComplete="off"
          >
            <div className="text-center mb-40p">
              <img
                src="/img/ondc-logo-blue.svg"
                className="block mb-20p md:mb-0 md:hidden m-auto"
                alt=""
              />
              <div className="text-center mb-40p">
                <div className={`${tailwindClass.signup_heading}`}>
                  Forgot Password
                </div>
                <p className="text-base">
                  Please fill the below details to create new password.
                </p>
              </div>
            </div>

            <div className="form_row relative">
              <TextInput
                label="Email Address "
                name="mail"
                type="text"
                validationType="email"
                value={emailData}
                onChange={(e) => setEmailData(e.target.value)}
                error={error}
                errorMessage="Please enter valid Email"
                required={true}
              />
            </div>
            {renderCaptcha ? (
              <CanvasCaptcha
                setIsCaptchError={setIsCaptchError}
                className={"mt-[24px]"}
                resetCaptcha={resetCaptcha}
              />
            ) : (
              ""
            )}
            <SubmitBtn
              type="submit"
              className={`button-large ${!formValid() && "disable"}`}
              name="Submit"
              onClickFunc={() => forgotPassword()}
            />
          </div>
          <div className={`${tailwindClass.signin_footer} md:block`}>
            {/* For problems related to login, please reach out to <br /> us at{" "} */}
            For problems related to login, please&nbsp;
            <a
              target="_blank"
              className="font-bold text-[#00aeef]"
              rel="noreferrer"
              href="http://portal-tickets.ondc.org/en/formbuilder/preview/2"
            >
              click here
            </a>{" "}
            to request support.
          </div>
        </div>
      </div>
    </div>
  );
};

export default FortgotComp;
