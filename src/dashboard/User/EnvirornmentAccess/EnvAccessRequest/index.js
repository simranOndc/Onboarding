import moment from "moment";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TableCrud from "../../../../common/tableCrud";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import CreateEnvAccessRequestPopup from "./CreateEnvAccessRequestPopup";
import ViewEnvAccessRequest from "./ViewEnvAccessRequest";
import { EnvirornmentAccess } from "./styled";

const EnvAccessRequest = ({ changeTab, selectedTabId }) => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [envirornmentAccessPopup, setEnvirornmentAccessPopup] = useState(false);
  const [viewSandBoxPopup, setViewSandBoxPopup] = useState(false);
  const [envAccessData, setEnvAccessData] = useState();
  const [selectEnvAccessData, setSelectEnvAccessData] = useState();

  // Effect to fetch environment access list when selectedTabId changes
  useEffect(() => {
    getEnvAccessList();
  }, [selectedTabId]);

  // Function to fetch environment access list from the server
  const getEnvAccessList = async () => {
    const payload = { stage_id: selectedTabId };
    const data = await apiCallPost(
      URLS.GET_ENVIRONMENT_ACCESS_LIST,
      payload,
      true
    );
    if (data.status === 200 && data.data.data) {
      setEnvAccessData(data.data.data);
    }
  };

  // Effect to render table when environment access data changes
  useEffect(() => {
    tableRendrer(envAccessData);
  }, [envAccessData]);

  // Function to render table columns and rows
  const tableRendrer = (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.list;
    if (tableList) {
      setTableBody(
        tableList?.map((data) => {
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
    // Add serial number column if not already present
    if (tableHeads[0]?.key !== "#") {
      tableHeads.unshift({ title: "S.No", key: "#" });
    }
    // Create columns for the table
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => contentRenderer(data, item, index),
        sortable: false,
      };
      column.push(obj);
    });

    // Add a column for the view button
    column.push({
      name: "",
      selector: (singleItem) => (
        <Link
          onClick={() => viewSandboxRequest(singleItem)}
          className="relative text-center rounded block w-[138px] h-32p text-colorDarkBlue text-sm font-bold p-4p"
        >
          View
        </Link>
      ),
    });
    setTableHead(column);
  };

  // Function to render the content of a table cell based on the item key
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

  // Function to handle the opening/closing of the environment access request popup
  const handleAccessRequest = () => {
    setEnvirornmentAccessPopup(!envirornmentAccessPopup);
  };

  // Function to handle the opening/closing of the sandbox request view popup
  const viewSandboxRequest = (data) => {
    setViewSandBoxPopup(!viewSandBoxPopup);
    setSelectEnvAccessData(data);
  };

  return (
    <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite w-full">
      <div
        className="text-md font-bold text-colorLightBlack mb-1 flex justify-between"
        onClick={() => changeTab(selectedTabId)}
      >
        {selectedTabId === 0 && "ONDC Sandbox Request Listings"}
        {selectedTabId === 1 && "Staging Request Listings"}
        <button
          onClick={() => handleAccessRequest()}
          className={`border border-colorDarkBlue rounded py-6p px-12p text-sm text-bgDarkBlue ${
            (selectedTabId === 0 || selectedTabId === 1) &&
            !envAccessData?.can_create_env_access_req
              ? "disable border border-colorDarkGrey rounded py-6p px-12p text-sm text-colorDarkGrey"
              : ""
          }`}
          disabled={
            (selectedTabId === 0 || selectedTabId === 1) &&
            !envAccessData?.can_create_env_access_req
          }
        >
          {selectedTabId === 0 && "ONDC Sandbox"}
          {selectedTabId === 1 && "Raise Request"}
        </button>
      </div>
      <div
        className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full mb-24p ${
          tableBody?.length > 0 ? "border" : ""
        } `}
      >
        {tableBody?.length > 0 ? (
          <EnvirornmentAccess>
            <TableCrud
              className="envirornmentAccess crud_tbale"
              tHead={tableHead}
              tBody={tableBody}
              pagination={true}
            />
          </EnvirornmentAccess>
        ) : (
          <div className="text-center py-[100px] text-colorDarkGrey text-sm">
            <div className="text-colorLightBlack text-md font-bold">
              No Configuration added!
            </div>
            Please start an integration journey with your desired configuration.
            Go to Integrations &gt; Start Integrations
          </div>
        )}
      </div>

      {envirornmentAccessPopup && (
        <CreateEnvAccessRequestPopup
          selectedTabId={selectedTabId}
          getEnvAccessList={getEnvAccessList}
          handleAccessRequest={handleAccessRequest}
          setEnvirornmentAccessPopup={setEnvirornmentAccessPopup}
        />
      )}

      {viewSandBoxPopup && (
        <ViewEnvAccessRequest
          selectedTabId={selectedTabId}
          selectEnvAccessData={selectEnvAccessData}
          viewSandboxRequest={viewSandboxRequest}
        />
      )}
    </div>
  );
};

export default EnvAccessRequest;
