import moment from "moment/moment";
import React, { useEffect, useState } from "react";
import TableCrud from "../../../../common/tableCrud";
import { getStagingColor } from "../../../../utils/common";
import { ViewNRegTable } from "./styled";

const RegModalListing = ({ modalData }) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);

  useEffect(() => {
    tableRendrer(modalData);
  }, [modalData]);

  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.finalData;
    if (tableList) {
      setTableBody(tableList);
    }

    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        cell: (data) => contentRenderer(data, item),
        selector: (data) => data[item.key],
        sortable: item.key === "city" ? false : true,
      };
      column.push(obj);
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item) => {
    if (item.key == "status") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.key == "updated_on" || item.key == "created_on") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else {
      return data[item.key];
    }
  };

  return (
    <div
      className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
        tableBody?.length > 0 ? "border" : ""
      } `}
    >
      {tableBody?.length > 0 ? (
        <ViewNRegTable>
          <TableCrud
            className="view-nreg-table"
            tHead={tableHead}
            tBody={tableBody}
            pagination={true}
          />
        </ViewNRegTable>
      ) : (
        <div className="text-center py-[30px]">
          <div className="mb-8p text-colorLightBlack text-base font-bold">
            No Records found
          </div>
          <div className="text-colorRed text-sm">
            Network Registry Data not found! Please provide the correct
            Subscriber ID to retrieve the Network Registry Data.
          </div>
        </div>
      )}
    </div>
  );
};

export default RegModalListing;
