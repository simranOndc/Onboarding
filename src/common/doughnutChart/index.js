import { ArcElement, Chart as ChartJS, Legend, Tooltip } from "chart.js";
import { checkPropTypes } from "prop-types";
import React from "react";
import { Doughnut } from "react-chartjs-2";
import { isEmpty } from "../../utils/common";

ChartJS.register(ArcElement, Tooltip, Legend); // Registering the required elements for the chart

const DoughnutChart = ({ className, data }) => {
  if (isEmpty(data)) return false;
  return (
    <div className={className}>
      <Doughnut data={data} /> {/* Doughnut chart component */}
    </div>
  );
};
// do the prop validation using proptypes
DoughnutChart.propTypes = {
  className: checkPropTypes.string,
  data: checkPropTypes.object,
};

export default DoughnutChart;
