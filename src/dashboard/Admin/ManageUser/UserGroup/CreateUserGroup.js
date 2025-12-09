import { useEffect, useState } from "react";
import DropdownInput from "../../../../common/FormsFields/DropdownInput/index";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn/index";
import { apiCallPost } from "../../../../utils/api";
import { checkValidation } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";

const CreateUserGroup = ({
  setChildToParentValue,
  setIsCreateAnnouncementPopup,
  selectedData,
  setShowMsg = () => {},
  setIsSuccess = () => {},
  setSelectedUser = () => {},
  getListing,
  resetAnnouncement,
  editMode,
  setSelectedRow,
}) => {
  const [formData, setFormData] = useState({
    groupName: "",
    status: { value: "1", label: "Active" },
    description: "",
  });
  const [error, setError] = useState(true);
  useEffect(() => {
    if (editMode) {
      setFormData({
        groupName: selectedData.groupName,
        status:
          selectedData.status === 1
            ? { value: "1", label: "Active" }
            : { value: "0", label: "Inactive" },
        description: selectedData.description,
      });
      setError(false);
    }
  }, []);

  const checkError = (valType, val, temp) => {
    let err;
    if (
      temp?.groupName === "" ||
      temp?.status === "" ||
      checkValidation(valType, val)
    ) {
      err = true;
    } else {
      err = false;
    }
    return err;
  };

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
    setIsCreateAnnouncementPopup(false);
    setSelectedUser({});
    resetAnnouncement();
  };

  const changeHandler = (field, value, valType) => {
    let err = true;
    let _temp = { ...formData };
    _temp[field] = value;
    err = checkError(valType, value, _temp);
    setError(err);
    setFormData(_temp);
  };

  const submitHandler = async () => {
    const payload = {
      group_name: formData?.groupName,
      status: formData?.status?.value,
      description: formData?.description,
    };
    if (editMode && selectedData?.groupId) {
      payload.group_id = selectedData.groupId;
    }
    const url = editMode ? URLS.UPDATE_USER_GROUP : URLS?.CREATE_USER_GROUP;
    const data = await apiCallPost(url, payload, true);
    if (data?.data?.status === "success") {
      setShowMsg(data?.data?.data?.message);
      setIsSuccess(true);
      setSelectedRow("");
      getListing();
      handleClosePopup();
    }
  };
  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[14]">
      <div className="max-w-[90%] lg:max-w-[664px] my-1 mx-auto flex items-center w-full h-[calc(100%-32px)] min-h-[calc(100%-32px)]">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p mb-20p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              {editMode ? "Update User Group" : "Create User Group"}
            </div>
            <div className="ml-3 cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p pt-8p pb-4p relative overflow-y-auto flex-auto">
            <div className="sm:grid sm:grid-cols-2 lg:grid-cols-2 sm:gap-x-12p ">
              <TextInput
                className=""
                label="Group Name"
                name="groupName"
                validationType="name"
                maxLength={500}
                value={formData.groupName}
                onChange={(e) =>
                  changeHandler("groupName", e.target.value, "name")
                }
                errorMessage="Please enter valid Group Name"
                required={true}
              />
              <DropdownInput
                name="status"
                 title="Status"
                placeholder="Status"
                value={formData.status}
                options={[
                  { value: "1", label: "Active" },
                  { value: "0", label: "Inactive" },
                ]}
                required={true}
                className=""
                onChange={(e) => changeHandler("status", e, "dropDown")}
                validationType="dropDown"
                validateSelf={true}
                errorMessage="Please select Status"
              />
            </div>
            <div className="sm:grid sm:grid-cols-1 lg:grid-cols-1 sm:gap-x-12p ">
              <TextInput
                className=""
                label="Description"
                name="description"
                maxLength={500}
                value={formData.description}
                onChange={(e) => changeHandler("description", e.target.value)}
              />
            </div>
          </div>

          <div className="p-24p pt-20p flex justify-center">
            <SubmitBtn
              type="submit"
              name={editMode ? "Update" : "Submit"}
              onClickFunc={() => submitHandler()}
              className={` min-w-[240px] ${error ? "disable" : ""}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateUserGroup;
