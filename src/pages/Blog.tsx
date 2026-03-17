import React, { useEffect, useState } from 'react';
import BlogList from '../components/BlogList';
import { getSetting } from '../components/utils/getSetting';

const Blog: React.FC = () => {
    const [posts, setPosts] = useState([]);
    const blogCategoryFilter = getSetting('blog_category_filter', 'All Categories');

    useEffect(() => {
        const fetchPosts = async () => {
            const categoryFilter = blogCategoryFilter !== 'All Categories' ? `&categories=${blogCategoryFilter}` : '';
            const response = await fetch(`/wp-json/wp/v2/posts?per_page=5${categoryFilter}`);
            const data = await response.json();
            setPosts(data);
        };

        fetchPosts();
    }, [blogCategoryFilter]);

    return (
        <div className="blog-page">
            <h1>Blog</h1>
            <BlogList posts={posts} />
            <a href={getSetting('blog_page_link', '/blog')} className="view-all-button">
                {getSetting('blog_view_all_text', 'View All Blog')}
            </a>
        </div>
    );
};

export default Blog;