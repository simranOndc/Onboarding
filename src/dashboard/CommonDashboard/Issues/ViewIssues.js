import moment from "moment";
import { useContext, useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import AsyncDropdownInput from "../../../common/FormsFields/AsyncDropdownInput";
// import FileUpload from "../../../common/FormsFields/FileUpload/FileUpload";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import BackArrowIcon from "../../../common/icons/BackArrowIcon";
import EyeCross from "../../../common/icons/EyeCross";
import EyeShow from "../../../common/icons/EyeShow";
import CommonPopup from "../../../common/popup";
import StarRating from "../../../common/rating";
import SubmitBtn from "../../../common/submitBtn";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost, fileCallPost } from "../../../utils/api";
import {
  allowedTypes,
  getSLAIssuesColor,
  isEmpty,
  KEY_AGAINST_ME,
  KEY_DIRECT_CUSTOMER_ISSUES,
  KEY_ONDC_ISSUES,
  KEY_OTHER_CHANNEL,
} from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import { ResponseHistoryHTML, ViewDropDown } from "./styled";
import { tailwindClasess } from "./tailwindClasess";
import ViewForm from "./view-form";
import ResponseForm from "./view-form/responseform";
import { getUsersList, responseHistoryOptions } from "./constants";
import FileUpload from "../../../common/FormsFields/FileUpload/FileUpload-v2";
import { useReloadWarning } from "../../../common/useReloadWarning";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import JsonViewerModal from "../../../common/JsonViewerModal";

const {
  whiteWrapper,
  visibleWrapper,
  greyWrapper,
  blueWrapper,
  borderWrapper,
} = tailwindClasess;

const COMMON_OPTIONS = [
  { label: "Yes", value: 1 },
  { label: "No", value: 2 },
];

