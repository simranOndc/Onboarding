import moment from "moment";
import { useContext, useEffect, useState } from "react";
import FilterPopup from "../../../../common/FilterPopup";
import CheckboxInput from "../../../../common/FormsFields/CheckboxInput/CheckboxInput";
import SearchField from "../../../../common/FormsFields/SearchField";
import { ToastSucessMsg } from "../../../../common/ToastMessages";
import EyeShow from "../../../../common/icons/EyeShow";
import FilterIcon from "../../../../common/icons/FilterIcon";
import InfoIcon from "../../../../common/icons/InfoIcon";
import RejectIcon from "../../../../common/icons/RejectIcon";
import TickWcircleOutline from "../../../../common/icons/TickWcircleOutline";
import TimerIconBlue from "../../../../common/icons/TimerIconBlue";
import CommonPopup from "../../../../common/popup";
import SubmitBtn from "../../../../common/submitBtn";
import TableCrud from "../../../../common/tableCrud";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../../utils/api";
import { getStagingColor, isEmpty } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import ViewList from "../ViewList";
import ErrorModal from "./ErrorModal";
import { ManageEnvTable } from "./styled";

const EnvAccessRequest = (props) => {
  const {
    searchKey,
    setSearchKey,
    resetSearch,
    filterInputs,
    setFilterInputs,
    selectedTabId,
    setIsOpenActivityHistory,
    isChangeTab,
  } = props;

  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [selectedUser, setSelectedUser] = useState({});
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [multiActivity, setMultiActivity] = useState([]);
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [checkedAll, setCheckedAll] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isRejected, setIsRejected] = useState(false);
  const [isApprove, setIsApprove] = useState(false);
  const [remark, setRemark] = useState("");
  const [requestsData, setRequestsData] = useState({});
  const [filterPopup, setFilterPopup] = useState(false);
  const [filterCount, setFilterCount] = useState(0);
  const [filtersPayload, setFiltersPayload] = useState({});
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const getPermission = useContext(PermissionContext)?.getAdminPermission();

  const [regDomainData, setRegDomainData] = useState(false);
  const [regDomains, setRegDomains] = useState();
  const [totalPages, setTotalPages] = useState("");
  const [perPage, setPerPage] = useState(20);

  const [showInformationPopUp, setShowInformationPopUp] = useState(false);
  const [informationPopUpData, setInformationPopUpData] = useState(null);

  useEffect(() => {
    setMultiActivity([]);
    setCheckedAll(false);
    if (isChangeTab) {
      updateFilterDropdownOptions({}, true);
    }
  }, [selectedTabId]);

  useEffect(() => {
    getEnvAccessList();
  }, [searchKey, filtersPayload]);

  useEffect(() => {
    getMeta();
  }, [selectedTabId]);

  const getMeta = async () => {
    const res = await apiCallPost(URLS.ENV_ACCESS_META, {}, true);
    if (res?.data?.status === "success") {
      const result = res?.data?.data;
      updateFilterDropdownOptions(result, false);
    }
  };

  const getEnvAccessList = async (
    filters = filtersPayload,
    page = 1,
    perPage = 20
  ) => {
    let payload = {
      search: searchKey || "",
      stage_id: selectedTabId,
      filters,
      page_number: page,
      page_size: perPage,
    };
    let URLLink =
      selectedTabId == 2
        ? URLS.GET_INTEREST_LEVEL
        : URLS.GET_ENV_ACCESS_REQUEST;
    const data = await apiCallPost(URLLink, payload, true);
    if (data.status === 200 && data.data.data) {
      setRequestsData(data.data.data);
      setTotalPages(data?.data?.data?.totalRecords);
    }
  };

  useEffect(() => {
    if (!isEmpty(multiActivity) && tableBody?.length === multiActivity.length) {
      setCheckedAll(true);
    } else {
      setCheckedAll(false);
    }
  }, [multiActivity]);

  useEffect(() => {
    tableRendrer(requestsData);
  }, [selectedUser, requestsData, multiActivity, selectedTabId]);

  const tableRendrer = (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
    let tableList = dataSet?.result;
    if (tableList) {
      setTableBody(tableList);
    }
    if (tableHeads[0]?.key !== "#") {
      tableHeads?.unshift({
        key: "#",
        title: (
          <CheckboxInput
            className="flex cursor-pointer text-sm form-check-input mb-0 w-24p h-24p"
            name={"all"}
            value={"all"}
            checked={
              !isEmpty(multiActivity) &&
              tableBody?.length === multiActivity.length
            }
            onChange={(e) => {
              setCheckedAll(!checkedAll);
              if (!e.target.checked) {
                setMultiActivity([]);
              }
            }}
          />
        ),
      });
    } else {
      tableHeads[0] = {
        key: "#",
        title: (
          <CheckboxInput
            className="flex cursor-pointer text-sm form-check-input mb-0 w-24p h-24p"
            name={"all"}
            value={"all"}
            checked={
              !isEmpty(multiActivity) &&
              tableBody?.length === multiActivity.length
            }
            onChange={(e) => {
              setCheckedAll(!checkedAll);
              if (!e.target.checked) {
                setMultiActivity([]);
              }
            }}
          />
        ),
      };
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, i) =>
          item.key == "status_text"
            ? data[item.key]
            : contentRenderer(data, item, i),
        cell: (data, i) => contentRenderer(data, item, i),
        sortable: item.key !== "#" ? true : false,
      };
      column.push(obj);
    });
    column.push({
      name: "Actions",
      selector: (singleItem) => (
        <div className="flex items-center justify-center gap-x-1">
          <span
            className="cursor-pointer mr-[-6px] mb-[-2px]"
            onClick={() => viewItemData(singleItem)}
          >
            <EyeShow color="#00AEEF" width="28" height="28" />
          </span>
          {(singleItem.status_text === "Pending" ||
            singleItem.status_text === "Not Whitelisted") && (
            <>
              <span
                className={`cursor-pointer ${
                  (multiActivity?.length > 1 || !getPermission?.can_edit) &&
                  "disable"
                }`}
                name="Approve"
                onClick={() => {
                  setIsApprove(!isApprove);
                  setMultiActivity([
                    {
                      isCheck: true,
                      env_access_id: singleItem?.environment_access_id,
                    },
                  ]);
                  setRemark("");
                }}
              >
                <TickWcircleOutline color="#12B76A" width="20" height="20" />
              </span>
              <span
                className={`cursor-pointer ${
                  (multiActivity?.length > 1 || !getPermission?.can_edit) &&
                  "disable "
                }`}
                onClick={() => {
                  setIsRejected(!isRejected);
                  setMultiActivity([
                    {
                      isCheck: true,
                      env_access_id: singleItem?.environment_access_id,
                    },
                  ]);
                  setRemark("");
                }}
              >
                <RejectIcon color="#E12E2E" width="20" height="20" />
              </span>
            </>
          )}
        </div>
      ),
    });
    setTableHead(column);
  };

  useEffect(() => {
    if (checkedAll) {
      const multiSelected = [];
      tableBody?.forEach((item) => {
        multiSelected.push({
          isCheck: item?.status_text == "Pending" ? checkedAll : !checkedAll,
          env_access_id: item?.environment_access_id,
        });
      });
      setMultiActivity(multiSelected);
    }
  }, [checkedAll]);

  const contentRenderer = (data, item, i) => {
    const showError =
      (data.stage_id === 1 || data.stage_id === 2) &&
      data.status === 5 &&
      data?.subscriber_api_response;
    if (item.key == "created_at") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else if (item?.key === "status_text") {
      return (
        <>
          <div className={getStagingColor(data[item.key])}>
            {data[item.key]}
          </div>
          {showError && (
            <span
              className="ml-0.5 w-2 cursor-pointer"
              onClick={() =>
                informationPopUpHandler(
                  data?.subscriber_api_response
                    ? JSON.stringify(data?.subscriber_api_response, null, 2)
                    : ""
                )
              }
            >
              <InfoIcon />
            </span>
          )}
        </>
      );
    } else if (item.key === "#") {
      return (
        <CheckboxInput
          className="flex cursor-pointer text-sm form-check-input mb-0 w-24p h-24p"
          name={data?.environment_access_id + "-" + i}
          value={data?.environment_access_id}
          label={""}
          checked={
            multiActivity?.find(
              (X) => X?.env_access_id === data?.environment_access_id
            )?.isCheck
          }
          onChange={(e) =>
            handleCheckBox({
              isCheck: e.target.checked,
              env_access_id: data?.environment_access_id,
            })
          }
          disabled={data["status_text"] !== "Pending" && true}
        />
      );
    } else if (item.key == "domain_names") {
      const domainData = data[item.key];
      const domainDataVals = domainData.split(",");
      return (
        <div className="flex flex-wrap flex-col w-full">
          <div className="w-full flex flex-wrap gap-6p">
            {domainDataVals.slice(0, 3).map((domainDataVal, index) => {
              return (
                <div key={index} className="w-full">
                  {domainDataVal}
                </div>
              );
            })}
          </div>
          {domainDataVals?.length > 3 && (
            <div
              onClick={() => openViewMoreDomain(domainDataVals)}
              className="mt-6p font-bold text-colorDarkBlue cursor-pointer"
            >
              View More
            </div>
          )}
        </div>
      );
    } else {
      return data[item.key];
    }
  };

  const handleCheckBox = (item) => {
    const isSelected = multiActivity?.find(
      (X) => X?.env_access_id === item?.env_access_id
    )?.isCheck;
    if (isSelected) {
      const leftData = multiActivity?.filter(
        (X) => X?.env_access_id !== item?.env_access_id
      );
      setMultiActivity(leftData);
    } else {
      setMultiActivity((multiActivity) => {
        return [...multiActivity, item];
      });
    }
  };

  const viewItemData = (data) => {
    document.body.classList.remove("overflow-hidden");
    setIsViewOpen(!isViewOpen);
    setSelectedUser(data);
  };

  const closePopUp = () => {
    setIsViewOpen(false);
    setIsRejected(false);
    setIsApprove(false);
    setMultiActivity([]);
  };

  const informationPopUpHandler = (tooltipData) => {
    setInformationPopUpData({ tooltip: tooltipData });
    setShowInformationPopUp(true);
  };

  const onSubmit = async () => {
    const accessIdArr = [];
    multiActivity?.map(
      (item) => item.isCheck && accessIdArr.push(item.env_access_id)
    );

    const payload = {
      environment_access_ids: accessIdArr,
      remarks: remark,
    };

    const data = await apiCallPost(
      isRejected
        ? URLS.REMARK_ENV_ACCESS_REQUEST
        : URLS.APPROVE_ENV_ACCESS_REQUEST,
      payload,
      true
    );
    if (data.status === 200 && data.data.data) {
      setRemark("");
      setIsSuccess(true);
      setShowMsg(data?.data?.data?.message);
      closePopUp();
      await getEnvAccessList();
    }
  };

  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = {};
      if (!isEmpty(debouncedQuery)) {
        payload.search = debouncedQuery;
      }
      payload.stage_id = selectedTabId;

      let URLLink =
        selectedTabId == 2
          ? URLS.GET_INTEREST_LEVEL
          : URLS.GET_ENV_ACCESS_REQUEST;
      const res = await apiCallPost(URLLink, payload, true, false);
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.result?.map((item) => {
          let obj = {};
          obj.searchX = item?.organisation_name;
          obj.searchZ = item?.role_name;
          obj.searchU = item?.domain_names;
          obj.searchS = item?.environment_access_id;
          if (selectedTabId !== 2) {
            obj.searchY = item?.subscriber_id;
          } else {
            obj.searchY = item?.transaction_type;
            obj.searchV = item?.api_version;
          }
          options.push(obj);
        });
        setAutoCompleteOptions(options);
      }
    };
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  const openFilterPopup = () => {
    setFilterPopup(true);
  };

  const updateFilterDropdownOptions = (filterMetaDatas = {}, reset = false) => {
    if (reset) {
      setFilterCount(0);
      setFiltersPayload({});
    }
    const _filterInputs = filterInputs.map((input) => {
      const options = filterMetaDatas[input?.fetchKey];
      if (input.type === "dropdown" || input.type === "nested-dropdown") {
        return {
          ...input,
          options: options?.length ? options : input?.options || [],
          value: reset ? "" : input?.value,
        };
      }
      return input;
    });
    setFilterInputs(_filterInputs);
  };

  const openViewMoreDomain = (domainDataVals) => {
    setRegDomains(domainDataVals);
    setRegDomainData(true);
  };

  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    getEnvAccessList(filtersPayload, 1, perPageNum);
  };
  const handlePageChange = (pageNum) => {
    getEnvAccessList(filtersPayload, pageNum, perPage);
  };

  return (
    <>
      <div className="flex justify-between items-center text-base text-colorLightBlack pb-1 flex-wrap gap-8p">
        <div className="flex justify-between gap-8p">
          <span className="font-bold block md:inline-block ">
            {selectedTabId === 0 && "ONDC Sandbox Request Listings"}
            {selectedTabId === 1 && "Staging Request"}
            {selectedTabId === 2 && "Pre-prod/Beta-Prod Request Listings"}
          </span>
        </div>
        <div className="flex flex-wrap justify-between relative w-full md:w-auto gap-10p">
          {multiActivity?.find((item) => item?.isCheck) &&
            multiActivity?.length > 1 && (
              <div className="flex items-center justify-center gap-10p">
                <SubmitBtn
                  type="button"
                  className={`button-outline button-small cursor-pointer ${
                    !getPermission?.can_edit && "disable"
                  }
              `}
                  name="Reject"
                  onClickFunc={() => setIsRejected(!isRejected)}
                />
                <SubmitBtn
                  type="button"
                  className={`cursor-pointer button-small ${
                    !getPermission?.can_edit && "disable"
                  }`}
                  name="Approve"
                  onClickFunc={() => setIsApprove(!isApprove)}
                />
              </div>
            )}
          <div
            onClick={() => setIsOpenActivityHistory(true)}
            className="rounded bg-bgDarkBlue/10 text-colorDarkBlue min-w-[87px] gap-x-4p flex justify-between items-center font-bold px-8p text-sm cursor-pointer h-36p shrink-0"
          >
            <TimerIconBlue />
            Activity History
          </div>
          <div className="flex flex-col relative w-full sm:w-auto">
            <SearchField
              label="Search here... "
              className="input-h-36"
              resetSearch={resetSearch}
              setSearchKey={setSearchKey}
              debouncedQuery={debouncedQuery}
              setDebouncedQuery={setDebouncedQuery}
              autoCompleteOptions={autoCompleteOptions}
            />
          </div>
          <div
            onClick={() => openFilterPopup()}
            className="relative rounded-[4px] border border-colorDarkGrey/20 flex justify-between items-center px-8p text-sm cursor-pointer h-36p md:order-last"
          >
            <FilterIcon />
            {filterCount > 0 && (
              <span className="absolute w-20p h-20p text-center right-[-5px] top-[-10px] rounded-full bg-bgDarkYellow text-colorWhite text-sm">
                {filterCount}
              </span>
            )}
          </div>
          {filterPopup && (
            <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
          )}
        </div>
      </div>
      <ManageEnvTable>
        <TableCrud
          tHead={tableHead}
          tBody={tableBody}
          expandableRows={false}
          className="manageResourceList border border-colorGreyLight rounded-lg"
          paginationServer
          paginationPerPage={perPage}
          totalPages={totalPages}
          onChangeRowsPerPage={handlePerRowsChange}
          onChangePage={handlePageChange}
        />
      </ManageEnvTable>
      {(isViewOpen || isRejected || isApprove) && (
        <ViewList
          isViewOpen={isViewOpen}
          isRejected={isRejected}
          isApprove={isApprove}
          onSubmit={onSubmit}
          remark={remark}
          setRemark={setRemark}
          title={
            isViewOpen
              ? "View Request"
              : isRejected
              ? "Reject"
              : isApprove
              ? "Approve Request"
              : ""
          }
          setClose={closePopUp}
          selectedData={selectedUser}
        />
      )}
      {regDomainData && (
        <CommonPopup
          setShowInfo={setRegDomainData}
          title={"Registry Domains"}
          submitBtn={true}
          btnOne="Close"
          handleClosePopup={() => setRegDomainData(false)}
        >
          <ul className="ml-20p list-disc">
            {regDomains?.map((regDomain, i) => (
              <li key={i}>{regDomain}</li>
            ))}
          </ul>
        </CommonPopup>
      )}
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
        />
      )}
      {filterPopup ? (
        <FilterPopup
          closePopup={() => setFilterPopup(false)}
          inputs={filterInputs}
          setInputs={setFilterInputs}
          submitValues={(values, count) => {
            setFiltersPayload(values);
            setFilterCount(count);
          }}
        />
      ) : (
        ""
      )}
      {showInformationPopUp && (
        <ErrorModal
          title="Error"
          setShowInformationPopUp={setShowInformationPopUp}
          informationPopUpData={informationPopUpData}
        />
      )}
    </>
  );
};

export default EnvAccessRequest;
