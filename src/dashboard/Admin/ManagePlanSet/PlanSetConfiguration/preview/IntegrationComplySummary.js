import React, { useEffect, useState } from "react";
import TableCrud from "../../../../../common/tableCrud";

const IntegrationComplySummary = ({ summeryTable, changeTab, metaData }) => {
  const [tableBody, setTableBody] = useState([]);
  const [tableHead, setTableHead] = useState([]);

  // Extract table headers and list data from summeryTable
  // Set the table body data
  useEffect(() => {
    const column = [];
    let tableHeaders = summeryTable?.header;
    let tableList = summeryTable?.list;
    if (tableList) {
      setTableBody(tableList);
    }
    tableHeaders?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => (
          <p
            onClick={() =>
              data[item.key] != 0
                ? clickHandler(data?.vertical_type, item.title)
                : {}
            }
            className={data[item.key] != 0 ? "cursor-pointer" : ""}
          >
            {data[item.key]}
          </p>
        ),
      };
      column.push(obj);
    });
    setTableHead(column);
  }, [summeryTable]);

  const clickHandler = (vertical_type, filter) => {
    changeTab(vertical_type, filter, metaData);
  };

  return (
    <div
      className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
        tableBody?.length > 0 ? "border" : ""
      } `}
    >
      {tableBody?.length > 0 ? (
        <TableCrud
          className="complyList"
          tHead={tableHead}
          tBody={tableBody}
          pagination={true}
        />
      ) : (
        <> </>
      )}
    </div>
  );
};

export default IntegrationComplySummary;
