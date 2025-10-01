import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, logout } from '../features/auth/authSlice';

export default function Login() {
  const dispatch = useDispatch();
  const { user, token, loading, error } = useSelector((s) => s.auth);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onLogin = (e) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  };

  return (
    <div style={{ width: 320 }}>
      <h3>Login</h3>
      {user ? (
        <div>
          <p>Вошёл: {user.email ?? JSON.stringify(user)}</p>
          <p>token: {token ?? '—'}</p>
          <button onClick={() => dispatch(logout())}>Logout</button>
        </div>
      ) : (
        <form onSubmit={onLogin}>
          <input required placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
          <input required type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
          <button type="submit" disabled={loading}>{loading ? 'Loading...' : 'Login'}</button>
          {error && <div style={{ color: 'red' }}>{typeof error === 'string' ? error : JSON.stringify(error)}</div>}
        </form>
      )}
    </div>
  );
}