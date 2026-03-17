import React, { useEffect, useState } from 'react';
import { getSetting } from './utils/getSetting';

const BlogList: React.FC = () => {
    const [posts, setPosts] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const blogCategoryFilter = getSetting('blog_category_filter', 'all');

    useEffect(() => {
        const fetchPosts = async () => {
            const categoryFilter = blogCategoryFilter !== 'all' ? `&categories=${blogCategoryFilter}` : '';
            const response = await fetch(`/wp-json/wp/v2/posts?per_page=5${categoryFilter}`);
            const data = await response.json();
            setPosts(data);
            setLoading(false);
        };

        fetchPosts();
    }, [blogCategoryFilter]);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="blog-list">
            {posts.map(post => (
                <div key={post.id} className="blog-post">
                    <h2>{post.title.rendered}</h2>
                    {post.featured_media && (
                        <img src={post._embedded['wp:featuredmedia'][0].source_url} alt={post.title.rendered} />
                    )}
                    <p>{post.excerpt.rendered}</p>
                    <a href={post.link}>Read More</a>
                </div>
            ))}
        </div>
    );
};

export default BlogList;