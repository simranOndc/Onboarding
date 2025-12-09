import { useEffect, useState } from "react";
import { tailwindClasess } from "./tailwindClasess";
import DateInput from "../../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import SubmitBtn from "../../../../common/submitBtn";
import { DateWrp, FileUploadInput, ReplyWrp, Silder } from "../styled";
import EyeShow from "../../../../common/icons/EyeShow";
import { apiCallPost, fileCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import EyeCross from "../../../../common/icons/EyeCross";
import {
  allowedTypes,
  KEY_DIRECT_CUSTOMER_ISSUES,
} from "../../../../utils/common";
import moment from "moment";
import CKEditorWithMentions from "../../../../common/MentionWitEditor";
import RedirectIcon from "../../../../common/icons/RedirectIcon";
import FileUpload from "../../../../common/FormsFields/FileUpload/FileUpload-v2";

const { first_field, middle_field, rows } = tailwindClasess;

const ResponseForm = (props) => {
  const {
    setIsReply,
    replyFormData,
    handleChange,
    setIsSuccess,
    setShowMsg,
    genericDetails,
    viewData,
    setReplyFormData,
    getViewFormData,
    isAdmin,
    metaData,
    issueType,
    issueTab,
    setConfirmVisible = () => {},
    isProceed = false,
    setIsProceed,
    usersList = [],
  } = props;
  const [metaOptions, setMetaOptions] = useState({});
  const [selectStatusState, setSelectStatusState] = useState({
    current_status_id: replyFormData?.status,
    current_state_id: replyFormData?.state,
  });

  useEffect(() => {
    getMetaData();
  }, [replyFormData?.status]);

  useEffect(() => {
    if (isProceed) {
      handleSubmit();
    }
  }, [isProceed, replyFormData["isVisible"]]);

  const getMetaData = async () => {
    let payload = {
      current_status_id: selectStatusState?.current_status_id?.value,
      selected_status_id: selectStatusState?.selected_status_id
        ? selectStatusState?.selected_status_id?.value
        : selectStatusState?.current_status_id?.value,
      current_state_id: selectStatusState?.current_state_id?.value,
      issue_type_listing: issueType,
      grievance_id: genericDetails?.grievance_id,
    };
    if (isAdmin) {
      payload["slug"] = `view-${issueTab}`;
    }
    const url = isAdmin ? URLS.ADMIN_REPLY_META : URLS.NP_REPLY_META;
    const data = await apiCallPost(url, payload, true);
    if (data?.data?.status == "success") {
      setMetaOptions(data?.data?.data);
    }
  };

  const validationError = () => {
    let localError = true;
    if (
      !replyFormData?.type_details ||
      !replyFormData["issue_category"] ||
      !replyFormData["issue_subcategory"] ||
      !replyFormData["expected_response_time"] ||
      !replyFormData["expected_resolution_time"] ||
      !replyFormData["status"] ||
      !replyFormData["state"]
    ) {
      localError = false;
    }
    if (
      genericDetails?.isRaisedForConfigEditable &&
      !replyFormData["raised_for_config_id"]?.value
    ) {
      localError = false;
    }
    if (
      genericDetails?.isRaisedForEditable &&
      !replyFormData["raisedFor"]?.value
    ) {
      localError = false;
    }
    return localError;
  };

  const handleSubmit = async () => {
    setIsProceed(false);
    if (validationError()) {
      const formData = new FormData();
      formData.append("grievance_id", genericDetails?.grievance_id);
      formData.append("message", replyFormData?.type_details);
      formData.append(
        "mention_list",
        JSON.stringify(replyFormData?.mention_list || [])
      );

      formData.append(
        "expected_response_time",
        replyFormData?.expected_response_time
      );
      formData.append(
        "expected_resolution_time",
        replyFormData?.expected_resolution_time
      );
      formData.append("visible_to_customer", replyFormData?.isVisible ? 1 : 0);
      formData.append("status", +replyFormData?.status?.value);
      formData.append(
        "raised_for_id",
        replyFormData["raisedFor"]?.value
          ? replyFormData["raisedFor"]?.value
          : genericDetails.raised_for_id
      );
      formData.append("issue_type", genericDetails?.issue_type);
      formData.append("state", +replyFormData?.state?.value);
      formData.append(
        "assigned_to",
        replyFormData?.isRaisedForEditable
          ? null
          : replyFormData?.assign_to?.value || null
      );

      if (replyFormData?.replyAttachment?.length) {
        for (let i = 0; i < replyFormData?.replyAttachment?.length; i++) {
          formData.append("attachment", replyFormData?.replyAttachment[i]);
        }
      }

      if (replyFormData["issue_subcategory"]?.value) {
        formData.append(
          "issue_subcategory_id",
          +replyFormData["issue_subcategory"]?.value
        );
      }
      if (
        KEY_DIRECT_CUSTOMER_ISSUES !== issueTab &&
        replyFormData["raised_for_config_id"]
      ) {
        formData.append(
          "raised_for_config_id",
          replyFormData["raised_for_config_id"]?.value
        );
      }
      if (isAdmin) {
        formData.append("slug", `view-${issueTab}`);
      }

      const data = await fileCallPost(
        isAdmin ? URLS.ADMIN_REPLY_ISSUES : URLS.NP_REPLY_ISSUES,
        formData,
        true
      );
      if (data?.data?.status == "success") {
        setConfirmVisible(false);
        getViewFormData(genericDetails?.grievance_id);
        setIsSuccess(true);
        setShowMsg(data?.data?.data?.message);
        setReplyFormData({
          ...replyFormData,
          ["type_details"]: "",
          ["attachment"]: [],
          ["isVisible"]: false,
          ["replyAttachment"]: [],
          ["mention_list"]: [],
        });
        setIsReply(false);
      }
    }
  };

  const replyFormClose = () => {
    setReplyFormData({
      ...replyFormData,
      ["expected_response_time"]: viewData["expected_response_time"],
      ["expected_resolution_time"]: viewData["expected_resolution_time"],
      ["status"]: viewData["status"],
      ["state"]: viewData["state"],
      ["assign_to"]: viewData["assign_to"],
      ["type_details"]: "",
      ["attachment"]: [],
      ["isVisible"]: false,
      ["raisedFor"]: {
        value: genericDetails?.organisation_id || genericDetails?.raised_for_id,
        label: genericDetails?.raised_for,
      },
      ["raised_for_config_id"]: {
        value: genericDetails?.raised_for_config_id,
        label: metaData?.raisedForConfig?.find(
          (data) => data.value === genericDetails?.raised_for_config_id
        )?.label,
      },
    });
    setIsReply(false);
  };

  return (
    <ReplyWrp>
      <div className={`px-[8px] ${rows}`}>
        <div className="w-full md:mr-[8px] mr:0">
          <CKEditorWithMentions
            users={usersList}
            onChange={(content) => handleChange(content, "type_details")}
            onMentionsChange={(mentions) => {
              handleChange(mentions, "mention_list");
            }}
            editorStyle={{ width: "100%", marginBottom: "20px" }}
            label="Details"
            required={true}
          />
        </div>
      </div>
      <div className={`mb-[24px] ${first_field}`}>
        <FileUploadInput>
          <FileUpload
            imageHandler={(data) => handleChange(data, "replyAttachment")}
            showHeading={true}
            subFormatCriteria="You can also upload multiple files"
            multiple={true}
            className=""
            formatCriteria="PDF/Docx/Png/Jpeg/Heic/xlsx/xls/ppt/pptx/Json/CSV/MP3/MP4 & Max size 20 MB"
            maxFile={10}
            maxSize={20 * 1024 * 1024}
            initialSelectedFile={replyFormData?.replyAttachment || []}
            accept={allowedTypes.join(",")}
            docPreView={true}
            showUploadBottom={true}
          />
        </FileUploadInput>
      </div>
      <div className={rows}>
        <div className={`${first_field}`}>
          <DateWrp>
            <DateInput
              name="Expected Response Time"
              passDateToComponent={(e) =>
                handleChange(e, "expected_response_time")
              }
              selectedDate={
                replyFormData?.expected_response_time
                  ? new Date(replyFormData.expected_response_time)
                  : ""
              }
              maxDate={new Date(moment(new Date()).add(9, "days"))}
              showTimeSelect={true}
              minDate={new Date()}
              dateFormat="dd/MM/yyyy HH:mm"
              timeFormat="HH:mm"
              required={true}
              validationType="date"
              errorMessage="Select valid Expected Response Time"
            />
          </DateWrp>
        </div>

        <div className={`${middle_field}`}>
          <DateWrp>
            <DateInput
              name="Expected Resolution Time"
              passDateToComponent={(e) =>
                handleChange(e, "expected_resolution_time")
              }
              selectedDate={
                replyFormData?.expected_resolution_time
                  ? new Date(replyFormData.expected_resolution_time)
                  : ""
              }
              maxDate={
                new Date(
                  moment(replyFormData?.expected_response_time).add(
                    issueTab === KEY_DIRECT_CUSTOMER_ISSUES ? 9 : 29,
                    "days"
                  )
                )
              }
              showTimeSelect={true}
              minDate={new Date(replyFormData?.expected_response_time)}
              dateFormat="dd/MM/yyyy HH:mm"
              timeFormat="HH:mm"
              required={true}
              validationType="date"
              errorMessage="Select valid Expected Resolution Time"
            />
          </DateWrp>
        </div>
        <div className={`${first_field}`}>
          <DropdownInput
            title="Status"
            name="status"
            placeholder="Status"
            value={replyFormData?.status}
            options={metaOptions?.statuses}
            onChange={(selectedOption) => {
              handleChange(selectedOption, "status");
              setSelectStatusState({
                ...selectStatusState,
                ["selected_status_id"]: selectedOption,
              });
            }}
            required={true}
            validateSelf={true}
            errorMessage="Please select Status"
          />
        </div>
      </div>
      <div className={rows}>
        <div className={`${first_field}`}>
          <DropdownInput
            title="State"
            name="state"
            placeholder="State"
            value={replyFormData?.state}
            options={metaOptions?.states}
            onChange={(selectedOption) => handleChange(selectedOption, "state")}
            required={true}
            validateSelf={true}
            errorMessage="Please select State"
          />
        </div>
        <div className={`${middle_field} flex items-center`}>
          <a
            href={process.env.REACT_APP_STATUS_STATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer font-bold cursor-pointer pl-[12px] pb-[1.3rem] font-bold text-colorDarkBlue"
          >
            Learn more about Status and State <RedirectIcon />
          </a>
        </div>
      </div>
      {/* <div className={` mb-[24px] mx-[6px] ${rows}`}>
        <a
          href={process.env.REACT_APP_STATUS_STATE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-pointer font-bold cursor-pointer font-bold text-colorDarkBlue"
        >
          Learn more about Status and State <RedirectIcon />
        </a>
      </div> */}
      <div className={`px-[8px] ml-[-8px] ${rows}`}>
        {issueTab === KEY_DIRECT_CUSTOMER_ISSUES && (
          <div className="flex gap-12p mb-[12px] md:mb-0">
            <div className="text-sm font-normal text-[#838383] mt-12p ">
              <span className="font-normal mr-8p shrink-0">
                {replyFormData?.isVisible ? (
                  <EyeShow />
                ) : (
                  <span className="relative top-[4px]">
                    <EyeCross />
                  </span>
                )}
              </span>
              <span className="inline-flex">
                {!replyFormData?.isVisible && "Not"} Visible to Customer
              </span>
            </div>
            <Silder>
              <span className="inline-flex rounded-[50%]"></span>
              <label className="switch">
                <input
                  name="isVisible"
                  type="checkbox"
                  checked={replyFormData?.isVisible}
                  onChange={(e) => {
                    if (!isAdmin && replyFormData?.state?.value === 4) {
                      return;
                    }
                    handleChange(e.target.checked, "isVisible");
                  }}
                />
                <span className="slider round"></span>
              </label>
            </Silder>
          </div>
        )}

        <div className="msg-search w-full md:w-auto md:ml-auto flex gap-[12px]">
          <SubmitBtn
            type="button"
            name="Cancel"
            className="button-outline w-full"
            onClickFunc={replyFormClose}
          />
          {isAdmin ? (
            <SubmitBtn
              onClickFunc={
                issueTab == KEY_DIRECT_CUSTOMER_ISSUES &&
                replyFormData["isVisible"] == 0
                  ? () => setConfirmVisible(true)
                  : handleSubmit
              }
              type="button"
              name="Submit"
              className={`lg:min-w-[160px] ${!validationError() && "disable"}`}
            />
          ) : (
            <SubmitBtn
              onClickFunc={
                issueTab == KEY_DIRECT_CUSTOMER_ISSUES &&
                replyFormData["isVisible"] == 0 &&
                replyFormData?.state?.value != 4
                  ? () => setConfirmVisible(true)
                  : handleSubmit
              }
              type="button"
              name="Submit"
              className={`lg:min-w-[160px] ${!validationError() && "disable"}`}
            />
          )}
        </div>
      </div>
    </ReplyWrp>
  );
};

export default ResponseForm;
