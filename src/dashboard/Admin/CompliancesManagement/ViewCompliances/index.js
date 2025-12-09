import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AngleArrowWcircleIcon from "../../../../common/icons/AngleArrowWcircleIcon";
import BackArrowIcon from "../../../../common/icons/BackArrowIcon";
import FillAngleArrowWcircleIcon from "../../../../common/icons/FillAngleArrowWcircleIcon";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import CompliancesSummary from "./CompliancesSummary";
import ConfigurationComplianceAdmin from "./ConfigurationCompliance";
import { ViewCompliancesBox } from "./styled";
import TopInfoAndDropdown from "./TopInfoAndDropdown";

const ViewCompliancesAdmin = () => {
  const [summaryData, setSummaryData] = useState([]);
  const [metaData, setMetaData] = useState({});
  const [activeTabData, setActiveTabData] = useState({});
  const navigate = useNavigate();
  const location = useLocation();
  const [summeryView, setSummeryView] = useState(true);
  const [plansetPayload, setPlansetPayload] = useState({});

  const searchParams = location?.state;

  useEffect(() => {
    if (searchParams?.organisation_id) {
      getData();
    } else {
      navigate(location.pathname);
    }
  }, [searchParams]);

  useEffect(() => {
    return () => {
      document.body.classList.remove("compliance-hide-sidebar");
    };
  }, []);

  const redirectPlanset = (data) => {
    const payload = {
      module: activeTabData.key == "liveOperationSummary" ? 1 : 0,
      vertical_type: data.vertical_type,
      organisation_id: searchParams?.organisation_id,
      organisation_interest_id: searchParams?.organisation_interest_id,
    };
    if (data.status) {
      payload.status = data.status;
    }
    document.body.classList.add("compliance-hide-sidebar");
    setSummeryView(false);
    setPlansetPayload(payload);
  };

  const getData = async () => {
    let payload = {
      organisation_id: searchParams?.organisation_id,
      organisation_interest_id: searchParams?.organisation_interest_id,
      module: searchParams?.module_name === "TYPE" ? searchParams?.module : "",
    };

    const res = await apiCallPost(URLS.ADMIN_COMPLIANCE_SUMMARY, payload, true);
    if (res?.data?.data) {
      const arr = res?.data?.data?.data;
      setActiveTabData(arr[0]);
      setSummaryData(arr);
      const data = res?.data?.data;
      delete data.data;
      setMetaData(data);
    }
  };

  const backHandler = () => {
    navigate("/admin/verify-compliances-configuration", {
      state: { ...searchParams?.backData, typeID: searchParams?.typeID },
    });
  };

  const backViewButton = () => {
    setSummeryView(true);
    document.body.classList.remove("compliance-hide-sidebar");
  };

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <div className="flex flex-wrap justify-between gap-[10px] xl:gap-1 mb-14p">
        <div className="font-bold text-xl text-colorLightBlack">
          <span
            onClick={() => (summeryView ? backHandler() : backViewButton())}
            className="cursor-pointer w-24p h-24p inline-block bg-light bg-colorGreyLight mr-12p text-center leading-18p rounded"
          >
            <BackArrowIcon />
          </span>
          {summeryView ? "Manage Compliances" : "Verify Compliances"}
        </div>
      </div>

      <TopInfoAndDropdown metaData={metaData} />

      {summeryView ? (
        summaryData?.map((summary, i) => {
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
                  redirectPlanset={redirectPlanset}
                />
              ) : (
                ""
              )}
            </ViewCompliancesBox>
          );
        })
      ) : (
        <ConfigurationComplianceAdmin
          dataSet={plansetPayload}
          getDetails={getData}
        />
      )}
    </div>
  );
};

export default ViewCompliancesAdmin;
