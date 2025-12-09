import { useContext, useEffect, useRef, useState } from "react";
import AsyncDropdownInput from "../../../../../common/FormsFields/AsyncDropdownInput";
import DateInput from "../../../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../../../common/FormsFields/DropdownInput";
import RadioboxInput from "../../../../../common/FormsFields/RadioboxInput/RadioboxInput";
import TextInput from "../../../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../../../common/icons/CloseIcon";
import PlusIcon from "../../../../../common/icons/PlusIcon";
import CommonPopup from "../../../../../common/popup";
import SubmitBtn from "../../../../../common/submitBtn";
import { apiCallPost } from "../../../../../utils/api";
import {
  isEmpty,
  KEY_DIRECT_CUSTOMER_ISSUES,
  KEY_ONDC_ISSUES,
  KEY_PARTICIPANT_ISSUES,
} from "../../../../../utils/common";
import { URLS } from "../../../../../utils/endpoints";
import { tailwindClasess } from "../tailwindClasess";
import moment from "moment";
import { PermissionContext } from "../../../../../context/roleAccessPermissions/accessContext";
import RedirectIcon from "../../../../../common/icons/RedirectIcon";

const { first_field, middle_field, rows, descBody } = tailwindClasess;

const LINKEDISSUESPOPUP = "LINKED_ISSUES";
const VIEWERISSUESPOPUP = "VIEWER_ISSUES";

