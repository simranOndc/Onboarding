import React, { useEffect, useState } from "react";
import DropdownInput from "../../../../../common/FormsFields/DropdownInput/index";
import MultiTextInput from "../../../../../common/FormsFields/MultiTextInput";
import RadioboxInput from "../../../../../common/FormsFields/RadioboxInput/RadioboxInput";
import TextInput from "../../../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../../../common/icons/CloseIcon";
import RichTextEditor from "../../../../../common/richTextEditor";
import SubmitBtn from "../../../../../common/submitBtn/index";
import ToggleRadio from "../../../../../common/toggleRadio";
import { isEmpty, validSeqNum } from "../../../../../utils/common";
import AddInput from "../AddInput";
import {
  BETA_PROD_NO_DATA_STATUS,
  CATALOGUE_REJECT,
  CATALOGUE_SCORE,
  CORE_LOG_VERIFICATION,
  IGM_LOG_VERIFICATION,
  PRAMAAN,
  PRE_PROD_NO_DATA,
  PRE_PROD_NO_DATA_STATUS,
  PRE_PROD_REGISTRY,
  PRE_PROD_SUBS_ID,
  PROD_NO_DATA,
  PROD_REGISTRY,
  PROD_SUBS_ID,
  RSF_LOG_VERIFICATION,
  STAG_REGISTRY,
  STAG_SUBS_ID,
} from "../constant";

