import moment from "moment";
import React, { useEffect, useState } from "react";
import DateInput from "../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../common/FormsFields/DropdownInput/index";
import FileUpload from "../../../common/FormsFields/FileUpload/FileUpload";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn/index";
import { fileCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import { tailwindClass } from "./tailwindClasses";

const CreateResourcePopup = ({
  setChildToParentValue,
  dropdownVerticapOption,
  dropdownDocumentTypeOption,
  setShowMsg,
  setIsSuccess,
  getResourceList,
  selectedUser,
  editCreateResourcePopup,
  setEditCreateResourcePopup,
}) => {
  const initialCreateResource = {
    title: editCreateResourcePopup ? selectedUser?.title : "",
    description: editCreateResourcePopup ? selectedUser?.description || "" : "",
    remarks: editCreateResourcePopup ? selectedUser?.remarks || "" : "",
    vertical_type: editCreateResourcePopup
      ? {
          label: selectedUser?.vertical_type,
          value: selectedUser?.vertical_id,
        }
      : { label: "", value: "" },
    resource_type: editCreateResourcePopup
      ? {
          label: selectedUser?.resource_name,
          value: selectedUser?.resource_type,
        }
      : { label: "", value: "" },
    tag: editCreateResourcePopup
      ? selectedUser.tag
        ? selectedUser.tag
            ?.split(",")
            ?.map((el, index) => ({ value: el, ID: index }))
        : []
      : [],
    filepath: editCreateResourcePopup ? selectedUser.filepath : "",
    version: editCreateResourcePopup
      ? selectedUser?.version
        ? selectedUser?.version
        : "1.0"
      : "1.0",
    is_submitted: "",
    expiry_date: editCreateResourcePopup
      ? selectedUser?.expiry_date === null
        ? ""
        : new Date(selectedUser?.expiry_date)
      : "",
    resource_document: editCreateResourcePopup
      ? selectedUser.resource_document
      : [],
  };

  const [addResourceData, setAddResourceData] = useState(initialCreateResource);
  const [resetFile, setResetFile] = useState(0);
  const [tagInput, setTagInput] = useState();
  const [id, setID] = useState(1);
  const [error, setError] = useState(false);
  const [isUrlEnable, setIsUrlEnable] = useState(false);
  const { disabledStatus, activeStatus, pendingStatus } = tailwindClass;

  useEffect(() => {
    if (
      editCreateResourcePopup &&
      addResourceData?.resource_type?.label == "Reference Links"
    ) {
      setIsUrlEnable(true);
    }
  }, []);

  const changeHandler = (name, value) => {
    setAddResourceData((prev) => {
      return {
        ...prev,
        [name]: name === "tag" ? [...prev[name], value] : value,
      };
    });

    if (
      addResourceData[name] === "resource_type" ||
      addResourceData[name] === "vertical_type"
    ) {
      setError(true);
    }
  };

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
    if (editCreateResourcePopup) {
      setEditCreateResourcePopup(false); //disable edit state -it props
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      setTagInput("");
      const { name, value } = e.target;

      setID((prev) => prev + 1);
      changeHandler(name, { value, ID: id });
    }
  };

  const submitHandler = async (name) => {
    document.body.classList.remove("overflow-hidden");
    const formData = new FormData();
    if (name === "Submit") {
      changeHandler("is_submitted", "1");
      formData.append("is_submitted", "1");
    } else {
      changeHandler("is_submitted", "0");
      formData.append("is_submitted", "0");
    }
    formData.append("title", addResourceData.title);
    if (addResourceData.description) {
      formData.append("description", addResourceData.description);
    }
    if (addResourceData.remarks) {
      formData.append("remarks", addResourceData.remarks);
    }
    formData.append("vertical_type", +addResourceData.vertical_type.value);
    formData.append("resource_type", +addResourceData.resource_type.value);
    if (addResourceData.tag.length > 0) {
      formData.append(
        "tag",
        addResourceData.tag?.map((el) => el.value)
      );
    }

    formData.append(
      "filepath",
      addResourceData.filepath != null || addResourceData.filepath != ""
        ? addResourceData.filepath
        : ""
    );

    if (addResourceData.expiry_date) {
      formData.append(
        "expiry_date",
        moment(addResourceData.expiry_date).format("YYYY-MM-DD")
      );
    }

    // when edit
    if (editCreateResourcePopup) {
      formData.append("resource_id", selectedUser.resource_id);
      const res = await fileCallPost(URLS.ADMIN_UPDATE_RESOURCE, formData);
      if (res.status === 200) {
        setIsSuccess(true);
        await getResourceList();
        if (name === "Submit") {
          setShowMsg("Resource has been updated successfully!"); //set message in tost
          setChildToParentValue(false); // toclose popup
        }
        if (name === "Save as Draft") {
          setShowMsg("Data save as draft");
        }
      }
      setEditCreateResourcePopup(!editCreateResourcePopup);
      setChildToParentValue(false); // toclose popup
      // when edit
    } else {
      const res = await fileCallPost(URLS.ADMIN_CREATE_RESOURCE, formData);
      if (res.status === 200) {
        setIsSuccess(true);
        await getResourceList();
        if (name === "Submit") {
          setShowMsg("Resource has been created successfully!"); //set message in tost
        }
        if (name === "Save as Draft") {
          setShowMsg("Data save as draft");
        }
        setChildToParentValue(false); // toclose popup
      }
    }
  };

  const tagDeleteHandler = (tag) => {
    setAddResourceData((prev) => {
      return {
        ...prev,
        tag: prev.tag.filter((item) => {
          return item?.ID !== tag.ID;
        }),
      };
    });
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[980px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex items-start justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-base lg:text-xl text-colorLightBlack">
              {editCreateResourcePopup ? "Edit Resource" : "Create Resource"}
            </div>
            <div className="flex">
              {editCreateResourcePopup && (
                <span
                  className={
                    selectedUser.status_text === "Disable"
                      ? disabledStatus
                      : selectedUser.status_text === "Active"
                      ? activeStatus
                      : pendingStatus
                  }
                >
                  {selectedUser.status_text}
                </span>
              )}

              <div
                className="mb:ml-3 ml-1 cursor-pointer"
                onClick={handleClosePopup}
              >
                <CloseIcon />
              </div>
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-24p pb-4p relative overflow-y-auto flex-auto">
            <TextInput
              className=""
              label="Resource Title"
              name="title"
              validationType="name"
              value={addResourceData.title}
              onChange={(e) => changeHandler("title", e.target.value, "name")}
              errorMessage="Please enter valid resource title"
              required={true}
            />
            <TextInput
              className=""
              label="Resource Description"
              name="description"
              maxLength={2000}
              value={addResourceData.description}
              onChange={(e) =>
                changeHandler("description", e.target.value, "text")
              }
            />
            <TextInput
              className=""
              label="Internal Remark"
              name="remarks"
              value={addResourceData.remarks}
              onChange={(e) => changeHandler("remarks", e.target.value, "text")}
              required={false}
            />
            <div className="sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-12p ">
              <DropdownInput
                name="vertical_type"
                placeholder="Vertical"
                value={addResourceData.vertical_type}
                options={dropdownVerticapOption}
                required
                className=""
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

              <TextInput
                className="disable"
                label="Version"
                name="version"
                validationType="text"
                value={addResourceData.version}
                onChange={(e) =>
                  changeHandler("version", e.target.value, "text")
                }
                errorMessage="Please enter valid version"
                required={true}
              />
              <div className="w-full mb-24p md:mb-0">
                <DateInput
                  name="Valid Till"
                  passDateToComponent={(date) => {
                    changeHandler("expiry_date", date);
                  }}
                  selectedDate={addResourceData.expiry_date}
                  classParent=""
                  dateFormat="dd/MM/yyyy"
                  minDate={new Date()}
                  disabled={false}
                  required={false}
                />
                {error && addResourceData?.expiry_date && (
                  <span className="text-sm text-errorColor mt-[3px] block">
                    Please enter valid Date
                  </span>
                )}
              </div>
              <DropdownInput
                name="resource_type"
                placeholder="Document Type"
                value={addResourceData.resource_type}
                options={dropdownDocumentTypeOption}
                required={true}
                className=""
                onChange={(selectedOption) => {
                  setResetFile((prv) => prv + 1);
                  setAddResourceData({
                    ...addResourceData,
                    resource_document: "",
                    filepath: "",
                  });
                  setIsUrlEnable(
                    selectedOption?.label === "Reference Links" ? true : false
                  );
                  changeHandler("resource_type", {
                    label: selectedOption?.label,
                    value: selectedOption?.value,
                  });
                }}
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select document type"
              />
              {isUrlEnable ? (
                <TextInput
                  className=""
                  label="URL"
                  name="filepath"
                  validationType="name"
                  value={
                    addResourceData?.filepath?.length
                      ? addResourceData?.filepath
                      : ""
                  }
                  onChange={(e) =>
                    changeHandler("filepath", e.target.value, "name")
                  }
                  errorMessage="Please enter valid resource title"
                  required={true}
                  maxLength={2000}
                />
              ) : (
                <FileUpload
                  required={true}
                  className="remove-Lable"
                  imageHandler={(data) => {
                    changeHandler("filepath", data[0]);
                  }}
                  formatCriteria="PDF/Docx/MP4/Text & Max size 100MB"
                  maxSize={100000000}
                  initialSelectedFile={
                    addResourceData?.resource_document?.[0]?.filename
                      ? addResourceData?.resource_document
                      : addResourceData?.resource_document?.[0]?.filename || ""
                  }
                  reset={resetFile || ""}
                  accept="application/pdf,application/text,application/msword,application/vnd.ms-excel,video/mp4,image/jpeg,image/jpg"
                />
              )}
            </div>
            <div className="w-full">
              <TextInput
                className="mt-2"
                label="Tag"
                name="tag"
                value={tagInput || ""}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => handleKeyPress(e)}
                errorMessage=""
              />
            </div>
            <div className="w-full">
              {addResourceData.tag.length > 0 &&
                addResourceData.tag.map((el, index) => (
                  <span
                    key={index}
                    onClick={() => tagDeleteHandler(el)}
                    style={{
                      backgroundColor: "rgba(0, 174, 239, 0.1)",
                      color: "#00AEEF",
                      marginRight: "5px",
                    }}
                  >
                    {el.value} <CloseIcon />
                  </span>
                ))}
            </div>
          </div>
          <div className="p-24p pt-0 grid grid-cols-2 gap-12p lg:gap-24p">
            <SubmitBtn
              type="button"
              name="Save as Draft"
              className="button-outline text-sm lg:text-base"
              onClickFunc={() => submitHandler("Save as Draft")}
            />
            <SubmitBtn
              type="submit"
              name={editCreateResourcePopup ? "Update Resource" : "Submit"}
              onClickFunc={() => submitHandler("Submit")}
              className={`text-sm lg:text-base ${
                (!addResourceData?.title?.trim() ||
                  !addResourceData?.vertical_type?.label ||
                  !addResourceData?.resource_type?.label ||
                  !addResourceData?.version ||
                  !addResourceData?.filepath) &&
                "disable"
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateResourcePopup;
