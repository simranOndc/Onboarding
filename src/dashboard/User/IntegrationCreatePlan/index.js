import moment from "moment/moment";
import React, { useContext, useEffect, useLayoutEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import BackArrowIcon from "../../../common/icons/BackArrowIcon";
import EditIconGrey from "../../../common/icons/EditIconGrey";
import MoreIcon from "../../../common/icons/MoreIcon";
import ToggleSidebar from "../../../common/showHide";
import SubmitBtn from "../../../common/submitBtn";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { onBoardingStatus } from "../../../redux/misc";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import AddConfigurationForm from "../Integration/AddConfigurationForm";
import LeftPanelCreatePlan from "./LeftPanelCreatePlan";
import ListBusinessCreatePlan from "./ListBusinessCreatePlan";
import { EditPopUpOpen } from "./styled";
import { tailwindClass } from "./tailwindClasses";

const IntegrationCreatePlan = () => {
  const dispatch = useDispatch();
  const { tableBtn } = tailwindClass;
  const [tableHead, setTableHead] = useState([]);
  const [tableBody, setTableBody] = useState([]);
  const [tableHeaders, setTableHeaders] = useState([]);
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [searchKey, setSearchKey] = useState("");
  const [perPage, setPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState("");
  const [showAddConfig, setShowAddConfig] = useState(false);
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const navigate = useNavigate();

  // Access permissions and user status from context
  const accessPermissions =
    useContext(PermissionContext)?.accessPermissions?.["manage-interest"]?.[
      "submit-interest"
    ];
  const isAdd = +accessPermissions === 1 ? false : true;

  // Context to check if the user is suspended
  const isSuspended = useContext(PermissionContext)?.meData?.isSuspended;

  // Function to get the list data from the API
  const getListData = async (page = 1, perPage = 10) => {
    const response = await apiCallPost(
      URLS.GET_SUBMIT_INTEREST_LIST,
      {
        is_journey_page: 1,
        search: searchKey,
        page_number: page,
        page_size: perPage,
      },
      true
    );
    const data = response?.data?.data;
    if (data) {
      setTableHeaders(data?.header);
      setTableBody(data?.list);
      setTotalPages(data?.totalRecords);
    }
  };

  // Effect to dispatch onboarding status on component mount
  useLayoutEffect(() => {
    dispatch(onBoardingStatus(""));
  }, []);

  // Effect to fetch list data when the search key changes
  useEffect(() => {
    getListData();
  }, [searchKey]);

  // Function to handle different actions (create, comply, edit, view)
  const handleActions = async (item, index) => {
    const organisation_id = tableBody[index]?.organisation_interest_id;
    if (item === "create") {
      const response = await apiCallPost(
        URLS.PLAN_CREATE,
        { organisation_interest_id: organisation_id },
        true
      );
      if (response?.data?.status === "success") {
        // navigate(
        //   `/integration-journey-create-plan?interest=${organisation_id}`
        // );
        navigate(`/integration-journey-comply?interest=${organisation_id}`);
        setIsSuccess(true);
        setShowMsg("Created");
      }
    } else if (item === "comply") {
      navigate(`/integration-journey-comply?interest=${organisation_id}`);
    } else if (item === "edit_plan") {
      navigate(`/integration-journey-comply?interest=${organisation_id}`);
    } else if (item === "view") {
      navigate(`/integration-journey-comply?interest=${organisation_id}`);
    }
  };

  // Effect to update table headers and actions when data changes
  useEffect(() => {
    if (tableHeaders) {
      const column = [];
      let tableList = [...tableBody];
      if (tableList) {
        setTableBody(tableList);
      }
      tableHeaders?.forEach((item) => {
        let obj = {
          name: item.title,
          selector: (data) => data[item.key],
          cell: (data) =>
            item.key !== "created_at" &&
            item.key !== "onboarding_stage_text" ? (
              data[item.key]
            ) : item.key === "onboarding_stage_text" ? (
              <p className={getStagingColor(data[item.key])}>
                {data[item.key]}
              </p>
            ) : (
              moment(data[item.key]).format("DD/MM/YYYY")
            ),
          sortable: true,
        };
        column.push(obj);
      });

      column.push({
        name: "Action",
        selector: (item, index) => (
          <div className="flex justify-center items-center">
            {item?.actions?.can_create_plan && (
              <span
                onClick={() => handleActions("create", index)}
                className={tableBtn}
              >
                Begin
              </span>
            )}
            {item?.actions?.can_comply && (
              <span
                onClick={() => handleActions("comply", index)}
                className={tableBtn}
              >
                Comply
              </span>
            )}
            {item?.actions?.can_view && (
              <span
                onClick={() => handleActions("view", index)}
                className={tableBtn}
              >
                View
              </span>
            )}
            {item?.actions?.can_view_plan_summary && (
              <span
                onClick={() => handleActions("edit_plan", index)}
                className={tableBtn}
              >
                Create Plan
              </span>
            )}
            <span
              className="cursor-pointer ml-4p"
              onClick={(e) => handleMoreItem(e)}
            >
              <MoreIcon />
            </span>
            {isMoreItem && !isAdd && (
              <>
                <span
                  onClick={() => {
                    setIsMoreItem(!isMoreItem);
                    document.body.classList.remove("overflow-hidden");
                  }}
                  className="fixed w-full h-full bg-[transparent] top-0 left-0 z-[999]"
                ></span>

                <EditPopUpOpen
                  innerWidth={window.innerWidth}
                  coorX={coorX}
                  coorY={coorY}
                  className="moreItemsTooltip rounded-[20px] p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[144px] right-40p"
                >
                  {item?.actions?.can_edit_user && (
                    <Link
                      to="/manage-user/?tab=Map%2F+Un-Map+User"
                      className="px-12p py-14p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                    >
                      <div>
                        <span className="mr-8p">
                          <EditIconGrey />
                        </span>{" "}
                        Edit User
                      </div>
                    </Link>
                  )}
                  {item?.actions?.can_edit_service_provider && (
                    <Link
                      to="/service-provider/"
                      className="px-12p py-14p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                    >
                      <div>
                        <span className="mr-8p">
                          <EditIconGrey />
                        </span>{" "}
                        Edit Service Provider
                      </div>
                    </Link>
                  )}
                </EditPopUpOpen>
              </>
            )}
          </div>
        ),
      });
      setTableHead(column);
    }
  }, [tableHeaders, isMoreItem]);

  const handleMoreItem = (e) => {
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    document.body.classList.toggle("overflow-hidden");
  };

  // Rendering the component based on suspension status
  return isSuspended ? (
    <div className="text-center flex justify-center items-center flex-wrap h-[75vh] py-[60px text-sm">
      <div className="text-[#000] text-md font-bold">
        You do not have permission to access this page at the moment. For any
        assistance, please navigate to Help & Support and reach out to us.
      </div>
    </div>
  ) : (
    <>
      <ToggleSidebar />
      <div className="body-bg-gray pb-2 pt-24p">
        <div className="container">
          <div className="flex flex-wrap justify-between gap-[10px] xl:gap-1">
            <div className="font-bold text-xl text-colorLightBlack">
              <span
                onClick={() => navigate(-1)}
                className="cursor-pointer w-24p h-24p inline-block bg-light bg-colorGreyLight mr-12p text-center leading-18p rounded"
              >
                <BackArrowIcon />
              </span>
              Manage Configuration
            </div>
            <div className="overflow-x-auto overflow-y-hidden hide-scrollbar">
              <SubmitBtn
                onClickFunc={() => setShowAddConfig(true)}
                className="button-outline"
                name="Add New Configuration"
              />
            </div>
          </div>

          <div className="lg:flex lg:items-start mt-1">
            <LeftPanelCreatePlan />
            <ListBusinessCreatePlan
              tableHead={tableHead}
              tableBody={tableBody}
              setSearchKey={setSearchKey}
              getListData={getListData}
              perPage={perPage}
              setPerPage={setPerPage}
              totalPages={totalPages}
            />
          </div>
        </div>
      </div>
      {showAddConfig && (
        <AddConfigurationForm
          setIsSuccess={setIsSuccess}
          setShowMsg={setShowMsg}
          showAddConfig={showAddConfig}
          setShowAddConfig={setShowAddConfig}
          getListData={getListData}
        />
      )}
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
          titleToast={"Added successfully!"}
          time={10000}
        />
      )}
    </>
  );
};

export default IntegrationCreatePlan;
