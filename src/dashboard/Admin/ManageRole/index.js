import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import SearchField from "../../../common/FormsFields/SearchField";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import Breadcrum from "../../../common/breadCrum";
import EditIconGrey from "../../../common/icons/EditIconGrey";
import EyeShow from "../../../common/icons/EyeShow";
import MoreIcon from "../../../common/icons/MoreIcon";
import SubmitBtn from "../../../common/submitBtn";
import TableCrud from "../../../common/tableCrud";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor, isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import CreateRole from "./CreateRole";
import ManageRoleType from "./ManageRoleType";
import ViewPopup from "./Viewpop";
import { ManageRoleTable, RoleTableList } from "./styled";

const ManageRole = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [kebabHeight, setKebabHeight] = useState(0);
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [selectedUser, setSelectedUser] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isOpenCreateRole, setIsOpenCreateRole] = useState(false);
  const [isOpenCreateRoleType, setIsOpenCreateRoleType] = useState(false);
  const [resourceData, setResourceData] = useState([]);
  const [showViewPopUp, setShowViewPopUp] = useState(false);
  const [editCreatePopup, setEditCreatePopup] = useState(false);
  const [metaData, setMetaData] = useState();
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [searchKey, setSearchKey] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  useEffect(() => {
    getMetaData();
  }, [isOpenCreateRoleType]);

  useEffect(() => {
    getResourceList();
  }, [searchKey]);

  useEffect(() => {
    tableRendrer(resourceData);
  }, [resourceData, selectedUser, isMoreItem]);

  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = {};
      if (!isEmpty(debouncedQuery)) {
        payload.search = debouncedQuery;
      }
      const res = await apiCallPost(
        URLS.ADMIN_ROLES_LIST,
        payload,
        true,
        false
      );
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.list?.map((item) => {
          let obj = {
            searchX: item.role_id,
            searchY: item.role_name,
            searchZ: item.category,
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

  const getMetaData = async () => {
    const response = await apiCallPost(URLS.ADMIN_ROLES_META, {}, true);
    if (response.status === 200) {
      setMetaData(response?.data?.data);
    }
  };

  const getResourceList = async () => {
    let payload = {};
    if (Number.isInteger(searchKey)) {
      payload.isId = true;
    } else {
      payload.isId = false;
    }
    payload.search = searchKey;
    const data = await apiCallPost(URLS.ADMIN_ROLES_LIST, payload, true);
    if (data.status === 200) {
      setResourceData(data.data.data);
    }
  };

  const handleEditUserDetails = () => {
    setEditCreatePopup(true);
    setIsOpenCreateRole(!isOpenCreateRole);
    setIsMoreItem(!isMoreItem);
  };

  const handleMoreItem = (e, data) => {
    setSelectedUser(data);
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    setKebabHeight(60 * 2 + 20);
    document.body.classList.toggle("overflow-hidden");
  };

  const handleViewPop = () => {
    setIsMoreItem(!isMoreItem);
    setShowViewPopUp(!showViewPopUp);
    document.body.classList.toggle("overflow-hidden");
  };

  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(tableList);
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => data[item.key],
        cell: (data) => contentRenderer(data, item),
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
              <RoleTableList
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                kebabHeight={kebabHeight}
                className="moreItemsTooltip rounded-[20px] p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[144px] right-40p"
              >
                <div
                  className={`${
                    getPermission?.can_edit ? "" : "disable "
                  } px-12p py-12p flex items-center font-normal cursor-pointer border-b border-colorGreyLight `}
                  onClick={() => handleEditUserDetails()}
                >
                  <span className="mr-8p min-w-0">{<EditIconGrey />}</span>
                  Edit
                </div>
                <div
                  onClick={() => handleViewPop()}
                  className="px-12p py-12p flex items-center font-normal cursor-pointer"
                >
                  <span className="mr-8p min-w-0">{<EyeShow />}</span>
                  View
                </div>
              </RoleTableList>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item) => {
    if (item.key == "status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.key == "created_at" || item.key == "updated_at") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else if (item.key === "role_type_name") {
      return data[item.key] === null ? "No Role Created" : data[item.key];
    } else {
      return data[item.key];
    }
  };

  const openCreateRolePopUp = () => {
    setIsOpenCreateRole(!isOpenCreateRole);
  };
  const closeviewPopup = () => {
    setShowViewPopUp(!showViewPopUp);
  };

  return (
    <>
      {!isOpenCreateRoleType ? (
        <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
          <Breadcrum />
          <div className="flex flex-wrap pb-1 justify-between gap-1">
            <div className="font-bold text-xl leading-30p text-colorLightBlack">
              Manage Role
            </div>
            <div className="flex gap-1">
              <SubmitBtn
                type="button"
                className={`${
                  getPermission?.can_edit ? "" : "disable"
                } button-outline button-small`}
                name="Create Role"
                onClickFunc={openCreateRolePopUp}
              />
            </div>
          </div>
          <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
            <div className="flex justify-between text-base text-colorLightBlack pb-1 flex-wrap">
              <div className="flex flex-col">
                <span className="font-bold block md:inline-block mb-1 md:mb-0 leading-1 md:leading-1.5">
                  List of Role(s)
                </span>
                <span className="block md:inline-block mb-1 md:mb-0 leading-1 md:leading-1.5">
                  Manage and edit role created by you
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
            <ManageRoleTable>
              <TableCrud
                tHead={tableHead}
                tBody={tableBody}
                expandableRows={false}
                className="manageRoleList border border-colorGreyLight rounded-lg"
              />
            </ManageRoleTable>
            {isOpenCreateRole && (
              <CreateRole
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
      ) : (
        <ManageRoleType setIsOpenCreateRoleType={setIsOpenCreateRoleType} />
      )}
    </>
  );
};

export default ManageRole;
