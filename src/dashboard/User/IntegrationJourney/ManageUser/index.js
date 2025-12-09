import { useContext, useEffect, useState } from "react";
import UnmapPopup from "../../../../common/popups/unMapPopup";
import CloseIcon from "../../../../common/icons/CloseIcon";
import { UserInput } from "../complyStyled";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import DropDownIcon from "../../../../common/icons/DropDownIcon";
import PlusIcon from "../../../../common/icons/PlusIcon";
import AddUser from "../../../../common/popups/AddUser";
import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import SubmitBtn from "../../../../common/submitBtn";
import moment from "moment";
import { ToastMessages } from "../../../../common/ToastMessages";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";

const ManageUser = ({
  setActivePage = () => {},
  rowList,
  interestId,
  setIsSuccess,
  setShowMsg,
}) => {
  // Access permissions for managing users
  const accessPermissionsUser =
    useContext(PermissionContext)?.accessPermissions?.["manage-user"]?.mapUser;

  const isMapUser = +accessPermissionsUser === 1 ? false : true;

  const [showUnmapPopup, setshowUnmapPopup] = useState(false);
  const [userSearch, setUserSearch] = useState(false);
  const [addUser, setAddUser] = useState(false);
  const [userName, setUserName] = useState("");
  const [userDataMaster, setUserDataMaster] = useState([]);
  const [userData, setUserData] = useState([]);
  const [innerTable, setInnerTable] = useState({ header: [], list: [] });
  const [verticalDrop, setVerticalDrop] = useState({});
  const [dropdownOptions, setDropdownOptions] = useState([]);
  const [itemData, setItemData] = useState({});

  useEffect(() => {
    getInnerTableData(interestId);
  }, [interestId]);

  // Fetch data for inner table based on ID
  const getInnerTableData = async (id) => {
    const res = await apiCallPost(
      URLS.GET_MAPPED_USERS,
      {
        organisation_interest_id: id || interestId,
      },
      true
    );
    if (res?.data?.data) {
      setInnerTable(res?.data?.data);
    }
  };

  // Fetch users and modified data on component mount
  useEffect(() => {
    getUsers();
    getModifiedData();
  }, []);

  // Fetch modified data
  const getModifiedData = async () => {
    const res = await apiCallPost(URLS.GET_MODIFIED_IDS, {}, true);
    if (res?.status === 200 && res?.data?.data) {
      setDropdownOptions(res?.data?.data?.vertical);
    }
  };

  // Fetch users
  const getUsers = async () => {
    const res = await apiCallPost(
      URLS.GET_ORGANISATION_USER,
      { isMappedUserList: true },
      true
    );
    if (res?.data?.data) {
      let getFilteredData = res?.data?.data?.list?.filter(
        (data) =>
          data.status !== 0 || data.status_text.toLowerCase() !== "disable"
      );
      setUserData(getFilteredData);
      setUserDataMaster(getFilteredData);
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
    setUserData(searchedData);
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

  // Validation checking
  const validate = () => {
    let errorPresent = false;
    if (
      !interestId ||
      !verticalDrop?.vertical?.value ||
      !userName?.user?.organisation_user_id
    ) {
      errorPresent = true;
    }
    return errorPresent;
  };

  // Handle mapping of user to a vertical
  const mapUserHandler = async () => {
    const res = await apiCallPost(
      URLS.MAP_USER,
      {
        organisation_interest_id: interestId,
        vertical_type: verticalDrop.vertical.value,
        user_id: userName.user.user_id,
      },
      true
    );
    if (res.status === 200) {
      setIsSuccess(true);
      setShowMsg(res?.data?.data?.message);
      getInnerTableData(interestId);
    }
  };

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
          getInnerTableData(interestId);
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

  return (
    <div className="flex flex-col bg-white py-1 px-1.5 min-h-[300px]">
      {showUnmapPopup && (
        <>
          <div className="w-full h-full fixed top-0 left-0 z-[90] bg-black/60"></div>
          <UnmapPopup
            setChildToParentValue={() => setshowUnmapPopup(false)}
            rowList={rowList}
            selectedUser={itemData}
          />
        </>
      )}
      <div className="text-sm px-1 font-bold py-14p flex justify-between items-center">
        Mapped User List{" "}
        <span className="cursor-pointer" onClick={() => setActivePage("")}>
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
      {userSearch && (
        <div
          className="fixed inset-0 z-[90] bg-transparent"
          onClick={() => {
            setUserSearch(false);
            document.body.classList.remove("overflow-hidden");
          }}
        />
      )}
      <div className="mx-1 my-12p flex flex-wrap items-center">
        <div className="relative z-[91] max-sm:w-full">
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
            <label>
              Select User <sup className="ondc-required">*</sup>
            </label>
            <span
              className={`${
                userSearch ? `rotate-180` : ``
              } absolute right-10p top-10p pointer-events-none flex justify-between`}
              onClick={() => {
                setUserSearch(true);
              }}
            >
              <DropDownIcon />
            </span>
          </UserInput>
          {userSearch && (
            <div className="border border-colorGrey/20 border-y-1 top-[50px] rounded absolute w-full bg-white z-[99] max-h-[194px] overflow-auto">
              {userData.map((item, key) => (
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
                className={`text-center font-bold text-colorDarkBlue p-12p text-sm flex items-center justify-center gap-[5px] cursor-pointer sticky bottom-0 bg-white w-full border border-b-0 border-x-0 border-colorGrey/20 ${
                  isMapUser && "disable"
                }`}
              >
                <PlusIcon /> Add User
              </div>
            </div>
          )}
        </div>
        {addUser && (
          <AddUser
            setChildToParentValue={handleAddUser}
            rowList={{ ...rowList, ["organisation_interest_id"]: interestId }}
            getInnerTableData={getInnerTableData}
            setUserSearch={setUserSearch}
            getUsers={getUsers}
          />
        )}
        <div className="relative z-11 md:ml-12p w-full md:w-[284px]">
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
            errorMessage="Please Select Vertical"
          />
        </div>
        <div className="relative z-10 md:ml-[27px] max-sm:w-full md:mt-[-27px] max-sm:mb-8p">
          <SubmitBtn
            type="button"
            className={`!py-[20px] max-sm:!w-full mapUserBtn ${
              (validate() || isMapUser) && "disable"
            }`}
            name="map User"
            onClickFunc={() => mapUserHandler()}
          />
        </div>
      </div>
      {innerTable?.list.length ? (
        <div className="overflow-auto">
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
        </div>
      ) : null}
    </div>
  );
};

export default ManageUser;
