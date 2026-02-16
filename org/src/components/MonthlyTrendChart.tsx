"use client";
import React, { useEffect, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";


type RecordType = {
  name: string;
  lastMonth: number;
  thisMonth: number;
};

const MonthlyTrendChart = () => {

const [data, setData] = useState<RecordType[]>([]);

  useEffect(() => {
    const fetchWeeklyData = async () => {
      try {
        const res = await fetch("http://localhost:3001/person/monthly"); 
        const result = await res.json();

        setData(result);

      } catch (error) {
        console.error("Failed to fetch weekly data", error);
      }
    };

    fetchWeeklyData();
  }, []);

  return (
    <div className="bg-[#1e1e1e] backdrop-blur-md shadow-lg rounded-xl p-4 md:p-6 border border-[#1f1f1f] mx-2 md:mx-0">
      <h2 className="text-base md:text-lg font-medium mb-4 text-gray-100 text-center md:text-left">
        Last Month vs This Month
      </h2>

      <div className="h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />

            <XAxis
              dataKey="name"
              stroke="#9ca3af"
              tick={{ fontSize: 12 }}
              interval="preserveStartEnd"
            />

            <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} width={50} />

            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(31,41,55,0.8)",
                borderColor: "#4b5563",
                fontSize: "12px",
              }}
              itemStyle={{ color: "#e5e7eb" }}
            />

            <Legend />

          
            <Line
              type="monotone"
              dataKey="lastMonth"
              stroke="#f59e0b"
              strokeWidth={3}
              name="Last Month"
            />

            <Line
              type="monotone"
              dataKey="thisMonth"
              stroke="#22c55e"
              strokeWidth={3}
              name="This Month"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MonthlyTrendChart;
