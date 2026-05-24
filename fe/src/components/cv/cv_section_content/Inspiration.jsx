const Inspiration = (props) => {
    const people = [
        {
            name: 'Alexander Scriabin',
            profession: 'Russian Composer',
        },
        {
            name: 'Pierre Simon Laplace',
            profession: 'French Mathematician',
        },
        {
            name: 'Evariste Galois',
            profession: 'French Mathematician',
        },
        {
            name: 'Travis Kalanick',
            profession: 'American Entrepreneur',
        },
    ];

    return (
        <div className="flex flex-col gap-y-4 h-5/6 overflow-auto">
            {people.map((person, n) => (
                <div className="flex flex-col gap-y-2 w-5/6 mx-auto border border-black rounded-xl mb-5 px-2">
                    <div className="flex justify-center gap-x-2" key={n}>
                        <div className="text-purple-800 font-bold">
                            {person.name},
                        </div>
                        <div className="text-slate-900">
                            {person.profession}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Inspiration;
