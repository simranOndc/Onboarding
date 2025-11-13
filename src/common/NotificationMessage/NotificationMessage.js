import moment from "moment/moment";
import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import NotificationIcon from "../icons/NotificationIcon";

const MessageNotification = ({
  setIsMessageNotification,
  notificationList,
  setNotificationModal,
  notificationModal,
  unReadNotification,
}) => {
  const user = useSelector((state) => state?.userDetails?.user?.is_admin);
  const navigate = useNavigate();

  const notificationHandler = () => {
    unReadNotification({});
    handleModal();
    if (user) {
      navigate("/admin/view-notification");
    } else {
      navigate("/view-notification");
    }
  };
  const handleModal = () => {
    setIsMessageNotification(false);
    setNotificationModal(false);
  };
  return (
    <>
      <span
        className="fixed w-[100%] h-[100%] bg-[transparent] left-[0] top-[0] z-[2]"
        onClick={() => handleModal()}
      ></span>

      <div
        className={`${
          user ? "right-0" : "left-0 lg:left-auto lg:right-0 "
        } p-1 absolute top-[40px]  w-[280px] lg:w-[312px] z-[9] rounded-[20px] shadow-lightGrey bg-colorWhite`}
      >
        <div className="flex justify-between items-center border-b border-colorGreyLight pb-10p mb-1">
          <div className="flex font-bold text-md text-colorLightBlack">
            <NotificationIcon className="shrink-0 mr-6p" /> Notification
          </div>
          <span
            className="font-bold cursor-pointer text-sm text-bgDarkBlue"
            onClick={() => notificationHandler()}
          >
            View All
          </span>
        </div>
        {notificationModal && (
          <div className="overflow-hidden overflow-y-auto max-h-[300px] md:max-h-[400px] pr-4p mr-[-4px] custom-scroll">
            {notificationList?.list?.length > 0 ? (
              (notificationList?.list || []).map((list, i) => {
                return (
                  <div
                    key={i}
                    className={` ${
                      list?.is_read ? "" : "bg-bgDarkBlue/10"
                    } px-12p py-1 rounded-[8px] border-b border-colorGreyLight mb-6p`}
                  >
                    <div className="text-colorGrey text-sm font-bold">
                      {list?.notification_text}
                    </div>
                    <div className="text-colorDarkGrey text-sm font-normal">
                      {moment(list?.created_at).format("DD/MM/YYYY")}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-[20%]">
                <div className="text-colorDarkBlack text-md font-bold">
                  No Notification
                </div>
                <p className="text-sm text-colorDarkGrey">
                  When you have notification(s), you will see them here.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default MessageNotification;