const StaticFields = (props) => {
  const {
    issueCategory,
    issueType,
    formData,
    setFormData,
    handleChange,
    isEdit,
    metaData,
    grievanceId,
    getViewFormData,
    viewData,
    isAdmin,
    RAISE_FORM,
    is_closed = false,
    getMetaData = () => {},
  } = props;
  const accessPermissions = useContext(PermissionContext)?.accessPermissions;
  const [showPopup, setShowPopup] = useState("");
  const [issuesValue, setIssuesValue] = useState({});
  const [linkedIssue, setLinkedIssue] = useState([]);
  // const [viewerIssue, setViewerIssue] = useState([]);
  const [tagsIssue, setTagsIssue] = useState([]);
  const [optionLinked, setOptionLinked] = useState([]);
  // const [optionView, setOptionView] = useState([]);
  const [tagInput, setTagInput] = useState();
  const [isRaisedForLoading, setIsRaisedForLoading] = useState(false);
  const debounceTimerRef = useRef(null);
  const [tabPermission, setTabPermission] = useState({});
  const [showRaisedPopup, setShowRaisedPopup] = useState(false);
  const [raisedForPopupValue, setRaisedForPopupValue] = useState();
  useEffect(() => {
    if (RAISE_FORM) {
      getPermissions();
    }
  }, [accessPermissions]);

  const getPermissions = () => {
    let permissions = {};
    if (isAdmin) {
      permissions = {
        [KEY_ONDC_ISSUES]: true,
      };
    } else {
      permissions = {
        [KEY_ONDC_ISSUES]:
          accessPermissions?.["manage-issues"]?.[KEY_ONDC_ISSUES],
        [KEY_PARTICIPANT_ISSUES]:
          accessPermissions?.["manage-issues"]?.[KEY_PARTICIPANT_ISSUES],
      };
    }
    setTabPermission(permissions);
  };

  useEffect(() => {
    let _linkedIssue = [];
    let _optionLinkedIssue = [];

    // Create a Set of formData.Linked_issue values for quick lookup
    const linkedIssueSet = new Set(formData?.Linked_issue);
    if (RAISE_FORM) {
      let _formData = { ...formData };

      if (metaData?.raised_by_config?.length === 1) {
        _formData.raised_by_config = metaData?.raised_by_config?.[0];
      }
      if (metaData?.raised_for_config?.length === 1) {
        _formData.raised_for_config = metaData?.raised_for_config?.[0];
      }
      if (viewData?.issue_category && !metaData?.issue_subcategory?.length) {
        _formData.issue_subcategory = { label: "Not Specified", value: "0" };
      }
      if (
        !tabPermission?.[KEY_ONDC_ISSUES] ||
        !tabPermission?.[KEY_PARTICIPANT_ISSUES]
      ) {
        if (tabPermission?.[KEY_ONDC_ISSUES]) {
          _formData.issue_type = KEY_ONDC_ISSUES;
        } else if (tabPermission?.[KEY_PARTICIPANT_ISSUES]) {
          _formData.issue_type = KEY_PARTICIPANT_ISSUES;
        }
      }

      //
      const queryParams = new URLSearchParams(window.location.search);
      if (!_formData?.raised_by_config && metaData?.raised_by_config?.length) {
        const raise_by_config_id = queryParams.get("raise_by_config");
        if (raise_by_config_id) {
          _formData.raised_by_config = metaData?.raised_by_config.find(
            (data) => data.value === +raise_by_config_id
          );
        }
      }
      const call = queryParams.get("call");
      if (call) {
        if (tabPermission?.[KEY_ONDC_ISSUES] && !_formData.issue_type) {
          _formData.issue_type = KEY_ONDC_ISSUES;
        }
        if (!_formData?.raised_for && metaData?.raised_for?.length) {
          const raised_for_id = call === "integration" ? 34 : 39;
          _formData.raised_for = metaData?.raised_for.find(
            (data) => data.value === raised_for_id
          );
        }
        if (!_formData?.issue_category && metaData?.issue_category?.length) {
          const issue_category_id = call === "integration" ? 19 : 15;
          let _category = metaData?.issue_category.find(
            (data) => data.value === issue_category_id
          );
          _formData.issue_category = _category;
          if (_category?.expected_resolution_time) {
            _formData.expected_resolution_time = moment()
              .add("hours", _category?.expected_resolution_time)
              .set({ hour: 23, minute: 59 });
          }
          if (_category?.expected_response_time) {
            _formData.expected_response_time = moment()
              .add("hours", _category?.expected_response_time)
              .set({ hour: 23, minute: 59 });
          }
        }
      }

      setFormData(_formData);
    }

    metaData?.[RAISE_FORM ? "Linked_issue" : "linkedIssues"]?.forEach(
      (item) => {
        // Check if the current item value exists in formData.Linked_issue
        if (linkedIssueSet.has(item?.value)) {
          _linkedIssue.push(item);
        } else if (item?.label !== formData["grievance_id_text"]) {
          _optionLinkedIssue.push(item);
        }
      }
    );

    setOptionLinked(_optionLinkedIssue);
    setLinkedIssue(_linkedIssue);

    // let _viewerIssue = [];
    // let _optionViewer = [];

    // Create a Set of formData.viewers values for quick lookup
    // const viewIssueSet = new Set(
    //   isEmpty(formData?.Viewers) ? [] : formData?.Viewers
    // );

    // metaData?.viewers?.forEach((item) => {
    //   if (viewIssueSet.has(item?.value)) {
    //     _viewerIssue.push(item);
    //   } else {
    //     _optionViewer.push(item);
    //   }
    // });

    // setOptionView(_optionViewer);
    // setViewerIssue(_viewerIssue);
    setTagsIssue(formData["tags"] || []);
    setIssuesValue({ ...issuesValue, ["ondc_tag"]: formData["tags"] || [] });
  }, [
    metaData,
    formData?.Linked_issue,
    formData?.Viewers,
    formData?.tags,
    tabPermission,
  ]);

  const getViewersLinkedData = async (
    grievanceId = grievanceId,
    viewerIssue = formData?.Viewers,
    linkedIssues = formData?.Linked_issue,
    tags = formData?.tags || []
  ) => {
    let payload = {};
    payload.grievance_id = grievanceId;
    payload.linked_issue = [...new Set(linkedIssues)];
    payload.viewers = [...new Set(viewerIssue)];
    if (isAdmin) {
      payload["tags"] = tags;
      payload["grievance_id"] = grievanceId;
    }
    let url = isAdmin ? URLS.ADMIN_VIEWERS_LINKED : URLS.NP_VIEWERS_LINKED;
    const data = await apiCallPost(url, payload, true);
    if (data?.data?.status == "success") {
      getViewFormData();
    }
  };

  // const viewerIssuesClose = (item) => {
  //   let _formData = [...formData["Viewers"]];
  //   const viewerFlt = _formData?.filter((xItem) => xItem != item?.value);
  //   if (RAISE_FORM) {
  //     setFormData({ ...formData, Viewers: viewerFlt });
  //   } else {
  //     getViewersLinkedData(grievanceId, viewerFlt);
  //   }
  // };

  const linkedIssuesClose = (item) => {
    let _formData = [...formData.Linked_issue];
    const linkedFlt = _formData?.filter((xItem) => xItem != item?.value);
    if (RAISE_FORM) {
      setFormData({ ...formData, Linked_issue: linkedFlt });
    } else {
      getViewersLinkedData(grievanceId, formData?.Viewers, linkedFlt);
    }
  };

  const ondcTagIssues = (index) => {
    let _formData = [...formData.tags];
    const tagFlt = _formData.filter((_, i) => i !== index);
    if (RAISE_FORM) {
      setFormData({ ...formData, tags: tagFlt });
    } else {
      getViewersLinkedData(
        grievanceId,
        formData?.Viewers,
        formData.Linked_issue,
        tagFlt
      );
    }
  };

  const handleDropdownChange = (value, name) => {
    setIssuesValue((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const saveHandler = () => {
    let _viewers = [];
    let _linked_issue = [];
    let _ondcTag_issue = [];
    if (formData["Viewers"]) {
      _viewers = [...formData["Viewers"]];
    }
    issuesValue?.viewer_issue?.forEach((element) => {
      _viewers.push(element?.value);
    });

    if (formData["Linked_issue"]) {
      _linked_issue = [...formData["Linked_issue"]];
    }
    issuesValue?.linked_issues?.forEach((element) => {
      _linked_issue.push(element?.value);
    });

    if (issuesValue["ondc_tag"]) {
      _ondcTag_issue = [...issuesValue["ondc_tag"]];
    }
    setFormData({
      ...formData,
      ["Viewers"]: _viewers,
      ["Linked_issue"]: _linked_issue,
      ["tags"]: _ondcTag_issue,
    });
    if (!RAISE_FORM) {
      getViewersLinkedData(
        grievanceId,
        _viewers,
        _linked_issue,
        _ondcTag_issue
      );
    }
    setShowPopup("");
  };

  const handleKeyPress = (e) => {
    let _tag = [];
    if (issuesValue["ondc_tag"]) {
      _tag = [...issuesValue["ondc_tag"]];
    }
    if (e.key === "Enter") {
      setTagInput("");
      const { name, value } = e.target;
      _tag.push(value);
      handleDropdownChange(_tag, name);
    }
  };

  const tagDeleteHandler = (index) => {
    let _ondcTag = [...issuesValue["ondc_tag"]];
    _ondcTag.splice(index, 1);
    setIssuesValue({ ...issuesValue, ["ondc_tag"]: _ondcTag });
  };

  const debounce = (func, delay) => {
    return (...args) => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      debounceTimerRef.current = setTimeout(() => {
        func(...args);
      }, delay);
    };
  };
  const loadBuyerOptions = (newInputValue, callback) => {
    const debouncedFetchOptions = debounce(getMetaData, 1000);
    setIsRaisedForLoading(true);
    debouncedFetchOptions(newInputValue, callback, false);
    setIsRaisedForLoading(false);
  };

  const removeUserFromMention = async (item) => {
    const _updated = metaData?.mentionList.filter(
      (data) => data.id !== item.id
    );
    const payload = { mention_list: _updated, grievance_id: +grievanceId };
    const response = await apiCallPost(URLS.NP_REMOVE_MENTION, payload, true);
    if (response?.data?.status === "success") {
      getMetaData();
    }
  };

  return (
    <>
      {RAISE_FORM ? (
        <div className="w-full">
          <DropdownInput
            title="Raised by Config"
            name="raised_by_config"
            placeholder="Raised by Config"
            value={formData?.raised_by_config || ""}
            options={metaData.raised_by_config}
            SHOW_PLACEHOLDER={false}
            onChange={(selectedOption) =>
              handleChange(selectedOption, "raised_by_config")
            }
            required
          />
        </div>
      ) : (
        ""
      )}
      <div className={rows}>
        {RAISE_FORM ? (
          <div className="mb-[24px] px-[8px]">
            <div className="text-[#606161] mb-[16px] font-bold w-full">
              Select Issue Type
            </div>

            <div className="flex flex-center gap-[16px]">
              {tabPermission?.[KEY_ONDC_ISSUES] ? (
                <div
                  className={`border rounded-lg py-[10px] px-[12px] ${
                    formData?.issue_type === KEY_ONDC_ISSUES
                      ? "bg-bgDarkBlue/10 border-colorDarkBlue"
                      : "border-colorGrey/20"
                  }`}
                >
                  <RadioboxInput
                    name="environment"
                    value={KEY_ONDC_ISSUES}
                    label="ONDC Issues"
                    id={KEY_ONDC_ISSUES}
                    checked={formData?.issue_type === KEY_ONDC_ISSUES}
                    onChange={() => {
                      handleChange(KEY_ONDC_ISSUES, "issue_type");
                    }}
                  />
                </div>
              ) : (
                ""
              )}

              {!isAdmin && tabPermission?.[KEY_PARTICIPANT_ISSUES] ? (
                <div
                  className={`border rounded-lg py-[10px] px-[12px] ${
                    formData?.issue_type === KEY_PARTICIPANT_ISSUES
                      ? "bg-bgDarkBlue/10 border-colorDarkBlue"
                      : "border-colorGrey/20"
                  }`}
                >
                  <RadioboxInput
                    name="environment"
                    value={KEY_PARTICIPANT_ISSUES}
                    label="Other Participant Issues"
                    id={KEY_PARTICIPANT_ISSUES}
                    checked={formData?.issue_type === KEY_PARTICIPANT_ISSUES}
                    onChange={() => {
                      handleChange(KEY_PARTICIPANT_ISSUES, "issue_type");
                    }}
                  />
                </div>
              ) : (
                ""
              )}
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={rows}>
        {RAISE_FORM || formData?.issue_type ? (
          <div className={`relative ${middle_field}`}>
            <AsyncDropdownInput
              title="Raised for"
              name="raised_for"
              placeholder="Raised for"
              value={formData?.raised_for || ""}
              onChange={(selectedOption) =>
                handleChange(selectedOption, "raised_for")
              }
              required={true}
              defaultOptions={metaData?.raised_for}
              loadOptions={loadBuyerOptions}
              className="w-full"
              isLoading={isRaisedForLoading}
              validateSelf={true}
              SHOW_PLACEHOLDER={false}
              errorMessage="Please select Raised for"
            />
            {(isAdmin || formData?.issue_type === KEY_PARTICIPANT_ISSUES) && (
              <button
                onClick={() => setShowRaisedPopup(true)}
                className="absolute bg-transparent top-[27px] md:top-[0] left-0 w-[calc(100%-16px)] ml-[8px] h-[44px] z-[10]"
              ></button>
            )}
          </div>
        ) : (
          ""
        )}
        {RAISE_FORM || formData?.raised_for ? (
          <div className={first_field}>
            <DropdownInput
              title="Raised for Config"
              name="raised_for_config"
              placeholder="Raised for Config"
              value={formData?.raised_for_config || ""}
              options={metaData?.raised_for_config}
              SHOW_PLACEHOLDER={false}
              onChange={(selectedOption) =>
                handleChange(selectedOption, "raised_for_config")
              }
              required={true}
              validateSelf={true}
              errorMessage="Please select Raised for Config"
            />
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={` mb-[24px] mx-[8px] ${rows}`}>
        <a
          href={process.env.REACT_APP_ISSUE_CATEGORY_SUBCATEGORY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-pointer font-bold text-colorDarkBlue"
        >
          Learn more about issue categories & sub-categories <RedirectIcon />
        </a>
      </div>
      <div className={rows}>
        <div className={first_field}>
          <DropdownInput
            title="Issue Category"
            name="issue_category"
            placeholder="Issue Category"
            value={viewData?.issue_category || ""}
            options={metaData?.issue_category}
            SHOW_PLACEHOLDER={false}
            onChange={(selectedOption) => {
              handleChange(selectedOption, "issue_category");
            }}
            isDisabled={!RAISE_FORM}
            required={true}
            validateSelf={true}
            errorMessage="Please select Issue Category"
          />
        </div>
        <div className={middle_field}>
          <DropdownInput
            title="Issue Subcategory"
            name="issue_subcategory"
            placeholder="Issue Subcategory"
            SHOW_PLACEHOLDER={false}
            value={
              issueType == KEY_DIRECT_CUSTOMER_ISSUES
                ? { label: "Not Specified", value: "0" }
                : formData?.issue_subcategory || ""
            }
            options={
              metaData?.issue_subcategory?.length
                ? metaData?.issue_subcategory
                : RAISE_FORM && viewData?.issue_category
                ? [{ label: "Not Specified", value: "0" }]
                : []
            }
            onChange={(selectedOption) =>
              handleChange(selectedOption, "issue_subcategory")
            }
            classNamePrefix={
              isEdit && !RAISE_FORM && issueType !== KEY_DIRECT_CUSTOMER_ISSUES
                ? "highlight-dropdown"
                : ""
            }
            isDisabled={
              isEdit ? issueType == KEY_DIRECT_CUSTOMER_ISSUES : !RAISE_FORM
            }
            required={true}
            validateSelf={true}
            errorMessage="Please select Issue Subcategory"
          />
        </div>
      </div>
      <div className={rows}>
        {!RAISE_FORM && (
          <div className={first_field}>
            <DropdownInput
              title="Assigned To"
              name="assign_to"
              placeholder="Assigned To"
              value={formData?.assign_to || ""}
              options={metaData?.assignTo}
              classNamePrefix={
                isEdit && formData?.isAssigneeEditable && "highlight-dropdown"
              }
              SHOW_PLACEHOLDER={false}
              onChange={(selectedOption) =>
                handleChange(selectedOption, "assign_to")
              }
              isDisabled={isEdit && formData?.isAssigneeEditable ? false : true}
            />
          </div>
        )}
        <div className={`mb-24p ${middle_field}`}>
          <DateInput
            name="Expected Response Time"
            passDateToComponent={(e) =>
              handleChange(e, "expected_response_time")
            }
            selectedDate={
              viewData?.expected_response_time
                ? new Date(viewData?.expected_response_time)
                : !RAISE_FORM
                ? new Date()
                : ""
            }
            dateFormat="dd/MM/yyyy HH:mm"
            disabled={!RAISE_FORM}
            SHOW_PLACEHOLDER={false}
            showTimeSelect={true}
            minDate={RAISE_FORM ? new Date() : ""}
            maxDate={RAISE_FORM ? new Date(moment().add(10, "days")) : ""}
            required={true}
            validationType="date"
            errorMessage="Select valid Expected Response Time"
          />
        </div>
        <div className={`mb-24p ${first_field}`}>
          <DateInput
            name="Expected Resolution Time"
            passDateToComponent={(e) =>
              handleChange(e, "expected_resolution_time")
            }
            selectedDate={
              viewData?.expected_resolution_time
                ? new Date(viewData?.expected_resolution_time)
                : !RAISE_FORM
                ? new Date()
                : ""
            }
            dateFormat="dd/MM/yyyy HH:mm"
            disabled={!RAISE_FORM}
            required={true}
            minDate={RAISE_FORM ? new Date() : ""}
            maxDate={RAISE_FORM ? new Date(moment().add(30, "days")) : ""}
            showTimeSelect={true}
            SHOW_PLACEHOLDER={false}
            validationType="date"
            errorMessage="Select valid Expected Resolution Time"
          />
        </div>
      </div>

      <div className={rows}>
        {/* <div className={first_field}>
          <div className="text-[14px] cursor-text text-[#838383]">Viewers</div>
          <div className={`flex flex-wrap ${is_closed && "disable"}`}>
            {viewerIssue?.map((item) => {
              return (
                <div
                  key={item?.value}
                  className={`pt-6p flex flex-wrap mb-24p `}
                >
                  <span className="flex pl-4p py-[1px] rounded-[4px] text-sm mr-[5px] w-auto mb-[5px] text-colorDarkBlue bg-bgDarkBlue/10">
                    {item?.label}
                    <span
                      onClick={() => viewerIssuesClose(item)}
                      className="ml-4p cursor-pointer shrink-0"
                    >
                      <CloseIcon width="18" height="18" />
                    </span>
                  </span>
                </div>
              );
            })}

            <span className="pl-4p py-[1px] mr-[5px] w-auto mt-[5px] ">
              <span
                className="ml-4p cursor-pointer shrink-0"
                onClick={() => setShowPopup(VIEWERISSUESPOPUP)}
              >
                <PlusIcon width="20" height="20" />
              </span>
            </span>
          </div>
        </div> */}
        <div className={first_field}>
          <div className="text-[14px] cursor-text text-[#838383]">Mentions</div>
          <div className={`flex flex-wrap`}>
            {metaData?.mentionList?.map((item) => {
              return (
                <div
                  key={item?.id}
                  className={`pt-6p flex flex-wrap mb-24p ${
                    !item.isEdit && "disable"
                  }`}
                >
                  <span className="flex pl-4p py-[1px] rounded-[4px] text-sm mr-[5px] w-auto mb-[5px] text-colorDarkBlue bg-bgDarkBlue/10">
                    {item?.user_name}
                    <span
                      onClick={() => removeUserFromMention(item)}
                      className="ml-4p cursor-pointer shrink-0"
                    >
                      <CloseIcon width="18" height="18" />
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <div className={`mb-[24px] ${middle_field}`}>
          <div className="text-[14px] cursor-text text-[#838383]">
            Linked Issues
          </div>
          <div className={`flex flex-wrap ${is_closed && "disable"}`}>
            {linkedIssue?.map((item) => {
              return (
                <div key={item?.value} className={`pt-6p flex flex-wrap`}>
                  <span className="flex pl-4p py-[1px] rounded-[4px] text-sm mr-[5px] w-auto mb-[5px] text-colorDarkBlue bg-bgDarkBlue/10">
                    {item?.label}
                    <span
                      onClick={() => linkedIssuesClose(item)}
                      className="ml-4p cursor-pointer shrink-0"
                    >
                      <CloseIcon width="18" height="18" />
                    </span>
                  </span>
                </div>
              );
            })}

            <span className={`pl-4p py-[1px] mr-[5px] w-auto mt-[5px]`}>
              <span
                className="ml-4p cursor-pointer shrink-0"
                onClick={() => setShowPopup(LINKEDISSUESPOPUP)}
              >
                <PlusIcon width="20" height="20" />
              </span>
            </span>
          </div>
        </div>
        {isAdmin ? (
          <div className={`mb-[24px] ${first_field}`}>
            <div className="text-[14px] cursor-text text-[#838383]">
              ONDC Tags
            </div>
            <div className={`flex flex-wrap ${is_closed && "disable"}`}>
              {tagsIssue?.map((item, index) => {
                return (
                  <div key={index} className={`pt-6p flex flex-wrap`}>
                    <span className="flex pl-4p py-[1px] rounded-[4px] text-sm mr-[5px] w-auto mb-[5px] text-colorDarkBlue bg-bgDarkBlue/10">
                      {item}
                      <span
                        onClick={() => ondcTagIssues(index)}
                        className="ml-4p cursor-pointer shrink-0"
                      >
                        <CloseIcon width="18" height="18" />
                      </span>
                    </span>
                  </div>
                );
              })}

              <span className="pl-4p py-[1px] mr-[5px] w-auto mt-[5px] ">
                <span
                  className="ml-4p cursor-pointer shrink-0"
                  onClick={() => setShowPopup("ONDC_TAGS")}
                >
                  <PlusIcon width="20" height="20" />
                </span>
              </span>
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
      {RAISE_FORM || (
        <div className={rows}>
          <div className={`${first_field}`}>
            <DropdownInput
              title="Status"
              name="status"
              placeholder="Status"
              value={viewData?.status}
              options={metaData?.status}
              onChange={(selectedOption) =>
                handleChange(selectedOption, "status")
              }
              SHOW_PLACEHOLDER={false}
              isDisabled={true}
              required={true}
              validateSelf={true}
              errorMessage="Please select Status"
            />
          </div>
          <div className={`${middle_field}`}>
            <DropdownInput
              title="State"
              name="state"
              placeholder="State"
              value={viewData?.state}
              options={metaData?.state}
              SHOW_PLACEHOLDER={false}
              onChange={(selectedOption) =>
                handleChange(selectedOption, "state")
              }
              isDisabled={true}
              required={true}
              validateSelf={true}
              errorMessage="Please select State"
            />
          </div>
        </div>
      )}
      {(issueCategory === 10 || issueCategory === 13) &&
        (issueType == KEY_PARTICIPANT_ISSUES ||
          issueType == KEY_ONDC_ISSUES) && (
          <div className={rows}>
            <div className={first_field}>
              <DropdownInput
                title="API Call"
                name="api_call"
                placeholder="API Call"
                value={formData?.api_call}
                options={metaData?.dynamicField?.api_call}
                SHOW_PLACEHOLDER={false}
                onChange={(selectedOption) =>
                  handleChange(selectedOption, "api_call")
                }
                required={true}
                validateSelf={true}
                errorMessage="Please select API Call"
                isDisabled={!RAISE_FORM}
              />
            </div>
          </div>
        )}
      {showPopup && (
        <CommonPopup
          setShowInfo={setShowPopup}
          title={
            LINKEDISSUESPOPUP == showPopup
              ? "Add Issue IDs"
              : VIEWERISSUESPOPUP == showPopup
              ? "Add Viewers"
              : "ONDC Tags"
          }
          description=""
          descriptionClass={descBody}
          submitBtn={false}
          url="/submit-issue"
          className="md:max-w-[663px]"
        >
          <div className="block">
            <div className="w-full">
              <DropdownInput
                title={
                  LINKEDISSUESPOPUP == showPopup
                    ? "Linked Issues"
                    : "Viewer Issues"
                }
                name={
                  LINKEDISSUESPOPUP == showPopup
                    ? "linked_issues"
                    : "viewer_issue"
                }
                placeholder={
                  LINKEDISSUESPOPUP == showPopup
                    ? "Linked Issues"
                    : "Viewer Issues"
                }
                SHOW_PLACEHOLDER={false}
                value={
                  LINKEDISSUESPOPUP == showPopup
                    ? issuesValue?.linked_issues
                    : issuesValue?.viewer_issue
                }
                options={
                  LINKEDISSUESPOPUP == showPopup
                    ? [...linkedIssue, ...(issuesValue.linked_issues || [])]
                        ?.length > 19
                      ? []
                      : optionLinked
                    : []
                  // : optionView
                }
                onChange={(selectedOption) =>
                  handleDropdownChange(
                    selectedOption,
                    LINKEDISSUESPOPUP == showPopup
                      ? "linked_issues"
                      : "viewer_issue"
                  )
                }
                validateSelf={true}
                required={true}
                isMulti={true}
                chips={true}
                errorMessage={`Please select ${
                  LINKEDISSUESPOPUP == showPopup
                    ? "Linked Issues"
                    : "Viewer Issues"
                }`}
              />
            </div>
            <div className="p-24p pt-20p flex justify-center">
              <div className="w-full mx-[10px] md:w-1/2">
                <SubmitBtn
                  type="button"
                  name="Cancel"
                  className="button-outline w-full"
                  onClickFunc={() => setShowPopup("")}
                />
              </div>
              <div className="w-full mx-[10px] md:w-1/2">
                <SubmitBtn
                  type="button"
                  name="Submit"
                  onClickFunc={saveHandler}
                  className={`w-full ${
                    LINKEDISSUESPOPUP == showPopup
                      ? isEmpty(issuesValue?.linked_issues) && "disable"
                      : isEmpty(issuesValue?.viewer_issue) && "disable"
                  }`}
                />
              </div>
            </div>
          </div>
        </CommonPopup>
      )}
      {showPopup == "ONDC_TAGS" && isAdmin && (
        <CommonPopup
          setShowInfo={setShowPopup}
          title={"ONDC Tags"}
          description=""
          descriptionClass={descBody}
          submitBtn={false}
          url="/submit-issue"
          className="md:max-w-[663px]"
        >
          <div className="block">
            <div className="w-full">
              <TextInput
                className="mt-2"
                label="ONDC Tag"
                name="ondc_tag"
                value={tagInput || ""}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => handleKeyPress(e)}
                errorMessage=""
                SHOW_PLACEHOLDER={false}
              />
            </div>
            <div className="w-full">
              {issuesValue?.ondc_tag?.length > 0 &&
                issuesValue?.ondc_tag?.map((el, index) => (
                  <span
                    key={index}
                    onClick={() => tagDeleteHandler(index)}
                    style={{
                      backgroundColor: "rgba(0, 174, 239, 0.1)",
                      color: "#00AEEF",
                      marginRight: "5px",
                    }}
                  >
                    {el} <CloseIcon />
                  </span>
                ))}
            </div>{" "}
            <div className="p-24p pt-20p flex justify-center">
              <div className="w-full mx-[10px] md:w-1/2">
                <SubmitBtn
                  type="button"
                  name="Cancel"
                  className="button-outline w-full"
                  onClickFunc={() => setShowPopup("")}
                />
              </div>
              <div className="w-full mx-[10px] md:w-1/2">
                <SubmitBtn
                  type="button"
                  name="Add tags & close"
                  onClickFunc={saveHandler}
                  className={`w-full ${
                    isEmpty(issuesValue?.ondc_tag) && "disable"
                  }`}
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
            className={`pt-[4px] relative ${middle_field} min-h-[250px] flex flex-col w-full`}
          >
            <AsyncDropdownInput
              title="Raised for"
              name="raised_for"
              placeholder="Search using Org details, App/Website name or Subscriber id"
              value={raisedForPopupValue || ""}
              onChange={(selectedOption) => {
                setRaisedForPopupValue(selectedOption);
              }}
              classNamePrefix={"bordered-option"}
              required={true}
              defaultOptions={metaData?.raised_for}
              loadOptions={loadBuyerOptions}
              className="w-full"
              isLoading={isRaisedForLoading}
              validateSelf={true}
              SHOW_PLACEHOLDER={false}
              errorMessage="Please select Raised for"
            />
            <div>{raisedForPopupValue?.label}</div>
            <div className="md:flex flex-wrap gap-1 w-full justify-center pb-[24px] mt-0 items-end mt-auto">
              <SubmitBtn
                name="Cancel"
                type="button"
                className="button-outline"
                wrapperClass="flex-[0_0_300px] mb-[24px] md:mb-0"
                onClickFunc={() => {
                  setRaisedForPopupValue("");
                  setShowRaisedPopup(false);
                }}
              />
              <SubmitBtn
                name="Submit"
                type="button"
                onClickFunc={() => {
                  handleChange(raisedForPopupValue, "raised_for");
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
    </>
  );
};

export default StaticFields;
