import moment from "moment";
import React, { useEffect, useState } from "react";
import ReactDatePicker from "react-datepicker";
import CheckboxInput from "../../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DateInput from "../../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import FileUpload from "../../../../common/FormsFields/FileUpload/FileUpload";
import RadioboxInput from "../../../../common/FormsFields/RadioboxInput/RadioboxInput";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import MultipleResourceLink from "../../../../common/MultipleResourceLink";
import { ToastSucessMsg } from "../../../../common/ToastMessages";
import DownOutlineArrow from "../../../../common/icons/DownOutlineArrow";
import ExternalLinkIcon from "../../../../common/icons/ExternalLinkIcon";
import FilledDownArrow from "../../../../common/icons/FilledDownArrow";
import InfoIcon from "../../../../common/icons/InfoIcon";
import Remarks from "../../../../common/remarks";
import SubmitBtn from "../../../../common/submitBtn";
import { fileCallPost } from "../../../../utils/api";
import { getStagingColor } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import InformationPopUp from "../../../Admin/ManagePlanSet/PlanSetConfiguration/preview/InformationPopUp";
import RequestExtensionPopup from "./RequestExtensionPopup";

const CompliancesPlan = ({
  tableData,
  getSummery,
  getData,
  refreshData,
  getDataPinkData,
}) => {
  // Calculate the width for the inner table based on available space
  const innertblWidth =
    document.querySelector(".complyTbListInside")?.clientWidth - 200;
  const [tableBody, setTableBody] = useState([]);
  const [tHead, setTHead] = useState([]);
  const [expenededRow, setExpenededRow] = useState({
    item: null,
    isExpended: false,
  });
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isRequestExtensionPopup, setIsRequestExtensionPopup] = useState(false);
  const [requestExtensionData, setRequestExtensionData] = useState(false);
  const [oblId, setOblId] = useState("");
  const [viewResourceLinkModel, setViewResourceLinkModel] = useState({
    status: false,
    data: "",
  });

  const [showInformationPopUp, setShowInformationPopUp] = useState(false);
  const [informationPopUpData, setInformationPopUpData] = useState(null);

  // Fetch data on component mount
  useEffect(() => {
    getDataPinkData();
  }, []);

  // Update table body and headers when tableData changes
  useEffect(() => {
    const column = [];
    let tableHeaders = tableData?.header;
    let tableList = tableData?.list;
    if (tableList) {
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
  }, [tableData]);

  // Convert options to a format suitable for dropdown inputs
  const optionRenderer = (opt = []) => {
    let optionArray = [];
    opt?.length &&
      Array.isArray(opt) &&
      opt.forEach((data) => {
        if (data) {
          let obj = {
            value: data,
            label: data,
          };
          optionArray.push(obj);
        }
      });
    return optionArray;
  };

  // Handle changes in input fields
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
        item.compliance_org_interest_config_planitem_id ===
        currentRowItem.compliance_org_interest_config_planitem_id
      ) {
        if (value?.target?.type === "checkbox") {
          let getVal =
            item.obligations[parentIndex].responses[index].response_options;
          if (value.target.checked) {
            let getChecked = getVal || [];
            getChecked.push(value.target.value);
            item.obligations[parentIndex].responses[index].response_options =
              getChecked;
          } else {
            let getIndex = getVal.indexOf(value.target.value);
            getVal.splice(getIndex, 1);
            item.obligations[parentIndex].responses[index].response_options =
              getVal;
          }
        } else {
          if (fieldType === "uploadBox") {
            if (value) {
              item.obligations[parentIndex].responses[index].response_options =
                {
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
          } else {
            item.obligations[parentIndex].responses[index].response_options = [
              value,
            ];
          }
        }
      }
    });
    setTableBody(dataSet);
  };

  // Render different field types based on response_type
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
        <div className="flex gap-x-1">
          {item?.possible_options?.options?.map((option, key) => (
            <div
              key={key}
              className="border border-colorGrey/20 rounded-lg py-10p px-12p"
            >
              <RadioboxInput
                value={option}
                label={option}
                name={
                  item.compliance_org_interest_config_obligation_response_id
                }
                id={
                  option +
                  item.compliance_org_interest_config_obligation_response_id
                }
                checked={
                  item.response_options
                    ? item.response_options.includes(option)
                    : false
                }
                className={!complyStatus.can_comply && "disable"}
                disabled={!complyStatus.can_comply}
                onChange={(e) =>
                  changeHandler(e.target.value, parentIndex, index, currentRow)
                }
              />
            </div>
          ))}
        </div>
      );
    } else if (item.response_type === 6) {
      return (
        <div className="flex datePopFixed">
          <DateInput
            name="Enter Start Date"
            passDateToComponent={(data) =>
              changeHandler(data, parentIndex, index, currentRow)
            }
            selectedDate={
              item.response_options ? new Date(item.response_options[0]) : ""
            }
            classParent="w-[250px]"
            dateFormat="dd/MM/yyyy"
            disabled={!complyStatus.can_comply}
            required={true}
          />
        </div>
      );
    } else if (item.response_type === 4) {
      return (
        <div className="flex">
          <textarea
            value={item?.response_options}
            className="w-[250px] border border-colorGrey/20 rounded h-44p py-6p px-10p"
            placeholder="Enter your description"
            onChange={(e) =>
              changeHandler(e.target.value, parentIndex, index, currentRow)
            }
            disabled={!complyStatus.can_comply}
          />
        </div>
      );
    } else if (item.response_type === 0) {
      return (
        <div className="flex">
          <TextInput
            className="min-w-[250px]"
            label={item?.possible_options?.label}
            value={item?.response_options || ""}
            onChange={(e) =>
              changeHandler(e.target.value, parentIndex, index, currentRow)
            }
            disable={!complyStatus.can_comply}
          />
        </div>
      );
    } else if (item.response_type === 5) {
      return (
        <div className="flex complyFileUpload">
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
            accept="application/pdf,application/text,application/msword,application/vnd.ms-excel,image/png,image/jpeg,image/jpg"
          />
        </div>
      );
    } else if (item.response_type === 1) {
      return (
        <div className="flex">
          <DropdownInput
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
            className="selectOption w-[250px] mb-0"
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
            className="min-w-[250px] w-full border border-colorGrey/20 rounded h-44p px-1 py-6p datePopFixed"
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
        <div className="flex">
          {item?.possible_options?.options?.map((option, key) => (
            <CheckboxInput
              key={
                item.compliance_org_interest_config_obligation_response_id + key
              }
              className="cursor-pointer text-sm form-check-input mb-0 mx-8p mt-10p"
              name={
                item.compliance_org_interest_config_obligation_response_id +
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
              onChange={(e) => changeHandler(e, parentIndex, index, currentRow)}
              disabled={!complyStatus.can_comply}
            />
          ))}
        </div>
      );
    }
  };
  const validateButton = (item) => {
    let errorPresent = false;
    item?.responses.forEach((field) => {
      if (field.response_type == 5) {
        if (
          !field?.response_options ||
          Object.keys(field?.response_options).length == 0
        ) {
          errorPresent = true;
        }
      } else {
        if (field.response_options) {
          if (!field.response_options[0]) {
            errorPresent = true;
          }
        } else {
          errorPresent = true;
        }
      }
    });
    return errorPresent;
  };

  const complyHandler = async (item) => {
    const field = item?.responses;
    let formData = new FormData();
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
        `compliance_org_interest_config_obligation_response_id:${data.compliance_org_interest_config_obligation_response_id}`,
        selectedValue
      );
    });
    const res = await fileCallPost(URLS.COMPLIANCE_ACTION, formData, true);
    if (res?.status === 200) {
      getDataPinkData();
      getSummery();
      getData();
      refreshData();
      setIsSuccess(true);
      setShowMsg(res?.data?.data?.message);
    }
  };

  const passDataToRequestExtention = (data, item) => {
    setOblId(item?.compliance_org_interest_config_obligation_id);
    setRequestExtensionData(data);
    setIsRequestExtensionPopup(true);
    document.body.classList.add("overflow-hidden");
  };

  const informationPopUpHandler = (tooltipData) => {
    setInformationPopUpData(tooltipData);
    setShowInformationPopUp(true);
  };

  const ExpandedComponent = (data, index) => {
    return (
      <>
        {data?.obligations?.map(
          (item, key) =>
            item?.compliance_org_interest_config_obligation_id != null && (
              <div
                className="flex flex-col w-full pb-1"
                key={item.compliance_org_interest_config_obligation_id}
              >
                <div className="flex font-normal text-sm py-2p my-20p px-1">
                  <div className="text-colorDarkGrey shrink-0 w-[50px] min-w-[50px] px-6p">
                    {`${index + 1}.`}
                    {`${String.fromCharCode(97 + key)}`}
                  </div>
                  <div className="text-colorLightBlack flex-auto min-w-[250px] max-w-[600px] px-6p flex flex-wrap">
                    {item?.title?.split(":")?.map((innerItem, index) => {
                      return (
                        <p className=" text-colorGrey w-full" key={index}>
                          {innerItem}
                          {index === 0
                            ? item.tooltip && (
                                <span
                                  className="ml-0.5 w-1 cursor-pointer"
                                  onClick={() => informationPopUpHandler(item)}
                                >
                                  <InfoIcon />
                                </span>
                              )
                            : ""}
                        </p>
                      );
                    })}
                  </div>
                  <div
                    onClick={() =>
                      setViewResourceLinkModel({
                        status: true,
                        data: item,
                      })
                    }
                    className="cursor-pointer text-colorLightBlack w-[150px] min-w-[150px] px-6p"
                  >
                    <ExternalLinkIcon />
                  </div>
                  <div className="text-colorLightBlack w-[200px] min-w-[200px] px-6p">
                    {item.start_date
                      ? moment(item.start_date).format("DD/MM/YYYY")
                      : null}
                  </div>
                  <div className="w-[150px] min-w-[150px] px-6p">
                    <div
                      className={`pr-1 inline-block ${getStagingColor(
                        item.status_text
                      )}`}
                    >
                      {item.status_text}
                    </div>
                  </div>
                  <div className="min-w-[80px] w-[80px] px-6p"></div>
                </div>
                <div className="pl-[70px] pr-2 flex justify-between gap-1 mt-20p">
                  <div
                    className={`flex flex-wrap items-start gap-x-1 w-[${innertblWidth}px]`}
                    style={{ width: innertblWidth }}
                  >
                    {item?.responses?.map((field, responseIndex) => {
                      return (
                        <div
                          key={
                            field.compliance_org_interest_config_obligation_response_id
                          }
                          className="flex justify-between mb-12p basis-1/3"
                        >
                          {fieldRenderer(field, key, responseIndex, data, item)}
                        </div>
                      );
                    })}
                  </div>
                  <SubmitBtn
                    type="button"
                    name="Comply"
                    className={`${
                      validateButton(item)
                        ? "disable"
                        : !item.can_comply
                        ? "disable"
                        : ""
                    }`}
                    onClickFunc={() => {
                      item.can_comply && complyHandler(item);
                    }}
                  />
                  <SubmitBtn
                    type="button"
                    name="Request Extention"
                    className={`button-outline min-w-[200px] ${
                      !item.can_comply ? "disable" : ""
                    }`}
                    onClickFunc={() =>
                      item.can_comply && passDataToRequestExtention(data, item)
                    }
                  />
                  {isRequestExtensionPopup && (
                    <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
                  )}
                  {isRequestExtensionPopup && (
                    <RequestExtensionPopup
                      setIsRequestExtensionPopup={setIsRequestExtensionPopup}
                      expandedComponentData={requestExtensionData}
                      setIsSuccess={setIsSuccess}
                      setShowMsg={setShowMsg}
                      compId={oblId}
                      getSummery={getSummery}
                    />
                  )}
                </div>
                {item?.remarks !== null && item?.remarks.length ? (
                  <div className="pl-[70px] pr-2">
                    <Remarks data={item?.remarks} maxChar={149} />
                  </div>
                ) : (
                  ""
                )}
              </div>
            )
        )}
      </>
    );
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
            <ul className="flex min-w-full shrink-0 complyTbListInside p-1 bg-colorGreyLight/40">
              <li>#</li>
              {tHead.map((item, key) => (
                <li key={key}>{item.title}</li>
              ))}
              <li>Action</li>
            </ul>
            {tableBody.map((item, key) => (
              <div className="min-w-full w-full shrink-0" key={key}>
                <div className="row">
                  <ul className="flex complyTbListInside p-1">
                    <li>{key + 1}</li>
                    <li>{item.title}</li>
                    <li></li>
                    <li>
                      {item.end_date
                        ? moment(item.end_date).format("DD/MM/YYYY")
                        : null}
                    </li>
                    <li>
                      {expenededRow.item === key &&
                      expenededRow.isExpended ? null : (
                        <span className={getStagingColor(item.status_text)}>
                          {item.status_text}
                        </span>
                      )}
                    </li>
                    <li
                      className="cursor-pointer"
                      onClick={() =>
                        setExpenededRow({
                          item: key,
                          isExpended: !expenededRow.isExpended,
                        })
                      }
                    >
                      {expenededRow.item === key && expenededRow.isExpended ? (
                        <FilledDownArrow />
                      ) : (
                        <DownOutlineArrow />
                      )}
                    </li>
                  </ul>
                </div>
                {expenededRow.item === key && expenededRow.isExpended && (
                  <div className="expendable-comp">
                    {ExpandedComponent(item, key)}
                  </div>
                )}
              </div>
            ))}
          </>
        ) : (
          <div className="w-full text-center py-[100px] text-colorDarkGrey text-sm">
            <div className="text-colorLightBlack text-md font-bold">
              No requirements available for this vertical.
            </div>
          </div>
        )}
      </div>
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
          URL={URLS.GET_RATING_COMPLIANCE_COMPLY_NP}
          payload={{
            compliance_org_interest_config_obligation_id:
              viewResourceLinkModel?.data
                ?.compliance_org_interest_config_obligation_id,
          }}
        />
      )}
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
        />
      )}
      {showInformationPopUp && (
        <InformationPopUp
          setShowInformationPopUp={setShowInformationPopUp}
          informationPopUpData={informationPopUpData}
        />
      )}
    </>
  );
};

export default CompliancesPlan;
