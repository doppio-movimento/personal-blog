import { NavLink } from 'react-router-dom';
import './tree.scss';

const Tree = (props) => {
    return (
        <div className="flex flex-grow items-center justify-center sm:w-40 text-sm sm:text-base">
            <NavLink to={props.url} style={{ textDecoration: 'none' }}>
                {({ isActive }) => (
                    <div
                        className={`cursor-pointer border-b border-transparent ${
                            isActive
                                ? 'tree-header-active'
                                : 'tree-header-inactive'
                        }`}
                    >
                        {props.header}
                    </div>
                )}
            </NavLink>
        </div>
    );
};

export default Tree;
