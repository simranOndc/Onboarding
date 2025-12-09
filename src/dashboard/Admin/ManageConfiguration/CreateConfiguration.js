import { useEffect, useState } from "react";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn";
import { apiCallPost } from "../../../utils/api";
import { validSeqNum } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";

const CreateConfiguration = ({
  setIsOpenCreateRole,
  selectedUser,
  editCreatePopup,
  setEditCreatePopup,
  metaData,
  getResourceList,
  setIsSuccess,
  setShowMsg,
  getFilterMeta,
}) => {
  const initialCreateRoleState = {
    roleType: editCreatePopup
      ? { label: selectedUser?.role_name, value: selectedUser?.role_id }
      : {},
    category: editCreatePopup
      ? { label: selectedUser?.category_name, value: selectedUser?.category_id }
      : {},
    transactionType: editCreatePopup
      ? {
          label: selectedUser?.transaction_type_name,
          value: selectedUser?.transaction_type_id,
        }
      : {},
    apiVersion: editCreatePopup
      ? {
          label: selectedUser?.api_version_name,
          value: selectedUser?.api_version_id,
        }
      : {},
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
  const [roleTypeDropdownOption, setRoleTypeDropdownOption] = useState({});
  const [categoryDropdownOption, setCategoryDropdownOption] = useState({});
  const [transactionDropdownOption, setTransactionDropdownOption] = useState(
    {}
  );
  const [apiVersionDropdownOption, setApiVersionDropdownOption] = useState({});

  useEffect(() => {
    const roleTypeOption = getRoleTypeDropDownOption(metaData["role"]);
    const categoryOption = getcategoryTypeDropDownOption(metaData["category"]);
    const transactionOption = getransactionTypeDropdownOption(
      metaData["transactiontype"]
    );
    const apiVersionOption = getapiVersionDropdownOption(
      metaData["apiVersion"]
    );
    setRoleTypeDropdownOption(roleTypeOption);
    setCategoryDropdownOption(categoryOption);
    setTransactionDropdownOption(transactionOption);
    setApiVersionDropdownOption(apiVersionOption);
  }, []);
  const getRoleTypeDropDownOption = (arr) => {
    const options = arr?.map((list) => ({
      label: list.role_name,
      value: list.role_id,
    }));
    return options;
  };

  const getcategoryTypeDropDownOption = (arr) => {
    const options = arr?.map((list) => ({
      label: list.name,
      value: list.category_id,
    }));
    return options;
  };

  const getransactionTypeDropdownOption = (arr) => {
    const options = arr?.map((list) => ({
      label: list.name,
      value: list.transaction_type_id,
    }));
    return options;
  };

  const getapiVersionDropdownOption = (arr) => {
    const options = arr?.map((list) => ({
      label: list.version,
      value: list.api_version_id,
    }));
    return options;
  };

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
      role_id: createRoleData?.roleType?.value,
      category_id: createRoleData?.category?.value,
      transaction_type_id: createRoleData?.transactionType?.value,
      api_version_id: createRoleData?.apiVersion?.value,
      status: createRoleData?.status?.value,
      description: createRoleData?.description
        ? createRoleData?.description
        : "",
      list_sequence_number: createRoleData?.list_sequence_number
        ? +createRoleData?.list_sequence_number
        : null,
    };
    if (editCreatePopup) {
      const editBody = {
        ...body,
        configuration_id: selectedUser?.configuration_id,
      };
      const res = await apiCallPost(
        URLS.ADMIN_CONFIGURATION_UPDATE,
        editBody,
        true
      );
      if (res.status === 200) {
        setIsSuccess(true);
        getResourceList();
        getFilterMeta();
        setShowMsg(res.data.data.message);
      }
      setEditCreatePopup(false);
    } else {
      const res = await apiCallPost(
        URLS.ADMIN_CONFIGURATION_CREATE,
        body,
        true
      );
      if (res.status === 200) {
        setIsSuccess(true);
        setShowMsg(res.data.data.message);
        getResourceList();
        getFilterMeta();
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
    <div className="bg-[#000000] bg-opacity-60 fixed top-0 left-0 w-full h-full outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[660px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[12px] mx-24p mb-12p">
            <div className="font-bold text-xl text-colorLightBlack">
              {editCreatePopup ? "Edit Configuration" : "Create Configuration"}
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p pt-12p pb-4p relative overflow-y-auto flex-auto">
            <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p ">
              <DropdownInput
                title="Role"
                name="roleType"
                placeholder="Role"
                value={createRoleData.roleType}
                options={roleTypeDropdownOption}
                required
                className=""
                onChange={(selectedOption) =>
                  changeHandler("roleType", selectedOption)
                }
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select role"
              />
              <DropdownInput
                title="Domain"
                name="category"
                placeholder="Domain"
                value={createRoleData.category}
                options={categoryDropdownOption}
                required
                className=""
                onChange={(selectedOption) =>
                  changeHandler("category", selectedOption)
                }
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select domain"
              />
              <DropdownInput
                title="Transaction Type"
                name="transactionType"
                placeholder="Transaction Type"
                value={createRoleData.transactionType}
                options={transactionDropdownOption}
                required
                className=""
                onChange={(selectedOption) =>
                  changeHandler("transactionType", selectedOption)
                }
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select transaction type"
              />
              <DropdownInput
                title="API Version"
                name="apiVersion"
                placeholder="API Version"
                value={createRoleData.apiVersion}
                options={apiVersionDropdownOption}
                required={true}
                className=""
                onChange={(selectedOption) =>
                  changeHandler("apiVersion", selectedOption)
                }
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select api version"
              />
              <TextInput
                type="number"
                label="Seq. No"
                name="list_sequence_number"
                validationType=""
                onKeyDown={(evt) => validSeqNum(evt)}
                value={createRoleData.list_sequence_number}
                onChange={(e) =>
                  changeHandler("list_sequence_number", e.target.value)
                }
                errorMessage="Please enter value for List Sequence Number"
                required={false}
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
                errorMessage="Please select status"
              />
            </div>
            <TextInput
              type="text"
              label="Description"
              maxLength={500}
              name="version"
              value={createRoleData.description}
              onChange={(e) => changeHandler("description", e.target.value)}
              errorMessage=""
            />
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
                (!createRoleData?.roleType?.label ||
                  !createRoleData?.status?.label ||
                  !createRoleData?.category?.label ||
                  !createRoleData?.transactionType ||
                  !createRoleData?.apiVersion?.label) &&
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

export default CreateConfiguration;
