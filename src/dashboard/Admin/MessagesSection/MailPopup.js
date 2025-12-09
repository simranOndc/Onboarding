import moment from "moment";
import { useEffect, useState } from "react";
import DateInput from "../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../common/FormsFields/DropdownInput/index";
import FileUpload from "../../../common/FormsFields/FileUpload/FileUpload";
import RadioboxInput from "../../../common/FormsFields/RadioboxInput/RadioboxInput";
import TextArea from "../../../common/FormsFields/TextArea/TextArea";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn/index";
import { fileCallPost } from "../../../utils/api";
import {
  MAX_MESSAGE_LIMIT,
  MAX_SUBJECT_LIMIT,
  makePaloadArr,
} from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";

const MailPopup = (props) => {
  const {
    setChildToParentValue,
    setShowMsg,
    setIsSuccess,
    setReRender,
    reRender,
    getInboxData,
    messageDetails,
    getMessageDeatails,
    setCreateDetails,
    createDetails,
    dropData,
    initialState,
  } = props;
  const [errTag, setErrTag] = useState(false);
  const _msgData = messageDetails?.list_last;

  useEffect(() => {
    if (messageDetails) {
      let temp = {
        ...createDetails,
        ["organisation_id"]: _msgData?.organisationDetail,
        ["subject"]: _msgData?.subject,
        ["tag"]: _msgData?.interest_details?.messageType?.value,
        ["completion_date"]: new Date(_msgData?.completion_date),
        ["vertical_type"]: _msgData?.interest_details?.vertical,
        ["userType"]: _msgData?.usertype,
        ["role_id"]: _msgData?.interest_details?.role,
        ["category_id"]: _msgData?.interest_details?.category,
        ["transaction_type_id"]: _msgData?.interest_details?.transaction,
        ["api_version_id"]: _msgData?.interest_details?.api_version,
      };
      setCreateDetails(temp);
    } else {
      let temp = {
        ...createDetails,
        ["userType"]: [
          {
            value: 1,
            label: "Representative",
          },
        ],
      };
      setCreateDetails(temp);
    }
  }, [messageDetails?.list_last]);

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };

  const handleChange = (selectedOption, field) => {
    let temp = { ...createDetails, [field]: selectedOption };
    if (field === "organisation_id") {
      temp.role_id = "";
      temp.category_id = "";
      temp.transaction_type_id = "";
      temp.api_version_id = "";
    } else if (field === "role_id") {
      temp.category_id = "";
      temp.transaction_type_id = "";
      temp.api_version_id = "";
    } else if (field === "category_id") {
      temp.transaction_type_id = "";
      temp.api_version_id = "";
    } else if (field === "transaction_type_id") {
      temp.api_version_id = "";
    } else if (field === "tag") {
      let _useTypeSelected = selectType(selectedOption);
      temp = {
        ...createDetails,
        [field]: selectedOption,
        ["role_id"]: "",
        ["category_id"]: "",
        ["transaction_type_id"]: "",
        ["api_version_id"]: "",
      };
      if (!messageDetails) {
        temp = { ...temp, ["userType"]: _useTypeSelected };
      }
    } else if (field === "userType") {
      let getVal = [];
      selectedOption.map((item) => {
        getVal.push(item);
      });
      temp = { ...createDetails, [field]: [...getVal] };
    } else if (field === "vertical_type" && !messageDetails) {
      let _useTypeSelected = selectType(selectedOption);
      temp = {
        ...createDetails,
        [field]: selectedOption,
        ["userType"]: _useTypeSelected,
      };
    }
    setCreateDetails(temp);
  };

  const selectType = (tagValue) => {
    let _filterData;
    if (tagValue == 1) {
      _filterData = dropData?.userType?.slice(0, 1);
    } else if (tagValue?.label == "Generic") {
      _filterData = dropData?.userType?.slice(0, 2);
    } else {
      _filterData = dropData?.userType;
    }
    return _filterData || [];
  };

  const checkError = () => {
    let isValid;
    if (
      !createDetails?.organisation_id ||
      !createDetails.subject.trim() ||
      !createDetails.message.trim() ||
      !createDetails?.vertical_type?.value ||
      !createDetails.tag ||
      createDetails?.userType == null ||
      createDetails?.userType?.length === 0 ||
      createDetails?.subject?.length >= MAX_SUBJECT_LIMIT ||
      createDetails?.message.length >= MAX_MESSAGE_LIMIT
    ) {
      isValid = true;
    } else if (
      +createDetails.tag !== 1 &&
      (!createDetails.api_version_id ||
        !createDetails.category_id ||
        !createDetails.role_id ||
        !createDetails.transaction_type_id ||
        !createDetails.completion_date)
    ) {
      isValid = true;
    } else {
      isValid = false;
    }

    return isValid;
  };

  const submitHandler = async () => {
    document.body.classList.remove("overflow-hidden");
    if (!checkError()) {
      const formData = new FormData();
      if (messageDetails?.list_last?.organisation_message_id) {
        formData.append(
          "organisation_message_id",
          messageDetails?.list_last?.organisation_message_id
        );
      }
      if (createDetails.organisation_id) {
        formData.append("to", createDetails.organisation_id.value);
      }
      formData.append("admin", true);
      formData.append("subject", createDetails.subject);
      formData.append("message", createDetails.message);
      formData.append("tag", +createDetails.tag);
      if (createDetails.completion_date) {
        formData.append(
          "completion_date",
          moment(createDetails.completion_date).format("yyyy-MM-DD")
        );
      }
      if (createDetails?.role_id?.value) {
        formData.append("role_id", createDetails.role_id.value);
      }
      if (createDetails?.category_id?.value) {
        formData.append("category_id", createDetails.category_id.value);
      }
      if (createDetails?.api_version_id?.value) {
        formData.append("api_version_id", createDetails.api_version_id.value);
      }
      if (createDetails?.transaction_type_id?.value) {
        formData.append(
          "transaction_type_id",
          createDetails.transaction_type_id.value
        );
      }
      if (createDetails.userType.length > 0) {
        let _userType = makePaloadArr(createDetails.userType);
        _userType = JSON.stringify(_userType);
        formData.append("user_type", _userType);
      }
      formData.append("vertical_type", createDetails.vertical_type.value);
      if (createDetails?.attachment?.length > 0) {
        createDetails?.attachment?.forEach((item) => {
          formData.append("attachment", item);
        });
      }
      const res = await fileCallPost(
        messageDetails ? URLS.REPLY_MESSAGE : URLS.COMPOSE_MESSAGE,
        formData
      );
      if (res.status === 200 && res.data.status === "success") {
        if (messageDetails) {
          getMessageDeatails();
        } else {
          setReRender(!reRender);
          getInboxData();
        }
        handleClosePopup();
        setIsSuccess(true);
        setCreateDetails(initialState);
        setShowMsg(res.data.data.message);
      }
    }
  };
  const checkTagError = () => {
    if (!createDetails.tag) {
      setErrTag(true);
    }
  };

  const optionRenderer = (opt = []) => {
    let optionArray = [];
    opt?.forEach((data) => {
      if (data) {
        optionArray.push(data);
      }
    });
    return optionArray;
  };

  const selectTag = (tag) => {
    let _tagStatus;
    switch (tag) {
      case "Informational":
        _tagStatus = _msgData?.informational_tag;
        break;
      case "Compliance":
        _tagStatus = _msgData?.complaince_tag;
        break;
      case "Action Required":
        _tagStatus = _msgData?.action_required_tag;
        break;
    }
    return _tagStatus;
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
              name="organisation_id"
              placeholder="To"
              chips={true}
              value={createDetails?.organisation_id}
              options={dropData?.organisationData}
              required={true}
              validationType="dropDown"
              validateSelf={true}
              className={messageDetails && "disable"}
              onChange={(selectedOption) => {
                handleChange(selectedOption, "organisation_id");
              }}
              errorMessage="Please select entity name"
            />
            <TextInput
              className=""
              label="Subject"
              name="subject"
              disable={messageDetails?.list_last?.subject && true}
              validationType="text"
              maxLength=""
              value={createDetails?.subject}
              onChange={(e) => {
                const value = e.target.value;
                if (value?.length < MAX_SUBJECT_LIMIT) {
                  handleChange(value, "subject");
                }
              }}
              errorMessage="Please enter valid subject"
              required={true}
            />
            <TextArea
              className=""
              label="Message"
              name="message"
              validationType="text"
              value={createDetails?.message}
              onChange={(e) => {
                const value = e.target.value;
                if (value?.length < MAX_MESSAGE_LIMIT) {
                  handleChange(value, "message");
                }
              }}
              errorMessage={"Please enter valid description"}
              required={true}
            />
            <div className="mb-[3px] text-sm font-bold">
              Message Type<sup className="text-errorColor">*</sup>
            </div>
            <div className="flex flex-wrap gap-12p mb-24p">
              {dropData?.tags?.map((item) => (
                <RadioboxInput
                  key={item?.value}
                  name="Radio"
                  value={item?.value}
                  label={item?.label}
                  className={_msgData && !selectTag(item.label) && "disable"}
                  checked={+createDetails?.tag === +item?.value ? true : false}
                  onChange={(e) => handleChange(e.target.value, "tag")}
                  id={item?.value}
                />
              ))}
              {!createDetails?.tag && errTag && (
                <div className="text-sm text-errorColor block w-full">
                  Please select Message Type
                </div>
              )}
            </div>
            {[2, 3].includes(+createDetails?.tag) && (
              <div className="w-full mb-24p">
                <DateInput
                  name="Completion Date"
                  passDateToComponent={(date) =>
                    handleChange(date, "completion_date")
                  }
                  selectedDate={createDetails?.completion_date || ""}
                  classParent=""
                  dateFormat="dd/MM/yyyy"
                  minDate={new Date()}
                  disabled={false}
                  validationType={
                    +createDetails?.tag && +createDetails?.tag !== 1
                      ? "text"
                      : ""
                  }
                  required={
                    +createDetails?.tag && +createDetails?.tag !== 1
                      ? true
                      : false
                  }
                  errorMessage="Please enter valid Completion Date"
                />
              </div>
            )}
            <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p ">
              <DropdownInput
                title="Vertical"
                name="vertical"
                placeholder="Vertical"
                value={createDetails?.vertical_type}
                options={dropData?.verticalData}
                required={true}
                className=""
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "vertical_type")
                }
                validationType="dropDown"
                validateSelf={true}
                error={false}
                errorMessage="Please select vertical type"
                onBlur={checkTagError}
              />
              <DropdownInput
                title="User Type"
                name="userType"
                placeholder="User Type"
                isMulti={true}
                chips={true}
                value={optionRenderer(createDetails?.userType)}
                options={dropData?.userType}
                onChange={(selectedOption) => {
                  handleChange(selectedOption, "userType");
                }}
                required={true}
                validationType="dropDown"
                validateSelf={true}
                error={false}
                errorMessage="Please select user type"
              />
              <DropdownInput
                title="Role"
                name="role_id"
                placeholder="Role"
                value={createDetails?.role_id}
                options={dropData?.role_id}
                required={
                  +createDetails?.tag && +createDetails?.tag !== 1
                    ? true
                    : false
                }
                className=""
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "role_id")
                }
                validationType="dropDown"
                validateSelf={
                  +createDetails?.tag && +createDetails?.tag !== 1
                    ? true
                    : false
                }
                error={false}
                errorMessage="Please select role"
              />
              <DropdownInput
                title="Domain"
                name="category"
                placeholder="Domain"
                value={createDetails?.category_id}
                options={dropData?.category_id}
                required={
                  +createDetails?.tag && +createDetails?.tag !== 1
                    ? true
                    : false
                }
                className=""
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "category_id")
                }
                validationType="dropDown"
                validateSelf={
                  +createDetails?.tag && +createDetails?.tag !== 1
                    ? true
                    : false
                }
                error={false}
                errorMessage="Please select domain"
              />
              <DropdownInput
                title="Transaction Type"
                name="transaction_type"
                placeholder="Transaction Type"
                value={createDetails?.transaction_type_id}
                options={dropData?.transaction_type_id}
                required={
                  +createDetails?.tag && +createDetails?.tag !== 1
                    ? true
                    : false
                }
                className=""
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "transaction_type_id")
                }
                validationType="dropDown"
                validateSelf={
                  +createDetails?.tag && +createDetails?.tag !== 1
                    ? true
                    : false
                }
                error={false}
                errorMessage="Please select transaction type"
              />
              <DropdownInput
                title="API"
                name="api"
                placeholder="API"
                value={createDetails?.api_version_id}
                options={dropData?.api_version_id}
                required={
                  +createDetails?.tag && +createDetails?.tag !== 1
                    ? true
                    : false
                }
                className=""
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "api_version_id")
                }
                validationType="dropDown"
                validateSelf={
                  +createDetails?.tag && +createDetails?.tag !== 1
                    ? true
                    : false
                }
                error={false}
                errorMessage="Please select vertical"
              />
            </div>
            <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p ">
              <FileUpload
                imageHandler={(data) => handleChange(data, "attachment")}
                multiple={true}
                className="remove-Lable"
                formatCriteria="PDF/Docx/Png & Max size 5 MB"
                maxFile={5}
                maxSize={5242880}
                initialSelectedFile={createDetails?.attachment}
                accept="application/pdf,application/docx,image/png"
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
