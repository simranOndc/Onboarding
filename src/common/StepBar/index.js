import React from "react";
import { useSelector } from "react-redux";
import CircleWithTick from "../icons/CircleWithTick";
import { tailwindClass } from "./tailwindClasses";

const StepBar = (props) => {
  const status = useSelector((state) => state.misc?.onBoardingStatus); // Get onboarding status from redux store
  return (
    <>
      {status !== "Live" ? (
        <div className={tailwindClass.stepbar_wrap}>
          <div className={tailwindClass.stepbar_inprogress}>
            {props.previousStep1 ? (
              <CircleWithTick
                className={tailwindClass.stepbar_completed_icon}
              />
            ) : props.currentStep1 ? (
              <span className={tailwindClass.stepbar_inprogress_circle}>1</span>
            ) : (
              <span className={tailwindClass.stepbar_inactive_circle}>1</span>
            )}
            Start Integration
          </div>
          <div className={tailwindClass.stepbar_inprogress_line}></div>

          <div
            className={
              props.previousStep2 || props.currentStep2
                ? tailwindClass.stepbar_inprogress
                : tailwindClass.stepbar_inactive
            }
          >
            {props.previousStep2 ? (
              <CircleWithTick
                className={tailwindClass.stepbar_completed_icon}
              />
            ) : props.currentStep2 ? (
              <span className={tailwindClass.stepbar_inprogress_circle}>2</span>
            ) : (
              <span className={tailwindClass.stepbar_inactive_circle}>2</span>
            )}
            Plan
          </div>
          {props.previousStep2 || props.currentStep2 ? (
            <div className={tailwindClass.stepbar_inprogress_line}></div>
          ) : (
            <div className={tailwindClass.stepbar_inactive_line}></div>
          )}
          <div
            className={
              props.previousStep3 || props.currentStep3
                ? tailwindClass.stepbar_inprogress
                : tailwindClass.stepbar_inactive
            }
          >
            {props.previousStep3 ? (
              <CircleWithTick
                className={tailwindClass.stepbar_completed_icon}
              />
            ) : props.currentStep3 ? (
              <span className={tailwindClass.stepbar_inprogress_circle}>3</span>
            ) : (
              <span className={tailwindClass.stepbar_inactive_circle}>3</span>
            )}
            Comply
          </div>
          {props.previousStep3 || props.currentStep3 ? (
            <div className={tailwindClass.stepbar_inprogress_line}></div>
          ) : (
            <div className={tailwindClass.stepbar_inactive_line}></div>
          )}
          <div
            className={
              props.previousStep4 || props.currentStep4
                ? tailwindClass.stepbar_inprogress
                : tailwindClass.stepbar_inactive
            }
          >
            {props.previousStep4 ? (
              <CircleWithTick
                className={tailwindClass.stepbar_completed_icon}
              />
            ) : props.currentStep4 ? (
              <span className={tailwindClass.stepbar_inprogress_circle}>4</span>
            ) : (
              <span className={tailwindClass.stepbar_inactive_circle}>4</span>
            )}
            Live
          </div>
        </div>
      ) : (
        <div className={tailwindClass.stepbar_wrap}>
          <div className={tailwindClass.stepbar_inprogress}>
            <CircleWithTick className={tailwindClass.stepbar_completed_icon} />
            Start Integration
          </div>
          <div className={tailwindClass.stepbar_inprogress_line}></div>
          <div className={tailwindClass.stepbar_inprogress}>
            <CircleWithTick className={tailwindClass.stepbar_completed_icon} />
            Plan
          </div>
          <div className={tailwindClass.stepbar_inprogress_line}></div>
          <div className={tailwindClass.stepbar_inprogress}>
            <CircleWithTick className={tailwindClass.stepbar_completed_icon} />
            Comply
          </div>
          <div className={tailwindClass.stepbar_inprogress_line}></div>
          <div className={tailwindClass.stepbar_inprogress}>
            <CircleWithTick className={tailwindClass.stepbar_completed_icon} />
            Live
          </div>
        </div>
      )}
    </>
  );
};

export default StepBar;
