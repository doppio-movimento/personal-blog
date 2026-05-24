const FavoriteMusic = (props) => {
    const music = [
        {
            title: 'Piano Concerto No. 2 in G minor, Op. 16',
            composer: 'Sergei Prokofiev',
        },
        {
            title: 'Mass in B minor',
            composer: 'J.S. Bach',
        },
        {
            title: 'Piano Concerto Op. 42',
            composer: 'Arnold Schoenberg',
        },
        {
            title: 'Piano Sonata No. 4 in F-sharp minor, Op. 30',
            composer: 'Alexander Scriabin',
        },
    ];

    return (
        <div className="flex flex-col gap-y-4 h-5/6 overflow-auto">
            {music.map((music, n) => (
                <div className="flex flex-col gap-y-2 w-5/6 mx-auto border border-black rounded-xl mb-5 px-2">
                    <div className="flex justify-center gap-x-2" key={n}>
                        <div className="text-purple-800 font-bold">
                            {music.title},
                        </div>
                        <div className="text-slate-900">{music.composer}</div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default FavoriteMusic;
