import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SubmitBtn from "../../../../../common/submitBtn";
import TableCrud from "../../../../../common/tableCrud";
import { apiCallPost } from "../../../../../utils/api";
import { URLS } from "../../../../../utils/endpoints";
import { NetPartList } from "../styled";

const OperationalActivityListing = ({ organisation_id, organisationName }) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [listing, setListing] = useState("");
  const navigate = useNavigate();

  // Fetch listing data and navigate if organisationId is missing
  useEffect(() => {
    if (organisation_id) {
      getListing();
    }
  }, [organisation_id]);

  // Function to fetch listing data
  const getListing = async () => {
    const payload = {
      organisation_id: organisation_id,
    };
    const res = await apiCallPost(URLS.ADMIN_NO_OPRATIONAL, payload, true);
    if (res?.status === 200 && res?.data?.data) {
      setListing(res.data.data);
    }
  };

  useEffect(() => {
    tableRendrer(listing);
  }, [listing, organisationName]);

  // Function to render table with data
  const tableRendrer = async (dataSet) => {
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
        sortable: true,
      };
      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (data) => (
        <SubmitBtn
          type="button"
          className={"min-w-[70px] button-outline button-small disable"}
          name={data?.is_verify == 1 ? "Verify" : "View"}
          onClickFunc={() => openViewPopup(data)}
        />
      ),
    });

    setTableHead(column);
  };

  // Function to navigate optional requirement with data
  const openViewPopup = (data) => {
    navigate("/admin/operational-requirement-dashboard", {
      state: {
        ...data,
        organisation_id: organisation_id,
        organisation_name: organisationName,
      },
    });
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
