import { useEffect, useState } from "react";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn";
import { apiCallPost } from "../../../utils/api";
import { validSeqNum } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";

const CreateApiVersion = ({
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
    apiVersion: editCreatePopup ? selectedUser?.version : "",
    seqNo: editCreatePopup ? selectedUser?.list_sequence_number : null,
    status: editCreatePopup
      ? {
          label: selectedUser?.status_text,
          value: selectedUser?.status.toString(),
        }
      : { label: "active", value: "1" },
    description: editCreatePopup ? selectedUser?.description : "",
  };

  const [createRoleData, setCreateRoleData] = useState(initialCreateRoleState);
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
      version: createRoleData?.apiVersion,
      status: createRoleData?.status?.value,
      description: createRoleData?.description,
      list_sequence_number: createRoleData?.seqNo || null,
    };

    if (editCreatePopup) {
      const editBody = {
        ...body,
        api_version_id: selectedUser.api_version_id,
      };
      const res = await apiCallPost(
        URLS.ADMIN_APIVERSION_UPDATE,
        editBody,
        true
      );
      if (res.status === 200) {
        setIsSuccess(true);
        getResourceList();
        setShowMsg(res.data.data.message);
      }
      setEditCreatePopup(false);
    } else {
      const res = await apiCallPost(URLS.ADMIN_APIVERSION_CREATE, body, true);
      if (res.status === 200) {
        await getResourceList();
        setIsSuccess(true);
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
              {editCreatePopup ? "Edit API Version" : "Create API Version"}
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p pt-12p pb-4p relative overflow-y-auto flex-auto ">
            <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p ">
              <TextInput
                className=""
                label="API Version"
                validationType="name"
                name="apiVersion"
                value={createRoleData.apiVersion}
                onChange={(e) => changeHandler("apiVersion", e.target.value)}
                errorMessage="Please enter API Version"
                required={true}
              />
              <TextInput
                className=""
                label="Seq. No"
                type="number"
                name="seqNo"
                value={createRoleData.seqNo}
                onKeyDown={(evt) => validSeqNum(evt)}
                onChange={(e) => changeHandler("seqNo", e.target.value)}
              />
              <DropdownInput
                title="Status"
                placeholder="Status"
                name="status"
                value={createRoleData.status}
                options={metaData.status}
                required
                className=""
                onChange={(selectedOption) =>
                  changeHandler("status", selectedOption)
                }
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select status"
              />
            </div>
            <TextInput
              className=""
              label="Description"
              type="text"
              maxLength={500}
              name="description"
              value={createRoleData.description}
              onChange={(e) => changeHandler("description", e.target.value)}
            />
          </div>
          <div className="p-24p pt-4p grid grid-cols-2 gap-24p">
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              type="button"
              className={
                (!createRoleData?.apiVersion.trim() ||
                  !createRoleData?.status) &&
                "disable"
              }
              name={`${editCreatePopup ? "Update" : "Submit"}`}
              onClickFunc={saveHandler}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateApiVersion;
