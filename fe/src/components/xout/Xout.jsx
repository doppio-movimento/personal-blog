import './xout.scss';
import { NavLink } from 'react-router-dom';

const Xout = (props) => {
    return (
        <NavLink to={'..'} style={{ textDecoration: 'none' }}>
            <div className="xout-symbol">X</div>
        </NavLink>
    );
};

export default Xout;
