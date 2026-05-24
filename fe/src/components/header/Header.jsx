import Corner from './corner/Corner';
import Banner from './banner/Banner';
import Nav from '~/components/nav/Nav';

const trees = [
    {
        header: 'Thoughts',
        url: 'thoughts',
    },
    {
        header: 'Images',
        url: 'images',
    },
    {
        header: 'Travels',
        url: 'travels',
    },
];

const Header = (props) => {
    return (
        <div className="flex m-5 sm:mx-16">
            <img
                className="h-20 w-20 sm:h-32 sm:w-32"
                src={'/icon.svg'}
                alt="icon"
            />
            <Nav trees={trees} />
        </div>
    );
};

export default Header;
