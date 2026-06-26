import { useEffect, useState } from "react";
import CoffeeForm from "../components/CoffeeForm";

import {
  getCoffees,
  createCoffee,
  updateCoffee,
  deleteCoffee,
} from "../services/coffeeService";

function CoffeePage() {
  const [coffees, setCoffees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedCoffee, setSelectedCoffee] = useState(null);

  const loadData = async () => {
    try {
      setLoading(true);

      const response = await getCoffees();
      setCoffees(response.data);

      setError("");
    } catch (error) {
      setError("Gagal mengambil data");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (data) => {
    try {
      if (selectedCoffee) {
        await updateCoffee(selectedCoffee.id, data);
        setSelectedCoffee(null);
      } else {
        await createCoffee(data);
      }

      loadData();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Yakin ingin menghapus?")) {
      try {
        await deleteCoffee(id);
        loadData();
      } catch (error) {
        console.error(error);
      }
    }
  };

  // Loading State
  if (loading) {
    return (
      <div className="vh-100 d-flex flex-column justify-content-center align-items-center">
        <div className="spinner-border text-dark" role="status"></div>

        <p className="mt-3">Loading Coffee Menu...</p>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark shadow">
        <div className="container">
          <span className="navbar-brand fw-bold">
            ☕ Coffee Menu Manager
          </span>
        </div>
      </nav>

      <div className="container py-5">
        {/* Header */}
        <div className="text-center mb-5">
          <i
            className="bi bi-cup-hot-fill"
            style={{
              fontSize: "60px",
              color: "#5c4033",
            }}
          ></i>

          <h1 className="title fw-bold mt-3">
            Coffee Menu Manager
          </h1>

          <p className="text-muted">
            Manage your coffee menu with React & Axios
          </p>
        </div>

        {/* Form */}
        <CoffeeForm
          onSubmit={handleSubmit}
          selectedCoffee={selectedCoffee}
        />

        {/* Empty State */}
        {coffees.length === 0 ? (
          <div className="text-center">
            <i
              className="bi bi-cup"
              style={{
                fontSize: "80px",
              }}
            ></i>

            <h4 className="mt-3">
              Belum ada menu kopi
            </h4>
          </div>
        ) : (
          <div className="row">
            {coffees.map((coffee) => (
              <div
                className="col-md-4 mb-4"
                key={coffee.id}
              >
                <div className="card menu-card coffee-card shadow h-100">

                  <img 
                    src={coffee.image}
                    alt={coffee.name}
                    className="card-img-top"
                    style={{
                      height: "220px",
                      objectFit: "cover",
                    }} 
                  />

                  <div className="card-body text-center">
                    <i
                      className="bi bi-cup-hot-fill"
                      style={{
                        fontSize: "40px",
                        color: "#6f4e37",
                      }}
                    ></i>

                    <h4 className="mt-3">
                      {coffee.name}
                    </h4>

                    <span className="badge bg-dark px-3 py-2">
                      {coffee.category}
                    </span>

                    <p className="mt-3 text-muted">
                      {coffee.description}
                    </p>

                    <p className="price">
                      Rp{" "}
                      {Number(
                        coffee.price
                      ).toLocaleString("id-ID")}
                    </p>
                  </div>

                  <div className="card-footer bg-white border-0">
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-warning flex-fill"
                        onClick={() => {
                          setSelectedCoffee(coffee);

                          window.scrollTo({
                          top: 0,
                          behavior: "smooth",
                          });
                        }}
                      >
                        <i className="bi bi-pencil"></i>
                      </button>

                      <button
                        className="btn btn-danger flex-fill"
                        onClick={() =>
                          handleDelete(coffee.id)
                        }
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <footer className="bg-dark text-white text-center py-3 mt-5">
        ☕ Coffee Menu Manager | Built with React JS & Axios
      </footer>
    </>
  );
}

export default CoffeePage;