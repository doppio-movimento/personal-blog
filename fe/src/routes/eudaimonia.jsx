import { Outlet, useOutletContext } from 'react-router-dom';
import './eudaimonia.scss';

const Eudaimonia = (props) => {
    return (
        <div className="eudaimonia">
            <Outlet />
        </div>
    );
};

export default Eudaimonia;
