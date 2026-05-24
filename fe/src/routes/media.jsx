import { Outlet } from 'react-router-dom';
import './media.scss';

const Media = (props) => {
    return (
        <div className="media">
            <Outlet />
        </div>
    );
};

export default Media;
