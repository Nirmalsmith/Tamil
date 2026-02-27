import React from 'react';
import UserProvider from './Task/UserContext';
import UserForm from './Task/UserForm';
import UserList from './Task/UserList';

function App() {
  return (
    <UserProvider>
      <div className="container mt-5">
        <h2 className="text-center mb-4">User Management System</h2>
        <UserForm />
        <UserList />
      </div>
    </UserProvider>
  );
}

export default App;