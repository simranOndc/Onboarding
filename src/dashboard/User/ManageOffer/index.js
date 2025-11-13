import moment from "moment";
import React, { useEffect, useState } from "react";
import SearchField from "../../../common/FormsFields/SearchField";
import MultipleResourceLink from "../../../common/MultipleResourceLink";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import EditIconGrey from "../../../common/icons/EditIconGrey";
import EnableUserIcon from "../../../common/icons/EnableUserIcon";
import FilterIcon from "../../../common/icons/FilterIcon";
import MoreIcon from "../../../common/icons/MoreIcon";
import CommonPopup from "../../../common/popup";
import SubmitBtn from "../../../common/submitBtn";
import TableCrud from "../../../common/tableCrud";
import { apiCallPost } from "../../../utils/api";
import {
  getOfferMetaData,
  getStagingColor,
  isEmpty,
} from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import CreateOfferPopup from "./CreateOfferPopup";
import Filter from "./Filter";
import View from "./View";
import { ApiTableList, ManageOffer } from "./styled";

const ManageApi = () => {
  const initialState = {
    role: [],
    domain: [],
    transactionTypes: [],
    applicableTo: [],
    startDate: "",
    endDate: "",
    offerType: [],
    status: [],
  };
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [kebabHeight, setKebabHeight] = useState(0);
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [selectedUser, setSelectedUser] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isOpenCreateOffer, setIsOpenCreateOffer] = useState(false);
  const [offersData, setOffersData] = useState([]);
  const [showViewPopUp, setShowViewPopUp] = useState(false);
  const [editCreatePopup, setEditCreatePopup] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [searchKey, setSearchKey] = useState("");
  const [autoCompleteOptions, setAutoCompleteOptions] = useState([]);
  const [totalFilterCount, setTotalFilterCount] = useState(0);
  const [isApplyBtn, setIsApplyBtn] = useState(false);
  const [isIntrestFilter, setIsIntrestFilter] = useState(false);
  const [filterState, setFilterState] = useState(initialState);
  const [isViewResourceLink, setIsViewResourceLink] = useState(false);
  const [viewResourceLinkData, setViewResourceLinkData] = useState([]);
  const [showInfo, setShowInfo] = useState(false);
  const [allFIlterData, setAllFIlterData] = useState(initialState);
  const [payloadConfig, setPayloadConfig] = useState({
    role_id: "",
    category_id: "",
  });

  useEffect(() => {
    const getMetaData = async () => {
      const data = await getOfferMetaData(payloadConfig);
      setAllFIlterData({
        ...allFIlterData,
        role: data?.roleMeta,
        domain: data?.categoryMeta,
        transactionTypes: data?.transactionMeta,
        status: data?.status,
        applicableTo: data?.applicableTo,
        offerType: data?.offerTpesMeta,
      });
    };
    getMetaData();
  }, [payloadConfig?.role_id, payloadConfig?.category_id]);

  useEffect(() => {
    getOfferList();
  }, [searchKey]);

  useEffect(() => {
    tableRendrer(offersData);
  }, [offersData, selectedUser, isMoreItem]);

  useEffect(() => {
    const getAutoComplete = async () => {
      let payload = {};
      if (!isEmpty(debouncedQuery)) {
        payload.search = debouncedQuery;
      }

      const res = await apiCallPost(URLS.OFFER_LIST, payload, true, false);
      if (res?.status === 200 && res?.data?.data) {
        let options = [];
        res?.data?.data?.list?.map((item) => {
          let obj = {
            searchX: item.role,
            searchY: item.category,
            searchZ: item.transactionTypes,
            searchU: item.offerName,
            searchV: item.offerType,
            searchS: item.offerId,
          };
          options.push(obj);
        });
        setAutoCompleteOptions(options);
      }
    };
    if (debouncedQuery?.length > 2) {
      getAutoComplete();
    }
  }, [debouncedQuery]);

  const makeFilterPayload = () => {
    let filterPayload = {};
    let arr = [];
    if (!isEmpty(filterState["role"])) {
      filterState["role"].forEach((item) => arr.push(item.value));
      filterPayload["role_id"] = arr;
    }
    if (!isEmpty(filterState["domain"])) {
      arr = [];
      filterState["domain"].forEach((item) => arr.push(item.value));
      filterPayload["category_id"] = arr;
    }
    if (!isEmpty(filterState["transactionTypes"])) {
      arr = [];
      filterState["transactionTypes"].forEach((item) => arr.push(item.value));
      filterPayload["transaction_type_id"] = arr;
    }

    if (!isEmpty(filterState["applicableTo"])) {
      arr = [];
      filterState["applicableTo"].forEach((item) => arr.push(item.value));
      filterPayload["applicable_to"] = arr;
    }
    if (!isEmpty(filterState["status"])) {
      arr = [];
      filterState["status"].forEach((item) => arr.push(item.value));
      filterPayload["status"] = arr;
    }
    if (!isEmpty(filterState["offerType"])) {
      arr = [];
      filterState["offerType"].forEach((item) => arr.push(item.value));
      filterPayload["offer_type"] = arr;
    }
    if (filterState["startDate"]) {
      filterPayload["start_date"] = [
        moment(filterState["startDate"]).format("YYYY-MM-DD"),
      ];
    }
    if (filterState["endDate"]) {
      filterPayload["end_date"] = [
        moment(filterState["endDate"]).format("YYYY-MM-DD"),
      ];
    }
    return filterPayload;
  };

  const getOfferList = async () => {
    let payloadData = totalFilterCount === 0 ? {} : makeFilterPayload();
    let searchValue = { search: searchKey || "" };
    let payload = { ...payloadData, ...searchValue };
    const data = await apiCallPost(URLS.OFFER_LIST, payload, true);
    if (data.status === 200 && data.data.data) {
      setOffersData(data.data.data);
    }
  };

  const handleEditUserDetails = () => {
    setEditCreatePopup(!editCreatePopup);
    setIsOpenCreateOffer(true);
    setIsMoreItem(false);
  };

  const handleMoreItem = (e, data) => {
    setSelectedUser(data);
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    setKebabHeight(60 * 2 + 20);
    document.body.classList.toggle("overflow-hidden");
  };

  const enableDisableUser = () => {
    setIsMoreItem(false);
    setShowInfo(true);
  };

  const tableRendrer = async (dataSet) => {
    const column = [];
    let tableHeads = dataSet?.header ? dataSet?.header : [];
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
    column.push({
      name: "Contact",
      selector: (data) => (
        <SubmitBtn
          type="button"
          className={"button-outline button-small"}
          name="View"
          onClickFunc={() => OpenViewPopup(data)}
        />
      ),
    });
    column.push({
      name: "Actions",
      selector: (singleItem) => (
        <>
          <div
            className="cursor-pointer ml-4p"
            onClick={(e) => handleMoreItem(e, singleItem)}
          >
            <MoreIcon />
          </div>
          {isMoreItem ? (
            <>
              <span
                className="fixed w-full h-full bg-[transparent] top-0 left-0 z-[999]"
                onClick={() => {
                  setIsMoreItem(false);
                  document.body.classList.remove("overflow-hidden");
                }}
              ></span>
              <ApiTableList
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                kebabHeight={kebabHeight}
                className="moreItemsTooltip rounded-[20px] p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[144px] right-40p"
              >
                <div
                  className="px-12p py-12p flex items-center font-normal cursor-pointer"
                  onClick={() => handleEditUserDetails()}
                >
                  <span className="mr-8p min-w-0">{<EditIconGrey />}</span>
                  Edit
                </div>
                {selectedUser.status !== 0 ? (
                  <div
                    onClick={() => enableDisableUser()}
                    className="px-12p py-12p flex items-center font-normal cursor-pointer"
                  >
                    <span className="mr-8p min-w-0">{<EnableUserIcon />}</span>
                    Deactivate
                  </div>
                ) : (
                  ""
                )}
              </ApiTableList>
            </>
          ) : null}
        </>
      ),
    });
    setTableHead(column);
  };

  const contentRenderer = (data, item) => {
    if (item.key == "status_text") {
      return (
        <p className={getStagingColor(data[item.key])}>{data[item.key]}</p>
      );
    } else if (item.key == "startDate" || item.key == "endDate") {
      return moment(data[item.key]).format("DD/MM/YYYY");
    } else {
      return data[item.key];
    }
  };
  const openCreateRolePopUp = () => {
    setIsOpenCreateOffer(!isOpenCreateOffer);
    document.body.classList.add("overflow-hidden");
  };

  const OpenViewPopup = (data) => {
    setSelectedUser(data);
    setShowViewPopUp(true);
  };

  // open close filter
  const handleIntrestFilter = () => {
    setIsIntrestFilter((prevState) => !prevState);
    if (!isIntrestFilter) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const getConfigData = async (type, id) => {
    if (type === "role") {
      setPayloadConfig({
        ...payloadConfig,
        ["role_id"]: id.value,
        ["category_id"]: "",
      });
    }
    if (type === "domain") {
      setPayloadConfig({
        ...payloadConfig,
        ["category_id"]: id.value,
      });
    }
  };

  return (
    <>
      <div className="body-bg-gray pb-2 pt-24p">
        <div className="container">
          <div className="flex flex-wrap pb-1 justify-between gap-1">
            <div className="font-bold text-xl leading-30p text-colorLightBlack">
              Manage Offer
            </div>
            <div className="flex gap-1">
              <SubmitBtn
                type="button"
                className={"button-outline button-small"}
                name="Create Offer"
                onClickFunc={openCreateRolePopUp}
              />
            </div>
          </div>
          <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-1">
            <div className="flex justify-between text-base text-colorLightBlack pb-1 flex-wrap">
              <div className="flex flex-col">
                <span className="font-bold block md:inline-block mb-1 md:mb-0 leading-3 md:leading-1.5">
                  List of Offer
                </span>
              </div>
              <div className="flex relative w-full md:w-auto">
                <div className="flex flex-col relative w-full md:w-auto">
                  <SearchField
                    label="Search here... "
                    setSearchKey={setSearchKey}
                    debouncedQuery={debouncedQuery}
                    setDebouncedQuery={setDebouncedQuery}
                    autoCompleteOptions={autoCompleteOptions}
                  />
                </div>
                <div
                  onClick={handleIntrestFilter}
                  className="rounded-lg border border-colorDarkGrey/20 ml-12p min-w-[87px] flex justify-between items-center px-8p text-sm cursor-pointer h-44p absolute right-0 top-[-64px] md:static"
                >
                  <FilterIcon />
                  Filter
                  {totalFilterCount > 0 && (
                    <span className="absolute w-20p h-20p text-center right-[-5px] top-[-10px] rounded-full bg-bgDarkYellow text-colorWhite text-sm">
                      {totalFilterCount}
                    </span>
                  )}
                </div>
                {isIntrestFilter && (
                  <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
                )}
                {isIntrestFilter && (
                  <Filter
                    handleIntrestFilter={handleIntrestFilter}
                    setTotalFilterCount={setTotalFilterCount}
                    setFilterState={setFilterState}
                    filterState={filterState}
                    allFIlterData={allFIlterData}
                    getOfferList={getOfferList}
                    getConfigData={getConfigData}
                    initialState={initialState}
                    setIsApplyBtn={setIsApplyBtn}
                    isApplyBtn={isApplyBtn}
                  />
                )}
              </div>
            </div>
            <ManageOffer>
              <TableCrud
                tHead={tableHead}
                tBody={tableBody}
                expandableRows={false}
                className="manage-offer border border-colorGreyLight rounded-lg"
              />
            </ManageOffer>

            {isOpenCreateOffer && (
              <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
            )}
            {isOpenCreateOffer && (
              <CreateOfferPopup
                setIsOpenCreateOffer={setIsOpenCreateOffer}
                selectedUser={selectedUser}
                editOffer={editCreatePopup}
                setEditOffer={setEditCreatePopup}
                allFIlterData={allFIlterData}
                getConfigData={getConfigData}
                getOfferList={getOfferList}
                setIsSuccess={setIsSuccess}
                setShowMsg={setShowMsg}
              />
            )}

            {showViewPopUp && (
              <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
            )}
            {showViewPopUp && (
              <View
                setShowViewPopUp={setShowViewPopUp}
                selectedUser={selectedUser}
                setIsViewResourceLink={setIsViewResourceLink}
                setViewResourceLinkData={setViewResourceLinkData}
              />
            )}

            {isViewResourceLink && (
              <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
            )}
            {isViewResourceLink && (
              <MultipleResourceLink
                setShowInfo={setIsViewResourceLink}
                viewResourceLinkModel={viewResourceLinkData}
              />
            )}
            {showMsg && (
              <ToastSucessMsg
                msgData={showMsg}
                isSuccess={isSuccess}
                setState={setShowMsg}
              />
            )}
          </div>
        </div>
      </div>

      {showInfo && (
        <CommonPopup
          title={
            selectedUser.status === 1 ? "Deactivate Offer" : "Activate Offer"
          }
          description={`${
            selectedUser.status === 1
              ? "Are you sure you want to Deactivate this Offer?"
              : "Are you sure you want to Activate this Offer?"
          }`}
          setShowInfo={setShowInfo}
          descriptionClass="justify-center flex"
          submitBtn={true}
          url={URLS?.OFFER_STATUS_UPDATE}
          payload={{
            status: selectedUser.status === 1 ? 0 : 1,
            offer_id: selectedUser.offerId,
          }}
          callbackFn={getOfferList}
          btnOne="No"
          btnTwo="Yes"
        />
      )}
    </>
  );
};

export default ManageApi;
