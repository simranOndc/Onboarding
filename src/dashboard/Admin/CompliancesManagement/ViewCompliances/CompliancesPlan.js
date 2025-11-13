import moment from "moment";
import React, { useEffect, useState } from "react";
import ReactDatePicker from "react-datepicker";
import swal from "sweetalert";
import CheckboxInput from "../../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DateInput from "../../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import FileUpload from "../../../../common/FormsFields/FileUpload/FileUpload";
import RadioboxInput from "../../../../common/FormsFields/RadioboxInput/RadioboxInput";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import MultipleResourceLink from "../../../../common/MultipleResourceLink";
import { ToastSucessMsg } from "../../../../common/ToastMessages";
import DownOutlineArrow from "../../../../common/icons/DownOutlineArrow";
import DownloadIcons from "../../../../common/icons/DownloadIcons";
import ExternalLinkIcon from "../../../../common/icons/ExternalLinkIcon";
import FilledDownArrow from "../../../../common/icons/FilledDownArrow";
import InfoIcon from "../../../../common/icons/InfoIcon";
import SubmitBtn from "../../../../common/submitBtn";
import { apiCallPost, fileCallPost } from "../../../../utils/api";
import { getStagingColor, isEmpty } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import InformationPopUp from "../../ManagePlanSet/PlanSetConfiguration/preview/InformationPopUp";
import RemarkPopup from "./RemarkPopup";
import RequestExtensionPopup from "./RequestExtensionPopup";

