import CloseIcon from "../../../../common/icons/CloseIcon";
import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import AddUser from "../../../../common/popups/AddUser";
import TableCrud from "../../../../common/tableCrud";
import { useContext, useEffect, useState } from "react";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import moment from "moment";
import { ToastMessages } from "../../../../common/ToastMessages";
import { getStagingColor } from "../../../../utils/common";
import MapService from "./MapService";
import { ServiceProviderBox } from "../complyStyled";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";

const ServiceProvider = ({
  setActivePage = () => {},
  configurationId,
  interestId,
  setIsSuccess,
  setShowMsg,
}) => {
  // Get permission from context to map service providers
  const permission =
    useContext(PermissionContext)?.accessPermissions?.[
      "manage-service-provider"
    ];
  // Check if the user has permission to map service providers
  const can_map_sp_permssion = +permission?.map_sp === 1 ? true : false;

  const [userSearch, setUserSearch] = useState(false);
  const [addUser, setAddUser] = useState(false);
  const [spTypeOption, setSpTypeOption] = useState("");
  const [serviceDropdownValue, setServiceDropdownValue] = useState("");
  const [serviceProviderPopup, setServiceProviderPopup] = useState(false);
  const [serviceList, setServiceList] = useState({});
  const [expandedListData, setExpandedListData] = useState({});
  const [tableWidth, setTableWidth] = useState();

  // Effect to dynamically adjust table width
  useEffect(() => {
    const tableWidthX = document.querySelector(".crud_tbale")?.clientWidth;
    if (tableWidthX) {
      setTableWidth(tableWidthX);
    }
  }, [tableWidth]);

  useEffect(() => {
    if (configurationId) {
      getTypeDropdownInSearch(configurationId);
    }
  }, [configurationId]);

  // Fetch type dropdown options based on selected item
  const getTypeDropdownInSearch = async (configurationId) => {
    const payload = {
      configuration_id: configurationId,
    };
    const response = await apiCallPost(URLS.NP_SERVICE_PROVIDER, payload, true);
    if (response?.data?.status === "success") {
      setSpTypeOption(response.data.data);
    }
  };

  // Function to pass value from child to parent component
  const setChildToParentValue = (value) => {
    setAddUser(value);
  };

  // Toggle service provider popup and fetch global service provider list
  const mapServiceProviderPop = () => {
    setServiceProviderPopup(!serviceProviderPopup);
  };

  useEffect(() => {
    if (interestId) {
      getExpandedList(interestId);
    }
  }, [interestId]);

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

  useEffect(() => {
    tableRenderService(serviceList);
  }, [serviceList]);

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
    tableHeads.unshift({ title: "#", key: "#" });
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
    column.push({
      name: "Action",
      selector: (item) => (
        <button
          className={` text-xs font-bold text-colorDarkBlue px-1 
                `}
          /*  ${!itemData.can_unmap_service_provider && " disable"} */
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
      setIsSuccess(true);
      setShowMsg(response?.data?.data?.message);
      getExpandedList(interestId);
    }
  };

  return (
    <>
      <div className="flex flex-col bg-white py-1 px-1.5">
        <div className="text-sm px-1 py-14p font-bold flex justify-between items-center">
          Mapped TSP List
          <span onClick={() => setActivePage("")} className="cursor-pointer">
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
        <div className="md:mx-1 flex flex-wrap items-center mb-[10px]">
          <div className="relative mb-24p md:mb-0 h-3 z-10 w-full md:w-18">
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
              !serviceDropdownValue &&
              // ||
              // !expandedSelectedData?.can_map_service_provider
              "disable"
            } border border-colorDarkBlue rounded font-bold md:ml-12p text-colorDarkBlue w-full md:w-10 text-center py-[7px] cursor-pointer`}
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
              No Technology Service Provider (TSP) Mapped!
            </div>
            <p className="text-sm text-colorGrey mt-4p">
              Select TSP Type and click on ‘Search & Map TSP’ above to view the
              listing.
            </p>
          </div>
        )}
      </div>
      {serviceProviderPopup && (
        <MapService
          userSearch={userSearch}
          setUserSearch={setUserSearch}
          spTypeOption={spTypeOption}
          setServiceDropdownValue={setServiceDropdownValue}
          serviceDropdownValue={serviceDropdownValue}
          expandedSelectedData={{ organisation_interest_id: interestId }}
          resetExpand={() => {}}
          setIsSuccess={setIsSuccess}
          setShowMsg={setShowMsg}
          serviceProviderPopup={serviceProviderPopup}
          setServiceProviderPopup={setServiceProviderPopup}
          getExpandedList={getExpandedList}
          can_map_sp_permssion={can_map_sp_permssion}
        />
      )}
    </>
  );
};

export default ServiceProvider;
