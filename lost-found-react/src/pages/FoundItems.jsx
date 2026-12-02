
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./FoundItems.css";
import { STATUS_LABEL } from "../constants/status";

export default function FoundItems() {
  const [open, setOpen] = useState(false);
  const [foundItems, setFoundItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch found items from backend
  useEffect(() => {
    async function fetchItems() {
      try {
        const response = await fetch("/api/found-items");

        if (!response.ok) {
          throw new Error("Failed to fetch items.");
        }

        const data = await response.json();
        setFoundItems(data);
      } catch (err) {
        setError("Failed to load found items.");
      } finally {
        setLoading(false);
      }
    }

    fetchItems();
  }, []);

  return (
    <main className="found-page container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <h2 className="found-title fw-bold mb-0">Found Items</h2>

        <div className="dropdown">
          <button
            type="button"
            className="btn btn-primary dropdown-toggle"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
          >
            New Query
          </button>

          {open && (
            <ul className="dropdown-menu show">
              <li>
                <Link
                  className="dropdown-item"
                  to="/report-found"
                  onClick={() => setOpen(false)}
                >
                  Report Found Item
                </Link>
              </li>
            </ul>
          )}
        </div>
      </div>

      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted mt-3">Loading items...</p>
        </div>
      )}

      {!loading && error && (
        <div className="alert alert-danger text-center">
          {error}
        </div>
      )}

      {!loading && !error && foundItems.length === 0 && (
        <div className="alert alert-light text-center py-5">
          No found items have been reported yet.
        </div>
      )}

      {!loading && !error && foundItems.length > 0 && (
        <div className="row g-4">
          {foundItems.map((item) => (
            <div className="col-12 col-md-6 col-lg-4" key={item.id}>
              <Link
                to={`/found/${item.id}`}
                className="text-decoration-none text-reset"
              >
                <div className="card h-100 shadow-sm found-bootstrap-card">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                      <h5 className="card-title fw-bold mb-0">
                        {item.title}
                      </h5>

                      <span className={`badge status-badge status-${item.status}`}>
                        {STATUS_LABEL[item.status] || "모집 중"}
                      </span>
                    </div>

                    <p className="card-text text-muted mb-4">
                      {item.description}
                    </p>

                    <div className="border-top pt-3">
                      <p className="mb-2">
                        <strong>Location:</strong> {item.location}
                      </p>
                      <p className="mb-2">
                        <strong>Finder:</strong> {item.name}
                      </p>
                      <p className="mb-0">
                        <strong>Date:</strong> {item.date_found}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
