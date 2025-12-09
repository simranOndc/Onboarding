import { useEffect, useState } from "react";
import "./style.css";
import { getStagingColor, isEmpty } from "../../../../../utils/common";
import { apiCallPost } from "../../../../../utils/api";
import { URLS } from "../../../../../utils/endpoints";
import DropdownInput from "../../../../../common/FormsFields/DropdownInput";
import SearchField from "../../../../../common/FormsFields/SearchField";
import CloseIcon from "../../../../../common/icons/CloseIcon";
import TableCrud from "../../../../../common/tableCrud";

export default function MapService(props) {
  const {
    userSearch,
    setUserSearch,
    spTypeOption,
    setServiceDropdownValue,
    serviceDropdownValue,
    resetExpand,
    setIsSuccess,
    setShowMsg,
    expandedSelectedData,
    serviceProviderPopup,
    setServiceProviderPopup,
    can_map_sp_permssion,
    getExpandedList,
  } = props;

  const [globalServiceListing, setGlobalServiceListing] = useState({});
  const [searchKeySP, setSearchKeySP] = useState("");
  const [debouncedQuerySP, setDebouncedQuerySP] = useState("");
  const [autoCompleteOptionsSP, setAutoCompleteOptionsSP] = useState([]);

  useEffect(() => {
    if (!serviceProviderPopup) {
      document.body.classList.add("overflow-hidden");
      // getGlobalServiceList();
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  }, [serviceProviderPopup]);

  // Fetch global service provider list when serviceDropdownValue or popup state changes
  useEffect(() => {
    if ((serviceDropdownValue?.value && serviceProviderPopup) || searchKeySP) {
      getGlobalServiceList(searchKeySP);
    }
  }, [serviceDropdownValue?.value, searchKeySP]);

  // Fetch autocomplete options when searchKey changes
  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = {};
      if (!isEmpty(debouncedQuerySP)) {
        payload.search = debouncedQuerySP;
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
        setAutoCompleteOptionsSP(options);
      }
    };
    if (debouncedQuerySP?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuerySP]);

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
          selector: (data, index) =>
            item.key == "onboarding_stage"
              ? data[item.key]
              : contentRender(item, data, index),
          cell: (data, index) => contentRender(item, data, index),
          sortable: item.key == "onboarding_stage" ? true : false,
        };
        column.push(obj);
      });
      column.push({
        name: "Action",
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
      getExpandedList(expandedSelectedData?.organisation_interest_id);
      document.body.classList.remove("overflow-hidden");
    }
    document.querySelector(".userList")?.classList?.toggle("overflow-hidden");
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

  // Close popup
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setServiceProviderPopup(false);
  };

  return (
    <div
      className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[999] flex flex-wrap items-center"
      style={{ background: "rgba(0, 0, 0, 0.5)" }}
    >
      <div className="rounded-[20px] top-0 transform-none relative max-w-[92%] lg:max-w-[980px] w-[100%] ml-auto mr-auto flex items-center h-[calc(100%-32px)]">
        <div className="shadow-lightGrey bg-colorWhite  max-h-full relative flex flex-col w-full outline-0 rounded-lg">
          <div className="flex gap-y-12p relative flex-wrap justify-between py-24p border border-t-0 border-x-0 border-colorGrey/[0.12] pb-8p mt-0 mx-24p mb-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              Map Technology Service Provider (TSP)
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
                </div>
              </div>
              <div className="w-full md:w-auto">
                <SearchField
                  label="Search via TSPs name... "
                  setSearchKey={setSearchKeySP}
                  debouncedQuery={debouncedQuerySP}
                  setDebouncedQuery={setDebouncedQuerySP}
                  autoCompleteOptions={autoCompleteOptionsSP}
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
              className="serviceProviderList spList1 border1 border-colorGreyLight1 rounded-lg custom-map-service"
              innerClass="map-service-modal"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
