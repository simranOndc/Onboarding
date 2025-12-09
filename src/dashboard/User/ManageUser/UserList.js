import moment from "moment";
import { useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import CheckboxInput from "../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import SearchField from "../../../common/FormsFields/SearchField";
import { ToastMessages, ToastSucessMsg } from "../../../common/ToastMessages";
import CloseIcon from "../../../common/icons/CloseIcon";
import EditIconGrey from "../../../common/icons/EditIconGrey";
import EditInterestIcon from "../../../common/icons/EditInterestIcon";
import EnableUserIcon from "../../../common/icons/EnableUserIcon";
import FilterIcon from "../../../common/icons/FilterIcon";
import MoreIcon from "../../../common/icons/MoreIcon";
import ResendIcon from "../../../common/icons/ResendIcon";
import DeleteRolePopup from "../../../common/popups/ManageUser/DeleteRolePopup";
import EditInterest from "../../../common/popups/ManageUser/EditInterest";
import EditUserDetails from "../../../common/popups/ManageUser/EditUserDetails";
import UnMapInterestPopup from "../../../common/popups/ManageUserMapUnmap/unMapInterestPopup";
import SubmitBtn from "../../../common/submitBtn";
import TableCrud from "../../../common/tableCrud";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { user } from "../../../redux/userDetails/userSlice";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor, isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import { UserListKebabPopup, UserListTable } from "./styled";

const UserList = ({ userTableData, getData, setUserTableData = () => {} }) => {
  const dispatch = useDispatch();
  const userData = useSelector((state) => state?.userDetails?.user) || {};
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [isIntrestFilter, setIsIntrestFilter] = useState(false);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [searchKey, setSearchKey] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [selectedUser, setSelectedUser] = useState({});
  const [statusField, setStatusField] = useState([]);
  const [modifiedByField, setModifiedByField] = useState([]);
  const [modifiedByOptions, setModifiedByOptions] = useState([]);
  const [editUserDetailsPopUp, setEditUserDetailsPopUp] = useState(false);
  const [editInterestPopUp, setEditInterestPopUp] = useState(false);
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [popupMsg, setPopupMsg] = useState({});
  const [isPopupMsgOpen, setIsPopupMsgOpen] = useState(false);
  const [currentRow, setCurrentRow] = useState("");
  const [expandedSelectedID, setExpandedSelectedID] = useState();
  const [expandedListData, setExpandedListData] = useState({});
  const [showUnmapPopup, setShowUnmapPopup] = useState(false);
  const [unMappedData, setUnMappedData] = useState([]);
  const [filterLength, setFilterLength] = useState(0);
  const [iskebabMenuOpen, setIskebabMenuOpen] = useState(false);

  // Retrieve permissions using the useContext hook
  const accessPermissions =
    useContext(PermissionContext)?.accessPermissions?.["manage-user"]?.addUser;

  // Determine if "add user" is allowed
  const isAddUser = +accessPermissions === 1 ? false : true;

  // Handler to toggle the edit user details popup
  const handleEditUserDetails = () => {
    setCurrentRow("");
    setIsMoreItem(false);
    setEditUserDetailsPopUp(!editUserDetailsPopUp);
    if (!editUserDetailsPopUp) {
      document.body.classList.add("overflow-hidden");
    }
  };

  // useEffect hook to render the table when dependencies change
  useEffect(() => {
    tableRendrer(userTableData);
  }, [isMoreItem, userTableData, selectedUser, coorX, coorY]);

  // Handler for toggling the "more options" menu
  const handleMoreItem = (e, data, index) => {
    setSelectedUser({ ...data, index });
    setIskebabMenuOpen(false);
    setIsMoreItem(!isMoreItem);

    // Calculate cursor positions for placing the menu
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    document.body.classList.toggle("overflow-hidden");
  };
  // As of Now we are not using this function but in future we can use this function to toggle the issue manager

  // const toggleIssueManager = async (selectedUser) => {
  //   const payload = {
  //     organisation_user_id: selectedUser.organisation_user_id,
  //     is_issue_manager: !selectedUser.is_issue_manager ? Number(1) : Number(0),
  //   };
  //   const res = await apiCallPost(URLS.TOGGLE_ISSUE_MANAGER, payload, true);
  //   if (res?.status === 200 && res?.data?.data) {
  //     getData();
  //     setIsSuccess(true);
  //     setShowMsg(res?.data?.data?.message);
  //     setIsMoreItem(false);
  //   }
  // };

  // Function to render the table based on data passed to it
  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(tableList);
    }

    // Add "#" column as the first column if it's not present
    if (tableHeads[0]?.key !== "#") {
      tableHeads.unshift({ title: "#", key: "#" });
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item?.title,
        selector: (data, index) => contentRenderer(data, item, index),
        sortable: item.key == "name" ? true : false,
      };
      column.push(obj);
    });

    // Add an "Actions" column with buttons like Resend Email, Edit User, etc.
    column.push({
      name: "Actions",
      selector: (singleItem, index) => (
        <>
          <div
            className="cursor-pointer ml-4p"
            onClick={(e) => {
              handleMoreItem(e, singleItem, index);
            }}
          >
            <MoreIcon />
          </div>

          {isMoreItem && !isAddUser ? (
            <>
              <button
                className="fixed w-full   h-full bg-[transparent] top-0 left-0 z-[999]"
                onClick={() => {
                  setIsMoreItem(false);
                  document.body.classList.remove("overflow-hidden");
                }}
              ></button>
              <UserListKebabPopup
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                className="moreItemsTooltip rounded-[20px] p-0 lg:p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[195px] right-40p"
              >
                <button
                  onClick={() =>
                    selectedUser?.can_resend_email ? resendMail() : {}
                  }
                  className="w-full px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                  style={{
                    opacity: selectedUser?.can_resend_email ? 1 : "0.5",
                    cursor: selectedUser?.can_resend_email
                      ? "pointer"
                      : "not-allowed",
                  }}
                >
                  <div>
                    <span className="mr-8p min-w-0 shrink-0">
                      {<ResendIcon />}
                    </span>
                    Resend Email
                  </div>
                </button>

                <div
                  className="px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                  style={{
                    opacity: selectedUser?.can_edit_interest ? 1 : "0.5",
                    cursor: selectedUser?.can_edit_interest
                      ? "pointer"
                      : "not-allowed",
                  }}
                >
                  <button
                    className="w-full flex"
                    onClick={() =>
                      selectedUser?.can_edit_interest
                        ? handleEditInterest(selectedUser)
                        : {}
                    }
                  >
                    <span className="mr-8p min-w-0 shrink-0">
                      {<EditInterestIcon />}
                    </span>
                    Edit configuration
                  </button>
                </div>
                <button
                  className="w-full px-12p py-12p flex items-center font-normal cursor-pointer  border border-colorGreyLight border-t-0 border-x-0"
                  onClick={() =>
                    selectedUser?.can_edit ? handleEditUserDetails() : {}
                  }
                  style={{
                    opacity: selectedUser?.can_edit ? 1 : "0.5",
                    cursor: selectedUser?.can_edit ? "pointer" : "not-allowed",
                  }}
                >
                  <span className="mr-8p min-w-0 shrink-0">
                    {<EditIconGrey />}
                  </span>
                  Edit User Details
                </button>
                <button
                  onClick={() =>
                    selectedUser?.show_enable_disable &&
                    (userData?.is_representative ||
                      selectedUser?.is_representative == 0)
                      ? enableDisableUser()
                      : {}
                  }
                  className="w-full px-12p py-12p flex items-center font-normal cursor-pointer  border border-colorGreyLight border-t-0 border-x-0"
                  style={{
                    opacity:
                      selectedUser?.show_enable_disable &&
                      (userData?.is_representative ||
                        selectedUser?.is_representative == 0)
                        ? 1
                        : "0.5",
                    cursor:
                      selectedUser?.show_enable_disable &&
                      (userData?.is_representative ||
                        selectedUser?.is_representative == 0)
                        ? "pointer"
                        : "not-allowed",
                  }}
                >
                  <span className="mr-8p min-w-0">{<EnableUserIcon />}</span>
                  {selectedUser?.can_enable ? "Enable User" : "Disable User"}
                </button>
              </UserListKebabPopup>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
  };

  // Function to enable or disable a user based on their current status
  const enableDisableUser = async () => {
    const payload = {
      organisation_user_id: selectedUser.organisation_user_id,
      status: selectedUser.can_enable == false ? 0 : 1,
    };
    const data = await apiCallPost(URLS.USER_OGANISATION_STATUS, payload, true);
    if (data.status === 200 && data.data.data) {
      document.body.classList.remove("overflow-hidden");
      setIsMoreItem(false);
      setIsPopupMsgOpen(true);
      setPopupMsg(data?.data?.data);
    }
  };

  // Function to resend an email to a user
  const resendMail = async () => {
    const payload = {
      organisation_user_id: selectedUser.organisation_user_id,
    };
    const data = await apiCallPost(URLS.POST_RESEND_EMAIL, payload, true);
    if (data.status === 200 && data.data.data) {
      document.body.classList.remove("overflow-hidden");
      setSelectedUser({});
      getData();
      setIsMoreItem(!isMoreItem);
      setIsSuccess(true);
      setShowMsg(data?.data?.data?.message);
    }
  };

  // Function to handle form submission based on popup message condition
  const onSubmit = async () => {
    if (popupMsg?.canEnable) {
      setSelectedUser({});
      getData();
      setIsPopupMsgOpen(false);
      setIsMoreItem(false);
      setIsSuccess(true);
      setShowMsg(popupMsg?.message);
    } else {
      const payload = {
        user_id: selectedUser.user_id,
      };
      const data = await apiCallPost(URLS.POST_USER_DISABLE, payload, true);
      if (data.status === 200 && data.data.data) {
        document.body.classList.remove("overflow-hidden");
        setSelectedUser({});
        getData();
        setIsPopupMsgOpen(false);
        setIsMoreItem(false);
        setIsSuccess(true);
        setShowMsg(data?.data?.data?.message);
      }
    }
  };

  // Function to render different types of content based on the key
  const contentRenderer = (data, item, index) => {
    if (item.key == "status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.key == "#") {
      return index + 1;
    } else if (item.key == "updated_at") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else if (
      [
        "is_ondc_issue_manager",
        "is_np_issue_manager",
        "is_dc_issue_manager",
      ].includes(item.key)
    ) {
      return (
        <CheckboxInput
          className="flex cursor-default text-sm form-check-input mb-0 w-24p h-24p"
          name={item.key}
          label={""}
          checked={data[item.key] ? true : false}
        />
      );
    } else {
      return data[item.key];
    }
  };

  // Function to handle toggling of interest filter
  const handleIntrestFilter = () => {
    setIsIntrestFilter(!isIntrestFilter);
    if (!isIntrestFilter) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  // Function to pass the value of interest filter to the parent component
  const setChildToParentValue = (value) => {
    setIsIntrestFilter(value);
  };

  // Function to submit edited user details
  const editSubmitHandler = async (data) => {
    const payload = {
      organisation_user_id: selectedUser.organisation_user_id,
      first_name: data.first_name,
      last_name: data.last_name,
      mobile: data.mobile,
      user_type: data.user_type.value,
      is_ondc_issue_manager: data?.issue_resolution_hub?.find(
        (item) => item?.value == "ondc_issues"
      )
        ? 1
        : 0,
      is_np_issue_manager: data?.issue_resolution_hub?.find(
        (item) => item?.value == "participant_issues"
      )
        ? 1
        : 0,
      is_dc_issue_manager: data?.issue_resolution_hub?.find(
        (item) => item?.value == "direct_customer_issues"
      )
        ? 1
        : 0,
    };
    const response = await apiCallPost(URLS.UPDATE_ORGANISATION_USER, payload);

    if (response.status === 200) {
      getData();
      document.body.classList.remove("overflow-hidden");
      setEditUserDetailsPopUp(false);
      setIsSuccess(true);
      setShowMsg(response?.data?.data?.message);
      const name = data.first_name + " " + data.last_name;
      dispatch(user({ ...userData, full_name: name }));
    }
  };

  // Function to handle multi-select status changes
  const changeHandlerMultiStatus = (dataSet) => {
    let getVal = [];
    dataSet.map((item) => {
      getVal.push(item);
    });
    let getValues = [...getVal];
    setStatusField(getValues);
    checkEmptyFilter(modifiedByField, getValues);
  };

  // Function to handle multi-select changes for "modified by" field
  const changeHandlerMultiModifiedBy = (dataSet) => {
    let getVal = [];
    dataSet.map((item) => {
      getVal.push(item);
    });
    let getValues = [...getVal];
    setModifiedByField(getValues);
    checkEmptyFilter(getValues, statusField);
  };

  // Function to render options for a select input
  const optionRenderer = (opt = []) => {
    let optionArray = [];
    opt.forEach((data) => {
      if (data) {
        optionArray.push(data);
      }
    });
    return optionArray;
  };

  // Use effect hook to fetch filtered data when searchKey changes
  useEffect(() => {
    getFilteredData();
  }, [searchKey]);

  // Function to check if both filters are empty and refresh data accordingly
  const checkEmptyFilter = (modifiedData, statusData) => {
    if (isEmpty(modifiedData) && isEmpty(statusData)) {
      getFilteredData(modifiedData, statusData);
    }
  };

  // Use effect hook to fetch modified data on initial render
  useEffect(() => {
    getModifiedData();
  }, []);

  // Function to get a list of modified data
  const getModifiedData = async () => {
    const res = await apiCallPost(URLS.GET_MODIFIED_IDS, {}, true);
    if (res?.status === 200 && res?.data?.data) {
      setModifiedByOptions(res?.data?.data);
    }
  };

  // Function to get filtered data based on modified and status filters
  const getFilteredData = async (
    _modifiedByField = modifiedByField,
    _statusField = statusField
  ) => {
    let statusArr = [];
    _statusField?.map((item) => statusArr.push(item.value));
    let modifiedArr = [];
    _modifiedByField?.map((item) => modifiedArr.push(item.value));
    setFilterLength(statusArr.length + modifiedArr.length);

    const payload = {};
    if (!isEmpty(_statusField)) {
      payload.status = statusArr;
    }
    if (!isEmpty(_modifiedByField)) {
      payload.modified_by_ids = modifiedArr;
    }
    if (!isEmpty(searchKey)) {
      payload.search = searchKey;
    }
    const res = await apiCallPost(URLS.GET_ORGANISATION_USER, payload, true);
    if (res.status === 200 && res.data.data) {
      if (!isEmpty(_modifiedByField) || !isEmpty(_statusField)) {
        setIsIntrestFilter(false);
      }
      setUserTableData(res?.data?.data);
      tableRendrer(res?.data?.data);
      document.body.classList.remove("overflow-hidden");
    }
  };

  // Function to close the popup and re-enable body scroll
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };

  // Function to clear the filter fields
  const clearField = () => {
    setStatusField([]);
    setModifiedByField([]);
    checkEmptyFilter([], []);
  };

  // Use effect hook to get autocomplete suggestions when debounced query changes
  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = {};
      if (!isEmpty(debouncedQuery)) {
        payload.search = debouncedQuery;
      }
      const res = await apiCallPost(
        URLS.GET_ORGANISATION_USER,
        payload,
        true,
        false
      );
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.list?.map((item) => {
          let obj = {
            searchX: item.name,
            searchY: item.email,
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

  const intrestFilter = () => {
    return (
      <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[14] flex">
        <div className="shadow-lightGrey bg-colorWhite top-0 whitespace-nowrap transform-none w-[348px] m-auto flex fixed right-0 h-screen">
          <div className=" max-h-full overflow-hidden relative flex flex-col w-full outline-0 rounded-lg">
            <div className="flex justify-between py-24p border border-t-0 border-x-0 border-colorGrey/[0.12] pb-12p mt-0 mx-24p mb-14p">
              <div className="font-bold text-xl text-color[#252C32]">
                Filter
              </div>
              <div className="cursor-pointer" onClick={handleClosePopup}>
                <CloseIcon />
              </div>
            </div>
            <div className="px-24p pt-10p overflow-y-auto flex-auto">
              <DropdownInput
                title="Status"
                name="status"
                placeholder="Status"
                value={optionRenderer(statusField)}
                options={modifiedByOptions?.status}
                className=""
                onChange={(e) => changeHandlerMultiStatus(e)}
                isMulti={true}
                chips={true}
              />
              <DropdownInput
                title="Modified By"
                name="modified_by"
                placeholder="Modified By"
                value={optionRenderer(modifiedByField)}
                options={modifiedByOptions?.modifiedByIds}
                className=""
                onChange={(e) => changeHandlerMultiModifiedBy(e)}
                isMulti={true}
                chips={true}
              />
            </div>
            <div className="p-24p">
              <SubmitBtn
                type="submit"
                onClickFunc={() => getFilteredData()}
                name="Apply"
                className={`mb-1 ${
                  isEmpty(statusField) && isEmpty(modifiedByField) && "disable"
                }`}
              />
              <SubmitBtn
                type="submit"
                onClickFunc={clearField}
                name="Clear"
                className={` button-outline ${
                  isEmpty(statusField) && isEmpty(modifiedByField) && "disable"
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  //***  Edit Interest Implementation

  // Function to render the content in table cells depending on the item title
  const contentRender = (item, data, index) => {
    return item.title == "Alliance Status" ? (
      <p className={data[item.key] === "Initiated"}>{data[item.key]}</p>
    ) : item.title == "#" ? (
      index + 1
    ) : (
      data[item.key]
    );
  };

  // Handles the editing of interests
  const handleEditInterest = (selectedData = {}) => {
    setIsMoreItem(false);
    setIskebabMenuOpen(!iskebabMenuOpen);

    // Triggers click on a button inside a selected row
    const getTab = document.getElementById(`row-${selectedData?.index}`);
    let getButton = getTab.children[0].children[0];
    getButton.click();
    document.body.classList.remove("overflow-hidden");
  };

  // Expanded component for displaying additional user interest details
  const ExpandedComponent = (selectedInterest) => {
    const selectedID = selectedInterest.data.user_id;
    setExpandedSelectedID(selectedID);
    return (
      <div className="flex flex-col">
        {showUnmapPopup && (
          <>
            <div className="w-full h-full fixed top-0 left-0 z-[90] bg-black/60"></div>
            <UnMapInterestPopup
              setChildToParentValue={() => setShowUnmapPopup(false)}
              unMappedData={unMappedData}
              selectedUser={selectedUser}
            />
          </>
        )}
        <div className="text-sm px-1 py-14p font-bold flex justify-between items-center">
          Mapped Interest
          <span
            onClick={() => handleEditInterest(selectedUser)}
            className="cursor-pointer"
          >
            <CloseIcon />
          </span>
        </div>
        <div>
          <TableCrud
            tHead={expandedListData.tableHead}
            tBody={expandedListData.tableBody}
            expandableRows
            className="mapped-table"
            pagination={false}
          />
        </div>
        <div
          onClick={handleEditInterestPopUp}
          className="text-left border border-x-0 border-t-0 border-colorGreyLight pl-1 pr-1"
        >
          <button className="bg-bgDarkBlue rounded my-1 py-4p px-[63px] font-bold text-white">
            Map Interest
          </button>
        </div>
      </div>
    );
  };

  // Fetches expanded list data when the expanded user ID changes
  useEffect(() => {
    if (expandedSelectedID) {
      getExpandedList(expandedSelectedID);
    }
  }, [expandedSelectedID]);

  // Fetches expanded interest list based on user ID
  const getExpandedList = async (id) => {
    const payload = {
      user_id: id,
    };
    const response = await apiCallPost(
      URLS.MANAGE_USER_INTEREST_LIST,
      payload,
      true
    );
    let updatedList = {};
    if (response?.data?.status === "success") {
      const listing = response.data.data;
      const column = [];
      let tableHeads = listing.header;
      let tableList = listing.list?.map((data) => {
        if (data.updated_at) {
          return {
            ...data,
            updated_at: moment(data.updated_at).format("DD/MM/YYYY"),
          };
        }
        return data;
      });
      if (tableHeads[0]?.key !== "#") {
        tableHeads.unshift({ title: "#", key: "#" });
      }
      tableHeads?.map((item) => {
        let obj = {
          name: item.title,
          selector: (data, index) => contentRender(item, data, index),
          sortable: false,
        };
        column.push(obj);
      });

      // Adds "Action" column for unmap functionality
      column.push({
        name: "Action",
        selector: (item) => (
          <button
            className="text-xs font-bold text-colorDarkBlue"
            onClick={() => openUnMapPopup(item)}
          >
            Unmap
          </button>
        ),
      });
      updatedList = {
        tableHead: column,
        tableBody: tableList,
      };
    }
    setExpandedListData(updatedList);
  };

  // Opens the popup for unmapping interest from the user
  const openUnMapPopup = (user) => {
    setUnMappedData(user);
    let msgData = `"Are you sure you want to Unmap “${selectedUser.name}” from this interest ?"`;

    // Displays a toast message and performs unmap operation if confirmed
    ToastMessages(msgData, false, "Unmap Interest").then(async (isDelete) => {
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
          getExpandedList(expandedSelectedID);

          if (res?.data?.data.canUnmap) {
            setIsSuccess(true);
            setShowMsg(res?.data?.data?.message);
          } else {
            setShowUnmapPopup(true);
          }
        }
      }
    });
  };

  // Handles opening and closing of the "Edit Interest" popup
  const handleEditInterestPopUp = () => {
    setIsMoreItem(false);
    setEditInterestPopUp(!editInterestPopUp);
    if (!editInterestPopUp) {
      document.body.classList.add("overflow-hidden");
    }
  };

  return (
    <>
      <div className="flex justify-between text-base text-colorLightBlack pb-1 flex-wrap">
        <span className="font-bold block md:inline-block mb-1 md:mb-0 leading-3 md:leading-1.5">
          User List
        </span>
        <div className="flex relative w-full md:w-auto">
          <div className="flex flex-col relative w-full md:w-auto">
            <SearchField
              label="Search Name/Email"
              setSearchKey={setSearchKey}
              debouncedQuery={debouncedQuery}
              setDebouncedQuery={setDebouncedQuery}
              autoCompleteOptions={autoCompleteOptions}
            />
          </div>
          <div
            onClick={handleIntrestFilter}
            className="rounded-lg border border-colorDarkGrey/20 ml-12p flex justify-between items-center px-8p text-sm cursor-pointer h-44p absolute right-0 top-[-64px] md:static"
          >
            <FilterIcon />
            {filterLength > 0 && (
              <span className="absolute w-20p h-20p text-center right-[-5px] top-[-10px] rounded-full bg-bgDarkYellow text-colorWhite text-sm">
                {filterLength}
              </span>
            )}
          </div>
          {isIntrestFilter && (
            <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
          )}
          {isIntrestFilter && intrestFilter()}
        </div>
      </div>
      <UserListTable>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          className="userList border border-colorGreyLight rounded-lg"
          expandableRows
          expandableRowsComponent={ExpandedComponent}
          onRowExpandToggled={(bool, row) => {
            setCurrentRow(row);
          }}
          pagination={true}
          expandableRowExpanded={(row) => row === currentRow}
        />
      </UserListTable>

      {editUserDetailsPopUp && (
        <>
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
          <EditUserDetails
            setEditUserDetailsPopUp={setEditUserDetailsPopUp}
            selectedUser={selectedUser}
            editSubmitHandler={editSubmitHandler}
          />
        </>
      )}

      {editInterestPopUp && (
        <>
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
          <EditInterest
            setEditInterestPopUp={setEditInterestPopUp}
            selectedUser={selectedUser}
            getExpandedList={getExpandedList}
            expandedSelectedID={expandedSelectedID}
            setShowMsg={setShowMsg}
            setIsSuccess={setIsSuccess}
          />
        </>
      )}

      {isPopupMsgOpen && (
        <DeleteRolePopup
          popupMsg={popupMsg}
          setIsFlag={setIsPopupMsgOpen}
          onSubmit={onSubmit}
          selectedUser={selectedUser}
        />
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

export default UserList;
