import { useRef, useEffect } from 'react';
import axios from 'axios';
import { useLoaderData } from 'react-router-dom';
import BlogPostNav from './BlogPostNav';
import config from '~/config';

export async function loader({ params }) {
    const post = await axios
        .get(`api/get_blog_post/${params.blogPostId}`)
        .then((res) => {
            return res.data;
        });
    return { post };
}

const BlogPost = (props) => {
    const { post } = useLoaderData();
    const sectionRefs = useRef(new Array());
    const paragraphRefs = useRef(post.sections.map(() => ({ refs: [] })));

    useEffect(() => {
        axios
            .post('api/increment_views', { slug: post.slug })
            .then((res) => {});
    }, []);

    const formatViews = (views) => {
        if (views < 1000) {
            return views;
        }
        let exponent = Math.trunc(Math.log10(views));
        let metricPrefix;
        switch (exponent) {
            case 3:
            case 4:
            case 5:
                metricPrefix = 'K';
                break;
            case 6:
            case 7:
            case 8:
                metricPrefix = 'M';
                break;
            case 9:
            case 10:
            case 11:
                metricPrefix = 'B';
                break;
            default:
                break;
        }
        let leadingDigits =
            Math.round((views / Math.pow(10, exponent)) * 100) / 100;
        return `${leadingDigits}${metricPrefix}`;
    };

    return (
        <div className="relative">
            <div className="flex justify-between w-full mr-auto mb-5">
                <div className="text-lime-400 text-xl sm:text-4xl">
                    {post.title}
                </div>
                <div className="flex place-items-center text-lime-800 text-xs sm:text-sm mr-5 border border-lime-950 p-2">
                    {formatViews(post.views)} views
                </div>
            </div>
            <BlogPostNav
                sections={post.sections}
                sectionRefs={sectionRefs}
                paragraphRefs={paragraphRefs}
            />
            <div className="relative text-white text-base max-w-full mx-auto">
                {post.sections.map((section, n) => (
                    <div key={n}>
                        <div
                            ref={(element) =>
                                (sectionRefs.current[n] = element)
                            }
                            className="text-lime-500 mb-2 font-thin"
                        >
                            {`${section.header}`}
                        </div>
                        <div className="mb-6 font-thin">
                            {section.paragraphs.map((paragraph, k) => (
                                <p
                                    ref={(element) =>
                                        (paragraphRefs.current[n].refs[k] =
                                            element)
                                    }
                                    className="mb-4"
                                    key={k}
                                >
                                    {paragraph.text}
                                </p>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BlogPost;
