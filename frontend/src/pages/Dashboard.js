import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import "./Dashboard.css";

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LineChart,
  Line,
  Legend
} from "recharts";

function Dashboard() {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");
  const [expenses, setExpenses] = useState([]);

  const userId = localStorage.getItem("userId");

  /* ================= FETCH DATA ================= */

  const fetchExpenses = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/get-expenses/${userId}`
      );
      setExpenses(res.data.reverse());
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  /* ================= ADD EXPENSE ================= */

  const handleAddExpense = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/add-expense", {
        userId,
        amount,
        category,
        note
      });

      setAmount("");
      setCategory("");
      setNote("");
      fetchExpenses();
    } catch (err) {
      console.log(err);
    }
  };

  /* ================= DELETE ================= */

  const deleteExpense = async (id) => {
    await axios.delete(
      `http://localhost:5000/delete-expense/${id}`
    );
    fetchExpenses();
  };

  /* ================= LOGOUT ================= */

  const handleLogout = () => {
    localStorage.clear();
    window.location.reload();
  };

  /* ================= DERIVED DATA (Memoized) ================= */

  const categoryData = useMemo(() => {
    return expenses.reduce((acc, curr) => {
      const existing = acc.find(item => item.name === curr.category);

      if (existing) {
        existing.value += Number(curr.amount);
      } else {
        acc.push({
          name: curr.category,
          value: Number(curr.amount)
        });
      }

      return acc;
    }, []);
  }, [expenses]);

  const monthlyData = useMemo(() => {
    return expenses.reduce((acc, curr) => {
      const month = new Date(curr.date).toLocaleString("default", {
        month: "short",
        year: "numeric"
      });

      const existing = acc.find(item => item.month === month);

      if (existing) {
        existing.total += Number(curr.amount);
      } else {
        acc.push({
          month,
          total: Number(curr.amount)
        });
      }

      return acc;
    }, []);
  }, [expenses]);

  const totalExpense = useMemo(() => {
    return expenses.reduce(
      (sum, e) => sum + Number(e.amount),
      0
    );
  }, [expenses]);

  const predictedNextMonth = Math.round(totalExpense * 1.05);

  const COLORS = [
    "#4facfe",
    "#00f2fe",
    "#ff7eb3",
    "#ffcc00",
    "#8e44ad"
  ];

  /* ================= UI ================= */

  return (
    <div className="dashboard-container">

      {/* ===== HEADER ===== */}
      <div className="dashboard-header">

        <h1>Smart Expense Dashboard 💰</h1>

        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>

      </div>

      {/* ===== ADD EXPENSE FORM ===== */}
      <div className="form-section">

        <form onSubmit={handleAddExpense} className="expense-form">

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          <button type="submit">Add Expense</button>

        </form>

      </div>

      {/* ===== SUMMARY CARDS ===== */}
      <div className="summary-grid">

        <div className="summary-card">
          <h3>Total Expense</h3>
          <p>₹ {totalExpense}</p>
        </div>

        <div className="summary-card">
          <h3>Total Transactions</h3>
          <p>{expenses.length}</p>
        </div>

        <div className="summary-card">
          <h3>AI Prediction</h3>
          <p>₹ {predictedNextMonth}</p>
        </div>

      </div>

      {/* ===== EXPENSE LIST ===== */}
      <div className="expense-section">

        <h2>Recent Transactions</h2>

        {expenses.length === 0 ? (
          <p>No expenses yet 🚀</p>
        ) : (
          expenses.map((exp) => (
            <div key={exp._id} className="expense-item">

              <div>
                <strong>₹{exp.amount}</strong>
                <span>{exp.category}</span>
                <small>{exp.note}</small>
              </div>

              <button onClick={() => deleteExpense(exp._id)}>
                ✖
              </button>

            </div>
          ))
        )}

      </div>

      {/* ===== ANALYTICS ===== */}
      <div className="analytics-section">

        <h2>Analytics Overview 📊</h2>

        <div className="charts-grid">

          {/* PIE */}
          <div className="chart-card">
            <h4>Category Distribution</h4>

            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={110}
                  label
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => `₹ ${v}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* BAR */}
          <div className="chart-card">
            <h4>Spending by Category</h4>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(v) => `₹ ${v}`} />
                <Bar
                  dataKey="value"
                  fill="#4facfe"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* LINE */}
          <div className="chart-card">
            <h4>Monthly Spending Trend</h4>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(v) => `₹ ${v}`} />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="#ff7eb3"
                  strokeWidth={3}
                  dot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;