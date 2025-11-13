import React, { useEffect, useState } from "react";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import RegModalListing from "./RegistryModalListing";

const RegistryModal = ({ expandData }) => {
  let subscribeId;

  const [modalData, setModalData] = useState({});
  const [subsId, setSubsId] = useState("");
  const [parenTab, setParenTab] = useState([]);
  const [activeParenTab, setActiveParenTab] = useState("");
  const [currentSubID, setCurrentSubID] = useState("stage_subscriber_id");

  useEffect(() => {
    subscribeId =
      expandData?.stage_subscriber_id?.length > 0
        ? expandData?.stage_subscriber_id?.[0]?.split(",")[0]
        : expandData?.preprod_subscriber_id?.length > 0
        ? expandData?.preprod_subscriber_id?.[0]?.split(",")[0]
        : expandData?.betaprod_subscriber_id?.length > 0
        ? expandData?.betaprod_subscriber_id?.[0]?.split(",")[0]
        : null;

    setSubsId(subscribeId);

    if (expandData.stage_subscriber_id.length > 0) {
      setActiveParenTab("Staging");
      setCurrentSubID("stage_subscriber_id");
    } else if (expandData.preprod_subscriber_id.length > 0) {
      setActiveParenTab("Preprod");
      setCurrentSubID("preprod_subscriber_id");
    } else if (expandData.betaprod_subscriber_id.length > 0) {
      setActiveParenTab("Prod");
      setCurrentSubID("betaprod_subscriber_id");
    }
  }, [expandData]);

  useEffect(() => {
    if (subsId) {
      getModalRegistryData(subsId);
    }
  }, [subsId, activeParenTab]);

  useEffect(() => {
    const _parenTab = [];
    if (expandData.stage_subscriber_id.length) {
      _parenTab.push({ name: "Staging", key: "stage_subscriber_id" });
    }
    if (expandData.preprod_subscriber_id.length) {
      _parenTab.push({ name: "Preprod", key: "preprod_subscriber_id" });
    }
    if (expandData.betaprod_subscriber_id.length) {
      _parenTab.push({ name: "Prod", key: "betaprod_subscriber_id" });
    }
    setParenTab(_parenTab);
    if (expandData.stage_subscriber_id.length) {
      setActiveParenTab("Staging");
      return;
    }
    if (expandData.preprod_subscriber_id.length) {
      setActiveParenTab("Preprod");
      return;
    }
    if (expandData.betaprod_subscriber_id.length) {
      setActiveParenTab("Prod");
      return;
    }
  }, []);

  const getModalRegistryData = async (id) => {
    let payload = {
      stage:
        activeParenTab === "Staging" ? 1 : activeParenTab === "Preprod" ? 2 : 3,
      subscriber_id: id || null,
      organisation_interest_id: expandData?.organisation_interest_id,
    };
    const res = await apiCallPost(URLS.NP_REGISTRY_MODAL, payload);
    if (res?.status === 200 && res?.data?.data) {
      setModalData(res?.data?.data);
    }
  };

  const subsIdChangeHandler = (id) => {
    setSubsId(id.trim());
  };

  const parentActiveTabHandler = (tab) => {
    setActiveParenTab(tab.name);
    const _tab = expandData[tab.key][0].split(",")[0]?.trim();

    setSubsId(_tab);
    setCurrentSubID(tab.key);
  };

  return (
    <>
      <div className="px-1 py-8p mb-24p border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap md:gap-x-24p">
        <div className="w-full md:w-[calc(50%-13px)] my-6p">
          <span className="text-colorDarkGrey mr-8p">Entity Name:</span>
          <span className=" font-bold text-[#484D68]">
            {expandData?.organisation_name}
          </span>
        </div>
        <div className="w-full md:w-[calc(50%-13px)] my-6p">
          <span className="text-colorDarkGrey mr-8p">Role:</span>
          <span className="font-bold text-[#484D68]">
            {expandData?.role_name}
          </span>
        </div>

        <div className="w-full md:w-[calc(50%-13px)] my-6p">
          <span className="text-colorDarkGrey mr-8p">Domain:</span>
          <span className="font-bold text-[#484D68]">
            {expandData.category_name}
          </span>
        </div>
        <div className="w-full md:w-[calc(50%-13px)] my-6p">
          <span className="text-colorDarkGrey mr-8p">Transaction Type:</span>
          <span className="font-bold text-[#484D68]">
            {expandData.transaction_type}
          </span>
        </div>
        <div className="w-full md:w-[calc(50%-13px)] my-6p">
          <span className="text-colorDarkGrey mr-8p">API:</span>
          <span className="font-bold text-[#484D68]">
            {expandData.api_version}
          </span>
        </div>
        <div className="w-full md:w-[calc(50%-13px)] my-6p">
          <span className={getStagingColor(expandData.onboarding_stage_text)}>
            {expandData.onboarding_stage_text}
          </span>
        </div>
      </div>
      <div className="mb-1 tabs flex gap-x-24p overflow-x-auto overflow-y-hidden hide-scrollbar">
        {parenTab?.map((tab, i) => {
          return (
            <div
              className={`tab text-left relative py-10p cursor-pointer hover:text-colorLightBlack focus:outline-none text-sm shrink-0 ${
                tab.name === activeParenTab
                  ? "active text-colorLightBlack border-b border-colorLightBlack font-bold"
                  : "font-normal text-colorDarkGrey"
              }`}
              onClick={() => parentActiveTabHandler(tab)}
              key={i}
            >
              {tab.name}
            </div>
          );
        })}
      </div>
      <div className="mb-8p block text-sm text-colorDarkGrey ">
        Subscribed IDs
      </div>
      <div className="mb-1 tabs flex gap-8p overflow-x-auto overflow-y-hidden hide-scrollbar">
        {expandData?.[currentSubID]?.[0]?.split(",")?.map((tab, i) => {
          return (
            <div
              className={`tab rounded-[8px] cursor-pointer text-center py-[11px] px-12p hover:text-colorDarkBlue focus:outline-none text-xs font-bold border border-colorGreyLight shrink-0 ${
                tab?.trim() == subsId?.trim()
                  ? "active text-colorDarkBlue bg-colorDarkBlue/[0.06] border-colorDarkBlue/[0.06]"
                  : "text-colorDarkGrey border-colorGreyLight"
              }`}
              onClick={() => subsIdChangeHandler(tab)}
              key={i}
            >
              {tab}
            </div>
          );
        })}
      </div>
      <RegModalListing modalData={modalData} />
    </>
  );
};

export default RegistryModal;
