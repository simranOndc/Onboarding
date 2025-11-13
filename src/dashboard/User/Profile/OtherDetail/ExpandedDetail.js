import moment from "moment";
import React, { useEffect, useState } from "react";
import ReactDatePicker from "react-datepicker";
import CheckboxInput from "../../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DateInput from "../../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import FileUpload from "../../../../common/FormsFields/FileUpload/FileUpload";
import RadioboxInput from "../../../../common/FormsFields/RadioboxInput/RadioboxInput";
import SearchField from "../../../../common/FormsFields/SearchField";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import EditIcon from "../../../../common/icons/EditIcon";
import SubmitBtn from "../../../../common/submitBtn";
import { ToastSucessMsg } from "../../../../common/ToastMessages";
import ToggleRadio from "../../../../common/toggleRadio";
import { apiCallPost, fileCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import ServiceProviderModal from "./ServiceProviderModal";

const ExpandedDetail = ({
  expandData,
  getData = () => {},
  setShowMsg = () => {},
  openServiceModel = () => {},
  spModal = false,
  spList = [],
}) => {
  // useState hook to manage table body and debounced query.
  const [tableBody, setTableBody] = useState([]);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [editOption, setEditOption] = useState(false);
  const [hidefromInfohub, setHidefromInfohub] = useState(
    expandData?.hide_from_infohub
  );
  const [showToggleMsg, setShowToggleMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  //  useEffect hook to reset data on component mount.
  useEffect(() => {
    resetData();
  }, []);

  useEffect(() => {
    if (hidefromInfohub !== expandData?.hide_from_infohub) {
      const payload = {
        organisation_interest_id: expandData?.organisation_interest_id,
        hide_from_infohub: hidefromInfohub ? 1 : 0,
      };
      apiCallPost(URLS.GET_INFOHUB_TOGGLE_VAL, payload, true).then((res) => {
        if (res?.data?.status === "success") {
          setIsSuccess(true);
          setShowMsg(res?.data?.data?.message);
          getData("update");
        }
      });
    }
  }, [hidefromInfohub]);

  // Function to reset data.
  const resetData = () => {
    const _data = JSON.parse(JSON.stringify(expandData));
    setTableBody(_data?.verticals);
  };

  // Function to render different types of form fields based on response_type.
  const fieldRenderer = (field, inputData, vertical, index, parentIndex) => {
    const item = JSON.parse(JSON.stringify(field));
    const editable =
      inputData.responses[index].response.is_editable && editOption;

    if (item.response_type === 3) {
      return (
        <div className="flex gap-x-1 items-start w-full">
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
                className={!editable && "disable"}
                disabled={!editable}
                onChange={(e) =>
                  changeHandler(e.target.value, vertical, index, parentIndex)
                }
              />
            </div>
          ))}
        </div>
      );
    } else if (item.response_type === 6) {
      // Render date input
      return (
        <div className="flex w-full datePopFixed">
          <DateInput
            name={item?.possible_options?.label}
            passDateToComponent={(data) =>
              changeHandler(data, vertical, index, parentIndex)
            }
            selectedDate={
              item.response_options ? new Date(item.response_options[0]) : ""
            }
            classParent="w-full pt-[26px]"
            dateFormat="dd/MM/yyyy"
            disabled={!editable}
            required={true}
          />
        </div>
      );
    } else if (item.response_type === 4) {
      // Render textarea
      return (
        <div className="flex w-full">
          <textarea
            value={item?.response_options}
            className="w-full border border-colorGrey/20 rounded h-44p py-6p px-10p"
            placeholder="Enter your description"
            onChange={(e) =>
              changeHandler(e.target.value, vertical, index, parentIndex)
            }
            disabled={!editable}
          />
        </div>
      );
    } else if (
      item.response_type === 0 ||
      (item.response_type >= 8 && item.response_type <= 10)
    ) {
      // Render text input
      return (
        <div className="flex w-full">
          <TextInput
            className=""
            label={item?.possible_options?.label}
            value={item?.response_options || ""}
            onChange={(e) =>
              changeHandler(e.target.value, vertical, index, parentIndex)
            }
            disable={!editable}
          />
        </div>
      );
    } else if (item.response_type === 5) {
      // Render file upload
      return (
        <div className="flex w-full complyFileUpload">
          <FileUpload
            className="w-full"
            imageHandler={(e) => {
              changeHandler(e[0], vertical, index, parentIndex, "uploadBox");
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
            disable={!editable}
            formatCriteria=".pdf/.docx/.xlsx, Max size 5 MB"
            maxSize={5242880}
            accept="application/pdf,application/text,application/msword,application/vnd.ms-excel,image/png,image/jpeg,image/jpg"
          />
        </div>
      );
    } else if (item.response_type === 1) {
      // Render dropdown input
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
              changeHandler(e.value, vertical, index, parentIndex)
            }
            options={optionRenderer(item?.possible_options?.options)}
            className="selectOption w-full mb-0"
            placeholder={item?.possible_options?.label}
            isDisabled={!editable}
          />
        </div>
      );
    } else if (item.response_type === 7) {
      // Render date and time picker
      return (
        <div className="flex z-10 w-full input-date-time">
          <ReactDatePicker
            selected={
              item.response_options ? new Date(item.response_options[0]) : ""
            }
            onChange={(date) => {
              changeHandler(date, vertical, index, parentIndex);
            }}
            className="w-full border border-colorGrey/20 rounded h-44p px-1 py-6p datePopFixed"
            showTimeSelect
            dateFormat="MMMM d, yyyy h:mm aa"
            disabled={!editable}
            placeholderText={item?.possible_options?.label}
            withPortal={true}
            portalId="root-portal"
          />
        </div>
      );
    } else if (item.response_type === 2) {
      // Render checkbox input
      return (
        <div className={`w-full ${!editable && "disable"}`}>
          {item?.possible_options?.options
            ? item.possible_options.options.length > 0
              ? item.possible_options.options.map((option, key) => (
                  <CheckboxInput
                    key={inputData?.org_interest_config_obligation_id + key}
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
                      changeHandler(e, vertical, index, parentIndex)
                    }
                    disabled={!editable}
                  />
                ))
              : item.possible_options.options[0]
                  .split(",")
                  ?.map((option, key) => (
                    <CheckboxInput
                      key={inputData?.org_interest_config_obligation_id + key}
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
                        changeHandler(e, vertical, index, parentIndex)
                      }
                      disabled={!editable}
                    />
                  ))
            : null}
        </div>
      );
    }
  };

  // Function to render options for dropdown input.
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

  const changeHandler = (value, vertical, index, parentIndex, fieldType) => {
    const dataSet = [...tableBody];
    dataSet.forEach((item) => {
      if (item.vertical_id === vertical.vertical_id) {
        if (value?.target?.type === "checkbox") {
          let getVal =
            item.inputs[parentIndex].responses[index].response.response_options;
          if (value.target.checked) {
            let getChecked = getVal || [];
            getChecked.push(value.target.value);
            item.inputs[parentIndex].responses[
              index
            ].response.response_options = getChecked;
          } else {
            let getIndex = getVal.indexOf(value.target.value);
            getVal.splice(getIndex, 1);
            item.inputs[parentIndex].responses[
              index
            ].response.response_options = getVal;
          }
        } else {
          if (fieldType === "uploadBox") {
            if (value) {
              item.inputs[parentIndex].responses[
                index
              ].response.response_options = {
                file: value,
                uploaded_path: value,
                name: value?.name,
                size: value?.size,
                filetype: "",
              };
            } else {
              item.inputs[parentIndex].responses[
                index
              ].response.response_options = {};
            }
          } else {
            item.inputs[parentIndex].responses[
              index
            ].response.response_options = [value];
          }
        }
      }
    });
    setTableBody(dataSet);
  };

  const getHighlightedText = (text = "", highlight = "") => {
    // Split on highlight term and include term into parts, ignore case
    const parts = text ? text.split(new RegExp(`(${highlight})`, "gi")) : [];
    return (
      <span>
        {" "}
        {parts?.map((part, i) => (
          <span
            key={i}
            style={
              part.toLowerCase() === highlight.toLowerCase()
                ? { background: "yellow", color: "black" }
                : {}
            }
          >
            {part}
          </span>
        ))}{" "}
      </span>
    );
  };

  const submitForm = async () => {
    const verticalData = [...tableBody];
    let formData = new FormData();
    verticalData.forEach((vertical) => {
      vertical.inputs.forEach((input) => {
        input.responses.forEach((field) => {
          const data = field.response;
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
          if (data?.module === 0) {
            formData.append(
              `org_interest_config_obligation_response_id:${data.org_interest_config_obligation_response_id}`,
              selectedValue
            );
          } else {
            formData.append(
              `compliance_org_interest_config_obligation_response_id:${data.compliance_org_interest_config_obligation_response_id}`,
              selectedValue
            );
          }
        });
      });
    });

    const res = await fileCallPost(URLS.PROFILE_CONFIG_SUBMIT, formData, true);
    if (res?.status === 200) {
      setEditOption(false);
      getData("update");
      setShowMsg(res?.data?.data?.message);
    }
  };

  return (
    <>
      <div className="flex justify-between text-base text-colorLightBlack pb-1 flex-wrap items-center p-1">
        <span className="font-bold block md:inline-block mb-1 md:mb-0 leading-3 md:leading-1.5">
          Details
        </span>
        <div className="flex relative w-full md:w-auto items-center gap-12p">
          <span
            className="cursor-pointer text-colorDarkBlue font-bold text-sm"
            onClick={() =>
              openServiceModel(
                true,
                expandData?.organisation_id,
                expandData?.organisation_interest_id
              )
            }
          >
            {" "}
            View Service Provider (SP)
          </span>
          <div className="flex flex-col relative w-full md:w-auto">
            <SearchField
              label="Search Here..."
              debouncedQuery={debouncedQuery}
              setDebouncedQuery={setDebouncedQuery}
            />
          </div>
          {!editOption && (
            <div
              onClick={() => setEditOption(true)}
              className="cursor-pointer ml-1"
            >
              <EditIcon />
            </div>
          )}
        </div>
      </div>
      {tableBody?.length > 0 ? (
        <>
          {tableBody?.map((vertical) => {
            const hideVertical = !vertical?.inputs?.length;
            return (
              !hideVertical && (
                <div
                  className="py-1 mx-1 border-t border-colorBlack/10"
                  key={vertical?.vertical_id}
                >
                  <span className="font-bold block md:inline-block mb-1 leading-3 md:leading-1.5 text-colorGrey">
                    {vertical?.name}
                  </span>
                  {vertical?.inputs?.map((inputData, pIndex) => {
                    return (
                      <div
                        key={inputData?.org_interest_config_obligation_id}
                        className="flex text-colorDarkGrey mb-1 gap-x-1"
                      >
                        <label className="basis-1/4 text-xs font-bold mt-1">
                          {getHighlightedText(inputData?.title, debouncedQuery)}
                        </label>
                        <div className="flex flex-wrap w-full gap-x-1">
                          {inputData?.responses?.map((field, index) => {
                            const fieldData = field.response;
                            return (
                              <div
                                key={
                                  fieldData.org_interest_config_obligation_response_id
                                }
                                className="flex justify-between w-[calc(50%-8px)]"
                              >
                                {fieldRenderer(
                                  fieldData,
                                  inputData,
                                  vertical,
                                  index,
                                  pIndex
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )
            );
          })}
        </>
      ) : (
        <div className="mx-1 border-t border-colorBlack/10 text-center py-[50px] text-colorDarkGrey text-sm">
          No Records Found.
        </div>
      )}

      <ToggleRadio
        setIsToggle={setHidefromInfohub}
        isToggle={hidefromInfohub}
        title="Please hide my Configuration details from the info hub"
        className="configToggle p-12p border-t border-colorBlack/10 justify-end flex-row-reverse"
      />
      {editOption && (
        <div className="p-1 pt-0 grid gap-12p grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <SubmitBtn
            type="button"
            name="Cancel"
            className={`button-outline`}
            onClickFunc={() => {
              resetData();
              setEditOption(false);
            }}
          />
          <SubmitBtn
            type="button"
            name="Update"
            onClickFunc={() => submitForm()}
          />
        </div>
      )}
      {spModal && (
        <ServiceProviderModal
          spList={spList}
          openServiceModel={openServiceModel}
        />
      )}
      <div className="h-[1px] border-t border-colorBlack/10"></div>

      {showToggleMsg && (
        <ToastSucessMsg
          msgData={showToggleMsg}
          isSuccess={isSuccess}
          setState={setShowToggleMsg}
        />
      )}
    </>
  );
};

export default ExpandedDetail;
