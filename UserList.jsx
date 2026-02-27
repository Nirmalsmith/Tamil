import React from 'react';
import { useUsers } from './UserContext';

const UserList = () => {
  const { users, deleteUser, setEditingUser } = useUsers();

  return (
    <div className="table-responsive">
      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>Name</th><th>Age</th><th>Email</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td><td>{user.age}</td><td>{user.email}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => setEditingUser(user)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => deleteUser(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;