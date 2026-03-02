import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'; // configured via VITE_API_URL

// A reusable form component for creating or editing a user.
// Props:
//   initialData: object|null - if provided, form will be populated for editing
//   onSuccess: callback      - called when the operation succeeds (can be used to refresh list)
//   onClose: callback        - called when the form should be closed (eg. after success or when cancel)
const UserForm = ({ initialData = null, onSuccess, onClose }) => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    age: "",
    password: "",
  });

  // populate when editing
  useEffect(() => {
    if (initialData) {
      setUser({
        name: initialData.name || "",
        email: initialData.email || "",
        age: initialData.age || "",
        password: initialData.password || "",
      });
    } else {
      setUser({ name: "", email: "", age: "", password: "" });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (initialData && initialData._id) {
        // editing
        const response = await axios.put(
          `${API_BASE_URL}/api/update/${initialData._id}`,
          user
        );
        toast.success(response.data.msg);
      } else {
        // creating
        const response = await axios.post(`${API_BASE_URL}/api/create`, user);
        toast.success(response.data.msg);
      }
      onSuccess && onSuccess();
      onClose && onClose();
    } catch (error) {
      const message = error.response?.data?.msg || "An error occurred. Please try again";
      toast.error(message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="row mb-3">
        <div className="col-12">
          <label htmlFor="name" className="form-label fw-semibold">
            Name
          </label>
          <input
            type="text"
            className="form-control"
            onChange={handleChange}
            id="name"
            name="name"
            autoComplete="off"
            placeholder="Enter name"
            value={user.name}
            required
          />
        </div>
      </div>
      <div className="row mb-3">
        <div className="col-12">
          <label htmlFor="email" className="form-label fw-semibold">
            Email
          </label>
          <input
            type="email"
            className="form-control"
            onChange={handleChange}
            id="email"
            name="email"
            autoComplete="off"
            placeholder="Enter email"
            value={user.email}
            required
          />
        </div>
      </div>
      <div className="row mb-3">
        <div className="col-12">
          <label htmlFor="age" className="form-label fw-semibold">
            Age
          </label>
          <input
            type="number"
            className="form-control"
            onChange={handleChange}
            id="age"
            name="age"
            autoComplete="off"
            placeholder="Enter age"
            value={user.age}
            required
          />
        </div>
      </div>
      <div className="row mb-4">
        <div className="col-12">
          <label htmlFor="password" className="form-label fw-semibold">
            Password
          </label>
          <input
            type="password"
            className="form-control"
            onChange={handleChange}
            id="password"
            name="password"
            autoComplete="off"
            placeholder="Enter password"
            value={user.password}
            required
          />
        </div>
      </div>
      <button type="submit" className="btn btn-primary w-100 fw-bold" style={{ padding: '0.75rem', fontSize: '1rem' }}>
        {initialData ? "Update User" : "Create User"}
      </button>
    </form>
  );
};

export default UserForm;
