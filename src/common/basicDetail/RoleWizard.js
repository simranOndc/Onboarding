import React, { useEffect, useState } from "react";
import { apiCallPost } from "../../utils/api";
import { URLS } from "../../utils/endpoints";
import RadioboxInput from "../FormsFields/RadioboxInput/RadioboxInput";
import SubmitBtn from "../submitBtn";
import { tailwindClass } from "./tailwindClasses";

const RoleWizard = ({ getRoles, storeId, setStoreId }) => {
  // state variables for managing form steps and user info
  const [questionsData, setQuestionsData] = useState([]);
  const [selectedValue, setSelectedValue] = useState(null);
  const [endStage, setEndStage] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [obj, setObj] = useState({});

  // Fetch basic user information on component mount
  useEffect(() => {
    getData();
  }, []);

  // Function to fetch wizard questions
  const getData = async () => {
    const res = await apiCallPost(URLS.GET_WIZARD_QUESTUION, {}, true); // API call to fetch Wizard Questions
    if (res?.status === 200 && res?.data?.data) {
      setCurrentStep(0);
      setQuestionsData([res?.data?.data]);
    }
  };

  // Function to handle radio button selection
  const checkHandler = (e, field, type) => {
    const tempData = [...questionsData];
    let mapLavel =
      type == "main" ? tempData[currentStep] : tempData[currentStep].list;
    mapLavel.map((item) => {
      if (item[field] == e.target.value) {
        item.selected = true;
      } else {
        item.selected = false;
      }
    });
    setSelectedValue(e.target.value);
    setQuestionsData(tempData);
  };

  // Function to handle back button click
  const backHandler = () => {
    setSelectedValue(obj[currentStep - 1]);
    setCurrentStep(currentStep - 1);
    setQuestionsData(questionsData.slice(0, -1));
  };

  // Function to handle next button click
  const nextHandler = async () => {
    let payload = {
      role_wizard_question_id: selectedValue,
    };

    const res = await apiCallPost(URLS.GET_WIZARD_SUB_QUESTUION, payload, true); // API call to fetch Wizard Questions
    if (res?.status === 200 && res?.data?.data) {
      const tempData = [...questionsData];
      const dataSet = { ...res?.data?.data };
      let isEndStage = false;
      setObj({
        ...obj,
        [currentStep]: selectedValue,
      });

      dataSet.list.map((item, key) => {
        if (key == 0) {
          setSelectedValue(item.mapped_question_id);
          item.selected = true;
          if (item.end_stage) {
            isEndStage = true;
          }
        }
      });
      if (dataSet?.role_id) {
        getRoles(dataSet?.role_id);
        setStoreId([...storeId, dataSet?.role_id]);
      }
      // set state variables
      setEndStage(isEndStage);
      tempData.push(dataSet);
      setQuestionsData(tempData);
      setCurrentStep(currentStep + 1);
    }
  };
  return (
    <div className="relative z-[2]">
      <div className="text-center mb-24p lg:mb32p">
        <img
          src="/img/ondc-logo-blue.svg"
          className="inline-block w-[106px] 2xl:w-[140px]"
          alt=""
        />
      </div>
      <div className={tailwindClass.rolewizard_wrap}>
        <div className={`${tailwindClass.signup_heading} text-center`}>
          Role Selector
        </div>
        <div className={`${tailwindClass.rolewizard_text} `}>
          Proceed with your journey on ONDC by selecting the most suitable role
          from the list provided below. You can play multiple roles also,
          depending on your capabilities, offerings, and willingness.
        </div>
        {currentStep == 0 ? (
          <div className="role-info-1">
            <div className={tailwindClass.rolewizard_radiowrap}>
              {questionsData[currentStep]?.map((item) => (
                <div
                  key={item?.role_wizard_question_id}
                  className={tailwindClass.rolewizard_radiobg}
                >
                  <RadioboxInput
                    name="Radio"
                    checked={item.selected}
                    value={item?.role_wizard_question_id}
                    label={item?.question}
                    isHTML={true}
                    id={
                      item?.question + encodeURI(item?.role_wizard_question_id)
                    }
                    onChange={(val) =>
                      checkHandler(val, "role_wizard_question_id", "main")
                    }
                  />
                </div>
              ))}
            </div>
            {selectedValue ? (
              <SubmitBtn
                type="submit"
                className={`${tailwindClass.signup_submit_btn} mt-28p`}
                name="Next"
                onClickFunc={() => nextHandler()}
              />
            ) : null}
          </div>
        ) : (
          <div className="role-info-2">
            {questionsData[currentStep]?.question ? (
              <div
                className={
                  endStage
                    ? tailwindClass.rolewizard_pink_bg
                    : tailwindClass.rolewizard_radio_subheading
                }
              >
                <p
                  dangerouslySetInnerHTML={{
                    __html: questionsData[currentStep]?.question,
                  }}
                />
              </div>
            ) : null}
            <div className={tailwindClass.rolewizard_radiowrap}>
              {questionsData[currentStep]?.list?.map((item) => {
                if (!item?.end_stage) {
                  return (
                    <div
                      key={item?.mapped_question_id}
                      className={tailwindClass.rolewizard_radio_bg2}
                    >
                      <RadioboxInput
                        name="Radio"
                        value={item?.mapped_question_id}
                        checked={item.selected}
                        label={item?.description}
                        id={
                          item?.mapped_question_id +
                          encodeURI(item?.description)
                        }
                        isHTML={true}
                        onChange={(val) =>
                          checkHandler(val, "mapped_question_id", "sub")
                        }
                      />
                    </div>
                  );
                }
              })}
            </div>
            {endStage ? (
              <SubmitBtn
                type="submit"
                className={`${tailwindClass.signup_submit_btn} mt-28p `}
                name="Restart Wizard"
                onClickFunc={() => {
                  setQuestionsData([]);
                  setCurrentStep(0);
                  getData();
                  setEndStage(false);
                }}
              />
            ) : (
              <>
                <SubmitBtn
                  type="submit"
                  className={`${tailwindClass.signup_submit_btn} mt-28p`}
                  name="Next"
                  onClickFunc={() => nextHandler()}
                />
                <SubmitBtn
                  type="submit"
                  className={"mt-[12px] button-outline"}
                  name="Back"
                  onClickFunc={() => {
                    setEndStage(false);
                    backHandler();
                  }}
                />
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RoleWizard;
