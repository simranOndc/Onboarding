import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import SearchField from "../../../../common/FormsFields/SearchField";
import { ToastSucessMsg } from "../../../../common/ToastMessages";
import Breadcrum from "../../../../common/breadCrum";
import BackIcon from "../../../../common/icons/BackIcon";
import EditIconGrey from "../../../../common/icons/EditIconGrey";
import EyeShow from "../../../../common/icons/EyeShow";
import MoreIcon from "../../../../common/icons/MoreIcon";
import SubmitBtn from "../../../../common/submitBtn";
import TableCrud from "../../../../common/tableCrud";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor, isEmpty } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import CreateRoleType from "./CreateRoleType";
import ViewPopup from "./Viewpop";
import { ManageRoleTableList, ManageRoleTypeTable } from "./styled";

const ManageRoleType = ({ setIsOpenCreateRoleType }) => {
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
  }, []);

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
        URLS.ADMIN_ROLE_TYPE_LIST,
        payload,
        true,
        false
      );
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.list?.map((item) => {
          let obj = {
            searchX: item.role_type_name,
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
    const response = await apiCallPost(URLS.ADMIN_ROLE_TYPE_META, {}, true);
    if (response.status === 200) {
      setMetaData(response.data.data);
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
    const data = await apiCallPost(URLS.ADMIN_ROLE_TYPE_LIST, payload, true);
    if (data.status === 200 && data.data.data) {
      setResourceData(data.data.data);
    }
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

  const handleEditUserDetails = () => {
    setEditCreatePopup(true);
    setIsOpenCreateRole(!isOpenCreateRole);
    setIsMoreItem(!isMoreItem);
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
    if (tableHeads[0]?.key !== "#") {
      tableHeads.unshift({ title: "S.No", key: "#" });
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => contentRenderer(data, item, index),
        sortable: false,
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
              <ManageRoleTableList
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                kebabHeight={kebabHeight}
                className="moreItemsTooltip rounded-[20px] p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[144px] right-40p"
              >
                <div
                  className={`px-12p py-12p flex items-center font-normal cursor-pointer ${
                    getPermission?.can_edit ? "" : "disable"
                  }`}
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
              </ManageRoleTableList>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item, index) => {
    if (item.key == "status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.key == "#") {
      return index + 1;
    } else if (item.key == "created_at") {
      return data[item.key] === null
        ? "..."
        : moment(data[item.key])?.format("DD/MM/YYYY");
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
          Manage Role Type
        </div>
        <div className="flex gap-1">
          <SubmitBtn
            type="button"
            className={`button-outline button-small ${
              getPermission?.can_edit ? "" : "disable"
            }`}
            name="Create Role Type"
            onClickFunc={openCreateRolePopUp}
          />
        </div>
      </div>
      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        <div className="flex justify-between text-base text-colorLightBlack pb-1 flex-wrap">
          <div className="flex flex-col">
            <span className="font-bold block md:inline-block mb-1 md:mb-0 leading-1 md:leading-1.5">
              List of Role(s) Type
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
        <ManageRoleTypeTable>
          <TableCrud
            tHead={tableHead}
            tBody={tableBody}
            expandableRows={false}
            className="manageRoleTypeList border border-colorGreyLight rounded-lg"
          />
        </ManageRoleTypeTable>
        {isOpenCreateRole && (
          <CreateRoleType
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

export default ManageRoleType;
