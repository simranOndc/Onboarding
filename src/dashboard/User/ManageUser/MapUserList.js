import moment from "moment";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import swal from "sweetalert";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import CloseIcon from "../../../common/icons/CloseIcon";
import DropDownIcon from "../../../common/icons/DropDownIcon";
import PlusIcon from "../../../common/icons/PlusIcon";
import AddUser from "../../../common/popups/AddUser";
import UnmapUser from "../../../common/popups/ManageUserMapUnmap/UnmapUser";
import UnmapPopup from "../../../common/popups/unMapPopup";
import SubmitBtn from "../../../common/submitBtn";
import TableCrud from "../../../common/tableCrud";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import { UserBox, UserInput } from "./styled";

const MapUserList = ({ tableData, getData }) => {
  // State declarations
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [userSearch, setUserSearch] = useState(false);
  const [addUser, setAddUser] = useState(false);
  const [showUnmapPopup, setshowUnmapPopup] = useState(false);
  const [selectedUser, setSelectedUser] = useState({});
  const [currentRow, setCurrentRow] = useState();
  const [userData, setUserData] = useState([]);
  const [userDataMaster, setUserDataMaster] = useState([]);
  const [dropdownOptions, setDropdownOptions] = useState([]);
  const [selectedUserForMap, setSelectedUserForMap] = useState({
    user: {},
    vertical: {},
    selectedRow: {},
    activeChildIndex: null,
  });
  const [innerTable, setInnerTable] = useState({ header: [], list: [] });
  const navigate = useNavigate();
  const [unmapUserPopUp, setUnmapUserPopUp] = useState(false);

  // Access permissions for managing users
  const accessPermissions =
    useContext(PermissionContext)?.accessPermissions?.["manage-user"]?.mapUser;
  const isMapUser = +accessPermissions === 1 ? false : true;

  // Fetch users and modified data on component mount
  useEffect(() => {
    getUsers();
    getModifiedData();
  }, []);
  const [tableWidth, settableWidth] = useState();
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  // Set table width on mount and when tableWidth changes
  useEffect(() => {
    const tableWidthX = document.querySelector(".crud_tbale")?.clientWidth;
    if (tableWidthX) {
      settableWidth(tableWidthX);
    }
  }, [tableWidth]);

  // Render table data when tableData or selectedUserForMap changes
  useEffect(() => {
    tableRendrer(tableData);
  }, [tableData, selectedUserForMap]);

  // Fetch modified data
  const getModifiedData = async () => {
    const res = await apiCallPost(URLS.GET_MODIFIED_IDS, {}, true);
    if (res?.status === 200 && res?.data?.data) {
      setDropdownOptions(res?.data?.data?.vertical);
    }
  };

  // Fetch users
  const getUsers = async () => {
    const res = await apiCallPost(URLS.GET_ORGANISATION_USER, {}, true);
    if (res?.data?.data) {
      let getFilteredData = res?.data?.data?.list?.filter(
        (data) =>
          data.status !== 0 || data.status_text.toLowerCase() !== "disable"
      );
      setUserData(getFilteredData);
      setUserDataMaster(getFilteredData);
    }
  };

  // Render table columns and data
  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(tableList);
    }
    if (tableHeads[0]?.key !== "#") {
      tableHeads.unshift({ title: "#", key: "#" });
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => contentRenderer(data, item, index),
        sortable: item.key == "name" ? true : false,
      };
      column.push(obj);
    });
    column.push({
      name: "Actions",
      selector: (singleItem, index) => (
        <button
          onClick={() => openHandler(singleItem, index)}
          className={`relative border-2 border-colorDarkBlue text-center rounded-lg block w-160 md:w-180p h-auto md:h-32p text-colorDarkBlue text-sm font-bold p-4p before:w-8p before:h-8p ${
            singleItem.has_mapped_users
              ? ""
              : selectedUserForMap.has_mapped_users ==
                singleItem.organisation_interest_id
              ? ""
              : "before:bg-[#F29C49]"
          }  ${
            !singleItem.can_map && "disable"
          } before:absolute before:rounded-xl before:left-40p before:top-10p`}
        >
          {singleItem.has_mapped_users
            ? "Edit Mapped User"
            : selectedUserForMap.has_mapped_users ==
              singleItem.organisation_interest_id
            ? "Edit Mapped User"
            : "Map User"}
        </button>
      ),
    });
    setTableHead(column);
  };

  // Render table content based on item type
  const contentRenderer = (data, item, index) => {
    if (item.key == "#") {
      return index + 1;
    } else if (item.key == "created_at") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else {
      return data[item.key];
    }
  };

  // Handle opening and closing of mapping interface
  const openHandler = async (item, index) => {
    document
      .querySelector(".crud_tbale > div")
      .classList.toggle("overflow-hidden");
    const getTab = document.getElementById(
      `row-${index !== undefined ? index : selectedUserForMap.activeChildIndex}`
    );
    let getButton = getTab.children[0].children[0];
    getButton.click();
    if (index !== undefined) {
      setSelectedUserForMap({
        user: {},
        vertical: {},
        selectedRow: item,
        activeChildIndex: index,
      });
      getInnerTableData(item.organisation_interest_id);
    } else {
      setSelectedUserForMap({
        ...selectedUserForMap,
        user: {},
        vertical: {},
        selectedRow: {},
        activeChildIndex: null,
      });
      getData();
    }
  };

  // Fetch data for inner table based on ID
  const getInnerTableData = async (id) => {
    const res = await apiCallPost(
      URLS.GET_MAPPED_USERS,
      {
        organisation_interest_id: id
          ? id
          : selectedUserForMap.selectedRow?.organisation_interest_id,
      },
      true
    );
    if (res?.data?.data) {
      setInnerTable(res?.data?.data);
    }
  };

  // Handle unmapping of users
  const openUnMapPopup = (user) => {
    swal({
      text: `"Are you sure you want to Unmap “${user.name}” from this interest ?"`,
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
      },
    }).then(async (isDelete) => {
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
            setSelectedUser(user);
          }
        }
      }
    });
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

  // Set value from child component to parent state
  const setChildToParentValue = (value) => {
    setAddUser(value);
  };

  // Handle mapping of user to a vertical
  const mapUserHandler = async () => {
    const res = await apiCallPost(
      URLS.MAP_USER,
      {
        organisation_interest_id:
          selectedUserForMap.selectedRow.organisation_interest_id,
        vertical_type: selectedUserForMap.vertical.value,
        user_id: selectedUserForMap.user.user_id,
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
      !selectedUserForMap.vertical.value ||
      !selectedUserForMap.user.organisation_user_id
    ) {
      errorPresent = true;
    }
    return errorPresent;
  };

  // Handle search for listing
  const searchHandler = (e) => {
    setSelectedUserForMap({
      ...selectedUserForMap,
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

  // Function to render the expanded component with detailed information and responses
  const ExpandedComponent = () => {
    return (
      <div className="flex flex-col min-h-[300px]">
        {showUnmapPopup && (
          <>
            <div className="w-full h-full fixed top-0 left-0 z-[90] bg-black/60"></div>
            <UnmapPopup
              setChildToParentValue={() => setshowUnmapPopup(false)}
              rowList={tableData?.list[selectedUserForMap?.activeChildIndex]}
              selectedUser={selectedUser}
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
                value={selectedUserForMap.user.name}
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
                {userData.map((item, key) => (
                  <div
                    key={key}
                    className="border border-t-0 border-x-0 border-colorGrey/20 px-12p py-[9px] leading-1 cursor-pointer"
                    onClick={() => {
                      setUserSearch(!userSearch);
                      document.body.classList.remove("overflow-hidden");
                      setSelectedUserForMap({
                        ...selectedUserForMap,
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
              setChildToParentValue={setChildToParentValue}
              rowList={tableData?.list[selectedUserForMap?.activeChildIndex]}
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
              value={selectedUserForMap.vertical}
              options={dropdownOptions}
              className="cursor-pointer"
              onChange={(selectedOption) =>
                setSelectedUserForMap({
                  ...selectedUserForMap,
                  vertical: selectedOption,
                })
              }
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
                          onClick={() => openUnMapPopup(innerItem)}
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
  };

  return (
    <>
      {tableBody?.length > 0 ? (
        <UserBox tableWidth={tableWidth}>
          <TableCrud
            tHead={tableHead}
            tBody={tableBody}
            className="mapUserList mt-24p border border-colorGreyLight rounded-lg"
            expandableRows
            expandableRowsComponent={ExpandedComponent}
            onRowExpandToggled={(bool, row) => setCurrentRow(row)}
            expandableRowExpanded={(row) => row === currentRow}
          />
        </UserBox>
      ) : (
        <div className="text-center py-7">
          <div className="font-bold text-md text-colorDarkBlack">
            No Interest Added!
          </div>
          <p className="text-sm text-colorDarkGrey mt-4p">
            Please add to see interest here.
          </p>
          <SubmitBtn
            className="mt-24p max-w-[300px] mx-auto"
            name="Add Interest"
            // onClickFunc={() => navigate("/integration")}
            onClickFunc={() => navigate("/integration-create-plan")}
          />
        </div>
      )}

      {/* unmap user conditioal popup */}
      {unmapUserPopUp && (
        <>
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
          <UnmapUser setUnmapUserPopUp={setUnmapUserPopUp} />
        </>
      )}
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
        />
      )}
    </>
  );
};

export default MapUserList;
