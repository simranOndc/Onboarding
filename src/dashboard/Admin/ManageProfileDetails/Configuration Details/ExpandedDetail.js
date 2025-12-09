import { useEffect, useState } from "react";
import ReactDatePicker from "react-datepicker";
import CheckboxInput from "../../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DateInput from "../../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import FileUpload from "../../../../common/FormsFields/FileUpload/FileUpload";
import RadioboxInput from "../../../../common/FormsFields/RadioboxInput/RadioboxInput";
import SearchField from "../../../../common/FormsFields/SearchField";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import ServiceProviderPopup from "./ServiceProviderPopup";

const ExpandedDetail = ({
  expandData,
  childToParentValue,
  setChildToParentValue,
  selectedData,
}) => {
  // useState hook to manage table body and debounced query.
  const [tableBody, setTableBody] = useState([]);
  const [debouncedQuery, setDebouncedQuery] = useState("");

  //  useEffect hook to reset data on component mount.
  useEffect(() => {
    resetData();
  }, []);

  // Function to reset data.
  const resetData = () => {
    const _data = JSON.parse(JSON.stringify(expandData));
    setTableBody(_data?.verticals);
  };

  // Function to render different types of form fields based on response_type.
  const fieldRenderer = (field, inputData) => {
    const item = JSON.parse(JSON.stringify(field));
    const editable = false;

    if (item.response_type === 3) {
      return (
        <div className="flex w-full gap-x-1 items-start">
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
              />
            </div>
          ))}
        </div>
      );
    } else if (item.response_type === 6) {
      return (
        <div className="flex w-full datePopFixed">
          <DateInput
            name={item?.possible_options?.label}
            selectedDate={
              item.response_options ? new Date(item.response_options[0]) : ""
            }
            classParent="w-full"
            dateFormat="dd/MM/yyyy"
            disabled={!editable}
            required={true}
          />
        </div>
      );
    } else if (item.response_type === 4) {
      return (
        <div className="flex w-full">
          <textarea
            value={item?.response_options}
            className="w-[250px] border border-colorGrey/20 rounded h-44p py-6p px-10p"
            placeholder="Enter your description"
            disabled={!editable}
          />
        </div>
      );
    } else if (
      item.response_type === 0 ||
      (item.response_type >= 8 && item.response_type <= 10)
    ) {
      return (
        <div className="flex w-full">
          <TextInput
            className="min-w-[250px]"
            label={item?.possible_options?.label}
            value={item?.response_options || ""}
            disable={!editable}
          />
        </div>
      );
    } else if (item.response_type === 5) {
      return (
        <div className="w-full complyFileUpload">
          <FileUpload
            label={item?.possible_options?.label}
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
            options={optionRenderer(item?.possible_options?.options)}
            className="selectOption w-[250px] mb-0"
            placeholder={item?.possible_options?.label}
            isDisabled={!editable}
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
            className="min-w-[250px] w-full border border-colorGrey/20 rounded h-44p px-1 py-6p datePopFixed"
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

  // Function to highlight text.
  const getHighlightedText = (text = "", highlight = "") => {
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

  return (
    <>
      <div className="flex justify-between text-sm text-colorLightBlack flex-wrap items-center p-1">
        <span className="font-bold block md:inline-block mb-1 md:mb-0">
          Details
        </span>
        <div className="flex gap-1 relative w-auto items-center">
          <div
            className=" cursor-pointer text-colorDarkBlue font-bold text-sm"
            onClick={() => setChildToParentValue(true)}
          >
            View Service Providers(SP)
          </div>
          <div className="flex relative w-auto">
            <SearchField
              label="Search Here..."
              className="input-h-36"
              debouncedQuery={debouncedQuery}
              setDebouncedQuery={setDebouncedQuery}
            />
          </div>
        </div>
      </div>
      {tableBody?.length > 0 ? (
        tableBody?.map((vertical) => {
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
                {vertical?.inputs?.map((inputData) => {
                  return (
                    <div
                      key={inputData?.org_interest_config_obligation_id}
                      className="flex gap-1 text-colorDarkGrey mb-1"
                    >
                      <label className="basis-1/4 text-xs font-bold mt-1">
                        {getHighlightedText(inputData?.title, debouncedQuery)}
                      </label>
                      <div className="flex gap-x-1 flex-wrap w-full">
                        {inputData?.responses?.map((field) => {
                          const fieldData = field.response;
                          return (
                            <div
                              key={
                                fieldData.org_interest_config_obligation_response_id
                              }
                              className="flex justify-between mb-12p w-[calc(50%-8px)]"
                            >
                              {fieldRenderer(fieldData, inputData)}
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
        })
      ) : (
        <div className="mx-1 border-t border-colorBlack/10 text-center py-[50px] text-colorDarkGrey text-sm">
          No Records Found.
        </div>
      )}

      {childToParentValue && (
        <ServiceProviderPopup
          setChildToParentValue={setChildToParentValue}
          expandData={expandData}
          selectedData={selectedData}
        />
      )}
    </>
  );
};

export default ExpandedDetail;
