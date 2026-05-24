import { NavLink } from 'react-router-dom';
import './banner.scss';

const Banner = (props) => {
    return (
        <div className="relative overflow-hidden w-full">
            <NavLink to={''}>
                <img
                    className="banner-image banner-slide-in"
                    src={props.imageURL}
                    alt="banner"
                    key={props.imageURL}
                />
            </NavLink>
        </div>
    );
};

export default Banner;
