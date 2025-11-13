import React, { useEffect, useState } from "react";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import MapUserList from "./MapUserList";

const MapUser = () => {
  const [tableData, setTableData] = useState();

  // useEffect runs when the component mounts, triggering the getData function to fetch user data
  useEffect(() => {
    getData();
  }, []);

  // getData is an asynchronous function that fetches the data using an API call
  const getData = async () => {
    const res = await apiCallPost(URLS.INTREST_LIST_FOR_USER, {}, true);
    if (res?.data?.data) {
      setTableData(res?.data?.data);
    }
  };
  return (
    <div>
      <div className="font-bold text-base text-colorLightBlack">
        Configuration & User Mapping
      </div>
      <div className="text-sm block text-colorDarkGrey">
        Manage (map & Un-map) user for configurations listed below.
      </div>
      <MapUserList tableData={tableData} getData={getData} />
    </div>
  );
};

export default MapUser;
