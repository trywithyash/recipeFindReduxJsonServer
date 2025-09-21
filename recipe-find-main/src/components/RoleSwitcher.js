import React from 'react';
import { useDispatch } from 'react-redux';
import { setRole } from '../redux/userSlice';

function RoleSwitcher() {
  const dispatch = useDispatch();

  return (
    <div className="d-flex justify-content-center my-3">
      <button className="btn btn-outline-success mx-2" onClick={() => dispatch(setRole('user'))}>View User's Side</button>
    </div>
  );
}

export default RoleSwitcher;