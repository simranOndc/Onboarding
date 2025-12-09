import { useState, useEffect } from "react";
import AuthririsedSignatory from "./AuthorisedSignatory";
import { apiCallPost, fileCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import CloseIcon from "../../../common/icons/CloseIcon";
import VerifiedSign from "../../../common/icons/VerifiedSign";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import AddCircle from "../../../common/icons/AddCircle";
import BouncyLoader from "../../../common/BouncyLoader";

const AuthririsedSignatoryTabs = ({
  getTabData,
  updateOrgName,
  getRoleSpecific,
}) => {

  const [showMsg, setShowMsg] = useState("");
  const [showHeading, setShowHeading] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [tabsData, setTabsData] = useState([]);
  const [authSignatories,setAuthSignatories] = useState([]);
  const [enableAddTab, setEnableAddTab] =  useState(true)
  const [templateDetails, setTemplateDetails] = useState();
  const [loading, setLoading] = useState(true);

  // get saved authorised signatories tab data
  const getAuthSignData = async () => {
    setEnableAddTab(true)
    setLoading(true)
    const res = await apiCallPost(URLS.GET_PROFILE_AUTH_SIGN_DATA, {}, true, false);
    setLoading(false)

    if (res?.data?.status === "success") {
      const authSignList = res?.data?.data;
      // if authorised signatories exist
      if(authSignList.length > 0) {
        const oldAuthSignatories = []
        const oldTabsData = []
        
        authSignList.map((authSignData,index)=>{
          oldAuthSignatories.push(<AuthririsedSignatory
            getTabData={getTabData}
            updateOrgName={updateOrgName}
            getRoleSpecific={getRoleSpecific}
            key={'auth'+index}
            existingData={authSignData}
            title={`Authorised Signatory ${index+1}`}
            getAuthSignData={getAuthSignData}
            templateDetails={templateDetails}
          />)

          oldTabsData.push({
            id: index+1,
            signatoryId:authSignData?.organisation_authorised_signatory_id,
            name: `Signatory ${index+1}`,
            key: `Signatory ${index+1}`,
            selected: index === authSignList.length-1 ? true : false,
            savedTab: true,
            isEsigned: authSignData?.authorisedSignatorySigner?.is_esigned,
            templateChanged: authSignData?.template_changed
          })
          
        })
        setAuthSignatories([...oldAuthSignatories])
        setTabsData([...oldTabsData]) 
      }
      else {
        // if no authorised signatories exist, add new tab
        setAuthSignatories ([<AuthririsedSignatory
          getTabData={getTabData}
          updateOrgName={updateOrgName}
          getRoleSpecific={getRoleSpecific}
          key={'auth'+0}
          existingData={null}
          title={`Authorised Signatory 1`}
          getAuthSignData={getAuthSignData}
          templateDetails={templateDetails}
        />])

        setTabsData([{
          id: 1,
          name: `Signatory 1`,
          key: `Signatory 1`,
          selected: true,
          savedTab: false,
          isEsigned: false,
          templateChanged: false
        } ])  

        setEnableAddTab(false)

      }

    }
  }

  useEffect(() => {
    getDigioTemplate();
  }, []);

  const getDigioTemplate = async () => {
    const formData = new FormData();
    setLoading(true)
    const res = await fileCallPost(URLS.GET_DIGIO_TEMPLATE, formData, true, false);
    setLoading(false)

    if (res?.data?.status === "success") {
      setTemplateDetails({
        link: res?.data?.data?.url,
        id: res?.data?.data?.template_id,
      });
    }
  };

  useEffect(() => {
    if (templateDetails?.id) {
      getAuthSignData();
    }
  }, [templateDetails]);


  const changeTab = (id) => {
    const _tabsData = JSON.parse(JSON.stringify(tabsData));
    const updatedData = _tabsData.map((tab) => {
      if (tab.id === id) {
        return { ...tab, selected: true };
      } else {
        return { ...tab, selected: false };
      }
    });
    setTabsData(updatedData);
  };
  const selectedTab = tabsData?.find((tab) => tab.selected)?.id;


  const addSignatory = () => {
    setAuthSignatories([...authSignatories,<AuthririsedSignatory
      getTabData={getTabData}
      updateOrgName={updateOrgName}
      getRoleSpecific={getRoleSpecific}
      key={'auth'+authSignatories.length}
      existingData={null}
      title={`Authorised Signatory ${authSignatories.length+1}`}
      getAuthSignData={getAuthSignData}
      templateDetails={templateDetails}
    />]);

    setTabsData([...tabsData, {
      id: tabsData.length+1,
      name: `Signatory ${tabsData.length+1}`,
      key: `Signatory ${tabsData.length+1}`,
      selected: true,
      savedTab: false,
      isEsigned: false,
      templateChanged: false
    } ])  

    setEnableAddTab(false);
  }

  useEffect(()=>{
    changeTab(tabsData.length)
  },[enableAddTab])

  const removeSignatory = (e,signatoryId) => {
     e.stopPropagation();
     apiCallPost(URLS.DELETE_PROFILE_AUTH_SIGN, {
      "organisation_authorised_signatory_id": signatoryId
    }, true).then((res)=>{
      if(res?.data?.status === "success") {
        getAuthSignData();
        setIsSuccess(true)
        setShowHeading("Deleted Successfully")
        setShowMsg('Authorised Signatory Deleted Successfully.')
      }
    })
    
  };


  
  return (
    <>
    <div className="font-bold text-md text-colorLightBlack mb-18p xs:mb-1p border border-solid border-colorLightGreyDFDFDF border-x-0 border-t-0 pb-12p">
      Network Participant Agreement
    </div> 
    {loading ? 
      <div className="mb-24p py-[100px]">
        <BouncyLoader fullpage={false}  /> 
      </div> : 
    <div className="mb-24p ">
      <div className="relative flex flex-wrap w-full overflow-x-auto overflow-y-hidden hide-scrollbar mb-1 border border-solid border-colorLightGreyDFDFDF border-x-0 border-t-0">
        <nav className="tabs flex flex-wrap w-full	sm:w-9/12	 flex-auto gap-8p items-center relative shrink-0  border border-solid border-colorLightGreyDFDFDF border-x-0 border-t-0 sm:border-0">
          {tabsData.map((tab,index) => {
            return (
              <button
                key={'tabBtn'+tab?.id}
                onClick={() => changeTab(tab?.id)}
                className={`${tab.disable && "disable"} ${
                  tab?.selected
                    ? "active text-colorLightBlack  bg-colorWhite  border border-solid border-colorBlack border-x-0 border-t-0 font-bold"
                    : "text-colorDarkGrey font-normal"
                } tab text-center p-12p  focus:outline-none text-sm shrink-0 `}
              >
                { (tab?.isEsigned && !tab?.templateChanged) && <span className="mr-5p"> <VerifiedSign/> </span>   }
                {tab?.name}
                {index !== 0 && tab?.savedTab && !tab?.isEsigned && !tab.templateChanged && <span onClick={(event)=>removeSignatory(event,tab.signatoryId)} className="ml-8p"><CloseIcon width={20} height={20} color={"#999"} /></span>}
              
              </button> 
            );
          })}
        </nav>

        <button 
        className={`min-w-[118px] justify-center inline-flex h-32p text-sm py-6p px-12p text-DarkBlue mt-8p mb-8p sm:mb-0 font-bold text-colorDarkBlue items-cneter ${!enableAddTab && 'disable' } w-full sm:w-auto`} onClick={addSignatory}> 
        <span className="mr-5p"><AddCircle /> </span> Add Another </button>
      </div>
      
      {
        authSignatories?.map((authsign,index)=>{
          return ( <div
          key={'tab'+index}
            className={`panel-${index+1} tab-content ${
              selectedTab === index+1 ? "active" : ""
            } `}
          >
            {authsign}
          </div>
          )
        })
      }

    </div>
    }
    {showMsg && (
      <ToastSucessMsg
        msgData={showMsg}
        isSuccess={isSuccess}
        setState={setShowMsg}
        heading={showHeading}
      />
    )}

    </>
  );
};

export default AuthririsedSignatoryTabs;
