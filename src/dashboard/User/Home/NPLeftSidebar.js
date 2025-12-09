import { Link } from "react-router-dom";
import ActionCentreIcon from "../../../common/icons/ActionCentre";

const NPLeftSidebar = () => {
  return (
    <div className="rounded-[20px] px-12p lg:px-[24px] border border-solid border-colorLightGrey shadow-grey bg-colorWhite mb-24p ">
      <div className="flex items-center text-left w-full text-colorLightBlack py-12p text-md font-bold border-b-[1px] border-solid border-colorGreyLight cursor-pointer justify-between">
        <span>
          <span className="text-[18px] font-bold">
            <ActionCentreIcon
              width={20}
              height={20}
              className="mr-[8px] flex-shrink-0"
            />
            Actions
          </span>
        </span>
      </div>
      <ul className={`text-[16px] font-bold list-none m-0 p-x py-[12px]`}>
        <li className="mb-[12px] border-b-[1px] border-solid border-colorGreyLight pb-[10px]">
          <Link to="/envirornment-access-request">Staging access request</Link>
        </li>
        <li className="mb-[12px] border-b-[1px] border-solid border-colorGreyLight pb-[10px]">
          <Link to="/profile?tab=authorised-signatory">
            Network Participant Agreement
          </Link>
        </li>
        <li className="mb-[12px] border-b-[1px] border-solid border-colorGreyLight pb-[10px]">
          <Link to="/profile?tab=network-registry">Network Registry</Link>
        </li>
      </ul>
    </div>
  );
};

export default NPLeftSidebar;
