import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BackIcon from "../../../common/icons/BackIcon";
import { ENV_ACCESS_TABS } from "../../../utils/common";
import EnvAccessRequest from "./EnvAccessRequest";
import IntrestLevelRequest from "./EnvAccessRequest/InterestLevelRequest";

const EnvirornmentAccessRequest = () => {
  const navigate = useNavigate();

  // tab code start
  const [tabsData, setTabsData] = useState(
    ENV_ACCESS_TABS.filter((tab) => tab.id !== 2).map((tab, index) => ({
      ...tab,
      selected: index === 0,
    }))
  );
  const [singleInterestData, setSingleInterestData] = useState({});
  const [isShowRequestList, setIsShowrequestList] = useState(false);

  const changeTab = (id) => {
    setIsShowrequestList(false);
    setSingleInterestData({});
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

  const selectedTabId = tabsData?.find((tab) => tab.selected)?.id;

  return (
    <div className="body-bg-gray pb-2 pt-24p">
      <div className="container">
        <div className="font-bold text-xl text-colorLightBlack mb-20p">
          <span
            onClick={() => navigate(-1)}
            className="cursor-pointer mr-8p inline-block h-24p"
          >
            <BackIcon />
          </span>{" "}
          Request whitelisting in Staging registry
        </div>
        <nav className="tabs flex gap-8p items-center relative shrink-0 mb-20p overflow-y-hidden overflow-x-auto hide-scrollbar">
          {tabsData.map((tab) => {
            return (
              <button
                key={tab.uniID}
                id={tab.uniID ? tab.uniID : ""}
                onClick={() => changeTab(tab.id)}
                className={`${tab.disable && "disable"}   ${
                  tab.selected
                    ? "active bg-colorDarkBlue/10 border-colorDarkBlue/10 font-bold text-colorDarkBlue"
                    : "text-colorDarkGrey border-colorGreyLight bg-colorWhite"
                } 
                  tab text-left relative py-14p text-xs font-bold border rounded-lg px-12p shrink-0`}
              >
                {tab.name}
              </button>
            );
          })}
        </nav>
        <div id="panels" className="w-full">
          {selectedTabId !== 2 && (
            <EnvAccessRequest
              selectedTabId={selectedTabId}
              changeTab={changeTab}
              singleInterestData={singleInterestData}
              isShowRequestList={isShowRequestList}
            />
          )}

          {selectedTabId === 2 && !isShowRequestList && (
            <IntrestLevelRequest
              selectedTabId={selectedTabId}
              setSingleInterestData={setSingleInterestData}
              setIsShowrequestList={setIsShowrequestList}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default EnvirornmentAccessRequest;
