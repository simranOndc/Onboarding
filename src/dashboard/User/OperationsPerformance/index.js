import React from "react";
import { OperationsBox } from "./styled";
import { tailwindClass } from "./tailwindClasses";
import ContentList from "./ContentList";

const OperationsPerformance = () => {
  return (
    <div className={tailwindClass.ops_body}>
      <OperationsBox className="container">
        <div className={tailwindClass.ops_main_title}>
          <span className={tailwindClass.ops_main_title_text}>
            Operations Performance
          </span>
        </div>

        <div className={tailwindClass.ops_tab_wrap}>
          <span className={tailwindClass.ops_tab_wrap_text}>
            Ops Performance View
          </span>
        </div>

        {/* --------------- start ------------------ */}
        <div className={tailwindClass.wrapBox}>
          <div className={tailwindClass.ops_left_wrap}>
            <div className={tailwindClass.ops_left_1}>
              <div className={tailwindClass.ops_left_title}>
                Kellton Solution Limited
              </div>
              <div className={tailwindClass.ops_left_2}>
                <div>
                  <div className={`${tailwindClass.ops_left_text} mb-1`}>
                    Network Status{" "}
                    <span className={tailwindClass.statusGreen}>Live</span>
                  </div>
                  <div className={tailwindClass.ops_left_text}>
                    Active Integrations 3
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* --------------- end ------------------ */}

        <ContentList />
      </OperationsBox>
    </div>
  );
};

export default OperationsPerformance;
