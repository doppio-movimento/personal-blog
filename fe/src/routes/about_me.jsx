import { Link, useOutletContext } from 'react-router-dom';
import { useState, useEffect } from 'react';
import CVSection from '~/components/cv/CVSection';
import CVSubjectImage from '~/components/cv/CVSubjectImage';
import Personal from '~/components/cv/cv_section_content/Personal';
import Education from '~/components/cv/cv_section_content/Education';
import FavoriteMusic from '~/components/cv/cv_section_content/FavoriteMusic';
import Inspiration from '~/components/cv/cv_section_content/Inspiration';
import Employment from '~/components/cv/cv_section_content/Employment';
import Accolades from '~/components/cv/cv_section_content/Accolades';
import References from '~/components/cv/cv_section_content/References';
import './about_me.scss';

const AboutMe = (props) => {
    const [selection, setSelection] = useState(null);

    const sections = [
        { x: '50%', y: '0px', header: 'Personal', content: <Personal /> },
        {
            x: '167.5px',
            y: '100px',
            header: 'Education',
            content: <Education />,
        },
        {
            x: '67.5px',
            y: '45%',
            header: 'Favorite Music',
            content: <FavoriteMusic />,
        },
        {
            x: '167.5px',
            y: '430px',
            header: 'Inspiration',
            content: <Inspiration />,
        },
        { x: '90%', y: '100px', header: 'Employment', content: <Employment /> },
        {
            x: '94.5%',
            y: '45%',
            header: 'Accolades',
            content: <Accolades />,
        },
        { x: '90%', y: '430px', header: 'References', content: <References /> },
    ];

    return (
        <div className="about-me">
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 max-w-max z-10"></div>
            <CVSubjectImage highlighted={selection === null} />
            {sections.map((section, n) => (
                <CVSection
                    content={section.content}
                    initialX={section.x}
                    initialY={section.y}
                    header={section.header}
                    selected={selection === n}
                    index={n}
                    setSelection={setSelection}
                    key={n}
                />
            ))}
        </div>
    );
};

export default AboutMe;
