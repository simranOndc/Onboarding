import moment from "moment/moment";
import React, { useEffect, useState } from "react";
import TableCrud from "../../common/tableCrud";
import GetStreakColor from "../StreakColor";
import { NetworkList } from "./styled";
import { tailwindClass } from "./tailwindClasses";

const NOListing = ({ noListingData, isAdvanceTable }) => {
  const [tableHead, setTableHead] = useState([]); // State for table headers
  const [tableBody, setTableBody] = useState([]); // State for table body

  // useEffect to trigger table rendering when noListingData changes
  useEffect(() => {
    tableRendrer();
  }, [noListingData]);

  // Function to render the table based on noListingData
  const tableRendrer = async () => {
    const column = [];
    let tableHeads = noListingData?.header;
    let tableList = noListingData?.finalData;
    if (tableList) {
      setTableBody(tableList);
    }

    // Mapping table headers to column definitions
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => data[item.key],
        cell: (data) => contentRenderer(data, item),
        sortable: false,
      };
      column.push(obj);
    });
    setTableHead(column);
  };

  // Function to render color based on data
  const AdvanceColorBox = (colour) => {
    let color = colour.toLowerCase();
    if (color == "yes") {
      return <span className={tailwindClass.status_bg_green}></span>;
    } else {
      return <span className={tailwindClass.status_bg_red}></span>;
    }
  };

  // Function to render content based on item key
  const contentRenderer = (data, item) => {
    if (isAdvanceTable) {
      if (item.key == "tat_adherence") {
        return AdvanceColorBox(data[item.key]);
      } else if (item.key == "attempt_to_confirm") {
        return AdvanceColorBox(data[item.key]);
      } else if (item.key == "fill_rate") {
        return AdvanceColorBox(data[item.key]);
      } else if (item.key == "min_date") {
        return <>{moment(data[item.key]).format("DD/MM/YYYY")}</>;
      } else if (item.key === "max_date") {
        return <>{moment(data[item.key]).format("DD/MM/YYYY")}</>;
      } else if (item.key === "last_updated_timestamp") {
        return <>{moment(data[item.key]).format("DD/MM/YYYY")}</>;
      } else {
        return data[item.key];
      }
    } else {
      if (item.key == "streak") {
        const StreakNo = data[item.key].split("-");
        const StreakNoData = StreakNo[1].trim(/\s/g, "");
        return GetStreakColor(StreakNoData, true, StreakNo[0]);
      } else if (item.key == "attempt_to_confirm") {
        return GetStreakColor(data[item.key]);
      } else if (item.key == "fill_rate") {
        return GetStreakColor(data[item.key]);
      } else if (item.key == "tat_adherence") {
        return GetStreakColor(data[item.key]);
      } else if (item.key === "date_range") {
        return (
          <>
            <>{moment(data[item.key].split(" - ")[0]).format("DD/MM/YYYY")}</>
            &nbsp;-&nbsp;
            <>{moment(data[item.key].split(" - ")[1]).format("DD/MM/YYYY")}</>
          </>
        );
      } else {
        return data[item.key];
      }
    }
  };

  return (
    <div className="w-full">
      <NetworkList>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          pagination={tableBody?.length > 20}
          className="network-list border border-colorGreyLight rounded-lg"
        />
      </NetworkList>
    </div>
  );
};

export default NOListing;
