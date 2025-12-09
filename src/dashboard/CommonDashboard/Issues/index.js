import moment from "moment";
import { useContext, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DownloadCSV from "../../../common/DownloadCSV";
import FilterPopup from "../../../common/FilterPopup";
import SearchField from "../../../common/FormsFields/SearchField";
import DownloadIcons from "../../../common/icons/DownloadIcons";
import FilterIcon from "../../../common/icons/FilterIcon";
import SubmitBtn from "../../../common/submitBtn";
import "../../../styles/messages.css";
import { apiCallPost } from "../../../utils/api";
import {
  getSLAIssuesColor,
  isApiSuccess,
  isEmpty,
  KEY_AGAINST_ME,
  KEY_ALL_ISSUES,
  KEY_BY_ME,
  KEY_DIRECT_CUSTOMER_ISSUES,
  KEY_ONDC_ISSUES,
  KEY_OTHER_CHANNEL,
  KEY_PARTICIPANT_ISSUES,
} from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import IssuesList from "./IssuesList";
import {
  inputsJSON,
  inputsJSONAdmin,
  issuesType,
  raisedType,
} from "./constants";
import { tailwindClasess } from "./view-form/tailwindClasess";
import { useNavigate } from "react-router-dom";
import {
  closeOpenIssueTab,
  updateIssueTab,
  updateIssueType,
} from "../../../redux/issues/issuesSlice";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";

const { descBody } = tailwindClasess;

const IssuesSection = () => {
  const userData = useSelector((state) => state?.userDetails?.user) || {}; // Get user data
  const isAdmin = userData.is_admin; // Check if user is admin

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get the filter search slice from the Redux store
  const selectFilterSearch = useSelector((state) => state?.filterSearchSlice);

  // Select the correct filter search data based on admin status
  const selectFilterSearchData = isAdmin
    ? selectFilterSearch?.issueResolFiltSearchAdmin
    : selectFilterSearch?.issueResolFiltSearchNP;

  // Destructure filter-related data from the selected filter search data with default values
  const { filtersPayloadData, filterInputsData, count, search } =
    selectFilterSearchData || {};

  const debouncedQuery = search || "";
  // Get issue type and tab IDs from the issues slice in Redux
  const { issueTypeId, issueTabId, closeOpenIssue } = useSelector(
    (state) => state.issuesSlice
  ); // Get user data

  let isClosedOpen = closeOpenIssue || false;

  // Get access permissions from context
  const accessPermissions = useContext(PermissionContext)?.accessPermissions;

  const [issuesTypeTab, setIssuesTypeTab] = useState([...issuesType]);

  const [issueTab, setIssueTab] = useState(issueTabId || KEY_ALL_ISSUES);
  const [issueType, setIssueType] = useState(issueTypeId || KEY_AGAINST_ME);
  const [issuesListData, setIssuesListData] = useState({});
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  // const [debouncedQuery, setDebouncedQuery] = useState(search || "");
  const [filterInputs, setFilterInputs] = useState(
    isAdmin
      ? filterInputsData || inputsJSONAdmin
      : filterInputsData || inputsJSON
  );
  const [filterCount, setFilterCount] = useState(count || 0);
  const [filterPopup, setFilterPopup] = useState(false);
  const [filtersPayload, setFiltersPayload] = useState(
    filtersPayloadData || {}
  );
  const [totalPages, setTotalPages] = useState("");
  const [perPage, setPerPage] = useState(20);
  const [showPopup, setShowPopup] = useState(false);
  const [tabPermission, setTabPermission] = useState({});
  const [sortPayload, setSortPayload] = useState({});
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (filtersPayloadData) {
      setFiltersPayload(filtersPayloadData);
    }
  }, [filtersPayloadData]);

  // Fetch permissions whenever accessPermissions changes
  useEffect(() => {
    getPermissions();
  }, [accessPermissions]);

  // Fetch issues list whenever relevant filters or pagination change
  useEffect(() => {
    issuesList();
  }, [
    filtersPayload,
    currentPage,
    perPage,
    issueType,
    issueTab,
    sortPayload,
    isClosedOpen,
    debouncedQuery,
  ]);

  // Handle sorting for issues list table
  const issuesListSortHandler = (column, sortDirection) => {
    const sortBy = column.sortField || column.name; // Determine sort field
    const payload = {
      sort_by: sortBy,
      sort_order: sortDirection.toUpperCase(), // Set sort order
    };
    setSortPayload(payload); // Update sort payload
    setCurrentPage(1); // Reset to first page
  };

  // Get tab permissions based on user role and accessPermissions
  const getPermissions = () => {
    let permissions = {};
    if (isAdmin) {
      // For admin, check each permission slug
      accessPermissions?.forEach((data) => {
        if (
          data.slug === KEY_ONDC_ISSUES ||
          data.slug === KEY_PARTICIPANT_ISSUES ||
          data.slug === KEY_DIRECT_CUSTOMER_ISSUES ||
          data.slug === KEY_OTHER_CHANNEL
        ) {
          permissions[data.slug] = data.can_view ? true : false;
        }
        if (data.slug === KEY_ONDC_ISSUES) {
          permissions[data.slug + "_edit"] = data.can_edit ? true : false;
        }
      });
    } else {
      // For non-admin, get manage-issues permission
      permissions = accessPermissions?.["manage-issues"];
    }
    setTabPermission(permissions); // Update tab permissions state
  };

  // Update tab and issue type when issueTabId changes
  useEffect(() => {
    if (issueTabId) {
      changeTab(issueTypeId, false);
      changeIssuesTab(
        issuesType?.find((xId) => xId.id == issueTabId),
        false
      );
    }
  }, [issueTypeId, issueTabId]);

  // Fetch filter metadata if filterCount is zero
  useEffect(() => {
    if (filterCount == 0) {
      getFilterMeta();
    }
  }, [isClosedOpen, issueType, issueTab]);

  // Fetch filter metadata from API
  const getFilterMeta = async () => {
    const payload = {
      search: "",
      issue_type_listing: issueType,
      tab_type: issueTab,
    };
    if (isAdmin && issueTab !== "all") {
      payload.slug = issueTab;
    }
    const data = await apiCallPost(
      isAdmin ? URLS?.ADMIN_FILTER_META : URLS.NP_FILTER_META,
      payload,
      true
    );
    if (isApiSuccess(data)) {
      updateFilterDropdownOptions(data.data.data); // Update filter dropdown options
    }
  };

  // Fetch issues list from API
  const issuesList = async (
    filtersData = filtersPayload,
    page = currentPage,
    per_Page = perPage,
    issue_type = issueType,
    tab_type = issueTab,
    sortData = sortPayload
  ) => {
    let filters = {
      ...filtersData,
    };

    // Normalize status filter to array
    if (filters?.status) {
      filters = {
        ...filters,
        ["status"]: [filters?.status],
      };
    }

    // Normalize state filter to array
    if (filters?.state) {
      filters = {
        ...filters,
        ["state"]: [filters?.state],
      };
    }

    // Flatten raisedbydomain filter
    if (filters?.raisedbydomain) {
      filters = {
        ...filters,
        ["raisedbydomain"]: filters["raisedbydomain"].flat(),
      };
    }

    // Flatten raisedbyrole filter
    if (filters?.raisedbyrole) {
      filters = {
        ...filters,
        ["raisedbyrole"]: filters["raisedbyrole"].flat(),
      };
    }

    // Flatten raisedfordomain filter
    if (filters?.raisedfordomain) {
      filters = {
        ...filters,
        ["raisedfordomain"]: filters["raisedfordomain"].flat(),
      };
    }

    // Flatten raisedforrole filter
    if (filters?.raisedforrole) {
      filters = {
        ...filters,
        ["raisedforrole"]: filters["raisedforrole"].flat(),
      };
    }

    let payload = { filters, ...sortData };
    payload.page_number = page; // Set page number
    payload.page_size = per_Page; // Set page size
    payload.is_closed = isClosedOpen; // Set closed/open status
    payload.issue_type_listing = issue_type; // Set issue type
    payload.tab_type = tab_type; // Set tab type
    if (isAdmin && tab_type !== "all") {
      payload.slug = tab_type; // Set slug for admin
    }
    if (debouncedQuery) {
      payload = { ...payload, search: debouncedQuery }; // Add search query if present
    }
    const data = await apiCallPost(
      isAdmin ? URLS.ADMIN_ISSUES : URLS.NP_ISSUES,
      payload,
      true
    );
    if (data?.data?.status == "success") {
      setIssuesListData(data?.data?.data); // Update issues list data
      setTotalPages(data?.data?.data?.totalRecords); // Update total pages
    } else {
      setIssuesListData([]); // Clear issues list data
      setTableBody([]); // Clear table body
      setTotalPages(0); // Reset total pages
    }
  };

  // Render table whenever issuesListData changes
  useEffect(() => {
    tableRendrer(issuesListData);
  }, [issuesListData]);

  // Render table columns and rows
  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = isAdmin
      ? dataSet?.adminHeader || []
      : dataSet?.header || [];
    let tableList = dataSet?.grievanceList;
    if (tableList) {
      setTableBody(tableList); // Set table body data
    }

    // Map table headers to column definitions
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        sortField: item.key,
        selector: (data) =>
          item.key == "status_text"
            ? data[item.key]
            : contentRenderer(data, item),
        cell: (data) => contentRenderer(data, item),
        sortable: true,
      };
      column.push(obj);
    });
    // Add SLA/status column
    column.push({
      selector: (item) => (
        <div
          className={`portel-status ${
            issueTab == KEY_ALL_ISSUES
              ? getSLAIssuesColor(item?.tab_type_text)
              : getSLAIssuesColor(item?.sla_banner)
          }`}
        >
          {issueTab == KEY_ALL_ISSUES ? item.tab_type_text : item?.sla_banner}
        </div>
      ),
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item) => {
    if (
      item.key == "due_date" ||
      item.key == "raised_on" ||
      item.key == "updated_on"
    ) {
      return data[item.key]
        ? moment(data[item.key]).format("DD/MM/YYYY HH:mm")
        : "-";
    } else if (item.key == "status_text") {
      return (
        <p className={getSLAIssuesColor(data[item.key])}>
          {data[item.key] || "-"}
        </p>
      );
    }
    if (item.key == "tags") {
      let _tags = "";
      data[item.key]?.forEach((element, index) => {
        _tags =
          _tags + (element + (data[item.key]?.length - 1 > index ? ", " : ""));
      });
      return _tags;
    } else if (item.key == "grievance_id_text") {
      return (
        <>
          {data[item.key] || "-"}
          {data.mentioned_tag ? (
            <span className="text-[#00AEEF] mr-[2px] text-[20px] font-bold">
              @
            </span>
          ) : (
            ""
          )}
        </>
      );
    } else {
      return data[item.key] || "-";
    }
  };

  const changeTab = (issueTypeId, isReturned = true) => {
    setIssuesTypeTab([]);
    dispatch(updateIssueType(issueTypeId));
    setFilterCount(0);
    setIssueType(issueTypeId);
    if (issueTypeId == KEY_BY_ME) {
      const _issuesTab = isAdmin
        ? issuesType?.filter((item) => item.id == KEY_ONDC_ISSUES)
        : issuesType?.filter((item) => item.id != KEY_DIRECT_CUSTOMER_ISSUES);

      setIssuesTypeTab(_issuesTab);
      if (isAdmin) {
        dispatch(updateIssueTab(KEY_ONDC_ISSUES));
        setIssueTab(KEY_ONDC_ISSUES);
      } else {
        setIssueTab(KEY_ALL_ISSUES);
        dispatch(updateIssueTab(KEY_ALL_ISSUES));
      }
    } else {
      setIssuesTypeTab([...issuesType]);
      setIssueTab(KEY_ALL_ISSUES);
      dispatch(updateIssueTab(KEY_ALL_ISSUES));
    }
    const _key =
      issueTypeId == KEY_BY_ME && isAdmin ? KEY_ONDC_ISSUES : KEY_ALL_ISSUES;
    if (isReturned) {
      issuesList(filtersPayload, 1, perPage, issueTypeId, _key);
    }
  };

  const changeIssuesTab = (tabType, isReturned = true) => {
    dispatch(updateIssueTab(tabType?.id));
    setFilterCount(0);
    let _tabType = [...issuesTypeTab];
    let _updatedTabs = _tabType?.map((item) => {
      if (item?.id == tabType?.id) {
        return { ...item, selected: true };
      } else {
        return { ...item, selected: false };
      }
    });
    const _issuesTab =
      issueType == KEY_BY_ME
        ? isAdmin
          ? _updatedTabs?.filter((item) => item.id == KEY_ONDC_ISSUES)
          : _updatedTabs?.filter(
              (item) => item.id != KEY_DIRECT_CUSTOMER_ISSUES
            )
        : _updatedTabs;
    setIssueTab(tabType?.id);
    setIssuesTypeTab(_issuesTab);

    if (isReturned) {
      issuesList(filtersPayload, 1, perPage, issueType, tabType?.id);
    }
  };

  const updateFilterDropdownOptions = (filterMetaData = {}, reset = false) => {
    if (reset) {
      setFilterCount(0);
    }
    const _filterInputs = filterInputs.map((input) => {
      if (input.type === "dropdown" || input.type === "async-dropdown") {
        return {
          ...input,
          options: filterMetaData[input?.fetchKey] || input.options || [],
          value: reset ? "" : input.value,
        };
      }
      return input;
    });
    setFilterInputs(_filterInputs);
  };

  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    setCurrentPage(1);
  };
  const handlePageChange = (pageNum) => {
    setCurrentPage(pageNum);
  };

  const closeOpenIssues = () => {
    setIssuesTypeTab([...issuesTypeTab]);
    dispatch(updateIssueType(issueType));
    dispatch(updateIssueTab(issueTab));
    setFiltersPayload(filtersPayloadData);
    setFilterCount(count);
    dispatch(closeOpenIssueTab(!isClosedOpen));
  };

  const isRaiseIssueDisable = useMemo(() => {
    if (isAdmin) {
      if (!tabPermission?.[KEY_ONDC_ISSUES + "_edit"]) {
        return "disable";
      }
    } else if (
      !tabPermission?.[KEY_ONDC_ISSUES] &&
      !tabPermission?.[KEY_PARTICIPANT_ISSUES]
    ) {
      return "disable";
    }

    return "";
  }, [tabPermission]);

  return (
    <div
      className={
        isAdmin
          ? "admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p"
          : " "
      }
    >
      <div className="container px-[0px] pt-[24px]">
        <div className="flex flex-wrap justify-between gap-[10px] xl:gap-1 mb-14p">
          <div className="font-bold text-xl text-colorLightBlack">Issues</div>
        </div>
        <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite w-full">
          <div id="panels" className="w-full">
            {issueTab ===
              issuesTypeTab?.find((item) => (item.key = issueTab))?.key && (
              <div
                className={`panel-2 tab-content ${
                  issueTab ===
                  issuesTypeTab?.find((item) => (item.key = issueTab))?.key
                    ? "active"
                    : ""
                }`}
              >
                {/* inner tab start */}
                <div className="relative flex flex-col lg:flex-row flex-wrap justify-between items-start gap-[8px] mb-1 lg:mb-24p">
                  <div className="flex overflow-x-auto overflow-y-hidden hide-scrollbar w-full lg:w-auto">
                    <nav className="tabs flex flex-auto gap-1 items-center relative lg:static shrink-0">
                      {raisedType?.map((item) => {
                        return (
                          <button
                            key={item.id}
                            id={item?.id ? item?.id : ""}
                            onClick={() => changeTab(item?.key, true)}
                            className={`${item.selected && "disable"} ${
                              issueType === item.key
                                ? "active text-colorLightBlack border-b border-colorLightBlack font-bold"
                                : "font-normal"
                            }  tab text-left relative text-colorDarkGrey py-10p hover:text-colorLightBlack focus:outline-none text-sm shrink-0`}
                          >
                            {item.name}
                          </button>
                        );
                      })}
                    </nav>
                  </div>
                  <div className="msg-search w-full md:w-auto md:ml-auto flex gap-[12px]">
                    <SubmitBtn
                      type="button"
                      name={`${isClosedOpen ? "Open" : "Closed"} Issues`}
                      className="button-outline w-full"
                      onClickFunc={closeOpenIssues}
                    />
                    <SubmitBtn
                      type="button"
                      name="Raise New Issue"
                      className={`lg:min-w-[160px] ${isRaiseIssueDisable}`}
                      onClickFunc={() =>
                        navigate(isAdmin ? "/admin/issue-form" : "/issue-form")
                      }
                    />
                  </div>
                </div>

                <div className="flex flex-wrap md:items-center gap-[8px] mb-1">
                  <div className="flex overflow-x-auto overflow-y-hidden hide-scrollbar w-full md:w-auto">
                    <div className="tabs flex flex-auto gap-[8px] items-center relative shrink-0">
                      {issuesTypeTab?.map((item) => {
                        if (
                          !tabPermission?.[item.id] &&
                          item.id !== KEY_ALL_ISSUES
                        ) {
                          return;
                        }
                        return (
                          <button
                            id={item?.id}
                            key={item?.id}
                            onClick={() =>
                              issuesTypeTab?.length == 1
                                ? () => {}
                                : changeIssuesTab(item, true)
                            }
                            className={`${
                              item?.selected
                                ? "active text-colorDarkBlue border-bgDarkBlue/[0.06] bg-bgDarkBlue/[0.06]"
                                : "text-colorDarkGrey border-colorGreyLight "
                            } 
                    tab text-center relative rounded-[8px] border  py-[13px] px-10p focus:outline-none text-xs font-bold shrink-0`}
                          >
                            {item.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-10p lg:w-auto w-full md:w-auto md:ml-auto">
                    <button
                      onClick={() => setShowPopup(true)}
                      className={`${
                        isEmpty(tableBody) && "disable"
                      } cursor-pointer text-[#00AEEF] mr-[16px] `}
                    >
                      <DownloadIcons className="block" color="#00AEEF" />
                      <span className="ml-[6px] text-[12px] font-bold">
                        Download
                      </span>
                    </button>

                    <div className="w-auto">
                      <SearchField
                        label="Search here... "
                        className="max-w-[100%] input-h-36"
                        debouncedQuery={search || ""}
                        setDebouncedQuery={() => {}}
                        type="issue"
                        isAdmin={isAdmin}
                        selectFilterSearchData={selectFilterSearchData}
                      />
                    </div>
                    <div
                      onClick={() => setFilterPopup(true)}
                      className="relative rounded-[4px] border border-colorDarkGrey/20 ml-12p min-w-[44px] flex justify-center md:justify-between items-center px-8p text-sm cursor-pointer h-36p"
                    >
                      <FilterIcon />
                      {(count || filterCount > 0) && (
                        <span className="absolute w-20p h-20p text-center right-[-5px] top-[-10px] rounded-full bg-bgDarkYellow text-colorWhite text-sm">
                          {count || filterCount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className={`panel-1 tab-content active`}>
                  {tableBody?.length > 0 ? (
                    <IssuesList
                      tableHead={tableHead}
                      tableBody={tableBody}
                      categoryId={issueTab}
                      paginationServer
                      paginationPerPage={perPage}
                      totalPages={totalPages}
                      onChangeRowsPerPage={handlePerRowsChange}
                      onChangePage={handlePageChange}
                      isClosedOpen={isClosedOpen}
                      isAdmin={isAdmin}
                      issueType={issueType}
                      issueTab={issueTab}
                      issuesListSortHandler={issuesListSortHandler}
                      conditionalRowStyles={[
                        {
                          when: (row) => row.mentioned_tag,
                          style: () => ({
                            backgroundColor: "#F5FCFE",
                          }),
                        },
                      ]}
                    />
                  ) : (
                    <span className="flex justify-center items-center">
                      No Record found.
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {filterPopup ? (
        <FilterPopup
          filterType={
            isAdmin ? "issueResolFiltSearchAdmin" : "issueResolFiltSearchNP"
          }
          search={debouncedQuery}
          closePopup={() => setFilterPopup(false)}
          inputs={filterInputs}
          setInputs={setFilterInputs}
          route="issues"
          isAdmin={isAdmin}
          depandentPopup={true}
          updateFilterDropdownOptions={(filterMetaData = {}, reset = false) =>
            updateFilterDropdownOptions(filterMetaData, reset)
          }
          url={isAdmin ? URLS?.ADMIN_FILTER_META : URLS.NP_FILTER_META}
          submitValues={(values, count) => {
            setFiltersPayload(values);
            setFilterCount(count);
          }}
          defaultPayloadForAPI={
            isAdmin && issueTab !== "all"
              ? {
                  issue_type_listing: issueType,
                  tab_type: issueTab,
                  slug: issueTab,
                }
              : {
                  issue_type_listing: issueType,
                  tab_type: issueTab,
                }
          }
        />
      ) : (
        ""
      )}

      {showPopup && (
        <DownloadCSV
          issueTab={issueTab}
          issueType={issueType}
          is_closed={isClosedOpen}
          className={descBody}
          setShowPopup={setShowPopup}
          url={isAdmin ? URLS?.ADMIN_DOWNLOAD_CSV : URLS.NP_DOWNLOAD_CSV}
        />
      )}
    </div>
  );
};

export default IssuesSection;
