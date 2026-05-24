const References = (props) => {
    const references = [
        {
            name: 'Leo Kenney',
            title: 'Owner',
            institution: 'SBK Consulting',
        },
        {
            name: 'Andrew Knightly',
            title: 'Professor',
            institution: 'University of Maine',
        },
        {
            name: 'Michael DeVito',
            title: 'Philosopher, NFL Veteran',
            institution: 'Kansas City Chiefs, University of Maine',
        },
    ];
    return (
        <div className="flex flex-col gap-y-4 h-5/6 overflow-auto">
            {references.map((reference, n) => (
                <div className="flex flex-col gap-y-2 w-5/6 mx-auto border border-black rounded-xl mb-5 px-2">
                    <div className="flex justify-center gap-x-2" key={n}>
                        <div className="text-purple-800 font-bold">
                            {reference.name},
                        </div>
                        <div className="text-slate-900">{reference.title}</div>
                    </div>
                    <div className="font-thin text-center">
                        {reference.institution}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default References;
