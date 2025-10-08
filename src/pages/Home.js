import StatCard from "../components/StatCard";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./Home.css";

const data = [
  { name: "X-Ray", stock: 3 },
  { name: "CT", stock: 9 },
  { name: "MRI", stock: 7 },
  { name: "Ventilator", stock: 4 },
];

export default function Home() {
  return (
    <div className="home">
      <h1>Welcome to Medical Equipment Importer Management System</h1>
      <p>
        Manage your medical equipment inventory, suppliers, and orders
        efficiently.
      </p>

      <div className="stats-container">
        <StatCard title="Total Devices" value="15" />
        <StatCard title="Total Suppliers" value="8" />
        <StatCard title="Total Orders" value="4" />
      </div>

      <div className="chart-section">
        <h3>Stock Levels</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart
            data={data}
            margin={{ top: 10, right: 20, bottom: 10, left: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="stock" fill="#1976d2" radius={[5, 5, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