const CompliancesPlan = ({ tableData = {}, getData, dataSet, tabsData }) => {
  const [tableBody, setTableBody] = useState([]);
  const [tHead, setTHead] = useState([]);
  const [expenededRow, setExpenededRow] = useState({
    index: null,
    isExpended: false,
    item: {},
    innerIndex: null,
  });
  const [showMore, setShowMore] = useState(false);
  const [uploadedFile, setUploadedFile] = useState("");
  const [showMsg, setShowMsg] = useState("");
  const [isManageExtensionPopup, setIsManageExtensionPopup] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [actionMode, setActionMode] = useState(false);
  const [isRemarkPopup, setIsRemarkPopup] = useState(false);
  const [viewResourceLinkModel, setViewResourceLinkModel] = useState({
    status: false,
    data: "",
  });

  const [showInformationPopUp, setShowInformationPopUp] = useState(false);
  const [informationPopUpData, setInformationPopUpData] = useState(null);

  useEffect(() => {
    setExpenededRow({
      index: null,
      isExpended: false,
      item: {},
      innerIndex: null,
    });
  }, [tabsData]);

  useEffect(() => {
    let tableHeaders = tableData?.header;
    let tableList = tableData?.list;
    if (tableList) {
      setTableBody(tableList);
      setTHead(tableHeaders || []);
    }
  }, [tableData]);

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
        <div className="flex w-full gap-x-1">
          <label>{item?.possible_options?.label}</label>
          {item?.possible_options?.options?.map((option) => (
            <div
              key={option + item.org_interest_config_obligation_response_id}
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
      return (
        <div className="flex w-full datePopFixed">
          <DateInput
            name="Enter Start Date"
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
          />
        </div>
      );
    } else if (item.response_type === 4) {
      return (
        <div className="flex w-full">
          <textarea
            value={item?.response_options}
            className="w-full border border-colorGrey/20 rounded h-44p py-6p px-10p"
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
        <div className="flex w-full">
          <TextInput
            className="min-w-[200px] w-full"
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
        <div className="flex w-full complyFileUpload">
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
            className="selectOption min-w-[200px] w-full mb-0"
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
            className="min-w-[200px] w-full border border-colorGrey/20 rounded h-44p px-1 py-6p datePopFixed"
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
        <div className="flex w-full">
          {item?.possible_options?.options?.map((option, key) => (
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
              onChange={(e) => changeHandler(e, parentIndex, index, currentRow)}
              disabled={!complyStatus.can_comply}
            />
          ))}
        </div>
      );
    }
  };

  const uploadHandler = (value, index, subIndex) => {
    let data = JSON.parse(JSON.stringify(tableBody));
    data[index]["obligations"][subIndex]["remark_attachment_document_url"] =
      value;
    setTableBody(data);
    setUploadedFile(value);
  };

  const informationPopUpHandler = (tooltipData) => {
    setInformationPopUpData(tooltipData);
    setShowInformationPopUp(true);
  };

  const ExpandedComponent = (data, index) => {
    return (
      <>
        {data?.obligations?.map((item, key) => (
          <div className="flex flex-col w-full pb-1 min-w-[720px]" key={index}>
            <div className="flex font-normal text-sm py-2p my-20p px-1">
              <div className="text-colorDarkGrey shrink-0 w-[5%] min-w-[50px] px-6p">
                {`${index + 1}.`}
                {`${String.fromCharCode(97 + key)}`}
              </div>
              <div className="text-colorLightBlack flex-auto min-w-[250px] w-[40%] px-6p flex flex-wrap">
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
                className="cursor-pointer text-colorLightBlack w-[15%] min-w-[80px] px-6p"
              >
                <ExternalLinkIcon />
              </div>
              <div className="text-colorLightBlack w-[15%] min-w-[120px] px-6p">
                {item.extension_date ? (
                  <strong>
                    {moment(item.extension_date).format("DD/MM/YYYY")}
                  </strong>
                ) : (
                  ""
                )}
              </div>
              <div className="w-[15%] min-w-[120px] px-6p">
                <div
                  className={`pr-1 inline-block ${getStagingColor(
                    item.status_text
                  )}`}
                >
                  {item.status_text}
                </div>
              </div>
              <div className="w-[10%] min-w-[80px] px-6p"></div>
            </div>
            <div className="pl-[70px] pr-2 flex-wrap flex justify-between flex-col gap-8p mt-20p">
              <div className={`flex flex-wrap items-start gap-x-1`}>
                {item?.responses?.map((field, index) => (
                  <div
                    key={index}
                    className="flex justify-between mb-12p basis-1/3"
                  >
                    {fieldRenderer(field, key, index, data, item)}
                  </div>
                ))}
              </div>
              <div className="flex flex-1 justify-between mb-12p gap-1 flex-wrap">
                <div
                  className={`${
                    item?.remarks != null &&
                    item?.admin_actions?.can_approve == false &&
                    item?.admin_actions?.can_reject == false &&
                    item?.admin_actions?.can_extension == false &&
                    !isEmpty(Object.values(item?.remarks))
                      ? "flex-1"
                      : "flex-1"
                  }`}
                >
                  <div className="relative flex">
                    <FileUpload
                      imageHandler={(e) => {
                        uploadHandler(e[0], index, key);
                      }}
                      multiple={false}
                      className="remove-Lable"
                      formatCriteria="PDF/Docx/Png & Max size 5 MB"
                      maxFile={1}
                      disable={item?.status == 3}
                      maxSize={5242880}
                      initialSelectedFile={
                        item?.remark_attachment_document_url != null
                          ? [
                              {
                                fileimage:
                                  item?.remark_attachment_document?.[0]?.url,
                                filename:
                                  item?.remark_attachment_document?.[0]
                                    ?.filename,

                                filetype:
                                  item?.remark_attachment_document?.[0]
                                    ?.filetype,
                              },
                            ]
                          : []
                      }
                      accept="application/pdf,application/docx,image/png"
                    />
                    {item?.remark_attachment_document_url &&
                      typeof item?.remark_attachment_document_url ===
                        "string" && (
                        <a
                          className="p-8p"
                          href={item?.remark_attachment_document_url}
                          download={item?.remark_attachment_document_url}
                        >
                          <span className=" shrink-0">
                            <DownloadIcons className="block" />
                          </span>
                        </a>
                      )}
                  </div>
                </div>
                <SubmitBtn
                  type="button"
                  name="Approve"
                  className={`${
                    item?.admin_actions?.can_approve ? "" : "disable"
                  }`}
                  onClickFunc={() => {
                    setExpenededRow({ ...expenededRow, innerIndex: key });
                    approveHandler(key);
                  }}
                />
                <SubmitBtn
                  type="button"
                  name="Reject"
                  className={`${
                    item?.admin_actions?.can_reject
                      ? "button-outline"
                      : "disable button-outline"
                  }`}
                  onClickFunc={() => {
                    setExpenededRow({ ...expenededRow, innerIndex: key });
                    setActionMode(true);
                    setIsManageExtensionPopup(true);
                  }}
                />

                <SubmitBtn
                  type="button"
                  name="Manage Extension"
                  className={`${
                    item?.admin_actions?.can_extension
                      ? "whitespace-nowrap button-outline"
                      : "whitespace-nowrap button-outline disable"
                  }`}
                  onClickFunc={() => {
                    setExpenededRow({
                      ...expenededRow,
                      innerIndex: key,
                    });
                    setActionMode(false);
                    setIsManageExtensionPopup(true);
                  }}
                />
              </div>
            </div>
            {Array.isArray(item?.remarks) ? (
              item.remarks?.length ? (
                <div className="pl-[70px] pr-2">
                  <div className=" bg-bgDarkBlue/[.06] py-12p px-1">
                    <div className="text-sm font-bold text-colorGrey leading-20p">
                      Remark
                    </div>
                    {item.remarks?.length ? (
                      <div className="text-sm font-thin text-colorDarkGrey relative pr-6">
                        {showMore
                          ? item.remarks?.[0].remark
                          : `${item?.remarks?.[0]?.remark?.substring(0, 150)}${
                              item?.remarks?.[0].remark != "" &&
                              item?.remarks?.[0].remark?.length > 149
                                ? "..."
                                : ""
                            }`}
                        <span
                          className="absolute right-1 top-0 text-colorDarkBlue font-bold cursor-pointer"
                          onClick={() => setShowMore(!showMore)}
                        >
                          {item?.remarks?.[0].remark != "" &&
                          item?.remarks?.[0].remark?.length > 149
                            ? !showMore
                              ? "View More"
                              : "View Less"
                            : null}
                        </span>
                      </div>
                    ) : null}
                  </div>
                  <button
                    onClick={() => {
                      setExpenededRow({
                        index: index,
                        item: data,
                        isExpended: true,
                        innerIndex: key,
                      });
                      setIsRemarkPopup(true);
                    }}
                    className=" font-bold text-colorDarkBlue mt-12p"
                  >
                    View Remarks History
                  </button>
                </div>
              ) : (
                ""
              )
            ) : (
              ""
            )}
            <div className="pl-[70px] pr-2 flex-wrap flex justify-between flex-col gap-8p mt-20p">
              {item?.label ? <p>{item?.label}</p> : ""}
            </div>
          </div>
        ))}
      </>
    );
  };

  const submitExtensionReq = async (data) => {
    let payload = {
      compliance_org_interest_config_obligation_id:
        expenededRow.item.obligations[expenededRow.innerIndex]
          .compliance_org_interest_config_obligation_id,
      organisation_id: dataSet.organisation_id,
      compliance_org_interest_config_planitem_id:
        expenededRow?.item?.compliance_org_interest_config_planitem_id,
      remarks: data.remarks,
      extension_date: data.requestedDate
        ? moment(data.requestedDate).format("YYYY/MM/DD")
        : "",
    };
    const res = await apiCallPost(
      URLS.ADMIN_COMPLIANCE_REQUEST_EXTENSION,
      payload,
      true
    );
    if (res?.status == 200) {
      setIsManageExtensionPopup(false);
      setIsSuccess(true);
      setShowMsg(res?.data?.data?.message);
      getData();
    }
  };

  const approveHandler = (innerIndex) => {
    swal({
      title: "Approve",
      text: "Are you sure want to Approve this requirement?",
      buttons: {
        no: {
          text: "No",
          value: false,
        },
        yes: {
          text: "Yes",
          value: true,
        },
        closeModal: true,
        defeat: false,
      },
    }).then(async (value) => {
      if (value === true) {
        actionHandler({ action: 1, innerIndex });
      }
    });
  };

  const actionHandler = async (data) => {
    const formData = new FormData();
    formData.append(
      "compliance_org_interest_config_obligation_id",
      expenededRow.item.obligations[
        data.innerIndex !== undefined
          ? data.innerIndex
          : expenededRow.innerIndex
      ].compliance_org_interest_config_obligation_id
    );
    formData.append(
      "compliance_org_interest_config_planitem_id",
      expenededRow?.item?.compliance_org_interest_config_planitem_id
    );
    formData.append("remarks", data.remarks ? data.remarks : "");
    formData.append(
      "remark_attachment",
      uploadedFile
        ? uploadedFile
        : expenededRow.item.obligations[
            data.innerIndex !== undefined
              ? data.innerIndex
              : expenededRow.innerIndex
          ].remark_attachment_document_url
    );
    formData.append(
      "extension_date",
      data?.requestedDate
        ? moment(data?.requestedDate).format("YYYY-MM-DD")
        : ""
    );
    formData.append("action", data.action);
    const res = await fileCallPost(
      URLS.ADMIN_COMPLIANCE_ACTION,
      formData,
      true
    );
    if (res?.status == 200) {
      setIsManageExtensionPopup(false);
      setIsSuccess(true);
      setShowMsg(res?.data?.data?.message);
      getData();
    }
  };

  return (
    <>
      <div
        className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full mb-24p ${
          tableBody?.length > 0 ? "border" : ""
        } `}
      >
        {tableBody.length ? (
          <>
            <ul className="complyTbListInside flex shrink-0 p-1 bg-colorGreyLight/40 min-w-[720px]">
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
                      {item.end_date ? (
                        item.is_highlighted ? (
                          <strong>
                            {moment(item.end_date).format("DD/MM/YYYY")}
                          </strong>
                        ) : (
                          moment(item.end_date).format("DD/MM/YYYY")
                        )
                      ) : null}
                    </li>
                    <li>
                      {expenededRow.index === key &&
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
                          index: key,
                          item: item,
                          isExpended: !expenededRow.isExpended,
                          innerIndex: null,
                        })
                      }
                    >
                      {expenededRow.index === key && expenededRow.isExpended ? (
                        <FilledDownArrow />
                      ) : (
                        <DownOutlineArrow />
                      )}
                    </li>
                  </ul>
                </div>
                <div
                  className="expendable-comp"
                  style={{
                    display:
                      expenededRow.index === key && expenededRow.isExpended
                        ? "block"
                        : "none",
                  }}
                >
                  {ExpandedComponent(item, key)}
                </div>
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

      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
        />
      )}
      {isManageExtensionPopup && (
        <>
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
          <RequestExtensionPopup
            setChildToParentValue={() => setIsManageExtensionPopup(false)}
            selectedData={expenededRow?.item}
            innerIndex={expenededRow.innerIndex}
            submitHandler={(data) =>
              actionMode
                ? actionHandler({ ...data, action: 0 })
                : submitExtensionReq(data)
            }
            actionMode={actionMode}
          />
        </>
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
      {isRemarkPopup && (
        <>
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
          <RemarkPopup
            setChildToParentValue={() => setIsRemarkPopup(false)}
            selectedData={expenededRow?.item}
            innerIndex={expenededRow.innerIndex}
          />
        </>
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
