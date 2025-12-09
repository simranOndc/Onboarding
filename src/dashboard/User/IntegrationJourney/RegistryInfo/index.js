import React, { useEffect, useState } from "react";
import { tailwindClass } from "./tailwindClasses";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import moment from "moment";
import SubmitBtn from "../../../../common/submitBtn";
import TokenDetails from "../../EnvirornmentAccess/EnvAccessRequest/InterestLevelRequest/TokenDetails";
import ViewEnvAccessRequest from "../../EnvirornmentAccess/EnvAccessRequest/ViewEnvAccessRequest";
import CloseIcon from "../../../../common/icons/CloseIcon";
import { ServiceProviderBox } from "../complyStyled";
import CreateEnvAccessRequestPopup from "../../../../common/CreateEnvAccessPopup";
import { getStagingColor } from "../../../../utils/common";
import TableCrud from "../../../../common/tableCrud";
const { regInfoWrap, title, reqBtn, viewAction, noBtn } = tailwindClass;

function RegistryInfo({ setActivePage = () => {}, rowList }) {
  const [envirornmentAccessPopup, setEnvirornmentAccessPopup] = useState(false);
  const [innerTableDta, setInnerTableDta] = useState({});

  const [tableHead2, setTableHead2] = useState([]);
  const [tableBody2, setTableBody2] = useState([]);

  const [isTokenDetails, setIsTokenDetails] = useState(false);
  const [tokenData, setTokenData] = useState({});

  const [viewSandBoxPopup, setViewSandBoxPopup] = useState(false);
  const [selectEnvAccessData, setSelectEnvAccessData] = useState();
  const [tableWidth, setTableWidth] = useState();

  // Effect to dynamically adjust table width
  useEffect(() => {
    const tableWidthX = document.querySelector(".crud_tbale")?.clientWidth;
    if (tableWidthX) {
      setTableWidth(tableWidthX);
    }
  }, [tableWidth]);

  useEffect(() => {
    getExpandedRegInfo(rowList);
  }, [rowList]);

  // Function to fetch expanded list data from the API
  const getExpandedRegInfo = async (data) => {
    const payload = {
      stage_id: 2,
      role_id: data?.role_id,
      transaction_type_id: data?.transaction_type_id,
      category_id: data?.category_id,
      api_version_id: data?.api_version_id,
    };
    const response = await apiCallPost(
      URLS.GET_ENVIRONMENT_ACCESS_LIST,
      payload,
      true
    );
    if (response?.data?.status === "success") {
      setInnerTableDta(response?.data?.data);
      tableRendrer2(response?.data?.data);
    }
  };

  // Effect to render the expanded table when inner table data changes
  useEffect(() => {
    tableRendrer2(innerTableDta);
  }, [innerTableDta]);

  // Function to render the expanded table
  const tableRendrer2 = (dataSet) => {
    const column = [];
    let tableHeads2 = dataSet?.header ? dataSet?.header : [];
    let tableList2 = dataSet?.list;
    if (tableList2) {
      setTableBody2(
        tableList2?.map((data) => {
          if (data.created_at) {
            return {
              ...data,
              created_at: moment(data.created_at).format("DD/MM/YYYY"),
            };
          }
          return data;
        })
      );
    }

    tableHeads2.unshift({ title: "#", key: "#" });

    tableHeads2?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) =>
          item.key == "#" ? index + 1 : data[item.key],
        cell: (data, index) => contentRender(item, data, index),
        sortable: item.key === "status_text" ? true : false,
      };
      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (item) => (
        <div className={noBtn}>
          {item?.showTokenButton && (
            <div className="mr-[6px] md:mr-[20px] ml-[-60px]">
              <SubmitBtn
                type="submit"
                className={`h-[32px] !text-[14px] !leading-[20px] !px-[3px] !md:px-[7px]`}
                name="Get N.O. Token"
                onClickFunc={() => getTokenDetails(item)}
              />
            </div>
          )}
          <div onClick={() => viewSandboxRequest(item)} className={viewAction}>
            View
          </div>
        </div>
      ),
    });

    setTableHead2(column);
  };

  // Function to render the content in each cell of the table
  const contentRender = (item, data, index) => {
    if (item.key == "status_text" || item.key == "onboarding_stage") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.title == "#") {
      return index + 1;
    } else {
      return data[item.key];
    }
  };

  // Function to toggle the sandbox request popup
  const viewSandboxRequest = (data) => {
    setViewSandBoxPopup(!viewSandBoxPopup);
    setSelectEnvAccessData(data);
  };

  // Function to fetch Token Details data from the API
  const getTokenDetails = async (item) => {
    const payload = {
      subscriber_id: item.subscriber_id,
      role_name: item.role_name,
      env: item.stage_id == 2 ? "preprod" : "prod",
    };
    const response = await apiCallPost(URLS.GET_NO_TOKEN, payload, true);
    if (response?.data?.status === "success") {
      getExpandedRegInfo(rowList);
      setTokenData(response?.data?.data);
      setIsTokenDetails(true);
    }
  };

  // Function to handle the opening/closing of the popup
  const handleEnvAccessPopUp = () => {
    setEnvirornmentAccessPopup(!envirornmentAccessPopup);
  };

  return (
    <>
      <div className={regInfoWrap}>
        <div className={title}>
          <div>List of Requests</div>
          <div className="flex items-center justify-between max-sm:flex-col-reverse">
            <span
              onClick={() => setActivePage("")}
              className="order-2 max-sm:order-1 max-sm:mb-6p"
            >
              <CloseIcon className="ml-24p cursor-pointer" />
            </span>
            <button
              onClick={() => setEnvirornmentAccessPopup(true)}
              className={`${reqBtn} ${
                innerTableDta?.isBetaProdDisable &&
                innerTableDta?.isPreProdDisable
                  ? "disable border border-colorDarkGrey rounded py-6p max-sm:order-2 px-12p max-sm:o text-sm text-colorDarkGrey"
                  : ""
              }`}
              disabled={
                innerTableDta?.isBetaProdDisable &&
                innerTableDta?.isPreProdDisable
              }
            >
              {"Raise request"}
            </button>
          </div>
        </div>
        <ServiceProviderBox tableWidth={tableWidth}>
          <TableCrud
            tHead={tableHead2}
            tBody={tableBody2}
            pagination={false}
            className="serviceProviderList spList4 mt-24p border border-colorGreyLight rounded-lg"
          />
        </ServiceProviderBox>
      </div>
      {viewSandBoxPopup && (
        <ViewEnvAccessRequest
          selectedTabId={"2"}
          selectEnvAccessData={selectEnvAccessData}
          viewSandboxRequest={viewSandboxRequest}
        />
      )}
      {isTokenDetails && (
        <TokenDetails setShowViewPopUp={setIsTokenDetails} data={tokenData} />
      )}

      {envirornmentAccessPopup && (
        <CreateEnvAccessRequestPopup
          selectedTabId={2}
          getEnvAccessList={(rowList) => getExpandedRegInfo(rowList)}
          handleAccessRequest={() => {}}
          setEnvirornmentAccessPopup={handleEnvAccessPopUp}
          interestLevelData={rowList}
        />
      )}
    </>
  );
}

export default RegistryInfo;
