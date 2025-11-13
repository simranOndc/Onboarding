import moment from "moment/moment";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import DoughnutChart from "../../../common/doughnutChart";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor, isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import ContentList from "./ContentList";
import { NPComplianceBox } from "./styled";
import { tailwindClass } from "./tailwindClasses";

const CompliancesManagement = () => {
  // Hooks for navigation and location
  const location = useLocation();
  const navigate = useNavigate();
  let backData = location.state;

  const [complianceData, setComplianceData] = useState({});
  const [chartData, setChartData] = useState({});
  const [roleTab, setRoleTab] = useState([]);
  const [typeTab, setTypeTab] = useState([]);
  const [activeTab, setActiveTab] = useState("");
  const [complianceHeader, setComplianceHeader] = useState({});
  const [module, setModule] = useState(
    backData?.module_name ? backData?.module_name : ""
  );
  const [loader, setLoader] = useState(false);
  const [defaultId, setDefaultId] = useState("");
  const [pageErr, setPageErr] = useState(true);

  // Fetch initial data
  useEffect(() => {
    getHedaderData();
    getRoleTabs();
  }, []);

  // Check network status to display error or not
  useEffect(() => {
    if (
      complianceHeader?.network_status?.toLowerCase() === "live" ||
      complianceHeader?.network_status === "Advance Stage"
    ) {
      setPageErr(false);
    }
  }, [complianceHeader?.network_status]);

  // Fetch header data for compliance management
  const getHedaderData = async () => {
    const response = await apiCallPost(URLS.COMPLIANCE_MANAGEMENT_HEADER, {});
    setComplianceHeader(response?.data?.data);
    if (response?.data?.data) {
      let data = response?.data?.data;
      setChartData({
        labels: [],
        datasets: [
          {
            label: "",
            data: [data?.compliant, data?.not_compliant, data?.due],
            backgroundColor: [
              "rgba(18, 183, 106, 1)", //green
              "rgba(225, 46, 46, 1)", //red
              "rgba(242, 156, 73, 1)", //yellow
            ],
            borderColor: [
              "rgba(18, 183, 106, 1)",
              "rgba(225, 46, 46, 1)",
              "rgba(242, 156, 73, 1)",
            ],
            borderWidth: 1,
          },
        ],
      });
    }
  };

  // Fetch role tabs and type of tabs data
  const getRoleTabs = async () => {
    const role = await apiCallPost(URLS.COMPLIANCE_MANAGEMENT_ROLE, {});
    const typeOf = await apiCallPost(URLS.COMPLIANCE_MANAGEMENT_TYPE_OF, {});
    if (role?.data?.status === "success") {
      setRoleTab(role.data.data);
      setActiveTab(
        backData?.ui_activeTab
          ? backData?.ui_activeTab
          : `role-${role.data.data[0]?.role_id}`
      );
      setDefaultId(role.data.data[0]?.role_id);
    }
    if (typeOf?.data.status === "success") {
      setTypeTab(typeOf?.data?.data);
    }
  };

  // Fetch compliance data based on selected role or type
  const getCompliance = async (id, module = "ROLE") => {
    setLoader(true);
    const payload =
      module === "ROLE" || isEmpty(module)
        ? { role_id: id || defaultId }
        : { module: id };
    const response = await apiCallPost(
      URLS.COMPLIANCE_MANAGEMENT,
      payload,
      true,
      false
    );
    if (response?.data?.status === "success") {
      setComplianceData(response?.data?.data);
      setLoader(false);
    } else {
      setLoader(false);
    }
  };

  // Handle tab switching
  const tabHandler = (item, module) => {
    navigate(location.pathname, { replace: true });
    if (module === "ROLE") {
      setActiveTab(`role-${item?.role_id}`);
      getCompliance(item.role_id, module);
      setModule("ROLE");
    } else {
      setActiveTab(`type-${item?.module}`);
      getCompliance(item.module, module);
      setModule("TYPE");
    }
  };

  return (
    <div className={tailwindClass.comp_body}>
      <NPComplianceBox className="container">
        {pageErr ? (
          <div className={tailwindClass.wrapBox}>
            <div className={tailwindClass.comp_nodata}>
              You are currently not active for any integrations
            </div>
          </div>
        ) : (
          <>
            <div className={tailwindClass.comp_main_title}>
              <span className={tailwindClass.comp_main_title_text}>
                Compliance Dashboard
              </span>
              <span className={tailwindClass.comp_main_title_date}>
                Last updated at &nbsp;
                {moment(complianceHeader?.created_at).format("DD/MM/YYYY")}
                ,&nbsp;
                {moment(complianceHeader?.created_at).format("HH:mm")}
              </span>
            </div>
            <div className={tailwindClass.wrapBox}>
              <div className={tailwindClass.comp_left_wrap}>
                <div className={tailwindClass.comp_left_1}>
                  <div className={tailwindClass.comp_left_title}>
                    {complianceHeader?.entity_name}
                  </div>
                  <div className={tailwindClass.comp_left_2}>
                    <div>
                      <div className={`${tailwindClass.comp_left_text} mb-1`}>
                        <span className="min-w-[130px] inline-flex mr-6p">
                          Organization ID:
                        </span>
                        <strong className="text-colorGrey">
                          {complianceHeader?.organisation_id}
                        </strong>
                      </div>
                      <div className={`${tailwindClass.comp_left_text} mb-1`}>
                        <span className="min-w-[130px] inline-flex mr-6p">
                          Network Status
                        </span>
                        <span
                          className={getStagingColor(
                            complianceHeader?.network_status
                          )}
                        >
                          {complianceHeader?.network_status}
                        </span>
                      </div>
                      <div className={`${tailwindClass.comp_left_text}`}>
                        <span className="min-w-[130px] inline-flex mr-6p">
                          Configurations:
                        </span>
                        <span className="text-colorGrey">
                          {complianceHeader?.configuration}
                        </span>
                      </div>
                    </div>
                    <div></div>
                  </div>
                </div>
                <div className={tailwindClass.comp_right_1}>
                  <div className={tailwindClass.comp_right_val_wrap}>
                    <div className={tailwindClass.comp_right_val}>
                      <div className={`${tailwindClass.greenBox} mr-10p`}></div>
                      Compliant &nbsp;
                      <strong className="text-colorGrey">
                        {complianceHeader?.compliant}
                      </strong>
                    </div>
                    <div className={`${tailwindClass.comp_right_val}  mt-1`}>
                      <div
                        className={`${tailwindClass.yellowBox} mr-10p`}
                      ></div>
                      Due date approaching &nbsp;
                      <strong className="text-colorGrey">
                        {complianceHeader?.due}
                      </strong>
                    </div>
                    <div className={`${tailwindClass.comp_right_val}  mt-1`}>
                      <div className={`${tailwindClass.redBox} mr-10p`}></div>
                      Non-compliant &nbsp;
                      <strong className="text-colorGrey">
                        {complianceHeader?.not_compliant}
                      </strong>
                    </div>
                  </div>
                  <div className="relative">
                    {complianceHeader?.total === 0 ? (
                      <div className="relative w-[117px] h-[117px] bg-[#ccc] top-[0] left-[0] rounded-[50%] z-[1]">
                        <span className="absolute w-[51px] h-[51px] bg-[#fff] top-[0] left-[0] right-0 bottom-0 rounded-[50%] z-[1] m-auto flex justify-center items-center">
                          {complianceHeader?.total}
                        </span>
                      </div>
                    ) : (
                      <>
                        <DoughnutChart
                          data={chartData}
                          className={"w-[118px] h-[118px]"}
                        />
                        <span className="absolute top-[0] bottom-[0] left-[0] right-[0] m-auto w-[12px] h-[12px]">
                          {complianceHeader?.total || 0}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <ContentList
              complianceData={complianceData}
              getCompliance={getCompliance}
              roleTab={roleTab}
              typeTab={typeTab}
              activeTab={activeTab}
              loader={loader}
              tabHandler={tabHandler}
              module={module}
              backData={backData}
            />
          </>
        )}
        {/* --------------- end ------------------ */}
      </NPComplianceBox>
    </div>
  );
};

export default CompliancesManagement;
