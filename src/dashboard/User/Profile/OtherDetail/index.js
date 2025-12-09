import { useEffect, useState } from "react";
import { ToastSucessMsg } from "../../../../common/ToastMessages";
import DownOutlineArrow from "../../../../common/icons/DownOutlineArrow";
import FilledDownArrow from "../../../../common/icons/FilledDownArrow";
import TableCrud from "../../../../common/tableCrud";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import { OtherDetailUI } from "../styled";
import ExpandedDetail from "./ExpandedDetail";
import BouncyLoader from "../../../../common/BouncyLoader";

const OtherDetail = () => {
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [currentRow, setCurrentRow] = useState();
  const [tableResponse, setTableResponse] = useState({});
  const [expandedListData, setExpandedListData] = useState({});
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [showMsg, setShowMsg] = useState("");
  const [spModal, setSPModal] = useState(false);
  const [spList, setSpList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getData();
  }, []);

  useEffect(() => {
    if (tableResponse?.header) {
      renderTable();
    }
  }, [expandedListData?.organisation_interest_id]);

  const getData = async (updated) => {
    const payload = {};
    setLoading(true)
    const res = await apiCallPost(URLS.PROFILE_CONFIG_LISTING, payload, true,false);
    setLoading(false)

    if (res?.data?.status === "success") {
      const data = res.data.data;
      setTimeout(() => {
        setTableResponse(data);
        renderTable(data, updated);
      }, 7);
    }
  };

  const renderTable = (tableData = tableResponse, updated) => {
    const column = [];
    let tableHeads = tableData.header;
    let tableList = tableData.result;
    if (tableList) {
      setTableBody(tableList);
    }
    tableHeads?.forEach((item) => {
      let obj = {
        name: item.title,
        selector: (data) => data[item.key],
        sortable: item.key == "api_version" ? false : true,
        cell: (data) => {
          if (item?.key === "onboarding_stage_text") {
            return (
              <div className={getStagingColor(data[item.key])}>
                {data[item.key]}
              </div>
            );
          } else {
            return data[item.key];
          }
        },
      };
      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (data, index) => {
        const isSelected =
          data?.organisation_interest_id ===
          expandedListData?.organisation_interest_id;
        return (
          <div
            onClick={() => openExpandData(data, index, isSelected)}
            className="cursor-pointer"
          >
            {isSelected ? <FilledDownArrow /> : <DownOutlineArrow />}
          </div>
        );
      },
    });
    setTableHead(column);
    setTimeout(() => {
      if (expandedIndex !== null && updated) {
        const selected = tableList?.find(
          (a) =>
            a?.organisation_interest_id ===
            expandedListData?.organisation_interest_id
        );
        selected && openExpandData(selected);
      }
    }, 0);
  };

  const openExpandData = async (data, index = expandedIndex, isSelected) => {
    setExpandedListData(isSelected ? {} : data);
    setExpandedIndex(isSelected ? null : index);
    let getTab = document.getElementById(`row-${index}`);
    let getButton = getTab.children[0].children[0];
    getButton.click();
    document.body.classList.remove("overflow-hidden");
  };
  const getServiceProviderList = async (
    value,
    organisationId,
    organisationInterestId
  ) => {
    if (value == true) {
      const payload = {
        organisation_id: organisationId,
        organisation_interest_id: organisationInterestId,
      };
      const res = await apiCallPost(URLS.SP_LIST, payload, true);
      if (res?.data?.status === "success") {
        setSpList(res.data.data);
      }
    }
  };

  const openServiceModel = async (
    value,
    organisationId,
    organisationInterestId
  ) => {
    await getServiceProviderList(value, organisationId, organisationInterestId);
    setSPModal(value);
  };
  const ExpandedComponent = () => {
    return (
      <ExpandedDetail
        expandData={expandedListData}
        getData={getData}
        setShowMsg={setShowMsg}
        openServiceModel={openServiceModel}
        spModal={spModal}
        spList={spList}
      />
    );
  };

  return (
    <OtherDetailUI>
      <div className="mb-1 text-base font-bold text-colorLightBlack">
        List of Business Profiles
      </div>
      {/* <div className="text-sm text-colorGrey mb-1">List of Business Profiles</div> */}
      {loading ? 
        <div className="mb-24p py-[100px]">
          <BouncyLoader fullpage={false}  /> 
        </div> : 
      <div
        className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
          tableBody?.length > 0 ? "border" : ""
        } `}
      >
        {tableBody?.length > 0 ? (
          <TableCrud
            className="otherDetailTbl crud_tbale"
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
        ) : (
          <div className="text-center py-[100px] text-colorDarkGrey text-sm">
            No Records Found.
          </div>
        )}
      </div>
      }
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={true}
          setState={setShowMsg}
        />
      )}
    </OtherDetailUI>
  );
};

export default OtherDetail;
