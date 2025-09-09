// Dashboard.jsx
import React from "react";
import { Responsive, WidthProvider } from "react-grid-layout";
import { BarGraph } from "../components/Bar";
import { LineGraph } from "../components/Line";
import { PieChart } from "../components/Pie";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";

const ResponsiveGridLayout = WidthProvider(Responsive);

const Dashboard = () => {
  const chartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Revenue",
        data: [12000, 15000, 10000, 17000, 20000, 25000],
        backgroundColor: [
          "rgba(255, 99, 132, 0.6)",
          "rgba(54, 162, 235, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(75, 192, 192, 0.6)",
          "rgba(153, 102, 255, 0.6)",
          "rgba(255, 159, 64, 0.6)",
        ],
        borderColor: "rgba(0, 0, 0, 0.8)",
        borderWidth: 1,
      },
    ],
  };

  return (
    <div style={{ minHeight: "100vh", width: "100vw", padding: "20px" }}>
      <ResponsiveGridLayout
        className="layout"
        layouts={{
          lg: [
            { i: "bar1", x: 0, y: 0, w: 3, h: 2 },  // smaller size
            { i: "line1", x: 3, y: 0, w: 3, h: 2 },
            { i: "pie1", x: 6, y: 0, w: 3, h: 2 },
            { i: "bar2", x: 9, y: 0, w: 3, h: 2 },
            { i: "line2", x: 0, y: 2, w: 3, h: 2 },
            { i: "pie2", x: 3, y: 2, w: 3, h: 2 },
          ],
        }}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480 }}
        cols={{ lg: 12, md: 10, sm: 6, xs: 2 }}
        rowHeight={140}      // row height slightly smaller
        isDraggable={true}
        isResizable={false}
        margin={[30, 30]}    // ✅ bigger gap between charts
        containerPadding={[30, 30]} // ✅ padding around grid
      >
        <div key="bar1" style={cardStyle}>
          <BarGraph data={chartData} />
        </div>

        <div key="line1" style={cardStyle}>
          <LineGraph data={chartData} />
        </div>

        <div key="pie1" style={cardStyle}>
          <PieChart data={chartData} />
        </div>

        <div key="bar2" style={cardStyle}>
          <BarGraph data={chartData} />
        </div>

        <div key="line2" style={cardStyle}>
          <LineGraph data={chartData} />
        </div>

        <div key="pie2" style={cardStyle}>
          <PieChart data={chartData} />
        </div>
      </ResponsiveGridLayout>
    </div>
  );
};

// 🔹 Styling for chart cards
const cardStyle = {
  background: "white",
  borderRadius: "12px",
  boxShadow: "0 6px 15px rgba(0,0,0,0.25)",
  display: "flex",
  flexDirection: "column",
  padding: "15px",   // slightly reduced padding
};

export default Dashboard;
