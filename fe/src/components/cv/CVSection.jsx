import { useState, useRef } from 'react';
import FunctionalXout from '~/components/xout/FunctionalXout';
import './cv_section.scss';

const CVSection = (props) => {
    const [displayed, setDisplayed] = useState(false);
    const [isShrinking, setIsShrinking] = useState(false);
    const isFirstRender = useRef(true);

    const sectionStyle = {
        left: props.initialX,
        top: props.initialY,
        '--xStart': `${props.initialX}`,
        '--yStart': `${props.initialY}`,
    };

    const handleAnimationEnd = () => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
        } else {
            if (displayed) {
                setDisplayed(false);
                setIsShrinking(false);
            } else {
                setDisplayed(true);
            }
        }
    };

    const handleAnimationStart = () => {
        if (!isFirstRender.current) {
            if (displayed) {
                setIsShrinking(true);
            }
        }
    };

    return (
        <div
            className={`${
                props.selected
                    ? 'cv-section-displayed'
                    : 'flex items-center justify-center cv-section-benched'
            } ${displayed ? 'cv-section-tall' : ''} cv-section`}
            style={sectionStyle}
            onClick={() => props.setSelection(props.index)}
            onAnimationEnd={handleAnimationEnd}
            onAnimationStart={handleAnimationStart}
        >
            <div
                className={`max-w-max mx-auto ${
                    props.selected ? 'my-2 text-xl' : 'text-xs'
                }`}
            >
                {props.header}
            </div>
            {displayed && !isShrinking && (
                <>
                    <FunctionalXout
                        onClick={() => props.setSelection(null)}
                        size={30}
                        color={'rgb(0,0,0)'}
                    />
                    {props.content}
                </>
            )}
        </div>
    );
};

export default CVSection;
