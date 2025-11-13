import React, { useState, useEffect } from "react";
import { URLS } from "../../../../utils/endpoints";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor } from "../../../../utils/common";
import { NPDetailsList } from "./styled";
import TableCrud from "../../../../common/tableCrud";
import CommonPopup from "../../../../common/popup";
import DetailsViewModal from "./DetailsViewModal";
import GetStreakColor from "../../../../common/StreakColor";

const DetailsListing = ({ entityId }) => {
  // State variables to manage various states
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [OPerDetailsData, setOPerDetailsData] = useState([]);
  const [selectedData, setSelectedData] = useState([]);
  const [showViewPopup, setShowViewPopup] = useState(false);

  useEffect(() => {
    getOPerDetailsList();
  }, []);

  useEffect(() => {
    tableRendrer(OPerDetailsData);
  }, [OPerDetailsData]); //selectedUser,

  // Function to fetch operation details list from API
  const getOPerDetailsList = async () => {
    const payload = { organisation_id: entityId };
    const data = await apiCallPost(
      URLS.OPERATIONSDETAILS_DETAILSDATA,
      payload,
      true
    );
    if (data.status === 200 && data.data.data) {
      setOPerDetailsData(data.data.data);
    }
  };

  // Function to fetch operation details popup data from API
  const getPopupData = async (organisationInterestId) => {
    const payload = { organisation_interest_id: organisationInterestId };
    const data = await apiCallPost(
      URLS.OPERATIONSDETAILS_DETAILSDATA_VIEW,
      payload,
      true
    );
    if (data.status === 200 && data.data.data) {
      setSelectedData(data.data.data?.[0]);
    }
  };

  const viewHandler = (singleItem) => {
    getPopupData(singleItem?.organisation_interest_id);
    setShowViewPopup((prev) => !prev);
  };

  // Function to render table with fetched data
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
        selector: (data) => data[item.key],
        cell: (data) => contentRenderer(data, item),
        sortable: item["key"] === "configuration_streak" ? false : true,
      };
      column.push(obj);
    });

    column.push({
      name: "Details",
      selector: (singleItem) => (
        <div
          className="cursor-pointer text-colorDarkBlue text-sm font-bold border-[1.5px] border-colorDarkBlue rounded-[4px] min-w-[75px] px-4p py-4p"
          onClick={() => viewHandler(singleItem)}
        >
          View
        </div>
      ),
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item) => {
    if (item.key == "onboarding_stage_text") {
      return (
        <>
          {data[item.key] ? (
            <div className={getStagingColor(data[item.key])}>
              {data[item.key]}
            </div>
          ) : (
            "-"
          )}
        </>
      );
    } else if (item.key == "submission_status") {
      return (
        <>
          {data[item.key] ? (
            <div className={`capitalize ${getStagingColor(data[item.key])} `}>
              {data[item.key].toLowerCase()}
            </div>
          ) : (
            "-"
          )}
        </>
      );
    } else if (item.key == "configuration_streak") {
      const StreakNo = data[item.key]?.split("-");
      const StreakNoData = StreakNo?.[1]?.trim();
      return GetStreakColor(StreakNoData, true, StreakNo?.[0]);
    } else {
      return data[item.key];
    }
  };

  const OP_Details_info = OPerDetailsData.details;
  return (
    <>
      <div className="border border-colorGreyLight rounded-lg mb-24p max-w-[650px]">
        <div className="flex border-b border-colorGreyLight p-12p">
          <label className="text-colorDarkGrey text-sm font-normal basis-1/2 leading-[27px] pr-10p">
            Network Observability
          </label>
          <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 text-right md:text-left">
            {GetStreakColor(
              OP_Details_info?.network_observability_color,
              true,
              OP_Details_info?.network_observability
            )}
          </span>
        </div>
        <div className="flex border-b border-colorGreyLight p-12p">
          <label className="text-colorDarkGrey text-sm font-normal basis-1/2 leading-[27px] pr-10p">
            Operational Activity
          </label>
          <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 text-right md:text-left">
            {OP_Details_info?.operational_activity}
          </span>
        </div>
        <div className="flex border-b border-colorGreyLight p-12p">
          <label className="text-colorDarkGrey text-sm font-normal basis-1/2 leading-[27px] pr-10p">
            Open Tickets
          </label>
          <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 text-right md:text-left">
            {OP_Details_info?.tickets}
          </span>
        </div>
        <div className="flex border-b border-colorGreyLight p-12p last:border-b-0">
          <label className="text-colorDarkGrey text-sm font-normal basis-1/2 leading-[27px] pr-10p">
            Open Messages
          </label>
          <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 text-right md:text-left">
            {OP_Details_info?.messages}
          </span>
        </div>
      </div>
      <NPDetailsList>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          expandableRows={false}
          pagination={tableBody?.length > 20 ? true : false}
          className="np-details-list border border-colorGreyLight rounded-lg"
        />
      </NPDetailsList>

      {showViewPopup && (
        <CommonPopup
          title="View Ops Metrics"
          setShowInfo={setShowViewPopup}
          className="md:max-w-[664px]"
          submitBtn={true}
          btnOne="Close"
        >
          <DetailsViewModal viewData={selectedData} />
        </CommonPopup>
      )}
    </>
  );
};

export default DetailsListing;
