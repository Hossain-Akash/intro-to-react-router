import React, { use } from 'react';

const UserDetail2 = ({ userPromise }) => {
  const user = use(userPromise);

  const { name, username } = user;
  return (
    <div>
      <h3>{name}</h3>
      <p>Username: {username}</p>
    </div>
  );
};

export default UserDetail2;
