import './cv_subject_image.scss';

const CVSubjectImage = (props) => {
    return (
        <div className="absolute w-[400px] bottom-0 left-1/2 transform -translate-x-1/2 max-w-max">
            <img
                className={`drop-shadow-md ${
                    props.highlighted
                        ? 'subject-image-brighten'
                        : 'subject-image-darken'
                }`}
                style={{ maxWidth: '100%', filter: 'saturate(0.5)' }}
                src={'/assets/flowers_redon.png'}
                alt="nolan gagnon"
            />
        </div>
    );
};

export default CVSubjectImage;
