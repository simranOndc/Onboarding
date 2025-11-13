import React, { useEffect, useState } from "react";
import IntegrationSummary from "./IntegrationSummary";
import { ResourceListBox } from "./styled";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import SearchField from "../../../common/FormsFields/SearchField";

const Resources = () => {
  const [tabsData, setTabsData] = useState([
    {
      id: "",
      name: "All",
      key: "All",
      selected: true,
    },
  ]);
  const [tabsInnerData, setTabsInnerData] = useState([
    {
      id: "",
      name: "All",
      key: "All",
      selected: true,
    },
  ]);
  const [verticalID, setVerticalID] = useState("");
  const [documentID, setDocumentID] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    getTabData();
  }, []);

  const getTabData = async () => {
    const payload = {};
    const response = await apiCallPost(
      URLS.ADMIN_CREATE_RESOURCE_META,
      payload,
      true
    );
    if (response?.data?.status === "success") {
      const data = response?.data?.data;
      const vertical = data?.vertical?.map((d) => {
        return {
          id: d?.value,
          name: d?.label,
          key: d?.label,
          selected: false,
        };
      });
      const DocumentType = data?.DocumentType?.map((d) => {
        return {
          id: d?.value,
          name: d?.label,
          key: d?.label,
          selected: false,
        };
      });
      setTabsData((prevState) => [...prevState, ...vertical]);
      setTabsInnerData((prevState) => [...prevState, ...DocumentType]);
    }
  };

  const changeTab = (id) => {
    const _tabsData = JSON.parse(JSON.stringify(tabsData));
    const updatedData = _tabsData.map((tab) => {
      if (tab.id === id) {
        setVerticalID(tab.id);
        return { ...tab, selected: true };
      } else {
        return { ...tab, selected: false };
      }
    });
    setTabsData(updatedData);
  };

  const changeInnerTab = (id) => {
    const _tabsInnerData = JSON.parse(JSON.stringify(tabsInnerData));
    const updatedData = _tabsInnerData.map((tab) => {
      if (tab.id === id) {
        setDocumentID(tab.id);
        return { ...tab, selected: true };
      } else {
        return { ...tab, selected: false };
      }
    });
    setTabsInnerData(updatedData);
  };

  return (
    <div className="body-bg-gray pb-2 pt-24p">
      <div className="container">
        <div className="flex flex-wrap justify-between gap-[10px] xl:gap-1 mb-14p">
          <div className="font-bold text-xl text-colorLightBlack">
            Resources
          </div>

          <ResourceListBox className="rounded-[20px] p-12p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite w-full">
            <div className="relative flex flex-wrap justify-between md:gap-1 mb-1 md:mb-24p">
              <div className="relative md:static w-full md:w-auto overflow-x-auto overflow-y-hidden hide-scrollbar mb-1 md:mb-0">
                <div className="absolute left-0 bottom-0 w-full border-b border-[#DDE2E4]"></div>
                <nav className="tabs flex flex-auto gap-1 items-center relative shrink-0">
                  {tabsData.map((tab) => {
                    return (
                      <button
                        key={tab.uniID}
                        id={tab.uniID ? tab.uniID : ""}
                        onClick={() => changeTab(tab.id)}
                        className={`${tab.disable && "disable"}   ${
                          tab.selected
                            ? "active text-colorLightBlack border-b border-colorLightBlack font-bold"
                            : "font-normal"
                        } 
                                tab text-left relative text-colorDarkGrey py-10p hover:text-colorLightBlack focus:outline-none text-sm shrink-0`}
                      >
                        {tab.name}
                      </button>
                    );
                  })}
                </nav>
              </div>
              <div className="w-full md:w-auto">
                <SearchField
                  label="Search"
                  className="input-h-36 w-full md:w-auto"
                  debouncedQuery={debouncedQuery}
                  setDebouncedQuery={setDebouncedQuery}
                />
              </div>
            </div>

            <div id="panels" className="w-full">
              <div className={`panel-1 tab-content active`}>
                <div className="flex flex-wrap gap-8p">
                  {tabsInnerData.map((tab) => {
                    return (
                      <button
                        key={tab.uniID}
                        id={tab.uniID ? tab.uniID : ""}
                        onClick={() => changeInnerTab(tab.id)}
                        className={`${tab.disable && "disable"}   ${
                          tab.selected
                            ? "active bg-colorDarkBlue/10 border-b border-colorDarkBlue font-bold text-colorDarkBlue"
                            : "text-colorDarkGrey"
                        } 
                                tab text-left relative py-14p text-xs font-bold border border-colorGreyLight rounded-lg px-12p shrink-0`}
                      >
                        {tab.name}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-1">
                  <div className={`panel-1 tab-content active active`}>
                    <IntegrationSummary
                      verticalID={verticalID}
                      documentID={documentID}
                      debouncedQuery={debouncedQuery}
                    />
                  </div>
                </div>
              </div>
            </div>
          </ResourceListBox>
        </div>
      </div>
    </div>
  );
};

export default Resources;
