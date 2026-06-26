import { useState, useEffect } from "react";

function CoffeeForm({ onSubmit, selectedCoffee }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
  if (selectedCoffee) {
    setName(selectedCoffee.name);
    setPrice(selectedCoffee.price);
    setCategory(selectedCoffee.category);
    setDescription(selectedCoffee.description);
    setImage(selectedCoffee.image);
  } else {
    setName("");
    setPrice("");
    setCategory("");
    setDescription("");
    setImage("");
  }
}, [selectedCoffee]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !price || !category || !description || !image) {
      alert("Semua field wajib diisi");
      return;
    }

    onSubmit({
      name,
      price,
      category,
      description,
      image,
    });

    setName("");
    setPrice("");
    setCategory("");
    setDescription("");
    setImage("");
  };

  return (
    <div className="card form-card shadow-lg mb-5">
      <div className="card-body">
        <h4 className="mb-4 text-center">
          {selectedCoffee
            ? "✏️ Edit Menu Minuman"
            : "☕ Tambah Menu Minuman"}
        </h4>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">
              Nama Minuman
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="Masukkan nama minuman"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />
          </div>

          <div className="mb-4">
            <label className="form-label">
              Harga
            </label>

            <input
              type="number"
              className="form-control"
              placeholder="Masukkan harga"
              value={price}
              onChange={(e) =>
                setPrice(e.target.value)
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Kategori
            </label>

            <select
              className="form-select"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
            >
              <option value="">
                Pilih Kategori
              </option>

              <option value="Espresso">
                Espresso
              </option>

              <option value="Milk Coffee">
                Milk Coffee
              </option>

              <option value="Non Coffee">
                Non Coffee
              </option>
            </select>
          </div>

          <div className="mb-4">
            <label className="form-label">
              Deskripsi
            </label>

            <textarea
              className="form-control"
              rows="3"
              placeholder="Masukkan deskripsi minuman"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
            ></textarea>
          </div>

          <div className="mb-4">
            <label className="form-label">
              URL Gambar
            </label>

            <input 
              type="text"
              className="form-control"
              placeholder="Masukkan URL Gambar"
              value={image}
              onChange={(e) =>
                setImage(e.target.value)
              } 
            />
          </div>

          <button
            type="submit"
            className="btn btn-dark w-100"
          >
            <i className="bi bi-save me-2"></i>

            {selectedCoffee
              ? "Update Menu"
              : "Tambah Menu"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CoffeeForm;