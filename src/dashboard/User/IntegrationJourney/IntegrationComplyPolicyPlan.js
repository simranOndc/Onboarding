import moment from "moment";
import { useEffect, useState } from "react";
import ReactDatePicker from "react-datepicker";
import CheckboxInput from "../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DateInput from "../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import FileUpload from "../../../common/FormsFields/FileUpload/FileUpload";
import RadioboxInput from "../../../common/FormsFields/RadioboxInput/RadioboxInput";
import TextArea from "../../../common/FormsFields/TextArea/TextArea";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import GreyBox from "../../../common/GreyBox";
import MultipleResourceLink from "../../../common/MultipleResourceLink";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import DownOutlineArrow from "../../../common/icons/DownOutlineArrow";
import FilledDownArrow from "../../../common/icons/FilledDownArrow";
import CommonPopup from "../../../common/popup";
import SubmitBtn from "../../../common/submitBtn";
import { apiCallPost, fileCallPost } from "../../../utils/api";
import { encryptData, getStagingColor } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import TokenDetails from "../EnvirornmentAccess/EnvAccessRequest/InterestLevelRequest/TokenDetails";
import EnvAccessModal from "../IntegrationCreatePlan/Comply/Modals/EnvAccessModal";
import NO_TABLE from "../IntegrationCreatePlan/Comply/NO_TABLE";

const ENV_ACCESS_POPUP = "environmentAccess";
const REGISTRY_ERROR_POPUP = "registryError";
const TOKEN_POPUP = "tokenDetails";
const COMPLIANT_PREPROD_POPUP = "compliantpreprodpopup";
const NON_COMPLIANT_PREPROD_POPUP = "noncompliantpreprodpopup";

