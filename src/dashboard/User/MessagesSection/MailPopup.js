import moment from "moment";
import { useEffect, useState } from "react";
import DropdownInput from "../../../common/FormsFields/DropdownInput/index";
import FileUpload from "../../../common/FormsFields/FileUpload/FileUpload";
import TextArea from "../../../common/FormsFields/TextArea/TextArea";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn/index";
import { fileCallPost } from "../../../utils/api";
import { isEmpty, makePaloadArr } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";

const MailPopup = (props) => {
  const {
    setChildToParentValue,
    setShowMsg,
    setIsSuccess,
    messageDetails,
    getMessageDeatails,
    metaData,
    getConfigData,
    getMsgData,
    setMetaPayload,
    tab,
  } = props;

  // Initial state for the form
  let initialState = {
    to: messageDetails ? messageDetails?.list_last?.groupDetail : "",
    subject: messageDetails ? messageDetails?.subject : "",
    message: "",
    vertical: messageDetails
      ? messageDetails?.list_last?.interest_details?.vertical
      : "",
    role: messageDetails
      ? messageDetails?.list_last?.interest_details?.role
      : "",
    category: messageDetails
      ? messageDetails?.list_last?.interest_details?.category
      : "",
    transaction: messageDetails
      ? messageDetails?.list_last?.interest_details?.transaction
      : "",
    api: messageDetails
      ? messageDetails?.list_last?.interest_details?.api_version
      : "",
    tag: messageDetails?.list_last?.tag,
    attachment: "",
  };

  // Convert userType array to JSON string
  let userType = makePaloadArr(messageDetails?.list_last?.usertype);
  userType = JSON.stringify(userType);

  // State for form details
  const [createDetails, setCreateDetails] = useState(initialState);

  // Set meta data for payload if messageDetails are present
  useEffect(() => {
    if (messageDetails) {
      setMetaPayload({
        organisation_id: 1,
        tag: 1,
        role_id: messageDetails?.list_last?.interest_details?.role?.value || "",
        category_id:
          messageDetails?.list_last?.interest_details?.category?.value || "",
        transaction_type_id:
          messageDetails?.list_last?.interest_details?.transaction?.value || "",
      });
    }
  }, []);

  // Close popup and reset body overflow
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };

  // Handle changes to form fields
  const handleChange = (name, selectedOption) => {
    setCreateDetails((prev) => {
      return {
        ...prev,
        [name]: selectedOption,
      };
    });

    // Clear dependent fields based on selection
    if (name === "role") {
      setCreateDetails((prev) => {
        return {
          ...prev,
          ["category"]: "",
          ["transaction"]: "",
          ["api"]: "",
        };
      });
    }

    if (name === "category") {
      setCreateDetails((prev) => {
        return {
          ...prev,
          ["transaction"]: "",
          ["api"]: "",
        };
      });
    }

    if (name === "transaction") {
      setCreateDetails((prev) => {
        return {
          ...prev,
          ["api"]: "",
        };
      });
    }
  };

  // Validate form fields
  const checkError = () => {
    let isValid;
    if (
      !createDetails?.to?.label ||
      !createDetails?.subject.trim() ||
      !createDetails?.message.trim()
    ) {
      isValid = true;
    } else {
      isValid = false;
    }
    return isValid;
  };

  // Submit form handler
  const submitHandler = async () => {
    document.body.classList.remove("overflow-hidden");
    if (!checkError()) {
      const formData = new FormData();
      formData.append("to", createDetails?.to?.value.toString());
      formData.append("subject", createDetails.subject);
      formData.append("message", createDetails.message);
      if (messageDetails && !isEmpty(userType)) {
        formData.append("user_type", userType);
      }
      if (createDetails?.role?.value) {
        formData.append("role_id", createDetails?.role?.value);
      }
      if (createDetails?.category?.value) {
        formData.append("category_id", createDetails?.category?.value);
      }
      if (createDetails?.api?.value) {
        formData.append("api_version_id", createDetails?.api?.value);
      }
      if (createDetails?.transaction?.value) {
        formData.append("transaction_type_id", createDetails.transaction.value);
      }

      if (createDetails?.vertical.value) {
        formData.append("vertical_type", createDetails?.vertical?.value);
      }

      if (createDetails?.attachment) {
        for (let i = 0; i < createDetails?.attachment?.length; i++) {
          formData.append("attachment", createDetails?.attachment[i]);
        }
      }
      formData.append("admin", false);
      if (createDetails.tag) {
        formData.append("tag", createDetails.tag);
      }
      if (messageDetails?.list_last) {
        formData.append("reply", true);
      }

      if (messageDetails?.completion_date) {
        formData.append(
          "completion_date",
          moment(messageDetails.completion_date).format("yyyy-MM-DD")
        );
      }
      if (messageDetails) {
        formData.append(
          "organisation_message_id",
          messageDetails.organisation_message_id
        );
      }

      // Send form data via API
      const res = await fileCallPost(
        messageDetails ? URLS.REPLY_MESSAGE : URLS.COMPOSE_MESSAGE,
        formData
      );
      if (res.status === 200 && res.data.status === "success") {
        if (messageDetails) {
          getMessageDeatails();
        } else {
          await getMsgData();
        }
        setIsSuccess(true);
        setShowMsg(res.data.data.message);
        setChildToParentValue(false);
        setCreateDetails(initialState);
      }
    }
  };
  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[664px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)] w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="mb-12p flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              {messageDetails ? "Reply" : "Compose"}
            </div>
            <div className="ml-3 cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-12p pb-4p relative overflow-y-auto flex-auto">
            <DropdownInput
              title="To"
              name="to"
              placeholder="To"
              value={createDetails?.to}
              options={metaData?.user_groups}
              required={true}
              className=""
              isDisabled={messageDetails && true}
              onChange={(selectedOption) => handleChange("to", selectedOption)}
              validationType="dropDown"
              validateSelf={true}
              errorMessage="Please select To"
            />
            <TextInput
              className=""
              label="Subject"
              name="subject"
              type="text"
              disable={messageDetails?.subject && true}
              validationType="text"
              value={createDetails.subject}
              onChange={(e) => {
                handleChange("subject", e.target.value);
              }}
              maxLength="150"
              errorMessage="Please enter subject"
              required={true}
            />
            <TextArea
              className=""
              label="Message"
              name="message"
              validationType="text"
              value={createDetails.message}
              onChange={(e) => {
                handleChange("message", e.target.value);
              }}
              errorMessage="Please enter message"
              required={true}
            />
            <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p ">
              <DropdownInput
                title="Role"
                name="role_id"
                placeholder="Role"
                value={createDetails.role}
                isDisabled={messageDetails && tab === "inbox" && true}
                options={metaData?.roles}
                required={false}
                className=""
                onChange={(selectedOption) => {
                  getConfigData("role", selectedOption.value);
                  handleChange("role", selectedOption);
                }}
                validationType="dropDown"
                validateSelf={false}
                errorMessage="Please select role"
              />
              <DropdownInput
                title="Domain"
                name="category"
                placeholder="Domain"
                isDisabled={messageDetails && tab === "inbox" && true}
                value={createDetails.category}
                options={metaData?.categories}
                required={false}
                className=""
                onChange={(selectedOption) => {
                  getConfigData("category", selectedOption.value);
                  handleChange("category", selectedOption);
                }}
                validationType="dropDown"
                validateSelf={false}
                errorMessage="Please select domain"
              />
              <DropdownInput
                title="Transaction Type"
                name="transaction_type"
                placeholder="Transaction Type"
                isDisabled={messageDetails && tab === "inbox" && true}
                value={createDetails.transaction}
                options={metaData?.transaction_types}
                required={false}
                className=""
                onChange={(selectedOption) => {
                  getConfigData("transaction", selectedOption.value);
                  handleChange("transaction", selectedOption);
                }}
                validationType="dropDown"
                validateSelf={false}
                errorMessage="Please select transaction type"
              />
              <DropdownInput
                title="API"
                name="api"
                placeholder="API"
                isDisabled={messageDetails && tab === "inbox" && true}
                value={createDetails.api}
                options={metaData.api_versions}
                required={false}
                className=""
                onChange={(selectedOption) =>
                  handleChange("api", selectedOption)
                }
                validationType="dropDown"
                validateSelf={false}
                errorMessage="Please select vertical"
              />

              <DropdownInput
                title="Vertical"
                name="vertical"
                placeholder="Vertical"
                isDisabled={messageDetails && tab === "inbox" && true}
                value={createDetails.vertical}
                options={metaData.vertical_type}
                className=""
                onChange={(selectedOption) =>
                  handleChange("vertical", selectedOption)
                }
                validateSelf={false}
                errorMessage="Please select vetical"
              />
            </div>
            <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p ">
              <FileUpload
                multiple={true}
                className="remove-Lable"
                imageHandler={(data) => {
                  handleChange("attachment", data);
                }}
                formatCriteria="PDF/Docx & Max size 5 MB"
                maxFile={5}
                initialSelectedFile={createDetails?.attachment}
                maxSize={5242880}
                accept="application/pdf,application/msword,application/docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document,image/png"
              />
            </div>
          </div>
          <div className="p-24p pt-20p grid grid-cols-2 gap-24p">
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              type="submit"
              name="Send"
              onClickFunc={() => submitHandler()}
              className={`${checkError() && "disable"}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MailPopup;
