import { useState } from "react";
import CloseIcon from "../../../../common/icons/CloseIcon";
import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import SubmitBtn from "../../../../common/submitBtn";
import RadioboxInput from "../../../../common/FormsFields/RadioboxInput/RadioboxInput";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";

const CreateRoleType = ({
  setIsOpenCreateRole,
  selectedUser,
  editCreatePopup,
  setEditCreatePopup,
  metaData,
  getResourceList,
  setIsSuccess,
  setShowMsg,
}) => {
  const initialCreateRoleType = {
    roleTypeName: editCreatePopup ? selectedUser?.role_type_name : "",
    status: editCreatePopup
      ? {
          label: selectedUser?.status_text,
          value: selectedUser?.status.toString(),
        }
      : { label: "active", value: "1" },
    description: editCreatePopup ? selectedUser?.description : "",
    radio: editCreatePopup ? selectedUser?.is_service_provider_text : "",
  };

  const [createRoleData, setCreateRoleData] = useState(initialCreateRoleType);
  const [error, setError] = useState(false);

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setIsOpenCreateRole(false);
    setEditCreatePopup(false);
  };

  const changeHandler = (name, value) => {
    setCreateRoleData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
    setError(true);
  };

  const saveHandler = async () => {
    let is_service_provider = createRoleData?.radio === "Yes" ? 1 : 0;
    const body = {
      role_type_name: createRoleData?.roleTypeName,
      is_service_provider: is_service_provider,
      description: createRoleData?.description,
      status: createRoleData?.status?.value,
    };
    if (editCreatePopup) {
      const editBody = {
        ...body,
        role_type_id: selectedUser?.role_type_id,
      };
      const res = await apiCallPost(
        URLS.ADMIN_ROLE_TYPE_UPDATE,
        editBody,
        true
      );
      if (res.status === 200) {
        setIsSuccess(true);
        setShowMsg(res.data.data.message);
      }
      getResourceList();
      setEditCreatePopup(false);
    } else {
      const res = await apiCallPost(URLS.ADMIN_ROLE_TYPE_CREATE, body, true);
      if (res.status === 200) {
        setIsSuccess(true);
        setShowMsg(res.data.data.message);
        getResourceList();
      }
    }
    document.body.classList.remove("overflow-hidden");
    setIsOpenCreateRole(false);
  };

  return (
    <div className="bg-[#000000] bg-opacity-60 fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[660px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[12px] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              {editCreatePopup ? "Edit Role Type" : "Create Role Type"}
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p pt-24p pb-4p relative">
            <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p ">
              <TextInput
                className=""
                label="Role Type Name"
                name="roleTypeName"
                validationType="name"
                value={createRoleData.roleTypeName}
                onChange={(e) =>
                  changeHandler("roleTypeName", e.target.value)
                }
                errorMessage="Please enter role type name"
                required={true}
              />
              <DropdownInput
                name="status"
                title="Status"
                placeholder="Status"
                value={createRoleData.status}
                options={metaData.status}
                required={true}
                className=""
                onChange={(selectedOption) =>
                  changeHandler("status", selectedOption)
                }
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select domain"
              />
              <TextInput
                className=""
                label="Description"
                name="description"
                maxLength={2000}
                value={createRoleData.description}
                onChange={(e) =>
                  changeHandler("description", e.target.value)
                }
                errorMessage=""
              />
            </div>
            <div className="mb-[3]">
              <h2>
                Service Provider<sup className="text-errorColor">*</sup>
              </h2>
            </div>
            <div className="flex flex-wrap gap-12p mb-24p">
              <RadioboxInput
                name="radio"
                value={"Yes"}
                label={"Yes"}
                checked={createRoleData.radio === "Yes" && true}
                onChange={(e) => changeHandler("radio", e.target.value)}
                id={"Yes"}
              />
              <RadioboxInput
                name="radio"
                value={"No"}
                label={"No"}
                checked={createRoleData.radio === "No" && true}
                onChange={(e) => changeHandler("radio", e.target.value)}
                id={"No"}
              />
            </div>
          </div>
          <div className="p-24p pt-0 grid grid-cols-2 gap-24p">
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              type="button"
              name={`${editCreatePopup ? "Update" : "Submit"}`}
              className={
                (!createRoleData.roleTypeName.trim() ||
                  !createRoleData.status.label ||
                  !createRoleData.radio) &&
                "disable"
              }
              onClickFunc={saveHandler}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateRoleType;
