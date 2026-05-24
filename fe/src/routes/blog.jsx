import { NavLink } from 'react-router-dom';
import { useLoaderData } from 'react-router-dom';
import axios from 'axios';
import BlogItem from '~/components/blog/BlogItem';
import './blog.scss';

export async function loader({ params }) {
    const previews = await axios.get('/api/get_blog_previews').then((res) => {
        return res.data;
    });
    return { previews };
}

const Blog = (props) => {
    const { previews } = useLoaderData();
    return (
        <div className="flex flex-col gap-y-1">
            {previews.map((preview, n) => (
                <BlogItem
                    slug={preview.slug}
                    thumbnailUrl={preview.thumbnailUrl}
                    title={preview.title}
                    timeCreated={preview.timeCreated}
                    key={n}
                />
            ))}
        </div>
    );
};

export default Blog;
