import { useEffect, useState } from "react";
import DropdownInput from "../../../common/FormsFields/DropdownInput/index";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn/index";
import { apiCallPost } from "../../../utils/api";
import { isEmpty, validSeqNum } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";

const CreateCategoryPopup = ({
  setChildToParentValue,
  dropdownStatusOption,
  dropdownParentCategory,
  editCategoryPopup,
  setEditCategoryPopup,
  getCategoryList,
  selectedCategoryRow,
  setShowMsg,
  setIsSuccess,
  getFiterMeta = () => {},
}) => {
  const default_parent_id = { label: "Null", value: "0" };
  const initialCreateCategory = {
    category_id: editCategoryPopup ? selectedCategoryRow?.category_id : "",
    name: editCategoryPopup ? selectedCategoryRow?.name : "",
    parent_category_id: selectedCategoryRow?.parent_category_id
      ? {
          label: selectedCategoryRow?.parent_category_name,
          value: selectedCategoryRow?.parent_category_id,
        }
      : { label: "Null", value: null },
    list_sequence_number: editCategoryPopup
      ? selectedCategoryRow?.list_sequence_number
      : "",
    status: editCategoryPopup
      ? {
          label: selectedCategoryRow?.status_text,
          value: selectedCategoryRow?.status.toString(),
        }
      : { label: "active", value: "" },
    description: editCategoryPopup ? selectedCategoryRow?.description : "",
    reg_mapping_code: editCategoryPopup
      ? selectedCategoryRow?.reg_mapping_code
      : "",
  };
  const [addCreateCategoryData, setAddCreateCategoryData] = useState(
    initialCreateCategory
  );
  const [error, setError] = useState(false);
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
    if (editCategoryPopup) {
      setEditCategoryPopup(false);
    }
  };
  useEffect(() => {
    const temp = JSON.parse(JSON.stringify(initialCreateCategory));
    if (!isEmpty(selectedCategoryRow?.parent_category_id)) {
      temp.parent_category_id = {
        label: selectedCategoryRow?.parent_category_name,
        value: selectedCategoryRow?.parent_category_id,
      };
    } else {
      temp.parent_category_id = default_parent_id;
    }
    setAddCreateCategoryData(temp);
  }, []);

  const changeHandler = (name, value) => {
    setAddCreateCategoryData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const submitHandler = async () => {
    if (!editCategoryPopup) {
      const payload = {
        name: addCreateCategoryData?.name?.trim(),
        parent_category_id: +addCreateCategoryData?.parent_category_id?.value,
        status: addCreateCategoryData?.status?.value,
        description: addCreateCategoryData?.description,
        reg_mapping_code: addCreateCategoryData?.reg_mapping_code || "",
        list_sequence_number:
          +addCreateCategoryData?.list_sequence_number > 0
            ? +addCreateCategoryData?.list_sequence_number
            : null,
      };
      const res = await apiCallPost(URLS?.POST_CATEGORY_CREATE, payload);
      const msg = res?.data?.data?.message || "Success";
      if (res?.status === 200) {
        getCategoryList();
        handleClosePopup();
        setIsSuccess(true);
        setShowMsg(msg);
        setError(false);
        getFiterMeta();
      }
    } else {
      const payload = {
        category_id: addCreateCategoryData?.category_id,
        name: addCreateCategoryData?.name?.trim(),
        parent_category_id: +addCreateCategoryData?.parent_category_id?.value,
        list_sequence_number:
          +addCreateCategoryData?.list_sequence_number > 0
            ? +addCreateCategoryData?.list_sequence_number
            : null,
        status: addCreateCategoryData?.status?.value,
        description: addCreateCategoryData?.description,
        reg_mapping_code: addCreateCategoryData?.reg_mapping_code || "",
      };
      const res = await apiCallPost(URLS?.CATEGORY_UPDATE_LIST, payload);
      const msg = res?.data?.data?.message || "Success";
      if (res?.status === 200) {
        getCategoryList();
        handleClosePopup();
        setIsSuccess(true);
        setShowMsg(msg);
        getFiterMeta();
      }
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[663px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              {editCategoryPopup ? "Edit Domain" : "Create Domain"}
            </div>
            <div className="flex">
              <div className="ml-3 cursor-pointer" onClick={handleClosePopup}>
                <CloseIcon />
              </div>
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-24p pb-2p relative overflow-y-auto flex-auto">
            <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p ">
              <TextInput
                label="Domain Name"
                name="name"
                validationType="name"
                value={addCreateCategoryData.name}
                onChange={(e) => changeHandler("name", e.target.value)}
                errorMessage="Please enter value for Domain Name"
                required={true}
              />
              <DropdownInput
                title="Parent Domain"
                name="parent_category_id"
                placeholder="Parent Domain"
                value={addCreateCategoryData.parent_category_id}
                options={dropdownParentCategory}
                className=""
                onChange={(selectedOption) => {
                  changeHandler("parent_category_id", {
                    label: selectedOption.label,
                    value: selectedOption.value,
                  });
                }}
                validationType="dropDown"
                validateSelf={false}
              />
              <TextInput
                label="Registry Mapping Code"
                name="reg_mapping_code"
                validationType=""
                value={addCreateCategoryData.reg_mapping_code}
                onChange={(e) =>
                  changeHandler("reg_mapping_code", e.target.value)
                }
              />
              <TextInput
                label="Seq. No"
                name="number"
                type="number"
                validationType=""
                value={addCreateCategoryData.list_sequence_number}
                onKeyDown={(evt) => validSeqNum(evt)}
                onChange={(e) =>
                  changeHandler("list_sequence_number", e.target.value)
                }
                required={false}
                error={error}
                errorMessage="Please enter value for List Sequence Number."
              />
            </div>
            <DropdownInput
              title="Status"
              name="status"
              placeholder="Status"
              value={addCreateCategoryData?.status}
              options={dropdownStatusOption}
              required
              className=""
              onChange={(selectedOption) => {
                changeHandler("status", {
                  label: selectedOption.label,
                  value: selectedOption.value,
                });
              }}
              validationType="dropDown"
              validateSelf={true}
              error={error}
              errorMessage="Please select value for Status."
            />
            <div className="sm:grid sm:grid-cols-1">
              <div className="w-full">
                <TextInput
                  label="Description"
                  name="description"
                  maxLength={500}
                  value={addCreateCategoryData.description}
                  onChange={(e) => changeHandler("description", e.target.value)}
                />
              </div>
            </div>
          </div>
          <div className="p-24p pt-8p grid grid-cols-2 gap-24p">
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline"
              onClickFunc={() => handleClosePopup()}
            />
            <SubmitBtn
              type="submit"
              name={`${editCategoryPopup ? "Update" : "Submit"}`}
              onClickFunc={() => submitHandler()}
              className={`${
                (!addCreateCategoryData?.name?.trim() ||
                  !addCreateCategoryData?.status?.value) &&
                "disable"
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateCategoryPopup;
