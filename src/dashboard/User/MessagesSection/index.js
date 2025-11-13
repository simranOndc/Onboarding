import moment from "moment/moment";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import FilterPopup from "../../../common/FilterPopup";
import SearchField from "../../../common/FormsFields/SearchField";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import FilterIcon from "../../../common/icons/FilterIcon";
import SubmitBtn from "../../../common/submitBtn";
import { refresh } from "../../../redux/refreshHeader/refreshHeaderSlice";
import "../../../styles/messages.css";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor, isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import InboxMsg from "./InboxMsg";
import MailPopup from "./MailPopup";
import SentMsg from "./SentMsg";
import ViewMessage from "./ViewMessage";
import { inputsJSON, tabData, tabInnerData } from "./utils ";

const MessagesSection = () => {
  const dispatch = useDispatch();
  const [searchParams, setSeachParams] = useSearchParams();
  const initialInnerTab = searchParams.get("type");
  const query = searchParams.get("details");
  const refreshVal = useSelector((state) => state?.refresh?.refreshHeader);
  const [tabsData, setTabsData] = useState(tabData);
  const [tab, setTab] = useState("inbox");
  const [isMailPopup, setIsMailPopup] = useState(false);
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [tabsInnerData, setTabsInnerData] = useState(tabInnerData);
  const [activeTab, setActiveTab] = useState(
    initialInnerTab || "Informational"
  );
  const [metaData, setMetaData] = useState({});
  const [metaPayload, setMetaPayload] = useState({
    organisation_id: 1,
    tag: 1,
    role_id: "",
    category_id: "",
    transaction_type_id: "",
  });
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filterCount, setFilterCount] = useState(0);
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterMetaData, setFilterMetaData] = useState({});
  const [searchKey, setSearchKey] = useState("");
  const [filtersPayload, setFiltersPayload] = useState({});
  const [resetSearch, setResetSearch] = useState(0);
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [detailPage, setDetailPage] = useState(query ? true : false);
  const [detailID, setDetailID] = useState(Number(query));
  let navigate = useNavigate();

  // Effect to initialize active tab based on search parameters
  useEffect(() => {
    if (initialInnerTab == "action-required") {
      setActiveTab("Action Required");
    } else if (initialInnerTab == "informational") {
      setActiveTab("Informational");
    } else if (initialInnerTab == "compliance") {
      setActiveTab("Compliance");
    }
  }, [initialInnerTab]);

  // Function to update metaPayload based on selected filter
  const getConfigData = async (name, value) => {
    if (name === "role") {
      setMetaPayload({
        ...metaPayload,
        ["role_id"]: value,
        ["category_id"]: "",
        ["transaction_type_id"]: "",
      });
    }
    if (name === "category") {
      setMetaPayload({
        ...metaPayload,
        ["category_id"]: value,
      });
    }
    if (name === "transaction") {
      setMetaPayload({
        ...metaPayload,
        ["transaction_type_id"]: value,
      });
    }
  };

  // Fetch tab data and filter metadata on component mount
  useEffect(() => {
    getTabData();
    getFilterMetaData();
  }, []);

  // Fetch dropdown options based on metaPayload changes
  useEffect(() => {
    getDropDownVertical();
  }, [
    // tab,
    metaPayload?.role_id,
    metaPayload?.category_id,
    metaPayload?.transaction_type_id,
  ]);

  // Update detailID and detailPage state when query changes
  useEffect(() => {
    setDetailID(Number(query));
    setDetailPage(query ? true : false);
  }, [query]);

  // Fetch message data based on tab, searchKey, activeTab, and filtersPayload changes
  useEffect(() => {
    getMsgData();
  }, [tab, searchKey, activeTab, filtersPayload]);

  // Fetch dropdown options for filters
  const getDropDownVertical = async () => {
    const data = await apiCallPost(URLS.RADIO_META, metaPayload, true, false);
    if (data.data.status === "success") {
      setTabsInnerData(data?.data?.data?.tags);
      setMetaData(data?.data?.data);
    }
  };

  // Fetch message data based on current filters and search query
  const getMsgData = async (
    filters = filtersPayload,
    searchValue = searchKey
  ) => {
    let _tag = 1;
    let url = URLS.INBOX_MESSAGE_LISTING;
    if (activeTab === "Informational") {
      _tag = 1;
    } else if (activeTab === "Action Required") {
      _tag = 3;
    } else _tag = 2;
    if (tab === "inbox") {
      url = URLS.INBOX_MESSAGE_LISTING;
    } else if (tab === "sentMessage") {
      url = URLS.SENT_MESSAGE_LISTING;
    }
    const payload = {
      search: searchValue || "",
      tag: _tag,
      filters,
    };

    const data = await apiCallPost(url, payload, true);
    if (data?.data?.status === "success") {
      const list = data.data.data.list;
      const header = data.data.data.header;
      createListingData(header, list);
    }
  };

  // Initialize tabs data and set the selected tab
  const getTabData = async () => {
    const updatedTabData = [];
    tabData.forEach((data) => {
      updatedTabData.push({
        ...data,
        id: data.id,
      });
    });
    let tab = updatedTabData.filter((item) => item.selected);
    setTab(tab[0]?.key);
    setTabsData(updatedTabData);
  };

  // Reset search and filter state
  const resetSearchAndFilter = () => {
    setFiltersPayload({});
    setSearchKey("");
    setResetSearch((prv) => prv + 1);
  };

  // Change the active inner tab and reset search and filters
  const changeInnerTab = (name) => {
    resetSearchAndFilter();
    if (searchParams.has("type")) {
      searchParams.delete("type");
      setSeachParams(searchParams);
    }
    setActiveTab(name);
    updateFilterDropdownOptions(filterMetaData, true);
  };

  // Toggle mail popup and manage body overflow
  const handelMailPopup = () => {
    setIsMailPopup(!isMailPopup);
    if (!isMailPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  // Set mail popup state from child component
  const setChildToParentValue = (value) => {
    setIsMailPopup(value);
  };

  // Create table header and body data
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
                  {moment(data[item.key]).format("DD/MM/YYYY")} &nbsp;
                </span>
                <span className="block mt-2p">
                  {moment(data[item.key]).format("HH: mm")}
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
        sortable: true,
      };
      column.push(obj);
    });
    setTableHead(column);
  };

  // Open filter popup
  const openFilterPopup = () => {
    setFilterPopup(true);
  };

  // Fetch filter metadata and update filter options
  const getFilterMetaData = async () => {
    const response = await apiCallPost(URLS.RADIO_META, {}, true);
    if (response?.data?.status === "success") {
      const data = response?.data?.data;
      setFilterMetaData(data);
      updateFilterDropdownOptions(data, false);
    }
  };

  // Update filter dropdown options based on selected tab and reset flag
  const updateFilterDropdownOptions = (filterMetaData = {}, reset = false) => {
    const isInformationTabSelected = activeTab === "Informational";

    if (reset) {
      setFilterCount(0);
    }
    const _filterInputs = filterInputs.map((input) => {
      const hideStatusOptions =
        input.key === "status" && isInformationTabSelected;
      if (input.type === "dropdown") {
        return {
          ...input,
          options: hideStatusOptions
            ? []
            : filterMetaData[input?.fetchKey] || [],
          value: reset ? "" : input.value,
        };
      }
      return input;
    });
    setFilterInputs(_filterInputs);
  };

  useEffect(() => {
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  const getAutoComplete = async (filters = filtersPayload) => {
    const tagID = tabsInnerData.find((item) => item.selected);
    let payload = {
      tag: tagID?.id || "1",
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

  const handleRowClick = (row) => {
    setDetailID(row?.organisation_message_id);
    setDetailPage(true);
  };

  const backToMainPage = (activetab) => {
    setDetailID("");
    setDetailPage(false);
    navigate("/message");
    if (searchParams.has("type")) {
      searchParams.delete("type");
      setSeachParams(searchParams);
    }
    setActiveTab(activetab);
  };

  return detailPage ? (
    <ViewMessage
      backToMainPage={backToMainPage}
      detailID={detailID}
      tab={tab}
      activeTab={activeTab}
      refreshHeadCount={() => dispatch(refresh(refreshVal))}
    />
  ) : (
    <>
      <div className="body-bg-gray pb-2 pt-24p">
        <div className="container">
          <div className="flex flex-wrap justify-between gap-[10px] xl:gap-1 mb-14p">
            <div className="font-bold text-xl text-colorLightBlack">
              Message
            </div>
          </div>

          <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite w-full">
            <div className="flex flex-wrap md:items-center gap-[8px] mb-1">
              <div className="flex overflow-x-auto overflow-y-hidden hide-scrollbar w-full md:w-auto">
                <nav className="tabs flex flex-auto gap-[8px] items-center relative shrink-0">
                  {tabsData.map((item) => {
                    return (
                      <button
                        key={item.key}
                        id={item.key ? item.key : ""}
                        onClick={() => {
                          setTab(item?.key);
                          changeInnerTab("Informational");
                        }}
                        className={`${item.disable && "disable"}   ${
                          tab === item?.key
                            ? "active text-colorDarkBlue border-bgDarkBlue/[0.06] bg-bgDarkBlue/[0.06]"
                            : "text-colorDarkGrey border-colorGreyLight "
                        } 
                    tab text-center relative rounded-[8px] border  py-[13px] px-10p focus:outline-none text-xs font-bold shrink-0`}
                      >
                        {item.name}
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
              {tab === "sentMessage" && (
                <div
                  className={`panel-1 tab-content ${
                    tab === "sentMessage" ? "active" : ""
                  }`}
                >
                  {/* inner tab start */}

                  <div className="relative flex flex-col lg:flex-row flex-wrap justify-between items-start gap-[8px] mb-1 lg:mb-24p">
                    <div className="flex overflow-x-auto overflow-y-hidden hide-scrollbar w-full lg:w-auto">
                      <nav className="tabs flex flex-auto gap-1 items-center relative lg:static shrink-0">
                        <button
                          className={`${tab.disable && "disable"} ${
                            tab.label
                          }  ${
                            activeTab === "Informational"
                              ? "active text-colorLightBlack border-b border-colorLightBlack font-bold"
                              : "font-normal"
                          } 
tab text-left relative text-colorDarkGrey py-10p hover:text-colorLightBlack focus:outline-none text-sm shrink-0`}
                        >
                          Informational
                        </button>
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

                  {/* inner tab end */}
                </div>
              )}
              {tab === "inbox" && (
                <div
                  className={`panel-2 tab-content ${
                    tab === "inbox" ? "active" : ""
                  }`}
                >
                  {/* inner tab start */}

                  <div className="relative flex flex-col lg:flex-row flex-wrap justify-between items-start gap-[8px] mb-1 lg:mb-24p">
                    <div className="flex overflow-x-auto overflow-y-hidden hide-scrollbar w-full lg:w-auto">
                      <nav className="tabs flex flex-auto gap-1 items-center relative lg:static shrink-0">
                        {tabsInnerData.map((tab) => {
                          return (
                            <button
                              key={tab.label}
                              id={tab.label ? tab.label : ""}
                              onClick={() => changeInnerTab(tab.label)}
                              className={`${tab.disable && "disable"} ${
                                tab.label
                              }  ${
                                activeTab === tab.label
                                  ? "active text-colorLightBlack border-b border-colorLightBlack font-bold"
                                  : "font-normal"
                              } 
tab text-left relative text-colorDarkGrey py-10p hover:text-colorLightBlack focus:outline-none text-sm shrink-0`}
                            >
                              {tab.label}
                            </button>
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
                    <SentMsg
                      tableHead={tableHead}
                      tableBody={tableBody}
                      handleRowClicked={handleRowClick}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {isMailPopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isMailPopup && (
        <MailPopup
          setChildToParentValue={setChildToParentValue}
          setShowMsg={setShowMsg}
          setIsSuccess={setIsSuccess}
          metaData={metaData}
          getConfigData={getConfigData}
          getMsgData={getMsgData}
        />
      )}
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
          heading="Successfully submitted"
        />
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
    </>
  );
};

export default MessagesSection;
