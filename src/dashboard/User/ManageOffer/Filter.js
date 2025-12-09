import { useEffect } from "react";
import DateInput from "../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn";
import { isEmpty } from "../../../utils/common";

const Filter = ({
  handleIntrestFilter,
  setTotalFilterCount,
  filterState,
  setFilterState,
  getConfigData,
  allFIlterData,
  getOfferList,
  initialState,
  setIsApplyBtn,
  isApplyBtn,
}) => {
  let isEnableBtn = true;
  const checkEmpty = () => {
    let count = 0;
    Object.keys(filterState)?.forEach((item) => {
      if (
        item !== "startDate" &&
        item !== "endDate" &&
        !isEmpty(filterState[item])
      ) {
        count++;
        isEnableBtn = false;
      }
      if (item === "startDate" || item === "endDate") {
        if (filterState[item]) {
          count++;
          isEnableBtn = false;
        }
      }
    });
    setTotalFilterCount(count);
    return isEnableBtn;
  };

  useEffect(() => {
    if (isApplyBtn && checkEmpty()) {
      getOfferList();
    }
  }, [isApplyBtn, checkEmpty()]);

  const changeHandlerMulti = (dataSet, dropDownType) => {
    let getValues =
      "startDate" === dropDownType || "endDate" === dropDownType
        ? dataSet
        : [...dataSet];
    const _filterMeta = { ...filterState, [dropDownType]: getValues };
    setFilterState(_filterMeta);
  };

  const clearField = () => {
    document.body.classList.remove("overflow-hidden");
    setFilterState(initialState);
    setTotalFilterCount(0);
    if (isApplyBtn) {
      getOfferList();
    }
    setTimeout(() => {
      setIsApplyBtn(false);
    }, 10);
  };

  const optionRenderer = (opt = []) => {
    let optionArray = [];
    opt?.forEach((data) => {
      if (data) {
        optionArray.push(data);
      }
    });
    return optionArray;
  };

  const applyFilter = () => {
    setIsApplyBtn(true);
    handleIntrestFilter();
    getOfferList();
  };

  const clickCrossBtn = () => {
    handleIntrestFilter();
    setIsApplyBtn(false);
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[14] flex">
      <div className="shadow-lightGrey bg-colorWhite top-0 transform-none w-[348px] flex fixed right-0 h-screen">
        <div className=" max-h-full overflow-hidden relative flex flex-col w-full outline-0 rounded-lg">
          <div className="flex justify-between py-24p border border-t-0 border-x-0 border-colorGrey/[0.12] pb-12p mt-0 mx-24p mb-14p">
            <div className="font-bold text-xl text-color[#252C32]">Filter</div>
            <div className="cursor-pointer" onClick={clickCrossBtn}>
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p pt-10p overflow-y-auto flex-auto">
            <DropdownInput
              name="role"
              placeholder="Role"
              value={optionRenderer(filterState["role"])}
              options={allFIlterData?.role}
              className=""
              onChange={(e) => {
                getConfigData("role");
                changeHandlerMulti(e, "role");
              }}
              isMulti={true}
              chips={true}
            />
            <DropdownInput
              title="Domain"
              name="domain"
              placeholder="Domain"
              value={optionRenderer(filterState["domain"])}
              options={allFIlterData?.domain}
              className=""
              onChange={(e) => {
                getConfigData("domain");
                changeHandlerMulti(e, "domain");
              }}
              isMulti={true}
              chips={true}
            />
            <DropdownInput
              title="Transaction Type"
              name="transactionTypes"
              placeholder="Transaction Type"
              value={optionRenderer(filterState["transactionTypes"])}
              options={allFIlterData?.transactionTypes}
              className=""
              onChange={(e) => changeHandlerMulti(e, "transactionTypes")}
              isMulti={true}
              chips={true}
            />
            <DropdownInput
              title="Applicable To"
              name="applicableTo"
              placeholder="Applicable To"
              value={optionRenderer(filterState["applicableTo"])}
              options={allFIlterData?.applicableTo}
              className=""
              onChange={(e) => changeHandlerMulti(e, "applicableTo")}
              isMulti={true}
              chips={true}
            />
            <DateInput
              name="Offer Start Date"
              passDateToComponent={(date) => {
                changeHandlerMulti(date, "startDate");
              }}
              selectedDate={
                filterState?.startDate ? new Date(filterState?.startDate) : null
              }
              classParent="mb-24p"
              dateFormat="dd/MM/yyyy"
              disabled={false}
              required={false}
            />

            <DateInput
              name="Offer End Date"
              passDateToComponent={(date) => {
                changeHandlerMulti(date, "endDate");
              }}
              selectedDate={
                filterState?.endDate ? new Date(filterState?.endDate) : null
              }
              classParent="mb-24p"
              dateFormat="dd/MM/yyyy"
              disabled={false}
              required={false}
            />
            <DropdownInput
              title="Offer Type"
              name="offerType"
              placeholder="Offer Type"
              value={optionRenderer(filterState["offerType"])}
              options={allFIlterData?.offerType}
              className=""
              onChange={(e) => changeHandlerMulti(e, "offerType")}
              isMulti={true}
              chips={true}
            />
            <DropdownInput
              title="Status"
              name="status"
              placeholder="Status"
              value={optionRenderer(filterState["status"])}
              options={allFIlterData?.status}
              className=""
              onChange={(e) => changeHandlerMulti(e, "status")}
              isMulti={true}
              chips={true}
            />
          </div>
          <div className="p-24p">
            <SubmitBtn
              type="submit"
              onClickFunc={applyFilter}
              name="Apply"
              className={`mb-1 ${checkEmpty() && "disable"}`}
            />
            <SubmitBtn
              type="submit"
              onClickFunc={clearField}
              name="Clear"
              className={` button-outline ${checkEmpty() && "disable"}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filter;
