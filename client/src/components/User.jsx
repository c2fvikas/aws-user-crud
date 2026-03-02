import { useState, useEffect } from "react";
import axios from "axios";
import UserForm from "./UserForm";
import toast from "react-hot-toast";
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'; // can be set via .env for deployment
const User = () => {
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  // fetch function can be reused
  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/getall`);
      setUsers(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (userId) => {
    try {
      await axios.delete(`${API_BASE_URL}/api/delete/${userId}`);
      setUsers((prevUsers) => prevUsers.filter((user) => user._id !== userId));
      toast.success("User Deleted Successfully",{position:"top-right"});
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <div className="app-header">
        <div className="container">
          <h1><i className="fa fa-users me-2"></i>User Management System</h1>
        </div>
      </div>
      <div className="container my-5">
        <div className="card shadow">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h3 style={{ margin: 0, color: '#212529' }}>Users List</h3>
                <p style={{ margin: '0.25rem 0 0 0', color: '#6c757d', fontSize: '0.9rem' }}>
                  Manage all users in the system
                </p>
              </div>

              <button
                className="btn btn-primary"
                onClick={() => {
                  setEditingUser(null);
                  setShowModal(true);
                }}
              >
                <i className="fa fa-plus me-2"></i>Add New User
              </button>
            </div>
            <div className="table-responsive">
              <table className="table table-hover table-bordered align-middle">
                <thead className="table-dark">
                  <tr>
                    <th scope="col">S.No.</th>
                    <th scope="col">User Name</th>
                    <th scope="col">User Email</th>
                    <th scope="col">Age</th>
                    <th scope="col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user, index) => (
                    <tr key={user._id}>
                      <td><strong>{index + 1}</strong></td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td><strong>{user.age}</strong></td>
                      <td>
                        <div className="d-flex gap-2 justify-content-center">
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => deleteUser(user._id)}
                            title="Delete user"
                          >
                            <i className="fa fa-trash"></i>
                          </button>
                          <button
                            className="btn btn-success btn-sm"
                            onClick={() => {
                              setEditingUser(user);
                              setShowModal(true);
                            }}
                            title="Edit user"
                          >
                            <i className="fa fa-pen"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr>
                      <td colSpan="5" className="text-center text-muted py-4">
                        <i className="fa fa-inbox me-2"></i>
                        No users found. Click "Add New User" to get started.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* modal overlay */}
      {showModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingUser ? (
                    <>
                      <i className="fa fa-edit me-2"></i>Edit User
                    </>
                  ) : (
                    <>
                      <i className="fa fa-user-plus me-2"></i>Add User
                    </>
                  )}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <UserForm
                  initialData={editingUser}
                  onSuccess={() => fetchUsers()}
                  onClose={() => setShowModal(false)}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default User;
