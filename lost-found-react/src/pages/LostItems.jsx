
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./LostItems.css";

export default function LostItems() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch lost items
  useEffect(() => {
    const fetchLostItems = async () => {
      try {
        const response = await fetch("/api/lost-items");
        const data = await response.json();
        setItems(data);
      } catch (error) {
        console.error("Failed to fetch lost items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLostItems();
  }, []);

  return (
    <main className="lost-page container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <h2 className="lost-title fw-bold mb-0">Lost Items</h2>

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
                  to="/report-lost"
                  onClick={() => setOpen(false)}
                >
                  Report Lost Item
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

      {!loading && items.length === 0 && (
        <div className="alert alert-light text-center py-5">
          No lost items have been reported yet.
        </div>
      )}

      {!loading && items.length > 0 && (
        <div className="row g-4">
          {items.map((item) => (
            <div className="col-12 col-md-6 col-lg-4" key={item.id}>
              <Link
                to={`/lost/${item.id}`}
                className="text-decoration-none text-reset"
              >
                <div className="card h-100 shadow-sm lost-bootstrap-card">
                  <div className="card-body">
                    <h5 className="card-title fw-bold mb-3">
                      {item.title}
                    </h5>

                    <p className="card-text text-muted mb-4">
                      {item.description}
                    </p>

                    <div className="border-top pt-3">
                      <p className="mb-2">
                        <strong>Location:</strong> {item.location}
                      </p>
                      <p className="mb-2">
                        <strong>Owner:</strong> {item.name}
                      </p>
                      <p className="mb-0">
                        <strong>Date:</strong> {item.date_lost}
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
