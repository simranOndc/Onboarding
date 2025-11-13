import moment from "moment/moment";
import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import MessageIcon from "../icons/MessageIcon";

const EmailNotification = ({ unReadListing, setIsEmailNotification }) => {
  // Get user details from redux store
  const user = useSelector((state) => state?.userDetails?.user?.is_admin);

  const navigate = useNavigate(); // Get navigate function from react-router-dom

  const redirectPath = (list) => {
    // Redirect to message page
    if (user) {
      if (list?.organisation_message_id) {
        navigate(`/admin/message?details=${list?.organisation_message_id}`); // Redirect to admin message page
      } else {
        navigate(`/admin/message`);
      }
    } else {
      if (list?.organisation_message_id) {
        navigate(`/message?details=${list?.organisation_message_id}`); // Redirect to user message page
      } else {
        navigate(`/message`);
      }
    }
    setIsEmailNotification(false);
  };
  return (
    <>
      <span
        className="fixed w-[100%] h-[100%] bg-[transparent] left-[0] top-[0] z-[2]"
        onClick={() => setIsEmailNotification(false)}
      />
      <div
        className={`${
          user ? "right-0" : "left-0 lg:left-auto lg:right-0 "
        } p-1 absolute top-[40px] w-[280px] lg:w-[312px] z-[9] rounded-[20px] shadow-lightGrey bg-colorWhite `}
      >
        <div className="flex justify-between items-center border-b border-colorGreyLight pb-10p mb-1">
          <div className="flex font-bold text-md text-colorLightBlack">
            <MessageIcon className="shrink-0 mr-6p" /> Message
          </div>
          <span
            className="font-bold cursor-pointer text-sm text-bgDarkBlue"
            onClick={() => redirectPath()}
          >
            View All
          </span>
        </div>
        <div className="overflow-hidden overflow-y-auto max-h-[300px] md:max-h-[400px] pr-4p mr-[-4px] custom-scroll">
          {/* for active unread msg add class "bg-bgDarkBlue/10" */}
          {(unReadListing || []).map((list, i) => {
            return (
              <div
                key={i}
                onClick={() => redirectPath(list)}
                className="px-12p py-1 rounded-[8px] border-b border-colorGreyLight hover:bg-bgDarkBlue/10 cursor-pointer"
              >
                <div className="text-colorGrey text-sm font-bold">
                  {list?.subject}
                </div>
                <div className="text-colorDarkGrey text-sm font-normal">
                  {moment(list?.created_at).format("DD/MM/YYYY")}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default EmailNotification;
