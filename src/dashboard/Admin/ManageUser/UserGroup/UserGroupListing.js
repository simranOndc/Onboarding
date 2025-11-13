import React, { useState, useEffect, useContext } from "react";
import TableCrud from "../../../../common/tableCrud";
import moment from "moment";
import { UserGroupList, UserGroupListPopup } from "./styled";
import EditIconGrey from "../../../../common/icons/EditIconGrey";
import MoreIcon from "../../../../common/icons/MoreIcon";
import { getStagingColor } from "../../../../utils/common";
import EyeShow from "../../../../common/icons/EyeShow";
import ViewGroupDetailPopup from "./ViewGroupDetailPopup";
import CloseIcon from "../../../../common/icons/CloseIcon";
import { URLS } from "../../../../utils/endpoints";
import { apiCallPost } from "../../../../utils/api";
import { UserInput } from "../../../User/ManageUser/styled";
import DropDownIcon from "../../../../common/icons/DropDownIcon";
import swal from "sweetalert";
import EnableUserIcon from "../../../../common/icons/EnableUserIcon";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";
const UserGroupListing = ({
  groupList,
  setIsCreateUserGroup,
  setSelectedRow,
  selectedRow,
  setIsSuccess,
  setIsViewDetailPopup,
  isViewDetailPopup,
  setShowMsg,
  disableUser,
  getGroupData, 
}) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [currentRow, setCurrentRow] = useState("");
  const [userSearch, setUserSearch] = useState(false);
  const [selectedUserForAdd, setSelectedUserForAdd] = useState({ name: "" });
  const [userData, setUserData] = useState([]);
  const [groupUserList, setGroupUserList] = useState([]);
  const [userDataMaster, setUserDataMaster] = useState([]);
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  useEffect(() => {
    if (selectedRow == "") {
      setCurrentRow(selectedRow);
    }
  });

  const openEditUserGroupPopup = () => {
    document.body.classList.add("overflow-hidden");
    setIsMoreItem(false);
    setIsCreateUserGroup(true);
  };

  const openDisableUser = () => {
    document.body.classList.remove("overflow-hidden");
    setIsMoreItem(false);
    disableUser();
  };

  const handleMoreItem = (e, data, index) => {
    setIsMoreItem(!isMoreItem);
    setSelectedRow({
      ...data,
      index,
    });
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    document.body.classList.toggle("overflow-hidden");
  };

  const openViewDetailPopup = () => {
    setCurrentRow("");
    setIsViewDetailPopup(!isViewDetailPopup);
    setIsMoreItem(false);
    if (!isViewDetailPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };
  const openHandler = (item) => {
    const getTab = document.getElementById(`row-${item?.index}`);
    let getButton = getTab.children[0].children[0];
    getButton.click();
    document.body.classList.remove("overflow-hidden");
    setIsMoreItem(false);
    getGroupUserList();
    getUserList();
  };
  const getUserList = async (searchVal) => {
    const payload = {};
    if (searchVal) {
      payload.saerch = searchVal;
    }
    const res = await apiCallPost(URLS?.GET_USER_LIST_GROUP, payload, true);
    if (res?.data?.status === "success") {
      setSelectedUserForAdd({ name: "" });
      setUserData(res?.data?.data?.list);
      setUserDataMaster(res?.data?.data?.list);
    }
  };
  const getGroupUserList = async () => {
    const res = await apiCallPost(
      URLS?.GET_ADDED_USER_GROUP,
      { group_id: selectedRow.groupId },
      true
    );
    if (res?.data?.status === "success") {
      setGroupUserList(res?.data?.data);
    }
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
        selector: (data) => {
          return data[item.key];
        },
        cell: (data, index) => contentRenderer(data, item, index),
        sortable: true,
      };
      column.push(obj);
    });
    column.push({
      name: "Actions",
      selector: (singleItem, index) => (
        <>
          <div
            className="cursor-pointer"
            onClick={(e) => {
              handleMoreItem(e, singleItem, index);
            }}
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
              <UserGroupListPopup
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                className="moreItemsTooltip rounded-[20px] p-0 lg:p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[240px] right-40p"
              >
                {selectedRow?.status == 0 ? (
                  <div
                    onClick={() => {
                      openDisableUser();
                    }}
                    className={`px-12p py-12p flex items-center font-normal cursor-pointer ${
                      getPermission?.can_edit ? "" : "disable"
                    }`}
                  >
                    <span className="mr-8p shrink-0">{<EnableUserIcon />}</span>
                    Activate UserGroup
                  </div>
                ) : (
                  <>
                    <div
                      className="px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                      onClick={openViewDetailPopup}
                    >
                      <span className="mr-8p shrink-0">{<EyeShow />}</span>
                      View Details
                    </div>
                    <div
                      className="px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                      onClick={() => openHandler(selectedRow)}
                    >
                      <span className="mr-8p shrink-0">{<EyeShow />}</span>
                      View Users List
                    </div>

                    <div
                      className={`px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0 ${
                        !getPermission?.can_edit && "disable"
                      }`}
                      onClick={openEditUserGroupPopup}
                    >
                      <span className="mr-8p shrink-0">{<EditIconGrey />}</span>
                      Edit User Group
                    </div>
                  </>
                )}
              </UserGroupListPopup>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item, index) => {
    if (item.key == "sno") {
      return index + 1;
    } else if (item.key == "created_at") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else if (item.key == "updated_at") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else if (item.key == "status_text") {
      return (
        <div className={getStagingColor(data[item.key])}>{data[item.key]}</div>
      );
    } else if (item.key == "parent_category_name") {
      if (data[item.key] === null) {
        return <div>---</div>;
      } else {
        return data[item.key];
      }
    } else {
      return data[item.key];
    }
  };

  useEffect(() => {
    tableRendrer(groupList);
  }, [groupList, isMoreItem]);

  const searchHandler = (e) => {
    setSelectedUserForAdd({ ...selectedUserForAdd, name: e.target.value });
    let getUsers = [...userDataMaster];
    let searchedData = getUsers.filter((item) => {
      if (
        item.userName.toLowerCase().includes(e.target.value.toLowerCase()) ||
        item.email.toLowerCase().includes(e.target.value.toLowerCase()) ||
        String(item.user_id).includes(e.target.value.toLowerCase())
      ) {
        return item;
      }
    });
    setUserData(searchedData);
  };

  const addUserHandler = async () => {
    const payload = {
      group_id: selectedRow.groupId,
      status: 1,
      user_id: selectedUserForAdd.user_id,
    };
    const res = await apiCallPost(URLS?.ADD_USER_IN_GROUP, payload, true);
    if (res?.data?.status === "success") {
      setSelectedUserForAdd({ name: "" });
      getGroupUserList();
      setIsSuccess(true);
      setShowMsg(res?.data?.data?.message);
      await getGroupData() 
    }
  };

  const unMapHandler = async (data) => {
    swal({
      title: "Un-Map",
      text: "Are you sure you want to Un-Map this user?",
      buttons: {
        no: {
          text: "No",
          value: false,
        },
        yes: {
          text: "Yes",
          value: true,
        },
        closeModal: true,
        defeat: false,
      },
    }).then(async (value) => {
      if (value === true) {
        const payload = {
          status: 0,
          user_group_id: data.userGroupId,
        };
        const res = await apiCallPost(
          URLS?.REMOVE_USER_FROM_GROUP,
          payload,
          true
        );
        if (res?.data?.status === "success") {
          getGroupUserList();
          setIsSuccess(true);
          setShowMsg(res?.data?.data?.message);
          await getGroupData();
        }
      }
    });
  };

  const ExpandedComponent = () => {
    return (
      <div className="flex flex-col">
        <div className="text-sm px-1 py-14p font-bold flex justify-between items-center">
          Users List
          <span
            onClick={() => openHandler(selectedRow)}
            className="cursor-pointer"
          >
            <CloseIcon />
          </span>
        </div>
        {userSearch && (
          <div
            onClick={() => setUserSearch(false)}
            className="w-full h-full fixed top-0 left-0 z-[2]"
          ></div>
        )}
        <div className="mx-1 flex items-center z-[2]">
          <div className="relative z-10">
            <UserInput>
              <input
                type="text"
                placeholder=""
                className="cursor-pointer text-sm border border-colorGrey/20 py-[11px] px-12p min-w-[284px] rounded"
                value={selectedUserForAdd.name}
                onChange={searchHandler}
                autoFocus={userSearch}
                onClick={() => {
                  setUserSearch(true);
                }}
              />
              <label>
                Select User <sup className="ondc-required">*</sup>
              </label>
              <span
                className={`${
                  userSearch ? `rotate-180` : ``
                } absolute right-10p top-10p pointer-events-none`}
                onClick={() => {
                  setUserSearch(true);
                }}
              >
                <DropDownIcon />
              </span>
            </UserInput>
            {userSearch && (
              <div className="border border-colorGrey/20 border-y-1 top-[50px] rounded absolute w-full bg-white z-10 max-h-[194px] overflow-auto">
                {userData.map((item, key) => (
                  <div
                    key={key}
                    className="border border-t-0 border-x-0 border-colorGrey/20 px-12p py-[9px] leading-1 cursor-pointer"
                    onClick={() => {
                      setUserSearch(!userSearch);
                      document.body.classList.remove("overflow-hidden");
                      setSelectedUserForAdd({
                        ...item,
                        name: item.userName,
                      });
                    }}
                  >
                    <div className="text-sm text-colorGrey">
                      {item?.userName} {item?.user_id}
                    </div>
                    <span className="text-sm text-colorDarkGrey">
                      {item?.email}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div
            style={{ marginBottom: "24px" }}
            className={`${
              getPermission?.can_edit ? "" : "disable"
            } border border-colorDarkBlue rounded text-sm font-bold ml-12p text-colorDarkBlue w-10 text-center h-2 leading-28p cursor-pointer`}
            onClick={addUserHandler}
          >
            Add to Group
          </div>
        </div>
        <div className="border-bgDarkBlue/10 border border-solid">
          {groupUserList?.list?.length ? (
            <table className="w-full">
              <thead>
                <tr>
                  {groupUserList?.header?.map((data, key) => (
                    <th
                      className="bg-bgDarkBlue/10 py-12p px-20p text-colorDarkGrey font-bold text-xs text-left"
                      key={key}
                    >
                      {data.title}
                    </th>
                  ))}
                  <th className="bg-bgDarkBlue/10 py-12p px-20p text-colorDarkGrey font-bold text-xs text-left">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {groupUserList?.list?.map((item, key) => (
                  <tr key={key}>
                    <td className="py-12p px-20p text-colorDarkGrey text-left text-sm">
                      {item.user_id}
                    </td>
                    <td className="py-12p px-20p text-colorDarkGrey text-left text-sm">
                      {item.userName}
                    </td>
                    <td className="py-12p px-20p text-colorDarkGrey text-left text-sm">
                      {item.email}
                    </td>
                    <td className="py-12p px-20p text-colorDarkGrey text-left text-sm">
                      <div
                        className={`inline-block ${getStagingColor(
                          item.status_text
                        )}`}
                      >
                        {item.status_text}
                      </div>
                    </td>
                    <td className="py-12p px-20p text-colorDarkGrey text-left text-sm">
                      <button
                        className={`text-colorDarkBlue font-bold ${
                          getPermission?.can_edit ? "" : "disable"
                        }`}
                        onClick={() => unMapHandler(item)}
                      >
                        Un-Map
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-12p text-center">No user Found!</div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <UserGroupList>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          expandableRows
          expandableRowsComponent={ExpandedComponent}
          className="user-group-list border border-colorGreyLight rounded-lg"
          onRowExpandToggled={(bool, row) => {
            setCurrentRow(bool ? row : "");
          }}
          handleSort={() => setCurrentRow("")}
          expandableRowExpanded={(row) => row === currentRow}
        />
      </UserGroupList>

      {isViewDetailPopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isViewDetailPopup && (
        <ViewGroupDetailPopup
          setChildToParentValue={openViewDetailPopup}
          selectedData={selectedRow}
        />
      )}
    </>
  );
};

export default UserGroupListing;
