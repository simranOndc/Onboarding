import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { apiCallPost } from "../../utils/api";
import { URLS } from "../../utils/endpoints";
import TextArea from "../FormsFields/TextArea/TextArea";
import TextInput from "../FormsFields/TextInput/TextInput";
import CommonHeader from "../layout/header/CommonHeader";
import SubmitBtn from "../submitBtn";

const Survey = () => {
  let initialState = {};
  const location = useLocation();

  // Parse query parameters
  const queryParams = new URLSearchParams(location.search);

  const token = queryParams.get("token");
  const isLogin = useSelector((state) => state?.isLogin?.isLogin);

  const [viewSurvey, setViewSurvey] = useState({});
  const [surveyFormData, setSurveyFormData] = useState();
  const [isExpired, setIsExpired] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [inActive, setInActive] = useState(false);

  useEffect(() => {
    getSurveyFields();
  }, []);

  const getSurveyFields = async () => {
    const response = await apiCallPost(
      URLS.VIEW_SURVEY,
      { token: token },
      false
    );
    if (response?.data?.status == "success") {
      setViewSurvey(response?.data?.data);
      setIsExpired(response?.data?.data?.isExpired || false);
      setInActive(response?.data?.data?.inActive || false);
    }
  };

  useEffect(() => {
    viewSurvey?.surveyQuestions?.forEach(
      (item) =>
        (initialState[item?.question_text?.label] =
          item?.question_id == 1
            ? viewSurvey?.organisationName
            : item?.question_id == 2
            ? viewSurvey?.configuration
            : "")
    );
    setSurveyFormData(initialState);
  }, [viewSurvey]);

  const getColor = (num) => {
    switch (num) {
      case 1:
        return "#C80404";
      case 2:
        return "#FB1E1E";
      case 3:
        return "#FB3737";
      case 4:
        return "#FC4F4F";
      case 5:
        return "#FC6969";
      case 6:
        return "#FD8181";
      case 9:
        return "#66B912";
      case 10:
        return "#4AB912";
      default:
        return "#E7D10C";
    }
  };

  const handleChange = (value, label, type = "other") => {
    if (type == "checkbox") {
      let temp = {
        ...surveyFormData,
        [label]: surveyFormData?.[label]?.includes(value)
          ? surveyFormData?.[label].filter((item) => item !== value)
          : [...surveyFormData[label], value],
      };
      setSurveyFormData(temp);
    } else {
      setSurveyFormData({ ...surveyFormData, [label]: value });
    }
  };

  const renderField = (data) => {
    if (data?.question_type == 0) {
      // Text Field
      return (
        <section className="mb-[32px]">
          <div className="block font-[500] text-[14px] leading-[20px] text-[#000000] mb-[8px]">
            {data?.question_text?.label}
          </div>
          <TextInput
            className=""
            label={""}
            placeholder={data?.question_text?.label}
            name={data?.question_text?.label}
            validationType=""
            value={surveyFormData[data?.question_text?.label] || ""}
            onChange={(e) =>
              handleChange(e.target.value, data?.question_text?.label)
            }
            required={false}
            disable={data?.question_id < 3 ? true : false}
            SHOW_PLACEHOLDER={true}
          />
        </section>
      );
    } else if (data?.question_type == 5) {
      // Button Fields
      return (
        <section className="mb-[32px]">
          <div className="block font-[500] text-[14px] leading-[20px] text-[#000000] mb-[8px]">
            {data?.question_text?.label}
            <sup className="text-errorColor font-normal">*</sup>
          </div>
          <div className="flex gap-[8px] flex-wrap">
            {data?.question_text?.options.map((number, i) => {
              const num = i + 1;
              const isSelected =
                surveyFormData[data?.question_text?.label] == num;
              return (
                <button
                  key={num}
                  onClick={() =>
                    handleChange(num.toString(), data?.question_text?.label)
                  }
                  className={`w-[40px] h-[40px] flex items-center justify-center rounded-md border-1.5 ${
                    isSelected ? `font-bold` : ""
                  } transition duration-200 ease-in-out`}
                  style={{
                    borderColor: getColor(num),
                    color: "#111827",
                    borderWidth: "1.5px",
                    borderRadius: "12px",
                    backgroundColor: isSelected ? getColor(num) : "#FFFFFF",
                  }}
                >
                  {number}
                </button>
              );
            })}
          </div>
        </section>
      );
    } else if (data?.question_type == 2) {
      // Check box field
      return (
        <section className="mb-[32px]">
          <div className="block font-[500] text-[14px] leading-[20px] text-[#000000] mb-[8px]">
            {data?.question_text?.label}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[8px] w-full mx-auto">
            {data?.question_text?.options?.map((value) => (
              <div
                key={value}
                className={`flex items-center p-[18px] mb-[8px] border rounded-md cursor-pointer transition
            ${
              (surveyFormData[data?.question_text?.label] || []).includes(value)
                ? "bg-blue-100 border-blue-400"
                : "bg-white border-gray-300"
            }`}
                onClick={() =>
                  handleChange(value, data?.question_text?.label, "checkbox")
                }
              >
                <input
                  type="checkbox"
                  checked={(
                    surveyFormData[data?.question_text?.label] || []
                  ).includes(value)}
                  readOnly
                  className="mr-[12px] w-[16px] h-[16px] accent-blue-500 appearance-auto"
                />
                <div className="text-sm text-gray-000">{value}</div>
              </div>
            ))}
          </div>
        </section>
      );
    } else if (data.question_type == 4) {
      // Text Area Fields
      return (
        <section className="mb-[32px]">
          <div className="block font-[500] text-[14px] leading-[20px] text-[#000000] mb-[8px]">
            {data?.question_text?.label}
          </div>
          <TextArea
            className=""
            placeholder="Type here..."
            label=""
            name="Type here..."
            validationType=""
            value={surveyFormData[data?.question_text?.label] || ""}
            onChange={(e) =>
              handleChange(e.target.value, data?.question_text?.label)
            }
            required={false}
            SHOW_PLACEHOLDER={true}
          />
        </section>
      );
    }
  };

  const surveySubmit = async () => {
    let makePayload = [];
    for (const [key, value] of Object.entries(surveyFormData)) {
      makePayload.push({
        label: key,
        value: value,
      });
    }
    let payload = {
      survey_link_id: viewSurvey?.survey_link_id,
      survey_responses: makePayload,
    };
    const response = await apiCallPost(URLS.SURVEY_SUBMIT_FORM, payload, false);
    if (response?.data?.status == "success") {
      setIsSubmitted(true);
      getSurveyFields();
    }
  };

  return (
    <>
      {!isLogin && <CommonHeader genetLink={true} />}
      <div className="pt-24p pb-2 px-20p lg:mx-auto lg:w-[748px] xl:pr-60p">
        {isExpired ? (
          <div className="text-center rounded-[20px] p-14p md:p-24p bg-colorWhite w-full">
            <h2 className="text-[#111827]">This survey link has expired.</h2>
            <p className="mt-[10px]">
              Please request a new link from the ONDC administrator to proceed
              with submitting your response.
            </p>
          </div>
        ) : inActive ? (
          <div className="text-center rounded-[20px] p-14p md:p-24p bg-colorWhite w-full">
            <h2 className="text-[#111827]">No active survey link found.</h2>
            <p className="mt-[10px]">
              Please request a new link from the ONDC administrator to proceed
              with submitting your response.
            </p>
          </div>
        ) : isSubmitted ? (
          <div className="text-center rounded-[20px] p-14p md:p-24p bg-colorWhite w-full">
            <h2 className="text-[#111827]">
              Thank you! Your response has been successfully captured.
            </h2>
            <p className="mt-[10px]">
              We appreciate your input. You may now close this window. If
              needed, you can resubmit the form by reopening the survey link.
              For any further updates or questions, please reach out to the ONDC
              support team.
            </p>
          </div>
        ) : (
          <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite w-full">
            <h1 className="font-bold text-[#111827] mb-[8px] lg:text-[30px] max-sm:text-[20px] leading-[36px]">
              {viewSurvey?.title || "-"}
            </h1>
            <p className="text-[#6B7280] text-[18px] leading-[28px] font-medium mb-[24px] ">
              {viewSurvey?.description || "-"}
            </p>
            {viewSurvey?.surveyQuestions?.map((item) => {
              return renderField(item);
            })}
            {viewSurvey?.surveyQuestions && (
              <div className="flex items-center justify-center">
                <SubmitBtn
                  type="button"
                  name="Submit"
                  onClickFunc={surveySubmit}
                  className={`lg:!w-[322px] md:!w-[300px] max-sm:!w-[280px] ${
                    !surveyFormData[
                      "Rate your onboarding experience on a scale of 1 to 10"
                    ] && "disable"
                  }`}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Survey;
