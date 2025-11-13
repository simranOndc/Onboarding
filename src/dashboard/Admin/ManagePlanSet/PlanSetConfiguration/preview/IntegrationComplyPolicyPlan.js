import moment from "moment";
import React, { useEffect, useState } from "react";
import ReactDatePicker from "react-datepicker";
import DependantReq from "../../../../../common/DependantReq";
import CheckboxInput from "../../../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DateInput from "../../../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../../../common/FormsFields/DropdownInput";
import FileUpload from "../../../../../common/FormsFields/FileUpload/FileUpload";
import RadioboxInput from "../../../../../common/FormsFields/RadioboxInput/RadioboxInput";
import TextInput from "../../../../../common/FormsFields/TextInput/TextInput";
import MultipleResourceLink from "../../../../../common/MultipleResourceLink";
import { ToastSucessMsg } from "../../../../../common/ToastMessages";
import DownOutlineArrow from "../../../../../common/icons/DownOutlineArrow";
import ExternalLinkIcon from "../../../../../common/icons/ExternalLinkIcon";
import FilledDownArrow from "../../../../../common/icons/FilledDownArrow";
import InfoIcon from "../../../../../common/icons/InfoIcon";
import InformationPopUp from "./InformationPopUp";

const IntegrationComplyPolicyPlan = ({ tableData }) => {
  // Calculate the inner table width by subtracting fixed width from the parent element's width
  const innertblWidth =
    document.querySelector(".complyTbListInside")?.clientWidth - 200;
  const [tableBody, setTableBody] = useState([]);
  const [tHead, setTHead] = useState([]);
  const [expenededRow, setExpenededRow] = useState({
    item: null,
    isExpended: false,
  });
  const [showMore, setShowMore] = useState(false);
  const [showMsg, setShowMsg] = useState("");
  const [viewResourceLinkModel, setViewResourceLinkModel] = useState({
    status: false,
    data: "",
  });
  const [showInformationPopUp, setShowInformationPopUp] = useState(false);
  const [informationPopUpData, setInformationPopUpData] = useState(null);  

  useEffect(() => {
    // Initialize columns array for table
    const column = [];
    let tableHeaders = tableData?.header;
    let tableList = tableData?.list;

    // Update state with table list data and headers
    if (tableList) {
      setTableBody(tableList);
      setTHead(tableHeaders);
    }

    // Map through headers to create column objects for data table
    tableHeaders?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => data[item.key],
        sortable: false,
      };
      column.push(obj);
    });

    //Re-setting expanded data on vertical change
    setExpenededRow({
      item: null,
      isExpended: false,
    });
  }, [tableData]);

  // Function to render options for dropdown inputs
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

  // Change handler for various input types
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

  // Function to render different field types based on response_type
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
    } else if (
      item.response_type === 0 ||
      (item.response_type >= 8 && item.response_type <= 10)
    ) {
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
            className={`selectOption w-[250px] mb-0 ${
              !complyStatus.can_comply && "disable"
            }`}
            placeholder={item?.possible_options?.label}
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
          {item?.possible_options?.options &&
            Array.isArray(item?.possible_options?.options) &&
            item?.possible_options?.options?.map((option, key) => (
              <CheckboxInput
                key={currentRow?.org_interest_config_planitem_id + key}
                className="cursor-pointer text-sm form-check-input mb-0 mx-8p mt-10p"
                name={
                  item.org_interest_config_obligation_response_id + key + option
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
            ))}
        </div>
      );
    }
  };

  const informationPopUpHandler = (tooltipData) => {
    setInformationPopUpData(tooltipData);
    setShowInformationPopUp(true);
  };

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
              <div className="text-colorLightBlack flex-auto min-w-[250px] max-w-[400px] px-6p flex flex-wrap">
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
                {data.stage_text}
              </div>
              <div className="text-colorLightBlack w-[150px] min-w-[150px] px-6p">
                {item.start_date
                  ? moment(item.start_date).format("DD/MM/YYYY")
                  : null}
              </div>
              <div className="min-w-[150px] max-w-[150px] px-6p"></div>
            </div>
            <div className="pl-[70px] pr-2 flex justify-between gap-1 mt-20p">
              <div
                className={`flex flex-wrap items-start gap-x-1 w-[${innertblWidth}px]`}
                style={{ width: innertblWidth }}
              >
                {item?.responses?.map((field, index) => (
                  <div
                    key={index}
                    className="flex justify-between mb-12p basis-1/3"
                  >
                    {fieldRenderer(field, key, index, data, item)}
                  </div>
                ))}
              </div>
            </div>
            {item?.remarks != null &&
            Array.isArray(item?.remarks) &&
            item.remarks?.[item.remarks.length - 1] != "" &&
            item.remarks?.[item.remarks.length - 1] != null ? (
              <div className="pl-[70px] pr-2">
                <div className=" bg-bgDarkBlue/[.06] py-12p px-1">
                  <div className="text-sm font-bold text-colorGrey leading-20p">
                    Remark
                  </div>
                  <div className="text-sm font-thin text-colorDarkGrey relative pr-6">
                    {showMore
                      ? item.remarks?.[item.remarks.length - 1] != ""
                      : `${item?.remarks?.[item.remarks.length - 1]?.substring(
                          0,
                          150
                        )}${
                          item?.remarks?.[item.remarks.length - 1] != "" &&
                          item?.remarks?.[item.remarks.length - 1]?.length > 149
                            ? "..."
                            : ""
                        }`}
                    <span
                      className="absolute right-1 top-0 text-colorDarkBlue font-bold cursor-pointer"
                      onClick={() => setShowMore(!showMore)}
                    >
                      {item?.remarks?.[item.remarks.length - 1] != "" &&
                      item?.remarks?.[item.remarks.length - 1]?.length > 149
                        ? !showMore
                          ? "View More"
                          : "View Less"
                        : null}
                    </span>
                  </div>
                </div>
              </div>
            ) : null}
            {item?.obligation_linked?.length > 0 && (
              <div className="pl-[70px] pr-2">
                <DependantReq data={item?.obligation_linked} />
              </div>
            )}
          </div>
        ))}
      </>
    );
  };

  return (
    <>
      <div
        className={`flex flex-wrap relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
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
              <li></li>
            </ul>
            {tableBody.map((item, key) => (
              <div className="min-w-full w-full shrink-0" key={key}>
                <div className="row border-b border-colorGreyLight">
                  <ul className="flex complyTbListInside p-1">
                    <li>{key + 1}</li>
                    <li>{item.title}</li>
                    <li></li>
                    <li>{item.stage_text}</li>
                    <li>
                      {item?.created_at
                        ? moment(item?.created_at).format("DD/MM/YYYY")
                        : null}
                    </li>
                    <li
                      className="cursor-pointer text-center"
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
                {expenededRow.item === key && expenededRow.isExpended ? (
                  <div className="expendable-comp">
                    {ExpandedComponent(item, key)}
                  </div>
                ) : (
                  ""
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
          viewResourceLinkModel={viewResourceLinkModel?.data}
        />
      )}
      {showMsg && <ToastSucessMsg msgData={showMsg} setState={setShowMsg} />}
      {showInformationPopUp && (
        <InformationPopUp
          setShowInformationPopUp={setShowInformationPopUp}
          informationPopUpData={informationPopUpData}
        />
      )}
    </>
  );
};

export default IntegrationComplyPolicyPlan;
