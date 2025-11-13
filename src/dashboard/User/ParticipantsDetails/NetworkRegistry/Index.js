import React, { useEffect, useState } from "react";
import CommonPopup from "../../../../common/popup";
import TableCrud from "../../../../common/tableCrud";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import RegistryModal from "./RegistryModal";
import { AdminNRegTable } from "./styled";

const NetworkRegistry = ({ entityId }) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [resourceData, setResourceData] = useState([]);
  const [selectedData, setSelectedData] = useState();
  const [showViewPopup, setShowViewPopup] = useState(false);

  useEffect(() => {
    getResourceList();
  }, []);

  useEffect(() => {
    tableRendrer(resourceData);
  }, [resourceData]); //selectedUser,

  const getResourceList = async () => {
    const payload = { organisation_id: entityId };

    const data = await apiCallPost(URLS.NETWORK_REGISTERY, payload, true);
    if (data.status === 200 && data.data.data) {
      setResourceData(data.data.data);
    }
  };

  const viewHandler = (singleItem) => {
    setSelectedData(singleItem);
    setShowViewPopup((prev) => !prev);
  };

  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.result;
    if (tableList) {
      setTableBody(tableList);
    }

    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) =>
          item.key === "onboarding_stage_text"
            ? data[item.key]
            : data[item.key],
        cell: (data) => contentRenderer(data, item),
        sortable: item["key"] === "api" ? false : true,
      };
      column.push(obj);
    });

    column.push({
      name: "Actions",
      selector: (singleItem) => (
        <div
          className="cursor-pointer text-colorDarkBlue font-bold"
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
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else {
      return data[item.key];
    }
  };

  return (
    <div>
      <AdminNRegTable>
        <div className="mb-1 text-base font-bold text-colorLightBlack">
          Details from Network Registry
        </div>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          expandableRows={false}
          className="admin-nr-list border border-colorGreyLight rounded-lg"
        />
      </AdminNRegTable>

      {showViewPopup && (
        <CommonPopup
          title="View Network Registry Details"
          setShowInfo={setShowViewPopup}
          className="lg:max-w-[920px]"
          submitBtn={true}
          btnOne="Close"
        >
          <RegistryModal expandData={selectedData} />
        </CommonPopup>
      )}
    </div>
  );
};

export default NetworkRegistry;
