import { useEffect, useState } from "react";
import { tailwindClasses } from "../tailwindClasses";
import {
  allowedTypesAnonymous,
  isApiSuccess,
  logoutFunc,
} from "../../../../utils/common";
import TextArea from "../../../../common/FormsFields/TextArea/TextArea";
import FileUpload from "../../../../common/FormsFields/FileUpload/FileUpload-v2";
import SubmitBtn from "../../../../common/submitBtn";
import { apiCallPost, fileCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import StarRating from "../../../../common/rating";
import { useParams } from "react-router-dom";
import CommonHeader from "../../../../common/layout/header/CommonHeader";
import { useSelector } from "react-redux";
import { ToastMessages } from "../../../../common/ToastMessages";

const GuestRaiseAddMore = () => {
  const { loginContainer, fieldWrap, fields } = tailwindClasses;
  let { grievanceId } = useParams(); // Hook for getting URL parameters
  const isLogin = useSelector((state) => state?.isLogin?.isLogin);
  const [loginData, setLoginData] = useState({
    description: "",
    attachment: [],
  });
  const [errorMessageData, setErrorMessageData] = useState("");
  const [ratingValue, setRatingValue] = useState(0);
  const [grievanceDetails, setGrievanceDetails] = useState({});
  const [linkExpired, setLinkExpired] = useState(false);

  useEffect(() => {
    if (isLogin) {
      logoutFunc();
    }
  }, [isLogin]);

  useEffect(() => {
    isLinkExpired(); // Call the function to check if the link is expired
  }, [grievanceId]);

  // Function to check if the link is expired
  const isLinkExpired = async () => {
    const payload = {
      token: grievanceId,
    };

    await apiCallPost(URLS.ANONYMOUS_VERIFY_CODE, payload, false).then(
      // API call to verify the reset code
      (data) => {
        if (isApiSuccess(data)) {
          // If the API call is successful, you can handle the response data here
          setGrievanceDetails(data?.data?.data?.grievanceDetails || {});
        } else {
          setLinkExpired(true);
        }
      }
    );
  };

  // Handle input change
  const handleLogin = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    if (errorMessageData) {
      // Show success message or perform any other action
      setTimeout(() => {
        setErrorMessageData("");
      }, 3000);
    }
  }, [errorMessageData]);

  const checkError = () => {
    let error = false;
    if (!grievanceDetails?.show_rating && !loginData?.description) {
      error = true;
    } else if (grievanceDetails?.show_rating && ratingValue === 0) {
      ToastMessages("Please provide a rating", true);
      error = true;
    }
    return error;
  };

  // Handle form submit
  const handleSubmit = async () => {
    if (!checkError()) {
      const formData = new FormData();
      formData.append("rating", ratingValue);
      formData.append("grievance_id", grievanceDetails?.grievance_id || "");
      formData.append("additional_details", loginData?.description);
      if (loginData?.attachment?.length > 0) {
        loginData?.attachment.forEach((file) => {
          formData.append("attachment", file);
        });
      }
      const data = await fileCallPost(
        URLS?.SUPPORT_GRIEVANCE_ANONYMOUS_ADD_MORE,
        formData,
        false,
        true,
        true
      );
      if (isApiSuccess(data)) {
        setLoginData({
          description: "",
          attachment: [],
        });
        const msg = grievanceDetails?.show_rating
          ? "Thank you for your feedback on the issue resolution!"
          : data?.data?.data?.message || "";
        setErrorMessageData(msg);
        setRatingValue(0);
      }
    }
  };

  return (
    <>
      {!isLogin && <CommonHeader genetLink={true} redirection={true} />}
      <div className={`${loginContainer} gap-24px`}>
        <div className="text-[24px] md:text-[30px] leading-[36px] pt-[24px] md:pt-[32px] text-[#111827] font-bold">
          {grievanceDetails?.show_rating
            ? "Rate your experience"
            : "Add More Details"}
        </div>
        {grievanceDetails?.show_rating && (
          <StarRating
            ratingValue={ratingValue}
            title="How would you rate the support you received for this issue?"
            isModalClose={false}
            setRatingValue={setRatingValue}
            fontSize="3rem"
            gap="2px"
            lineHeight="1"
            required={true}
          />
        )}
        <div className={`${fieldWrap}`}>
          <div className={`relative mr-[2%] ${fields} mt-[24px]`}>
            <TextArea
              label="Enter Remark"
              name="description"
              id="description"
              validationType={grievanceDetails?.show_rating ? "" : "text"}
              value={loginData?.description}
              onChange={(e) => handleLogin(e)}
              errorMessage={"Please enter valid remark"}
              placeholder=""
              maxLength={1000}
              required={!grievanceDetails?.show_rating}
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
          <div
            className={`flex justify-center items-center relative py-[24px] max-w-full`}
          >
            <SubmitBtn
              name="Submit"
              className={`!w-[280px] !md:w-[322px] ${
                (!grievanceDetails?.show_rating && !loginData?.description) ||
                linkExpired
                  ? "disable"
                  : ""
              }`}
              onClickFunc={handleSubmit}
            />
          </div>
        </div>
        {errorMessageData && (
          <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 bg-[#000000] bg-opacity-60 z-[9999]">
            <div className="max-w-[90%] lg:max-w-[512px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)] w-full">
              <div className="rounded-[8px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
                <div
                  className={`px-20p py-3 relative overflow-x-hidden overflow-y-auto flex-auto`}
                >
                  <div className="text-center mb-1 md:mb-2">
                    <img
                      className="w-[72px] h-[72px]"
                      src="/img/check-mark-verified.gif"
                      alt="mark-verified"
                    />
                  </div>
                  <div className="text-center">{errorMessageData}</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default GuestRaiseAddMore;
