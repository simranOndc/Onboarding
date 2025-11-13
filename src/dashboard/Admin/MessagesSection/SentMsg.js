import React from "react";
import { useNavigate } from "react-router-dom";
import TableCrud from "../../../common/tableCrud";
import { AdminMailList } from "./styled";

const SentMsg = ({ tableHead, tableBody }) => {
  const navigate = useNavigate();
  const handleRowClicked = (row) => {
    navigate(`/admin/message-details?message=${row?.organisation_message_id}`);
  };
  return (
    <div
      className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
        tableBody?.length > 0 ? "border" : ""
      } `}
    >
      {tableBody?.length > 0 ? (
        <AdminMailList>
          <TableCrud
            className="admin-mailList"
            tHead={tableHead}
            tBody={tableBody}
            pagination={true}
            onRowClicked={handleRowClicked}
          />
        </AdminMailList>
      ) : (
        <div className="text-center py-[100px] text-colorDarkGrey text-sm">
          <div className="text-colorLightBlack text-md font-bold">
            No Message!
          </div>
        </div>
      )}
    </div>
  );
};

export default SentMsg;
