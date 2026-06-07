"use client";
import React, { useEffect, useState } from "react";
import styles from "./Dashboard.module.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { FaUsers } from "react-icons/fa";
import { PiBuildingApartmentFill } from "react-icons/pi";
import { MdContactPage } from "react-icons/md";
import { TbTimeDuration30 } from "react-icons/tb";
import { RiMoneyDollarCircleFill } from "react-icons/ri";
import { useAdmin } from "../context/AdminContext";
import API_URL from "../config";

// API_URL/api/admin/dashboard/stats

const Dashboard = () => {
  const { admin } = useAdmin();

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);

    async function fetchDashboardData() {
      try {
        const res = await fetch(`${API_URL}/api/admin/dashboard/stats`);
        const json = await res.json();

        setDashboardData(json);
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    }
    fetchDashboardData();
  }, []);

  const barChartData = dashboardData
    ? Object.entries(dashboardData.monthlyRevenue).map(([month, values]) => ({
        name: month.substring(0, 3),
        value: values.grossRevenue,
      }))
    : [];

  if (loading) return <div>Loading dashboard data...</div>;

  return (
    <div className={styles.dashboardContainer}>
      <h3>
        “Welcome back, {admin?.firstName}! Here's a real-time snapshot of how
        institutions and students are performing across the resume optimization
        platform.”
      </h3>
      <h2>Todays Report:</h2>
      <div className={styles.reportsContainer}>
        <div className={styles.red}>
          <div>
            <FaUsers />
          </div>
          <h2>
            {dashboardData?.today.registeredStudents.toLocaleString() || 0}
          </h2>
          <p>Total Students</p>
        </div>
        <div className={styles.yellow}>
          <div>
            <PiBuildingApartmentFill />
          </div>
          <h2>
            {dashboardData?.today.registeredColleges.toLocaleString() || 0}
          </h2>
          <p>Active Colleges</p>
        </div>
        <div className={styles.blue}>
          <div>
            <MdContactPage />
          </div>
          <h2>{dashboardData?.today.resumesUploaded.toLocaleString() || 0}</h2>
          <p>Resumes Uploaded Today</p>
        </div>
        <div className={styles.brown}>
          <div>
            <TbTimeDuration30 />
          </div>
          <h2>
            {dashboardData?.today.averageOverallScore?.toFixed(1) || "0.0"} /
            100
          </h2>
          <p>Avg Resume Score (Today)</p>
        </div>
      </div>
      <h2>Snapshot Cards:</h2>
      <div className={styles.snapshotContainer}>
        <div className={styles.orangeDiv}>
          <div className={styles.orange}>
            <RiMoneyDollarCircleFill />
          </div>
          <h3>Gross Revenue</h3>
          <span>(This Month)</span>
          <h1>
            ₹
            {dashboardData
              ? Object.values(dashboardData.monthlyRevenue)
                  .reduce((acc, curr) => acc + curr.grossRevenue, 0)
                  .toLocaleString()
              : "0"}
          </h1>
        </div>
        <div className={styles.lblueDiv}>
          <div className={styles.lblue}>
            <RiMoneyDollarCircleFill />
          </div>
          <h3>Total College Revenue</h3>
          <span>(This Month)</span>
          <h1>
            ₹
            {dashboardData
              ? Math.max(
                  ...Object.values(dashboardData.monthlyRevenue).map(
                    (m) => m.collegeRevenue
                  )
                ).toLocaleString()
              : "0"}
          </h1>
        </div>
        <div className={styles.greenDiv}>
          <div className={styles.green}>
            <RiMoneyDollarCircleFill />
          </div>
          <h3>Total Individual Revenue</h3>
          <span>(This Month)</span>
          <h1>
            ₹
            {dashboardData
              ? Math.max(
                  ...Object.values(dashboardData.monthlyRevenue).map(
                    (m) => m.individualRevenue
                  )
                ).toLocaleString()
              : "0"}
          </h1>
        </div>
        {/* <div className={styles.nblueDiv}>
          <div className={styles.nblue}>
            <RiMoneyDollarCircleFill />
          </div>
          <h3>Most Active Admin</h3>
          <span>(Anjali R, SRM)</span>
          <h1>126</h1>
          <p>Resume reviews</p>
        </div>
        <div className={styles.lorangeDiv}>
          <div className={styles.lorange}>
            <RiMoneyDollarCircleFill />
          </div>
          <h3>Most Active Colleges</h3>
          <span>(IIT Madras)</span>
          <h1>1220</h1>
          <p>Resume Uploaded</p>
        </div> */}
      </div>
      <h2>Summary Sales:</h2>
      <div style={{ width: "70%", height: 300, marginTop: "20px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={barChartData}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis
              ticks={[
                1000, 5000, 10000, 20000, 30000, 40000, 50000, 60000, 70000,
                80000, 90000, 100000,
              ]}
              domain={[0, 100000]}
            />

            <Tooltip
              formatter={(value) => [`₹${value.toLocaleString()}`, "Value"]}
              labelFormatter={(label) => `Month: ${label}`}
            />
            <Bar dataKey="value" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;
