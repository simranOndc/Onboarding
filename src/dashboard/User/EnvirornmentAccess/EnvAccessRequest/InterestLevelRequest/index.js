import moment from "moment";
import React, { useEffect, useState } from "react";
import CloseIcon from "../../../../../common/icons/CloseIcon";
import TableCrud from "../../../../../common/tableCrud";
import { apiCallPost } from "../../../../../utils/api";
import { getStagingColor } from "../../../../../utils/common";
import { URLS } from "../../../../../utils/endpoints";
import CreateEnvAccessRequestPopup from "../CreateEnvAccessRequestPopup";
import ViewEnvAccessRequest from "../ViewEnvAccessRequest";
import { InterestLevelBox } from "./styled";
import SubmitBtn from "../../../../../common/submitBtn";
import TokenDetails from "./TokenDetails";

const IntrestLevelRequest = ({ selectedTabId }) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [tableHead2, setTableHead2] = useState([]);
  const [tableBody2, setTableBody2] = useState([]);
  const [viewSandBoxPopup, setViewSandBoxPopup] = useState(false);
  const [outerTableData, setOuterTableData] = useState({});
  const [interestLevelData, setInterestLevelData] = useState({});
  const [innerTableDta, setInnerTableDta] = useState({});
  const [selectEnvAccessData, setSelectEnvAccessData] = useState();
  const [currentRow, setCurrentRow] = useState("");
  const [expandedSelectedIndex, setExpandedSelectedIndex] = useState("");
  const [envirornmentAccessPopup, setEnvirornmentAccessPopup] = useState(false);
  const [isTokenDetails, setIsTokenDetails] = useState(false);
  const [tokenData, setTokenData] = useState({});

  // Function to toggle the sandbox request popup
  const viewSandboxRequest = (data) => {
    setViewSandBoxPopup(!viewSandBoxPopup);
    setSelectEnvAccessData(data);
  };

  // Function to handle expanding or collapsing data rows in the table
  const openExpandData = async (item, index = expandedSelectedIndex) => {
    if (item) {
      setInterestLevelData(item);
      setExpandedSelectedIndex(index);
      getExpandedList(item);
      let getTab = document.getElementById(`row-${index}`);
      let getButton = getTab.children[0].children[0];
      getButton.click();
      document.body.classList.remove("overflow-hidden");
    } else {
      setExpandedSelectedIndex("");
      let getTab = document.getElementById(`row-${index}`);
      let getButton = getTab.children[0].children[0];
      getButton.click();
      document.body.classList.remove("overflow-hidden");
    }
  };

  // Function to handle access request creation or update
  const handleAccessRequest = (data) => {
    setInterestLevelData(data);
    if (typeof expandedSelectedIndex === "number") {
      setExpandedSelectedIndex("");
      const getTab = document.getElementById(`row-${expandedSelectedIndex}`);
      let getButton = getTab.children[0].children[0];
      getButton.click();
    }
    setEnvirornmentAccessPopup((prev) => !prev);
  };

  // Function to handle the second access request popup
  const handleAccessRequestTwo = (data) => {
    setInterestLevelData(data);
    setEnvirornmentAccessPopup((prev) => !prev);
  };

  // Effect to fetch initial data on component mount
  useEffect(() => {
    getData();
  }, []);

  // Function to fetch data from the API
  const getData = async () => {
    const response = await apiCallPost(URLS.GET_INTEREST_LEVEL_NP, {}, true);
    if (response.status === 200 && response.data.data) {
      setExpandedSelectedIndex("");
      setOuterTableData(response.data.data);
    }
  };

  // Effect to render the table when outer table data or selected index changes
  useEffect(() => {
    tableRendrer(outerTableData);
  }, [outerTableData, expandedSelectedIndex]);

  // Function to render the main table
  const tableRendrer = (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.result;
    if (tableList) {
      setTableBody(tableList);
    }
    if (tableHeads[0]?.key !== "#") {
      tableHeads.unshift({ title: "#", key: "#" });
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) =>
          item.title == "#" ? index + 1 : data[item.key],
      };
      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (item, index) => (
        <>
          {expandedSelectedIndex !== index && (
            <div
              onClick={() => {
                item?.has_stage_2_or_3
                  ? openExpandData(item, index)
                  : handleAccessRequest(item);
              }}
              className={`cursor-pointer relative border-[1.5px] border-colorDarkBlue text-center rounded block w-[138px] h-32p text-colorDarkBlue text-sm font-bold p-4p`}
            >
              {item?.has_stage_2_or_3 ? "View Request" : "Raise Request"}
            </div>
          )}
        </>
      ),
    });
    setTableHead(column);
  };

  // // Effect to fetch expanded list when component updates
  // useEffect(() => {
  //   getExpandedList();
  // }, []);

  // Function to fetch expanded list data from the API
  const getExpandedList = async (data) => {
    const payload = {
      stage_id: selectedTabId,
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
    if (tableHeads2[0]?.key !== "#") {
      tableHeads2.unshift({ title: "#", key: "#" });
    }
    if (tableHeads2[6]?.key !== "Action") {
      tableHeads2.push({ title: "", key: "action" });
    }
    tableHeads2?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => contentRenderer(data, item, index),
        sortable: false,
      };
      column.push(obj);
    });
    setTableHead2(column);
  };

  // Function to render the content of the expanded table rows
  const contentRenderer = (data, item, index) => {
    if (item.key == "status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.key == "#") {
      return index + 1;
    } else if (item.key == "updated_at") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else {
      return data[item.key];
    }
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
      getExpandedList(interestLevelData);
      setTokenData(response?.data?.data);
      setIsTokenDetails(true);
    }
  };

  // Component for the expanded row content
  const ExpandedComponent = () => {
    return (
      <div className="flex flex-col border-[1px] border-colorDarkBlue/40">
        <div className="text-sm px-10p py-14p font-bold flex justify-between items-center text-colorLightBlack">
          List of Requests
          <div>
            <button
              onClick={() => handleAccessRequestTwo(interestLevelData)}
              className={`cursor-pointer border-[1.5px] border-colorDarkBlue rounded py-6p px-12p text-sm text-bgDarkBlue ${
                selectedTabId === 2 &&
                innerTableDta?.isBetaProdDisable &&
                innerTableDta?.isPreProdDisable
                  ? "disable border border-colorDarkGrey rounded py-6p px-12p text-sm text-colorDarkGrey"
                  : ""
              }`}
              disabled={
                selectedTabId === 2 &&
                innerTableDta?.isBetaProdDisable &&
                innerTableDta?.isPreProdDisable
              }
            >
              {selectedTabId === 2 && "Raise request"}
            </button>
            <span onClick={() => openExpandData()} className="">
              <CloseIcon className="ml-24p cursor-pointer" />
            </span>
          </div>
        </div>
        <table>
          <tr>
            {tableHead2?.map((item, index) => {
              return (
                <th
                  className={`bg-bgDarkBlue/10 p-12p text-colorDarkGrey font-bold text-xs ${
                    item?.name == "Action" && "text-center min-w-[210px]"
                  }`}
                  key={index}
                >
                  {item?.name}
                </th>
              );
            })}
          </tr>

          {tableBody2?.map((item) => {
            return (
              <tr key={item?.subscriber_id}>
                <td className="p-12p text-colorDarkGrey">{item?.index + 1}</td>
                <td className="p-12p text-colorDarkGrey">
                  {item?.subscriber_id}
                </td>
                <td className="p-12p text-colorDarkGrey min-w-[110px]">
                  {item?.stage_text}
                </td>
                <td className="p-12p text-colorDarkGrey min-w-[150px]">
                  <span className={getStagingColor(item?.status_text)}>
                    {item?.status_text}
                  </span>
                </td>
                <td className="p-12p text-colorDarkGrey min-w-[110px]">
                  {item?.created_by}
                </td>
                <td className="p-12p text-colorDarkGrey min-w-[110px]">
                  {item?.created_at}
                </td>
                <td className="p-12p flex justify-end text-colorDarkGrey min-w-[210px]">
                  <>
                    {item?.showTokenButton && (
                      <div className="mr-[20px] ml-[-60px]">
                        <SubmitBtn
                          type="submit"
                          className={`h-[32px] !text-[14px] !leading-[20px]`}
                          name="Get N.O. Token"
                          onClickFunc={() => getTokenDetails(item)}
                        />
                      </div>
                    )}
                    <div
                      onClick={() => viewSandboxRequest(item)}
                      className="relative cursor-pointer rounded block text-colorDarkBlue text-sm font-bold p-4p"
                    >
                      View
                    </div>
                  </>
                </td>
              </tr>
            );
          })}
        </table>
      </div>
    );
  };

  return (
    <>
      <div className="flex flex-wrap justify-between gap-[10px] xl:gap-1 mb-14p">
        <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite w-full">
          <div className="text-md font-bold text-colorLightBlack mb-1">
            Configuration Level Request
          </div>
          <div
            className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
              tableBody?.length > 0 ? "border" : ""
            } `}
          >
            {tableBody?.length > 0 ? (
              <InterestLevelBox>
                <TableCrud
                  className="interest-request crud_tbale"
                  tHead={tableHead}
                  tBody={tableBody}
                  pagination={true}
                  expandableRows
                  expandableRowsComponent={ExpandedComponent}
                  onRowExpandToggled={(bool, row) => {
                    setCurrentRow(row);
                  }}
                  expandableRowExpanded={(row) => row === currentRow}
                />
              </InterestLevelBox>
            ) : (
              <div className="text-center py-[100px] text-colorDarkGrey text-sm">
                <div className="text-colorLightBlack text-md font-bold">
                  No Configuration Submitted!
                </div>
                Please start an integration journey with your desired
                configuration. Go to Integrations &gt; Start Integrations
              </div>
            )}
          </div>
        </div>
      </div>

      {envirornmentAccessPopup && (
        <CreateEnvAccessRequestPopup
          selectedTabId={selectedTabId}
          interestLevelData={interestLevelData}
          getEnvAccessList={getData}
          setEnvirornmentAccessPopup={setEnvirornmentAccessPopup}
          envirornmentAccessPopup={envirornmentAccessPopup}
        />
      )}
      {viewSandBoxPopup && (
        <ViewEnvAccessRequest
          selectedTabId={selectedTabId}
          selectEnvAccessData={selectEnvAccessData}
          viewSandboxRequest={viewSandboxRequest}
        />
      )}
      {isTokenDetails && (
        <TokenDetails setShowViewPopUp={setIsTokenDetails} data={tokenData} />
      )}
    </>
  );
};

export default IntrestLevelRequest;
