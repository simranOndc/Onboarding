import moment from "moment/moment";
import { useContext, useEffect, useLayoutEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import FilterPopup from "../../../common/FilterPopup";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import { ToastMessages, ToastSucessMsg } from "../../../common/ToastMessages";
import BackArrowIcon from "../../../common/icons/BackArrowIcon";
import CloseIcon from "../../../common/icons/CloseIcon";
import DeleteIcon from "../../../common/icons/DeleteIcon";
import EditIconGrey from "../../../common/icons/EditIconGrey";
import MoreIcon from "../../../common/icons/MoreIcon";
import AddUser from "../../../common/popups/AddUser";
import UnmapUser from "../../../common/popups/ManageUserMapUnmap/UnmapUser";
import ToggleSidebar from "../../../common/showHide";
import SubmitBtn from "../../../common/submitBtn";
import TableCrud from "../../../common/tableCrud";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { onBoardingStatus } from "../../../redux/misc";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor, isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import TokenDetails from "../EnvirornmentAccess/EnvAccessRequest/InterestLevelRequest/TokenDetails";
import ViewEnvAccessRequest from "../EnvirornmentAccess/EnvAccessRequest/ViewEnvAccessRequest";
import AddConfigurationForm from "../Integration/AddConfigurationForm";
import LeftPanelCreatePlan from "./LeftPanelCreatePlan";
import ListBusinessCreatePlan from "./ListBusinessCreatePlan";
import MapService from "./MapService";
import { EditPopUpOpen, ServiceProviderBox, UserInput } from "./styled";
import { tailwindClass } from "./tailwindClasses";
import { inputsJSON } from "./utils";
// import MapUser from "./MapUser";
import CreateEnvAccessRequestPopup from "../../../common/CreateEnvAccessPopup";
import DropDownIcon from "../../../common/icons/DropDownIcon";
import PlusIcon from "../../../common/icons/PlusIcon";
import UnmapPopup from "../../../common/popups/unMapPopup";

const { regInfoWrap, title, reqBtn, viewAction, noBtn } = tailwindClass;

const SERVICE_UPDATE = "MAP_SERVICE";
const REGISTRY_UPDATE = "REGISTRY_INFO";

const IntegrationCreatePlan = () => {
  // Get permission from context to map service providers
  const permission =
    useContext(PermissionContext)?.accessPermissions?.[
      "manage-service-provider"
    ];
  // Check if the user has permission to map service providers
  const can_map_sp_permssion = +permission?.map_sp === 1 ? true : false;

  const dispatch = useDispatch();
  const { tableBtn } = tailwindClass;

  const [serviceList, setServiceList] = useState({});
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [tableHeaders, setTableHeaders] = useState([]);
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [searchKey, setSearchKey] = useState("");
  const [perPage, setPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState("");
  const [showAddConfig, setShowAddConfig] = useState(false);
  const [titleToast, setTitleToast] = useState(
    showAddConfig ? "Added successfully!" : ""
  );
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [itemData, setItemData] = useState({});
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterInputs, setFilterInputs] = useState(inputsJSON);
  const [filtersPayload, setFiltersPayload] = useState({});
  const [filterCount, setFilterCount] = useState(0);
  const [isDisabled, setIsDisabled] = useState(
    sessionStorage.getItem("integration-disable")
      ? JSON.parse(sessionStorage.getItem("integration-disable"))
      : false
  );

  const [currentRow, setCurrentRow] = useState();
  const [expandedListData, setExpandedListData] = useState({});
  const [expandedSelectedData, setExpandedSelectedData] = useState("");
  const [expandedSelectedIndex, setExpandedSelectedIndex] = useState("");
  const [serviceDropdownValue, setServiceDropdownValue] = useState("");
  const [userSearch, setUserSearch] = useState(false);
  const [addUser, setAddUser] = useState(false);
  const [spTypeOption, setSpTypeOption] = useState("");
  const [serviceProviderPopup, setServiceProviderPopup] = useState(false);
  const [tableWidth, setTableWidth] = useState();

  const [subTable, setSubTable] = useState("");
  const [innerTableDta, setInnerTableDta] = useState({});
  const [tableHead2, setTableHead2] = useState([]);
  const [tableBody2, setTableBody2] = useState([]);
  const [isTokenDetails, setIsTokenDetails] = useState(false);
  const [tokenData, setTokenData] = useState({});
  const [viewSandBoxPopup, setViewSandBoxPopup] = useState(false);
  const [selectEnvAccessData, setSelectEnvAccessData] = useState();
  const [selectedUserForMap, setSelectedUserForMap] = useState({
    user: {},
    vertical: {},
    selectedRow: {},
    activeChildIndex: null,
  });
  const [userData, setUserData] = useState([]);
  const [innerTable, setInnerTable] = useState({ header: [], list: [] });
  const [unmapUserPopUp, setUnmapUserPopUp] = useState(false);
  const [dropdownOptions, setDropdownOptions] = useState([]);
  const [userDataMaster, setUserDataMaster] = useState([]);

  const [envirornmentAccessPopup, setEnvirornmentAccessPopup] = useState(false);

  const navigate = useNavigate();

  // Access permissions and user status from context
  const accessPermissions =
    useContext(PermissionContext)?.accessPermissions?.["manage-interest"]?.[
      "submit-interest"
    ];
  const isAdd = +accessPermissions === 1 ? false : true;

  // Context to check if the user is suspended
  const isSuspended = useContext(PermissionContext)?.meData?.isSuspended;

  useEffect(() => {
    getFilterMeta();
  }, []);

  const getFilterMeta = async () => {
    const payload = {};
    const res = await apiCallPost(URLS.INTEGRATION_META, payload, true, false);
    if (res?.status === 200 && res?.data?.data) {
      updateFilterDropdownOptions(res.data.data);
    }
  };

  const updateFilterDropdownOptions = (filterMetaData = {}, reset = false) => {
    if (reset) {
      setFilterCount(0);
    }
    const _filterInputs = filterInputs.map((input) => {
      const obj = {
        ...input,
        value: reset ? "" : input.value,
      };
      if (input.type === "dropdown") {
        obj.options = filterMetaData[input?.fetchKey] || [];
      }
      return obj;
    });
    setFilterInputs(_filterInputs);
  };

  // Effect to dynamically adjust table width
  useEffect(() => {
    const tableWidthX = document.querySelector(".crud_tbale")?.clientWidth;
    if (tableWidthX) {
      setTableWidth(tableWidthX);
    }
  }, [tableWidth]);

  // Update expanded list and type dropdown on selected data change
  useEffect(() => {
    if (expandedSelectedData?.organisation_interest_id) {
      if (subTable === SERVICE_UPDATE) {
        getExpandedList(expandedSelectedData?.organisation_interest_id);
        getTypeDropdownInSearch(expandedSelectedData);
      } else {
        getExpandedRegInfo(expandedSelectedData);
      }
    }
  }, [expandedSelectedData?.organisation_interest_id]);

  // Fetch type dropdown options based on selected item
  const getTypeDropdownInSearch = async (item) => {
    if (item) {
      const payload = {
        configuration_id: item?.configuration_id,
      };
      const response = await apiCallPost(
        URLS.NP_SERVICE_PROVIDER,
        payload,
        true
      );
      if (response?.data?.status === "success") {
        setSpTypeOption(response.data.data);
      }
    }
  };

  // Function to pass value from child to parent component
  const setChildToParentValue = (value) => {
    setAddUser(value);
  };

  // Function to get the list data from the API
  const getListData = async (
    page = 1,
    perPage = 10,
    expandRow = false,
    prevExpandRow,
    prevExpandData
  ) => {
    let payload = {
      is_journey_page: 1,
      status: isDisabled ? [0] : [0, 1],
      search: searchKey,
      page_number: page,
      page_size: perPage,
      filters: filtersPayload,
    };

    const response = await apiCallPost(
      URLS.GET_SUBMIT_INTEREST_LIST,
      payload,
      true
    );
    const data = response?.data?.data;
    if (response?.data?.status === "success") {
      setTableHeaders(data?.header);
      setTableBody(data?.list);
      setTotalPages(data?.totalRecords);
      if (expandRow) {
        setTimeout(() => {
          openExpandData(prevExpandData, prevExpandRow);
        }, 100);
      }
    }
  };

  // Effect to dispatch onboarding status on component mount
  useLayoutEffect(() => {
    dispatch(onBoardingStatus(""));
  }, []);

  // Effect to fetch list data when the search key changes
  useEffect(() => {
    getListData();
  }, [searchKey, filtersPayload, isDisabled]);

  // Function to handle different actions (create, comply, edit, view)
  const handleActions = async (item, index) => {
    const organisation_id = tableBody[index]?.organisation_interest_id;
    const configurationId = tableBody[index]?.configuration_id;

    if (item === "create") {
      const response = await apiCallPost(
        URLS.PLAN_CREATE,
        { organisation_interest_id: organisation_id },
        true
      );
      if (response?.data?.status === "success") {
        // navigate(
        //   `/integration-journey-create-plan?interest=${organisation_id}`
        // );
        navigate(
          `/integration-journey-comply?interest=${organisation_id}&configId=${configurationId}`
        );
        setIsSuccess(true);
        setShowMsg("Created");
      }
    } else if (item === "comply") {
      navigate(
        `/integration-journey-comply?interest=${organisation_id}&configId=${configurationId}`
      );
    } else if (item === "edit_plan") {
      navigate(
        `/integration-journey-comply?interest=${organisation_id}&configId=${configurationId}`
      );
    } else if (item === "view") {
      navigate(
        `/integration-journey-comply?interest=${organisation_id}&configId=${configurationId}`
      );
    }
  };

  const disableConfig = async (item) => {
    setIsMoreItem(false);
    const msgData = `Are you sure you want to ${
      item?.status ? "disable" : "enable"
    } this Configuration?`;
    const title = item?.status ? "Disable" : "Enable";
    const yesBtn = `Yes, ${item?.status ? "disable" : "enable"}`;
    ToastMessages(msgData, false, title, "No", yesBtn).then(async (status) => {
      if (status === true) {
        let payload = {
          organisation_interest_id: item?.organisation_interest_id,
          status: item?.status ? 0 : 1,
        };

        const response = await apiCallPost(
          URLS.INTEGRATION_STATUS_UPDATE,
          payload,
          true
        );
        const data = response?.data?.data;
        if (data) {
          getListData();
          handleMoreItem();
          setIsSuccess(true);
          const msg = `Your configuration has been ${
            item?.status ? "disabled" : "enabled"
          } successfully.`;
          setShowMsg(msg);
          setTitleToast("");
          document.body.classList.remove("overflow-hidden");
        }
      }
    });
  };

  // Effect to update table headers and actions when data changes
  useEffect(() => {
    if (tableHeaders) {
      const column = [];
      let tableList = [...tableBody];
      if (tableList) {
        setTableBody(tableList);
      }
      tableHeaders?.forEach((item) => {
        let obj = {
          name: item.title,
          selector: (data) => data[item.key],
          cell: (data) =>
            item.key !== "created_at" &&
            item.key !== "onboarding_stage_text" ? (
              data[item.key]
            ) : item.key === "onboarding_stage_text" ? (
              <p className={getStagingColor(data[item.key])}>
                {data[item.key]}
              </p>
            ) : (
              moment(data[item.key]).format("DD/MM/YYYY")
            ),
          sortable: true,
        };
        column.push(obj);
      });

      column.push({
        name: "Action",
        selector: (item, index) => (
          <div className="flex justify-center items-center">
            {item?.actions?.can_create_plan && (
              <span
                onClick={() => handleActions("create", index)}
                className={tableBtn}
              >
                Start Now
              </span>
            )}
            {item?.actions?.can_comply && (
              <span
                onClick={() => handleActions("comply", index)}
                className={tableBtn}
              >
                Proceed
              </span>
            )}
            {item?.actions?.can_view && (
              <span
                onClick={() => handleActions("view", index)}
                className={tableBtn}
              >
                View
              </span>
            )}
            {item?.actions?.can_view_plan_summary && (
              <span
                onClick={() => handleActions("edit_plan", index)}
                className={tableBtn}
              >
                Create Plan
              </span>
            )}
            {item?.actions?.can_enable_configuration && (
              <span onClick={() => disableConfig(item)} className={tableBtn}>
                Enable
              </span>
            )}

            {(item?.actions?.can_comply ||
              item?.actions?.can_create_plan ||
              item?.actions?.can_view ||
              item?.actions?.can_enable_configuration) && (
              <span
                className={`cursor-pointer ml-4p ${
                  !(
                    item?.actions?.can_edit_user ||
                    item?.actions?.can_edit_service_provider ||
                    item?.actions?.can_update_registry ||
                    item?.actions?.can_disable_configuration ||
                    item?.actions?.can_enable_configuration
                  ) && "disable"
                }`}
                onClick={(e) => handleMoreItem(e, item, index)}
              >
                {/* <span className={item?.status ? "" : "ml-[140px]"}> */}
                <span>
                  <MoreIcon />
                </span>
              </span>
            )}
          </div>
        ),
      });
      setTableHead(column);
    }
  }, [tableHeaders, isMoreItem, itemData, expandedSelectedData]);

  const getDimension = (e) => {
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
  };
  const handleMoreItem = (e, item, index) => {
    setExpandedSelectedIndex();
    setExpandedSelectedData({});
    setExpandedListData({});
    setExpandedSelectedIndex(index);
    setItemData(item);
    setIsMoreItem(!isMoreItem);
    getDimension(e);
    document.body.classList.toggle("overflow-hidden");
  };

  // Function to open and expand row data based on index and item
  const openExpandData = async (item = {}, index) => {
    setSubTable(SERVICE_UPDATE);
    setCurrentRow(item);
    setServiceDropdownValue("");
    setExpandedSelectedData(item);
    setIsMoreItem(false);
    let getTab = document.getElementById(
      `row-${index !== undefined ? index : expandedSelectedIndex}`
    );

    let getButton = getTab.children[0].children[0];
    getButton.click();
    document.body.classList.remove("overflow-hidden");
    if (index !== undefined) {
      setExpandedSelectedIndex(index);
      setExpandedSelectedData(item);
    } else {
      setExpandedSelectedIndex();
      setExpandedSelectedData({});
      setExpandedListData({});
    }
    window.scrollBy(0, -10);
  };

  useEffect(() => {
    tableRenderService(serviceList);
  }, [serviceList, isMoreItem, itemData, expandedSelectedData]);

  const tableRenderService = (dataSet) => {
    let updatedList = {};
    const column = [];
    let tableHeads = dataSet?.header || [];
    let tableList = dataSet?.list?.map((data) => {
      if (data.updated_at) {
        return {
          ...data,
          updated_at: moment(data.updated_at).format("DD/MM/YYYY"),
        };
      }
      return data;
    });
    // if (tableHeads[0]?.key !== "#") {
    tableHeads.unshift({ title: "#", key: "#" });
    // }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) =>
          item.key == "#" ? index + 1 : data[item.key],
        cell: (data, index) => contentRender(item, data, index),
        sortable:
          item.key === "status_text" || item.key == "onboarding_stage"
            ? true
            : false,
      };
      column.push(obj);
    });

    // Add unmap button if unmapping is allowed
    // if (tableList?.find((x) => x.can_unmap_service_provider)) {
    column.push({
      name: "Action",
      selector: (item) => (
        <button
          className={` text-xs font-bold text-colorDarkBlue px-1 
            ${!itemData.can_unmap_service_provider && " disable"}
          `}
          onClick={() => openUnMapPopup(item)}
        >
          Unmap
        </button>
      ),
    });
    // }
    updatedList = {
      tableHead: column,
      tableBody: tableList,
    };
    setExpandedListData(updatedList);
  };

  // Function to get expanded list data by ID
  const getExpandedList = async (id) => {
    const payload = {
      organisation_interest_id: id,
    };
    // API call to get expanded list of service providers
    const response = await apiCallPost(
      URLS.SERVICE_PROVIDER_INTEREST_SP_LIST,
      payload,
      true
    );
    if (response?.data?.status === "success") {
      const listing = response.data.data;
      setServiceList(listing);
      tableRenderService(listing);
    }
  };

  // Function to handle unmap confirmation popup
  const openUnMapPopup = (item) => {
    ToastMessages(
      `Are you sure you want to Unmap ${item?.sp_organisation_name} from this interest?`,
      "",
      "Unmap"
    ).then((status) => {
      if (status === true) {
        unmapAPI(item);
      }
    });
  };

  // Function to call API and unmap a service provider
  const unmapAPI = async (item) => {
    const payload = {
      organisation_interest_sp_id: item.organisation_interest_sp_id,
    };
    const response = await apiCallPost(
      URLS.SERVICE_PROVIDER_UNMAP_USER,
      payload,
      true
    );
    if (response?.data?.status === "success") {
      resetExpand();
      setIsSuccess(true);
      setShowMsg(response?.data?.data?.message);
    }
  };

  // Toggle service provider popup and fetch global service provider list
  const mapServiceProviderPop = () => {
    setServiceProviderPopup(!serviceProviderPopup);
  };

  // Function to render the content in each cell of the table
  const contentRender = (item, data, index) => {
    if (item.key == "status_text" || item.key == "onboarding_stage") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.title == "#") {
      return index + 1;
    } else {
      return data[item.key];
    }
  };

  // Reset expanded row after unmapping
  const resetExpand = () => {
    const prevExpandRow = expandedSelectedIndex;
    const prevExpandData = expandedSelectedData;
    setCurrentRow("");
    setExpandedListData({});
    setExpandedSelectedData("");
    setExpandedSelectedIndex();
    getListData(1, perPage, "expandrow", prevExpandRow, prevExpandData);
    window.scrollBy(0, -10);
    // setCoorY(0);
    // setCoorX(0);
  };

  // Component to render the expanded view for a row
  const ExpandedComponent = () => {
    return (
      <div className="flex flex-col">
        <div className="text-sm px-1 py-14p font-bold flex justify-between items-center">
          Mapped TSP List
          <span onClick={() => openExpandData()} className="cursor-pointer">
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
          <span className="w-full h-full fixed top-0 left-0 z-[10] bg-black/60"></span>
        )}
        <div className="mx-1 flex items-center mb-[10px]">
          <div className="relative h-3 z-10 w-18">
            <DropdownInput
              title="TSP Type"
              placeholder="TSP Type"
              options={spTypeOption?.spTypes}
              onChange={(e) => setServiceDropdownValue(e)}
              value={serviceDropdownValue}
              className="mb-0"
              required={true}
              validateSelf={true}
              errorMessage="Please select TSP Type"
            />
            {addUser && (
              <AddUser setChildToParentValue={setChildToParentValue} />
            )}
          </div>
          <div
            className={`${
              (!serviceDropdownValue ||
                !expandedSelectedData?.can_map_service_provider) &&
              "disable"
            } border border-colorDarkBlue rounded text-sm font-bold ml-12p text-colorDarkBlue w-10 text-center h-2 leading-28p cursor-pointer`}
            onClick={() => mapServiceProviderPop()}
          >
            Search & Map TSP
          </div>
        </div>
        {expandedListData.tableBody?.length > 0 ? (
          <ServiceProviderBox tableWidth={tableWidth}>
            <TableCrud
              tHead={expandedListData.tableHead}
              tBody={expandedListData.tableBody}
              pagination={false}
              className="serviceProviderList spList4 mt-24p border border-colorGreyLight rounded-lg"
            />
          </ServiceProviderBox>
        ) : (
          <div className="text-center py-4">
            <div className="font-bold text-base text-colorDarkBlack">
              No Map Technology Service Provider (TSP) Mapped!
            </div>
            <p className="text-sm text-colorGrey mt-4p">
              Select TSP Type and click on ‘Search & Map TSP’ above to view the
              listing.
            </p>
          </div>
        )}
      </div>
    );
  };

  // Function to handle expanding or collapsing data rows in the table
  const openRegInfo = async (item, index = expandedSelectedIndex) => {
    setSubTable(REGISTRY_UPDATE);
    setCurrentRow(item);
    setExpandedSelectedData(item);
    setIsMoreItem(false);
    let getTab = document.getElementById(
      `row-${index !== undefined ? index : expandedSelectedIndex}`
    );

    let getButton = getTab.children[0].children[0];
    getButton.click();
    document.body.classList.remove("overflow-hidden");
    if (index !== undefined) {
      setExpandedSelectedIndex(index);
      setExpandedSelectedData(item);
    } else {
      setExpandedSelectedIndex();
      setExpandedSelectedData({});
      setExpandedListData({});
    }
  };

  // Function to fetch expanded list data from the API
  const getExpandedRegInfo = async (data) => {
    const payload = {
      stage_id: 2,
      role_id: data?.role_id,
      transaction_type_id: data?.transaction_type_id,
      category_id: data?.category_id,
      api_version_id: data?.api_version_id,
    };
    const response = await apiCallPost(
      URLS.GET_ENVIRONMENT_ACCESS_LIST,
      payload,
      true
    );
    if (response?.data?.status === "success") {
      setInnerTableDta(response?.data?.data);
      tableRendrer2(response?.data?.data);
    }
  };

  // Effect to render the expanded table when inner table data changes
  useEffect(() => {
    tableRendrer2(innerTableDta);
  }, [innerTableDta, subTable, itemData, isMoreItem, expandedSelectedIndex]);

  // Function to render the expanded table
  const tableRendrer2 = (dataSet) => {
    const column = [];
    let tableHeads2 = dataSet?.header ? dataSet?.header : [];
    let tableList2 = dataSet?.list;
    if (tableList2) {
      setTableBody2(
        tableList2?.map((data) => {
          if (data.created_at) {
            return {
              ...data,
              created_at: moment(data.created_at).format("DD/MM/YYYY"),
            };
          }
          return data;
        })
      );
    }

    tableHeads2.unshift({ title: "#", key: "#" });

    tableHeads2?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) =>
          item.key == "#" ? index + 1 : data[item.key],
        cell: (data, index) => contentRender(item, data, index),
        sortable: item.key === "status_text" ? true : false,
      };
      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (item) => (
        <div className={noBtn}>
          {item?.showTokenButton && (
            <div className="mr-[6px] md:mr-[20px] ml-[-60px]">
              <SubmitBtn
                type="submit"
                className={`h-[32px] !text-[14px] !leading-[20px] !px-[3px] !md:px-[7px]`}
                name="Get N.O. Token"
                onClickFunc={() => getTokenDetails(item)}
              />
            </div>
          )}
          <div onClick={() => viewSandboxRequest(item)} className={viewAction}>
            View
          </div>
        </div>
      ),
    });

    setTableHead2(column);
  };

  // Function to toggle the sandbox request popup
  const viewSandboxRequest = (data) => {
    setViewSandBoxPopup(!viewSandBoxPopup);
    setSelectEnvAccessData(data);
  };

  // Function to fetch Token Details data from the API
  const getTokenDetails = async (item) => {
    const payload = {
      subscriber_id: item.subscriber_id,
      role_name: item.role_name,
      env: item.stage_id == 2 ? "preprod" : "prod",
    };
    const response = await apiCallPost(URLS.GET_NO_TOKEN, payload, true);
    if (response?.data?.status === "success") {
      getExpandedRegInfo(itemData);
      setTokenData(response?.data?.data);
      setIsTokenDetails(true);
    }
  };

  // Component for the expanded row content
  const ExpandedComponentRegInfo = () => {
    return (
      <div className={regInfoWrap}>
        <div className={title}>
          List of Requests
          <div>
            <button
              onClick={() => setEnvirornmentAccessPopup(true)}
              className={`${reqBtn} ${
                innerTableDta?.isBetaProdDisable &&
                innerTableDta?.isPreProdDisable
                  ? "disable border border-colorDarkGrey rounded py-6p px-12p text-sm text-colorDarkGrey"
                  : ""
              }`}
              disabled={
                innerTableDta?.isBetaProdDisable &&
                innerTableDta?.isPreProdDisable
              }
            >
              {"Raise request"}
            </button>
            <span onClick={() => openRegInfo()} className="">
              <CloseIcon className="ml-24p cursor-pointer" />
            </span>
          </div>
        </div>
        <ServiceProviderBox tableWidth={tableWidth}>
          <TableCrud
            tHead={tableHead2}
            tBody={tableBody2}
            pagination={false}
            className="serviceProviderList spList4 mt-24p border border-colorGreyLight rounded-lg"
          />
        </ServiceProviderBox>
      </div>
    );
  };

  // Fetch users and modified data on component mount
  useEffect(() => {
    if (!isEmpty(selectedUserForMap?.selectedRow)) {
      getUsers();
      getModifiedData();
    }
  }, [selectedUserForMap?.selectedRow]);

  // Fetch modified data
  const getModifiedData = async () => {
    const res = await apiCallPost(URLS.GET_MODIFIED_IDS, {}, true);
    if (res?.status === 200 && res?.data?.data) {
      setDropdownOptions(res?.data?.data?.vertical);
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

  // Handle opening and closing of mapping interface
  const openHandler = async (item, index) => {
    setIsMoreItem(false);
    document
      .querySelector(".crud_tbale > div")
      .classList.toggle("overflow-hidden");
    const getTab = document.getElementById(
      `row-${index !== undefined ? index : selectedUserForMap.activeChildIndex}`
    );
    let getButton = getTab.children[0].children[0];
    getButton.click();
    document.body.classList.remove("overflow-hidden");
    setSubTable("");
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

  // Access permissions for managing users
  const accessPermissionsUser =
    useContext(PermissionContext)?.accessPermissions?.["manage-user"]?.mapUser;
  const isMapUser = +accessPermissionsUser === 1 ? false : true;

  // const [addUser, setAddUser] = useState(false);
  const [showUnmapPopup, setshowUnmapPopup] = useState(false);
  // const [userSearch, setUserSearch] = useState(false);
  const [userName, setUserName] = useState("");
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
    setUserData(searchedData);
  };

  // Function to render the expanded component with detailed information and responses
  const ExpandedComponentUser = () => {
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
  };

  // Function to handle the opening/closing of the popup
  const handleEnvAccessPopUp = () => {
    setEnvirornmentAccessPopup(!envirornmentAccessPopup);
  };

  // Rendering the component based on suspension status
  return isSuspended ? (
    <div className="text-center flex justify-center items-center flex-wrap h-[75vh] py-[60px text-sm">
      <div className="text-[#000] text-md font-bold">
        You do not have permission to access this page at the moment. For any
        assistance, please navigate to Help & Support and reach out to us.
      </div>
    </div>
  ) : (
    <>
      <ToggleSidebar />
      <div className="body-bg-gray pb-2 pt-24p">
        <div className="container">
          <div className="flex flex-wrap justify-between gap-[10px] xl:gap-1">
            <div className="font-bold text-xl text-colorLightBlack">
              <span
                onClick={() => navigate(-1)}
                className="cursor-pointer w-24p h-24p inline-block bg-light bg-colorGreyLight mr-12p text-center leading-18p rounded"
              >
                <BackArrowIcon />
              </span>
              Manage your ONDC Business Profiles
            </div>
            {/* <div className="overflow-x-auto overflow-y-hidden hide-scrollbar">
              <SubmitBtn
                onClickFunc={() => setShowAddConfig(true)}
                className="button-outline"
                name="Add New Business Profile"
              />
            </div> */}
          </div>

          <div className="lg:flex lg:items-start mt-1">
            <LeftPanelCreatePlan />
            <ListBusinessCreatePlan
              setShowAddConfig={setShowAddConfig}
              tableHead={tableHead}
              tableBody={tableBody}
              setSearchKey={setSearchKey}
              getListData={getListData}
              perPage={perPage}
              setPerPage={setPerPage}
              totalPages={totalPages}
              setFilterPopup={() => setFilterPopup(!filterPopup)}
              filterCount={filterCount}
              setIsDisabled={(e) => {
                setIsDisabled(e);
                sessionStorage.setItem("integration-disable", e);
              }}
              isDisabled={isDisabled}
              expandableRowsComponent={
                subTable == SERVICE_UPDATE
                  ? ExpandedComponent
                  : subTable == REGISTRY_UPDATE
                  ? ExpandedComponentRegInfo
                  : ExpandedComponentUser
              }
              expandableRowExpanded={(row) => row === currentRow}
            />
          </div>
        </div>
      </div>
      {showAddConfig && (
        <AddConfigurationForm
          setIsSuccess={setIsSuccess}
          setShowMsg={setShowMsg}
          showAddConfig={showAddConfig}
          setShowAddConfig={setShowAddConfig}
          getListData={getListData}
        />
      )}
      {serviceProviderPopup && (
        <span className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></span>
      )}
      {serviceProviderPopup && (
        <MapService
          userSearch={userSearch}
          setUserSearch={setUserSearch}
          spTypeOption={spTypeOption}
          setServiceDropdownValue={setServiceDropdownValue}
          serviceDropdownValue={serviceDropdownValue}
          expandedSelectedData={expandedSelectedData}
          resetExpand={resetExpand}
          setIsSuccess={setIsSuccess}
          setShowMsg={setShowMsg}
          serviceProviderPopup={serviceProviderPopup}
          setServiceProviderPopup={setServiceProviderPopup}
          can_map_sp_permssion={can_map_sp_permssion}
        />
      )}
      {isMoreItem && !isAdd && (
        <>
          <span
            onClick={() => {
              setIsMoreItem(!isMoreItem);
              document.body.classList.remove("overflow-hidden");
            }}
            className="fixed w-full h-full bg-[transparent] top-0 left-0 z-[999]"
          ></span>

          <EditPopUpOpen
            innerWidth={window.innerWidth}
            coorX={coorX}
            coorY={coorY}
            className="moreItemsTooltip rounded-[20px] p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite whitespace-nowrap z-[9999] w-[144px] right-40p"
          >
            {itemData?.actions?.can_edit_user && (
              <div
                onClick={() => openHandler(itemData, expandedSelectedIndex)}
                className="px-12p py-14p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
              >
                <span className="mr-8p">
                  <EditIconGrey />
                </span>{" "}
                Edit User Details
              </div>
            )}
            {itemData?.actions?.can_edit_service_provider && (
              <div
                onClick={() => openExpandData(itemData, expandedSelectedIndex)}
                className="px-12p py-14p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
              >
                <span className="mr-8p">
                  <EditIconGrey />
                </span>{" "}
                Edit TSP
              </div>
            )}
            {itemData?.actions?.can_update_registry &&
              itemData?.onboarding_stage > 1 && (
                <div
                  onClick={() => openRegInfo(itemData, expandedSelectedIndex)}
                  className="px-12p py-14p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                >
                  <span className="mr-8p">
                    <EditIconGrey />
                  </span>{" "}
                  Update Registry Information
                </div>
              )}
            {(itemData?.actions?.can_disable_configuration ||
              itemData?.actions?.can_enable_configuration) && (
              <div
                onClick={() => disableConfig(itemData)}
                className="px-12p py-14p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
              >
                <div>
                  <span className="mr-8p">
                    {itemData?.status ? <DeleteIcon /> : <EditIconGrey />}
                  </span>{" "}
                  {itemData?.status ? "Disable" : "Enable"}
                </div>
              </div>
            )}
          </EditPopUpOpen>
        </>
      )}
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
          titleToast={titleToast}
          time={10000}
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
      {viewSandBoxPopup && (
        <ViewEnvAccessRequest
          selectedTabId={"2"}
          selectEnvAccessData={selectEnvAccessData}
          viewSandboxRequest={viewSandboxRequest}
        />
      )}
      {isTokenDetails && (
        <TokenDetails setShowViewPopUp={setIsTokenDetails} data={tokenData} />
      )}

      {/* unmap user conditioal popup */}
      {unmapUserPopUp && (
        <>
          <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
          <UnmapUser setUnmapUserPopUp={setUnmapUserPopUp} />
        </>
      )}

      {envirornmentAccessPopup && (
        <CreateEnvAccessRequestPopup
          selectedTabId={2}
          getEnvAccessList={getListData}
          handleAccessRequest={() => {}}
          setEnvirornmentAccessPopup={handleEnvAccessPopUp}
          interestLevelData={itemData}
        />
      )}
    </>
  );
};

export default IntegrationCreatePlan;
