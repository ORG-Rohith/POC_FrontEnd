// "use client";
// import React, { useEffect, useState } from "react";
// import {
//   CartesianGrid,
//   Line,
//   LineChart,
//   ResponsiveContainer,
//   Tooltip,
//   XAxis,
//   YAxis,
//   Legend,
// } from "recharts";

// type RecordType = {
//   day: string;
//   lastWeek: number;
//   thisWeek: number;
// };

// const WeeklyTrendChart = () => {
//   const [data, setData] = useState<RecordType[]>([]);

//   useEffect(() => {
//     fetch("/data/data.json")
//       .then((res) => res.json())
//       .then((res) => setData(res.records));
//   }, []);

//   return (
//     <div className="bg-[#1e1e1e] rounded-xl p-6 border border-[#1f1f1f]">
//       <h2 className="text-lg text-gray-100 mb-4">
//         Last Week vs Current Week Records
//       </h2>

//       <div className="h-80">
//         <ResponsiveContainer width="100%" height="100%">
//           <LineChart data={data}>
//             <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />

//             <XAxis
//               dataKey="day"
//               stroke="#9ca3af"
//               tick={{ fontSize: 12 }}
//             />

//             <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} />

//             <Tooltip
//               contentStyle={{
//                 backgroundColor: "#111827",
//                 borderColor: "#374151",
//               }}
//             />

//             <Legend />

         
//             <Line
//               type="monotone"
//               dataKey="lastWeek"
//               stroke="#8884d8"
//               strokeWidth={3}
//               name="Last Week"
//             />

       
//             <Line
//               type="monotone"
//               dataKey="thisWeek"
//               stroke="#22c55e"
//               strokeWidth={3}
//               name="Current Week"
//             />
//           </LineChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// };

// export default WeeklyTrendChart;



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
  day: string;
  lastWeek: number;
  thisWeek: number;
};

const WeeklyTrendChart = () => {
  const [data, setData] = useState<RecordType[]>([]);

  useEffect(() => {
    const fetchWeeklyData = async () => {
      try {
        const res = await fetch("http://localhost:3001/person/weekly");
        const result = await res.json();

        setData(result);

      } catch (error) {
        console.error("Failed to fetch weekly data", error);
      }
    };

    fetchWeeklyData();
  }, []);

  return (
    <div className="bg-[#1e1e1e] rounded-xl p-6 border border-[#1f1f1f]">
      <h2 className="text-lg text-gray-100 mb-4">
        Last Week vs Current Week Records
      </h2>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />
            <XAxis dataKey="day" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip />
            <Legend />

            <Line
              type="monotone"
              dataKey="lastWeek"
              stroke="#8884d8"
              strokeWidth={3}
              name="Last Week"
            />

            <Line
              type="monotone"
              dataKey="thisWeek"
              stroke="#22c55e"
              strokeWidth={3}
              name="Current Week"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WeeklyTrendChart;
