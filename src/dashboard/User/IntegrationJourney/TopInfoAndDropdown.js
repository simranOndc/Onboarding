import moment from "moment";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import EditIcon from "../../../common/icons/EditIcon";
import { onBoardingStatus } from "../../../redux/misc";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor, isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";

/**
 * A functional React component that displays a summary card with information
 * about a selected interest, such as role, domain, transaction type, API version,
 * and expected live date. It also provides dropdown options for interaction.
 *
 * @param {boolean} showLiveDateEditIcon - Controls the visibility of the edit icon for live date.
 * @param {boolean} refreshData - Trigger for refreshing the component's data.
 * @param {function} passData - Callback to pass data back to the parent component.
 */
const TopInfoAndDropdown = ({
  showLiveDateEditIcon = true,
  refreshData,
  passData = () => {},
  setIsChangeDate = () => {},
}) => {
  const dispatch = useDispatch();
  const [data, setData] = useState({});
  const [searchParams] = useSearchParams();
  const selectedInterestID = searchParams.get("interest");

  // Fetch data whenever the component mounts or `refreshData` changes
  useEffect(() => {
    getData();
  }, [refreshData]);

  /**
   * Fetch data for the selected interest and update the state.
   */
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
      // Update local state with received data
      setData({
        role: data?.role_title || "",
        category: data?.category_title || "",
        transaction: data?.transaction_type_title || "",
        version: data?.api_version_title || "",
        liveDate: data?.expected_live_date || "",
        status: data?.onboarding_stage_text || "",
        mapped_service_provide: data?.mapped_service_provide || "",
      });
      dispatch(onBoardingStatus(data?.onboarding_stage_text || ""));
    }
  };

  return (
    <div className="mb-24p border border-orangeColor bg-orangeColor/20 rounded w-full flex items-center lg:justify-between">
      <div className="w-full flex flex-wrap items-center">
        <div className="w-full md:w-[66%] flex flex-wrap">
          <div className="relative py-12p mx-12p ">
            <div className="text-sm flex cursor-pointer">
              <span className="text-[#838383] font-normal mr-10p shrink-0">
                Role:
              </span>
              <span className="block font-bold text-[#484D68]">
                {data?.role || "-"}
              </span>
            </div>
          </div>
          <div className="relative py-12p mx-12p ">
            <div className="text-sm flex cursor-pointer">
              <span className="text-[#838383] font-normal mr-10p shrink-0">
                Domain:
              </span>
              <span className="block font-bold text-[#484D68]">
                {data?.category || "-"}
              </span>
            </div>
          </div>
          <div className="relative py-12p mx-12p ">
            <div className="text-sm flex cursor-pointer">
              <span className="text-[#838383] font-normal mr-10p shrink-0">
                Transaction Type:
              </span>
              <span className="block font-bold text-[#484D68]">
                {data?.transaction || "-"}
              </span>
            </div>
          </div>
          <div className="relative py-12p mx-12p ">
            <div className="text-sm flex cursor-pointer">
              <span className="text-[#838383] font-normal mr-10p shrink-0">
                API:
              </span>
              <span className="block font-bold text-[#484D68]">
                {data?.version || "-"}
              </span>
            </div>
          </div>
        </div>
        {data?.liveDate && data.status !== "Live" && (
          <div className="py-10p mx-12p">
            <div className="text-sm font-bold text-[#12B76A] flex items-center">
              <span className="text-[#838383] font-normal mr-10p shrink-0">
                Expected live date :
              </span>
              {moment(data?.liveDate).format("DD/MM/YYYY")}
              {showLiveDateEditIcon && (
                <span
                  // to={`/integration-journey-create-plan?interest=${selectedInterestID}`}
                  className="ml-10p cursor-pointer"
                  onClick={() => setIsChangeDate()}
                >
                  <EditIcon width="20px" height="20px" />
                </span>
              )}
            </div>
          </div>
        )}
        {data.status === "Live" && (
          <div className="py-10p text-sm font-bold text-colorGreen mx-12p">
            You are live for this interest!
          </div>
        )}
        {data?.status && (
          <div className="mx-12p py-10p">
            <div className={getStagingColor(data?.status)}>{data?.status}</div>
          </div>
        )}

        <div className="py-10p mx-12p">
          <div className="text-sm font-bold flex items-center">
            <span className="text-[#838383] font-normal mr-10p shrink-0">
              Mapped Service Provider(s):
            </span>
            {isEmpty(data?.mapped_service_provide) ? (
              "None"
            ) : (
              <>
                {data?.mapped_service_provide?.map((item, index) => (
                  <span className="mr-[3px] text-[#484D68]" key={index}>
                    {item}
                    {index !== data?.mapped_service_provide?.length - 1 && ","}
                  </span>
                ))}
              </>
            )}
            <Link to="/service-provider" className="ml-10p cursor-pointer">
              <EditIcon width="20px" height="20px" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopInfoAndDropdown;
