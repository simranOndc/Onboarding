import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import CreateTicketCompliance from "./CreateTicketCompliance";
import CreateTicketPortal from "./CreateTicketPortal";
import CreateTicketProduction from "./CreateTicketProduction";
import { tabData } from "./utils";

const CreateTicket = () => {
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [tabsData, setTabsData] = useState(tabData);
  const userData = useSelector((state) => state?.userDetails?.user) || {};
  const [config, setConfig] = useState([]);
  const [np, setNp] = useState([]);

  // Function to fetch dropdown data for configuration and NP list
  const getDropDownData = async () => {
    const payload = {
      user_id: userData.user_id,
      organisation_id: null,
    };
    // API call to fetch ticket configuration metadata
    const res = await apiCallPost(
      URLS?.TICKET_CONFIG_META,
      payload,
      true,
      true
    );

    if (res.status === 200) {
      // Get Configuration list from response
      const configArray = [];
      res?.data?.data?.org_congif?.map((configItem) => {
        configArray.push({
          value:
            configItem?.roles?.role_name +
            "-" +
            configItem?.categories?.name +
            "-" +
            configItem?.transaction_types.name,
          label:
            configItem?.roles?.role_name +
            "-" +
            configItem?.categories?.name +
            "-" +
            configItem?.transaction_types.name,
        });
      });
      setConfig(configArray);

      // Get NP list from response
      const npArray = [];
      res?.data?.data?.NP_list?.map((npItem) => {
        npArray.push({
          id: npItem?.organisation_id,
          value: npItem?.reference_ticketing_group_id,
          label: npItem?.organisation_name + "-" + npItem?.organisation_id,
        });
      });
      setNp(npArray);
    }
  };

  // useEffect to fetch tab data and dropdown data on component mount
  useEffect(() => {
    getTabData();
    getDropDownData();
  }, []);

  // Function to get and set active tab data
  const getTabData = async (selected) => {
    // Find the index of the currently selected tab
    const tabIndex =
      tabsData.findIndex((item) => item.selected === true) !== -1
        ? tabsData.findIndex((item) => item.selected === true)
        : 0;
    const activeIndex = selected || tabIndex || 0;

    // Update the tab data based on the selected tab
    const data = tabData;
    if (data?.data?.status === "success") {
      const arr = data.data.data;
      const updatedTabData = arr.map((tab, index) => {
        return {
          ...tab,
          selected: index === activeIndex,
        };
      });
      setTabsData(updatedTabData);
    }
  };

  // Function to handle tab change event
  const changeTab = (id) => {
    const _tabsData = JSON.parse(JSON.stringify(tabsData));
    const updatedData = _tabsData.map((tab) => {
      if (tab.id === id) {
        return { ...tab, selected: true };
      } else {
        return { ...tab, selected: false };
      }
    });
    setTabsData(updatedData);
  };

  // Find the name of the currently selected tab
  const selectedTab = tabsData?.find((tab) => tab.selected)?.name;

  return (
    <div className="body-bg-gray pb-2 pt-24p ">
      <div className="container">
        <div className="font-bold text-xl text-colorLightBlack mb-1">
          Raise Ticket
        </div>
        <div className="rounded-[20px] p-12p lg:p-24p mb-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite">
          <div className="font-bold text-md text-colorLightBlack mb-1">
            Raise Ticket
          </div>
          <div className="relative w-full overflow-x-auto overflow-y-hidden hide-scrollbar mb-1">
            <nav className="tabs flex flex-auto gap-8p items-center relative shrink-0">
              {tabsData.map((tab) => {
                return (
                  <button
                    key={tab.uniID}
                    id={tab.uniID ? tab.uniID : ""}
                    onClick={() => changeTab(tab.id)}
                    className={`${tab.disable && "disable"}   ${
                      tab.selected
                        ? "active text-colorDarkBlue bg-colorDarkBlue/[0.06] border-colorDarkBlue/[0.06]"
                        : " text-colorDarkGrey  border-colorGreyLight"
                    } tab text-center font-bold p-12p border hover:text-colorDarkBlue focus:outline-none text-xs shrink-0 rounded-[8px] `}
                  >
                    {tab.name}
                  </button>
                );
              })}
            </nav>
          </div>

          <div
            className={`panel-1 tab-content ${
              selectedTab === "Issues Related to Portal" ? "active" : ""
            }`}
          >
            <CreateTicketPortal
              setShowMsg={setShowMsg}
              setIsSuccess={setIsSuccess}
            />
          </div>
          <div
            className={`panel-2 tab-content ${
              selectedTab === "Issues Related to Production" ? "active" : ""
            }`}
          >
            <CreateTicketProduction
              configOptions={config}
              npOptions={np}
              setShowMsg={setShowMsg}
              setIsSuccess={setIsSuccess}
            />
          </div>
          <div
            className={`panel-2 tab-content ${
              selectedTab === "Issues Related to Compliance" ? "active" : ""
            }`}
          >
            <CreateTicketCompliance
              configOptions={config}
              npOptions={np}
              setShowMsg={setShowMsg}
              setIsSuccess={setIsSuccess}
            />
          </div>
        </div>
      </div>
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
        />
      )}
    </div>
  );
};

export default CreateTicket;
