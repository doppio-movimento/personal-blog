import './functional_xout.scss';

const FunctionalXout = (props) => {
    const handleClose = (e) => {
        e.stopPropagation(); // crucial
        props.onClick();
    };

    return (
        <div
            className="functional-xout"
            style={{ fontSize: `${props.size}px`, color: props.color }}
            onClick={handleClose}
        >
            X
        </div>
    );
};

export default FunctionalXout;
