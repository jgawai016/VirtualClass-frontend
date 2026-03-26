import { useEffect, useState } from "react";
import axios from "axios";
import "../../style/AdminUserList.css";

const AdminUserList = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [filterId, setFilterId] = useState("");
  const [filterType, setFilterType] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:8080/api/userList", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(response.data);
    } catch (err) {
      setError("Failed to load users");
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:8080/api/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(users.filter((u) => u.id !== id));
      alert("User deleted successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to delete user");
    }
  };

  const handleUpdate = async (id, newType) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:8080/api/users/${id}`,
        { user_type: newType },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUsers(
        users.map((u) =>
          u.id === id ? { ...u, user_type: newType } : u
        )
      );
      alert("User updated successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to update user");
    }
  };

  // Apply filters
  const filteredUsers = users.filter((user) => {
    const matchesId =
      !filterId || user.id.toString().includes(filterId.trim());
    const matchesType =
      !filterType || user.user_type?.toLowerCase() === filterType.toLowerCase();
    return matchesId && matchesType;
  });

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h2>👥 User Management</h2>
        <p className="sub-text">Filter, update, or delete users</p>
      </div>

      {error && <p className="error">{error}</p>}

      {/* Filter Bar */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="Filter by ID"
          value={filterId}
          onChange={(e) => setFilterId(e.target.value)}
        />
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="admin">Admin</option>
          <option value="teacher">Teacher</option>
          <option value="student">Student</option>
        </select>
      </div>

      <div className="table-wrapper">
        <table className="user-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>User Type</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.username}</td>
                  <td>
                    <span
                      className={`badge ${
                        user.user_type?.toLowerCase() || "default"
                      }`}
                    >
                      {user.user_type || "N/A"}
                    </span>
                  </td>
                  <td className="actions">
                    <select
                      onChange={(e) => handleUpdate(user.id, e.target.value)}
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Change Role
                      </option>
                      <option value="admin">Admin</option>
                      <option value="teacher">Teacher</option>
                      <option value="student">Student</option>
                    </select>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(user.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="no-users">
                  No Users Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUserList;
