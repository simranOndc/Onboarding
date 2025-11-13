import moment from "moment";
import React, { useEffect, useState } from "react";
import SubmitBtn from "../../../../common/submitBtn";
import TableCrud from "../../../../common/tableCrud";
import { getStagingColor } from "../../../../utils/common";
import { NetPartList } from "./styled";

import { useNavigate } from "react-router-dom";
import GetStreakColor from "../../../../common/StreakColor";

const NetworkParticipantListing = ({
  perPage,
  setPerPage,
  totalPages,
  filtersPayload,
  getUserList,
  userList,
}) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    tableRendrer();
  }, [userList]);

  const openViewPopup = (data) => {
    navigate(`/admin/view-network-participant?id=${data?.organisation_id}`);
  };

  const tableRendrer = async () => {
    const column = [];
    let tableHeads = userList?.header;
    let tableList = userList?.list;
    if (tableList) {
      setTableBody(tableList);
    }

    tableHeads?.map((item) => {
      let obj = {
        name: item?.title,
        selector: (data) => data[item.key],
        cell: (data) => contentRenderer(data, item),
        sortable:
          item.key == "network_status" || item.key == "updated_at"
            ? false
            : true,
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
          onClickFunc={() => openViewPopup(item)}
        />
      ),
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item) => {
    if (item.key == "created_at" || item.key == "updated_at") {
      return (
        <>
          {moment(data[item.key]).format("DD/MM/YYYY")}
          <br />
          {moment(data[item.key]).format("HH:mm")}
        </>
      );
    } else if (item.key == "no_data") {
      const StreakNoData = data["no_data_color"];
      return GetStreakColor(StreakNoData, true, data[item.key]);
    } else if (item.key == "network_status") {
      return (
        <div className={getStagingColor(data[item.key])}>{data[item.key]}</div>
      );
    } else {
      return data[item.key];
    }
  };

  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    getUserList(filtersPayload, 1, perPageNum);
  };
  const handlePageChange = (pageNum) => {
    getUserList(filtersPayload, pageNum, perPage);
  };

  return (
    <NetPartList>
      <TableCrud
        tHead={tableHead}
        tBody={tableBody}
        pagination={true}
        paginationServer={true}
        paginationPerPage={perPage}
        totalPages={totalPages}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        className="net-part-list border border-colorGreyLight rounded-lg"
      />
    </NetPartList>
  );
};

export default NetworkParticipantListing;
