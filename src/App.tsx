import React, { useState } from "react";
// 🎯 Import the data from the separate file
import { itemsData, categoriesMap, mainCategories } from "./itemsData";

function App() {
  const [activeCategory, setActiveCategory] = useState("");
  const [activeSubcategory, setActiveSubcategory] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // 🔍 NEW STATE for search input
  const [searchTerm, setSearchTerm] = useState("");

  // 🖱️ Event handler for clicking a subcategory
  const handleSubcategoryClick = (mainCat, subCat) => {
    setActiveCategory(mainCat);
    setActiveSubcategory(subCat);
    setSearchTerm(""); // Clear search term when a new subcategory is selected
    if (window.innerWidth < 768) {
      setIsSidebarOpen(true);
    }
  };

  // ⌨️ NEW HANDLER for search input changes
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  // 🔍 UPDATED Filtering Logic: Filters by Category, Subcategory, AND Search Term
  const filteredItems = itemsData.filter((item) => {
    const isCategoryMatch =
      item.category === activeCategory &&
      item.subcategory === activeSubcategory;

    // If no subcategory is selected, we can't search items yet.
    if (!isCategoryMatch) return false;

    // Case-insensitive search on the item name
    const isSearchMatch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return isSearchMatch;
  });

  return (
    <div
      className="app-container"
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#f4f7f9",
      }}
    >
      {/* SIDEBAR Toggle Button */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        style={{
          position: "fixed",
          top: "20px",
          left: isSidebarOpen ? "270px" : "20px",
          zIndex: 100,
          background: "#4a90e2",
          color: "white",
          border: "none",
          padding: "10px 15px",
          borderRadius: "5px",
          cursor: "pointer",
          boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
          fontWeight: "bold",
          transition: "left 0.3s ease-in-out",
        }}
      >
        {isSidebarOpen ? "❮ Hide" : "☰ Show Categories"}
      </button>

      {/* SIDEBAR Container - Fixed Height and Scrollable (Styles retained for scrolling fix) */}
      <aside
        style={{
          width: isSidebarOpen ? "150px" : "0",
          borderRight: isSidebarOpen ? "1px solid #e0e0e0" : "none",
          background: "white",
          transition: "width 0.3s ease-in-out",
          flexShrink: 0,
          position: "sticky",
          top: 0,
          height: "100vh",
          overflowY: "auto",
          paddingTop: "70px",
        }}
      >
        {/* Sidebar Content Wrapper */}
        <div style={{ padding: "10px 20px 20px 20px" }}>
          <h2 style={{ marginBottom: "25px", color: "#333" }}>Product Lines</h2>

          <ul style={{ listStyle: "none", padding: 0 }}>
            {mainCategories.map((mainCat) => (
              <li key={mainCat} style={{ marginBottom: "20px" }}>
                <strong
                  style={{
                    display: "block",
                    padding: "10px 0",
                    fontSize: "1.1em",
                    color: "#4a90e2",
                    borderBottom: "2px solid #4a90e2",
                  }}
                >
                  {mainCat}
                </strong>
                <ul
                  style={{
                    listStyle: "none",
                    paddingLeft: "15px",
                    marginTop: "10px",
                  }}
                >
                  {[...categoriesMap[mainCat]].map((subCat) => {
                    const isActive =
                      activeCategory === mainCat &&
                      activeSubcategory === subCat;
                    return (
                      <li
                        key={subCat}
                        onClick={() => handleSubcategoryClick(mainCat, subCat)}
                        style={{
                          padding: "8px 10px",
                          marginBottom: "5px",
                          cursor: "pointer",
                          borderRadius: "5px",
                          background: isActive ? "#e6f0fa" : "transparent",
                          fontWeight: isActive ? "bold" : "normal",
                          color: isActive ? "#1e5898" : "#555",
                          transition: "background 0.2s, color 0.2s",
                        }}
                      >
                        {subCat}
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1, padding: "80px 40px 40px 40px" }}>
        <h1>Retro Drip Shop 💧</h1>

        {!activeSubcategory && (
          <p style={{ marginTop: "30px", fontSize: "1.1em", color: "#666" }}>
            Select a main category and a specific **subcategory** from the left
            to browse items.
          </p>
        )}

        {activeSubcategory && (
          <>
            <h2 style={{ marginTop: "20px", color: "#333" }}>
              {activeCategory} / {activeSubcategory}
            </h2>

            {/* 🔎 SEARCH BAR ADDED HERE */}
            <input
              type="text"
              placeholder={`Search ${activeSubcategory}...`}
              value={searchTerm}
              onChange={handleSearchChange}
              style={{
                width: "100%",
                maxWidth: "400px",
                padding: "12px",
                margin: "15px 0 30px 0",
                fontSize: "1em",
                border: "1px solid #ccc",
                borderRadius: "8px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
              }}
            />

            {/* Display results or a message */}
            {filteredItems.length > 0 ? (
              <div
                className="grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: "30px",
                }}
              >
                {filteredItems.map((item) => (
                  <div
                    key={item.name}
                    style={{
                      border: "1px solid #e0e0e0",
                      borderRadius: "10px",
                      padding: "20px",
                      textAlign: "center",
                      background: "white",
                      boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
                      transition: "transform 0.2s, box-shadow 0.2s",
                      cursor: "pointer",
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = "translateY(-3px)";
                      e.currentTarget.style.boxShadow =
                        "0 6px 12px rgba(0,0,0,0.1)";
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow =
                        "0 4px 8px rgba(0,0,0,0.05)";
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        aspectRatio: "1/1",
                        background: "#e8e8e8",
                        borderRadius: "8px",
                        marginBottom: "15px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.5em",
                        color: "#666",
                      }}
                    >
                      📸
                    </div>

                    <strong
                      style={{
                        display: "block",
                        fontSize: "1.1em",
                        marginBottom: "5px",
                      }}
                    >
                      {item.name}
                    </strong>
                    <p style={{ color: "#999", fontSize: "0.9em" }}>
                      {item.category} / {item.subcategory}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p
                style={{
                  marginTop: "20px",
                  color: "#d9534f",
                  fontWeight: "bold",
                }}
              >
                No items found matching "{searchTerm}" in the selected
                subcategory.
              </p>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
