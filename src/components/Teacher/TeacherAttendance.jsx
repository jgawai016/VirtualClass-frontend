import React, { useState } from "react";
import Attendance from "../../Database/Attendance";
import "../../style/TeacherAttendance.css"

import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

const TeacherAttendance = () => {
  const [selectedMonth, setSelectedMonth] = useState("All");

  const filteredData =
    selectedMonth === "All"
      ? Attendance
      : Attendance.filter((item) => item.month === selectedMonth);

 const yearlyChartData = {
  labels: Attendance.map((item) => item.month),
  datasets: [
    {
      label: "Working Days",
      data: Attendance.map((item) => item.totalWorkingDays),
      backgroundColor: "#1E40AF",
      borderRadius: 6,
      barThickness: 20,
    },
    {
      label: "Holidays",
      data: Attendance.map((item) => item.hoidays),
      backgroundColor: "#F59E0B",
      borderRadius: 6,
      barThickness: 20,
    },
    {
      label: "Absent Days",
      data: Attendance.map((item) => item.absentDays),
      backgroundColor: "#DC2626",
      borderRadius: 6,
      barThickness: 20,
    },
  ],
};

  const monthlyItem = filteredData[0];

    const monthlyChartData =
    monthlyItem && {
        labels: ["Working Days", "Holidays", "Absent Days"],
        datasets: [
        {
            data: [
            monthlyItem.totalWorkingDays,
            monthlyItem.hoidays,
            monthlyItem.absentDays,
            ],
            backgroundColor: ["#1E40AF", "#F59E0B", "#DC2626"],
            hoverBackgroundColor: ["#1D4ED8", "#D97706", "#B91C1C"],
            borderWidth: 0,
        },
        ],
    };

   const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  animation: {
    duration: 1000,
  },
  plugins: {
    legend: {
      position: "bottom",
      labels: {
        padding: 20,
        font: {
          size: 13,
          weight: "500",
        },
      },
    },
  },
  scales: {
    x: {
      grid: {
        display: false,
      },
      ticks: {
        font: {
          size: 12,
        },
      },
    },
    y: {
      grid: {
        color: "#e5e7eb",
      },
      ticks: {
        font: {
          size: 12,
        },
      },
    },
  },
  cutout: "70%", 
};

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Teacher Attendance Dashboard</h2>

      {/* Dropdown */}
      <div className="dropdown-container">
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        >
          <option value="All">Full Year</option>
          {Attendance.map((item) => (
            <option key={item.id} value={item.month}>
              {item.month}
            </option>
          ))}
        </select>
      </div>

      {/* Charts */}
      <div className="chart-container">
        {selectedMonth === "All" ? (
          <>
            <h3>Yearly Attendance Overview</h3>
            <Bar data={yearlyChartData} options={chartOptions} />
          </>
        ) : (
          monthlyChartData && (
            <>
              <h3>{selectedMonth} Attendance Breakdown</h3>
              <div className="doughnut-wrapper">
                <Doughnut data={monthlyChartData} options={chartOptions} />
              </div>
            </>
          )
        )}
      </div>
    </div>
  );
};

export default TeacherAttendance;