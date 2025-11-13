import React from "react";
import TableCrud from "../../../common/tableCrud";
import { NpMailList } from "./styled";

const InboxMsg = ({ tableHead, tableBody, handleRowClicked }) => {
  return (
    <div
      className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
        tableBody?.length > 0 ? "border" : ""
      } `}
    >
      {tableBody?.length > 0 ? (
        <NpMailList>
          <TableCrud
            className="np-mailList"
            tHead={tableHead}
            tBody={tableBody}
            pagination={true}
            onRowClicked={handleRowClicked}
          />
        </NpMailList>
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

export default InboxMsg;
