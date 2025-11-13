import React, { useState } from "react";
import DetailsListing from "./DetailsListing";
import OffersListing from "./OffersListing";
import { tabData } from "./utils";

const OperationsDetails = ({ entityId }) => {
  const [tabsData, setTabsData] = useState(tabData);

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
  return (
    <>
      <div className="mb-1 text-base font-bold text-colorLightBlack">
        Operations Details
      </div>

      <div className="flex overflow-x-auto overflow-y-hidden hide-scrollbar w-full mb-10p">
        <nav className="tabs flex flex-auto gap-20p items-center relative shrink-0">
          {tabsData.map((tab) => {
            return (
              <button
                key={tab.uniID}
                id={tab.uniID ? tab.uniID : ""}
                onClick={() => changeTab(tab.id)}
                className={` ${
                  tab.selected
                    ? "active text-colorLightBlack border-b border-colorLightBlack font-bold"
                    : "border-b border-transparent font-normal"
                } tab relative  text-colorDarkGrey pt-10p pb-[11px] hover:text-colorLightBlack focus:outline-none text-sm `}
              >
                {tab.name}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="panels">
        <div
          className={`tab-content ${selectedTab === "Details" ? "active" : ""}`}
        >
          <DetailsListing entityId={entityId} />
        </div>
        <div
          className={`tab-content ${selectedTab === "Offers" ? "active" : ""}`}
        >
          <OffersListing entityId={entityId} />
        </div>
      </div>
    </>
  );
};

export default OperationsDetails;
