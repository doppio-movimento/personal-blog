const Education = (props) => {
    const sections = [
        {
            institution: 'University of Maine',
            degree: 'B.A.',
            discipline: 'Mathematics',
            graduated: 2017,
        },
        {
            institution: 'University of Maine',
            degree: 'B.S.',
            discipline: 'Computer Engineering',
            graduated: 'Dropped out to start business',
        },
        {
            institution: 'University of Maine',
            degree: 'B.S.',
            discipline: 'Electrical Engineering',
            graduated: 'Dropped out to start business',
        },
        {
            institution: 'University of Maine',
            degree: 'M.A.',
            discipline: 'Mathematics',
            graduated: 'Dropped out to start business',
        },
    ];
    return (
        <div className="flex flex-col h-5/6 overflow-auto">
            {sections.map((section, n) => (
                <div className="flex w-[90%] mx-auto mb-10" key={n}>
                    <div className="font-medium text-lg text-purple-800">
                        {section.institution},
                    </div>
                    <div className="ml-2 text-lg text-purple-500">
                        {section.degree},
                    </div>
                    <div className="ml-2 font-thin text-lg text-purple-500">
                        {section.discipline},
                    </div>
                    <div className="ml-2 font-thin text-lg">
                        {section.graduated}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Education;
