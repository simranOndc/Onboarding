import { useEffect, useState } from "react";
import CanvasCaptcha from "../../../../common/Captcha";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import { tailwindClasses } from "../tailwindClasses";
import InternationalMobile from "../../../../common/InternationalMobile";
import {
  allowedTypesAnonymous,
  emailPattern,
  INDIAN_CODE_LABEL,
  INDIAN_MOBILE_CODE,
  isApiSuccess,
  logoutFunc,
} from "../../../../utils/common";
import TextArea from "../../../../common/FormsFields/TextArea/TextArea";
import FileUpload from "../../../../common/FormsFields/FileUpload/FileUpload-v2";
import SubmitBtn from "../../../../common/submitBtn";
import { fileCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import CommonPopup from "../../../../common/popup";
import { useNavigate } from "react-router-dom";
import CommonHeader from "../../../../common/layout/header/CommonHeader";
import { useSelector } from "react-redux";

const GuestRaiseRequest = () => {
  const { loginContainer, fieldWrap, fields } = tailwindClasses;
  const initialState = {
    mail: "",
    summary: "",
    mobile: "",
    description: "",
    attachment: [],
  };
  const isLogin = useSelector((state) => state?.isLogin?.isLogin);

  const navigate = useNavigate();

  const [countryCode, setCountryCode] = useState({
    label: `${INDIAN_CODE_LABEL} ${INDIAN_MOBILE_CODE}`,
    value: INDIAN_MOBILE_CODE,
  });
  const [loginData, setLoginData] = useState(initialState);
  const [isCaptchError, setIsCaptchError] = useState(true);
  const [resetCaptcha, setResetCaptcha] = useState(true);
  const [renderCaptcha, setRenderCaptcha] = useState(true);
  const [issueId, setIssueId] = useState(null);
  const [errorMessageData, setErrorMessageData] = useState("");

  useEffect(() => {
    if (isLogin) {
      logoutFunc();
    }
  }, [isLogin]);

  // Handle input change
  const handleLogin = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    if (issueId) {
      // Show success message or perform any other action
      setTimeout(() => {
        setIssueId(null);
      }, 3000);
    }
  }, [issueId]);

  // Function to check for errors in form fields
  const checkErrors = () => {
    let localErr;
    if (
      !emailPattern.test(loginData?.mail) ||
      !loginData.summary ||
      !loginData.description ||
      isCaptchError
    ) {
      localErr = true;
    } else {
      localErr = false;
    }
    return localErr;
  };

  // Function to change captcha
  const changeCaptcha = () => {
    setRenderCaptcha(false);
    setTimeout(() => {
      setRenderCaptcha(true);
    }, 7);
  };

  // Handle form submit
  const handleSubmit = async () => {
    const Err = checkErrors();
    setResetCaptcha(!resetCaptcha);
    if (!Err) {
      const formData = new FormData();
      formData.append("email", loginData?.mail);
      formData.append(
        "mobile",
        countryCode?.value + " " + loginData?.mobile || ""
      );
      formData.append("grievance_title", loginData?.summary);
      formData.append("grievance_details", loginData?.description);
      if (loginData?.attachment?.length > 0) {
        loginData?.attachment.forEach((file) => {
          formData.append("attachment", file);
        });
      }
      const data = await fileCallPost(
        URLS?.SUPPORT_GRIEVANCE_ANONYMOUS,
        formData,
        false,
        true,
        true
      );
      if (isApiSuccess(data)) {
        if (data?.data?.data?.grievance_id) {
          setLoginData(initialState);
          setCountryCode({
            label: `${INDIAN_CODE_LABEL} ${INDIAN_MOBILE_CODE}`,
            value: INDIAN_MOBILE_CODE,
          });
        }
        setIssueId(data?.data?.data?.grievance_id || "");
        setErrorMessageData(data?.data?.data?.message || "");
      }
      changeCaptcha();
    }
  };

  return (
    <>
      {!isLogin && <CommonHeader genetLink={true} redirection={true} />}
      <div className={loginContainer}>
        <div className="text-[24px] md:text-[30px] leading-[36px] mb-[12px] md:mb-[24px] pt-[12px] md:pt-[32px] text-[#111827] font-bold">
          Support Request
        </div>
        <div className={fieldWrap}>
          <div className={`${fields}`}>
            <TextInput
              label="Email Address"
              name="mail"
              validationType="email"
              value={loginData?.mail}
              onChange={(e) => handleLogin(e)}
              errorMessage="Please enter valid email address"
              className="padding-right-9"
              required={true}
            />
          </div>
          <div className={`relative ${fields}`}>
            <InternationalMobile
              loginData={loginData}
              handleLogin={handleLogin}
              countryCode={countryCode}
              setCountryCode={setCountryCode}
              required={false}
            />
          </div>
          <div className={`${fields}`}>
            <TextInput
              label="Summary"
              name="summary"
              validationType="text"
              value={loginData?.summary}
              onChange={(e) => handleLogin(e)}
              errorMessage="Please enter valid summary"
              className="padding-right-9"
              required={true}
            />
          </div>
          <div className={`relative mr-[2%] ${fields}`}>
            <TextArea
              label="Enter Description"
              name="description"
              id="description"
              validationType="text"
              value={loginData?.description}
              onChange={(e) => handleLogin(e)}
              errorMessage={"Please enter valid description"}
              placeholder=""
              maxLength={1000}
              required={true}
              bottomMessage="Maximum 1000 characters"
            />
          </div>
          <FileUpload
            imageHandler={(data) =>
              setLoginData({ ...loginData, ["attachment"]: data })
            }
            showHeading={false}
            subFormatCriteria="You can also upload multiple files"
            multiple={true}
            className=""
            formatCriteria="PDF/Docx/Png/Jpeg/Heic/xlsx/xls/ppt/pptx/Json/CSV & Max size 20 MB"
            maxFile={10}
            maxSize={20 * 1024 * 1024}
            initialSelectedFile={loginData?.attachment || []}
            accept={allowedTypesAnonymous.join(",")}
          />
          {/** Captcha field, styled as in userDetails */}
          {renderCaptcha ? (
            <CanvasCaptcha
              setIsCaptchError={setIsCaptchError}
              className={"mt-[24px]"}
              resetCaptcha={resetCaptcha}
            />
          ) : null}
          <div
            className={`flex justify-center items-center relative py-[20px] max-w-full`}
          >
            <SubmitBtn
              name="Submit"
              className={`!w-[280px] !md:w-[322px] ${
                checkErrors() && "disable"
              }`}
              onClickFunc={handleSubmit}
            />
          </div>
        </div>
        {issueId && (
          <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 bg-[#000000] bg-opacity-60 z-[9999]">
            <div className="max-w-[90%] lg:max-w-[512px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)] w-full">
              <div className="rounded-[8px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
                <div
                  className={`px-20p py-3 relative overflow-x-hidden overflow-y-auto flex-auto`}
                >
                  <div className="text-center mb-1 md:mb-2">
                    <img
                      className="w-[72px] h-[72px]"
                      src="img/check-mark-verified.gif"
                      alt=""
                    />
                  </div>
                  <div className="text-center text-[#091C47] text-[16px] font-bold leading-[24px]">{`Your Issue ID #${issueId} has been successfully submitted`}</div>
                </div>
              </div>
            </div>
          </div>
        )}
        {errorMessageData && (
          <CommonPopup
            setShowInfo={() => setErrorMessageData("")}
            title="Account Found"
            description=""
            submitBtn={false}
            url=""
            className="md:max-w-[514px]"
          >
            <div className="block">
              You already have an account with ONDC. Please log in and raise a
              new issue from{" "}
              <span className="font-bold">Issue Resolution Hub</span>.
              <div className="p-24p pt-20p flex justify-center">
                <div className="w-full mx-[10px] md:w-1/2">
                  <SubmitBtn
                    type="button"
                    className="button-outline max-w-[95%] md:w-full"
                    name="Cancel"
                    onClickFunc={() => setErrorMessageData("")}
                  />
                </div>
                <div className="w-full mx-[10px] md:w-1/2">
                  <SubmitBtn
                    type="button"
                    className="max-w-[95%] md:w-full"
                    name="Login"
                    onClickFunc={() =>
                      navigate(isLogin ? "/issue-form" : "/login")
                    }
                  />
                </div>
              </div>
            </div>
          </CommonPopup>
        )}
      </div>
    </>
  );
};

export default GuestRaiseRequest;
