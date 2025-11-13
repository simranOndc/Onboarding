import React, { useState } from "react";
import Breadcrum from "../../../common/breadCrum";
import { ENV_ACCESS_TABS } from "../../../utils/common";
import EnvAccessRequest from "./EnvAccessRequest";
import ActivityHistory from "./EnvAccessRequest/ActivityHistory";
import { StagInputsJSON, inputsJSON } from "./utils";

const RequirementsRequests = () => {
  const [tabsData, setTabsData] = useState(
    ENV_ACCESS_TABS.filter((tab) => tab.id !== 0).map((tab, index) => ({
      ...tab,
      selected: index === 0,
    }))
  );
  const selectedTabId = tabsData?.find((tab) => tab.selected)?.id;
  const [isOpenActivityHistory, setIsOpenActivityHistory] = useState(false);
  const [filterInputs, setFilterInputs] = useState(
    selectedTabId == 2
      ? JSON.parse(JSON.stringify(inputsJSON))
      : JSON.parse(JSON.stringify(StagInputsJSON))
  );
  const [resetSearch, setResetSearch] = useState(false);
  const [searchKey, setSearchKey] = useState("");
  const [isChangeTab, setIsChangeTab] = useState(false);

  const changeTab = (id) => {
    setIsChangeTab(true);
    setSearchKey("");
    setResetSearch(!resetSearch);
    setIsOpenActivityHistory(false);
    let _temp =
      id == 2
        ? JSON.parse(JSON.stringify(inputsJSON))
        : JSON.parse(JSON.stringify(StagInputsJSON));
    setFilterInputs(_temp);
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

  return (
    <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
      <Breadcrum />
      <div className="flex flex-wrap pb-1 justify-between gap-1">
        <div className="font-bold text-xl leading-30p text-colorLightBlack">
          Environment Access Request
        </div>
      </div>
      <div className="flex overflow-x-auto overflow-y-hidden hide-scrollbar w-full  mb-20p">
        <nav className="tabs flex flex-wrap gap-8p relative shrink-0">
          {tabsData.map((tab) => {
            return (
              <button
                key={tab.id}
                id={tab.id ? tab.id : ""}
                onClick={() => changeTab(tab.id)}
                className={`${tab.disable && "disable"}   ${
                  tab.selected
                    ? "active bg-colorDarkBlue/10 border border-colorDarkBlue/10 text-colorDarkBlue"
                    : "text-colorDarkGrey bg-white border border-colorGreyLight"
                } 
                tab text-center relative py-12p text-xs font-bold  rounded-[8px] px-12p shrink-0`}
              >
                {tab.name}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
        {!isOpenActivityHistory && (
          <EnvAccessRequest
            searchKey={searchKey}
            setSearchKey={setSearchKey}
            resetSearch={resetSearch}
            filterInputs={filterInputs}
            setFilterInputs={setFilterInputs}
            selectedTabId={selectedTabId}
            setIsOpenActivityHistory={setIsOpenActivityHistory}
            isChangeTab={isChangeTab}
          />
        )}
        {isOpenActivityHistory && (
          <ActivityHistory
            selectedTabId={selectedTabId}
            changeTab={changeTab}
            isOpenActivityHistory={isOpenActivityHistory}
          />
        )}
      </div>
    </div>
  );
};

export default RequirementsRequests;
