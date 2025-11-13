import React, { useEffect, useState } from "react";
import CommonPopup from "../../../common/popup";
import SubmitBtn from "../../../common/submitBtn";
import TableCrud from "../../../common/tableCrud";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import RegistryModal from "./RegistryModal";
import { NRegTable } from "./styled";
import BouncyLoader from "../../../common/BouncyLoader";

const NetworkRegistry = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);

  const [listing, setListing] = useState("");
  const [selectedUser, setSelectedUser] = useState("");
  const [showInfo, setShowInfo] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch the registry list on component mount
  useEffect(() => {
    getRegistryList();
  }, []);

  // Function to fetch registry data from API
  const getRegistryList = async () => {
    setLoading(true)
    const res = await apiCallPost(URLS.NP_REGISTRY_LIST, {},true,false);
    setLoading(false)

    if (res?.status === 200 && res?.data?.data) {
      setListing(res?.data?.data);
    }
  };

  // Re-render the table when the listing data changes
  useEffect(() => {
    tableRendrer(listing);
  }, [listing]);

  // Function to set up table columns and body based on dataset
  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.result;

    // Set the table body data
    if (tableList) {
      setTableBody(tableList);
    }

    // Map through the header to define table columns
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        cell: (data) => contentRenderer(data, item),
        selector: (data) => data[item.key],
        sortable: true,
      };
      column.push(obj);
    });

    // Add an "Actions" column with a view button
    column.push({
      name: "Actions",
      selector: (data) => (
        <SubmitBtn
          type="button"
          className={
            "min-w-[70px] button-outline button-small button-border-hide"
          }
          name="View"
          onClickFunc={() => OpenViewPopup(data)}
        />
      ),
    });

    // Set the table headers
    setTableHead(column);
  };

  // Function to render content based on the key and data
  const contentRenderer = (data, item) => {
    if (item.key == "onboarding_stage_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else {
      return data[item.key];
    }
  };

  // Function to open the popup with detailed information about the selected user
  const OpenViewPopup = (data) => {
    setSelectedUser(data);
    setShowInfo(true);
  };

  return (
    <>
      <div className="font-bold block text-base text-colorLightBlack pb-1">
        Configuration Details
      </div>
      {loading ? 
        <div className="mb-24p py-[100px]">
          <BouncyLoader fullpage={false}  /> 
        </div> :
      <div
        className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
          tableBody?.length > 0 ? "border" : ""
        } `}
      >
        {tableBody?.length > 0 ? (
          <NRegTable>
            <TableCrud
              className="nr-table-list"
              tHead={tableHead}
              tBody={tableBody}
              pagination={true}
            />
          </NRegTable>
        ) : (
          <div className="text-center py-[100px] text-colorLightBlack text-md font-bold">
            No Records found
          </div>
        )}
      </div>
      }
      {showInfo && (
        <CommonPopup
          title="View Network Registry Details"
          setShowInfo={setShowInfo}
          className="lg:max-w-[920px]"
          submitBtn={true}
          btnOne="Close"
        >
          <RegistryModal expandData={selectedUser} />
        </CommonPopup>
      )}
    </>
  );
};

export default NetworkRegistry;
