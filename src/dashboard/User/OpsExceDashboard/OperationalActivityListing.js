import React, { useEffect, useState } from "react";
import TableCrud from "../../../common/tableCrud";
import SubmitBtn from "../../../common/submitBtn";
import { NetPartList } from "./styled";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import { useNavigate } from "react-router-dom";

const OperationalActivityListing = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    getConfigData();
  }, []);

  const getConfigData = async () => {
    let res = await apiCallPost(URLS.NP_OPERATIONAL_CONFIG, {}, true);
    if (res?.status === 200) {
      tableRendrer(res?.data?.data);
    }
  };

  const tableRendrer = (dataSet) => {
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
        sortable: true,
      };
      column.push(obj);
    });
    column.push({
      name: "Actions",
      selector: (data) => (
        <SubmitBtn
          type="button"
          className={"min-w-[64px] button-outline button-small"}
          name={data?.is_comply == 1 ? "Comply" : "View"}
          onClickFunc={() =>
            navigate(
              `/ops-comply-operational?id=${data?.organisation_interest_id}`
            )
          }
        />
      ),
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item) => {
    return data[item.key];
  };

  return (
    <NetPartList>
      <TableCrud
        tHead={tableHead}
        tBody={tableBody}
        pagination={tableBody?.length > 20 ? true : false}
        className="net-part-list border border-colorGreyLight rounded-lg"
      />
    </NetPartList>
  );
};

export default OperationalActivityListing;
