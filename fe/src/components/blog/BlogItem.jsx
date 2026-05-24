import { NavLink } from 'react-router-dom';

const BlogItem = (props) => {
    return (
        <NavLink
            to={props.slug}
            style={{ textDecoration: 'none', color: 'white' }}
            className="mb-3"
        >
            <div className="flex gap-2 rounded h-16 items-center cursor-pointer border border-lime-500 hover:border-lime-200">
                <div className="w-3/5 text-neutral-300 font-thin text-xs sm:text-base ml-5">
                    {props.title}
                </div>
                <div className="text-black ml-auto text-xs sm:text-base mr-2 sm:mr-10">
                    {props.timeCreated}
                </div>
            </div>
        </NavLink>
    );
};

export default BlogItem;
