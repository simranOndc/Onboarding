import moment from "moment";
import React, { useEffect, useState } from "react";
import ReactDatePicker from "react-datepicker";
import CheckboxInput from "../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DateInput from "../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import FileUpload from "../../../common/FormsFields/FileUpload/FileUpload";
import RadioboxInput from "../../../common/FormsFields/RadioboxInput/RadioboxInput";
import TextArea from "../../../common/FormsFields/TextArea/TextArea";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import MultipleResourceLink from "../../../common/MultipleResourceLink";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import DownOutlineArrow from "../../../common/icons/DownOutlineArrow";
import ExternalLinkIcon from "../../../common/icons/ExternalLinkIcon";
import FilledDownArrow from "../../../common/icons/FilledDownArrow";
import InfoIcon from "../../../common/icons/InfoIcon";
import SubmitBtn from "../../../common/submitBtn";
import { fileCallPost } from "../../../utils/api";
import { getStagingColor } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import InformationPopUp from "../IntegrationCreatePlan/Comply/InformationPopUp";

const ComplyRequirements = ({ tableData, getData }) => {
  const [tableBody, setTableBody] = useState([]);
  const [tHead, setTHead] = useState([]);
  const [expenededRow, setExpenededRow] = useState({
    item: null,
    isExpended: false,
  });
  const [showMore, setShowMore] = useState({ status: false, index: null });
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [showInformationPopUp, setShowInformationPopUp] = useState(false);
  const [informationPopUpData, setInformationPopUpData] = useState(null);
  const [viewResourceLinkModel, setViewResourceLinkModel] = useState({
    status: false,
    data: "",
  });

  // useEffect hook to initialize table headers and rows when tableData changes
  useEffect(() => {
    const column = [];
    let tableHeaders = tableData?.header;
    let tableList = tableData?.list;
    if (tableList) {
      setTableBody(tableList);
      setTHead(tableHeaders);
    }

    // Create column definitions for table based on headers
    tableHeaders?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => data[item.key],
        sortable: false,
      };
      column.push(obj);
    });
  }, [tableData]);

  // Function to render options for dropdowns or other selection inputs
  const optionRenderer = (opt = []) => {
    let optionArray = [];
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

  // Handler function to update table data based on user input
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
          } else if (fieldType === "textarea") {
            if (value.length <= 500) {
              item.obligations[parentIndex].responses[index].response_options =
                [value];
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

  // Function to render form fields based on response type
  const fieldRenderer = (
    item2,
    parentIndex,
    index,
    currentRow,
    complyStatus
  ) => {
    const item = JSON.parse(JSON.stringify(item2));

    // Render different types of input fields based on response type
    if (item.response_type === 3) {
      // Radio buttons
      return (
        <div className="flex gap-x-1 w-full flex-wrap">
          {item?.possible_options?.label && (
            <label className="w-full mb-10p font-bold">
              {item?.possible_options?.label}
            </label>
          )}
          {item?.possible_options?.options?.map((option, key) => (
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
                  changeHandler(e.target.value, parentIndex, index, currentRow)
                }
              />
            </div>
          ))}
        </div>
      );
    } else if (item.response_type === 6) {
      // Date picker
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
      // Text area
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
      // Text input
      return (
        <div className="flex w-full">
          <TextInput
            title={item?.response_options || ""}
            className="w-full"
            label={item?.possible_options?.label}
            value={item?.response_options}
            onChange={(e) =>
              changeHandler(e.target.value, parentIndex, index, currentRow)
            }
            disable={!complyStatus.can_comply}
          />
        </div>
      );
    } else if (item.response_type === 5) {
      // File upload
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
      // Dropdown
      return (
        <div className="flex w-full">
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
            className="selectOption w-full "
            placeholder={item?.possible_options?.label}
            isDisabled={!complyStatus.can_comply}
          />
        </div>
      );
    } else if (item.response_type === 7) {
      // Date and time picker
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
      // Checkboxes
      return (
        <div className="w-full">
          {item?.possible_options?.options
            ? item.possible_options.options.length > 0
              ? item.possible_options.options.map((option, key) => (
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
    }
  };

  // Function to validate if any response options are missing or incorrect
  const validateButton = (item) => {
    let errorPresent = false;

    // Iterate through each field in the item’s responses
    item?.responses.forEach((field) => {
      if (field.response_type == 5) {
        if (
          !field?.response_options ||
          Object.keys(field?.response_options).length == 0
        ) {
          errorPresent = true;
        }
      } else {
        // For other response types, ensure response options are valid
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

  // Handler for complying with obligations
  const complyHandler = async (field) => {
    let formData = new FormData();

    // Iterate through each data item to construct formData
    field.map((data) => {
      let selectedValue;

      // Different handling based on response type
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

      // Append data to formData
      formData.append(
        `compliance_org_interest_config_obligation_response_id:${data.compliance_org_interest_config_obligation_response_id}`,
        selectedValue
      );
    });

    // Make a POST request with formData
    const res = await fileCallPost(
      URLS.OPERTIONAL_PLANSET_COMPLY,
      formData,
      true
    );

    // Handle response and update UI accordingly
    if (res?.status === 200) {
      getData();
      setIsSuccess(true);
      setShowMsg(res?.data?.data?.message);
    }
  };

  // Handler to show information popup with details
  const informationPopUpHandler = (tooltipData) => {
    setInformationPopUpData(tooltipData);
    setShowInformationPopUp(true);
  };

  // Component to render expanded details of an obligation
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
                    data: item?.resources,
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
            <div className="pl-[70px] pr-2 flex justify-between gap-1 mt-20p min-w-[912px]">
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
              <div className="flex justify-end gap-x-1">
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
                    if (!item.can_comply) return;
                    complyHandler(item?.responses);
                  }}
                />
              </div>
            </div>
            {item?.remarks != null &&
            Array.isArray(item?.remarks) &&
            item.remarks?.[item.remarks.length - 1] != "" &&
            item.remarks?.[item.remarks.length - 1] != null ? (
              <div className="pl-[70px] pr-2 min-w-[912px]">
                <div className=" bg-bgDarkBlue/[.06] py-12p px-1">
                  <div className="text-sm font-bold text-colorGrey leading-20p">
                    Remark
                  </div>
                  <div className="text-sm font-thin text-colorDarkGrey relative pr-6">
                    {showMore.status && showMore.index == key
                      ? item.remarks?.[item.remarks.length - 1]?.remark
                      : `${item?.remarks?.[
                          item.remarks.length - 1
                        ]?.remark?.substring(0, 150)}${
                          item?.remarks?.[item.remarks.length - 1] != "" &&
                          item?.remarks?.[item.remarks.length - 1]?.remark
                            ?.length > 149
                            ? "..."
                            : ""
                        }`}
                    {item?.remarks?.[item.remarks.length - 1] != "" &&
                    item?.remarks?.[item.remarks.length - 1]?.remark?.length >
                      149 ? (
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
                  {item?.obligation_linked?.map((linked) => {
                    return (
                      <div
                        className="py-1p flex text-sm font-normal text-colorDarkGrey"
                        key={linked?.dependent_obligation_id}
                      >
                        <span className="font-bold mr-[4px] shrink-0">
                          {linked?.vertical_type_text} :
                        </span>
                        <span>{linked?.title}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              ""
            )}
          </div>
        ))}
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
            {tableBody.map((item, key) => {
              return (
                <div className="min-w-full w-full shrink-0" key={key}>
                  <div className="row">
                    <ul className="flex complyTbListInside p-1">
                      <li>{key + 1}</li>
                      <li>{item.title}</li>
                      <li>{item.stage_text}</li>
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
              No requirements available for this vertical.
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
          viewResourceLinkModel={viewResourceLinkModel?.data}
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

export default ComplyRequirements;
