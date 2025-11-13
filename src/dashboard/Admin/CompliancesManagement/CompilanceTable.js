import React, { useEffect, useState } from "react";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import VerifyCompliancesTable from "./VerifyCompliancesTable";

const CompilanceTable = () => {
  const [tableData, setTableData] = useState([]);
  const [metaData, setMetaData] = useState({});
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [totalPages, setTotalPages] = useState("");

  useEffect(() => {
    getMeta();
  }, []);

  useEffect(() => {
    getListing();
  }, [debouncedQuery]);

  const getListing = async (filters, page = 1, perPage = 10) => {
    let payload = { filters };
    payload.page_number = page;
    payload.page_size = perPage;
    if (debouncedQuery) {
      payload = { ...payload, search: debouncedQuery };
    }
    const data = await apiCallPost(URLS.ADMIN_COMPLIANCE_ENTRYLIST, payload);
    if (data?.data?.status === "success") {
      setTableData(data?.data?.data);
      setTotalPages(data?.data?.data?.totalRecords);
    }
  };
  const getMeta = async () => {
    //setting vertical id to tab data
    const payload = {};
    const data = await apiCallPost(URLS.COMPLIANCE_META, payload, true);
    if (data?.data?.status === "success") {
      setMetaData(data.data.data);
    }
  };

  return (
    <VerifyCompliancesTable
      tableData={tableData}
      debouncedQuery={debouncedQuery}
      setDebouncedQuery={setDebouncedQuery}
      getListing={getListing}
      metaData={metaData}
      totalPages={totalPages}
    />
  );
};

export default CompilanceTable;
