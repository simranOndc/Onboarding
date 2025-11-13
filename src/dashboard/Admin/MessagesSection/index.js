import moment from "moment/moment";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import FilterPopup from "../../../common/FilterPopup";
import SearchField from "../../../common/FormsFields/SearchField";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import Breadcrum from "../../../common/breadCrum";
import FilterIcon from "../../../common/icons/FilterIcon";
import MoreIcon from "../../../common/icons/MoreIcon";
import ResendIcon from "../../../common/icons/ResendIcon";
import SubmitBtn from "../../../common/submitBtn";
import { refresh } from "../../../redux/refreshHeader/refreshHeaderSlice";
import "../../../styles/messages.css";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor, isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import AssignPopup from "./AssignPopup";
import InboxMsg from "./InboxMsg";
import MailPopup from "./MailPopup";
import ViewMessage from "./ViewMessage";
import { MessageTableListPopup } from "./styled";
import { inputsJSON, tabData } from "./utils";

const MessagesSection = () => {
  let initialState = {
    organisation_id: "",
    subject: "",
    message: "",
    tag: 1,
    vertical_type: "",
    userType: [],
    completion_date: "",
    role_id: "",
    category_id: "",
    transaction_type_id: "",
    api_version_id: "",
    attachment: [],
  };

  let initialDropState = {
    organisationData: [],
    verticalData: [],
    userType: [],
    role_id: [],
    category_id: [],
    transaction_type_id: [],
    api_version_id: [],
  };
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("details");
  let navigate = useNavigate();
  const refreshVal = useSelector((state) => state?.refresh?.refreshHeader);
  const [tabsData, setTabsData] = useState(tabData);
  const [tab, setTab] = useState("inbox");
  const [isMailPopup, setIsMailPopup] = useState(false);
  const [showMsg, setShowMsg] = useState("");
  const [reRender, setReRender] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filterCount, setFilterCount] = useState(0);
  const [metaData, setMetaData] = useState({});
  const [filterMetaData, setFilterMetaData] = useState({});
  const [tabsInnerData, setTabsInnerData] = useState([]);
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [selectedUser, setSelectedUser] = useState({});
  const [kebabHeight, setKebabHeight] = useState(0);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [assignPopup, setAssignPopup] = useState(false);
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [filtersPayload, setFiltersPayload] = useState({});
  const [resetSearch, setResetSearch] = useState(0);
  const [createDetails, setCreateDetails] = useState(initialState);
  const [dropData, setDropData] = useState(initialDropState);
  const [detailPage, setDetailPage] = useState(query ? true : false);
  const [detailID, setDetailID] = useState(Number(query));

  const handleMoreItem = (e, data) => {
    setSelectedUser(data);
    setIsMoreItem(true);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    setKebabHeight(60 * 2 + 20);
    document.body.classList.add("overflow-hidden");
  };

  useEffect(() => {
    getMetaData();
  }, [
    createDetails?.organisation_id,
    createDetails?.tag,
    createDetails?.role_id,
    createDetails?.category_id,
    createDetails?.transaction_type_id,
  ]);

  useEffect(() => {
    getFilterMetaData();
  }, []);
  useEffect(() => {
    setDetailID(Number(query));
    setDetailPage(query ? true : false);
  }, [query]);

  useEffect(() => {
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  const getAutoComplete = async (filters = filtersPayload) => {
    const tagID = tabsInnerData.find((item) => item.selected);
    let payload = {
      tag: tagID?.id || 1,
      filters,
    };
    if (!isEmpty(debouncedQuery)) {
      payload.search = debouncedQuery;
    }

    const res = await apiCallPost(
      tab === "inbox" ? URLS.INBOX_MESSAGE_LISTING : URLS.SENT_MESSAGE_LISTING,
      payload,
      true,
      false
    );
    if (res?.status === 200 && res?.data?.data) {
      let options = [];
      res?.data?.data?.list?.map((item) => {
        let obj = {
          searchX: item.message_trail_id,
          searchY: item.from_email,
          searchZ: item.subject,
          searchU: item.status_text,
        };
        options.push(obj);
      });
      setAutoCompleteOptions(options);
    }
  };

  useEffect(() => {
    if (metaData?.tags) {
      getInboxData();
    }
  }, [tab, reRender, searchKey, tabsInnerData, filtersPayload]);

  const getInboxData = async (
    filters = filtersPayload,
    searchValue = searchKey
  ) => {
    const tagID = tabsInnerData.find((item) => item.selected);
    const payload = {
      search: searchValue || "",
      tag: tagID?.id || 1,
      filters,
    };
    const data = await apiCallPost(
      tab === "inbox" ? URLS.INBOX_MESSAGE_LISTING : URLS.SENT_MESSAGE_LISTING,
      payload,
      true
    );
    if (data?.data?.status === "success") {
      const list = data.data.data.list;
      const header = data.data.data.adminHeader;
      createListingData(header, list);
    }
  };

  const getMetaData = async () => {
    let payload = {};
    if (createDetails?.organisation_id?.value) {
      payload.organisation_id = createDetails.organisation_id.value;
    }
    if (createDetails.tag) {
      payload.tag = createDetails.tag;
    }
    if (createDetails.role_id.value) {
      payload.role_id = createDetails.role_id.value;
    }
    if (createDetails.category_id.value) {
      payload.category_id = createDetails.category_id.value;
    }
    if (createDetails.transaction_type_id.value) {
      payload.transaction_type_id = createDetails.transaction_type_id.value;
    }
    if (createDetails.api_version_id.value) {
      payload.api_version_id = createDetails.api_version_id.value;
    }

    const response = await apiCallPost(
      URLS.ADMIN_MESSAGES_META,
      payload,
      true,
      false
    );
    if (response?.data?.status === "success") {
      const data = response?.data?.data;
      setMetaData(data);
      let _data = { ...response?.data?.data };
      setDropData({
        ...dropData,
        ["organisationData"]: _data?.organisations,
        ["verticalData"]: _data?.vertical_type,
        ["userType"]: _data?.user_type,
        ["role_id"]: _data?.roles,
        ["category_id"]: _data?.categories,
        ["transaction_type_id"]: _data?.transaction_types,
        ["api_version_id"]: _data?.api_versions,
        ["tags"]: _data?.tags,
      });
      if (!tabsInnerData.length) {
        const tags = data?.tags?.map((item, index) => {
          return {
            id: item?.value,
            name: item?.label,
            selected: index === 0,
          };
        });
        setTabsInnerData(tags || []);
      }
    }
  };
  const getFilterMetaData = async () => {
    const response = await apiCallPost(
      URLS.ADMIN_MESSAGES_FILTER_META,
      { admin: true },
      true
    );
    if (response?.data?.status === "success") {
      const data = response?.data?.data;
      setFilterMetaData(data);
      updateFilterDropdownOptions(data, false, 1);
    }
  };
  const updateFilterDropdownOptions = (
    filterMetaData = {},
    reset = false,
    selectedInnerTab
  ) => {
    const isInformationTabSelected = +selectedInnerTab === 1;

    if (reset) {
      setFilterCount(0);
    }
    const _filterInputs = filterInputs.map((input) => {
      const hideStatusOptions =
        input.key === "status" && isInformationTabSelected;
      const obj = {
        ...input,
        value: reset ? "" : input.value,
      };
      if (input.type === "dropdown") {
        obj.options = hideStatusOptions
          ? []
          : filterMetaData[input?.fetchKey] || [];
      }
      return obj;
    });
    setFilterInputs(_filterInputs);
  };

  const changeTab = (id, key) => {
    setTab(key);
    const _tabsData = JSON.parse(JSON.stringify(tabsData));
    const updatedData = _tabsData.map((tab) => {
      if (tab.id === id) {
        return { ...tab, selected: true };
      } else {
        return { ...tab, selected: false };
      }
    });
    setTabsData(updatedData);
    changeInnerTab(1); //resetting inner tab
  };

  const resetSearchAndFilter = () => {
    setFiltersPayload({});
    setSearchKey("");
    setResetSearch((prv) => prv + 1);
  };

  const changeInnerTab = (id) => {
    resetSearchAndFilter();
    const _tabsInnerData = JSON.parse(JSON.stringify(tabsInnerData));
    const updatedData = _tabsInnerData.map((tab) => {
      if (tab.id === id) {
        return { ...tab, selected: true };
      } else {
        return { ...tab, selected: false };
      }
    });
    setTabsInnerData(updatedData);
    updateFilterDropdownOptions(filterMetaData, true, id);
  };

  const handelMailPopup = () => {
    setCreateDetails(initialState);
    setIsMailPopup(!isMailPopup);
    if (!isMailPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const createListingData = (tableHead, tableBody) => {
    const column = [];
    if (tableBody) {
      setTableBody(tableBody);
    }
    tableHead?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => data[item.key],
        cell: (data) => {
          if (item.key === "created_at" || item.key === "completion_date") {
            return data[item.key] ? (
              <div>
                <span className="block">
                  {moment(data[item.key]).format("DD/MM/YYYY")}
                </span>
                <span className="block mt-2p">
                  {moment(data[item.key]).format("HH:mm") == "00:00"
                    ? "23:59"
                    : moment(data[item.key]).format("HH:mm")}
                </span>
              </div>
            ) : (
              "-"
            );
          } else if (item.key === "status_text") {
            return (
              <div className={getStagingColor(data[item.key])}>
                {data[item.key]}
              </div>
            );
          } else {
            return data[item.key];
          }
        },
        sortable: item.key === "to_email_csv" ? false : true,
      };
      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (singleItem) => (
        <div
          className="cursor-pointer"
          onClick={(e) => handleMoreItem(e, singleItem)}
        >
          <MoreIcon />
        </div>
      ),
    });
    setTableHead(column);
  };

  const openFilterPopup = () => {
    setFilterPopup(true);
  };

  const openAssignPopup = () => {
    setAssignPopup(true);
    setIsMoreItem(false);
  };

  const handleRowClick = (row) => {
    setDetailID(row?.organisation_message_id);
    setDetailPage(true);
  };

  const backToMainPage = () => {
    setDetailID("");
    setDetailPage(false);
    navigate("/admin/message");
  };

  return detailPage ? (
    <ViewMessage
      backToMainPage={backToMainPage}
      detailID={detailID}
      refreshHeadCount={() => dispatch(refresh(refreshVal))}
      getInboxData={getInboxData}
    />
  ) : (
    <>
      <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
        <Breadcrum />
        <div className="flex flex-wrap justify-between gap-[10px] xl:gap-1 mb-14p">
          <div className="font-bold text-xl text-colorLightBlack">Message</div>
        </div>

        <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite w-full">
          <div className="flex flex-wrap md:items-center gap-[8px] mb-1">
            <div className="flex overflow-x-auto overflow-y-hidden hide-scrollbar w-full md:w-auto">
              <nav className="tabs flex flex-auto gap-[8px] items-center relative shrink-0">
                {tabsData.map((tab) => {
                  return (
                    <button
                      key={tab.uniID}
                      id={tab.uniID ? tab.uniID : ""}
                      onClick={() => changeTab(tab.id, tab.key)}
                      className={`${tab.disable && "disable"}   ${
                        tab.selected
                          ? "active text-colorDarkBlue border-bgDarkBlue/[0.06] bg-bgDarkBlue/[0.06]"
                          : "text-colorDarkGrey border-colorGreyLight "
                      } 
                    tab text-center relative rounded-[8px] border  py-[13px] px-10p focus:outline-none text-xs font-bold shrink-0`}
                    >
                      {tab.name}
                    </button>
                  );
                })}
              </nav>
            </div>
            <div className="msg-search w-full md:w-auto md:ml-auto">
              <SubmitBtn
                type="button"
                name="Compose"
                className="lg:min-w-[160px]"
                onClickFunc={handelMailPopup}
              />
            </div>
          </div>

          <div id="panels" className="w-full">
            <div className={`panel-1 tab-content active`}>
              <div className="relative flex flex-col lg:flex-row flex-wrap justify-between items-start gap-[8px] mb-1 lg:mb-24p">
                <div className="flex overflow-x-auto overflow-y-hidden hide-scrollbar w-full lg:w-auto">
                  <nav className="tabs flex flex-auto gap-1 items-center relative lg:static shrink-0">
                    {tabsInnerData.map((item, i) => {
                      const showItem =
                        (tab === "inbox" && i === 0) || tab !== "inbox";
                      return (
                        showItem && (
                          <button
                            key={item.uniID}
                            id={item.uniID ? item.uniID : ""}
                            onClick={() => changeInnerTab(item.id)}
                            className={`${item.disable && "disable"}   ${
                              item.selected
                                ? "active text-colorLightBlack border-b border-colorLightBlack font-bold"
                                : "font-normal"
                            } 
tab text-left relative text-colorDarkGrey py-10p hover:text-colorLightBlack focus:outline-none text-sm shrink-0`}
                          >
                            {item.name}
                          </button>
                        )
                      );
                    })}
                  </nav>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-10p w-full lg:w-auto">
                  <div className="w-auto">
                    <SearchField
                      label="Search here... "
                      className="max-w-[100%] input-h-36"
                      setSearchKey={setSearchKey}
                      debouncedQuery={debouncedQuery}
                      setDebouncedQuery={setDebouncedQuery}
                      autoCompleteOptions={autoCompleteOptions}
                      resetSearch={resetSearch}
                    />
                  </div>
                  <div
                    onClick={() => openFilterPopup()}
                    className="rounded-[4px] font-bold  border border-colorDarkGrey/20 md:min-w-[87px] flex justify-between items-center px-10p text-sm cursor-pointer h-36p"
                  >
                    <FilterIcon width="18" height="18" />
                    <span className="hidden md:inline-flex">Filter</span>
                    {filterCount > 0 && (
                      <span className="absolute w-20p h-20p text-center right-[-5px] top-[-10px] rounded-full bg-bgDarkYellow text-colorWhite text-sm">
                        {filterCount}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className={`panel-1 tab-content active`}>
                <InboxMsg
                  tableHead={tableHead}
                  tableBody={tableBody}
                  handleRowClicked={handleRowClick}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {(isMailPopup || assignPopup) && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isMailPopup && (
        <MailPopup
          setChildToParentValue={() => handelMailPopup()}
          setShowMsg={setShowMsg}
          setIsSuccess={setIsSuccess}
          setReRender={setReRender}
          reRender={reRender}
          getInboxData={getInboxData}
          setCreateDetails={setCreateDetails}
          createDetails={createDetails}
          dropData={dropData}
          initialState={initialState}
        />
      )}

      {assignPopup ? (
        <AssignPopup
          closePopup={() => setAssignPopup(false)}
          selectedUser={selectedUser}
          userGroup={metaData?.user_groups}
          getInboxData={getInboxData}
          setShowMsg={setShowMsg}
          setIsSuccess={setIsSuccess}
        />
      ) : (
        ""
      )}

      {filterPopup ? (
        <FilterPopup
          closePopup={() => setFilterPopup(false)}
          inputs={filterInputs}
          setInputs={setFilterInputs}
          submitValues={(values, count) => {
            setFiltersPayload(values);
            setFilterCount(count);
          }}
        />
      ) : (
        ""
      )}

      {/* isMoreItem */}
      {isMoreItem ? (
        <>
          <div
            className="fixed w-full h-full bg-[transparent] top-0 left-0 z-[999]"
            onClick={() => {
              setIsMoreItem(false);
              setSelectedUser({});
              document.body.classList.remove("overflow-hidden");
            }}
          ></div>
          <MessageTableListPopup
            innerWidth={window.innerWidth}
            coorX={coorX}
            coorY={coorY}
            kebabHeight={kebabHeight}
            className="moreItemsTooltip rounded-[20px] p-0 lg:p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[140px] right-40p"
          >
            <div
              className="px-12p py-12p flex items-center font-normal cursor-pointer"
              onClick={() => openAssignPopup()}
            >
              <span className="mr-8p shrink-0">
                <ResendIcon />
              </span>
              Assign
            </div>
          </MessageTableListPopup>
        </>
      ) : null}

      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
          heading={"Successfully Submitted"}
        />
      )}
    </>
  );
};

export default MessagesSection;
