'use client'
import React, { use } from 'react';

const Posts = ({postPromise}) => {
    const posts = use(postPromise)
    return (
        <div>
            <h2 className="text-4xl">Posts: {posts.length}</h2>
        </div>
    );
};

export default Posts;