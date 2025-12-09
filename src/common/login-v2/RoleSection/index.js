import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setRoleID } from "../../../redux/signUpDetails/signUpDetailsSlice";
import { apiCallPost } from "../../../utils/api";
import { addClassInBody } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import CloseIcon from "../../icons/CloseIcon";
import SubmitBtn from "../../submitBtn";
import TextToSpeech from "../../TextToSpeech";
import { TTSBOX } from "../styled";
import { tailwindClasses } from "../tailwindClasses";
import RolesGroup from "./RolesGroup";

const RoleSection = ({
  className = "",
  increaseStep = () => {},
  setIsRoleScreen,
  isRoleScreen,
  step,
  signUpDetails,
}) => {
  const dispatch = useDispatch();

  const { getStartedBtn, loginContainer } = tailwindClasses;
  const [roleMetaData, setRoleMetaData] = useState([]);
  const [activeVoiceOverRole, setactiveVoiceOverRole] = useState(null);
  const [selectedRoleId, setSelectedRoleId] = useState(
    signUpDetails?.selected_role_id || null
  );

  useEffect(() => {
    if (isRoleScreen && step === 1) {
      fetchMetaData();
    }
  }, [isRoleScreen, step]);

  useEffect(() => {
    addClassInBody(activeVoiceOverRole, "voice-modal", "no-modal");
  }, [activeVoiceOverRole]);

  const fetchMetaData = async () => {
    const payload = {
      category_id:
        signUpDetails?.domain_data?.selectedCategory?.category_id || null,
      grandparent_categories_master_id:
        signUpDetails?.domain_data?.selectedDomainModal
          ?.grandparent_category_master_id || null,
    };
    const data = await apiCallPost(URLS.SIGNUP_DOMAIN_META, payload, true);
    if (data?.data?.status == "success") {
      setRoleMetaData(data?.data?.data);
    }
  };

  const handleVoiceOverModal = (e) => {
    if (activeVoiceOverRole?.role_id === e.role_id) {
      setactiveVoiceOverRole(null);
    } else {
      setactiveVoiceOverRole(e);
    }
  };

  const screenHandler = (action) => {
    setIsRoleScreen(false);
    if (action === "PREV") {
      return;
    } else {
      dispatch(setRoleID(selectedRoleId));
      increaseStep();
      return;
    }
  };

  return (
    <div className={`${className} ${loginContainer}`}>
      <div className="text-[30px] pt-[32px] text-[#111827] font-bold mb-[24px] sticky top-[0] bg-[#fff] z-[9]">
        Define your ONDC business profile
      </div>
      <div className="text-[16px] mb-[16px] text-[#6B7280] relative pl-[60px]">
        <div className="absolute left-0 top-[5px] w-[49px] h-[35px] rounded-[24px] border border-1 border-[#00AEEF] text-[16px] font-bold text-[#00AEEF] items-center flex justify-center">
          2/2
        </div>
        <div className="flex flex-wrap">
          <div className="font-bold">
            Now, please tell us how you&#39;ll participate in your selected
            domain.
          </div>
          <div>
            Your role defines your primary function on the ONDC Network.
            We&#39;ve listed the most common roles for your selected domain
            below.
          </div>
        </div>
      </div>
      {roleMetaData?.map((role, i) => (
        <RolesGroup
          key={i}
          metaData={role}
          handleVoiceOverModal={handleVoiceOverModal}
          selectedRoleId={selectedRoleId}
          setSelectedRoleId={setSelectedRoleId}
        />
      ))}
      <div className="flex justify-center items-center  sticky bottom-0 bg-[#fff] left-[0] right-[0] ml-[-12px] mr-[-12px] md:ml-[-42px] md:mr-[-42px] pt-[24px] pb-[24px] border-t border-[#0000000f] z-[10]">
        <div className="flex flex-wrap w-[calc(100%-88px)] justify-between">
          <SubmitBtn
            name="Previous"
            className={`mr-[24px] w-full !max-w-[100%] ${getStartedBtn}`}
            onClickFunc={() => screenHandler("PREV")}
            wrapperClass="flex-[0_0_49%] md:flex-[0_0_49%] md:max-w-[49%]"
          />
          <SubmitBtn
            name="Continue"
            className={`w-full !max-w-[100%] ${getStartedBtn} ${
              !selectedRoleId && "disable"
            }`}
            onClickFunc={() => screenHandler("NEXT")}
            wrapperClass="flex-[0_0_49%] md:flex-[0_0_49%] md:max-w-[49%]"
          />
        </div>
      </div>
      {activeVoiceOverRole && (
        <>
          <span className="mob-layer"></span>
          <TTSBOX className="mob-tts fixed m-auto top-[22vh] left-0 right-0 max-w-[300px] p-[0_0_10px_0] rounded-[6px] bg-[#F1F6F8] z-99">
            <div className="z-[99] relative">
              <div className="flex justify-between mb-[8px] px-[17px]">
                <div className="text-[#082338] font-bold text-[16px] pt-[17px] sticky top-0 bg-[#F1F6F8] z-10 pr-[14px]">
                  {activeVoiceOverRole.role_name}
                </div>
                <span
                  onClick={() => setactiveVoiceOverRole(null)}
                  className="absolute cursor-pointer z-[10] top-[14px] right-[4px]"
                >
                  <CloseIcon />
                </span>
              </div>
              <TextToSpeech>
                {activeVoiceOverRole?.learn_more_content}
              </TextToSpeech>
            </div>
          </TTSBOX>
        </>
      )}
    </div>
  );
};

export default RoleSection;