const IntegrationComplyPolicyPlan = ({
  tableData,
  getSummery,
  getData,
  refreshData,
  configData,
  isChangeDate = false,
  setChangeDates = () => {},
  changeDates = false,
  isDeffered,
}) => {
  const [tableBody, setTableBody] = useState([]);
  const [tHead, setTHead] = useState([]);
  const [expenededRow, setExpenededRow] = useState({
    item: null,
    isExpended: false,
  });
  const [showMore, setShowMore] = useState({ status: false, index: null });
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [viewResourceLinkModel, setViewResourceLinkModel] = useState({
    status: false,
    data: "",
  });
  const [activePopup, setActivePopup] = useState("");
  const [activePopupData, setActivePopupData] = useState({});
  const [tokenData, setTokenData] = useState("");
  const [itemData, setItemData] = useState("");

  // useEffect hook to set up table columns and rows based on tableData prop
  useEffect(() => {
    const column = [];
    let tableHeaders = tableData?.header;
    let tableList = tableData?.list;
    if (tableList) {
      if (isDeffered) {
        let _tableList = [];
        tableList?.forEach((item) => {
          _tableList.push({
            org_interest_config_planitem_id:
              item.org_interest_config_planitem_id,
            organisation_interest_id: item.organisation_interest_id,
            organisation_id: item.organisation_id,
            title: item.title,
            description: item.description,
            remarks: item.remarks,
            vertical_type: item.vertical_type,
            stage: item.stage,
            status: item.status,
            list_sequence_number: item.list_sequence_number,
            oicpom: item.oicpom,
            resource: item.resource,
            status_text: item.status_text,
            stage_text: item.stage_text,
            can_comply: item.can_comply,
            obligations: item.obligations,
          });
        });
        tableList = _tableList;
      }
      setTableBody(tableList);
      setTHead(tableHeaders);
    }
    tableHeaders?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => data[item.key],
        sortable: false,
      };
      column.push(obj);
    });
  }, [tableData, changeDates, isChangeDate]);

  // Function to render dropdown options
  const optionRenderer = (opt) => {
    if (typeof opt === "string") {
      opt = opt.split(",");
    }
    let optionArray = [];
    Array.isArray(opt) &&
      opt.forEach((data) => {
        if (data) {
          let obj = {
            value: data.trim(),
            label: data.trim(),
          };
          optionArray.push(obj);
        }
      });
    return optionArray;
  };

  // Handler for changing the value of form fields
  const changeHandler = (
    value,
    parentIndex,
    index,
    currentRowItem,
    fieldType
  ) => {
    const dataSet = [...tableBody];
    dataSet.forEach((item) => {
      if (
        item.org_interest_config_planitem_id ===
        currentRowItem.org_interest_config_planitem_id
      ) {
        // Handling changes based on the type of form field
        if (value?.target?.type === "checkbox") {
          let getVal =
            item.obligations[parentIndex].responses[index].response_options;
          if (value.target.checked) {
            let getChecked = getVal ? getVal : [];
            getChecked.push(value.target.value);
            item.obligations[parentIndex].responses[index].response_options =
              getChecked;
          } else {
            let getIndex = getVal.indexOf(value.target.value);
            getVal.splice(getIndex, 1);
            item.obligations[parentIndex].responses[index].response_options =
              getVal;
          }
        } else if (fieldType === "uploadBox") {
          if (value) {
            item.obligations[parentIndex].responses[index].response_options = {
              file: value,
              uploaded_path: value,
              name: value?.name,
              size: value?.size,
              filetype: "",
            };
          } else {
            item.obligations[parentIndex].responses[index].response_options =
              {};
          }
        } else if (fieldType === "textarea") {
          if (value.length <= 500) {
            item.obligations[parentIndex].responses[index].response_options = [
              value,
            ];
          }
        } else {
          item.obligations[parentIndex].responses[index].response_options = [
            value,
          ];
        }
      }
    });
    setTableBody(dataSet);
  };

  // Function to render form fields based on response type
  const fieldRenderer = (
    item2,
    parentIndex,
    index,
    currentRow,
    complyStatus
  ) => {
    const item = JSON.parse(JSON.stringify(item2));
    if (item.response_type === 3) {
      return (
        <div className="flex gap-x-1 w-full flex-wrap">
          {item?.possible_options?.label && (
            <label className="w-full mb-10p font-bold">
              {item?.possible_options?.label}
            </label>
          )}
          {item?.possible_options?.options &&
            Array.isArray(item?.possible_options?.options) &&
            item?.possible_options?.options?.map((option, key) => (
              <div
                key={key}
                className="border border-colorGrey/20 rounded-lg py-10p px-12p"
              >
                <RadioboxInput
                  value={option}
                  label={option}
                  name={item.org_interest_config_obligation_response_id}
                  id={option + item.org_interest_config_obligation_response_id}
                  checked={
                    item.response_options
                      ? item.response_options.includes(option)
                      : false
                  }
                  className={!complyStatus.can_comply && "disable"}
                  disabled={!complyStatus.can_comply}
                  onChange={(e) =>
                    changeHandler(
                      e.target.value,
                      parentIndex,
                      index,
                      currentRow
                    )
                  }
                />
              </div>
            ))}
        </div>
      );
    } else if (item.response_type === 6) {
      return (
        <div className="flex w-full">
          <DateInput
            name={item?.possible_options?.label}
            passDateToComponent={(data) =>
              changeHandler(data, parentIndex, index, currentRow)
            }
            selectedDate={
              item.response_options ? new Date(item.response_options[0]) : ""
            }
            classParent="w-full"
            dateFormat="dd/MM/yyyy"
            disabled={!complyStatus.can_comply}
            required={true}
            withPortal={true}
            portalId="root-portal"
          />
        </div>
      );
    } else if (item.response_type === 4) {
      return (
        <div className="flex w-full">
          <TextArea
            className=""
            label={
              item?.possible_options?.label
                ? item?.possible_options?.label
                : "Enter your description"
            }
            name="message"
            value={item?.response_options}
            onChange={(e) => {
              changeHandler(
                e.target.value,
                parentIndex,
                index,
                currentRow,
                "textarea"
              );
            }}
            disable={!complyStatus.can_comply}
          />
        </div>
      );
    } else if (item.response_type === 0) {
      return (
        <div className="flex w-full">
          <TextInput
            title={item?.response_options || ""}
            className="w-full"
            label={item?.possible_options?.label}
            value={item?.response_options || ""}
            onChange={(e) =>
              changeHandler(e.target.value, parentIndex, index, currentRow)
            }
            disable={!complyStatus.can_comply}
            maxLength={500}
          />
        </div>
      );
    } else if (item.response_type === 5) {
      return (
        <div className="flex complyFileUpload input-file-upload w-full">
          <FileUpload
            imageHandler={(e) => {
              changeHandler(e[0], parentIndex, index, currentRow, "uploadBox");
            }}
            initialSelectedFile={
              item?.response_options?.name &&
              item?.response_options?.name != undefined && [
                {
                  fileimage: item?.response_options?.uploaded_path,
                  filename: item?.response_options?.name,
                  filesize: item?.response_options?.size,
                  filetype: "",
                },
              ]
            }
            disable={!complyStatus.can_comply}
            formatCriteria=".pdf/.docx/.xlsx, Max size 5 MB"
            maxSize={5242880}
            accept="application/pdf,application/text,application/msword,application/vnd.ms-excel,image/png,image/jpeg,image/jpg,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          />
        </div>
      );
    } else if (item.response_type === 1) {
      return (
        <div className="flex w-full">
          <DropdownInput
            title={item?.possible_options?.label}
            value={
              item.response_options
                ? {
                    label: item.response_options[0],
                    value: item.response_options[0],
                  }
                : null
            }
            onChange={(e) =>
              changeHandler(e.value, parentIndex, index, currentRow)
            }
            options={optionRenderer(item?.possible_options?.options)}
            className="selectOption w-full "
            placeholder={item?.possible_options?.label}
            isDisabled={!complyStatus.can_comply}
          />
        </div>
      );
    } else if (item.response_type === 7) {
      return (
        <div className="flex z-10 w-full input-date-time">
          <ReactDatePicker
            selected={
              item.response_options ? new Date(item.response_options[0]) : ""
            }
            onChange={(date) => {
              changeHandler(date, parentIndex, index, currentRow);
            }}
            className="w-full border border-colorGrey/20 rounded h-44p px-1 py-6p datePopFixed"
            showTimeSelect
            dateFormat="MMMM d, yyyy h:mm aa"
            disabled={!complyStatus.can_comply}
            placeholderText={item?.possible_options?.label}
            withPortal={true}
            portalId="root-portal"
          />
        </div>
      );
    } else if (item.response_type === 2) {
      return (
        <div className="w-full">
          {item?.possible_options?.options &&
          Array.isArray(item?.possible_options?.options)
            ? item?.possible_options?.options?.length > 0
              ? item?.possible_options?.options?.map((option, key) => (
                  <CheckboxInput
                    key={currentRow?.org_interest_config_planitem_id + key}
                    className="cursor-pointer text-sm form-check-input mb-0 mx-8p mt-10p"
                    name={
                      item.org_interest_config_obligation_response_id +
                      key +
                      option
                    }
                    label={option}
                    checked={
                      item.response_options
                        ? item.response_options.includes(option)
                        : false
                    }
                    value={option}
                    onChange={(e) =>
                      changeHandler(e, parentIndex, index, currentRow)
                    }
                    disabled={!complyStatus.can_comply}
                  />
                ))
              : item.possible_options.options[0]
                  .split(",")
                  ?.map((option, key) => (
                    <CheckboxInput
                      key={currentRow?.org_interest_config_planitem_id + key}
                      className="cursor-pointer text-sm form-check-input mb-0 mx-8p mt-10p"
                      name={
                        item.org_interest_config_obligation_response_id +
                        key +
                        option
                      }
                      label={option}
                      checked={
                        item.response_options
                          ? item.response_options.includes(option)
                          : false
                      }
                      value={option}
                      onChange={(e) =>
                        changeHandler(e, parentIndex, index, currentRow)
                      }
                      disabled={!complyStatus.can_comply}
                    />
                  ))
            : null}
        </div>
      );
    } else if (item.response_type >= 8 && item.response_type <= 13) {
      return (
        item?.response_options && (
          <div className="flex w-full">
            <TextInput
              title={item?.response_options || ""}
              className="w-full"
              label={item?.possible_options?.label}
              value={item?.response_options || ""}
              // onChange={(e) =>
              //   changeHandler(e.target.value, parentIndex, index, currentRow)
              // }
              disable={true}
              maxLength={500}
            />
          </div>
        )
      );
    } else if (item.response_type === 14 || item.response_type === 15) {
      return (
        <div className="flex w-full">
          <DropdownInput
            title={item?.possible_options?.label}
            value={
              item.response_options
                ? {
                    label: item.response_options[0],
                    value: item.response_options[0],
                  }
                : null
            }
            onChange={(e) =>
              changeHandler(e.value, parentIndex, index, currentRow)
            }
            options={optionRenderer(complyStatus?.complyResponse?.[0])}
            className="selectOption w-full "
            placeholder={"Select Subscriber ID"}
            required={true}
            // isDisabled={!complyStatus.can_comply}
          />
        </div>
      );
    }
  };

  // Validates if the "Comply" button should be enabled or not based on the responses
  const validateButton = (item) => {
    let errorPresent = false;

    // Iterate over each field in the item's responses
    item?.responses.forEach((field) => {
      if (field.response_type >= 8) return; //enabling the comply button if
      if (field.response_type == 5) {
        if (
          !field?.response_options ||
          Object.keys(field?.response_options).length == 0
        ) {
          errorPresent = true;
        }
      } else if (field.response_options) {
        if (!field.response_options[0]) {
          errorPresent = true;
        }
      } else {
        errorPresent = true;
      }
    });
    return errorPresent;
  };

  // Handles form submission for a "Comply" action
  const complyHandler = async (field) => {
    let formData = new FormData();

    // Iterate over each data field in the form
    field.map((data) => {
      let selectedValue;
      if (data.response_type === 5) {
        selectedValue = data.response_options
          ? data.response_options.file
          : null;
      } else if (data.response_type === 6) {
        let val = data.response_options ? data.response_options[0] : "";
        selectedValue = JSON.stringify([
          val ? moment(val).format("YYYY/MM/DD") : "",
        ]);
      } else if (data.response_type === 7) {
        let val = data.response_options ? data.response_options[0] : "";
        selectedValue = JSON.stringify([
          val ? moment(val).format("MMMM DD, yyyy h:mm") : "",
        ]);
      } else {
        selectedValue = JSON.stringify(data.response_options);
      }
      formData.append(
        `org_interest_config_obligation_response_id:${data.org_interest_config_obligation_response_id}`,
        selectedValue
      );
    });

    if (isDeffered) {
      formData.append("is_deferred", true);
    }

    // Make an API call to submit the form
    const res = await fileCallPost(
      URLS.OBLIGATION_RESPONSE_SUBMIT,
      formData,
      true
    );
    if (res?.status === 200) {
      getSummery();
      getData();
      refreshData();
      setIsSuccess(true);
      setShowMsg(res?.data?.data?.message);
    }
  };

  // Handles different control types based on response_type
  const handlControlType = async (item, response_type) => {
    if (response_type >= 8 && response_type <= 10) {
      //Environment access Control
      if (item.isModelShow) {
        setActivePopup(ENV_ACCESS_POPUP);
        setActivePopupData(item);
      } else {
        callEnvAccessComply(null, item);
      }
    } else if (response_type >= 11 && response_type <= 13) {
      if (item.isVerified) {
        callEnvAccessComply(null, item);
      } else {
        setActivePopup(REGISTRY_ERROR_POPUP);
      }
    } else if (response_type >= 14 && response_type <= 15) {
      setItemData(item);
      await getTokenDetails(item);
    } else if (response_type === 16) {
      if (item.isVerified) {
        setActivePopup(COMPLIANT_PREPROD_POPUP);
        setActivePopupData(item);
      } else {
        setActivePopup(NON_COMPLIANT_PREPROD_POPUP);
        setActivePopupData({
          ...item,
          activeTab: item?.preprod_no_data?.subscriber_id?.split(",")?.[0],
        });
      }
    }
  };

  // Submits environment access compliance data
  const callEnvAccessComply = async (payload, item) => {
    let response = item?.responses?.[0];
    let formData = new FormData();
    if (payload) {
      let stage_id =
        response.response_type === 8 ? 1 : response.response_type === 9 ? 2 : 3;
      payload.stage_id = stage_id;
      for (const property in payload) {
        formData.append(property, JSON.stringify(payload[property]));
      }
    }
    formData.append(
      `org_interest_config_obligation_response_id:${response.org_interest_config_obligation_response_id}`,
      JSON.stringify([item.complyResponse || payload?.subscriber_id || ""])
    );
    formData.append(`isVerified`, JSON.stringify(item.isVerified));
    if (response.response_type >= 8 && response.response_type <= 10) {
      formData.append(`complyResponse`, item.complyResponse);
    }
    const res = await fileCallPost(
      URLS.OBLIGATION_RESPONSE_SUBMIT,
      formData,
      true
    );
    if (res?.status === 200) {
      setActivePopup("");
      getSummery();
      getData();
      refreshData();
      setIsSuccess(true);
      setShowMsg(res?.data?.data?.message);
    }
  };

  // Function to fetch Token Details data from the API
  const getTokenDetails = async (item) => {
    const payload = {
      subscriber_id:
        item?.responses?.[0]?.response_options?.[0] ||
        item?.complyResponse?.[0],
      role_name: item.roleName,
      env: item.envStageText,
    };
    const response = await apiCallPost(URLS.GET_NO_TOKEN, payload, true);
    if (response?.data?.status === "success") {
      setTokenData(response?.data?.data);
      setActivePopup(TOKEN_POPUP);
    }
  };

  // Closes the current popup and optionally complies based on item data
  const handleClose = () => {
    if (itemData.isVerified) {
      callEnvAccessComply(null, itemData);
    }
  };

  // Checks whether a control should be disabled and applies the appropriate CSS class
  const getDisableCheck = (item) => {
    let className = "!w-max";
    if (
      item?.responses?.[0]?.response_type === 14 ||
      item?.responses?.[0]?.response_type === 15
    ) {
      // for Control 7,8
      if (
        !item?.showNoTokenButton ||
        !item.isDependantComplied ||
        !item?.responses?.[0]?.response_options?.[0]
      ) {
        className += " disable";
      }
    } else if (
      validateButton(item) ||
      !item.can_comply ||
      !item.isDependantComplied
    ) {
      className += " disable";
    }

    return className;
  };

  // Function to navigate to Pramaan SSO
  const goToPramaan = (interest_id) => {
    const encryptedInterestId = encryptData(interest_id);

    // Open the Pramaan SSO link in a new tab
    window.open(
      `${process.env.REACT_APP_PRAMAAN_IFRAME_URL}?organisation_interest_id=${encryptedInterestId}`,
      "_blank"
    );
  };

  // Handler for expanding a row
  const ExpandedComponent = (data, index) => {
    return (
      <>
        {data?.obligations?.map((item, key) => (
          <div className="flex flex-col w-full pb-1" key={index}>
            <div className="flex font-normal text-sm py-2p my-20p px-1">
              <div className="text-colorDarkGrey shrink-0 w-[50px] min-w-[50px] px-6p">
                {`${index + 1}.`}
                {`${String.fromCharCode(97 + key)}`}
              </div>
              <div className="text-colorLightBlack flex-auto min-w-[250px] max-w-[620px] px-6p flex flex-wrap">
                {item?.title?.split(":")?.map((innerItem, index) => {
                  return (
                    <p className=" text-colorGrey w-full" key={index}>
                      {innerItem}
                    </p>
                  );
                })}
              </div>
              {/* <div
                className={`text-colorLightBlack ${
                  isDeffered
                    ? "w-[140px] min-w-[140px]"
                    : "w-[200px] min-w-[200px]"
                } px-6p`}
              >
                {data.vertical_type}
              </div> */}
              {!isDeffered && (
                <div className="text-colorLightBlack w-[150px] min-w-[150px] px-6p">
                  {item.start_date
                    ? moment(item.start_date).format("DD/MM/YYYY")
                    : null}
                </div>
              )}
              <div className="w-[150px] min-w-[150px] px-6p">
                <div
                  className={`pr-1 inline-block ${getStagingColor(
                    item.status_text
                  )}`}
                >
                  {item.status_text}
                </div>
                {item?.verified_at && item?.status == 3 ? (
                  <>
                    <div className="mt-[2px]">
                      {moment(item.verified_at).format("DD/MM/YYYY")}
                    </div>
                    <div>{moment(item.verified_at).format("hh:mm A")}</div>
                  </>
                ) : null}
              </div>
              <div className="min-w-[80px] px-6p"></div>
            </div>
            <GreyBox
              item={item}
              setViewResourceLinkModel={setViewResourceLinkModel}
            />
            <div className="pl-[70px] pr-2 flex justify-between gap-1 mt-20p min-w-[1062px]">
              <div className={`flex flex-wrap items-start gap-x-1 w-full`}>
                {item?.responses?.map((field, index) => (
                  <div
                    key={index}
                    className="flex justify-between mb-12p basis-1/3"
                  >
                    {fieldRenderer(field, key, index, data, item)}
                  </div>
                ))}
              </div>

              <div className="flex mb-[12px] justify-end gap-x-1">
                {item?.responses?.[0]?.response_type === 18 && (
                  <SubmitBtn
                    type="button"
                    name="Go to Pramaan"
                    className="min-w-10 button-outline"
                    onClickFunc={() =>
                      goToPramaan(data?.organisation_interest_id)
                    }
                  />
                )}
                {item?.responses?.[0]?.response_type !== 17 && (
                  <SubmitBtn
                    type="button"
                    name={
                      item?.responses?.[0]?.response_type === 14 ||
                      item?.responses?.[0]?.response_type === 15
                        ? "Get N.O. Token"
                        : "Complete Task"
                    }
                    className={`${getDisableCheck(item)}`}
                    onClickFunc={() => {
                      if (!item.isDependantComplied) return;
                      if (item?.responses?.[0].response_type >= 8) {
                        handlControlType(
                          item,
                          item?.responses?.[0].response_type
                        );
                      } else {
                        complyHandler(item?.responses);
                      }
                    }}
                  />
                )}
              </div>
            </div>
            {item?.remarks != null &&
            Array.isArray(item?.remarks) &&
            item.remarks?.[item.remarks.length - 1] != "" &&
            item.remarks?.[item.remarks.length - 1] != null ? (
              <div className="pl-[70px] pr-2 min-w-[1062px]">
                <div className=" bg-bgDarkBlue/[.06] py-12p px-1">
                  <div className="text-sm font-bold text-colorGrey leading-20p">
                    Remark
                  </div>
                  <div className="text-sm font-thin text-colorDarkGrey relative pr-6">
                    {showMore.status && showMore.index == key
                      ? item.remarks?.[item.remarks.length - 1]
                      : `${item?.remarks?.[item.remarks.length - 1]?.substring(
                          0,
                          150
                        )}${
                          item?.remarks?.[item.remarks.length - 1] != "" &&
                          item?.remarks?.[item.remarks.length - 1]?.length > 149
                            ? "..."
                            : ""
                        }`}
                    {item?.remarks?.[item.remarks.length - 1] != "" &&
                    item?.remarks?.[item.remarks.length - 1]?.length > 149 ? (
                      <span
                        className="absolute right-1 top-0 text-colorDarkBlue font-bold cursor-pointer"
                        onClick={() =>
                          setShowMore({
                            status:
                              showMore.index == key ? !showMore.status : true,
                            index: key,
                          })
                        }
                      >
                        {showMore.status && showMore.index == key
                          ? "View Less"
                          : "View More"}
                      </span>
                    ) : (
                      ""
                    )}
                  </div>
                </div>
              </div>
            ) : null}
            {item?.obligation_linked?.length ? (
              <div className="pl-[70px] pr-2 min-w-[1062px]">
                <div className=" bg-colorRed/[.06] px-1 py-12p rounded-[4px]">
                  <div className="text-sm font-bold text-colorGrey mb-4p">
                    Dependant Requirement
                  </div>
                  {/* <div className="font-bold mr-[4px] shrink-0">
                    Integration :
                  </div> */}
                  {item?.obligation_linked?.map((linked, index) => {
                    return (
                      <div
                        className="py-1p flex text-sm font-normal text-colorDarkGrey"
                        key={linked?.dependent_obligation_id}
                      >
                        {/* <span className="font-bold mr-[4px] shrink-0">
                          {linked?.vertical_type_text} :
                        </span> */}
                        <span>
                          {index + 1 + ". "}
                          {linked?.title}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              ""
            )}
            {item?.responses?.[0].response_type === 17 &&
              item?.beta_no_data && (
                <div className="pl-[70px] pr-2 min-w-[1062px]">
                  <NO_TABLE noListingData={item?.beta_no_data} />
                </div>
              )}
          </div>
        ))}
      </>
    );
  };

  const handleChangeDates = (id, date) => {
    setChangeDates({ ...changeDates, [id]: date });
  };

  return (
    <>
      <div
        className={`flex flex-wrap relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full mb-24p ${
          tableBody?.length > 0 ? "border" : ""
        } `}
      >
        {tableBody.length ? (
          <>
            <ul className="flex min-w-[1062px] text-[12px] font-bold w-full shrink-0 complyTbListInside p-1 bg-colorGreyLight/40">
              <li>#</li>
              {tHead.map((item, key) => (
                <li key={key}>{item.title}</li>
              ))}
              <li>Action</li>
            </ul>
            {tableBody.map((item, key) => {
              return (
                <div className="min-w-[1062px] w-full shrink-0" key={key}>
                  <div className="row">
                    <ul className="flex complyTbListInside p-1">
                      <li>{key + 1}</li>
                      <li>{item.title}</li>
                      {/* <li>{item.vertical_type}</li> */}
                      <li>
                        {!isDeffered &&
                        isChangeDate &&
                        item?.status_text != "Verified" ? (
                          <div className="flex w-full">
                            <DateInput
                              name={"Enter Date"}
                              passDateToComponent={(data) =>
                                handleChangeDates(
                                  item.org_interest_config_planitem_id,
                                  data
                                )
                              }
                              selectedDate={
                                new Date(
                                  changeDates[
                                    item.org_interest_config_planitem_id
                                  ] || item.end_date
                                )
                              }
                              classParent="w-[80%]"
                              dateFormat="dd/MM/yyyy"
                              minDate={new Date()}
                              required={true}
                              withPortal={true}
                              portalId="root-portal"
                            />
                          </div>
                        ) : item?.end_date ? (
                          moment(item.end_date).format("DD/MM/YYYY")
                        ) : null}
                      </li>
                      {!isDeffered && (
                        <li>
                          {expenededRow.item === key &&
                          expenededRow.isExpended ? null : (
                            <span className={getStagingColor(item.status_text)}>
                              {item.status_text}
                            </span>
                          )}
                        </li>
                      )}
                      <li
                        className="cursor-pointer"
                        onClick={() =>
                          setExpenededRow({
                            item: key,
                            isExpended: !expenededRow.isExpended,
                          })
                        }
                      >
                        {expenededRow.item === key &&
                        expenededRow.isExpended ? (
                          <FilledDownArrow />
                        ) : (
                          <DownOutlineArrow />
                        )}
                      </li>
                    </ul>
                  </div>
                  {expenededRow.item === key && expenededRow.isExpended ? (
                    <div className="expendable-comp">
                      {ExpandedComponent(item, key)}
                    </div>
                  ) : (
                    ""
                  )}
                </div>
              );
            })}
          </>
        ) : (
          <div className="w-full text-center py-[100px] text-colorDarkGrey text-sm">
            <div className="text-colorLightBlack text-md font-bold">
              No records found.
            </div>
          </div>
        )}
      </div>
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
        />
      )}
      {viewResourceLinkModel?.status && (
        <MultipleResourceLink
          setShowInfo={() =>
            setViewResourceLinkModel({
              ...viewResourceLinkModel,
              status: false,
            })
          }
          viewResourceLinkModel={viewResourceLinkModel?.data?.resource}
          showRatings={true}
          URL={URLS.GET_RATING_INTEGRATION_COMPLY_NP}
          payload={{
            org_interest_config_obligation_id:
              viewResourceLinkModel?.data?.org_interest_config_obligation_id,
          }}
        />
      )}
      {activePopup === ENV_ACCESS_POPUP ? (
        <EnvAccessModal
          selectedItem={activePopupData}
          closePopup={() => setActivePopup("")}
          interestLevelData={configData}
          selectedTabId={
            activePopupData?.responses?.[0].response_type === 8 ? 1 : 2
          }
          passDataToComply={(payload) =>
            callEnvAccessComply(payload, activePopupData)
          }
        />
      ) : (
        ""
      )}
      {activePopup == REGISTRY_ERROR_POPUP && (
        <CommonPopup
          setShowInfo={() => setActivePopup("")}
          description={
            "You have not yet subscribed the subscriber id for the domains in Network Registry."
          }
          title={"Error"}
          submitBtn={"Close"}
          className={"text-center md:max-w-[714px]"}
        />
      )}
      {activePopup == TOKEN_POPUP && (
        <TokenDetails
          setShowViewPopUp={() => setActivePopup("")}
          handleClose={handleClose}
          data={tokenData}
        />
      )}
      {activePopup === COMPLIANT_PREPROD_POPUP && (
        <CommonPopup
          setShowInfo={() => {
            callEnvAccessComply(null, activePopupData);
            setActivePopup("");
          }}
          title={"Information"}
          submitBtn={"Close"}
          className={"text-center md:max-w-[714px]"}
        >
          <div className="text-left">
            <span className="font-bold">
              Current status of this requirement is{" "}
            </span>
            <span className="text-colorGreen">Compliant</span>
          </div>
        </CommonPopup>
      )}
      {activePopup === NON_COMPLIANT_PREPROD_POPUP && (
        <CommonPopup
          setShowInfo={() => setActivePopup("")}
          title={"Error"}
          submitBtn={"Close"}
          className={"text-center md:max-w-[714px]"}
        >
          <div>
            <div className="flex w-full flex-wrap border-b border-solid border-colorGrey/[0.12] mb-20p">
              {activePopupData?.preprod_no_data?.subscriber_id
                ?.split(",")
                .map((data) => {
                  return (
                    <div
                      key={data}
                      className={`${
                        activePopupData?.activeTab === data
                          ? "text-colorLightBlack font-bold border-solid border-b border-black"
                          : ""
                      } cursor-pointer pb-12p px-8p mx-5p`}
                      onClick={() => {
                        setActivePopupData({
                          ...activePopupData,
                          activeTab: data,
                        });
                      }}
                    >
                      {data}
                    </div>
                  );
                })}
            </div>
            <div className="text-left">
              <p className="font-bold">
                Current status of this requirement is{" "}
                <span className="text-colorRed">Non Compliant</span>. Complete
                below steps to Comply this requirement.
              </p>
              <ul className="mt-1 mx-2 list-disc">
                {activePopupData?.preprod_no_data?.[activePopupData?.activeTab]
                  ?.errorDetails &&
                  activePopupData?.preprod_no_data?.[
                    activePopupData?.activeTab
                  ]?.errorDetails
                    ?.split(",")
                    ?.map((data) => {
                      return (
                        <li key={data} className="py-[4px]">
                          {data}
                        </li>
                      );
                    })}
              </ul>
            </div>
          </div>
        </CommonPopup>
      )}
    </>
  );
};

export default IntegrationComplyPolicyPlan;
