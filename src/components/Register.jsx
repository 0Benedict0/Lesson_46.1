import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../features/auth/authSlice';

export default function Register() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((s) => s.auth);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    dispatch(registerUser({ email, password }));
  };

  return (
    <form onSubmit={onSubmit} style={{ width: 320 }}>
      <h3>Register</h3>
      <input required placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input required type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button type="submit" disabled={loading}>{loading ? 'Loading...' : 'Register'}</button>
      {error && <div style={{ color: 'red' }}>{typeof error === 'string' ? error : JSON.stringify(error)}</div>}
    </form>
  );
}