import { useLoaderData } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import config from '~/config';

export async function loader({ params }) {
    const photographs = await axios.get('/api/get_photographs').then((res) => {
        return res.data;
    });
    return { photographs };
}

const Photographs = (props) => {
    const { photographs } = useLoaderData();
    const [photoIndex, setPhotoIndex] = useState(null);

    return (
        <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1 mb-10">
                {photographs.map((photograph, n) => (
                    <div className="relative">
                        <img
                            key={n}
                            className="opacity-80 cursor-pointer hover:opacity-100"
                            src={`${config.apiUrl}/${photograph.imageUrl}`}
                            onClick={() => setPhotoIndex(n)}
                            alt={`Photograph ${n}`}
                        />
                        <div
                            className="absolute w-max h-max text-xs text-white font-thin p-1 opacity-75 top-2 right-2"
                            style={{ backgroundColor: photograph.color }}
                        >
                            {photograph.label}
                        </div>
                    </div>
                ))}
            </div>

            {photoIndex != null && (
                <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
                    <div className="relative">
                        <img
                            className="max-h-screen max-w-screen object-contain py-5"
                            src={`${config.apiUrl}/${photographs[photoIndex].imageUrl}`}
                            alt="Full size"
                            onClick={() => setPhotoIndex(null)}
                        />
                    </div>
                    <button
                        onClick={() => setPhotoIndex(null)}
                        className="absolute top-5 right-5 text-white text-xl font-bold bg-transparent border-none cursor-pointer"
                    >
                        X
                    </button>
                </div>
            )}
        </div>
    );
};

export default Photographs;
