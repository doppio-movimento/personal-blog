import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './corner.scss';

const Corner = (props) => {
    const [isAnimating, setIsAnimating] = useState(false);

    return (
        <div
            onMouseEnter={() => setIsAnimating(true)}
            onMouseLeave={() => setIsAnimating(false)}
            className="h-1/2 sm:h-full relative flex items-center justify-center w-full sm:w-1/5 sm:w-[16%] bg-gradient-to-r from-[#1e1e1e] to-[#000000]"
            style={{ animationPlayState: isAnimating ? 'running' : 'paused' }}
        >
            <NavLink to={'about-me'} style={{ textDecoration: 'none' }}>
                {({ isActive }) => (
                    <div
                        className={
                            'text-center sm:absolute text-white sm:left-1/2 sm:top-1/2 sm:transform sm:-translate-x-1/2 sm:-translate-y-1/2 text-[16px] font-thin cursor-pointer max-w-max font-serif whitespace-nowrap'
                        }
                    >
                        Nolan R. H. Gagnon
                    </div>
                )}
            </NavLink>
        </div>
    );
};

export default Corner;
