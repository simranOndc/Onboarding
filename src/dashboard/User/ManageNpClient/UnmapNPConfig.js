import React, { useEffect, useState } from "react";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import UnmapNPConfigList from "./UnmapNPConfigList";

const UnmapNPConfig = () => {
  const [tableData, setTableData] = useState();

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    const res = await apiCallPost(URLS.UNMAPNPCONFIGLIST, {}, true);
    if (res?.data?.data) {
      setTableData(res?.data?.data);
    }
  };

  return (
    <>
      <div className="font-bold text-base text-colorLightBlack">
        Config-wise Associated Network Participants
      </div>
      <div className="text-sm text-colorGrey">
        Manage Network Player for your Config List.
      </div>
      <UnmapNPConfigList tableData={tableData} getData={getData} />
    </>
  );
};

export default UnmapNPConfig;
