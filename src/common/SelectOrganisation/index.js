import React from "react";
import SelectOrgPopUp from "./SelectOrgPopUp";
import { useSearchParams } from "react-router-dom";

const SelectOrganisation = () => {
  
  const [searchParams] = useSearchParams();
  const userId = searchParams.get("user_id");

  return (
    <div className="min-h-[100vh] flex items-center justify-center bg-white">
      <SelectOrgPopUp userId={userId} />
    </div>
  );
};

export default SelectOrganisation;