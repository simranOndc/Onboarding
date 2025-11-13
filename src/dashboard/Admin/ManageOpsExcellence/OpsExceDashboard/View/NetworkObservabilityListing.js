import React, { useEffect, useState } from "react";
import GetStreakColor from "../../../../../common/StreakColor";
import NOTable from "../../../../../common/ViewPopupNO";
import CommonPopup from "../../../../../common/popup";
import SubmitBtn from "../../../../../common/submitBtn";
import TableCrud from "../../../../../common/tableCrud";
import { apiCallPost } from "../../../../../utils/api";
import { getStagingColor } from "../../../../../utils/common";
import { URLS } from "../../../../../utils/endpoints";
import { NetPartList } from "../styled";

const NetworkObservabilityListing = ({ organisation_id }) => {
  const [netObsListData, setNetObsListData] = useState([]);
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [selectedUser, setSelectedUser] = useState({});
  const [networkObservaView, setNetworkObservaView] = useState(false);

  useEffect(() => {
    if (organisation_id) {
      netObsList();
    }
  }, [organisation_id]);

  const netObsList = async () => {
    const data = await apiCallPost(
      URLS.ADMIN_NO_LIST,
      { organisation_id: organisation_id },
      true
    );
    if (data.status === 200 && data.data.data) {
      setNetObsListData(data.data.data);
    }
  };

  useEffect(() => {
    tableRendrer(netObsListData);
  }, [netObsListData]);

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
        selector: (data) => data[item.key],
        cell: (data) => contentRenderer(data, item),
        sortable: true,
      };
      column.push(obj);
    });
    column.push({
      name: "Actions",
      selector: (item) => (
        <SubmitBtn
          type="button"
          className={"min-w-[60px] button-outline button-small"}
          name="View"
          onClickFunc={() => HandleViewPopup(item)}
        />
      ),
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item) => {
    if (item.key == "onboarding_stage_text") {
      return (
        <div className={getStagingColor(data[item.key])}>{data[item.key]}</div>
      );
    } else if (item.key == "submission_status") {
      return (
        <>
          {data[item.key] ? (
            <div className={`capitalize ${getStagingColor(data[item.key])}`}>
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

  const HandleViewPopup = (data) => {
    setSelectedUser(data);
    setNetworkObservaView(!networkObservaView);
  };

  return (
    <>
      <NetPartList>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          pagination={tableBody?.length > 20 ? true : false}
          className="net-part-list border border-colorGreyLight rounded-lg"
        />
      </NetPartList>

      {networkObservaView && (
        <CommonPopup
          setShowInfo={setNetworkObservaView}
          className="2xl:max-w-[1400px]"
          title={"View"}
          submitBtn={false}
          handleClosePopup={() => setNetworkObservaView(false)}
        >
          <NOTable selectedUser={selectedUser} />
        </CommonPopup>
      )}
    </>
  );
};

export default NetworkObservabilityListing;
