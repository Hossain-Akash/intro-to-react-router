import React, { Suspense, useState } from 'react';
import { Link, Navigate } from 'react-router';
import UserDetail2 from '../UserDetail2/UserDetail2';

const User = ({ user }) => {
  const [showInfo, setShowInfo] = useState(false);
  const [visitHome, setVisitHome] = useState(false);
  const { id, name, phone, email } = user;

  const userPromise = fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  ).then((res) => res.json());

  const userStyle = {
    border: '2px solid red',
    padding: '10px',
    borderRadius: '10px',
    margin: '29px',
  };

  if (visitHome) {
    return <Navigate to="/"></Navigate>;
  }

  return (
    <div style={userStyle}>
      <h2>{name}</h2>
      <p>{phone}</p>
      <p>Email: {email}</p>
      <Link to={`/users/${id}`}>Show Details</Link>
      <button onClick={() => setShowInfo(!showInfo)}>
        {showInfo ? 'Hide' : 'Show'} Info
      </button>
      {showInfo && (
        <Suspense fallback={<h2>Loading...</h2>}>
          <UserDetail2 userPromise={userPromise}></UserDetail2>
        </Suspense>
      )}
      <button onClick={() => setVisitHome(true)}>Visit Home</button>
    </div>
  );
};

export default User;
