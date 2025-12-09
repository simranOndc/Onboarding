import moment from "moment";
import { useContext, useState } from "react";
import ReactDatePicker from "react-datepicker";
import CheckboxInput from "../../../../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DateInput from "../../../../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../../../../common/FormsFields/DropdownInput";
import FileUpload from "../../../../../../common/FormsFields/FileUpload/FileUpload";
import RadioboxInput from "../../../../../../common/FormsFields/RadioboxInput/RadioboxInput";
import TextArea from "../../../../../../common/FormsFields/TextArea/TextArea";
import TextInput from "../../../../../../common/FormsFields/TextInput/TextInput";
import GreyBox from "../../../../../../common/GreyBox";
import Modal from "../../../../../../common/Modal";
import MultipleResourceLink from "../../../../../../common/MultipleResourceLink";
import AttachmentIcon from "../../../../../../common/icons/AttachmentIcon";
import DownOutlineArrow from "../../../../../../common/icons/DownOutlineArrow";
import DownloadIcons from "../../../../../../common/icons/DownloadIcons";
import FilledDownArrow from "../../../../../../common/icons/FilledDownArrow";
import SubmitBtn from "../../../../../../common/submitBtn";
import { PermissionContext } from "../../../../../../context/roleAccessPermissions/accessContext";
import { getStagingColor, isEmpty } from "../../../../../../utils/common";

