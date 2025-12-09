import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AngleArrowWcircleIcon from "../../../../common/icons/AngleArrowWcircleIcon";
import BackArrowIcon from "../../../../common/icons/BackArrowIcon";
import FillAngleArrowWcircleIcon from "../../../../common/icons/FillAngleArrowWcircleIcon";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import CompliancesSummary from "./CompliancesSummary";
import TopInfoAndDropdown from "./TopInfoAndDropdown";
import { ViewCompliancesBox } from "./styled";

const ViewCompliances = () => {
  const [summaryData, setSummaryData] = useState([]);
  const [metaData, setMetaData] = useState({});
  const [activeTabData, setActiveTabData] = useState({});
  const [pinkStrip, setPinkStrip] = useState({});
  const navigate = useNavigate();
  const location = useLocation();
  const data = location.state; // Data passed from the previous route

  // Fetch data when component mounts
  useEffect(() => {
    getData();
  }, []);

  // Function to fetch compliance data from API
  const getData = async () => {
    let payload = {
      organisation_interest_id: data?.organisation_interest_id,
      module: data?.module_name === "TYPE" ? data?.module : "",
    };
    const res = await apiCallPost(
      URLS.COMPLIANCE_SUMMARY_SUPPORT,
      payload,
      true
    );
    if (res?.data?.data) {
      const arr = res?.data?.data?.data;
      setActiveTabData(arr[0]);
      setSummaryData(arr);
      const data = res?.data?.data;
      delete data.data;
      setMetaData(data);
      setPinkStrip({
        role_title: data?.role_title,
        category_title: data?.category_title,
        transaction_type_title: data?.transaction_type_title,
        api_version_title: data?.api_version_title,
        totalGreenCount: data?.totalGreenCount,
        totalOrangeCount: data?.totalOrangeCount,
        totalRedCount: data?.totalRedCount,
      });
    }
  };

  // Navigate back to the manage compliances page
  const backHandler = () => {
    navigate("/manage-compliances", { state: { ...data } });
  };

  // Redirect if no data is present
  if (data === null) {
    navigate("/manage-compliances");
  }

  return (
    <div className="body-bg-gray pb-2 pt-24p">
      <div className="container">
        <div className="flex flex-wrap justify-between gap-[10px] xl:gap-1 mb-14p">
          <div className="font-bold text-xl text-colorLightBlack">
            <span
              onClick={() => backHandler()}
              className="cursor-pointer w-24p h-24p inline-block bg-light bg-colorGreyLight mr-12p text-center leading-18p rounded"
            >
              <BackArrowIcon />
            </span>
            Manage Compliances
          </div>
        </div>

        <TopInfoAndDropdown pinkStrip={pinkStrip} />
        {summaryData?.map((summary, i) => {
          const active = summary.key === activeTabData.key;
          if (summaryData?.[i]?.module === 0) return <></>;
          return (
            <ViewCompliancesBox
              key={summary?.key}
              className="rounded-[20px] p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite w-full mb-1"
            >
              <div className="flex flex-wrap items-center gap-1 relative">
                <div className=" w-full md:w-5/12 md:pr-1 font-bold text-colorLightBlack">
                  {summary.name}
                </div>
                <div className="w-full md:w-2/12 flex md:justify-center">
                  <div className="flex gap-12p">
                    <div className="flex items-center">
                      <div className="w-16p h-16p bg-colorRed rounded-[3px]"></div>
                      <span className="ml-4p text-sm font-bold text-colorDarkGrey">
                        {summary.redCount}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-16p h-16p bg-bgDarkYellow rounded-[3px]"></div>
                      <span className="ml-4p text-sm font-bold text-colorDarkGrey">
                        {summary.orangeCount}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-16p h-16p bg-colorGreen rounded-[3px]"></div>
                      <span className="ml-4p text-sm font-bold text-colorDarkGrey">
                        {summary.greenCount}
                      </span>
                    </div>
                  </div>
                </div>
                <div className=" absolute top-[50%] translate-y-[-50%] right-0 z-[1] cursor-pointer">
                  {active ? (
                    <div onClick={() => setActiveTabData({})}>
                      <FillAngleArrowWcircleIcon />
                    </div>
                  ) : (
                    <div onClick={() => setActiveTabData(summary)}>
                      <AngleArrowWcircleIcon
                        width="20"
                        height="20"
                        className=" rotate-[-90deg]"
                      />
                    </div>
                  )}
                </div>
              </div>
              {active ? (
                <CompliancesSummary
                  activeTabData={activeTabData}
                  backData={data}
                  metaData={metaData}
                />
              ) : (
                ""
              )}
            </ViewCompliancesBox>
          );
        })}
      </div>
    </div>
  );
};

export default ViewCompliances;
