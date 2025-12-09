import React, { useEffect, useState } from "react";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import RadioboxInput from "../../../common/FormsFields/RadioboxInput/RadioboxInput";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn";
import { apiCallPost } from "../../../utils/api";
import { validSeqNum } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";

const CreateRole = ({
  setIsOpenCreateRole,
  selectedUser,
  editCreatePopup,
  setEditCreatePopup,
  metaData,
  getResourceList,
  setIsSuccess,
  setShowMsg,
}) => {
  const initialCreateRoleState = {
    role: editCreatePopup
      ? {
          label: selectedUser?.role_type_name,
          value: selectedUser?.role_type_id,
        }
      : {},
    roleDisplayName: editCreatePopup ? selectedUser?.role_name : "",
    status: editCreatePopup
      ? {
          label: selectedUser?.status_text,
          value: selectedUser?.status.toString(),
        }
      : { label: "active", value: "1" },
    description: editCreatePopup ? selectedUser?.description : "",
    list_sequence_number: editCreatePopup
      ? selectedUser?.list_sequence_number
      : null,
    is_service_provider: editCreatePopup
      ? selectedUser?.is_service_provider === "No"
        ? 0
        : 1
      : "",
  };

  const [createRoleData, setCreateRoleData] = React.useState(
    initialCreateRoleState
  );
  const [error, setError] = useState(false);

  const handleClosePopup = () => {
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
    const body = {
      role_name: createRoleData?.roleDisplayName,
      status: createRoleData?.status?.value,
      description: createRoleData?.description,
      is_service_provider: createRoleData?.is_service_provider,
      list_sequence_number: +createRoleData.list_sequence_number || null,
    };
    const url = editCreatePopup
      ? URLS.ADMIN_ROLES_UPDATE
      : URLS.ADMIN_ROLES_CREATE;
    if (editCreatePopup) {
      const editBody = {
        ...body,
        role_id: selectedUser?.role_id,
      };
      const res = await apiCallPost(url, editBody, true);
      if (res.status === 200) {
        setShowMsg(res.data.data.message);
        setIsSuccess(true);
        getResourceList();
      }
      setEditCreatePopup(false);
    } else {
      const res = await apiCallPost(url, body, true);
      if (res.status === 200) {
        setIsSuccess(true);
        getResourceList();
        setShowMsg(res.data.data.message);
      }
    }
    setIsOpenCreateRole(false);
  };
  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  return (
    <div className="bg-[#000000] bg-opacity-60 fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[660px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[12px] mx-24p mb-12p">
            <div className="font-bold text-xl text-colorLightBlack">
              {editCreatePopup ? "Edit Role" : "Create Role"}
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p pt-12p pb-2p relative overflow-x-hidden overflow-y-auto flex-auto">
            <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p ">
              <TextInput
                className=""
                type="text"
                label="Role"
                name="roleDisplayName"
                validationType="text"
                value={createRoleData.roleDisplayName}
                onChange={(e) =>
                  changeHandler("roleDisplayName", e.target.value)
                }
                errorMessage="Please enter Role Display Name"
                required={true}
              />
              <DropdownInput
                title="Status"
                name="status"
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
                type="number"
                label="Seq. No"
                name="list_sequence_number"
                validationType=""
                value={createRoleData.list_sequence_number}
                onKeyDown={(evt) => validSeqNum(evt)}
                onChange={(e) =>
                  changeHandler("list_sequence_number", e.target.value)
                }
              />
            </div>
            <div className="mb-24p">
              <label className="flex font-bold text-colorGrey radio-title-req mb-4p">
                Service Provider{" "}
                <sup className="text-colorRed top-[-3px] leading-1">*</sup>
              </label>
              <div className="flex flex-wrap gap-12p">
                <RadioboxInput
                  name="is_service_provider"
                  value={1}
                  label="Yes"
                  id="we"
                  checked={
                    createRoleData?.is_service_provider === 1 ? true : false
                  }
                  onChange={() => changeHandler("is_service_provider", 1)}
                />
                <RadioboxInput
                  name="is_service_provider"
                  value={0}
                  label="No"
                  id="we1"
                  checked={
                    createRoleData?.is_service_provider === 0 ? true : false
                  }
                  onChange={() => changeHandler("is_service_provider", 0)}
                />
              </div>
            </div>
            <TextInput
              className=""
              type="text"
              label="Description"
              name="description"
              maxLength={2000}
              value={createRoleData.description}
              onChange={(e) => changeHandler("description", e.target.value)}
              errorMessage=""
            />
          </div>
          <div className="p-24p pt-6p grid grid-cols-2 gap-24p">
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              type="button"
              name={`${editCreatePopup ? "Update Role" : "Add Role"}`}
              className={`${
                createRoleData?.is_service_provider === "" ||
                !createRoleData?.status?.label ||
                !createRoleData?.roleDisplayName.trim()
                  ? "disable"
                  : ""
              }`}
              onClickFunc={saveHandler}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateRole;
