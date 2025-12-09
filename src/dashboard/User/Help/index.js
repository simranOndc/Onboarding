import { useEffect, useState } from "react";
import CallIcon from "../../../common/icons/CallIcon";
import MessageIcon from "../../../common/icons/MessageIcon";
// import TicketReviewIcon from "../../../common/icons/TicketReviewIcon";
// import SubmitBtn from "../../../common/submitBtn";
import { helpData } from "./constant";

const Help = () => {
  const [isMobileView, setIsMobileView] = useState(false);
  const handleResize = () => {
    setIsMobileView(window.innerWidth < 768); // Adjust the threshold as needed.
  };

  useEffect(() => {
    handleResize(); // Check initial view.
    window.addEventListener("resize", handleResize);

    // Clean up the event listener when the component unmounts.
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const getComponent = (data, icon, i) => {
    if (icon === "mail") {
      return <></>; // Client chamge the requirement
    } else {
      return (
        <>
          {isMobileView ? (
            <a className="whitespace-nowrap mobile" href={`tel:${data}`}>
              {i === 0 ? "" : <span>,&nbsp;</span>}
              {data}
            </a>
          ) : (
            <span className="whitespace-nowrap desktop">
              {i === 0 ? "" : <span>,&nbsp;</span>}
              {data}
            </span>
          )}
        </>
      );
    }
  };
  return (
    <div className="body-bg-gray pb-2 pt-24p ">
      <div className="container">
        <div className="rounded-[20px] p-12p lg:p-24p mb-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite paragraph-content text-sm font-normal">
          <div className="text-md text-colorLightBlack font-bold">
            {helpData?.title}
          </div>
          <div className="text-sm text-colorGrey mt-8p">
            {helpData?.subTitle}
          </div>
          <div className="mt-[32px]">
            <span className="text-colorLightBlack font-bold">
              Raise request for support here:{" "}
              <a
                href=" http://portal-tickets.ondc.org/en/formbuilder/preview/2"
                target="_blank"
                rel="noreferrer"
                className="ml-[18px] border border-2 border-[#00aeef] font-bold text-[#00aeef] w-auto mt-20p p-[4px_10px] rounded-[4px]"
              >
                Request support
              </a>
            </span>
          </div>
          <div className="mt-36p sm:flex justify-start gap-1">
            {helpData?.data?.map((item) => {
              return (
                <div
                  key={item.key}
                  className="relative pl-44p font-bold text-base text-colorLightBlack basis-1/2 mb-1 last:mb-0"
                >
                  <span className="w-36p h-36p border border-colorLightGrey rounded inline-flex justify-center items-center absolute left-0 top-">
                    {item?.icon === "call" ? <CallIcon /> : <MessageIcon />}
                  </span>
                  {item.title}
                  <div className="flex flex-wrap font-normal text-sm text-colorGrey">
                    {item.contact.map((data, i) => {
                      return getComponent(data, item?.icon, i);
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* <div className="rounded-[20px] p-12p lg:p-24p mb-24p bg-bgDarkBlue/[0.06] paragraph-content text-sm font-normal">
          <div className="relative pl-[76px]">
            <div className=" bg-white rounded-[50%] w-[66px] h-[66px] flex items-center justify-center absolute left-0 top-0">
              <TicketReviewIcon />
            </div>
            <div className="text-md text-colorLightBlack font-bold">
              {helpData?.ticket_title}
            </div>
            <div className="text-sm text-colorGrey mt-8p">
              {helpData?.ticket_text}
            </div>

            <SubmitBtn
              type="submit"
              name="Continue"
              className="button-outline button-small w-auto mt-20p button-transparent"
              onClickFunc={() => {
                return window.open(`/create-ticket`, "_self");
              }}
            />
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Help;
