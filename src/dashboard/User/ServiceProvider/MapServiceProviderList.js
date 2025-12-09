import moment from "moment";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import SearchField from "../../../common/FormsFields/SearchField";
import { ToastMessages, ToastSucessMsg } from "../../../common/ToastMessages";
import CloseIcon from "../../../common/icons/CloseIcon";
import AddUser from "../../../common/popups/AddUser";
import SubmitBtn from "../../../common/submitBtn";
import TableCrud from "../../../common/tableCrud";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor, isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import { ServiceProviderBox } from "./styled";

const MapServiceProviderList = () => {
  // Get permission from context to map service providers
  const permission =
    useContext(PermissionContext)?.accessPermissions?.[
      "manage-service-provider"
    ];
  // Check if the user has permission to map service providers
  const can_map_sp_permssion = +permission?.map_sp === 1 ? true : false;
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [perPage, setPerPage] = useState(20);
  const [totalPages, setTotalPages] = useState("");
  const [userSearch, setUserSearch] = useState(false);
  const [addUser, setAddUser] = useState(false);
  const [serviceProviderPopup, setServiceProviderPopup] = useState(false);
  const [searchKey, setSearchKey] = useState();
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [globalServiceListing, setGlobalServiceListing] = useState({});
  const [currentRow, setCurrentRow] = useState();
  const [expandedListData, setExpandedListData] = useState({});
  const [expandedSelectedData, setExpandedSelectedData] = useState("");
  const [expandedSelectedIndex, setExpandedSelectedIndex] = useState("");
  const [serviceDropdownValue, setServiceDropdownValue] = useState("");
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [tableWidth, setTableWidth] = useState();
  const [spTypeOption, setSpTypeOption] = useState("");

  // Effect to dynamically adjust table width
  useEffect(() => {
    const tableWidthX = document.querySelector(".crud_tbale")?.clientWidth;
    if (tableWidthX) {
      setTableWidth(tableWidthX);
    }
  }, [tableWidth]);

  // Fetch initial data for table
  useEffect(() => {
    getData();
  }, []);

  // Update expanded list and type dropdown on selected data change
  useEffect(() => {
    if (expandedSelectedData?.organisation_interest_id) {
      getExpandedList(expandedSelectedData?.organisation_interest_id);
      getTypeDropdownInSearch(expandedSelectedData);
    }
  }, [expandedSelectedData?.organisation_interest_id, expandedSelectedIndex]);

  // Fetch global service provider list when serviceDropdownValue or popup state changes
  useEffect(() => {
    if (serviceDropdownValue?.value && serviceProviderPopup) {
      getGlobalServiceList();
    }
  }, [serviceDropdownValue?.value]);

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

  // Fetch global service provider list with optional search term
  const getGlobalServiceList = async (searchSpName) => {
    let payload = {};

    if (serviceDropdownValue?.value) {
      payload = {
        sp_type: serviceDropdownValue?.value || "",
        search: searchSpName || "",
      };
    } else {
      payload = {
        role_configuration_id: spTypeOption?.spTypes[0]?.role_configuration_id,
        search: searchSpName || "",
      };
    }

    const response = await apiCallPost(
      URLS.SERVICE_PROVIDER_GLOBAL_LIST,
      payload,
      true
    );
    if (response?.data?.status === "success") {
      const listing = response.data.data;
      const column = [];
      let tableHeads = listing.header;
      let tableList = listing.list;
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
      column.push({
        name: "Actions",
        selector: (item) => (
          <button
            className={`text-xs font-bold text-colorDarkBlue px-1 ${
              !can_map_sp_permssion && "disable"
            }`}
            onClick={() => mapUser(item)}
          >
            Map
          </button>
        ),
      });
      setGlobalServiceListing({
        tableHead: column,
        tableBody: tableList,
      });
    }
  };

  // Function to map a user to a service provider
  const mapUser = async (item) => {
    const payload = {
      organisation_interest_id: expandedSelectedData?.organisation_interest_id,
      organisation_role_id: item.organisation_role_id,
    };
    const response = await apiCallPost(
      URLS.SERVICE_PROVIDER_MAP_USER,
      payload,
      true
    );
    if (response?.data?.status === "success") {
      setServiceProviderPopup(false);
      resetExpand();
      setIsSuccess(true);
      setShowMsg(response?.data?.data?.message);

      document.body.classList.remove("overflow-hidden");
    }
    document.querySelector(".userList")?.classList?.toggle("overflow-hidden");
  };

  // Reset expanded row after unmapping
  const resetExpand = () => {
    const prevExpandRow = expandedSelectedIndex;
    const prevExpandData = expandedSelectedData;
    setCurrentRow("");
    setExpandedListData({});
    setExpandedSelectedData("");
    setExpandedSelectedIndex();
    getData(1, perPage, "expandrow", prevExpandRow, prevExpandData);
  };

  // Toggle service provider popup and fetch global service provider list
  const mapServiceProviderPop = () => {
    setServiceProviderPopup(!serviceProviderPopup);
    if (!serviceProviderPopup) {
      document.body.classList.add("overflow-hidden");
      getGlobalServiceList();
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  // Close popup
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setServiceProviderPopup(false);
  };

  // Fetch autocomplete options when searchKey changes
  useEffect(() => {
    getGlobalServiceList(searchKey);
  }, [searchKey]);

  // Fetch autocomplete options when searchKey changes
  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = {};
      if (!isEmpty(debouncedQuery)) {
        payload.search = debouncedQuery;
      }
      const res = await apiCallPost(
        URLS.SERVICE_PROVIDER_GLOBAL_LIST,
        payload,
        true,
        false
      );
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.list?.map((item) => {
          let obj = {
            searchX: item.organisation_name,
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

  // Render service provider mapping popup
  const mapServiceProvider = () => {
    return (
      <div
        className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[999] flex flex-wrap items-center"
        style={{ background: "rgba(0, 0, 0, 0.5)" }}
      >
        <div className="rounded-[20px] top-0 transform-none relative max-w-[92%] lg:max-w-[980px] w-[100%] ml-auto mr-auto flex items-center h-[calc(100%-32px)]">
          <div className="shadow-lightGrey bg-colorWhite  max-h-full relative flex flex-col w-full outline-0 rounded-lg">
            <div className="flex gap-y-12p relative flex-wrap justify-between py-24p border border-t-0 border-x-0 border-colorGrey/[0.12] pb-8p mt-0 mx-24p mb-24p">
              <div className="font-bold text-xl text-colorLightBlack">
                Map Service Provider
              </div>
              <div className="flex flex-wrap items-center gap-12p w-full lg:w-auto mr-40p">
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
                <div className="flex w-full md:w-auto min-w-[240px]">
                  <div className="relative z-10 w-full lg:w-18">
                    <DropdownInput
                      title="Type"
                      placeholder="Type"
                      options={spTypeOption?.spTypes}
                      onChange={(e) => setServiceDropdownValue(e)}
                      value={serviceDropdownValue}
                      className="mb-0"
                    />
                    {addUser && (
                      <AddUser setChildToParentValue={setChildToParentValue} />
                    )}
                  </div>
                </div>
                <div className="w-full md:w-auto">
                  <SearchField
                    label="Search via SPs name... "
                    setSearchKey={setSearchKey}
                    debouncedQuery={debouncedQuery}
                    setDebouncedQuery={setDebouncedQuery}
                    autoCompleteOptions={autoCompleteOptions}
                  />
                </div>
                <div
                  className="cursor-pointer absolute right-0 top-20p"
                  onClick={handleClosePopup}
                >
                  <CloseIcon />
                </div>
              </div>
            </div>
            <div className="mapServiceProviderRender border border-colorGreyLight m-24p mt-0 rounded-tl-md rounded-tr-md overflow-y-auto flex-auto">
              <TableCrud
                tHead={globalServiceListing.tableHead}
                tBody={globalServiceListing.tableBody}
                expandableRows
                className="serviceProviderList spList1 border1 border-colorGreyLight1 rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Function to render the content in each cell of the table
  const contentRender = (item, data, index) => {
    if (item.key == "status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.title == "#") {
      return index + 1;
    } else {
      return data[item.key];
    }
  };

  // Function to fetch data asynchronously based on pagination, row expansion, and previous expanded row/data
  const getData = async (
    page = 1,
    perPage = 20,
    expandRow = false,
    prevExpandRow,
    prevExpandData
  ) => {
    let payload = { page_number: page, page_size: perPage };

    // If the response is successful, proceed to process the data
    const response = await apiCallPost(
      URLS.SERVICE_PROVIDER_INTEREST_LIST,
      payload,
      true
    );
    // If the response is successful, proceed to process the data
    if (response?.data?.status === "success") {
      setTotalPages(response?.data?.data?.totalRecords);
      const listing = response.data.data;
      const column = [];
      let tableHeads = listing.header;
      let tableList = listing.list;
      if (tableList) {
        setTableBody(tableList);
      }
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
      column.push({
        name: "Action",
        selector: (item, index) => (
          <div onClick={() => item.can_map && openExpandData(item, index)}>
            {item.sp_count ? (
              <Link
                className={`${
                  !item.can_map && "disable"
                } relative border-2 border-colorDarkBlue text-center rounded-lg block w-auto md:w-180p h-auto md:h-32p text-colorDarkBlue text-sm font-bold p-4p`}
              >
                Edit Mapped SP
              </Link>
            ) : (
              <Link
                className={`${
                  !item.can_map && "disable"
                } relative border-2 border-colorDarkBlue text-center rounded-lg block w-100p md:w-180p h-auto md:h-32p text-colorDarkBlue text-sm font-bold p-4p before:w-8p before:h-8p before:bg-[#F29C49] before:absolute before:rounded-xl before:left-10p lg:before:left-40p before:top-10p`}
              >
                Map SP
              </Link>
            )}
          </div>
        ),
      });
      setTableHead(column);
      if (expandRow) {
        setTimeout(() => {
          openExpandData(prevExpandData, prevExpandRow);
        }, 100);
      }
    }
  };

  // Function to open and expand row data based on index and item
  const openExpandData = async (item = {}, index) => {
    setCurrentRow(item);
    setServiceDropdownValue("");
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

  // Function to pass value from child to parent component
  const setChildToParentValue = (value) => {
    setAddUser(value);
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
          selector: (data, index) =>
            item.key == "#" ? index + 1 : data[item.key],
          cell: (data, index) => contentRender(item, data, index),
          sortable: item.key === "status_text" ? true : false,
        };
        column.push(obj);
      });
      // Add unmap button if unmapping is allowed
      if (tableList?.find((x) => x.can_unmap)) {
        column.push({
          name: "Actions",
          selector: (item) => (
            <button
              className={` text-xs font-bold text-colorDarkBlue px-1 ${
                (!can_map_sp_permssion || !item.can_unmap) && "disable"
              }`}
              onClick={() => openUnMapPopup(item)}
            >
              Unmap
            </button>
          ),
        });
      }
      updatedList = {
        tableHead: column,
        tableBody: tableList,
      };
    }
    setExpandedListData(updatedList);
  };

  // Component to render the expanded view for a row
  const ExpandedComponent = () => {
    return (
      <div className="flex flex-col">
        <div className="text-sm px-1 py-14p font-bold flex justify-between items-center">
          Mapped Service Provider List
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
        <div className="mx-1 flex items-center">
          <div className="relative z-10 w-18">
            <DropdownInput
              title="Service Provider Type"
              placeholder="Service Provider Type"
              options={spTypeOption?.spTypes}
              onChange={(e) => setServiceDropdownValue(e)}
              value={serviceDropdownValue}
              className="mb-0"
            />
            {addUser && (
              <AddUser setChildToParentValue={setChildToParentValue} />
            )}
          </div>
          <div
            className={`${
              !expandedSelectedData?.can_map && "disable"
            } border border-colorDarkBlue rounded text-sm font-bold ml-12p text-colorDarkBlue w-10 text-center h-2 leading-28p cursor-pointer`}
            onClick={() => mapServiceProviderPop()}
          >
            Search & Map SP
          </div>
        </div>
        {expandedListData.tableBody?.length > 0 ? (
          <ServiceProviderBox tableWidth={tableWidth}>
            <TableCrud
              tHead={expandedListData.tableHead}
              tBody={expandedListData.tableBody}
              expandableRows
              pagination={false}
              className="serviceProviderList spList4 mt-24p border border-colorGreyLight rounded-lg"
            />
          </ServiceProviderBox>
        ) : (
          <div className="text-center py-4">
            <div className="font-bold text-base text-colorDarkBlack">
              No Service Provider Mapped
            </div>
            <p className="text-sm text-colorGrey mt-4p">
              Select SP Type and click on ‘Map SP’ above to view the listing.
            </p>
          </div>
        )}
      </div>
    );
  };

  // Function to handle per page change
  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    getData(1, perPageNum);
  };
  const handlePageChange = (pageNum) => {
    getData(pageNum, perPage);
  };

  return (
    <>
      {tableBody?.length > 0 ? (
        <ServiceProviderBox tableWidth={tableWidth}>
          <TableCrud
            tHead={tableHead}
            tBody={tableBody}
            className="serviceProviderList spList3 mt-24p border border-colorGreyLight rounded-lg tab-1-table"
            expandableRows
            pagination={true}
            paginationServer={true}
            paginationPerPage={perPage}
            totalPages={totalPages}
            onChangeRowsPerPage={handlePerRowsChange}
            onChangePage={handlePageChange}
            expandableRowsComponent={ExpandedComponent}
            expandableRowExpanded={(row) => row === currentRow}
          />
        </ServiceProviderBox>
      ) : (
        <div className="text-center py-7">
          <div className="font-bold text-md text-colorDarkBlack">
            No Interest Added!
          </div>
          <p className="text-sm text-colorDarkGrey mt-4p">
            Please add to see interest here.
          </p>
          <Link to="/integration-create-plan">
            <SubmitBtn
              className="mt-24p max-w-[300px] mx-auto"
              name="Add Interest"
            />
          </Link>
        </div>
      )}

      {serviceProviderPopup && (
        <span className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></span>
      )}
      {serviceProviderPopup && mapServiceProvider()}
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

export default MapServiceProviderList;
