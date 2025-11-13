import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import SearchField from "../../../../common/FormsFields/SearchField";
import { ToastSucessMsg } from "../../../../common/ToastMessages";
import Breadcrum from "../../../../common/breadCrum";
import BackIcon from "../../../../common/icons/BackIcon";
import EnableUserIcon from "../../../../common/icons/EnableUserIcon";
import EyeShow from "../../../../common/icons/EyeShow";
import MoreIcon from "../../../../common/icons/MoreIcon";
import SubmitBtn from "../../../../common/submitBtn";
import TableCrud from "../../../../common/tableCrud";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor, isEmpty } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import CreateMapping from "./CreateMapping";
import ViewPopup from "./Viewpop";
import { SpConfigurationTableList, SpManageConfigurationTable } from "./styled";

const SpMapping = ({ setIsOpenCreateRoleType }) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [selectedUser, setSelectedUser] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isOpenCreateRole, setIsOpenCreateRole] = useState(false);
  const [resourceData, setResourceData] = useState([]);
  const [showViewPopUp, setShowViewPopUp] = useState(false);
  const [editCreatePopup, setEditCreatePopup] = useState(false);
  const [metaData, setMetaData] = useState();
  const [searchKey, setSearchKey] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  // Fetch metadata on component mount
  useEffect(() => {
    getMetaData();
  }, []);

  // Fetch resource list when search key changes
  useEffect(() => {
    getResourceList();
  }, [searchKey]);

  // Render table when selected user or resource data changes
  useEffect(() => {
    tableRendrer(resourceData);
  }, [selectedUser, resourceData, isMoreItem]);

  // Debounced search for autocomplete
  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = {};
      if (!isEmpty(debouncedQuery)) {
        payload.search = +debouncedQuery;
      }
      const res = await apiCallPost(
        URLS.ADMIN_SP_ROLEMAPPING_LIST,
        payload,
        true,
        false
      );
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.list?.map((item) => {
          let obj = {
            searchX: item.configurationSpRolesMappingId,
            searchY: item.spRoleName,
            searchZ: item.RoleName,
            searchU: item.RoleConfigurationId,
          };
          options.push(obj);
        });
        setAutoCompleteOptions(options);
      }
    };
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  // Fetch metadata from the server
  const getMetaData = async () => {
    const response = await apiCallPost(
      URLS.ADMIN_SP_ROLEMAPPING_META,
      {},
      true
    );
    if (response.status === 200) {
      setMetaData(response?.data?.data);
    }
  };

  // Handle active/inactive status change
  const handleActiveInactive = async () => {
    setIsMoreItem(!isMoreItem);
    const paylod = {
      configurationSpRolesMappingId:
        selectedUser?.configurationSpRolesMappingId,
      sp_role_id: selectedUser?.spRoleId,
      sp_role_configuration_id: selectedUser?.spRoleConfigurationId,
      role_id: selectedUser?.role,
      role_configuration_id: selectedUser?.RoleConfigurationId,
      status: selectedUser?.status === 1 ? 0 : 1,
    };
    const data = await apiCallPost(URLS.ADMIN_SP_MAPPING_CREATE_UPDATE, paylod);
    if (data?.data?.status == "success") {
      getResourceList();
    }
  };

  // Fetch the list of resources
  const getResourceList = async () => {
    const data = await apiCallPost(
      URLS.ADMIN_SP_ROLEMAPPING_LIST,
      { search: searchKey || "" },
      true
    );

    if (data.status === 200 && data.data.data) {
      setResourceData(data.data.data);
    }
  };

  // Handle action menu toggle
  const handleMoreItem = (e, data) => {
    setSelectedUser(data);
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    document.body.classList.toggle("overflow-hidden");
  };

  // Toggle view popup
  const handleViewPop = () => {
    setIsMoreItem(!isMoreItem);
    setShowViewPopUp(!showViewPopUp);
  };

  // Render the table with data
  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(
        tableList?.map((data) => {
          if (data.created_at) {
            return {
              ...data,
              created_at: moment(data.created_at).format("DD/MM/YYYY"),
            };
          }
          return data;
        })
      );
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => contentRenderer(data, item, index),
        sortable: true,
      };
      column.push(obj);
    });

    column.push({
      name: "Actions",
      selector: (singleItem) => (
        <>
          <div
            className="cursor-pointer ml-4p"
            onClick={(e) => handleMoreItem(e, singleItem)}
          >
            <MoreIcon />
          </div>
          {isMoreItem ? (
            <>
              <span
                className="fixed w-full h-full bg-[transparent] top-0 left-0 z-[999]"
                onClick={() => {
                  setIsMoreItem(false);
                  document.body.classList.remove("overflow-hidden");
                }}
              ></span>
              <SpConfigurationTableList
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                className="moreItemsTooltip rounded-[20px] p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[144px] right-40p"
              >
                <div
                  onClick={() => handleViewPop()}
                  className="px-12p py-12p flex items-center font-normal cursor-pointer"
                >
                  <span className="mr-8p min-w-0">{<EyeShow />}</span>
                  View
                </div>
                <div
                  className="px-12p py-12p flex items-center font-normal cursor-pointer"
                  onClick={() => handleActiveInactive()}
                >
                  <span className="mr-8p shrink-0">{<EnableUserIcon />}</span>
                  {selectedUser?.status ? "Inactive" : "Active"}
                </div>
              </SpConfigurationTableList>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
  };

  // Render content for the table
  const contentRenderer = (data, item, index) => {
    if (item.key == "status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.key == "#") {
      return index + 1;
    } else if (item.key == "updated_at") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else {
      return data[item.key];
    }
  };

  // Open the create role popup
  const openCreateRolePopUp = () => {
    setIsOpenCreateRole(!isOpenCreateRole);
  };

  // Close the view popup
  const closeviewPopup = () => {
    setShowViewPopUp(!showViewPopUp);
  };

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />
      <div className="flex flex-wrap pb-1 justify-between gap-1">
        <div className="font-bold text-xl leading-30p text-colorLightBlack">
          <span
            onClick={() => setIsOpenCreateRoleType(false)}
            className="cursor-pointer"
          >
            <BackIcon />
          </span>{" "}
          SP Mapping
        </div>
        <div className="flex gap-1">
          <SubmitBtn
            type="button"
            className={`button-outline button-small ${
              getPermission?.can_edit ? "" : "disable"
            }`}
            name="Create Mapping"
            onClickFunc={openCreateRolePopUp}
          />
        </div>
      </div>
      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex justify-between text-base text-colorLightBlack pb-1 flex-wrap">
          <div className="flex flex-col">
            <span className="font-bold block md:inline-block mb-1 md:mb-0 leading-3 md:leading-1.5">
              List of SP Mapping
            </span>
            <span className="block md:inline-block mb-1 md:mb-0 leading-3 md:leading-1.5">
              Manage and edit SP Mapping
            </span>
          </div>
          <div className="flex relative w-full md:w-auto">
            <div className="flex flex-col relative w-full md:w-auto">
              <SearchField
                label="Search here... "
                setSearchKey={setSearchKey}
                debouncedQuery={debouncedQuery}
                setDebouncedQuery={setDebouncedQuery}
                autoCompleteOptions={autoCompleteOptions}
              />
            </div>
          </div>
        </div>
        <SpManageConfigurationTable>
          <TableCrud
            tHead={tableHead}
            tBody={tableBody}
            expandableRows={false}
            className="manageConfigurationList border border-colorGreyLight rounded-lg"
          />
        </SpManageConfigurationTable>
        {isOpenCreateRole && (
          <CreateMapping
            setIsOpenCreateRole={setIsOpenCreateRole}
            selectedUser={selectedUser}
            editCreatePopup={editCreatePopup}
            setEditCreatePopup={setEditCreatePopup}
            metaData={metaData}
            getResourceList={getResourceList}
            setIsSuccess={setIsSuccess}
            setShowMsg={setShowMsg}
          />
        )}

        {showViewPopUp && (
          <ViewPopup
            closeviewPopup={closeviewPopup}
            viewPopupData={selectedUser}
          />
        )}
        {showMsg && (
          <ToastSucessMsg
            msgData={showMsg}
            isSuccess={isSuccess}
            setState={setShowMsg}
          />
        )}
      </div>
    </div>
  );
};

export default SpMapping;
