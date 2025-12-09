import moment from "moment";
import { useEffect, useState, useContext } from "react";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import SearchField from "../../../../common/FormsFields/SearchField";
import { ApiTableList, NpViewIntTable } from "./styled";
import TableCrud from "../../../../common/tableCrud";
import EyeShow from "../../../../common/icons/EyeShow";
import ProfileOutline from "../../../../common/icons/ProfileOutline";
import LogoutIcon from "../../../../common/icons/LogoutIcon";
import EnableUserIcon from "../../../../common/icons/EnableUserIcon";
import CloseIcon from "../../../../common/icons/CloseIcon";
import MoreIcon from "../../../../common/icons/MoreIcon";
import BouncyLoader from "../../../../common/BouncyLoader";
import { getStagingColor, isEmpty } from "../../../../utils/common";
import Breadcrum from "../../../../common/breadCrum";
import BackArrowIcon from "../../../../common/icons/BackArrowIcon";
import SuspendPopup from "../../ManageInteration/ManageNpProfile/SuspendPopup";
import AddAccountManager from "./AddAccountManager";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";

import {
  ToastMessages,
  ToastSucessMsg,
} from "../../../../common/ToastMessages";
import DeleteIcon from "../../../../common/icons/DeleteIcon";
import EditIconGrey from "../../../../common/icons/EditIconGrey";
import AddRemark from "./AddRemark";
import PlusIconBlack from "../../../../common/icons/PlusIconBlack";
import TokenDetails from "../../../User/EnvirornmentAccess/EnvAccessRequest/InterestLevelRequest/TokenDetails";

