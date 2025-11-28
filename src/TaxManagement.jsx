import React, { useEffect, useState } from "react";
import * as api from "./api"; 

// Creates an empty tax object
const emptyTax = {
  taxFormId: null,
  formType: "",
  filingDate: new Date().toISOString().substring(0, 10),
  totalTaxAmount: 0,
  userId: ""
};

export default function TaxManagement() {
  const [taxes, setTaxes] = useState([]);
  const [tax, setTax] = useState(emptyTax);

  // Load all taxes
  async function loadTaxes() {
    try {
      const response = await api.getAllTaxes();
      if (response.status === 200) {
        setTaxes(response.data);
      } else {
        console.error("Unexpected response:", response);
      }
    } catch (error) {
      console.error("Error loading taxes:", error);
      alert("Failed to load taxes.");
    }
  }

  // Run once when page loads
  useEffect(() => {
    loadTaxes();
  }, []);

  // Handle input change
  function handleChange(e) {
    const { name, value } = e.target;
    setTax({ ...tax, [name]: value });
  }

  // Save (add or update)
  async function saveTax(e) {
    e.preventDefault();

    if (tax.taxFormId == null) {
      // CREATE
      await api.createTax(tax);
    } else {
      // UPDATE
      await api.updateTax(tax);
    }

    setTax(emptyTax);
    loadTaxes();
  }

  // Fill form to update
  function selectTax(t) {
    setTax({
      taxFormId: t.taxFormId,
      formType: t.formType,
      filingDate: t.filingDate.substring(0, 10),
      totalTaxAmount: t.totalTaxAmount,
      userId: t.userId
    });
  }

  // Separate update button (same as Select)
  function updateTaxItem(t) {
    selectTax(t); // same function reused
  }

  // Delete tax
  async function deleteTax(id) {
    if (window.confirm("Delete this record?")) {
      await api.deleteTax(id);
      loadTaxes();
    }
  }

  // Reset form to add new tax
  function resetToAddTax() {
    setTax(emptyTax);
  }

  return (
    <div>
      <h2>Tax Management</h2>
      
      <div>
        <button onClick={loadTaxes}>Refresh Taxes</button>
        <button onClick={resetToAddTax}>Add Tax</button>
      </div>
      
      <ul>
        {taxes.length === 0 ? (
          <li>No tax entries found</li>
        ) : (
          taxes.map((t) => (
            <li key={t.taxFormId}>
              {t.formType}, {t.filingDate.substring(0, 10)}, {t.totalTaxAmount}
              <button onClick={() => selectTax(t)}>Select</button>
              <button onClick={() => updateTaxItem(t)}>Update</button>
              <button onClick={() => deleteTax(t.taxFormId)}>Delete</button>
            </li>
          ))
        )}
      </ul>

      <form onSubmit={saveTax}>
        <h3>{tax.taxFormId ? "Update Tax" : "Add Tax"}</h3>
        
        <label>Form Type:</label>
        <input
          name="formType"
          value={tax.formType}
          onChange={handleChange}
        />
        <br />
        
        <label>Filing Date:</label>
        <input
          type="date"
          name="filingDate"
          value={tax.filingDate}
          onChange={handleChange}
        />
        <br />
        
        <label>Total Tax Amount:</label>
        <input
          type="number"
          name="totalTaxAmount"
          value={tax.totalTaxAmount}
          onChange={handleChange}
        />
        <br />
        
        <label>User ID:</label>
        <input
          type="number"
          name="userId"
          value={tax.userId}
          onChange={handleChange}
        />
        <br />
        
        <button type="submit">
          {tax.taxFormId ? "Update Tax" : "Add Tax"}
        </button>
      </form>
    </div>
  );
}