const ObligationPolicy = ({
  buttonClickHandler,
  setHoldValue,
  holdValue,
  setRemarkEditedHandler,
  showMore,
  setShowMore,
  tHead,
  tableBody,
  updateTableBody,
  setuploadedFile,
  is_deferred = false,
}) => {
  const innertblWidth = document.querySelector(
    ".complyTbListInside"
  )?.clientWidth;

  const [expenededRow, setExpenededRow] = useState({
    item: null,
    isExpended: false,
  });
  const [viewResourceLinkModel, setViewResourceLinkModel] = useState({
    status: false,
    data: "",
  });

  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  const fieldRenderer = (item, subIndex, index) => {
    if (item.response_type === 3) {
      return (
        <div className="flex gap-x-1" style={{ flexWrap: "wrap" }}>
          <label
            style={{ fontWeight: 600, width: "100%", marginBottom: "10px" }}
          >
            {item?.possible_options?.label}
          </label>

          {item?.possible_options?.options?.map((option, key) => {
            return (
              <div
                key={"radio" + subIndex + "_" + index + "_" + key}
                className="border border-colorGrey/20 rounded-lg py-10p px-12p"
              >
                <RadioboxInput
                  name={subIndex + "_" + index + "_" + key}
                  value={option}
                  label={option}
                  id={"radio" + subIndex + "_" + index + "_" + key}
                  checked={
                    item?.response_options
                      ? item?.response_options?.includes(option)
                      : false
                  }
                  disabled={true}
                />
              </div>
            );
          })}
        </div>
      );
    } else if (item.response_type === 6) {
      return (
        <div className="flex">
          <DateInput
            id={"datepicker" + subIndex + "_" + index}
            name={item?.possible_options?.label}
            selectedDate={
              item.response_options ? new Date(item.response_options[0]) : ""
            }
            classParent="w-[250px]"
            dateFormat="dd/MM/yyyy"
            disabled={true}
          />
        </div>
      );
    } else if (item.response_type === 4) {
      return (
        <div className="flex">
          <TextArea
            label={
              item?.possible_options?.label
                ? item?.possible_options?.label
                : "Enter your description"
            }
            id={"textarea" + subIndex + "_" + index}
            value={item?.response_options}
            placeholder="Enter your description"
            disable={true}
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
            title={item?.response_options || ""}
            id={"input" + subIndex + "_" + index}
            name={"input" + subIndex + "_" + index}
            className="min-w-[250px]"
            label={item?.possible_options?.label}
            value={item?.response_options || ""}
            disable={true}
          />
        </div>
      );
    } else if (item.response_type === 5) {
      return (
        <div className="flex complyFileUpload">
          <FileUpload
            initialSelectedFile={
              item?.response_options?.name
                ? [
                    {
                      fileimage: item?.response_options?.uploaded_path,
                      filename: item?.response_options?.name,
                      filesize: item?.response_options?.size,
                      filetype: "",
                    },
                  ]
                : []
            }
            disable={true}
          />
          {item?.response_options?.name && (
            <a
              href={item?.response_options?.full_uploaded_path}
              download={item?.response_options?.name}
            >
              <span
                className={`text-[10px] text-colorLightBlack ml-[12px] pt-[8px] inline-block ${
                  !getPermission?.can_edit && "disable"
                }`}
              >
                <DownloadIcons />
              </span>
            </a>
          )}
        </div>
      );
    } else if (item.response_type === 1) {
      return (
        <div className="flex">
          <DropdownInput
            title={item?.possible_options?.label}
            id={"dropdown" + subIndex + "_" + index}
            name={"dropdown" + subIndex + "_" + index}
            value={
              item.response_options
                ? {
                    label: item.response_options[0],
                    value: item.response_options[0],
                  }
                : null
            }
            className="selectOption w-[250px] mb-0"
            placeholder={item?.possible_options?.label}
            disable={true}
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
            className="min-w-[250px] w-full border border-colorGrey/20 rounded h-44p px-1 py-6p"
            showTimeSelect
            dateFormat="MMMM d, yyyy h:mm aa"
            placeholderText={item?.possible_options?.label}
            withPortal={true}
            portalId="root-portal"
          />
        </div>
      );
    } else if (item.response_type === 2) {
      return (
        <div className="flex">
          {item?.possible_options?.options?.map((option, key) => {
            return (
              <CheckboxInput
                key={key}
                id={"dropdown" + subIndex + "_" + index + "_" + key}
                className="cursor-pointer text-sm form-check-input mb-0 mx-8p mt-10p"
                name={"dropdown" + subIndex + "_" + index + "_" + key}
                label={option}
                checked={
                  item.response_options
                    ? item.response_options.includes(option)
                    : false
                }
                value={option}
              />
            );
          })}
        </div>
      );
    }
  };

  const remarkChangeHandler = (value, index, subIndex) => {
    setRemarkEditedHandler(true);
    let data = JSON.parse(JSON.stringify(tableBody));

    data[index]["obligations"][subIndex]["remarks"] = value;

    updateTableBody(data);
  };

  const uploadHandler = (value, index, subIndex) => {
    let data = JSON.parse(JSON.stringify(tableBody));
    data[index]["obligations"][subIndex]["remark_attachment_document_url"] =
      value;
    updateTableBody(data);
    setuploadedFile(value);
  };

  const ExpandedComponent = (data, index) => {
    return (
      <>
        {data?.obligations?.map((item, subIndex) => {
          return (
            <div className="flex flex-col w-full pb-1" key={index}>
              <div className="flex font-normal text-sm py-2p my-20p px-1">
                <div className=" text-colorDarkGrey shrink-0 w-[5%] min-w-[50px] px-6p">{`${
                  index + 1
                }.${String.fromCharCode(97 + subIndex)}`}</div>
                <div
                  className={`${subIndex} ${
                    is_deferred &&
                    "deffered-screen obl-col flex-[0_0_39%] md:flex-[0_0_45%]"
                  }  text-colorLightBlack flex-auto min-w-[250px] w-[47%] px-6p flex flex-wrap`}
                >
                  {item?.title?.split(":")?.map((innerItem, index) => {
                    return (
                      <p className=" text-colorGrey w-full" key={index}>
                        {innerItem}
                      </p>
                    );
                  })}
                </div>
                <div
                  className={`text-colorLightBlack ${
                    is_deferred &&
                    "deffered-screen stage-col flex-[0_0_15%] pl-[6px] !ml-[0]"
                  } ${
                    is_deferred
                      ? "md:ml-[9%] sm:ml-0 w-[11%]"
                      : "w-[15%] pl-[18px]"
                  } min-w-[120px] pr-6p`}
                >
                  {data.stage_text}
                </div>
                {!is_deferred && (
                  <div className=" text-colorLightBlack w-[15%] min-w-[120px] px-6p">
                    {" "}
                    {item.end_date
                      ? moment(item.end_date).format("DD/MM/YYYY")
                      : null}
                  </div>
                )}
                <div
                  className={` ${
                    is_deferred
                      ? "lg:w-[460px] md:w-[208px] ml-0 sm:pl-[12px]"
                      : "w-[15%] px-6p"
                  } min-w-[120px] sm:min-w-[94px]`}
                >
                  <div
                    className={`${getStagingColor(item.status_text)} w-fit ${
                      is_deferred ? "ml-0" : "ml-0"
                    }`}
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
                <div className="w-[13%] min-w-[120px] px-6p"></div>
              </div>
              <div className="">
                <GreyBox
                  item={item}
                  setViewResourceLinkModel={setViewResourceLinkModel}
                  userScreen="ADMIN"
                />
              </div>
              <div className="pl-[70px] pr-2 justify-between gap-1 mt-20p w-full">
                <div
                  className={`flex gap-x-1 flex-wrap items-start max-w-[${innertblWidth}px]`}
                  style={{ maxWidth: innertblWidth }}
                >
                  {item?.responses?.map((field, index) => (
                    <div
                      key={index}
                      className="flex justify-between mb-12p basis-1/3"
                    >
                      {fieldRenderer(field)}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mb-12p gap-1 flex-wrap">
                  <div
                    className={`${
                      item?.remarks != null &&
                      item?.admin_actions?.can_approve == false &&
                      item?.admin_actions?.can_hold == false &&
                      item?.admin_actions?.can_reject == false &&
                      item?.admin_actions?.can_un_hold == false &&
                      !isEmpty(Object.values(item?.remarks))
                        ? "hidden"
                        : ""
                    }`}
                  >
                    <TextInput
                      maxLength={500}
                      className={`min-w-[250px] lg:max-w-[40%]`}
                      label={"Remarks"}
                      value={
                        item?.remarks != null
                          ? Array.isArray(item?.remarks)
                            ? item?.remarks[item?.remarks?.length - 1]
                            : item?.remarks
                          : ""
                      }
                      onChange={(e) =>
                        remarkChangeHandler(e.target.value, index, subIndex)
                      }
                      disable={
                        item?.admin_actions?.can_approve == false &&
                        item?.admin_actions?.can_hold == false &&
                        item?.admin_actions?.can_reject == false &&
                        item?.admin_actions?.can_un_hold == false
                          ? true
                          : false
                      }
                    />
                    {item?.admin_actions?.can_approve ||
                    item?.admin_actions?.can_reject ||
                    item?.admin_actions?.can_hold ||
                    item?.admin_actions?.can_un_hold ? (
                      <div className="relative flex">
                        <FileUpload
                          imageHandler={(e) => {
                            uploadHandler(e[0], index, subIndex);
                          }}
                          multiple={false}
                          className="remove-Lable"
                          formatCriteria="PDF/Docx/Png & Max size 5 MB"
                          maxFile={1}
                          maxSize={5242880}
                          initialSelectedFile={
                            item?.remark_attachment_document_url != null
                              ? [
                                  {
                                    fileimage:
                                      item?.remark_attachment_document?.[0]
                                        ?.url,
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
                    ) : (
                      ""
                    )}
                  </div>

                  <div className={`flex gap-x-10p basis-2/4 justify-end`}>
                    {item?.admin_actions?.can_approve && (
                      <SubmitBtn
                        type="button"
                        name="Approve"
                        className={`${
                          !getPermission?.can_edit ? "disable" : ""
                        }`}
                        onClickFunc={() =>
                          buttonClickHandler(
                            "1",
                            item?.org_interest_config_obligation_id,
                            item?.remarks,
                            index,
                            subIndex
                          )
                        }
                      />
                    )}
                    {item?.admin_actions?.can_approve && !is_deferred && (
                      <SubmitBtn
                        type="button"
                        name="Approve-Exceptions"
                        className={`${
                          !getPermission?.can_edit ? "disable" : ""
                        }`}
                        onClickFunc={() =>
                          buttonClickHandler(
                            "2",
                            item?.org_interest_config_obligation_id,
                            item?.remarks,
                            index,
                            subIndex
                          )
                        }
                      />
                    )}
                    {item?.admin_actions?.can_reject && (
                      <SubmitBtn
                        type="button"
                        name="Reject"
                        className={`${
                          !getPermission?.can_edit ? "disable" : ""
                        }`}
                        onClickFunc={() =>
                          buttonClickHandler(
                            "3",
                            item?.org_interest_config_obligation_id,
                            item?.remarks,
                            index,
                            subIndex
                          )
                        }
                      />
                    )}
                    {item?.admin_actions?.can_hold && (
                      <SubmitBtn
                        type="button"
                        name="OnHold"
                        className={`${
                          !getPermission?.can_edit ? "disable" : ""
                        }`}
                        onClickFunc={() => {
                          setHoldValue({
                            isHold: true,
                            action: "4",
                            org_interest_config_obligation_id:
                              item?.org_interest_config_obligation_id,
                            remark: item?.remarks,
                            subIndex: subIndex,
                          });
                        }}
                      />
                    )}

                    {item?.admin_actions?.can_un_hold && (
                      <SubmitBtn
                        type="button"
                        name="Revoke on Hold"
                        className={`${
                          !getPermission?.can_edit ? "disable" : ""
                        }`}
                        onClickFunc={() =>
                          buttonClickHandler(
                            "5",
                            item?.org_interest_config_obligation_id,
                            item?.remarks,
                            index,
                            subIndex
                          )
                        }
                      />
                    )}
                  </div>
                </div>

                {(item?.remarks?.length >= 1 ||
                  item?.remark_attachment_document?.length >= 1) &&
                  item?.admin_actions?.can_approve == false &&
                  item?.admin_actions?.can_hold == false &&
                  item?.admin_actions?.can_reject == false &&
                  item?.admin_actions?.can_un_hold == false && (
                    <div className=" bg-bgDarkBlue/[.06] px-1 py-12p rounded-[4px]">
                      <div className="text-sm font-bold text-colorGrey leading-20p">
                        Remark
                      </div>
                      <div className="text-sm font-thin text-colorDarkGrey relative pr-6">
                        {subIndex === showMore?.subIndexId &&
                        index === showMore?.indexId &&
                        showMore?.isMore
                          ? item?.remarks != null
                            ? Array.isArray(item?.remarks)
                              ? item?.remarks[item?.remarks?.length - 1]
                              : item?.remarks
                            : ""
                          : item?.remarks != null
                          ? Array.isArray(item?.remarks)
                            ? `${item?.remarks[
                                item?.remarks?.length - 1
                              ]?.substring(0, 150)}`
                            : `${item?.remarks?.substring(0, 150)}`
                          : ""}
                        {item?.remarks != null &&
                          item?.remarks[item?.remarks?.length - 1]?.length >
                            150 && (
                            <span
                              className="right-1 top-0 text-colorDarkBlue font-bold cursor-pointer"
                              onClick={() => {
                                setShowMore({
                                  isMore: !showMore.isMore,
                                  indexId: index,
                                  subIndexId: subIndex,
                                });
                              }}
                            >
                              {subIndex === showMore?.subIndexId &&
                              index === showMore?.indexId &&
                              showMore?.isMore
                                ? " View Less"
                                : "...View More"}
                            </span>
                          )}
                      </div>
                      {item?.remark_attachment_document_url && (
                        <div
                          className={`mt-8p ondc-fileupload-file rounded-[4px] border border-colorLightBlue/[0.7] border-dashed max-w-[300px]`}
                        >
                          <div className="py-[6px] pl-[10px] pr-[50px] flex items-center relative min-h-[42px]">
                            <AttachmentIcon className="shrink-0" />
                            <div
                              className="ml-6p text-xs font-bold text-colorLightBlack text-ellipsis overflow-hidden whitespace-nowrap"
                              title={
                                item?.remark_attachment_document?.[0]?.filename
                              }
                            >
                              {item?.remark_attachment_document?.[0]?.filename}
                            </div>
                            <a
                              href={item?.remark_attachment_document_url}
                              download={
                                item?.remark_attachment_document?.[0]?.filename
                              }
                            >
                              <span className="absolute top-[50%] right-[10px] mt-[-12px] z-10 cursor-pointer">
                                <DownloadIcons className="block" />
                              </span>
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                {item?.label ? <p>{item?.label}</p> : ""}

                {item?.obligation_linked?.length ? (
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
                ) : (
                  ""
                )}
              </div>
              <Modal
                title={"Hold"}
                isShowModal={
                  holdValue?.isHold && holdValue.subIndex === subIndex
                }
                setShowModal={() => {
                  setHoldValue({
                    isHold: false,
                    action: "",
                    org_interest_config_obligation_id: "",
                    remark: "",
                    subIndex: subIndex,
                  });
                }}
              >
                <div className="modal-body text-center text-base mb-1 font-normal text-colorGrey pl-24p">
                  Are you sure you want to hold?
                </div>
                <div className="modal-footer flex gap-x-1 justify-center">
                  <SubmitBtn
                    name="No"
                    className={`button-outline min-w-[150px] ${
                      !getPermission?.can_edit ? "disable" : ""
                    }`}
                    onClickFunc={() =>
                      setHoldValue({
                        isHold: false,
                        action: "",
                        org_interest_config_obligation_id: "",
                        remark: "",
                        subIndex: subIndex,
                      })
                    }
                  />
                  <SubmitBtn
                    name="Yes"
                    className="min-w-[150px]"
                    onClickFunc={() => {
                      buttonClickHandler(
                        holdValue?.action,
                        holdValue?.org_interest_config_obligation_id,
                        holdValue?.remark,
                        index,
                        subIndex
                      );
                      setHoldValue({
                        isHold: false,
                        action: "",
                        org_interest_config_obligation_id: "",
                        remark: "",
                        subIndex: subIndex,
                      });
                    }}
                  />
                </div>
              </Modal>
            </div>
          );
        })}
      </>
    );
  };

  return (
    <>
      <div
        className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full mb-24p ${
          tableBody?.length > 0 ? "border" : ""
        } `}
      >
        <ul className="complyTbListInside tablehead flex shrink-0 p-1 bg-colorGreyLight/40 w-full">
          <li>#</li>
          {tHead.map((item, key) => (
            <li key={key}>{item?.name}</li>
          ))}
        </ul>
        {tableBody.map((item, index) => {
          return (
            <div className="min-w-full w-full shrink-0" key={index}>
              <div className="row">
                <ul className="flex complyTbListInside p-1">
                  <li>{index + 1}</li>
                  <li>{item.title}</li>
                  <li>{item.stage_text}</li>
                  {!is_deferred && (
                    <li>
                      {item.end_date
                        ? moment(item.end_date).format("DD/MM/YYYY")
                        : null}
                    </li>
                  )}
                  <li>
                    {!is_deferred ? (
                      expenededRow.item === index &&
                      expenededRow.isExpended ? null : (
                        <span className={getStagingColor(item.status_text)}>
                          {item.status_text}
                        </span>
                      )
                    ) : null}
                  </li>
                  <li
                    className="cursor-pointer "
                    onClick={() => {
                      setExpenededRow({
                        item: index,
                        isExpended: !expenededRow.isExpended,
                      });
                    }}
                  >
                    {expenededRow.item === index && expenededRow.isExpended ? (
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
                    expenededRow.item === index && expenededRow.isExpended
                      ? "block"
                      : "none",
                }}
              >
                {ExpandedComponent(item, index)}
              </div>
            </div>
          );
        })}
      </div>
      {viewResourceLinkModel?.status && (
        <MultipleResourceLink
          setShowInfo={() =>
            setViewResourceLinkModel({
              ...viewResourceLinkModel,
              status: false,
            })
          }
          viewResourceLinkModel={viewResourceLinkModel?.data?.resources}
        />
      )}
    </>
  );
};

export default ObligationPolicy;
