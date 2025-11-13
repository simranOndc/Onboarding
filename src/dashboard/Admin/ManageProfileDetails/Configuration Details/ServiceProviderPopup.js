import moment from "moment/moment";
import React, { useEffect, useState } from "react";
import BouncyLoader from "../../../../common/BouncyLoader";
import CloseIcon from "../../../../common/icons/CloseIcon";
import TableCrud from "../../../../common/tableCrud";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import { AdViewSPList } from "./styled";

const ServiceProviderPopup = ({ setChildToParentValue, expandData }) => {
  const [tableData, setTableData] = useState([]);
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch data for the table when
  useEffect(() => {
    getDataList();
  }, []);

  const getDataList = async () => {
    setIsLoading(true);
    const payload = {
      organisation_id: expandData.organisation_id,
      organisation_interest_id: expandData.organisation_interest_id,
    };
    const data = await apiCallPost(
      URLS.ADMIN_SERVICE_PROVIDER_SP_LIST,
      payload,
      true,
      false
    );
    setIsLoading(false);
    if (data.status === 200 && data.data.data) {
      setTableData(data.data.data);
    }
  };

  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  useEffect(() => {
    tableRendrer(tableData);
  }, [expandData, tableData]);

  const tableRendrer = (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.NPheader ? dataSet?.NPheader : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(tableList);
    }

    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => contentRenderer(data, item),
        sortable: true,
      };

      column.push(obj);
    });

    setTableHead(column);
  };

  const contentRenderer = (data, item) => {
    if (item.key == "status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.key === "updated_at") {
      return (
        <>
          <div>{moment(data[item.key]).format("DD/MM/YYYY")}</div>
          <div>{moment(data[item.key]).format("HH:MM")}</div>
        </>
      );
    } else if (item.key == "title") {
      return <div dangerouslySetInnerHTML={{ __html: data[item.key] }}></div>;
    } else {
      return data[item.key];
    }
  };

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };

  return (
    <>
      <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
        <div className="max-w-[90%] lg:max-w-[980px] my-1 mx-auto flex items-center w-full h-[calc(100%-32px)] min-h-[calc(100%-32px)]">
          <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
            <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p mb-20p">
              <div className="font-bold text-xl text-colorLightBlack">
                View Service Providers (SP)
              </div>
              <div
                className="ml-1 cursor-pointer shrink-0"
                onClick={handleClosePopup}
              >
                <CloseIcon />
              </div>
            </div>
            {/* for scroll add this class: overflow-y-auto flex-auto */}
            <div className="px-24p py-4p relative overflow-y-auto flex-auto">
              <div className="px-1 py-8p mb-24p border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap md:flex-nowrap">
                <div className="mr-24p my-4p">
                  <span className="font-bold text-[#484D68] mr-8p">Role:</span>
                  <span className="text-colorDarkGrey inline-flex">
                    {expandData.role_name}
                  </span>
                </div>

                <div className="mr-24p my-4p">
                  <span className="font-bold text-[#484D68] mr-8p">
                    Domain:
                  </span>
                  <span className="text-colorDarkGrey inline-flex">
                    {expandData.category_name}
                  </span>
                </div>
                <div className="mr-24p my-4p">
                  <span className="font-bold text-[#484D68] mr-8p">
                    Transaction Type:
                  </span>
                  <span className="text-colorDarkGrey inline-flex">
                    {expandData.transaction_type}
                  </span>
                </div>
                <div className="mr-24p my-4p">
                  <span className="font-bold text-[#484D68] mr-8p">API:</span>
                  <span className="text-colorDarkGrey inline-flex">
                    {expandData.api_version}
                  </span>
                </div>
                <div className="my-4p md:ml-auto">
                  <span
                    className={getStagingColor(
                      expandData.onboarding_stage_text
                    )}
                  >
                    {expandData.onboarding_stage_text}
                  </span>
                </div>
              </div>

              {isLoading ? (
                <BouncyLoader />
              ) : tableBody.length > 0 ? (
                <AdViewSPList>
                  <TableCrud
                    tHead={tableHead}
                    tBody={tableBody}
                    expandableRows={false}
                    className="ad-view-sp-list border border-colorGreyLight rounded-lg"
                  />
                </AdViewSPList>
              ) : (
                "No data available for this transaction."
              )}
            </div>
            <div className="px-24p pt-20p"></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ServiceProviderPopup;
