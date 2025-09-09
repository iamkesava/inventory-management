import React, { useState } from "react";
import axios from "axios";

export default function FilterToolbar() {
  const [filters, setFilters] = useState({
    name: "",
    month: "",
    year: "",
  });

  const [appliedFilters, setAppliedFilters] = useState(filters);

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const years = Array.from({ length: 10 }, (_, i) => 2020 + i);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleApply = () => {
    setAppliedFilters(filters); // ✅ save filters to apply
  };

  const styles = {
    /* unchanged styles */
    container: {
      minHeight: "100vh",
      width: "100vw",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-start",
      backgroundColor: "#eaeaea",
      fontFamily: "Arial, sans-serif",
      padding: "20px",
      gap: "20px",
    },
    card: {
      padding: "20px",
      borderRadius: "12px",
      width: "100%",
      maxWidth: "70%",
      boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
    },
    toolbarContainer: {
      backgroundColor: "#ffffff",
      padding: "20px",
      borderRadius: "12px",
      width: "100%",
      maxWidth: "1200px",
    },
    title: {
      fontSize: "20px",
      fontWeight: "600",
      marginBottom: "15px",
      color: "#333",
    },
    toolbar: {
      display: "flex",
      flexWrap: "wrap",
      gap: "10px",
      marginBottom: "15px",
      backgroundColor: "lightgrey",
      padding: "12px",
      borderRadius: "8px",
      width: "100%",
      margin: "0 auto",
    },
    input: {
      flex: "1 1 220px",
      padding: "10px",
      backgroundColor: "#ffffff",
      border: "1px solid #ccc",
      borderRadius: "6px",
      color: "black",
    },
    select: {
      flex: "1 1 120px",
      padding: "10px",
      backgroundColor: "#ffffff",
      border: "1px solid #ccc",
      borderRadius: "6px",
      color: "black",
    },
    button: {
      flex: "0 0 auto",
      backgroundColor: "#007bff",
      color: "#fff",
      border: "none",
      padding: "10px 16px",
      borderRadius: "6px",
      cursor: "pointer",
      transition: "background 0.3s ease",
    },
    table: { width: "100%", borderCollapse: "collapse", marginTop: "10px" },
    th: {
      border: "1px solid #000",
      padding: "8px",
      backgroundColor: "#007bff",
      color: "white",
      textAlign: "left",
    },
    td: { border: "1px solid #000", padding: "8px", color: "#000" },
  };

  const tableData = [
    {
      id: 1,
      title: "Card 1",
      rows: [
        { name: "Alice", month: "January", year: 2023 },
        { name: "Bob", month: "February", year: 2024 },
        { name: "Charlie", month: "March", year: 2025 },
      ],
    },
    {
      id: 2,
      title: "Card 2",
      rows: [
        { name: "David", month: "April", year: 2022 },
        { name: "Eva", month: "May", year: 2023 },
        { name: "Frank", month: "June", year: 2024 },
      ],
    },
  ];

  // ✅ Apply filter logic
  const filterRows = (rows) => {
    return rows.filter((row) => {
      const matchesName =
        appliedFilters.name === "" ||
        row.name.toLowerCase().includes(appliedFilters.name.toLowerCase());
      const matchesMonth =
        appliedFilters.month === "" || row.month === appliedFilters.month;
      const matchesYear =
        appliedFilters.year === "" || row.year === Number(appliedFilters.year);
      return matchesName && matchesMonth && matchesYear;
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.toolbarContainer}>
        <div style={styles.toolbar}>
          <input
            type="text"
            name="name"
            placeholder="Filter by Name"
            value={filters.name}
            onChange={handleChange}
            style={styles.input}
          />

          <select
            name="month"
            value={filters.month}
            onChange={handleChange}
            style={styles.select}
          >
            <option value="">Select Month</option>
            {months.map((m, idx) => (
              <option key={idx} value={m}>
                {m}
              </option>
            ))}
          </select>

          <select
            name="year"
            value={filters.year}
            onChange={handleChange}
            style={styles.select}
          >
            <option value="">Select Year</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>

          <button
            style={styles.button}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#0056b3")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#007bff")}
            onClick={handleApply}
          >
            Apply
          </button>
        </div>
      </div>

      {tableData.map((card) => {
        const filteredRows = filterRows(card.rows);
        if (filteredRows.length === 0) return null; // hide card if no match
        return (
          <div key={card.id} style={styles.card}>
            <h3 style={styles.title}>{card.title}</h3>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Name</th>
                  <th style={styles.th}>Month</th>
                  <th style={styles.th}>Year</th>
                </tr>
              </thead>
              <tbody>
                {filteredRows.map((row, idx) => (
                  <tr key={idx}>
                    <td style={styles.td}>{row.name}</td>
                    <td style={styles.td}>{row.month}</td>
                    <td style={styles.td}>{row.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
