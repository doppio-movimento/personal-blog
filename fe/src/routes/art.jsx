import { useLoaderData } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import config from '~/config';

export async function loader({ params }) {
    const art = await axios.get('/api/get_art').then((res) => {
        return res.data;
    });
    return { art };
}

const Art = (props) => {
    const { art } = useLoaderData();
    const [artIndex, setArtIndex] = useState(null);

    return (
        <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1 mb-10">
                {art.map((artwork, n) => (
                    <img
                        key={n}
                        className="rounded-xl opacity-80 cursor-pointer hover:opacity-100"
                        src={`${config.apiUrl}/${artwork.imageUrl}`}
                        onClick={() => setArtIndex(n)} // Set the selected artwork when clicked
                        alt={`Artwork ${n}`}
                    />
                ))}
            </div>

            {artIndex != null && (
                <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
                    <div className="relative">
                        <img
                            className="max-h-screen max-w-screen object-contain rounded-xl"
                            src={`${config.apiUrl}/${art[artIndex].imageUrl}`}
                            alt="Full size"
                            onClick={() => setArtIndex(null)} // Close the image when clicked
                        />
                    </div>
                    <button
                        onClick={() => setArtIndex(null)} // Close the modal when "X" is clicked
                        className="absolute top-5 right-5 text-white text-xl font-bold bg-transparent border-none cursor-pointer"
                    >
                        X
                    </button>
                </div>
            )}
        </div>
    );
};

export default Art;
