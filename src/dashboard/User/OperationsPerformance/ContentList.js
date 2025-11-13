import React, { useEffect, useState } from "react";
import DateInput from "../../../common/FormsFields/DateInput/DateInput";
import TableCrud from "../../../common/tableCrud";
import { tailwindClass } from "./tailwindClasses";

const ContentList = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);

  const tableHead1 = [
    { title: "", key: "date" },
    { title: "Total Confirmed Order", key: "totalConfirmedOrder" },
    { title: "Delivery", key: "delivery" },
    { title: "Cancelled Type", key: "cancelled" },
    { title: "Buyer Cancel", key: "buyerCancel" },
    { title: "Seller Cancel", key: "sellerCancel" },
    { title: "Logistic Cancel", key: "logisticCancel" },
    { title: "In Process", key: "inProcess" },
    { title: "Fill Rate", key: "fillRate" },
    { title: "On Time Delivery", key: "onTimeDelivery" },
  ];
  const tableBody1 = [
    {
      date: "31/08/2023",
      totalConfirmedOrder: "63",
      delivery: "72",
      cancelled: "92",
      buyerCancel: "43",
      sellerCancel: "82",
      logisticCancel: "42",
      inProcess: "92",
      fillRate: "92%",
      onTimeDelivery: "92%",
    },
    {
      date: "31/08/2023",
      totalConfirmedOrder: "63",
      delivery: "72",
      cancelled: "92",
      buyerCancel: "43",
      sellerCancel: "82",
      logisticCancel: "42",
      inProcess: "92",
      fillRate: "92%",
      onTimeDelivery: "92%",
    },
  ];

  const getData = async () => {
    const column = [];
    let tableHeads = tableHead1;
    let tableList = tableBody1;
    if (tableList) {
      setTableBody(tableList);
    }
    tableHeads?.forEach((item) => {
      let obj = {
        name: item.title,
        selector: (data) => data[item.key],
        sortable: false,
      };
      column.push(obj);
    });
    setTableHead(column);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className={tailwindClass.whiteBoxWrap}>
      {/* ------------- start -------------- */}
      <div className="mb-2 border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap items-center">
        <div className="relative py-10p mx-1">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              Role -
            </span>
            <span className="block whitespace-nowrap overflow-ellipsis overflow-hidden">
              Buyer NP
            </span>
          </div>
        </div>
        <div className="relative py-10p mx-1">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              Domain -
            </span>
            <span className="block whitespace-nowrap overflow-ellipsis overflow-hidden">
              Retail (For v1.1 only)
            </span>
          </div>
        </div>
        <div className="relative py-10p mx-1">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              Transaction Type -
            </span>
            <span className="block whitespace-nowrap overflow-ellipsis overflow-hidden">
              B2C
            </span>
          </div>
        </div>
        <div className="relative py-10p mx-1">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              API -
            </span>
            <span className="block whitespace-nowrap overflow-ellipsis overflow-hidden">
              2.0.1
            </span>
          </div>
        </div>
      </div>
      {/* ------------- end -------------- */}

      <div className={tailwindClass.table_title_wrap}>
        <div className={tailwindClass.table_title}>Interest Level</div>
        <div className="flex flex-wrap flex-col sm:flex-row gap-1">
          <div className=" w-full sm:w-[200px]">
            <DateInput
              name="From Date"
              classParent=""
              dateFormat="ddmmyyyy"
              required={false}
            />
          </div>
          <div className=" w-full sm:w-[200px]">
            <DateInput
              name="To Date"
              classParent=""
              dateFormat="ddmmyyyy"
              required={false}
            />
          </div>
        </div>
      </div>

      <div
        className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
          tableBody?.length > 0 ? "border" : ""
        } `}
      >
        {tableBody?.length > 0 ? (
          <TableCrud
            className="opsTableList"
            tHead={tableHead}
            tBody={tableBody}
            pagination={true}
          />
        ) : (
          <div className="text-center py-[100px] text-colorDarkGrey text-sm">
            <div className="text-colorLightBlack text-md font-bold">
              No Interest!
            </div>
            Please submit interest.
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentList;
