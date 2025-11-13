import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ViewList from "../../../dashboard/Admin/ManageNpProfile/ViewList";
import { apiCallPost } from "../../../utils/api";
import { isEmpty } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import { ToastMessages } from "../../ToastMessages";
import BackArrowIcon from "../../icons/BackArrowIcon";
import Footer from "../../layout/footer";
import CommonHeader from "../../layout/header/CommonHeader";
import CommonPopup from "../../popup";
import TableCrud from "../../tableCrud";
import { NPSubmitInt } from "./styled";

const MerchantInterest = () => {
  //  State variables for managing form data and error handling
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [isViewData, setIsViewData] = useState(false);
  const [viewData, setViewData] = useState([]);
  const [title, setTitle] = useState("");
  const [isSubsSuccess, setIsSubsSuccess] = useState(false);
  const [tableData, setTableData] = useState();
  const [perPage, setPerPage] = useState(20);
  const [totalPages, setTotalPages] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const mobile = location?.state;

  // Fetch merchant list on component mount
  useEffect(() => {
    if (mobile) {
      getMerchantList();
    } else {
      navigate("/unsubscribe");
    }
  }, [mobile]);

  // Function to fetch merchant list
  const getMerchantList = async (page = 1, perPage = 20) => {
    let payload = { mobile: mobile, pageNumber: page, pageSize: perPage };
    const data = await apiCallPost(URLS.MERCHANT_LIST, payload, false);
    if (data?.status === 200 && data?.data?.status === "success") {
      setTableData(data?.data?.data);
      setTotalPages(data?.data?.data?.totalRecords);
    }
  };

  // Function to render table data
  useEffect(() => {
    tableRendrer(tableData);
  }, [tableData]);

  //  Function to render table data
  const tableRendrer = (data) => {
    const column = [];
    let tableHeaders = data?.header ? data?.header : [];
    let tableList = data?.list;
    if (tableList) {
      setTableBody(tableList);
    }
    tableHeaders?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data) => contentRenderer(data, item),
        sortable: false,
      };

      column.push(obj);
    });

    column.push({
      // Action column
      name: "Action",
      selector: (singleItem) => (
        <div
          onClick={() => openUnsubscribePopUp(singleItem)}
          className="cursor-pointer min-w-[100px] border-[1.5px] border-colorDarkBlue rounded-[4px] text-sm font-bold text-colorDarkBlue text-center p-[5px]"
        >
          Unsubscribe
        </div>
      ),
    });
    setTableHead(column);
  };
  // Function to render content in table
  const contentRenderer = (data, item) => {
    if (item.key === "Domain") {
      let tempData = [];
      let charLenth = "";
      data[item.key]?.forEach((item) => {
        charLenth += item.label;
        tempData.push({
          id: item?.value,
          parentName: item?.label,
          childData:
            (item?.options || []) &&
            item?.options?.map((xItem) => {
              charLenth += item.label;
              return { id: xItem?.value, childName: xItem?.label };
            }),
        });
      });
      return (
        <div>
          <p className="t-heading">{item.title}</p>
          {data[item.key]?.slice(0, 1)?.map((xItem, index) => {
            return (
              <div className="t-text" key={index}>
                <div>{xItem?.label}</div>
                <div className={`${xItem?.label && "ml-[7px]"}`}>
                  {(xItem?.options || []) &&
                    xItem?.options?.slice(0, 2)?.map((item) => {
                      return (
                        <div key={item?.value}>
                          {(xItem?.label ? "- " : "") + item?.label}
                        </div>
                      );
                    })}
                </div>
              </div>
            );
          })}

          {charLenth?.length > 30 && (
            <div
              className="text-sm font-bold text-colorDarkBlue cursor-pointer mt-4p"
              onClick={() => {
                setViewData(tempData);
                setIsViewData(true);
                setTitle("Domains");
              }}
            >
              View More
            </div>
          )}
        </div>
      );
    } else if (
      // Area of operation
      item.key === "AreaOfOperation" &&
      Array.isArray(data[item.key])
    ) {
      let tempData = [];
      let charLenth = "";
      data[item.key]?.forEach((item) => {
        charLenth += item?.statename;
        tempData?.push({
          id: item?.state_id,
          parentName: item?.statename,
          childData:
            (item?.cities || []) &&
            item?.cities.map((xItem) => {
              charLenth += xItem?.cityname;
              return { id: xItem?.cityid, childName: xItem?.cityname };
            }),
        });
      });
      return (
        <>
          {!isEmpty(data[item.key]) ? (
            <div>
              <p className="t-heading">{item?.title}</p>
              {data[item.key]?.slice(0, 1)?.map((item) => {
                return (
                  <div key={item?.state_id} className="t-text">
                    <div>{item?.statename}</div>
                    {(item?.cities || []) &&
                      item?.cities?.slice(0, 2)?.map((xItem) => {
                        return (
                          <div
                            className={`${item?.statename && "ml-[8px]"}`}
                            key={xItem?.cityid}
                          >
                            {(item?.statename ? "- " : "") + xItem?.cityname}
                          </div>
                        );
                      })}
                  </div>
                );
              })}
              {charLenth?.length > 30 && (
                <div
                  className=" cursor-pointer mt-8p text-colorDarkBlue text-sm font-bold"
                  onClick={() => {
                    setViewData(tempData);
                    setIsViewData(true);
                    setTitle("Area of Operations");
                  }}
                >
                  View More
                </div>
              )}
            </div>
          ) : (
            "-"
          )}
        </>
      );
    } else {
      return (
        <>
          <p className="t-heading">{item.title}</p>
          <p className="t-text">{data[item.key]}</p>
        </>
      );
    }
  };
  // Function to open unsubscribe popup
  const openUnsubscribePopUp = (data) => {
    const title = "Unsubscribe Interest";
    const msgData = "Are you sure you want to Unsubscribe this interest?";
    ToastMessages(msgData, "", title, "Close", "Yes").then((status) => {
      if (status === true) {
        unsubscribeList(data);
      }
    });
  };
  // Function to unsubscribe interest
  const unsubscribeList = async (obj = {}) => {
    const data = await apiCallPost(
      URLS.MERCHANT_UNSUBSCRIBE,
      { refrence_id: obj?.Refrence_id, mobile: obj?.mobile },
      false
    );
    if (data?.status === 200 && data?.data?.status === "success") {
      setIsSubsSuccess(true);
    }
  };
  // Function to handle per page change
  const handlePerRowsChange = (perPageNum) => {
    setPerPage(perPageNum);
    getMerchantList(1, perPageNum);
  };
  const handlePageChange = (pageNum) => {
    getMerchantList(pageNum, perPage);
  };

  return (
    <>
      <CommonHeader />
      <div className="body-bg-gray pb-2 pt-24p">
        <div className="container overflow-visible">
          <div className="md:z-0 z-[999] md:top-0 top-[60px] flex flex-wrap items-center mb-1 font-bold text-xl text-colorLightBlack">
            <span
              onClick={() => navigate(-1)}
              className="cursor-pointer w-24p h-24p flex items-center justify-center bg-colorGreyLight mr-10p leading-18p rounded-[4px]"
            >
              <BackArrowIcon />
            </span>{" "}
            List of Submitted Interests
          </div>
          <div className="rounded-[20px] px-12p py-12p md:p-24p md:py-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite">
            <NPSubmitInt>
              <TableCrud
                tHead={tableHead}
                tBody={tableBody}
                expandableRows={false}
                pagination={true}
                paginationServer={true}
                paginationPerPage={perPage}
                totalPages={totalPages}
                onChangeRowsPerPage={handlePerRowsChange}
                onChangePage={handlePageChange}
                className="np-submit-int table-mob-view border border-colorGreyLight rounded-[8px]"
              />
            </NPSubmitInt>
          </div>
        </div>
      </div>
      {isViewData && (
        <ViewList
          title={title}
          setShowInfo={setIsViewData}
          viewListData={viewData}
        />
      )}
      {isSubsSuccess && (
        <CommonPopup
          setShowInfo={() => setIsSubsSuccess(false)}
          submitBtn={true}
          descriptionClass="justify-center flex text-center"
          title={"Interest Unsubscribed Successfully"}
          callbackFn={getMerchantList}
        >
          <div className="w-full">
            <div className="text-center mb-1">
              <img
                className="w-[80px] md:w-[100px]"
                src="/img/check-mark-verified.gif"
                alt=""
              />
            </div>
            <div className="mb-1">
              Selected interest has been successfully unsubscribed.
            </div>
          </div>
        </CommonPopup>
      )}
      <Footer />
    </>
  );
};

export default MerchantInterest;
