import './index.css';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import Root, { loader as rootLoader } from '~/routes/root';
import AboutMe from '~/routes/about_me';
import Blog, { loader as blogLoader } from '~/routes/blog';
import Photographs, { loader as photographLoader } from '~/routes/photographs';
import Travels from '~/routes/travels';
import BlogPost, {
    loader as blogPostLoader,
} from '~/components/blog_post/BlogPost';

const router = createBrowserRouter([
    {
        path: '/',
        element: <Root />,
        errorElement: <div>Error Page</div>,
        children: [
            {
                path: '',
                element: (
                    <div className="text-white w-full h-full flex justify-center place-items-center">
                        W.I.P.
                    </div>
                ),
                loader: rootLoader,
            },
            {
                path: 'about-me',
                element: <AboutMe />,
            },
            {
                path: 'images',
                element: <Photographs />,
                loader: photographLoader,
            },
            {
                path: 'thoughts',
                element: <Blog />,
                loader: blogLoader,
            },
            {
                path: 'thoughts/:blogPostId',
                element: <BlogPost />,
                loader: blogPostLoader,
            },
            {
                path: 'travels',
                element: <Travels />,
            },
        ],
    },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
    <RouterProvider router={router} />,
);
