import React, { useEffect, useState } from "react";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import NpListing from "./NpListing";
import ObligationHeader from "./ObligationHeader";
const VerifyObligationPanel = () => {
  const [npListing, setNpListing] = useState([]);
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [filtersPayload, setFiltersPayload] = useState({});

  useEffect(() => {
    getList();
  }, [filtersPayload]);

  const getList = async (
    page = 1,
    perPage = 20,
    search,
    filters = filtersPayload
  ) => {
    let payload = {
      page_number: page,
      page_size: perPage,
      search: search,
      filters,
    };
    const response = await apiCallPost(
      URLS.GET_OBLIGATION_NPLISTING_V2,
      payload,
      true,
      true
    );
    setNpListing(response?.data?.data);
  };

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <ObligationHeader />

      <NpListing
        tableHead={tableHead}
        tableBody={tableBody}
        npListing={npListing}
        setTableHead={setTableHead}
        setTableBody={setTableBody}
        getList={getList}
        setNpListing={setNpListing}
        filtersPayload={filtersPayload}
        setFiltersPayload={setFiltersPayload}
      />
    </div>
  );
};

export default VerifyObligationPanel;
