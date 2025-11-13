import moment from "moment";
import React, { useEffect, useState, useContext } from "react";
import EditIconGrey from "../../../../common/icons/EditIconGrey";
import EnableUserIcon from "../../../../common/icons/EnableUserIcon";
import MoreIcon from "../../../../common/icons/MoreIcon";
import CommonPopup from "../../../../common/popup";
import TableCrud from "../../../../common/tableCrud";
import { getStagingColor } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import { UserTableList, UserTableListPopup } from "./styled";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";

const UserListing = ({
  userList,
  setIsCreateUserPopup,
  setSelectedUser,
  selectedUser,
  getUserList,
}) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [editUser, setEditUser] = useState(false);
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  useEffect(() => {
    tableRendrer(userList);
  }, [userList, isMoreItem, editUser]);

  const openCreateUserPopup = () => {
    document.body.classList.add("overflow-hidden");
    setIsCreateUserPopup(true);
    setIsMoreItem(false);
    setEditUser(true);
  };

  const handleMoreItem = (e, data, index) => {
    setIsMoreItem(!isMoreItem);
    setSelectedUser({
      ...data,
      index,
    });
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    document.body.classList.toggle("overflow-hidden");
  };

  const disableUser = () => {
    setIsMoreItem(false);
    setShowInfo(true);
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
              <UserTableListPopup
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                className="moreItemsTooltip rounded-[20px] p-0 lg:p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[240px] right-40p"
              >
                {selectedUser?.status !== 0 && (
                  <div
                    className={`px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0 ${
                      !getPermission?.can_edit && "disable"
                    }`}
                    onClick={openCreateUserPopup}
                  >
                    <span className="mr-8p shrink-0">{<EditIconGrey />}</span>
                    Edit User
                  </div>
                )}
                <div
                  onClick={() => disableUser()}
                  className={`px-12p py-12p flex items-center font-normal cursor-pointer ${
                    !getPermission?.can_edit && "disable"
                  }`}
                >
                  <span className="mr-8p shrink-0">{<EnableUserIcon />}</span>
                  {selectedUser.status !== 0
                    ? "Deactivate User"
                    : "Activate User"}
                </div>
              </UserTableListPopup>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item) => {
    if (item.key == "created_at" || item.key == "updated_at") {
      let date =
        moment(data[item.key]).format("DD/MM/YYYY") +
        ", " +
        moment(data[item.key]).format("HH:mm");
      return date;
    } else if (item.key == "status_text") {
      return (
        <div className={getStagingColor(data[item.key])}>{data[item.key]}</div>
      );
    } else {
      return data[item.key];
    }
  };

  return (
    <>
      <UserTableList>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          className="userList border border-colorGreyLight rounded-lg"
        />
      </UserTableList>

      {showInfo && (
        <CommonPopup
          title={`${
            selectedUser?.status === 1 ? "Deactivate User" : "Activate User"
          }`}
          description={`${
            selectedUser?.status === 1
              ? "Are you sure you want to Deactivate this User?"
              : "Are you sure you want to Activate this User?"
          }`}
          setShowInfo={setShowInfo}
          descriptionClass="justify-center flex"
          submitBtn={true}
          url={URLS?.ADMIN_USER_UPDATE_STATUS}
          payload={{
            user_id: selectedUser.user_id,
            status: selectedUser.status === 1 ? 0 : 1,
          }}
          btnOne="No"
          btnTwo="Yes"
          callbackFn={getUserList}
        />
      )}
    </>
  );
};

export default UserListing;