const ViewInterestUser = ({
  selectedUserParent,
  setCurrentPage,
  VIEW_PAGE,
}) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [listData, setListData] = useState([]);
  const [selectedUser, setSelectedUser] = useState({});
  const [searchKey, setSearchKey] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [expandedListData, setExpandedListData] = useState({});
  const [currentRow, setCurrentRow] = useState();
  const [expandedSelectedIndex, setExpandedSelectedIndex] = useState(null);
  const [viewType, setViewType] = useState("");
  const [isLoader, setIsLoader] = useState(true);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [showAccount, setShowAccount] = useState(false);
  const [showRemarkForm, setShowRemarkForm] = useState(false);
  const getPermission = useContext(PermissionContext)?.getAdminPermission();
  const [showLink, setShowLink] = useState(false);
  const [storeSurveyLink, setStoreSurveyLink] = useState("");

  let organisationId =
    selectedUserParent?.organisation_details?.organisation_id;
  let entity = selectedUserParent?.organisation_details;

  // Fetching configuration list if organization ID is present
  useEffect(() => {
    if (organisationId) {
      getConfigList();
    } else {
      setCurrentPage("");
    }
    document.body.classList.remove("overflow-hidden");
  }, [searchKey, organisationId]);

  const getConfigList = async () => {
    let searchValue = {
      search: searchKey || "", // Setting search value
      organisation_id: organisationId, // Setting organization ID
    };

    // Making API call to fetch data
    const data = await apiCallPost(URLS.ADMIN_CONFIG_LIST, searchValue, true);
    if (data.status === 200 && data.data.data) {
      setListData(data.data.data); // Updating state with fetched data
    }
  };

  // Rendering table with fetched data
  useEffect(() => {
    tableRendrer(listData);
  }, [listData, isMoreItem, selectedUser, expandedSelectedIndex]);

  // Showing account manager component
  const addAccountHandler = () => {
    setShowAccount(true);
    setIsMoreItem((prevState) => !prevState);
  };

  const handleMoreItem = (e, data, index) => {
    setSelectedUser(data); // Setting selected user data
    setExpandedSelectedIndex(index); // Setting selected index
    setIsMoreItem(!isMoreItem); // Toggling more item state
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    document.body.classList.toggle("overflow-hidden");
  };

  /*
   Resetting expanded list data
   Resetting more item state
  */
  const openExpandData = async (item = {}, index, type = "") => {
    setExpandedListData({});
    setIsLoader(true);
    setViewType(type);
    setCurrentRow(item);
    setIsMoreItem(false);
    let getTab = document.getElementById(
      `row-${index !== undefined ? index : expandedSelectedIndex}`
    );

    let getButton = getTab.children[0].children[0];
    getButton.click();
    document.body.classList.remove("overflow-hidden");

    if (index === undefined) {
      setExpandedSelectedIndex();
      setExpandedListData({});
    } else if (expandedSelectedIndex == index) {
      let id =
        type == "spocs" ? item.organisation_interest_id : item.configuration_id;
      if ((type == "spocs" || type == "sp") && id) {
        getExpandedList(id, type);
      }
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
        selector: (data) =>
          item.key === "status_text" ? data[item.key] : data[item.key], // Selecting data based on key
        cell: (data) => contentRenderer(data, item), // Rendering cell content
        sortable: true, // Enabling sorting
      };
      column.push(obj); // Pushing column object to arrayss
    });
    column.push({
      name: "Actions",
      selector: (singleItem, index) => {
        return (
          <>
            <div
              className="cursor-pointer ml-4p"
              onClick={(e) => handleMoreItem(e, singleItem, index)}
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
                <ApiTableList
                  innerWidth={window.innerWidth}
                  coorX={coorX}
                  coorY={coorY}
                  className="moreItemsTooltip rounded-[20px] p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[144px] right-40p"
                >
                  {selectedUser?.action?.view_SPOCs && (
                    <div
                      className="px-12p py-12p flex items-center font-normal cursor-pointer border-b border-solid border-colorLightGrey"
                      onClick={() => {
                        openExpandData(
                          selectedUser,
                          expandedSelectedIndex,
                          "spocs"
                        );
                      }}
                    >
                      <span className="mr-8p min-w-0">{<EyeShow />}</span>
                      <span> View SPOCs</span>
                    </div>
                  )}
                  {selectedUser?.action?.view_SP && (
                    <div
                      className="px-12p py-12p flex items-center font-normal cursor-pointer border-b border-solid border-colorLightGrey"
                      onClick={() => {
                        openExpandData(
                          selectedUser,
                          expandedSelectedIndex,
                          "sp"
                        );
                      }}
                    >
                      <span className="mr-8p min-w-0">{<EyeShow />}</span>
                      <span> View SP</span>
                    </div>
                  )}
                  <div
                    className={` ${
                      getPermission?.can_edit ? "" : "disable "
                    } px-12p py-12p flex items-center font-normal cursor-pointer border-b border-solid border-colorLightGrey`}
                    onClick={addAccountHandler}
                  >
                    <span className="mr-8p min-w-0">{<ProfileOutline />}</span>
                    {selectedUser?.action?.edit_account_manage
                      ? "Edit Account Manager"
                      : "Add Account Manager"}
                  </div>
                  <div
                    className={`${
                      getPermission?.can_edit ? "" : "disable "
                    } px-12p py-12p flex items-center font-normal cursor-pointer`}
                  >
                    <span className="mr-8p min-w-24p w-24p ">
                      {selectedUser?.action?.suspend ? (
                        <LogoutIcon color="#838383" width="20" height="20" />
                      ) : (
                        <EnableUserIcon />
                      )}
                    </span>
                    {selectedUser?.action?.suspend ? (
                      <span
                        onClick={() => {
                          setIsMoreItem(false);
                          setIsPopupOpen(true);
                        }}
                      >
                        Suspend
                      </span>
                    ) : (
                      <span onClick={() => handlePopup()}>Revoke</span>
                    )}
                  </div>
                  <div
                    onClick={() => disableConfig(selectedUser)}
                    className="px-12p py-14p flex items-center font-normal cursor-pointer border-solid border-colorGreyLight border-t border-x-0"
                  >
                    <div>
                      <span className="mr-8p">
                        {selectedUser?.action?.disable ? (
                          <DeleteIcon />
                        ) : (
                          <EditIconGrey />
                        )}
                      </span>
                      {selectedUser?.action?.disable ? "Disable " : "Enable "}
                      Configuration
                    </div>
                  </div>
                  <div
                    className="ml-[6px] px-12p py-14p flex items-center font-normal cursor-pointer border-solid border-colorGreyLight border-t border-x-0"
                    onClick={() => {
                      setShowRemarkForm(!showRemarkForm);
                      setIsMoreItem(!isMoreItem);
                      document.body.classList.remove("overflow-hidden");
                    }}
                  >
                    <div>
                      <span className="mr-8p">
                        <PlusIconBlack />
                      </span>
                      Add Remark
                    </div>
                  </div>
                  <div
                    className="ml-[6px] px-12p py-14p flex items-center font-normal cursor-pointer border-solid border-colorGreyLight border-t border-x-0"
                    onClick={() => generateSurveyLink(selectedUser)}
                  >
                    <div>
                      <span className="mr-8p">
                        <PlusIconBlack />
                      </span>
                      Generate Survey Link
                    </div>
                  </div>
                </ApiTableList>
              </>
            ) : null}
          </>
        );
      },
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item) => {
    if (
      item.key == "expected_live_date" ||
      item.key == "created_at" ||
      item.key == "updated_at"
    ) {
      return data[item.key] ? moment(data[item.key]).format("DD/MM/YYYY") : "-";
    } else if (item.key == "status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else {
      return data[item.key];
    }
  };

  const getExpandedList = async (id, type) => {
    const payload = {
      organisation_id: organisationId,
    };
    if (type == "spocs") {
      payload.organisation_interest_id = id;
    } else {
      payload.configuration_id = id;
    }
    let url = type == "spocs" ? URLS.ADMIN_VIEW_SPOCS : URLS.ADMIN_VIEW_SP;
    const response = await apiCallPost(url, payload, true, false);
    let updatedList = {};
    setIsLoader(true);
    if (response?.data?.status === "success") {
      setIsLoader(false);
      const listing = response.data.data;
      const column = [];
      let tableHeads = listing?.header;
      let tableList = listing?.list;
      tableHeads?.map((item) => {
        let obj = {
          name: item.title,
          selector: (data) =>
            item.key === "status_text" ? data[item.key] : data[item.key],
          cell: (data) => contentRenderer(data, item),
          sortable: item.key === "status_text" ? true : false,
        };
        column.push(obj);
      });
      updatedList = {
        tableHead: column,
        tableBody: tableList,
      };
    }
    setExpandedListData(updatedList);
  };

  const ExpandedComponent = () => {
    return (
      <div className="flex flex-col">
        <div className="text-xs px-10p py-14p font-bold text-colorLightBlack flex justify-between items-center">
          {viewType === "sp" ? "List of SP" : "List of SPOC's"}
          <span onClick={() => openExpandData()} className="cursor-pointer">
            <CloseIcon />
          </span>
        </div>
        {viewType === "sp" &&
          (expandedListData?.tableBody?.length > 0 ? (
            <div>
              <TableCrud
                tHead={expandedListData.tableHead}
                tBody={expandedListData.tableBody}
                expandableRows
                className="view-sp-table"
                pagination={false}
              />
            </div>
          ) : (
            <>
              {isLoader ? (
                <BouncyLoader />
              ) : (
                <div className="p-10p">No Record Found.</div>
              )}
            </>
          ))}
        {viewType === "spocs" &&
          (expandedListData?.tableBody?.length ? (
            <>
              <ul className="bg-bgDarkBlue/10 text-colorDarkGrey text-xs flex">
                <li className="text-left font-bold text-colorDarkGrey min-w-[50px] max-w-[50px] py-12p px-[10px]">
                  {"#"}
                </li>
                <li className="text-left font-bold text-colorDarkGrey min-w-[200px] w-[calc(40%-50px)] py-12p px-[10px]">
                  {expandedListData?.tableHead[0].name}
                </li>
                <li className="flex flex-col flex-auto min-w-[570px] w-[60%]">
                  <ul className="flex">
                    {expandedListData?.tableHead?.map(
                      (data, key) =>
                        key != 0 && (
                          <li
                            key={key}
                            className="text-left font-bold text-colorDarkGrey py-12p px-[10px] min-w-[180px] w-[33.33%]"
                          >
                            {data.name}
                          </li>
                        )
                    )}
                  </ul>
                </li>
              </ul>
              <div>
                {expandedListData?.tableBody?.map((data, key) => (
                  <ul
                    key={key}
                    className="text-colorDarkGrey text-xs flex border border-x-0 border-t-0 border-colorGreyLight"
                  >
                    <li className="text-sm min-w-[50px] max-w-[50px] py-1 px-[10px]">
                      {key + 1}
                    </li>
                    <li className="text-sm font-bold min-w-[200px] w-[calc(40%-50px)] py-1 px-[10px]">
                      {data?.vertical_name}
                    </li>
                    <li
                      className={`text-sm flex justify-between flex-col flex-auto min-w-[570px] w-[60%] min-h-[${
                        data?.list?.length * 70 + "px"
                      }] `}
                    >
                      {data?.list?.map((innerItem, key) => (
                        <ul
                          key={key}
                          className="text-colorDarkGrey text-sm flex border-0 list-none p-0 m-0"
                        >
                          <li className="text-sm py-1 px-[10px] min-w-[180px] w-[33.33%] break-words">
                            {innerItem?.name}
                          </li>
                          <li className="text-sm py-1 px-[10px] min-w-[180px] w-[33.33%] break-words">
                            {innerItem?.email}
                          </li>
                          <li className="text-sm py-1 px-[10px] min-w-[180px] w-[33.33%] break-words">
                            {innerItem?.mobile}
                          </li>
                        </ul>
                      ))}
                    </li>
                  </ul>
                ))}
              </div>
            </>
          ) : (
            <>{isLoader ? <BouncyLoader /> : <span>No Record Found.</span>}</>
          ))}
      </div>
    );
  };

  //search

  useEffect(() => {
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  const getAutoComplete = async () => {
    let payload = {};
    if (!isEmpty(debouncedQuery)) {
      payload.search = debouncedQuery;
    }
    payload.organisation_id = organisationId;

    const res = await apiCallPost(URLS.ADMIN_CONFIG_LIST, payload, true, false);
    if (res?.status === 200 && res?.data?.data) {
      let options = [];
      res?.data?.data?.list?.map((item) => {
        let obj = {
          searchX: item.role,
          searchY: item.category,
          searchZ: item.transaction_type,
          searchU: item.api,
          searchV: item.account_manager,
          searchS: item.organisation_interest_id,
        };
        options.push(obj);
      });
      setAutoCompleteOptions(options);
    }
  };
  const saveHandler = async (date) => {
    const body = {
      organisation_interest_id: selectedUser?.organisation_interest_id,
      is_suspended: 1,
      suspend_date: moment(date).format("YYYY-MM-DD"),
    };
    const res = await apiCallPost(URLS.ADMIN_SUSPEND_CONFIG_LIST, body, true);
    if (res?.data?.data) {
      setIsPopupOpen(false);
      let errorMessage = res.data?.data?.message;
      setIsSuccess(true);
      setShowMsg(errorMessage);
      getConfigList();
    }
  };

  const handlePopup = () => {
    setIsMoreItem(false);
    let text = "Are you sure, you want to Revoke Suspension of this Config?";
    let title = "Revoke";
    ToastMessages(text, "", title, "No", "Yes").then(async (value) => {
      if (value === true) {
        const body = {
          organisation_interest_id: selectedUser?.organisation_interest_id,
          is_suspended: 0,
        };
        const res = await apiCallPost(
          URLS.ADMIN_SUSPEND_CONFIG_LIST,
          body,
          true
        );
        if (res?.data?.data) {
          let message = res.data?.data?.message;
          setIsSuccess(true);
          setShowMsg(message);
          getConfigList();
        }
      }
    });
  };

  const disableConfig = async (item) => {
    setIsMoreItem(false);
    const msgData = `Are you sure you want to ${
      item?.action?.disable ? "disable" : "enable"
    } this Configuration?`;
    const title = item?.action?.disable ? "Disable" : "Enable";
    const yesBtn = `Yes, ${item?.action?.disable ? "disable" : "enable"}`;
    ToastMessages(msgData, false, title, "No", yesBtn).then(async (status) => {
      if (status === true) {
        let payload = {
          organisation_interest_id: item?.organisation_interest_id,
          status: item?.action?.disable ? 0 : 1,
          organisation_id: organisationId,
        };

        const response = await apiCallPost(
          URLS.ADMIN_INTEGRATION_STATUS_UPDATE,
          payload,
          true
        );
        const data = response?.data?.data;
        if (data) {
          let message = response.data?.data?.message;
          setIsSuccess(true);
          setShowMsg(message);
          getConfigList();
        }
      }
      document.body.classList.remove("overflow-hidden");
    });
  };

  const generateSurveyLink = async (item) => {
    setIsMoreItem(!isMoreItem);
    setShowLink(true);
    document.body.classList.remove("overflow-hidden");
    let payload = {
      organisation_interest_id: item?.organisation_interest_id,
      organisation_id: organisationId,
    };
    const response = await apiCallPost(
      URLS.SURVEY_GENERATE_LINK,
      payload,
      true,
      false
    );
    if (response?.data?.status === "success") {
      setStoreSurveyLink(response?.data?.data?.survey_url);
    }
  };

  const handleClose = () => {
    setShowLink(false);
    setStoreSurveyLink("");
  };

  return (
    <>
      <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
        <Breadcrum />
        {!showRemarkForm ? (
          <>
            <div className="flex flex-wrap pb-1 justify-between gap-1">
              <div className="font-bold text-xl leading-30p text-colorLightBlack">
                <span
                  onClick={() =>
                    VIEW_PAGE
                      ? setCurrentPage("view-config-page")
                      : setCurrentPage("")
                  }
                  className="cursor-pointer w-24p h-24p inline-block bg-light bg-colorLightGrey mr-12p text-center leading-18p rounded"
                >
                  <BackArrowIcon />
                </span>
                <span>View Interests & Users</span>
              </div>
            </div>

            <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
              <div className="flex justify-between items-center text-base text-colorLightBlack flex-wrap gap-8p">
                <div className="mb-1 p-4p flex flex-wrap border border-orangeColor bg-orangeColor/20 rounded w-full">
                  <div className="text-sm font-bold text-[#484D68] mx-12p py-8p">
                    <span className="text-colorGrey font-normal mr-4p">
                      Entity ID:
                    </span>
                    <span className="inline-flex">{organisationId}</span>
                  </div>
                  <div className="text-sm font-bold text-[#484D68] mx-12p py-8p">
                    <span className="text-colorGrey font-normal mr-4p">
                      Entity Name:
                    </span>
                    <span className="inline-flex">{entity?.name}</span>
                  </div>
                </div>
                <span className="font-bold block md:inline-block">
                  Config List
                </span>
                <div className="flex relative w-full md:w-auto">
                  <div className="flex flex-col relative w-full md:w-auto">
                    <SearchField
                      label="Search here..."
                      setSearchKey={setSearchKey}
                      debouncedQuery={debouncedQuery}
                      setDebouncedQuery={setDebouncedQuery}
                      autoCompleteOptions={autoCompleteOptions}
                      className="input-h-36"
                    />
                  </div>
                </div>
              </div>
              <div
                className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left text-gray-500 dark:text-gray-400 w-full mt-14p
        ${tableBody?.length > 0 ? "border" : ""} `}
              >
                {tableBody?.length > 0 ? (
                  <NpViewIntTable>
                    <TableCrud
                      tHead={tableHead}
                      tBody={tableBody}
                      className="np-view-int-tb"
                      expandableRows
                      expandableRowsComponent={ExpandedComponent}
                      expandableRowExpanded={(row) => row === currentRow}
                    />
                  </NpViewIntTable>
                ) : (
                  <div className="text-center py-7">
                    <div className="font-bold text-md text-colorDarkBlack">
                      No Record Found.
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-wrap pb-1 justify-between gap-1">
              <div className="text-colorLightBlack font-bold text-xl leading-30p">
                <span
                  onClick={() => setShowRemarkForm(!showRemarkForm)}
                  className="cursor-pointer w-24p h-24p inline-block bg-light bg-colorLightGrey mr-12p text-center leading-18p rounded"
                >
                  <BackArrowIcon />
                </span>
                <span>Add Remark</span>
              </div>
            </div>
            <AddRemark
              organisation_interest_id={selectedUser?.organisation_interest_id}
              organisationId={organisationId}
              setShowRemarkForm={setShowRemarkForm}
            />
          </>
        )}
      </div>
      {isPopupOpen && (
        <SuspendPopup
          handleClosePopup={() => setIsPopupOpen(false)}
          saveHandler={saveHandler}
          type="config"
        />
      )}
      {showAccount && (
        <AddAccountManager
          setShowAccount={setShowAccount}
          selectedUser={selectedUser}
          getConfigList={getConfigList}
          setShowMsg={setShowMsg}
          setIsSuccess={setIsSuccess}
          organisation_Id={listData?.organisation}
        />
      )}
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
        />
      )}

      {showLink && (
        <TokenDetails
          setShowViewPopUp={setShowLink}
          title="Generated Survey Link"
          copyText="Copy Link"
          data={{ jwt: storeSurveyLink }}
          handleClose={handleClose}
          showLoader={true}
        />
      )}
    </>
  );
};

export default ViewInterestUser;
