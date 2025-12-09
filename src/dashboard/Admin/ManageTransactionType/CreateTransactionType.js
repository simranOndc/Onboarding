import { useState } from "react";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn";
import { apiCallPost } from "../../../utils/api";
import { validSeqNum } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";

const TransactionType = ({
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
    categoryName: editCreatePopup ? selectedUser?.name : "",
    status: editCreatePopup
      ? {
          label: selectedUser?.status_text,
          value: selectedUser?.status.toString(),
        }
      : { label: "active", value: "1" },
    description: editCreatePopup ? selectedUser?.description : "",
    list_sequence_number: editCreatePopup
      ? selectedUser?.list_sequence_number
      : "",
  };
  const [createRoleData, setCreateRoleData] = useState(initialCreateRoleState);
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
    const body = {
      name: createRoleData.categoryName,
      description: createRoleData.description,
      status: createRoleData.status.value,
      list_sequence_number: +createRoleData.list_sequence_number || null,
    };
    if (editCreatePopup) {
      const editBody = {
        ...body,
        transaction_type_id: selectedUser.transaction_type_id,
      };
      const res = await apiCallPost(
        URLS.ADMIN_TRANSACTION_TYPE_UPDATE,
        editBody,
        true
      );
      if (res.status === 200) {
        setIsSuccess(true);
        setShowMsg(res?.data?.data?.message);
        setEditCreatePopup(false);
        getResourceList();
      }
    } else {
      const res = await apiCallPost(
        URLS.ADMIN_TRANSACTION_TYPE_CREATE,
        body,
        true
      );
      if (res.status === 200) {
        setIsSuccess(true);
        setShowMsg(res?.data?.data?.message);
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
            <div className="font-bold text-base lg:text-xl text-colorLightBlack">
              {editCreatePopup
                ? "Edit Transaction Type"
                : "Create Transaction Type"}
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p pt-24p pb-4p relative">
            <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p ">
              <TextInput
                className=""
                name="categoryName"
                type="text"
                validationType="name"
                label="Transaction Type"
                value={createRoleData.categoryName}
                onChange={(e) => changeHandler("categoryName", e.target.value)}
                errorMessage="Please enter Transaction Type"
                required={true}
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
              <DropdownInput
                title="Status"
                name="status"
                placeholder="Status"
                value={createRoleData.status}
                options={metaData.status}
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
                errorMessage="Please select status"
              />
            </div>
            <div>
              <TextInput
                className=""
                label="Description"
                name="description"
                maxLength={500}
                value={createRoleData.description}
                onChange={(e) => changeHandler("description", e.target.value)}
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
                !createRoleData.categoryName.trim() || !createRoleData.status
                  ? "disable"
                  : ""
              }
              onClickFunc={saveHandler}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionType;
