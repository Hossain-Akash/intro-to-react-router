import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const UserDetails = () => {
  const user = useLoaderData();
  let { userId } = useParams();

  // let params = useParams();
  // console.log(params.userId);
  const { name, website } = user;

  return (
    <div>
      <h2>User Details Here of Id: {userId}</h2>
      <h4>{name}</h4>
      <p>Website: {website}</p>
    </div>
  );
};

export default UserDetails;