const ViewIssues = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const accessPermissions = useContext(PermissionContext)?.accessPermissions;

  const issueType = searchParams.get("issueType");
  const issueTab = searchParams.get("issueTab");
  const id = searchParams.get("grievanceId");
  const is_closed = searchParams.get("isClosed");
  const userData = useSelector((state) => state?.userDetails?.user) || {}; // Get user data
  const isAdmin = userData.is_admin; // Check if user is admin
  const organisationId = searchParams.get("organisationId");

  const [isReply, setIsReply] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [formData, setFormData] = useState({});
  const [viewFormData, setViewFormData] = useState({});
  const [genericDetails, setGenericDetails] = useState({});
  const [responseHistory, setResponseHistory] = useState([]);
  const [metaData, setMetaData] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [viewData, setViewData] = useState({});
  const [buyerOptionIsLoading, setBuyerOptionIsLoading] = useState(false); // Track loading state
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [isProceed, setIsProceed] = useState(false);
  const [usersList, setUsersList] = useState([]);
  const [showRaisedPopup, setShowRaisedPopup] = useState(false);
  const [raisedForPopupValue, setRaisedForPopupValue] = useState();
  const [, setIsFormDirty] = useReloadWarning();
  const [isAllHistory, setIsAllHistory] = useState(responseHistoryOptions[0]);
  const [viewJsonData, setViewJsonData] = useState(false);

  useEffect(() => {
    setIsFormDirty(isEdit || isReply);
  }, [isEdit, isReply, setIsFormDirty]);

  useEffect(() => {
    getMeta();
  }, []);

  const handleViewJson = () => {
    setViewJsonData(true);
  };

  const getMeta = async (raised_for_id = formData["raisedFor"]?.value) => {
    const payload = {
      grievance_id: id,
      issue_type_listing: issueType,
      raised_for_id: raised_for_id || "",
    };
    if (isAdmin) {
      payload["organisation_id"] = organisationId;
      payload["slug"] = `view-${issueTab}`;
    }
    const data = await apiCallPost(
      isAdmin ? URLS.ADMIN_VIEW_ISSUE_META : URLS.ISSUE_META,
      payload,
      true
    );
    if (data?.data?.status === "success") {
      setMetaData(data.data.data);
    }
  };

  const getFileData = (data) => {
    let fileData = [];
    data?.attachment?.forEach((file, index) => {
      fileData.push({
        filename: file?.name,
        url: data?.attachment_document_url[index],
        filetype: file?.mimetype,
        size: file?.size,
      });
    });
    return fileData;
  };

  useEffect(() => {
    const _viewFormData = JSON.parse(JSON.stringify(viewFormData));
    setGenericDetails(_viewFormData?.genericDetailBar);

    let _responseHistoryBar = [];
    _viewFormData?.responseHistoryBar?.forEach((item) => {
      _responseHistoryBar.push({
        ...item,
        attachment: getFileData(item),
      });
    });

    setResponseHistory(JSON.parse(JSON.stringify(_responseHistoryBar)));

    const _additionalDetails = _viewFormData?.issueAdditionDetailBar;
    let _formData = formData ? { ...formData } : {};
    _formData["summary"] = _viewFormData?.genericDetailBar?.summary;
    _formData["raisedFor"] = isEmpty(_formData["raisedFor"])
      ? {
          value: _viewFormData?.genericDetailBar?.raised_for_id,
          label: _viewFormData?.genericDetailBar?.raised_for,
        }
      : _formData["raisedFor"];
    _formData["raised_for_config_id"] = {
      label: metaData?.raisedForConfig?.find(
        (data) =>
          data.value === _viewFormData?.genericDetailBar?.raised_for_config_id
      )?.label,
      value: _viewFormData?.genericDetailBar?.raised_for_config_id,
    };
    _formData["isRaisedForEditable"] =
      _viewFormData?.genericDetailBar?.isRaisedForEditable;
    _formData["isAssigneeEditable"] = _additionalDetails?.isAssigneeEditable;
    _formData["grievance_id_text"] =
      _viewFormData?.genericDetailBar?.grievance_id_text;
    _formData["issue_category"] = {
      value: _additionalDetails?.issue_category_id,
      label: _additionalDetails?.issue_category_text,
    };
    _formData["issue_subcategory"] = {
      value: _additionalDetails?.issue_subcategory,
      label: _additionalDetails?.issue_subcategory_text,
    };
    // _formData["assign_to"] = isEmpty(_formData["assign_to"])
    //   ? metaData?.assignTo?.find(
    //       (item) => item?.value == _additionalDetails?.assign_to
    //     )
    //   : _formData["assign_to"];

    _formData["assign_to"] = metaData?.assignTo?.find(
      (item) => item?.value == _additionalDetails?.assign_to
    );
    _formData["expected_response_time"] =
      _formData["expected_response_time"] ||
      _additionalDetails?.expected_response_time;
    _formData["expected_resolution_time"] =
      _formData["expected_resolution_time"] ||
      _additionalDetails?.expected_resolution_time;
    _formData["isVisible"] = _formData["isVisible"] || false;
    _formData["status"] = isEmpty(_formData["status"])
      ? {
          value: _additionalDetails?.status,
          label: _additionalDetails?.status_text,
        }
      : _formData["status"];
    _formData["state"] = isEmpty(_formData["state"])
      ? {
          value: _additionalDetails?.state,
          label: _additionalDetails?.state_text,
        }
      : _formData["state"];
    _formData["Viewers"] = _additionalDetails?.Viewers;
    _formData["Linked_issue"] = _additionalDetails?.Linked_issue;
    _formData["tags"] = _additionalDetails?.tags;
    _formData["name"] = _additionalDetails?.name;
    _formData["email_address"] = _additionalDetails?.email;
    _formData["mobile"] = _additionalDetails?.mobile;
    _formData["registered_by"] = _additionalDetails?.registered_by;
    _formData["category"] = _additionalDetails?.category_ids;
    _formData["date_of_order"] = _additionalDetails?.order_date;
    _formData["order_id"] = _additionalDetails?.order_id;
    _formData["order_value"] = _additionalDetails?.order_value;
    _formData["grievance_ticket"] = _additionalDetails?.ticket_number;
    _formData["item_services"] = _additionalDetails?.item_name;
    _formData["name_seller"] = _additionalDetails?.seller_name;
    _formData["fassai_license"] = _additionalDetails?.fssai;
    _formData["detailed_description"] = _additionalDetails?.grievance_details;
    _formData["attachment"] = !isEmpty(_additionalDetails?.attachment)
      ? getFileData(_additionalDetails)
      : [];
    _formData["rating"] = _viewFormData?.rating || 0;
    _formData["api_call"] = {
      value: _additionalDetails?.api_call,
      label: _additionalDetails?.api_call_text,
    };
    _formData["more_details"] = {
      value: _additionalDetails?.compliance_details?.["more_details"],
      label: _additionalDetails?.compliance_details?.["more_details_text"],
    };
    _formData["provider_id"] =
      _additionalDetails?.compliance_details?.provider_id;
    _formData["sending_date"] =
      _additionalDetails?.compliance_details?.sending_date;
    _formData["transaction_id"] =
      _additionalDetails?.compliance_details?.transaction_id;
    _formData["exclusions"] = COMMON_OPTIONS?.find(
      (id) => id?.value == _additionalDetails?.compliance_details?.exclusions
    );
    _formData["nack"] = _additionalDetails?.compliance_details?.nack;
    _formData["rejection_report"] =
      _additionalDetails?.compliance_details?.rejection_report;
    _formData["evidence"] = COMMON_OPTIONS?.find(
      (id) => id?.value == _additionalDetails?.compliance_details?.evidence
    );
    _formData["visibility"] = COMMON_OPTIONS?.find(
      (id) => id?.value == _additionalDetails?.compliance_details?.visibility
    );
    _formData["seller_provider_id"] =
      _additionalDetails?.compliance_details?.seller_provider_id;
    _formData["treatment"] = COMMON_OPTIONS?.find(
      (id) => id?.value == _additionalDetails?.compliance_details?.treatment
    );
    _formData["logistics_disclosures"] = COMMON_OPTIONS?.find(
      (id) =>
        id?.value ==
        _additionalDetails?.compliance_details?.logistics_disclosures
    );
    _formData["url"] = _additionalDetails?.compliance_details?.url;
    setViewData(JSON.parse(JSON.stringify(_formData)));
    setFormData(JSON.parse(JSON.stringify(_formData)));
  }, [viewFormData, metaData]);

  useEffect(() => {
    if (id) {
      getViewFormData(); // Fetch user data on component mount
    } else {
      navigate(isAdmin ? "admin/issues" : "/issues");
    }
  }, [id, isAllHistory]);

  const getViewFormData = async (grievanceId = id) => {
    let payload = {
      grievance_id: grievanceId,
      issue_type_listing: issueType,
      is_edit: isAllHistory?.value,
    };
    if (isAdmin) {
      payload["organisation_id"] = organisationId;
      payload["slug"] = `view-${issueTab}`;
    }
    if (is_closed) {
      payload.is_closed = is_closed;
    }
    const data = await apiCallPost(
      isAdmin ? URLS.ADMIN_VIEW_FORM_ISSUES : URLS.VIEW_FORM_ISSUES,
      payload,
      true
    );
    if (data?.data?.status == "success") {
      setViewFormData(data?.data?.data);
      const user_payload = {
        raised_by_id: data?.data?.data?.genericDetailBar["portal_user_id"],
        raised_for_id: data?.data?.data?.genericDetailBar["raised_for_id"],
        issue_type: data?.data?.data?.genericDetailBar["issue_type"],
        raised_by_user_type:
          data?.data?.data?.genericDetailBar["raised_by_user_type"],
      };
      const _users = await getUsersList(isAdmin, user_payload);
      setUsersList(_users);
      return data?.data?.data;
    }
  };

  const handleChange = (value, field) => {
    if (field == "status") {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
        ["state"]: "",
        ["isVisible"]:
          value?.value == 3 && issueTab == KEY_DIRECT_CUSTOMER_ISSUES
            ? true
            : false,
      }));
    } else if (field == "expected_response_time") {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
        ["expected_resolution_time"]: "",
      }));
    } else if (field == "raisedFor") {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
        ["raised_for_config_id"]: "",
      }));
      if (value && genericDetails?.isRaisedForConfigEditable) {
        getMeta(value?.value || "");
      }
    } else if (field == "state") {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
        ["isVisible"]: value?.value == 4 ? false : formData["isVisible"],
      }));
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }));
    }
  };

  const loadBuyerOptions = (newInputValue, callback) => {
    const debouncedFetchOptions = debounce(getBuyerOptions, 1000);
    debouncedFetchOptions(newInputValue, callback);
  };

  const getBuyerOptions = async (inputValue = "", callback = () => {}) => {
    setBuyerOptionIsLoading(true);
    const payload = {
      grievance_id: id,
      organisation_id: organisationId,
      search: inputValue,
    };
    if (isAdmin) {
      payload["slug"] = `view-${issueTab}`;
    }
    const response = await apiCallPost(
      URLS.ADMIN_VIEW_ISSUE_META,
      payload,
      true,
      false
    );
    setBuyerOptionIsLoading(false);
    if (response?.status === 200 && response?.data?.status === "success") {
      let data = response?.data?.data || [];
      if (!inputValue) {
        setMetaData(data);
      }
      callback(data["raisedFor"]);
      return data["raisedFor"];
    }
    callback([]);
    return [];
  };

  let debounceTimerRef = "";
  const debounce = (func, delay) => {
    return (...args) => {
      if (debounceTimerRef) {
        clearTimeout(debounceTimerRef);
      }
      debounceTimerRef = setTimeout(() => {
        func(...args);
      }, delay);
    };
  };

  const isReplyDisable = useMemo(() => {
    let disable = false;
    if (isAdmin && accessPermissions && Array.isArray(accessPermissions)) {
      accessPermissions?.forEach((data) => {
        if (data.slug === issueTab) {
          disable = data.can_edit ? false : true;
        }
      });
    }
    return disable;
  }, [accessPermissions]);

  const cancelChanges = async () => {
    setIsEdit(false);
    const data = await getViewFormData();
    getMeta(data?.genericDetailBar?.raised_for_id);
  };

  const updateChanges = async () => {
    const payload = new FormData();
    payload.append("is_edit", true);
    payload.append("grievance_id", genericDetails?.grievance_id);
    // payload.append("message", formData?.type_details);
    payload.append(
      "mention_list",
      JSON.stringify(formData?.mention_list || [])
    );

    payload.append("expected_response_time", formData?.expected_response_time);
    payload.append(
      "expected_resolution_time",
      formData?.expected_resolution_time
    );
    payload.append("visible_to_customer", formData?.isVisible ? 1 : 0);
    payload.append("status", +formData?.status?.value);
    payload.append(
      "raised_for_id",
      formData["raisedFor"]?.value
        ? formData["raisedFor"]?.value
        : genericDetails.raised_for_id
    );
    payload.append("issue_type", genericDetails?.issue_type);
    payload.append("state", +formData?.state?.value);
    payload.append("assigned_to", formData?.assign_to?.value || null);
    if (formData["issue_subcategory"]?.value) {
      payload.append(
        "issue_subcategory_id",
        +formData["issue_subcategory"]?.value
      );
    }
    if (
      KEY_DIRECT_CUSTOMER_ISSUES !== issueTab &&
      formData["raised_for_config_id"]
    ) {
      payload.append(
        "raised_for_config_id",
        formData["raised_for_config_id"]?.value
      );
    }
    if (isAdmin) {
      payload.append("slug", `view-${issueTab}`);
    }

    const data = await fileCallPost(
      isAdmin ? URLS.ADMIN_REPLY_ISSUES : URLS.NP_REPLY_ISSUES,
      payload,
      true
    );
    setIsEdit(false);

    if (data?.data?.status == "success") {
      await getViewFormData(genericDetails?.grievance_id);
      getMeta();
      setIsSuccess(true);
      setShowMsg(data?.data?.data?.message);
      setIsReply(false);
    }
  };

  const isUpdateDisable = useMemo(() => {
    const fields = [
      "assign_to",
      "issue_subcategory",
      "raisedFor",
      "raised_for_config_id",
    ];
    const requiredFields = ["raisedFor", "issue_subcategory"];
    if (genericDetails?.isRaisedForConfigEditable) {
      requiredFields.push("raised_for_config_id");
    }
    const isAnyRequiredFieldEmpty = requiredFields.some(
      (field) => !formData?.[field] || isEmpty(formData?.[field])
    );
    if (isAnyRequiredFieldEmpty) return true;
    return fields.every(
      (field) =>
        JSON.stringify(formData?.[field]) === JSON.stringify(viewData?.[field])
    );
  }, [
    formData?.assign_to,
    formData?.issue_subcategory,
    formData["raisedFor"],
    formData["raised_for_config_id"],
  ]);

  return (
    <div
      className={
        isAdmin
          ? "admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p"
          : " "
      }
    >
      <div className="container">
        <div className="mb-12p flex flex-col md:flex-row justify-between pt-24p pb-12p mx-12p">
          <div className="flex align-center items-center text-[24px] font-bold w-full md:w-1/2">
            <button
              onClick={() =>
                navigate(`${isAdmin ? "/admin/issues" : "/issues"}`)
              }
              className="border border-1 border-[#F0F0F0] rounded-[3px] cursor-pointer flex"
            >
              <BackArrowIcon />
            </button>
            <div className="ml-[10px]">View Issue</div>
          </div>
          {(genericDetails?.is_rating_enabled || genericDetails?.rating) && (
            <StarRating
              initialRating={viewFormData?.genericDetailBar?.rating}
              initialFeedback={viewFormData?.genericDetailBar?.review}
              url={isAdmin ? URLS.ADMIN_ISSUE_RATING : URLS.NP_ISSUE_RATING}
              disable={viewFormData?.genericDetailBar?.rating}
              id={id}
              getViewFormData={getViewFormData}
            />
          )}

          {isEdit ? (
            <div className="flex align-center items-center">
              <div className="md:ml-1 md:w-auto ml-0 w-full cursor-pointer">
                <SubmitBtn
                  type="submit"
                  onClickFunc={() => cancelChanges()}
                  name="Cancel"
                  className="button-outline w-full"
                />
              </div>

              <div className="md:ml-1 md:w-auto ml-0 w-full cursor-pointer">
                <SubmitBtn
                  type="submit"
                  onClickFunc={() => updateChanges()}
                  name="Update"
                  className={`${isUpdateDisable && "disable"}`}
                />
              </div>
            </div>
          ) : (
            <div className="flex align-center items-center">
              {genericDetails?.status !== 4 && genericDetails?.status !== 5 && (
                <div className="md:ml-1 md:w-auto ml-0 w-full cursor-pointer">
                  <SubmitBtn
                    type="submit"
                    onClickFunc={() => setIsEdit(true)}
                    name="Edit"
                    className={`${
                      (isEdit || isReply || isReplyDisable) && "disable"
                    } button-outline w-full`}
                  />
                </div>
              )}
              {viewFormData?.isReplyButtonEnabled && (
                <div className="md:ml-1 md:w-auto ml-0 w-full cursor-pointer">
                  <SubmitBtn
                    type="submit"
                    onClickFunc={() => setIsReply(true)}
                    name="Reply"
                    className={`${(isReply || isReplyDisable) && "disable"}`}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        <div className={`mb-24p ${whiteWrapper}`}>
          <div className="w-full flex gap-12p flex-wrap md:flex-nowrap  items-center justify-between mb-24p">
            <div className="font-bold text-[#333333]">
              {genericDetails?.grievance_id_text +
                " - " +
                genericDetails?.summary}
            </div>
            <p className={getSLAIssuesColor(genericDetails?.status_text)}>
              {genericDetails?.status_text}
            </p>
          </div>

          <div className="w-full flex items-center mb-24p text-[#606161] font-bold flex-wrap">
            <span className="w-full sm:w-[15%] text-[#838383] font-normal">
              Raised By :
            </span>
            {genericDetails?.raised_by || " - "}
          </div>
          <div className="w-full flex items-center mb-24p text-[#606161] font-bold flex-wrap">
            <span className="w-full sm:w-[15%] text-[#838383] font-normal flex gap-[8px] items-center">
              Raised For
              {isAdmin && isEdit && genericDetails?.isRaisedForEditable && (
                <sup className="text-[#e12e2e]">*</sup>
              )}
              :
            </span>
            <span className="w-full md:w-[48%] flex justify-between">
              {((!isEdit || !genericDetails?.isRaisedForEditable) &&
                genericDetails?.raised_for) ||
                "  "}

              {isAdmin && isEdit && genericDetails?.isRaisedForEditable && (
                <ViewDropDown className="w-full">
                  <div className={`relative`}>
                    <AsyncDropdownInput
                      value={formData["raisedFor"] || {}}
                      onChange={(e) => handleChange(e, "raisedFor")}
                      options={metaData?.raisedFor || []}
                      placeholder={" "}
                      validateSelf={false}
                      required={false}
                      classNamePrefix={"highlight-dropdown"}
                      defaultOptions={metaData?.raisedFor || []}
                      loadOptions={(newInputValue, callback) =>
                        loadBuyerOptions(newInputValue, callback)
                      }
                      isLoading={buyerOptionIsLoading}
                      isMulti={false}
                      chips={false}
                      className="!mb-[0px]"
                    />
                    {!(
                      issueType === KEY_AGAINST_ME &&
                      issueTab === KEY_ONDC_ISSUES
                    ) &&
                      issueTab !== KEY_OTHER_CHANNEL &&
                      issueTab !== KEY_DIRECT_CUSTOMER_ISSUES && (
                        <button
                          onClick={() => setShowRaisedPopup(true)}
                          className="absolute bg-transparent top-[27px] md:top-[0] left-0 w-[calc(100%-16px)] ml-[8px] h-[44px] z-[10]"
                        ></button>
                      )}
                  </div>
                </ViewDropDown>
              )}
            </span>
          </div>
          {genericDetails?.isRaisedForConfigEditable ||
          genericDetails?.raised_for_config_id ? (
            <div className="w-full flex items-center mb-24p text-[#606161] font-bold flex-wrap">
              <span className="w-full sm:w-[15%] text-[#838383] font-normal flex gap-[8px] items-center">
                Raised For Config
                {isEdit && genericDetails?.isRaisedForConfigEditable && (
                  <sup className="text-[#e12e2e]">*</sup>
                )}
                :
              </span>

              <span className="w-full md:w-[48%] flex justify-between break-all">
                {((!isEdit || !genericDetails?.isRaisedForConfigEditable) &&
                  metaData?.raisedForConfig?.find(
                    (data) =>
                      data.value === genericDetails?.raised_for_config_id
                  )?.label) ||
                  "  "}
                {isEdit && genericDetails?.isRaisedForConfigEditable && (
                  <ViewDropDown className="w-full">
                    <div className={`relative`}>
                      <AsyncDropdownInput
                        value={formData["raised_for_config_id"] || {}}
                        onChange={(e) =>
                          handleChange(e, "raised_for_config_id")
                        }
                        options={metaData?.raisedForConfig || []}
                        placeholder={" "}
                        validateSelf={false}
                        classNamePrefix={"highlight-dropdown"}
                        required={false}
                        defaultOptions={metaData?.raisedForConfig || []}
                        loadOptions={(newInputValue, callback) =>
                          loadBuyerOptions(newInputValue, callback)
                        }
                        isLoading={buyerOptionIsLoading}
                        isMulti={false}
                        chips={false}
                        className="!mb-[0px]"
                      />
                    </div>
                  </ViewDropDown>
                )}
              </span>
            </div>
          ) : (
            ""
          )}
          <div className="w-full flex items-center text-[#606161] font-bold flex-wrap mb-[24px]">
            <span className="w-full sm:w-[15%] text-[#838383] font-normal">
              Created On :
            </span>
            {genericDetails?.created_on
              ? moment(genericDetails?.created_on).format("DD/MM/YYYY  HH:mm")
              : " - "}
          </div>
          <div className="w-full flex items-center text-[#606161] font-bold flex-wrap">
            <span className="w-full sm:w-[15%] text-[#838383] font-normal">
              Issue Type :
            </span>
            {genericDetails?.issue_type_text || " - "}
          </div>
        </div>

        {isReply && (
          <div className={blueWrapper}>
            <ResponseForm
              setIsReply={setIsReply}
              replyFormData={formData}
              handleChange={handleChange}
              metaData={metaData}
              setIsSuccess={setIsSuccess}
              setShowMsg={setShowMsg}
              genericDetails={genericDetails}
              getViewFormData={getViewFormData}
              viewData={viewData}
              setReplyFormData={setFormData}
              isAdmin={isAdmin}
              issueType={issueType}
              issueTab={issueTab}
              setConfirmVisible={setConfirmVisible}
              isProceed={isProceed}
              setIsProceed={setIsProceed}
              usersList={usersList}
            />
          </div>
        )}
        <div className={`mb-24p ${whiteWrapper}`}>
          <ViewForm
            issueType={issueType}
            issueTab={issueTab}
            formData={formData}
            setFormData={setFormData}
            handleChange={handleChange}
            isEdit={isEdit}
            metaData={metaData}
            grievanceId={id}
            organisationId={organisationId}
            getViewFormData={getViewFormData}
            viewData={viewData}
            isAdmin={isAdmin}
            getMetaData={getMeta}
            is_closed={is_closed}
          />
          <div>
            {!isEmpty(
              viewFormData?.issueAdditionDetailBar?.extra_api_field
            ) && (
              <div
                onClick={() => handleViewJson()}
                className="inline-block text-[#00AEEF] font-bold text-[18px] cursor-pointer mb-[12px]"
              >
                View Json
              </div>
            )}
            <div className="flex justify-between">
              <strong className="mb-[16px]">Response History</strong>
              <DropdownInput
                title=""
                name="responseHistory"
                placeholder=""
                value={isAllHistory}
                options={responseHistoryOptions}
                className=""
                onChange={(selectedOption) => setIsAllHistory(selectedOption)}
              />
            </div>

            {responseHistory?.map((item) => {
              return (
                <div
                  key={item?.response_provided_on}
                  className={
                    item?.color == "pink"
                      ? visibleWrapper
                      : item?.color == "white"
                      ? borderWrapper
                      : greyWrapper
                  }
                >
                  <div className="mb-12p flex items-start text-sm justify-between gap-1">
                    <span className="text-colorLightBlack">
                      <strong>{item?.response_given_by}</strong> wrote:
                    </span>
                    <span className="text-colorDarkGrey text-sm">
                      {item?.response_provided_on
                        ? moment(item?.response_provided_on).format(
                            "DD/MM/YYYY, HH:mm"
                          )
                        : " - "}
                    </span>
                  </div>
                  {/* Render "details_added" with line breaks by replacing \r\n with <br /> tags */}
                  <ResponseHistoryHTML
                    className="text-sm mb-12p"
                    dangerouslySetInnerHTML={{
                      __html: item?.details_added?.replace(
                        /(?:\r\n|\r|\n)/g,
                        "<br />"
                      ),
                    }}
                  ></ResponseHistoryHTML>
                  {!isEmpty(item?.attachment) && (
                    <div className={""}>
                      {/* <div className={""}>Attachments</div> */}
                      <FileUpload
                        multiple={true}
                        className=""
                        formatCriteria=""
                        maxFile={10}
                        maxSize={20 * 1024 * 1024}
                        initialSelectedFile={item?.attachment || []}
                        accept={allowedTypes.join(",")}
                        docPreView={true}
                        // disable={true}
                        downloadIcon={true}
                        deleteIcon={false}
                        hideField={true}
                      />
                    </div>
                  )}

                  <div className="flex border-t border-[#60616133] mt-[12px] p-[8px_12px_8px_12px] flex justify-between flex-wrap gap-[8px]">
                    {item?.modified_fields?.assigned_to ? (
                      <div className="text-sm font-bold text-[#484D68] md:w-auto w-full">
                        <span className={` font-normal mr-16p shrink-0`}>
                          Assign To:
                        </span>
                        <span
                          className={`${
                            item?.modified_fields?.assigned_to
                              ? "text-[#00AEEF]"
                              : "text-[#333333]"
                          } inline-flex`}
                        >
                          {item?.modified_fields?.assigned_to}
                        </span>
                      </div>
                    ) : (
                      ""
                    )}
                    {item?.modified_fields?.raised_for && (
                      <div className="text-sm font-bold text-[#484D68] md:w-auto w-full">
                        <span className={` font-normal mr-16p shrink-0`}>
                          Raised For:
                        </span>
                        <span
                          className={`${
                            item?.modified_fields?.raised_for
                              ? "text-[#00AEEF]"
                              : "text-[#333333]"
                          } inline-flex`}
                        >
                          {item?.modified_fields?.raised_for}
                        </span>
                      </div>
                    )}
                    {item?.modified_fields?.raised_for_config_id && (
                      <div className="text-sm font-bold text-[#484D68] md:w-auto w-full">
                        <span className={` font-normal mr-16p shrink-0`}>
                          Raised For Config:
                        </span>
                        <span
                          className={`${
                            item?.modified_fields?.raised_for_config_id
                              ? "text-[#00AEEF]"
                              : "text-[#333333]"
                          } inline-flex`}
                        >
                          {item?.modified_fields?.raised_for_config_id}
                        </span>
                      </div>
                    )}
                    {item?.modified_fields?.issue_subcategory && (
                      <div className="text-sm font-bold text-[#484D68] md:w-auto w-full">
                        <span className={` font-normal mr-16p shrink-0`}>
                          Issue Subcategory:
                        </span>
                        <span
                          className={`${
                            item?.modified_fields?.issue_subcategory
                              ? "text-[#00AEEF]"
                              : "text-[#333333]"
                          } inline-flex`}
                        >
                          {
                            metaData?.issue_subcategory?.find(
                              (xItem) =>
                                xItem?.value ==
                                item?.modified_fields?.issue_subcategory
                            )?.label
                          }
                        </span>
                      </div>
                    )}
                    <div className="text-sm font-bold text-[#484D68] md:w-auto w-full">
                      <span className={` font-normal mr-16p shrink-0`}>
                        Expected Response Time:
                      </span>
                      <span
                        className={`${
                          item?.modified_fields?.expected_response_time
                            ? "text-[#00AEEF]"
                            : "text-[#333333]"
                        } inline-flex`}
                      >
                        {item?.expected_response_time
                          ? moment(item?.expected_response_time).format(
                              "DD/MM/YYYY, HH:mm"
                            )
                          : " - "}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-[#484D68] md:w-auto w-full">
                      <span className={` font-normal mr-16p shrink-0`}>
                        Expected Resolution Time:
                      </span>
                      <span
                        className={`${
                          item?.modified_fields?.expected_resolution_time
                            ? "text-[#00AEEF]"
                            : "text-[#333333]"
                        } inline-flex`}
                      >
                        {item?.expected_resolution_time
                          ? moment(item?.expected_resolution_time).format(
                              "DD/MM/YYYY, HH:mm"
                            )
                          : " - "}
                      </span>
                    </div>
                    <div
                      className={`
                          "text-[#838383] text-sm font-bold md:w-auto w-full`}
                    >
                      <span className="text-[#838383] font-normal mr-16p shrink-0">
                        Status:
                      </span>
                      <span
                        className={`inline-flex ${
                          item?.modified_fields?.status
                            ? "text-[#00AEEF]"
                            : "text-[#333333]"
                        }`}
                      >
                        {item?.status_text}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-[#484D68] md:w-auto w-full">
                      <span className="text-[#838383] font-normal mr-16p shrink-0">
                        State:
                      </span>
                      <span
                        className={`inline-flex ${
                          item?.modified_fields?.state
                            ? "text-[#00AEEF]"
                            : "text-[#333333]"
                        }`}
                      >
                        {item?.state_text}
                      </span>
                    </div>
                  </div>

                  {issueTab === KEY_DIRECT_CUSTOMER_ISSUES && (
                    <div className="text-sm font-normal text-[#838383] mt-12p ">
                      <span className="font-normal mr-8p shrink-0">
                        {item?.visible_to_customer == 1 ? (
                          <EyeShow />
                        ) : (
                          <span className="relative top-[4px]">
                            <EyeCross />
                          </span>
                        )}
                      </span>
                      <span className="inline-flex">
                        {item?.visible_to_customer == 0 && "Not"} Visible to
                        Customer
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
          heading="Successfully submitted"
        />
      )}
      {confirmVisible && (
        <CommonPopup
          setShowInfo={setConfirmVisible}
          title=""
          description=""
          // descriptionClass={descBody}
          submitBtn={false}
          url=""
          className="md:max-w-[663px]"
        >
          <div className="block">
            Note: The response would not be visible to customer. Do you want to
            make it visible to customer?
            <div className="p-24p pt-20p flex justify-center">
              <div className="w-full mx-[10px] md:w-1/2">
                <SubmitBtn
                  type="button"
                  name="Yes, make it visible to customer"
                  onClickFunc={() => {
                    setFormData({ ...formData, ["isVisible"]: true });
                    setIsProceed(true);
                  }}
                />
              </div>
              <div className="w-full mx-[10px] md:w-1/2">
                <SubmitBtn
                  type="button"
                  className="button-outline"
                  name="No, proceed with my selection"
                  onClickFunc={() => {
                    setFormData({ ...formData, ["isVisible"]: false });
                    setIsProceed(true);
                  }}
                />
              </div>
            </div>
          </div>
        </CommonPopup>
      )}
      {showRaisedPopup && (
        <CommonPopup
          callbackFn={() => {
            setRaisedForPopupValue("");
            setShowRaisedPopup(false);
          }}
          title="Raised for"
          btnOneClass="button-outline"
          setShowInfo={setShowRaisedPopup}
          className={`!w-[720px]`}
        >
          <div
            className={`pt-[4px] relative min-h-[250px] flex flex-col w-full`}
          >
            <AsyncDropdownInput
              value={raisedForPopupValue || ""}
              onChange={(selectedOption) => {
                setRaisedForPopupValue(selectedOption);
              }}
              options={metaData?.raisedFor || []}
              placeholder={
                "Search using Org details, App/Website name or Subscriber id"
              }
              validateSelf={false}
              SHOW_PLACEHOLDER={false}
              required={false}
              defaultOptions={metaData?.raisedFor || []}
              loadOptions={(newInputValue, callback) =>
                loadBuyerOptions(newInputValue, callback)
              }
              isLoading={buyerOptionIsLoading}
              isMulti={false}
              chips={false}
              className="!mb-[0px]"
              classNamePrefix={"bordered-option"}
            />
            <div>{raisedForPopupValue?.label}</div>
            <div className="md:flex flex-wrap gap-1 w-full justify-center pb-[24px] mt-0 items-end mt-auto">
              <SubmitBtn
                name="Cancel"
                type="button"
                className="button-outline"
                wrapperClass="flex-[0_0_300px] mb-[24px]  md:mb-0"
                onClickFunc={() => {
                  setRaisedForPopupValue("");
                  setShowRaisedPopup(false);
                }}
              />
              <SubmitBtn
                name="Submit"
                type="button"
                onClickFunc={() => {
                  handleChange(raisedForPopupValue, "raisedFor");
                  setShowRaisedPopup(false);
                  setRaisedForPopupValue("");
                }}
                className={`${!raisedForPopupValue?.value && "disable"} w-full`}
                wrapperClass="flex-[0_0_300px]"
              />
            </div>
          </div>
        </CommonPopup>
      )}

      {viewJsonData && (
        <JsonViewerModal
          setShowInformationPopUp={() => setViewJsonData(null)}
          title="View JSON"
          jsonData={viewFormData?.issueAdditionDetailBar?.extra_api_field}
        />
      )}
    </div>
  );
};

export default ViewIssues;
