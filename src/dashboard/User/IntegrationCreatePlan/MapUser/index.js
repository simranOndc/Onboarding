import moment from "moment";
import { useContext, useState } from "react";
import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import CloseIcon from "../../../../common/icons/CloseIcon";
import DropDownIcon from "../../../../common/icons/DropDownIcon";
import PlusIcon from "../../../../common/icons/PlusIcon";
import AddUser from "../../../../common/popups/AddUser";
import UnmapPopup from "../../../../common/popups/unMapPopup";
import SubmitBtn from "../../../../common/submitBtn";
import { ToastMessages } from "../../../../common/ToastMessages";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import { UserInput } from "../styled";

function MapUser({
  openHandler,
  selectedUserForMap,
  userData,
  dropdownOptions,
  // setChildToParentValue,
  getInnerTableData,
  getUsers,
  setSelectedUserForMap,
  tableBody,
  itemData,
  innerTable,
  setIsSuccess,
  setShowMsg,
  setItemData,
  userDataMaster,
}) {
  // Access permissions for managing users
  const accessPermissionsUser =
    useContext(PermissionContext)?.accessPermissions?.["manage-user"]?.mapUser;
  const isMapUser = +accessPermissionsUser === 1 ? false : true;

  const [addUser, setAddUser] = useState(false);
  const [showUnmapPopup, setshowUnmapPopup] = useState(false);
  const [userSearch, setUserSearch] = useState(false);
  const [userName, setUserName] = useState("");
  const [userListData, setUserListData] = useState([...userData]);
  const [verticalDrop, setVerticalDrop] = useState({});

  // Handle unmapping of users
  const openUnMapPopupUser = (user) => {
    ToastMessages(
      `"Are you sure you want to Unmap “${user.name}” from this interest ?"`,
      "",
      "Unmap"
    ).then(async (isDelete) => {
      if (isDelete === true) {
        const res = await apiCallPost(
          URLS.UNMAP_USER,
          {
            organisation_interest_user_id: user.organisation_interest_user_id,
          },
          true
        );
        if (res?.status === 200) {
          setIsSuccess(true);
          getInnerTableData();
          if (res?.data?.data.canUnmap) {
            setShowMsg(res?.data?.data?.message);
          } else {
            setshowUnmapPopup(true);
            setItemData(user);
          }
        }
      }
    });
  };

  // Handle mapping of user to a vertical
  const mapUserHandler = async () => {
    const res = await apiCallPost(
      URLS.MAP_USER,
      {
        organisation_interest_id:
          selectedUserForMap.selectedRow.organisation_interest_id,
        vertical_type: verticalDrop.vertical.value,
        user_id: userName.user.user_id,
      },
      true
    );
    if (res.status === 200) {
      setIsSuccess(true);
      setShowMsg(res?.data?.data?.message);
      setSelectedUserForMap({
        ...selectedUserForMap,
        vertical: {},
        user: {},
        has_mapped_users:
          selectedUserForMap.selectedRow.organisation_interest_id,
      });
      getInnerTableData();
    }
  };

  // Validation checking
  const validate = () => {
    let errorPresent = false;
    if (
      !selectedUserForMap.selectedRow.organisation_interest_id ||
      !verticalDrop?.vertical?.value ||
      !userName?.user?.organisation_user_id
    ) {
      errorPresent = true;
    }
    return errorPresent;
  };

  // Handle the add user popup
  const handleAddUser = () => {
    setAddUser(!addUser);
    if (!addUser) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  // Handle search for listing
  const searchHandler = (e) => {
    setUserName({
      ...userName,
      user: { name: e.target.value },
    });
    let getUsers = [...userDataMaster];
    let searchedData = getUsers.filter((item) => {
      if (
        item.name.toLowerCase().includes(e.target.value.toLowerCase()) ||
        item.email.toLowerCase().includes(e.target.value.toLowerCase())
      ) {
        return item;
      }
    });
    setUserListData(searchedData);
  };

  return (
    <div className="flex flex-col min-h-[300px]">
      {showUnmapPopup && (
        <>
          <div className="w-full h-full fixed top-0 left-0 z-[90] bg-black/60"></div>
          <UnmapPopup
            setChildToParentValue={() => setshowUnmapPopup(false)}
            rowList={tableBody[selectedUserForMap?.activeChildIndex]}
            selectedUser={itemData}
          />
        </>
      )}
      <div className="text-sm px-1 font-bold py-14p flex justify-between items-center">
        Mapped User List{" "}
        <span className="cursor-pointer" onClick={openHandler}>
          <CloseIcon />
        </span>
      </div>
      {userSearch && (
        <span
          onClick={() => {
            setUserSearch(!userSearch);
            document.body.classList.remove("overflow-hidden");
          }}
          className="fixed w-full h-full bg-[transparent] top-0 left-0 z-[9]"
        ></span>
      )}
      {addUser && (
        <div className="w-full h-full fixed top-0 left-0 z-[90] bg-black/60"></div>
      )}
      <div className="mx-1 my-12p flex">
        <div className="relative z-10">
          <UserInput>
            <input
              type="text"
              placeholder=""
              className="cursor-pointer text-sm border border-colorGrey/20 py-[11px] px-12p min-w-[284px] rounded"
              value={userName?.user?.name}
              onChange={searchHandler}
              autoFocus={userSearch}
              onClick={() => {
                setUserSearch(true);
              }}
            />
            <span>
              Select User <sup className="ondc-required">*</sup>
            </span>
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
              {userListData.map((item, key) => (
                <div
                  key={key}
                  className="border border-t-0 border-x-0 border-colorGrey/20 px-12p py-[9px] leading-1 cursor-pointer"
                  onClick={() => {
                    setUserSearch(!userSearch);
                    document.body.classList.remove("overflow-hidden");
                    setUserName({
                      ...userName,
                      user: item,
                    });
                  }}
                >
                  <div className="text-sm text-colorGrey">{item?.name}</div>
                  <span className="text-sm text-colorDarkGrey">
                    {item?.email}
                  </span>
                </div>
              ))}
              <div
                onClick={() => handleAddUser()}
                className="text-center font-bold text-colorDarkBlue p-12p text-sm flex items-center justify-center gap-[5px] cursor-pointer sticky bottom-0 bg-white w-full border border-b-0 border-x-0 border-colorGrey/20"
              >
                {" "}
                <PlusIcon /> Add User
              </div>
            </div>
          )}
        </div>
        {addUser && (
          <AddUser
            setChildToParentValue={handleAddUser}
            rowList={tableBody[selectedUserForMap?.activeChildIndex]}
            getInnerTableData={getInnerTableData}
            setUserSearch={setUserSearch}
            getUsers={getUsers}
          />
        )}
        <div className="relative z-10 ml-12p w-[284px]">
          <DropdownInput
            title="Select Vertical"
            name=""
            placeholder="Select Vertical"
            value={verticalDrop?.vertical || {}}
            options={dropdownOptions}
            className="cursor-pointer"
            onChange={(selectedOption) => {
              setVerticalDrop({ ...verticalDrop, vertical: selectedOption });
            }}
            required={true}
          />
        </div>
        <div className="relative z-10 ml-[27px]">
          <SubmitBtn
            type="button"
            className={`mapUserBtn ${(validate() || isMapUser) && "disable"}`}
            name="map User"
            onClickFunc={() => mapUserHandler()}
          />
        </div>
      </div>
      {innerTable?.list.length ? (
        <>
          <ul className="bg-bgDarkBlue/10 text-colorDarkGrey text-xs flex rounded-tl-md rounded-tr-md">
            <li className="text-left font-bold text-colorDarkGrey w-[190px] py-1 px-[8px]">
              {innerTable?.header[0].title}
            </li>
            <li className="pr-[8px] flex justify-between flex-col flex-auto">
              <ul className="flex">
                {innerTable?.header.map(
                  (data, key) =>
                    key !== 0 && (
                      <li
                        key={key}
                        className="text-left font-bold text-colorDarkGrey min-w-[160px] w-[20%] py-1 px-[8px]"
                      >
                        {data.title}
                      </li>
                    )
                )}
                <li className="w-[20%] py-1 px-[8px]"></li>
              </ul>
            </li>
          </ul>
          <div>
            {innerTable?.list?.map((data, key) => (
              <ul
                key={key}
                className="text-colorDarkGrey text-xs flex border border-x-0 border-t-0 border-colorGreyLight"
              >
                <li className="text-sm w-[190px] py-1 px-[8px]">
                  {data?.vertical_name}
                </li>
                <li
                  className={`text-sm pr-[8px] flex justify-between flex-col flex-auto ver-mult-user min-h-[${
                    data.list.length * 70 + "px"
                  }] `}
                >
                  {data.list?.map((innerItem, key) => (
                    <ul
                      key={key}
                      className="text-colorDarkGrey text-xs flex border-0"
                    >
                      <li className="text-sm py-1 px-[8px] min-w-[160px] w-[20%] break-words">
                        {innerItem?.name}
                      </li>
                      <li className="text-sm py-1 px-[8px] min-w-[160px] w-[20%] break-words">
                        {innerItem?.email}
                      </li>
                      <li className="text-sm py-1 px-[8px] min-w-[160px] w-[20%] break-words">
                        {innerItem?.updated_by_name}
                      </li>
                      <li className="text-sm py-1 px-[8px] min-w-[160px] w-[20%] break-words">
                        {moment(innerItem?.updated_at).format("DD/MM/YYYY")}
                      </li>
                      <li
                        className={`py-1 px-[8px] text-xs font-bold text-colorDarkBlue cursor-pointer w-[20%] text-center ${
                          isMapUser && "disable"
                        }`}
                        onClick={() => openUnMapPopupUser(innerItem)}
                      >
                        Unmap
                      </li>
                    </ul>
                  ))}
                </li>
              </ul>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

export default MapUser;
