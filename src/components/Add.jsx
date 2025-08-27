import React, { useState, useEffect } from "react";
import "../styles/Add.css";
import toast from "react-hot-toast";

const initialForm = {
  itemName: "",
  quantity: "",
  price: "",
  availability: "",
  category: "",
  condition: "",
  location: "",
  photo: null,
  description: "",
};

const Add = () => {
  const [formData, setFormData] = useState(initialForm);
  const [items, setItems] = useState([]);
  const [errors, setErrors] = useState({});

  // Load items from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("pp_items");
    if (saved) setItems(JSON.parse(saved));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("pp_items", JSON.stringify(items));
  }, [items]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files) {
      const file = files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          photo: reader.result, // base64 string me convert
        }));
      };
      reader.readAsDataURL(file);
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
    // Clear error for that field
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    // Validation
    if (!formData.itemName) newErrors.itemName = "Item Name is required";
    if (!formData.quantity) newErrors.quantity = "Quantity is required";
    if (!formData.price) newErrors.price = "Price is required";
    if (!formData.photo) newErrors.photo = "Photo is required";
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return; // stop submission
    }

    const newItem = {
      ...formData,
      id: Date.now(), // unique id
      quantity: Number(formData.quantity),
      price: Number(formData.price),
      availability: formData.availability || "In Stock",
      image: formData.photo || "/images/default.png", // fallback
    };

    // Merge with existing items from localStorage
    const savedItems = JSON.parse(localStorage.getItem("pp_items") || "[]");
    const updatedItems = [newItem, ...savedItems];
    localStorage.setItem("pp_items", JSON.stringify(updatedItems));

    // Yaha naya item add karo state me
    setItems(updatedItems);

    setFormData(initialForm); // reset form
    setErrors({}); // clear errors
    // Toast instead of alert
    toast.success("Item added successfully!");
  };

  return (
    <div className="add-page">
      <div className="add-content">
        <h2 className="page-title align-right">Add Petrol Pump Item</h2>

        <form className="item-form" onSubmit={handleSubmit}>
          <div className="input-container">
            <input
              type="text"
              name="itemName"
              placeholder="Item Name"
              value={formData.itemName}
              onChange={handleChange}
            />
            {errors.itemName && <p className="error-msg">{errors.itemName}</p>}
          </div>

          <div className="input-container">
            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              value={formData.quantity}
              onChange={handleChange}
            />
            {errors.quantity && <p className="error-msg">{errors.quantity}</p>}
          </div>
          <div className="input-container">
            <input
              type="number"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleChange}
            />
            {errors.price && <p className="error-msg">{errors.price}</p>}
          </div>
          <div className="input-container">
            <input
              type="text"
              name="availability"
              placeholder="Availability"
              value={formData.availability}
              onChange={handleChange}
            />
          </div>

          <div className="input-container">
            <input
              type="text"
              name="category"
              placeholder="Category"
              value={formData.category}
              onChange={handleChange}
            />
          </div>
          <select
            name="condition"
            value={formData.condition}
            onChange={handleChange}
          >
            <option value="">Select Condition</option>
            <option value="new">New</option>
            <option value="used">Used</option>
          </select>

          <div className="input-container">
            <input
              type="text"
              name="location"
              placeholder="Storage Location"
              value={formData.location}
              onChange={handleChange}
            />
          </div>

          <div className="input-container">
            <label className="upload-box">
              Upload Photo
              <input type="file" name="photo" hidden onChange={handleChange} />
            </label>
            {errors.photo && <p className="error-msg">{errors.photo}</p>}

            {/* Image Preview */}
            {formData.photo && (
              <div className="preview-box">
                <img
                  src={formData.photo}
                  alt="Preview"
                  className="preview-img"
                />
              </div>
            )}
          </div>
          <textarea
            name="description"
            placeholder="Item Description"
            value={formData.description}
            onChange={handleChange}
          />

          <button type="submit">Add Item</button>
        </form>
      </div>
    </div>
  );
};

export default Add;
