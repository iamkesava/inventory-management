import React from "react";
import { Pie } from "react-chartjs-2";
import { 
  Chart as ChartJS, 
  ArcElement, 
  Tooltip, 
  Legend, 
  Title 
} from "chart.js";

// Register chart components
ChartJS.register(ArcElement, Tooltip, Legend, Title);

export const PieChart = ({ data }) => {
  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Revenue Distribution Pie Chart" },
    },
  };

  return <Pie data={data} options={options} />;
};
