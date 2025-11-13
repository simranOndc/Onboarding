import React, { useEffect, useState } from "react";

const LinearChart = ({ data }) => {
  // State variable for managing chart data
  const [chartData, setChartData] = useState([]);

  // Function to calculate percentage of each data item
  useEffect(() => {
    const total = data.reduce((a, b) => a + b.percent, 0);
    const updatedData = data.map((item) => {
      return {
        ...item,
        percent: (item.percent / total) * 100,
      };
    });
    setChartData(updatedData); // Set updated data
  }, [data]);

  return (
    <div className="flex rounded-[100px] overflow-hidden">
      {chartData.map((item) => {
        return (
          <div
            key={item?.id}
            style={{
              width: item?.percent + "%",
              background: item.bg,
              height: "12px",
            }}
          ></div>
        );
      })}
    </div>
  );
};

export default LinearChart;
