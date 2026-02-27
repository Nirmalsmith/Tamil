import React, { useState, useEffect } from 'react';
import { useUsers } from './UserContext';

const UserForm = () => {
  const { addUser, editingUser, updateUser } = useUsers();
  const [formData, setFormData] = useState({ name: '', age: '', email: '' });

  useEffect(() => {
    if (editingUser) setFormData(editingUser);
    else setFormData({ name: '', age: '', email: '' });
  }, [editingUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingUser) updateUser(editingUser.id, formData);
    else addUser(formData);
    setFormData({ name: '', age: '', email: '' });
  };

  return (
    <div className="card p-3 mb-3 shadow-sm">
      <form onSubmit={handleSubmit} className="row g-2">
        <div className="col-md-4">
          <input className="form-control" type="text" placeholder="Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
        </div>
        <div className="col-md-2">
          <input className="form-control" type="number" placeholder="Age" value={formData.age} onChange={(e) => setFormData({...formData, age: e.target.value})} required />
        </div>
        <div className="col-md-4">
          <input className="form-control" type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
        </div>
        <div className="col-md-2">
          <button className="btn btn-primary w-100" type="submit">{editingUser ? 'Update' : 'Add'}</button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;