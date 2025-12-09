import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setDomainData } from "../../../redux/signUpDetails/signUpDetailsSlice";
import { apiCallPost } from "../../../utils/api";
import { addClassInBody } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import RadioboxInput from "../../FormsFields/RadioboxInput/RadioboxInput";
import CloseIcon from "../../icons/CloseIcon";
import CommonPopup from "../../popup";
import SubmitBtn from "../../submitBtn";
import TextToSpeech from "../../TextToSpeech";
import { TTSBOX } from "../styled";
import { tailwindClasses } from "../tailwindClasses";
import Domain from "./Domain";

const DomainSelection = ({
  handleInputs,
  getStartedBtn,
  decreaseStep,
  className,
  setIsRoleScreen,
}) => {
  const dispatch = useDispatch();
  const domainRedux = useSelector(
    (state) => state?.signUpDetailsSlice?.domain_data
  );
  const [activeVoiceOverDomain, setActiveVoiceOverDomain] = useState(null);
  const { loginContainer } = tailwindClasses;
  const [domainMetaData, setDomainMetaData] = useState([]);
  const [modalData, setModalData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedDomainModal, setSelectedDomainModal] = useState(
    domainRedux?.selectedDomainModal || null
  );
  const [selectedCategory, setSelectedCategory] = useState(
    domainRedux?.selectedCategory || null
  );

  useEffect(() => {
    fetchMetaData();
  }, []);

  useEffect(() => {
    if (modalData) {
      if (modalData?.categories?.length === 1) {
        setSelectedDomainModal(modalData);
        setSelectedCategory(modalData?.categories[0]);
        setModalData(null);
      } else {
        setShowModal(true);
      }
    }
  }, [modalData]);

  useEffect(() => {
    addClassInBody(activeVoiceOverDomain, "voice-modal", "no-modal");
  }, [activeVoiceOverDomain]);

  const fetchMetaData = async () => {
    const payload = {};
    const data = await apiCallPost(URLS.SIGNUP_DOMAIN_META, payload, true);
    if (data?.data?.status == "success") {
      setDomainMetaData(data?.data?.data);
    }
  };

  const screenHandler = (action) => {
    if (action === "PREV") {
      setIsRoleScreen(false);
      decreaseStep();
      return;
    } else {
      setIsRoleScreen(true);
      dispatch(setDomainData({ selectedDomainModal, selectedCategory }));
      return;
    }
  };

  const handleVoiceOverModal = (e) => {
    // Toggle: If already open, close it; if not, set this domain
    if (
      activeVoiceOverDomain?.grandparent_category_master_id ===
      e?.grandparent_category_master_id
    ) {
      setActiveVoiceOverDomain(null);
    } else {
      setActiveVoiceOverDomain(e);
    }
  };

  return (
    <div className={`${className} ${loginContainer}`}>
      <div className="text-[28px] pt-[32px] text-[#111827] font-bold mb-[24px] sticky top-[0] bg-[#fff] z-[9]">
        Define your ONDC business profile
        <div className="text-[14px] text-[#6B7280] mt-[4px] leading-[18px]">
          Your ONDC business profile is defined by two key factors: your
          business domain or segment and your role on the network. We&apos;ll
          ask you for more details in the next step.
        </div>
      </div>
      <div className="text-[16px] mb-[16px] text-[#6B7280] flex items-start gap-[8px]">
        <div className="flex-[0_0_49px] w-[49px] h-[35px] rounded-[24px] border border-[#00AEEF] text-[16px] font-bold text-[#00AEEF] items-center flex justify-center">
          1/2
        </div>
        <div className="text-[#6B7280]">
          First, let&apos;s select your business domain. We&apos;ll ask about
          your role in the next step.
        </div>
      </div>

      <div className="md:flex md:flex-wrap">
        {domainMetaData?.length > 0 &&
          domainMetaData.map((domain, i) => (
            <Domain
              key={i}
              domain={domain}
              i={i}
              handleInputs={handleInputs}
              handleVoiceOverModal={handleVoiceOverModal}
              selectedDomainModal={selectedDomainModal}
              setModalData={setModalData}
              modalData={modalData}
              selectedCategory={selectedCategory}
            />
          ))}
        {showModal && (
          <CommonPopup
            title="Select Relevant Option"
            className="!max-w-[90%] !w-[540px] mx-auto"
            descriptionClass="max-h-[40vh] px-24p pt-4p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto"
            btnOne="Continue"
            submitBtn={true}
            setShowInfo={() => {
              const exists = modalData?.categories?.find(
                (cat) => cat.category_id === selectedCategory?.category_id
              );
              if (exists) {
                setSelectedDomainModal(modalData);
              }
              setModalData(null);
              setShowModal(false);
            }}
          >
            {modalData?.categories?.map((cat) => {
              return (
                <div
                  key={cat.category_id}
                  className={`mb-[12px] p-[17px_19px] rounded-[6px] border rounded-[6px] ${
                    selectedCategory?.category_id === cat.category_id
                      ? "bg-[#f1f6f8] !border-[#B1E0F2]"
                      : "bg-[#fff]"
                  }`}
                >
                  <RadioboxInput
                    name="domain"
                    value={cat.category_id}
                    label={cat.name}
                    id={cat.category_id}
                    checked={selectedCategory?.category_id === cat.category_id}
                    onChange={() => setSelectedCategory(cat)}
                  />
                  <div className="text-[#6B7280] text-[12px] pl-[28px]">
                    {cat?.description}
                  </div>
                </div>
              );
            })}
          </CommonPopup>
        )}

        {activeVoiceOverDomain && (
          <>
            <span className="mob-layer"></span>
            <TTSBOX className="mob-tts fixed m-auto top-[22vh] left-0 right-0 max-w-[300px] p-[0_0_10px_0] rounded-[6px] bg-[#F1F6F8] z-99">
              <div className="z-[99] relative">
                <div className="flex justify-between mb-[8px] px-[17px]">
                  <div className="text-[#082338] font-bold text-[16px] pt-[17px] sticky top-0 bg-[#F1F6F8] z-10 pr-[14px]">
                    {activeVoiceOverDomain.name}
                  </div>
                  <span
                    onClick={() => setActiveVoiceOverDomain(null)}
                    className="absolute cursor-pointer z-[10] top-[14px] right-[4px]"
                  >
                    <CloseIcon />
                  </span>
                </div>
                <TextToSpeech>
                  {activeVoiceOverDomain?.learn_more_content}
                </TextToSpeech>
              </div>
            </TTSBOX>
          </>
        )}
      </div>

      <div className="flex justify-center items-center  sticky bottom-0 bg-[#fff] left-[0] right-[0] ml-[-12px] mr-[-12px] md:ml-[-42px] md:mr-[-42px] pt-[24px] pb-[24px] border-t border-[#0000000f] z-[10]">
        <div className="flex flex-wrap w-[calc(100%-88px)] justify-between">
          <SubmitBtn
            name="Previous"
            type="button"
            wrapperClass="flex-[0_0_49%] md:flex-[0_0_49%] md:max-w-[49%]"
            className={`mr-[24px] ${getStartedBtn}`}
            onClickFunc={() => screenHandler("PREV")}
            submitOnEnter={false}
          />
          <SubmitBtn
            name="Continue"
            type="button"
            wrapperClass="flex-[0_0_49%] md:flex-[0_0_49%] md:max-w-[49%]"
            className={`${getStartedBtn} ${
              !selectedCategory?.category_id && "disable"
            }`}
            onClickFunc={() => screenHandler("NEXT")}
            submitOnEnter={false}
          />
        </div>
      </div>
    </div>
  );
};

export default DomainSelection;
