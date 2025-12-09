import moment from "moment";
import { useState } from "react";
import NBBLIntegration from "../../../common/NBBL";
import { ToastMessages, ToastSucessMsg } from "../../../common/ToastMessages";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import SuspendPopup from "../ManageInteration/ManageNpProfile/SuspendPopup";
import AuthorisedSignatoryTabs from "./AuthorisedSignatoryTabs";
import BasicInfoDetails from "./BasicInfoDetails";
import ConfigDetails from "./Configuration Details/index";
import NetworkRegistry from "./NetworkRegistry/Index";
import RoleSpecific from "./RoleSpecific";
import { tabData } from "./utility";

const Tabs = ({
  profileDetails,
  getDetails,
  selectedData,
  getRoleSpecific, // fetching data for role specific informaton tab
  roleSpecificData, // initila data for role
  setCurrentPage,
  setViewPage,
}) => {
  const [tabsData, setTabsData] = useState(tabData);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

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

  const selectedTab = tabsData?.find((tab) => tab.selected)?.name;

  const handlePopup = () => {
    let text =
      "Are you sure, you want to Revoke Suspension of this Organization?";
    let title = "Revoke";
    ToastMessages(text, "", title, "No", "Yes").then(async (value) => {
      if (value === true) {
        const body = {
          organisation_id: selectedData.organisation_details.organisation_id,
          is_suspended: 0,
        };
        const res = await apiCallPost(URLS.ADMIN_SUSPEND_NP_USER, body, true);
        if (res?.data?.data) {
          let message = res.data?.data?.message;
          setIsSuccess(true);
          setShowMsg(message);
          getDetails();
        }
      }
    });
  };

  const saveHandler = async (date) => {
    const body = {
      organisation_id: selectedData.organisation_details.organisation_id,
      is_suspended: 1,
      suspend_date: moment(date).format("YYYY-MM-DD"),
    };
    const res = await apiCallPost(URLS.ADMIN_SUSPEND_NP_USER, body, true);
    if (res?.data?.data) {
      setIsPopupOpen(false);
      let errorMessage = res.data?.data?.message;
      setIsSuccess(true);
      setShowMsg(errorMessage);
      getDetails();
    }
  };
  return (
    <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite">
      <div className="flex flex-wrap items-center justify-between gap-8p mb-1">
        <nav className="tabs flex gap-8p overflow-x-auto overflow-y-hidden hide-scrollbar">
          {tabsData.map((tab) => {
            return (
              <button
                key={tab.uniID}
                id={tab.uniID ? tab.uniID : ""}
                onClick={() => changeTab(tab.id)}
                className={` ${
                  tab.selected
                    ? "active text-colorDarkBlue bg-colorDarkBlue/[0.06] border-colorDarkBlue/[0.06]"
                    : "text-colorLightBlack border-colorGreyLight"
                } tab rounded-[8px] text-center py-[11px] px-12p hover:text-colorDarkBlue focus:outline-none text-xs font-bold border shrink-0`}
              >
                {tab.name}
              </button>
            );
          })}
        </nav>
        <div className="flex flex-wrap items-center">
          <span
            onClick={() => {
              setViewPage("view-interest-page");
              setCurrentPage("view-interest-page");
            }}
            className=" text-sm font-bold text-colorDarkBlue cursor-pointer"
          >
            View Interests & Users
          </span>
          <span className="text-colorGreyLight pl-2p pr-2p">|</span>
          {profileDetails?.organisation?.is_suspended ? (
            <span
              onClick={handlePopup}
              className=" text-sm font-bold text-colorDarkBlue cursor-pointer"
            >
              Revoke
            </span>
          ) : (
            <span
              onClick={() => setIsPopupOpen(true)}
              className=" text-sm font-bold text-colorDarkBlue cursor-pointer"
            >
              Suspend NP
            </span>
          )}
        </div>
      </div>
      <div id="panels" className="">
        <div
          className={`panel-1 tab-content ${
            selectedTab === "Basic Information" ? "active" : ""
          }`}
        >
          <BasicInfoDetails selectedData={selectedData} />
        </div>
        <div
          className={`panel-2 tab-content ${
            selectedTab === "NP Agreement" ? "active" : ""
          }`}
        >
          <AuthorisedSignatoryTabs selectedData={selectedData} />
        </div>
        <div
          className={`panel-3 tab-content ${
            selectedTab === "NBBL Integration Details" ? "active" : ""
          }`}
        >
          {/* NNBL common component calling with admin prop as true with all APIs */}
          <NBBLIntegration
            admin={true}
            orgId={selectedData?.organisation_details?.organisation_id}
          />
        </div>
        <div
          className={`panel-4 tab-content ${
            selectedTab === "Role Specific Information" ? "active" : ""
          }`}
        >
          <RoleSpecific
            getRoleSpecific={getRoleSpecific}
            roleSpecificData={roleSpecificData} // inital data
          />
        </div>
        <div
          className={`panel-4 tab-content ${
            selectedTab === "Business Profile Info" ? "active" : ""
          }`}
        >
          <ConfigDetails selectedData={selectedData} />
        </div>
        <div
          className={`panel-5 tab-content ${
            selectedTab === "Network Registry" ? "active" : ""
          }`}
        >
          <NetworkRegistry selectedDatas={selectedData} />
        </div>
      </div>
      {isPopupOpen && (
        <SuspendPopup
          handleClosePopup={() => setIsPopupOpen(false)}
          saveHandler={saveHandler}
        />
      )}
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

export default Tabs;
