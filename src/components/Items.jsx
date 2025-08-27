import React, { useEffect, useState } from "react";
import "../styles/Items.css";
import toast from "react-hot-toast";

const Items = () => {
  const [items, setItems] = useState([]);
  const [editItem, setEditItem] = useState(null); // item selected for editing
  const [showModal, setShowModal] = useState(false); // modal state

  // LocalStorage se data load karna
  useEffect(() => {
    const storedItems = localStorage.getItem("pp_items");
    if (storedItems && storedItems !== "[]") {
      setItems(JSON.parse(storedItems));
    } else {
      const fakeData = [
        {
          id: 1,
          name: "Petrol Can",
          quantity: 10,
          price: 500,
          category: "Fuel",
          condition: "New",
          location: "Storage A",
          availability: "In Stock",
          image: "/images/petrol.png",
        },
        {
          id: 2,
          name: "Oil Bottle",
          quantity: 20,
          price: 250,
          category: "Lubricant",
          condition: "New",
          location: "Storage B",
          availability: "In Stock",
          image: "/images/oil.png",
        },
      ];
      setItems(fakeData);
      localStorage.setItem("pp_items", JSON.stringify(fakeData)); // default data bhi save ho
    }
  }, []);

  // Edit karne ke liye
  const handleEdit = (item) => {
    setEditItem(item);
    setShowModal(true);
  };

  // Save edited item
  const handleSave = () => {
    const updatedItems = items.map((i) =>
      i.id === editItem.id ? editItem : i
    );
    setItems(updatedItems);
    localStorage.setItem("pp_items", JSON.stringify(updatedItems)); // update storage
    setShowModal(false);
  };

  // Delete item
  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (confirmDelete) {
      const updatedItems = items.filter((item) => item.id !== id);
      setItems(updatedItems);
      localStorage.setItem("pp_items", JSON.stringify(updatedItems)); // update storage
      toast.success("Item deleted successfully!");
    } else {
      toast.error("Delete cancelled!");
    }
  };

  return (
    <div className="items-page">
      <div className="items-content">
        <h2 className="page-title">Petrol Pump Items</h2>

        {items.length > 0 ? (
          <div className="items-grid">
            {items.map((item) => (
              <div key={item.id} className="item-card">
                <img src={item.image} alt={item.name} className="item-img" />

                <div className="item-right">
                  <h3>{item.name}</h3>
                  <div className="row">
                    <p>Quantity: {item.quantity}</p>
                    <p>Price: ₹{item.price}</p>
                  </div>
                  <div className="row">
                    <p>Category: {item.category}</p>
                    <p>Condition: {item.condition}</p>
                  </div>
                  <div className="row">
                    <p>Location: {item.location}</p>
                    <p>Availability: {item.availability}</p>
                  </div>

                  <div className="action-buttons">
                    <button className="edit" onClick={() => handleEdit(item)}>
                      Edit
                    </button>
                    <button
                      className="delete"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-items">No items found. Add some from Add Page.</p>
        )}
      </div>

      {/* ---------- Edit Modal ---------- */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Edit Item</h2>

            <form className="edit-form">
              {/* Row 1 */}
              <input
                type="text"
                value={editItem.name}
                onChange={(e) =>
                  setEditItem({ ...editItem, name: e.target.value })
                }
                placeholder="Name"
              />
              <input
                type="number"
                value={editItem.quantity}
                onChange={(e) =>
                  setEditItem({ ...editItem, quantity: e.target.value })
                }
                placeholder="Quantity"
              />

              {/* Row 2 */}
              <input
                type="number"
                value={editItem.price}
                onChange={(e) =>
                  setEditItem({ ...editItem, price: e.target.value })
                }
                placeholder="Price"
              />
              <input
                type="text"
                value={editItem.category}
                onChange={(e) =>
                  setEditItem({ ...editItem, category: e.target.value })
                }
                placeholder="Category"
              />

              {/* Row 3 */}
              <input
                type="text"
                value={editItem.condition}
                onChange={(e) =>
                  setEditItem({ ...editItem, condition: e.target.value })
                }
                placeholder="Condition"
              />
              <input
                type="text"
                value={editItem.location}
                onChange={(e) =>
                  setEditItem({ ...editItem, location: e.target.value })
                }
                placeholder="Location"
              />

              {/* Row 4 */}
              <div className="availability-field">
                <input
                  type="text"
                  value={editItem.availability}
                  onChange={(e) =>
                    setEditItem({ ...editItem, availability: e.target.value })
                  }
                  placeholder="Availability"
                />
              </div>

              <div className="photo-upload">
                <label htmlFor="edit-photo" className="upload-btn">
                  Upload Photo
                </label>

                <input
                  id="edit-photo"
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setEditItem({ ...editItem, photo: e.target.files[0] })
                  }
                />
                {editItem.photo && (
                  <img
                    src={
                      typeof editItem.photo === "string"
                        ? editItem.photo
                        : URL.createObjectURL(editItem.photo)
                    }
                    alt="Preview"
                    className="photo-preview"
                  />
                )}
              </div>

              {/* Row 5 */}
              <div className="modal-buttons">
                <button type="button" onClick={handleSave}>
                  Save
                </button>
                <button type="button" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Items;
