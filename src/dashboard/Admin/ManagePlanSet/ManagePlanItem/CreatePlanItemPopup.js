import { useEffect, useState } from "react";
import DropdownInput from "../../../../common/FormsFields/DropdownInput/index";
import RadioboxInput from "../../../../common/FormsFields/RadioboxInput/RadioboxInput";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn/index";
import { apiCallPost } from "../../../../utils/api";
import { isEmpty, validSeqNum } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";

// Component for creating or editing a plan item
const CreatePlanItemPopup = ({
  setChildToParentValue,
  dropdownVerticalOption,
  dropdownStageOption,
  dropdownStatusOption,
  setShowMsg,
  setIsSuccess,
  getManagePlanitemList,
  selectPlanitemData,
  editCreatePlanitemPopup,
  setEditCreatePlanitemPopup,
}) => {
  // Initial state for the form
  const initialCreatePlanitem = {
    title: editCreatePlanitemPopup ? selectPlanitemData?.title : "",
    description: editCreatePlanitemPopup
      ? selectPlanitemData?.description || ""
      : "",
    remarks: editCreatePlanitemPopup ? selectPlanitemData?.remarks || "" : "",
    vertical_type: editCreatePlanitemPopup
      ? {
          label: selectPlanitemData?.vertical_type_text,
          value: selectPlanitemData?.vertical_type,
        }
      : { label: "", value: "" },
    stage: editCreatePlanitemPopup
      ? {
          label: selectPlanitemData?.stage_text,
          value: selectPlanitemData?.stage,
        }
      : { label: "", value: "" },
    status: editCreatePlanitemPopup
      ? {
          label: selectPlanitemData?.status_text,
          value: selectPlanitemData?.status.toString(),
        }
      : dropdownStatusOption.find((option) => option.label === "Active") || {
          label: "Active",
          value: "1",
        },
    module: editCreatePlanitemPopup
      ? selectPlanitemData?.module === "Integration"
        ? "0"
        : selectPlanitemData?.module === "Compliance"
        ? "1"
        : "2"
      : "0",
    list_sequence_number: editCreatePlanitemPopup
      ? selectPlanitemData?.list_sequence_number || ""
      : "",
  };
  // State management for form data and errors
  const [error, setError] = useState(false);
  const [addPlanitemData, setAddPlanitemData] = useState(initialCreatePlanitem);

  useEffect(() => {
    setAddPlanitemData({
      ...addPlanitemData,
    });
  }, [addPlanitemData?.module]);

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
    if (editCreatePlanitemPopup) {
      setEditCreatePlanitemPopup(false); //disable edit state -it props
    }
  };

  // Function to handle changes in input fields
  const changeHandler = (name, value) => {
    setAddPlanitemData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
    if (
      addPlanitemData[name] === "status" ||
      addPlanitemData[name] === "vertical_type" ||
      addPlanitemData[name] === "stage"
    ) {
      setError(true);
    }
  };

  // Function to handle changes in input fields for form elements
  const handleInputs = (e) => {
    setAddPlanitemData({ ...addPlanitemData, [e.target.name]: e.target.value });
    if (e.target.name === "module") {
      // Reset vartical and stage on change in module
      setAddPlanitemData({
        ...addPlanitemData,
        [e.target.name]: e.target.value,
        ["vertical_type"]: { label: "", value: "" },
        ["stage"]: { label: null, value: null },
      });
    }
  };

  // Function to handle form submission
  const submitHandler = async (name) => {
    document.body.classList.remove("overflow-hidden");
    const body = {
      title: addPlanitemData.title,
      description: addPlanitemData.description,
      remarks: addPlanitemData.remarks,
      vertical_type: addPlanitemData.vertical_type.value,
      stage:
        addPlanitemData.stage.value !== "" ? addPlanitemData.stage.value : null,
      module: addPlanitemData.module,
      status: addPlanitemData.status.value,
      list_sequence_number: addPlanitemData?.list_sequence_number || null,
    };

    if (editCreatePlanitemPopup) {
      body.stage =
        addPlanitemData.stage.value !== "" ? addPlanitemData.stage.value : null;
      const editBody = {
        ...body,
        planitem_id: selectPlanitemData.planitem_id,
      };
      const res = await apiCallPost(URLS.MANAGE_PLAN_ITEM_UPDATE, editBody);
      if (res.status === 200) {
        setIsSuccess(true);
        getManagePlanitemList();
        if (name === "Save & Update") {
          setShowMsg("Planitem has been updated successfully!"); //set message in tost
          setChildToParentValue(false); // toclose popup
          setEditCreatePlanitemPopup(false);
        }
      }
    } else {
      const res = await apiCallPost(URLS.MANAGE_PLAN_ITEM_CREATE, body);
      if (res.status === 200) {
        setIsSuccess(true);
        getManagePlanitemList();
        if (name === "Submit") {
          setShowMsg("Planitem has been created successfully!"); //set message in tost
          setChildToParentValue(false); // toclose popup
        }
      }
    }
  };

  // Function to validate form submission
  const submitValidation = () => {
    if (!addPlanitemData?.title?.trim()) {
      return "disable";
    }
    if (!addPlanitemData?.vertical_type?.label) {
      return "disable";
    }
    if (
      (addPlanitemData?.module == "1" || addPlanitemData?.module == "2") &&
      !isEmpty(addPlanitemData?.stage?.label)
    ) {
      return "disable";
    }
    if (
      addPlanitemData?.module == "0" &&
      isEmpty(addPlanitemData?.stage?.label)
    ) {
      return "disable";
    }
    return "active";
  };

  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] lg:max-w-[980px] my-1 mx-auto flex items-center  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-base lg:text-xl text-colorLightBlack">
              {editCreatePlanitemPopup ? "Edit Plan Item" : "Create Plan Item"}
            </div>
            <div className="ml-3 cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-24p pb-4p relative">
            <TextInput
              className=""
              label="Plan Item Title"
              name="PlanItemDescription"
              value={addPlanitemData.title}
              onChange={(e) => changeHandler("title", e.target.value)}
              errorMessage="Please enter valid plan item Title"
              required={true}
            />
            <TextInput
              className=""
              label="Description"
              name="description"
              maxLength={500}
              value={addPlanitemData.description}
              onChange={(e) => changeHandler("description", e.target.value)}
              required={false}
            />
            <div className="flex flex-wrap gap-12p mb-24p">
              <RadioboxInput
                name="module"
                value="0"
                label="Integrations Plan Item"
                id="integrationsplanitem"
                checked={addPlanitemData?.module === "0"}
                onChange={(e) => handleInputs(e)}
              />

              <RadioboxInput
                name="module"
                value="1"
                label="Compliance Plan Item"
                id="complianceplanitem"
                checked={addPlanitemData?.module === "1"}
                onChange={(e) => handleInputs(e)}
              />
              <RadioboxInput
                name="module"
                value="2"
                label="Operational Plan Item"
                id="operationalPlanItem"
                checked={addPlanitemData?.module === "2"}
                onChange={(e) => handleInputs(e)}
              />
            </div>

            <TextInput
              className=""
              label="Sequence Number"
              name="SequenceNumber"
              validationType="number"
              value={addPlanitemData.list_sequence_number}
              onKeyDown={(evt) => validSeqNum(evt)}
              onChange={(e) =>
                changeHandler("list_sequence_number", e.target.value)
              }
              required={false}
            />

            <div className="sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-12p ">
              <DropdownInput
                title="Vertical Type"
                name="vertical_type"
                placeholder="Vertical Type"
                value={addPlanitemData.vertical_type}
                options={
                  addPlanitemData?.module != 0
                    ? dropdownVerticalOption
                    : dropdownVerticalOption?.filter(
                        (xItem) => xItem?.label !== "Generic"
                      )
                }
                required
                onChange={(selectedOption) => {
                  changeHandler("vertical_type", {
                    label: selectedOption.label,
                    value: selectedOption.value,
                  });
                }}
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select vertical"
              />

              <DropdownInput
                title="Stage"
                name="stage_type"
                placeholder="Stage"
                value={addPlanitemData.stage}
                options={dropdownStageOption}
                required={
                  addPlanitemData.module === "1" ||
                  addPlanitemData?.module === "2"
                    ? false
                    : true
                }
                className={
                  addPlanitemData?.module === "1" ||
                  (addPlanitemData?.module === "2" ? "disable" : "")
                }
                isDisabled={
                  addPlanitemData?.module == 1 || addPlanitemData?.module == 2
                    ? true // here need ternary operator because bracket is removing due to formatter
                    : false
                }
                onChange={(selectedOption) => {
                  changeHandler("stage", {
                    label: selectedOption?.label,
                    value: selectedOption?.value,
                  });
                }}
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage={
                  !(
                    addPlanitemData.module === "1" ||
                    addPlanitemData?.module === "2"
                  )
                    ? "Please select stage type"
                    : " "
                }
              />
              <DropdownInput
                title="Status"
                name="status_type"
                placeholder="Status"
                value={addPlanitemData.status}
                options={dropdownStatusOption}
                required={true}
                onChange={(selectedOption) => {
                  changeHandler("status", {
                    label: selectedOption?.label,
                    value: selectedOption?.value,
                  });
                }}
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select status type"
              />
            </div>
          </div>
          <div className="p-24p pt-0 grid grid-cols-2 gap-12p lg:gap-24p">
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              type="submit"
              name={editCreatePlanitemPopup ? "Save & Update" : "Create"}
              onClickFunc={() =>
                submitHandler(
                  editCreatePlanitemPopup ? "Save & Update" : "Submit"
                )
              }
              className={`${submitValidation()}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePlanItemPopup;
