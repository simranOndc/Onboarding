import moment from "moment/moment";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
// import ActionCenterList from "../../../common/ActionCenterList";
// import ActionCentreIcon from "../../../common/icons/ActionCentre";
import CancelIcon from "../../../common/icons/CancelIcon";
import EyeShow from "../../../common/icons/EyeShow";
// import HumbergerIcon from "../../../common/icons/HumbergerIcon";
import JoinLinkIcon from "../../../common/icons/JoinLinkIcon";
// import LearnIcon from "../../../common/icons/LearnIcon";
import MoreIcon from "../../../common/icons/MoreIcon";
import CommonPopup from "../../../common/popup";
// import TableCrud from "../../../common/tableCrud";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import ViewWebinarPopup from "../Webinar/viewWebinar";
import Banner from "./Banner";
import BookDemoSlotPopup from "./BookDemoSlot";
import { HomePageBox, WebinarTableListPopup } from "./styled";
import CompleteTask from "../../../common/icons/completeTask";

const RightContent = () => {
  // const [tableHead, setTableHead] = useState([]);
  // const [tableBody, setTableBody] = useState([]);
  // const [isNew, setIsNew] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [selectedRow, setSelectedRow] = useState({});
  const [coorX, setCoorX] = useState();
  const [coorY, setCoorY] = useState();
  const [isMoreItem, setIsMoreItem] = useState(false);
  const [bookSlotPopup, setBookSlotPopup] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [showLinkInfo, setShowLinkInfo] = useState(false);
  const [viewMore, setViewMore] = useState(false);

  // const navigate = useNavigate();

  // Fetch initial data when the component mounts.
  useEffect(() => {
    getData();
    getIsNew();
  }, []);

  useEffect(() => {
    // Re-render table when certain state variables change.
    tableRendrer();
  }, [isMoreItem, tableData]);

  // Function to check if there's a new webinar.
  const getIsNew = async () => {
    const response = await apiCallPost(URLS.IS_NEW_WEBINAR, {});
    if (response?.data?.status === "success") {
      // setIsNew(response?.data?.data?.isNewTag);
    }
  };

  // Function to handle "More" button click in the table.
  const handleMoreItem = (e, data) => {
    setSelectedRow(data);
    setIsMoreItem(!isMoreItem);
    let cursorX = window.innerWidth - e?.clientX;
    let cursorY = e?.clientY;
    setCoorY(cursorY);
    setCoorX(cursorX);
    document.body.classList.toggle("overflow-hidden");
  };

  // Function to toggle the "Book Slot" popup.
  const handleBookSlot = () => {
    setBookSlotPopup(!bookSlotPopup);
  };

  // Function to handle the cancel popup.
  const handleCancelPopup = () => {
    setIsMoreItem(false);
    setShowInfo(true);
  };

  // Function to handle the "Join Link" popup.
  const handleJoinLinkPopup = () => {
    setIsMoreItem(false);
    setShowLinkInfo(true);
  };

  // Function to handle the "View More" option.
  const handleViewMore = () => {
    setIsMoreItem(false);
    setViewMore(true);
  };

  // Function to fetch webinar data.
  const getData = async () => {
    const response = await apiCallPost(URLS.NP_UPCOMING_WEBINAR, {});
    if (response?.data?.status === "success") {
      setTableData(response.data.data);
    }
  };

  // Function to render the table with data.
  const tableRendrer = async () => {
    const column = [];
    let tableHeads = tableData?.header || [];
    let tableList = tableData?.list || [];
    if (tableList) {
      // setTableBody(tableList);
    }
    if (tableHeads[0]?.key !== "#") {
      tableHeads.unshift({ title: "#", key: "#" });
    }
    tableHeads?.map((item) => {
      let obj = {
        name: item.title,
        selector: (data, index) => {
          if (item.title == "#") {
            return index + 1;
          } else if (item.title == "Date") {
            return moment(data[item.key]).format("DD/MM/YYYY");
          } else return data[item.key];
        },
        sortable: item.key == "#" ? false : true,
      };
      column.push(obj);
    });
    column.push({
      name: "Action",
      selector: (singleItem) => (
        <>
          <div
            className="cursor-pointer"
            onClick={(e) => {
              handleMoreItem(e, singleItem);
            }}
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
              <WebinarTableListPopup
                innerWidth={window.innerWidth}
                coorX={coorX}
                coorY={coorY}
                className="moreItemsTooltip rounded-[20px] p-0 lg:p-12p border border-solid border-colorLightGrey shadow-grey absolute bg-colorWhite top-[70%] whitespace-nowrap z-[9999] w-[140px] right-40p"
              >
                <div
                  className="px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                  onClick={handleViewMore}
                >
                  <span className="mr-8p shrink-0">{<EyeShow />}</span>
                  View
                </div>
                <div
                  className="px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                  onClick={() => handleJoinLinkPopup()}
                >
                  <span className="mr-8p shrink-0">{<JoinLinkIcon />}</span>
                  Join Link
                </div>
                {selectedRow?.can_cancel && (
                  <div
                    className="px-12p py-12p flex items-center font-normal cursor-pointer border border-colorGreyLight border-t-0 border-x-0"
                    onClick={handleCancelPopup}
                  >
                    <span className="mr-8p shrink-0">{<CancelIcon />}</span>
                    Cancel
                  </div>
                )}
              </WebinarTableListPopup>
            </>
          ) : null}
        </>
      ),
    });
    // setTableHead(column);
  };

  return (
    <HomePageBox>
      <Link
        to="/integration-create-plan"
        rel="noopener noreferrer"
        className="w-full font-bold flex items-center p-[24px] rounded-[20px] mb-12p bg-[#F5FAFD] border border-1 border-[#00AEEF] text-[18px] text-[#333] text-bold justify-between"
      >
        <span>
          <CompleteTask
            width={24}
            height={24}
            color="#838383"
            className="mr-[12px]"
          />
          Complete your ONDC integration journey&nbsp;
        </span>
        <button className="shimmer-effect min-w-[84px] justify-center inline-flex h-32p text-sm bg-bgDarkBlue rounded py-6p px-12p text-white">
          Continue
        </button>
      </Link>
      {/* <div className="rounded-[20px] p-12p lg:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-24p">
        <div className="flex items-center text-left w-full text-colorLightBlack mb-1 pb-12p text-md font-bold border-b-[1px] border-solid border-colorGreyLight">
          <ActionCentreIcon className="flex-shrink-0 mr-5p" /> Pending Items
        </div>
        <ActionCenterList />
      </div> */}

      {/* <div className="rounded-[20px] p-12p lg:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-[24px]">
        <div className="flex items-center text-left w-full text-colorLightBlack mb-1 pb-12p text-md font-bold border-b-[1px] border-solid border-colorGreyLight">
          <HumbergerIcon className="flex-shrink-0 mr-10p" /> Requests related to
          integration journey
        </div>

        <div className="rounded-[4px] px-16p py-12p border-[1px] border-solid border-[#FBE1C8] bg-[#FBE1C8]/[0.2]">
          <Link
            className="block text-colorDarkBlue font-bold text-sm leading-2"
            to="/envirornment-access-request"
          >
            Request whitelisting in Staging registry
          </Link>
          <Link
            className="block text-colorDarkBlue font-bold text-sm leading-2"
            to="/book-demo-request"
          >
            Book Demo Slot
          </Link>
        </div>
      </div> */}
      {/* <div className="rounded-[20px] p-12p lg:p-24p mt-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite">
        <div className="flex items-center text-left w-full text-colorLightBlack mb-1 pb-12p text-md font-bold border-b-[1px] border-solid border-colorGreyLight">
          <LearnIcon className="flex-shrink-0 mr-10p" /> Learning Centre
        </div>

        <div className="mb-4p text-base font-bold text-colorGrey">
          ONDC Academy
        </div>
        <div className="mb-8p paragraph-content text-sm font-normal text-colorDarkGrey">
          <p>
            A curated learning experience with an aim to educate all
            participants about the network, providing guidance and best
            practices for a successful e-commerce journey with fewer setbacks.
          </p>
        </div>
        <Link
          to="https://www.ondc.academy"
          target="_blank"
          className="text-sm font-bold text-bgDarkBlue"
        >
          https://www.ondc.academy
        </Link>

        <div className="mt-24p">
          <div className="font-bold text-colorGrey">
            Book your slot for Upcoming Webinars{" "}
            {isNew && (
              <span className="new-tag bg-[#1C75BC] text-white text-sm font-normal p-2p rounded-[4px]">
                New !
              </span>
            )}
          </div>
          <p className="font-normal text-sm text-colorDarkGrey">
            ONDC conducts regular webinars to provide guidance that equip you
            with the tools and strategies to help you with your integration
            journey for your chosen domain. The webinars covers range of topics.
            Explore these webinar by clicking on the button below.
          </p>
          <button
            className="min-w-[118px] justify-center inline-flex h-32p text-sm bg-bgDarkBlue rounded py-6p px-12p text-white mt-8p"
            onClick={() => {
              navigate("/book-webinar");
            }}
          >
            Explore Webinars
          </button>
        </div>

        <div className="mb-8p mt-24p text-base font-bold text-colorGrey">
          Your Upcoming Webinars
        </div>

        <div
          className={`relative overflow-x-auto border-colorGreyLight rounded-lg text-sm text-left w-full ${
            tableBody?.length > 0 ? "border" : ""
          } `}
        >
          {tableBody?.length > 0 ? (
            <TableCrud
              className="homepageTblList crud_tbale"
              tHead={tableHead}
              tBody={tableBody}
              pagination={true}
            />
          ) : (
            <div className="text-center py-[100px] text-colorDarkGrey text-sm">
              <div className="text-colorLightBlack text-md font-bold"></div>
              No Upcoming Webinars.
            </div>
          )}
        </div>
      </div> */}

      <Banner />
      {showInfo && (
        <CommonPopup
          title="Cancel"
          description="Are you sure you want to Cancel this Webinar?"
          setShowInfo={setShowInfo}
          descriptionClass="justify-center flex"
          submitBtn={true}
          url={URLS.CANCEL_WEBINAR}
          payload={{
            webinar_id: selectedRow?.webinar_id,
            webinar_date_timing_id: selectedRow?.webinar_date_timing_id,
            webinar_participant_id: selectedRow?.webinar_participant_id,
          }}
          callbackFn={getData}
        />
      )}
      {showLinkInfo && (
        <CommonPopup
          title="Join Link"
          setShowInfo={setShowLinkInfo}
          descriptionClass="justify-center flex"
          submitBtn={true}
        >
          <a rel="noreferrer" target="_blank" href={selectedRow?.venue_link}>
            {selectedRow?.venue_link}
          </a>
        </CommonPopup>
      )}
      {viewMore && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {viewMore && (
        <ViewWebinarPopup
          selectedRow={selectedRow}
          setSelectedRow={setSelectedRow}
          setViewMore={setViewMore}
        />
      )}
      {bookSlotPopup && <BookDemoSlotPopup handleBookSlot={handleBookSlot} />}
    </HomePageBox>
  );
};

export default RightContent;
