import moment from "moment";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import EditIcon from "../../../common/icons/EditIcon";
import { onBoardingStatus } from "../../../redux/misc";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";

const TopInfoAndDropdown = ({
  showLiveDateEditIcon = true,
  refreshData,
  passData = () => {},
}) => {
  const dispatch = useDispatch();
  const [data, setData] = useState({});
  const [searchParams] = useSearchParams();
  const selectedInterestID = searchParams.get("interest");

  useEffect(() => {
    getData();
  }, [refreshData]);

  const getData = async () => {
    const payload = {
      organisation_interest_id: +selectedInterestID,
    };
    const response = await apiCallPost(
      URLS.POST_PLAN_STATUS_DATA,
      payload,
      true
    );
    if (response?.data?.status === "success") {
      const data = response?.data?.data;
      passData(data);
      setData({
        role: data?.role_title || "",
        category: data?.category_title || "",
        transaction: data?.transaction_type_title || "",
        version: data?.api_version_title || "",
        liveDate: data?.expected_live_date || "",
        status: data?.onboarding_stage_text || "",
      });
      dispatch(onBoardingStatus(data?.onboarding_stage_text || ""));
    }
  };

  return (
    <div className="mb-24p border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap items-center lg:justify-between">
      <div className="flex flex-wrap items-center">
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              Role -
            </span>
            <span className="block">{data?.role || ""}</span>
          </div>
        </div>
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              Domain -
            </span>
            <span className="block">{data?.category || ""}</span>
          </div>
        </div>
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              Transaction Type -
            </span>
            <span className="block">{data?.transaction || ""}</span>
          </div>
        </div>
        <div className="relative py-12p mx-12p ">
          <div className="text-sm font-bold text-[#484D68] flex cursor-pointer">
            <span className="text-colorGrey font-normal mr-10p shrink-0">
              API -
            </span>
            <span className="block">{data?.version || ""}</span>
          </div>
        </div>
        {data?.liveDate && data.status !== "Live" && (
          <div className="py-10p mx-12p">
            <div className="text-sm font-bold text-[#12B76A] flex items-center">
              <span className="text-colorGrey font-normal mr-10p shrink-0">
                Expected live date :
              </span>
              {moment(data?.liveDate).format("DD/MM/YYYY")}
              {showLiveDateEditIcon && (
                <Link
                  to={`/integration-journey-create-plan?interest=${selectedInterestID}`}
                  className="ml-10p cursor-pointer"
                >
                  <EditIcon width="20px" height="20px" />
                </Link>
              )}
            </div>
          </div>
        )}
        {data.status === "Live" && (
          <div className="text-sm font-bold text-colorGreen mx-12p">
            You are live for this interest!
          </div>
        )}
      </div>
      {data?.status && (
        <div className="mx-12p py-10p">
          <div className={getStagingColor(data?.status)}>{data?.status}</div>
        </div>
      )}
    </div>
  );
};

export default TopInfoAndDropdown;
