import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getSetting } from '../components/utils/getSetting';
import AdSlot from '../components/AdSlot';
import BlogList from '../components/BlogList';

const SinglePost: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [post, setPost] = useState<any>(null);
    const [relatedPosts, setRelatedPosts] = useState<any[]>([]);

    useEffect(() => {
        const fetchPost = async () => {
            const response = await fetch(`/wp-json/wp/v2/posts/${id}`);
            const data = await response.json();
            setPost(data);
        };

        const fetchRelatedPosts = async () => {
            const response = await fetch(`/wp-json/wp/v2/posts?categories=${post?.categories[0]}&per_page=3`);
            const data = await response.json();
            setRelatedPosts(data);
        };

        fetchPost();
    }, [id]);

    useEffect(() => {
        if (post) {
            fetchRelatedPosts();
        }
    }, [post]);

    if (!post) {
        return <div>Loading...</div>;
    }

    return (
        <div className="single-post">
            <h1>{post.title.rendered}</h1>
            <div dangerouslySetInnerHTML={{ __html: post.content.rendered }} />
            <AdSlot adId="ad_post_middle" />
            <h2>Related Posts</h2>
            <BlogList posts={relatedPosts} />
            <AdSlot adId="ad_post_end" />
        </div>
    );
};

export default SinglePost;