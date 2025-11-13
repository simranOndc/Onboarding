import React, { useState, useEffect } from "react";
import { URLS } from "../../../../utils/endpoints";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor } from "../../../../utils/common";
import { NPOffersList } from "./styled";
import TableCrud from "../../../../common/tableCrud";
import CommonPopup from "../../../../common/popup";
import OffersViewModal from "./OffersViewModal";
import MultipleResourceLink from "../../../../common/MultipleResourceLink";

const OffersListing = ({ entityId }) => {
  // State variables to manage various states
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [offerseData, setOffersData] = useState([]);
  const [selectedData, setSelectedData] = useState();
  const [showViewPopup, setShowViewPopup] = useState(false);
  const [viewDocList, setViewDocList] = useState(false);
  const [resourceData, setResourceData] = useState();

  useEffect(() => {
    getOffersList();
  }, []);

  useEffect(() => {
    tableRendrer(offerseData);
  }, [offerseData]); //selectedUser,

  // Function to fetch offers list from API
  const getOffersList = async () => {
    const payload = { organisation_id: entityId };
    const data = await apiCallPost(
      URLS.OPERATIONSDETAILS_OFFERS,
      payload,
      true
    );
    if (data.status === 200 && data.data.data) {
      setOffersData(data.data.data);
    }
  };

  const viewHandler = (singleItem) => {
    setSelectedData(singleItem);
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
        sortable: item["key"] === "status_text" ? false : true,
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
    if (item.key == "status_text") {
      return (
        <div className={getStagingColor(data[item.key])}>{data[item.key]}</div>
      );
    } else {
      return data[item.key];
    }
  };

  return (
    <>
      <NPOffersList>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          expandableRows={false}
          pagination={tableBody?.length > 20 ? true : false}
          className="np-offers-list border border-colorGreyLight rounded-lg"
        />
      </NPOffersList>

      {showViewPopup && (
        <CommonPopup
          title="View Details"
          setShowInfo={setShowViewPopup}
          className="md:max-w-[664px]"
          submitBtn={true}
          btnOne="Close"
        >
          <OffersViewModal
            viewData={selectedData}
            setShowViewPopup={setShowViewPopup}
            setViewDocList={setViewDocList}
            setResourceData={setResourceData}
          />
        </CommonPopup>
      )}
      {viewDocList && (
        <MultipleResourceLink
          setShowInfo={setViewDocList}
          viewResourceLinkModel={resourceData}
        />
      )}
    </>
  );
}; 

export default OffersListing;
