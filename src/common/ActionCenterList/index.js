import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { apiCallPost } from "../../utils/api";
import { URLS } from "../../utils/endpoints";
import { getCookie } from "../CookieUtil";
import CommonPopup from "../popup";
import SubmitBtn from "../submitBtn";
import { tailwindClass } from "./tailwindClasses";

const ActionCenterList = () => {
  // Destructuring Tailwind classes from tailwindClass object
  const {
    ac_cen_wrap,
    ac_cen_box,
    ac_cen_badge,
    ac_cen_badge_orange,
    ac_cen_badge_green,
    ac_cen_badge_blue,
    ac_cen_badge_grey,
    ac_cen_box_inner,
    ac_cen_text,
    ac_cen_text_dot,
    ac_cen_actions,
    ac_cen_count_link,
    ac_cen_button_outline,
    ac_cen_count_circle,
    ac_cen_button_fill,
  } = tailwindClass;

  const selectTagColor = [
    { tag: "Onboarding and Integration", tagColor: ac_cen_badge_orange },
    { tag: "Post-Live", tagColor: ac_cen_badge_green },
    { tag: "Post Live", tagColor: ac_cen_badge_green },
    { tag: "General", tagColor: ac_cen_badge_blue },
    { tag: "Portal Administration", tagColor: ac_cen_badge_orange },
    { tag: "Approvals", tagColor: ac_cen_badge_green },
    { tag: "Informational", tagColor: ac_cen_badge_grey },
  ];

  const [showLinkInfo, setShowLinkInfo] = useState(false);
  const [lindValue, setLindValue] = useState([]);
  const [eventId, setEventId] = useState("");
  const [actionListData, setActionListData] = useState([]);
  const [isCheckNow, setIsCheckNow] = useState(true);
  const [countData, setCountData] = useState([]);

  // Fetch user data and action center data from Redux store
  const checkNowData = useSelector((state) => state);
  const userData = checkNowData.userDetails.user;
  const actionCenterReduxList =
    checkNowData?.actionCenterSlice?.actionCenterReduxData?.payload;

  const navigate = useNavigate();
  const ticket_URL = process.env.REACT_APP_TICKET_BASE_URL;
  const isAdmin = userData.is_admin;

  // useEffect hook to fetch action center list on component mount
  useEffect(() => {
    if (!actionCenterReduxList?.length) {
      getCentreList();
    }
  }, [isAdmin]);

  // Function to fetch action center list based on priority
  const getCentreList = async (priority = 1) => {
    const urlLink = isAdmin
      ? URLS.GET_ADMIN_ACTION_CENTRE
      : URLS.GET_NP_ACTION_CENTRE;
    const res = await apiCallPost(urlLink, { priority: priority }, true); // API call to fetch Action centre list
    if (res?.data?.data) {
      setActionListData(res?.data?.data);
    }
  };

  // Function to update count data
  const getCount = (data) => {
    let dataCount = countData ? [...countData, data] : [data];
    setCountData(dataCount);
  };

  // Function to check if a value is already in count data
  const checkValue = (index) => {
    let getCount = countData?.find((xItem) => xItem.index == index)?.value;
    return getCount;
  };

  const checkNowFunc = () => {
    setIsCheckNow(false);
    getCentreList(null);
  };

  const linkPopup = (linkData, id) => {
    setEventId(id);
    const getLink = linkData?.split(",");
    setLindValue(getLink);
    setShowLinkInfo(true);
  };

  const getColorValue = (index) => {
    let colorValue = checkValue(index)
      ? (checkValue(index).indexOf("%") > -1
          ? ac_cen_count_link
          : ac_cen_count_circle) + " pointer-events-none"
      : ac_cen_count_link;
    return colorValue;
  };

  return (
    <div className={ac_cen_wrap}>
      {actionListData?.map((item, index) => {
        return (
          <div key={item?.action_centre_event_id} className={ac_cen_box}>
            <div
              className={
                ac_cen_badge +
                " " +
                selectTagColor?.find((xItem) => item.tag == xItem.tag)?.tagColor
              }
            >
              {item.tag}
            </div>
            <div className={ac_cen_box_inner}>
              <div className={ac_cen_text}>
                <span className={ac_cen_text_dot}>{item.text}</span>
              </div>
              <div className={ac_cen_actions}>
                {[6, 7, 8, 9, 10].includes(item?.action_centre_event_id) ? (
                  <div
                    className={ac_cen_count_link}
                    onClick={() =>
                      linkPopup(item.count, item?.action_centre_event_id)
                    }
                  >
                    {item?.action_centre_event_id == 10
                      ? "Get Role"
                      : "Get Link"}
                  </div>
                ) : (
                  item.count && (
                    <div
                      className={getColorValue(index)}
                      onClick={() =>
                        getCount({ index: index, value: item.count })
                      }
                    >
                      {checkValue(index) ? checkValue(index) : "Get Count"}
                    </div>
                  )
                )}
                <SubmitBtn
                  type="button"
                  className={ac_cen_button_outline}
                  name="Complete this Item"
                  onClickFunc={
                    [37, 115].includes(item.action_centre_event_id)
                      ? () =>
                          window.open(
                            isAdmin
                              ? `${ticket_URL}/en/member/login`
                              : `${ticket_URL}/en/member/login?token=${getCookie(
                                  "uv_desk_token"
                                )}`
                          )
                      : () => navigate(item?.redirect_url)
                  }
                />
              </div>
            </div>
          </div>
        );
      })}
      {isCheckNow && (
        <div className={ac_cen_box}>
          <div className={ac_cen_box_inner}>
            <div className={ac_cen_text}>
              <span className={ac_cen_text_dot}>There may be more actions</span>
            </div>
            <div className={ac_cen_actions}>
              <SubmitBtn
                type="button"
                className={ac_cen_button_fill}
                name="Check Now"
                onClickFunc={() => checkNowFunc()}
              />
            </div>
          </div>
        </div>
      )}
      {showLinkInfo && (
        <CommonPopup
          title={eventId == 10 ? "Roles" : "Join Link"}
          setShowInfo={setShowLinkInfo}
          descriptionClass="justify-center flex"
          submitBtn={true}
        >
          <ul className="list-disc">
            {lindValue?.map((xItem, index) => {
              return (
                <li key={index}>
                  <a rel="noreferrer" target="_blank" href={xItem}>
                    {xItem}
                  </a>
                </li>
              );
            })}
          </ul>
        </CommonPopup>
      )}
    </div>
  );
};

export default ActionCenterList;