const UpdateRequirement = ({
  setChildToParentValue,
  onChangeHandler,
  formData,
  updateObligation,
  handleKeyPress,
  tagDeleteHandler,
  setTags,
  tags,
  tagsList,
  inputType,
  setInputType,
  setUpdateForm,
  setFormData,
  meta,
  deleteInputField,
  isCopied,
  controlTypeStatus,
  setDeletedInputFieldArr,
}) => {
  const isStageRequired =
    formData?.module == 1 || formData?.module == 2 ? false : true;
  const [tooltip, setTooltip] = useState(formData?.tooltip);
  const [isAutoVerify, setIsAutoVerify] = useState(
    formData.is_auto_verified == 1 ? true : false
  );
  const [isInfoHub, setIsInfoHub] = useState(
    formData.add_to_infohub == 1 ? true : false
  );
  const [controlType, setControlType] = useState("");

  //Emptying deleted inputs when popup closes
  useEffect(() => {
    return () => {
      setDeletedInputFieldArr([]);
    };
  }, []);

  useEffect(() => {
    if (formData?.module == 1 || formData?.module == 2) {
      onChangeHandler("stage", null);
    }
  }, [formData?.module]);

  useEffect(() => {
    const _formData = JSON.parse(JSON.stringify(formData));
    _formData.tooltip = tooltip;
    _formData.is_auto_verified = isAutoVerify ? 1 : 0;
    _formData.add_to_infohub = isInfoHub ? 1 : 0;
    setFormData(_formData);
  }, [tooltip, isAutoVerify, isInfoHub]);

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
    setUpdateForm(false);
  };

  const canSubmit = () => {
    // The condition for enabling the submit button
    return (
      formData?.title &&
      (isStageRequired ? formData?.stage : true) && // Check stage only if it's required
      inputTypeHasNoErrors()
    );
  };
  const inputTypeHasNoErrors = () => {
    let errors = false;
    const _inputType = JSON.parse(JSON.stringify(inputType));
    _inputType.forEach((input) => {
      const inputName = input.input;
      if (
        inputName === STAG_SUBS_ID ||
        inputName === PRE_PROD_SUBS_ID ||
        inputName === PROD_SUBS_ID ||
        inputName === STAG_REGISTRY ||
        inputName === PRE_PROD_REGISTRY ||
        inputName === PROD_REGISTRY ||
        inputName === PRE_PROD_NO_DATA ||
        inputName === PROD_NO_DATA ||
        inputName === PRE_PROD_NO_DATA_STATUS ||
        inputName === BETA_PROD_NO_DATA_STATUS ||
        inputName === PRAMAAN ||
        inputName === CORE_LOG_VERIFICATION ||
        inputName === IGM_LOG_VERIFICATION ||
        inputName === RSF_LOG_VERIFICATION ||
        inputName === CATALOGUE_REJECT ||
        inputName === CATALOGUE_SCORE
      ) {
        return true;
      } else if (
        !inputName ||
        !input.label ||
        ((inputName === "Radio" ||
          inputName === "Checkbox" ||
          inputName === "Dropdown") &&
          !input?.options?.length)
      ) {
        errors = true;
        return;
      }
    });
    return !errors;
  };

  const addInput = () => {
    let data = inputType;
    const newinput = {
      input: "",
      AddToProfile: "0",
      isDeclare: "0",
      isEditable: "0",
      label: "",
      value: "",
      obligation_response_id: "",
    };
    data.push(newinput);
    setInputType([...data]);
  };
  const selectTypeChangeHandler = (value, index, key) => {
    const data = inputType;

    if (key == "options") {
      let optionsValue = value?.split(",");
      data[index][key] = optionsValue;
    } else if (key == "input") {
      data[index]["label"] = "";
      data[index][key] = value;
    } else {
      data[index][key] = value;
    }
    setInputType([...data]);
  };

  const getInputType = (inputType, index) => {
    const type = inputType.input ? inputType.input : "";

    switch (type) {
      case "Text":
      case "Upload":
      case "Date":
      case "DateTime":
        return (
          <React.Fragment key={inputType.input + index}>
            <TextInput
              className=""
              label="Field Label"
              name="field-label"
              validationType="text"
              required={true}
              value={inputType?.label}
              onChange={(e) =>
                selectTypeChangeHandler(e.target.value, index, "label")
              }
            />
          </React.Fragment>
        );

      case "Dropdown":
        return (
          <React.Fragment key={inputType.input + index}>
            <TextInput
              className=""
              label="Field Label"
              name="field-label"
              validationType="text"
              required={true}
              value={inputType?.label}
              onChange={(e) =>
                selectTypeChangeHandler(e.target.value, index, "label")
              }
            />
            <div className="">
              <TextInput
                className="mb-0"
                label="Field Value"
                name="field-value"
                validationType="text"
                required={true}
                maxLength={500}
                value={inputType?.options?.toString() || ""}
                onChange={(e) =>
                  selectTypeChangeHandler(e.target.value, index, "options")
                }
              />
              <div className="text-xs text-colorDarkGrey">
                Note: Value split comma separated like as (option1, option2,
                option3)
              </div>
            </div>
          </React.Fragment>
        );
      case "Checkbox":
      case "Radio":
        return (
          <React.Fragment key={inputType.input + index}>
            <TextInput
              className=""
              label="Field Label"
              name="field-label"
              validationType="text"
              required={true}
              value={inputType?.label}
              onChange={(e) =>
                selectTypeChangeHandler(e.target.value, index, "label")
              }
            />
            <div className="">
              <TextInput
                className="mb-0"
                label="Field Value"
                name="field-value"
                validationType="text"
                required={true}
                value={inputType?.options?.toString() || ""}
                onChange={(e) =>
                  selectTypeChangeHandler(e.target.value, index, "options")
                }
                maxLength={500}
              />
              <div className="text-xs text-colorDarkGrey">
                Note: Value split comma separated like as (option1, option2,
                option3)
              </div>
            </div>
          </React.Fragment>
        );

      case "Textarea":
        return (
          <React.Fragment key={inputType.input + index}>
            <TextInput
              className=""
              label="Field Label"
              name="field-label"
              validationType="text"
              required={true}
              value={inputType?.label}
              onChange={(e) =>
                selectTypeChangeHandler(e.target.value, index, "label")
              }
              maxLength={500}
            />
          </React.Fragment>
        );
      case STAG_SUBS_ID:
      case PRE_PROD_SUBS_ID:
      case PROD_SUBS_ID:
      case STAG_REGISTRY:
      case PRE_PROD_REGISTRY:
      case PROD_REGISTRY:
      case PRE_PROD_NO_DATA:
      case PROD_NO_DATA:
      case PRE_PROD_NO_DATA_STATUS:
      case BETA_PROD_NO_DATA_STATUS:
      case PRAMAAN:
      case CORE_LOG_VERIFICATION:
      case IGM_LOG_VERIFICATION:
      case RSF_LOG_VERIFICATION:
      case CATALOGUE_REJECT:
      case CATALOGUE_SCORE:
        return <></>;
    }
  };

  const vertical = meta?.vertical?.filter(
    (item) => item?.value == formData?.vertical_type
  );
  const staging = meta?.staging?.filter(
    (item) => item?.value == formData?.stage
  );
  const status = meta?.status?.filter(
    (item) => item?.value == formData?.status
  );

  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] lg:max-w-[980px] my-1 mx-auto flex items-center w-full h-[calc(100%-32px)] min-h-[calc(100%-32px)]">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p mb-10p border-b border-solid border-colorGrey/[12px] mx-24p">
            <div className="font-bold text-base lg:text-xl text-colorLightBlack">
              {isCopied ? "Copy Requirement" : "Edit Requirement"}
            </div>
            <div className="ml-3 cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-14p pb-4p relative overflow-y-auto flex-auto">
            <TextInput
              className=""
              label="Requirement Display Title"
              name="title"
              value={formData.title}
              onChange={(e) => onChangeHandler("title", e.target.value)}
              errorMessage="Please enter valid requirement display title"
              required={true}
              maxLength={500}
            />
            <div className="flex font-bold text-colorGrey radio-title-req mb-4p">
              Tooltip
            </div>
            <div className="mb-24p">
              <RichTextEditor value={tooltip} setValue={setTooltip} />
            </div>
            <TextInput
              className=""
              label="Remarks"
              name="remarks"
              value={formData.remarks}
              onChange={(e) => onChangeHandler("remarks", e.target.value)}
              required={false}
              maxLength={500}
            />
            <div className="flex flex-wrap md:flex-nowrap sm:gap-x-12p ">
              <div className="w-full md:w-1/2 lg:w-1/3">
                <DropdownInput
                  title="Status"
                  name="status"
                  placeholder="Status"
                  value={status?.[0]}
                  options={meta?.status}
                  className=""
                  onChange={(selectedOption) => {
                    onChangeHandler("status", selectedOption?.value);
                  }}
                />
              </div>
              <div className="flex flex-wrap items-center mb-20p md:w-1/2 lg:w-2/3">
                <ToggleRadio
                  setIsToggle={setIsAutoVerify}
                  isToggle={isAutoVerify}
                  title="Do you want this requirement to be Auto-verified?"
                />
              </div>
            </div>
            <div className="mb-20p">
              <ToggleRadio
                setIsToggle={setIsInfoHub}
                isToggle={isInfoHub}
                title="Add to Info Hub"
              />
            </div>
            <div className="mb-24p">
              <div className="flex font-bold text-colorGrey radio-title-req mb-4p">
                Demo Type
              </div>
              <div className="flex flex-wrap gap-12p">
                <RadioboxInput
                  name="radioplanitem"
                  value="1"
                  label="Yes"
                  id="integrationsplanitem"
                  checked={formData?.is_demo_type == 1 ? true : false}
                  onChange={() => {
                    onChangeHandler("is_demo_type", 1);
                  }}
                />
                <RadioboxInput
                  name="radioplanitem"
                  value="0"
                  label="No"
                  id="complianceplanitem"
                  checked={formData?.is_demo_type == 0 ? true : false}
                  onChange={() => {
                    onChangeHandler("is_demo_type", 0);
                  }}
                />
              </div>
            </div>
            <DropdownInput
              title="Resource Link"
              name="resource_link"
              placeholder="Resource Link"
              isMulti={true}
              chips={true}
              value={formData?.resource_link}
              options={meta?.resource}
              className=""
              onChange={(selectedOption) => {
                onChangeHandler("resource_link", selectedOption);
              }}
            />

            <div className="mb-24p">
              <div className="flex font-bold text-colorGrey radio-title-req mb-4p">
                Requirement Type{" "}
                <sup className="relative ondc-required top-[4px] text-colorRed leading-1">
                  {" "}
                  *
                </sup>
              </div>
              <div className="flex flex-wrap gap-12p">
                <RadioboxInput
                  name="module"
                  value="0"
                  label="Integrations Requirement"
                  id="integrationsplanitem1"
                  checked={formData?.module == 0 ? true : false}
                  onChange={() => onChangeHandler("module", 0)}
                />
                <RadioboxInput
                  name="module"
                  value="1"
                  label="Compliance Requirement"
                  id="complianceplanitem1"
                  checked={formData?.module == 1 ? true : false}
                  onChange={() => {
                    onChangeHandler("module", 1);
                  }}
                />
                <RadioboxInput
                  name="module"
                  value="2"
                  label="Operational Requirement"
                  id="operationalplanitem1"
                  checked={formData?.module == 2 ? true : false}
                  onChange={() => onChangeHandler("module", 2)}
                />
              </div>
            </div>

            <div className="sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-12p ">
              <DropdownInput
                title="Vertical Type"
                name="vertical_type"
                placeholder="Vertical Type"
                value={vertical?.[0]}
                options={
                  formData?.module !== 0
                    ? meta?.vertical
                    : meta?.vertical?.filter(
                        (xItem) => xItem?.label !== "Generic"
                      )
                }
                required={true}
                onChange={(selectedOption) => {
                  onChangeHandler("vertical_type", selectedOption?.value);
                }}
              />
              <DropdownInput
                title="Stage"
                name="stage"
                placeholder="Stage"
                value={
                  formData?.module == 1 || formData?.module == 2
                    ? null
                    : staging?.[0]
                }
                options={meta?.staging}
                required={isStageRequired}
                className={!isStageRequired && "disable"}
                onChange={(selectedOption) => {
                  onChangeHandler("stage", selectedOption?.value);
                }}
                isDisabled={
                  formData?.module == 1 || formData?.module == 2 ? true : false
                }
              />
              {!isCopied && (
                <TextInput
                  className=""
                  label="Sequence Number"
                  name="list_sequence_number"
                  value={formData?.list_sequence_number}
                  onKeyDown={(evt) => validSeqNum(evt)}
                  onChange={(e) => {
                    if (/^\d+$/.test(e.target.value) || !e.target.value) {
                      onChangeHandler("list_sequence_number", e.target.value);
                    }
                  }}
                />
              )}
            </div>

            {!isEmpty(formData?.dependentObligation) && (
              <div className="mb-24p">
                <div className="flex font-bold text-colorGrey radio-title-req mb-4p">
                  Dependency On
                </div>
                <ul className="ml-20p list-disc">
                  {formData?.dependentObligation?.map((item) => {
                    return (
                      <li key={item?.obligation_id}>
                        {"ID-" + item?.obligation_id + " " + item?.title}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            <MultiTextInput
              className=""
              label="Tag"
              name="tags"
              validationType=""
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              onKeyDown={(e) => handleKeyPress(e)}
              errorMessage=""
              addTagData={tagsList}
              tagDeleteHandler={tagDeleteHandler}
            />

            <div className="flex flex-wrap md:gap-x-2 lg:gap-x-3"></div>
            <div className="text-colorLightBlack text-md font-bold mb-12p">
              Input Type
            </div>
            {inputType.length > 1 && controlTypeStatus(inputType) && (
              <div className="text-errorColor ondc-error-msg mb-[6px]">
                You can`t select Subscriber ID control.
              </div>
            )}
            <AddInput
              responseType={meta?.responseType}
              inputType={inputType}
              selectTypeChangeHandler={selectTypeChangeHandler}
              getInputType={getInputType}
              selectInputType={true}
              deleteInputField={deleteInputField}
              setControlType={setControlType}
              controlType={controlType}
            />
            <div
              className={`${
                controlTypeStatus(inputType) && "disable"
              } p-0 md:px-1 py-8p text-base font-bold text-colorDarkBlue inline-block cursor-pointer`}
            >
              <span onClick={() => addInput()}> Add Another Input Type</span>
            </div>
          </div>

          <div className="p-24p pt-20p grid grid-cols-2 gap-12p lg:gap-24p">
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              type="submit"
              name={`Save & Update`}
              onClickFunc={() => updateObligation()}
              className={`${
                !canSubmit() ||
                (inputType.length > 1 && controlTypeStatus(inputType))
                  ? "disable"
                  : ""
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateRequirement;
