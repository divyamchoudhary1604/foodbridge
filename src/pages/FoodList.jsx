import { useState, useMemo, useEffect, useRef } from "react";
import FoodCard from "../components/FoodCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import Pagination from "../components/common/Pagination";
import useDebounce from "../hooks/useDebounce";
import { useFood } from "../context/FoodContext";
import { ENV } from "../config/env";
import "../styles/food.css";

function FoodList() {
  const { foods } = useFood();

  // Local state for search, filters, sorting, pagination & infinite scroll
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 300);

  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  // View mode toggle: "pagination" (default) or "infinite" (Infinite Scroll)
  const [viewMode, setViewMode] = useState("pagination");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = ENV.ITEMS_PER_PAGE;
  const [visibleCount, setVisibleCount] = useState(itemsPerPage);
  const loadMoreRef = useRef(null);

  const filteredAndSortedFoods = useMemo(() => {
    // 1. Filtering
    const result = foods.filter((food) => {
      const nameMatch = food.foodName
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase());

      const categoryMatch =
        category === "All" || food.category === category;

      const statusMatch =
        status === "All" || food.status === status;

      return nameMatch && categoryMatch && statusMatch;
    });

    // 2. Sorting
    return result.sort((a, b) => {
      if (sortBy === "newest") {
        return b.id - a.id;
      }
      if (sortBy === "quantity-desc") {
        return Number(b.quantity) - Number(a.quantity);
      }
      if (sortBy === "quantity-asc") {
        return Number(a.quantity) - Number(b.quantity);
      }
      if (sortBy === "name-asc") {
        return a.foodName.localeCompare(b.foodName);
      }
      return 0;
    });
  }, [foods, debouncedSearch, category, status, sortBy]);

  const totalItems = filteredAndSortedFoods.length;

  // Reset visible slice whenever filters or view mode change
  useEffect(() => {
    setCurrentPage(1);
    setVisibleCount(itemsPerPage);
  }, [debouncedSearch, category, status, sortBy, viewMode, itemsPerPage]);

  // Infinite Scroll observer (loads next batch automatically when sentinel enters viewport)
  useEffect(() => {
    if (viewMode !== "infinite") return;
    if (typeof IntersectionObserver === "undefined") return;

    const target = loadMoreRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + itemsPerPage, totalItems));
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [viewMode, itemsPerPage, totalItems]);

  const currentFoods = useMemo(() => {
    if (viewMode === "infinite") {
      return filteredAndSortedFoods.slice(0, visibleCount);
    }
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedFoods.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedFoods, viewMode, visibleCount, currentPage, itemsPerPage]);

  function handleResetFilters() {
    setSearchTerm("");
    setCategory("All");
    setStatus("All");
    setSortBy("newest");
    setCurrentPage(1);
    setVisibleCount(itemsPerPage);
  }

  return (
    <main className="food-list-page">
      <div className="container">
        <div className="page-header">
          <h1>Available Food Donations</h1>
          <p>Browse surplus food available for rescue</p>
        </div>

        <div className="controls-bar">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={(val) => {
              setSearchTerm(val);
              setCurrentPage(1);
            }}
          />

          <FilterBar
            selectedCategory={category}
            onCategoryChange={(val) => {
              setCategory(val);
              setCurrentPage(1);
            }}
            selectedStatus={status}
            onStatusChange={(val) => {
              setStatus(val);
              setCurrentPage(1);
            }}
          />

          {/* Sort Dropdown */}
          <div className="sort-wrapper">
            <select
              className="filter-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort food donations"
            >
              <option value="newest">Sort by: Newest First</option>
              <option value="quantity-desc">Quantity: High to Low</option>
              <option value="quantity-asc">Quantity: Low to High</option>
              <option value="name-asc">Food Name: A to Z</option>
            </select>
          </div>

          {/* Pagination vs Infinite Scroll Toggle */}
          <div style={{ display: "flex", gap: "6px" }} role="group" aria-label="List view mode">
            <button
              type="button"
              className={viewMode === "pagination" ? "primary-button small-button" : "secondary-button small-button"}
              onClick={() => setViewMode("pagination")}
            >
              Pages
            </button>
            <button
              type="button"
              className={viewMode === "infinite" ? "primary-button small-button" : "secondary-button small-button"}
              onClick={() => setViewMode("infinite")}
            >
              Infinite Scroll
            </button>
          </div>
        </div>

        <div
          className="results-count"
          style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
        >
          <span>
            Showing {currentFoods.length} of {filteredAndSortedFoods.length} donations
            {debouncedSearch && ` (Filtered by "${debouncedSearch}")`}
          </span>

          {(searchTerm || category !== "All" || status !== "All") && (
            <button
              type="button"
              onClick={handleResetFilters}
              style={{
                background: "none",
                border: "none",
                color: "var(--color-primary)",
                fontWeight: "600",
                cursor: "pointer",
                fontSize: "13px"
              }}
            >
              ✕ Reset All Filters
            </button>
          )}
        </div>

        {currentFoods.length > 0 ? (
          <>
            <div className="food-grid">
              {currentFoods.map((food) => (
                <FoodCard key={food.id} food={food} />
              ))}
            </div>

            {viewMode === "pagination" ? (
              <Pagination
                currentPage={currentPage}
                totalItems={totalItems}
                pageSize={itemsPerPage}
                onPageChange={(page) => setCurrentPage(page)}
              />
            ) : (
              <div style={{ textAlign: "center", padding: "24px 0" }}>
                {visibleCount < totalItems ? (
                  <>
                    <div ref={loadMoreRef} style={{ height: "1px" }} />
                    <button
                      type="button"
                      className="secondary-button small-button"
                      onClick={() =>
                        setVisibleCount((prev) => Math.min(prev + itemsPerPage, totalItems))
                      }
                    >
                      Load More Donations ({totalItems - visibleCount} remaining)
                    </button>
                  </>
                ) : (
                  <p className="text-muted" style={{ fontSize: "13px" }}>
                    ✓ All {totalItems} matching donations loaded
                  </p>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="no-results">
            <h3>🔍 No donations found</h3>
            <p>Try changing your search term or filter criteria</p>
            <button
              type="button"
              className="secondary-button small-button"
              onClick={handleResetFilters}
              style={{ marginTop: "16px" }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default FoodList;
