import React, { createContext, useState, useContext, useEffect } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem('my_users');
    return savedUsers ? JSON.parse(savedUsers) : [];
  });
  
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    localStorage.setItem('my_users', JSON.stringify(users));
  }, [users]);

  const addUser = (user) => {
    setUsers([...users, { ...user, id: Date.now() }]);
  };

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const updateUser = (id, updatedUser) => {
    setUsers(users.map((user) => (user.id === id ? { ...updatedUser, id } : user)));
    setEditingUser(null);
  };

  return (
    <UserContext.Provider value={{ users, addUser, deleteUser, updateUser, editingUser, setEditingUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => useContext(UserContext);
export default UserProvider;