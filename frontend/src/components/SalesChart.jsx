import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
  } from "recharts";
  
  export default function SalesChart({ data }) {
    const chartData = [
      { name: "Confirmed", value: data.confirmed_orders },
      { name: "Expired", value: data.holds_expired },
    ];
  
    return (
      <div className="bg-white rounded-xl p-6 shadow">
        <h3 className="font-semibold mb-4">Sales vs Expired</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#6366f1" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
  