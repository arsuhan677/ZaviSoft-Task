// import { fetchAllPosts } from '@/redux/features/postSlice';
// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';

// const PostList = () => {
//   const dispatch = useDispatch();
//   const { items, loading, error } = useSelector((state) => state.posts);

//   useEffect(() => {
//     dispatch(fetchAllPosts());
//   }, [dispatch]);

//   if (loading) return <h2>Loading all posts...</h2>;
//   if (error) return <h2>{error}</h2>;

//   return (
//     <div style={{ padding: '20px' }}>
//       <h1>All Posts ({items.length})</h1>
//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
//         {items.map((post) => (
//           <div key={post.id} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '5px' }}>
//             <h3 style={{ color: 'blue' }}>{post.title.substring(0, 20)}...</h3>
//             <p>{post.body.substring(0, 50)}...</p>
//             <small>Post ID: {post.id}</small>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default PostList;