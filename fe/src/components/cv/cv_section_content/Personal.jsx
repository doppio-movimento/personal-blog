const Personal = (props) => {
    const sections = [
        { title: 'Interests', data: 'Logic, Music, Aesthetics' },
        { title: 'Innate Talents', data: 'Programming' },
        { title: 'Favorite food', data: '삼겹살' },
        { title: 'Favorite destination', data: 'Zermatt, Switzerland' },
        { title: 'Zodiac', data: 'Leo' },
        { title: 'Religion', data: 'Mysticism' },
        { title: 'Website', data: 'www.nrhgagnon.com' },
    ];

    return (
        <div className="flex flex-col h-5/6 overflow-auto">
            {sections.map((section, n) => (
                <div className="flex w-[55%] my-2 mx-auto" key={n}>
                    <div className="font-bold text-lg text-purple-500">
                        {section.title}:
                    </div>
                    <div className="font-thin text-lg ml-2">{section.data}</div>
                </div>
            ))}
        </div>
    );
};

export default Personal;
