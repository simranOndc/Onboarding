import { useEffect, useState } from "react";
import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import CloseIcon from "../../../../common/icons/CloseIcon";

import SubmitBtn from "../../../../common/submitBtn";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import { MappingComp } from "./styled";

const CreateMapping = ({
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
    spTaggedRole: editCreatePopup
      ? { label: selectedUser?.spRoleName, value: selectedUser?.spRoleId }
      : { label: "", value: "" },
    selectSpConfigurationId: editCreatePopup
      ? {
          label: selectedUser?.spRoleConfigurationId,
          value: selectedUser?.spRoleConfigurationId,
        }
      : { label: "", value: "" },
    roleType: editCreatePopup
      ? { label: selectedUser?.RoleName, value: selectedUser?.role }
      : { label: "", value: "" },
    mapToConfigurationId: editCreatePopup
      ? {
          label: selectedUser?.RoleConfigurationId,
          value: selectedUser?.RoleConfigurationId,
        }
      : { label: "", value: "" },
  };

  const [createRoleData, setCreateRoleData] = useState(initialCreateRoleState);
  const [error, setError] = useState(false);
  const [selectSpConfigurationData, setSelectSpConfigurationData] =
    useState("");
  const [mapConfigurationData, setMapConfigurationData] = useState("");
  const [spConfigurationIdData, setSpConfigurationIdData] = useState("");
  const [mapToConfigurationIdData, setMapToConfigurationIdData] = useState("");

  useEffect(() => {
    if (editCreatePopup) {
      if (selectedUser?.spRoleId) {
        getConfigurationDataOption(
          selectedUser?.spRoleId,
          setSelectSpConfigurationData
        );
      }

      if (selectedUser?.role) {
        getConfigurationDataOption(selectedUser?.role, setMapConfigurationData);
      }
      if (selectedUser?.spRoleConfigurationId) {
        getPinkStripData(
          selectedUser?.spRoleConfigurationId,
          setSpConfigurationIdData
        );
      }

      if (selectedUser?.RoleConfigurationId) {
        getPinkStripData(
          selectedUser?.RoleConfigurationId,
          setMapToConfigurationIdData
        );
      }
    }
  }, []);

  const getConfigurationDataOption = async (value, setNameFunction) => {
    const body = {
      role_id: [value],
    };
    const response = await apiCallPost(
      URLS.ADMIN_SP_MAPPING_CONFIG_ROLELIST,
      body,
      true
    );
    if (response.status === 200) {
      setNameFunction(response?.data?.data);
    }
  };

  const getPinkStripData = async (value, setNameFunction) => {
    const body = {
      configuration_id: [value],
    };
    const response = await apiCallPost(
      URLS.ADMIN_SP_MAPPING_CONFIG_ROLELIST,
      body,
      true
    );
    if (response.status === 200) {
      setNameFunction(response?.data?.data.list[0]);
    }
  };

  const handleClosePopup = () => {
    setIsOpenCreateRole(false);
    setEditCreatePopup(false);
  };

  const changeHandler = async (name, value) => {
    setCreateRoleData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
    if (name === "spTaggedRole") {
      setCreateRoleData((prev) => ({ ...prev, selectSpConfigurationId: "" }));
      setSpConfigurationIdData("");
      const body = {
        role_id: [value?.value],
      };
      const response = await apiCallPost(
        URLS.ADMIN_SP_MAPPING_CONFIG_ROLELIST,
        body,
        true
      );
      if (response.status === 200) {
        setSelectSpConfigurationData(response?.data?.data);
      }
    }
    if (name === "roleType") {
      setCreateRoleData((prev) => ({ ...prev, mapToConfigurationId: "" }));
      setMapToConfigurationIdData("");
      const body = {
        role_id: [value?.value],
      };
      const response = await apiCallPost(
        URLS.ADMIN_SP_MAPPING_CONFIG_ROLELIST,
        body,
        true
      );
      if (response.status === 200) {
        setMapConfigurationData(response?.data?.data);
      }
    }

    if (name === "selectSpConfigurationId") {
      const body = {
        configuration_id: [value?.value],
      };
      const response = await apiCallPost(
        URLS.ADMIN_SP_MAPPING_CONFIG_ROLELIST,
        body,
        true
      );
      if (response.status === 200) {
        setSpConfigurationIdData(response?.data?.data.list[0]);
      }
    }

    if (name === "mapToConfigurationId") {
      const body = {
        configuration_id: [value?.value],
      };
      const response = await apiCallPost(
        URLS.ADMIN_SP_MAPPING_CONFIG_ROLELIST,
        body,
        true
      );
      if (response.status === 200) {
        setMapToConfigurationIdData(response?.data?.data.list[0]);
      }
    }

    setError(true);
  };

  const saveHandler = async () => {
    const body = {
      sp_role_id: createRoleData?.spTaggedRole?.value,
      sp_role_configuration_id: createRoleData?.selectSpConfigurationId?.value,
      role_id: createRoleData?.roleType?.value,
      role_configuration_id: createRoleData?.mapToConfigurationId?.value,
      status: 1,
    };

    if (editCreatePopup) {
      const editBody = {
        ...body,
        configurationSpRolesMappingId:
          selectedUser?.configurationSpRolesMappingId,
      };

      const res = await apiCallPost(
        URLS.ADMIN_SP_MAPPING_CREATE_UPDATE,
        editBody,
        true
      );
      if (res.status === 200) {
        setIsSuccess(true);
        setShowMsg(res?.data?.data?.message || "data submiited successfully");

        getResourceList();
      }
      setEditCreatePopup(false);
      getResourceList();
    } else {
      const res = await apiCallPost(
        URLS.ADMIN_SP_MAPPING_CREATE_LIST,
        body,
        true
      );
      if (res.status === 200) {
        setIsSuccess(true);
        setShowMsg(res?.data?.data?.message || "data submiited successfully");
        getResourceList();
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
      <div className="max-w-[90%] md:max-w-[960px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p mb-12p border-b border-solid border-colorGrey/[12px] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              {editCreatePopup ? "Edit Mapping" : "Create Mapping"}
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <MappingComp className="px-24p pt-12p pb-4p relative flex-auto">
            <div className="font-bold mb-1">Select SP</div>
            <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p relative">
              <DropdownInput
                title="SP Tagged Role"
                name="spTaggedRole"
                placeholder="SP Tagged Role"
                value={createRoleData.spTaggedRole}
                options={metaData.sp_roles}
                required={true}
                className="ondcPopUpDropdown"
                classNamePrefix="sp-mapping"
                onChange={(selectedOption) => {
                  changeHandler("spTaggedRole", selectedOption);
                }}
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select SP Tagged Role"
              />
              <DropdownInput
                title="SP Configuration ID"
                name="selectSpConfigurationId"
                placeholder="SP Configuration ID"
                value={createRoleData.selectSpConfigurationId}
                options={selectSpConfigurationData.list}
                required={true}
                // menuIsOpen={true}
                // classNamePrefix="sp-mapping"
                className="ondcPopUpDropdown"
                onChange={(selectedOption) => {
                  changeHandler("selectSpConfigurationId", selectedOption);
                }}
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select Configuration ID"
              />
            </div>
            {spConfigurationIdData && (
              <div className="flex gap-1 justify-around border-solid border border-[#FBE1C8] bg-[#FBE1C833] py-[14px] px-[16px] mb-24p">
                <div>
                  Role -{" "}
                  <span className="font-bold text-sm">
                    {spConfigurationIdData?.roleName}
                  </span>
                </div>
                <div>
                  Domain -{" "}
                  <span className="font-bold text-sm">
                    {spConfigurationIdData?.categoriesName}
                  </span>
                </div>
                <div>
                  Transaction Type -{" "}
                  <span className="font-bold text-sm">
                    {spConfigurationIdData?.transactionTypesName}
                  </span>
                </div>
                <div>
                  API -{" "}
                  <span className="font-bold text-sm">
                    {spConfigurationIdData?.api_versionsName}
                  </span>
                </div>
              </div>
            )}

            <div className="mb-1 font-bold">Map to</div>
            <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p ">
              <DropdownInput
                title="Role Type"
                name="roleType"
                placeholder="Role Type"
                value={createRoleData.roleType}
                options={metaData?.Roles}
                required={true}
                classNamePrefix="sp-mapping"
                className="ondcPopUpDropdown"
                onChange={(selectedOption) => {
                  changeHandler("roleType", selectedOption);
                }}
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select Role Type"
              />
              <DropdownInput
                title="Map to Configuration ID"
                name="mapToConfigurationId"
                placeholder="NP Configuration ID"
                value={createRoleData.mapToConfigurationId}
                options={mapConfigurationData.list}
                required={true}
                // classNamePrefix="sp-mapping"
                className="ondcPopUpDropdown"
                onChange={(selectedOption) => {
                  changeHandler("mapToConfigurationId", selectedOption);
                }}
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select Configuration ID"
              />
            </div>
            {mapToConfigurationIdData && (
              <div className="flex gap-1 justify-around border-solid border border-[#FBE1C8] bg-[#FBE1C833] py-[14px] px-[16px]">
                <div>
                  Role -
                  <span className="font-bold text-sm">
                    {mapToConfigurationIdData?.roleName}
                  </span>
                </div>
                <div>
                  Domain -
                  <span className="font-bold text-sm">
                    {mapToConfigurationIdData?.categoriesName}
                  </span>
                </div>
                <div>
                  Transaction Type -
                  <span className="font-bold text-sm">
                    {mapToConfigurationIdData?.transactionTypesName}
                  </span>
                </div>
                <div>
                  API -
                  <span className="font-bold text-sm">
                    {mapToConfigurationIdData?.api_versionsName}
                  </span>
                </div>
              </div>
            )}
          </MappingComp>

          <div className="p-24p pt-0 grid grid-cols-2 gap-24p mt-[14px]">
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              type="button"
              name={editCreatePopup ? "Update" : "Submit"}
              className={
                (!createRoleData?.spTaggedRole?.label ||
                  !createRoleData?.selectSpConfigurationId?.label ||
                  !createRoleData?.roleType?.label ||
                  !createRoleData?.mapToConfigurationId?.label) &&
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

export default CreateMapping;
