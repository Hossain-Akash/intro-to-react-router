import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const PostDetail = () => {
  const post = useLoaderData();
  const { title, body } = post;
  const navigate = useNavigate();
  return (
    <div>
      <h2>{title}</h2>
      <p>{body}</p>
      <button onClick={() => navigate(-1)}>Go back</button>
    </div>
  );
};

export default PostDetail;
