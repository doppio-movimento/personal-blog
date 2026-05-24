const Accolades = (props) => {
    const accolades = [
        {
            title: 'Department of Computer Science Award',
            year: 2011,
            reason: 'Did the work of 6 people and singlehandedly won the COS 125 video game programming competition at UMaine. My worthless groupmates also won the award. Fuckers. Each of them owes me $20.',
        },
        {
            title: 'Matthew and Ramona Highlands Mathematics Scholarship',
            year: 2012,
            reason: "I was the top student in Calculus III. Didn't have to take the final exam. The grader complained about how painstakingly I did my homework, but the prof told him to get fucked. Thanks, prof!",
        },
        {
            title: 'Matthew and Ramona Highlands Mathematics Scholarship',
            year: 2013,
            reason: 'Got admitted to Real Analysis without having to take the prerequisite. Destroyed the other students who had taken the prerequisite lulz. Took some other math courses.',
        },
        {
            title: 'Mary L. Hoyt Mathematics Fund',
            year: 2013,
            reason: '',
        },
        {
            title: 'Matthew and Ramona Highlands Mathematics Scholarship',
            year: 2014,
            reason: 'Totally destroyed the competition in undergraduate Abstract Algebra and was admitted to Graduate Abstract Algebra II. Yut, we read Dummit and Foote. Insane math.',
        },
        {
            title: 'Joseph A. and Mary A. Donovan Scholarship',
            year: 2014,
            reason: '',
        },
        {
            title: 'Stewart Scholarship for Mathematics',
            year: 2015,
            reason: '',
        },
        {
            title: 'George and Helen Weston Scholarship',
            year: 2017,
            reason: 'I wrote a stupid ChatGPT-quality essay asking for money and got it',
        },
        {
            title: 'SOA Exam P Pass',
            year: 2014,
            reason: 'Cuz insurance math is for babies',
        },
        {
            title: 'SOA Exam FM Pass',
            year: 2018,
            reason: 'This exam is pretty easy.',
        },
        {
            title: 'Highest score on DSP (digital signal processing) Exam I',
            year: 2018,
            reason: "DSP isn't hard if you are a mathematician",
        },
        {
            title: 'Best RGB Controller',
            year: 2017,
            reason: "Wrote insane C code to control an RGB LED strip using some ST Microelectronics board. My code worked flawlessly. Everyone else's lights flickered, and they could only control one light. LOL. I failed several labs in order to work ONLY on this code. Success requires focus, baby.",
        },
        {
            title: 'Linux Exam Bonus Question Solution',
            year: 2017,
            reason: "Saw there was a difficult bonus question on the Linux exam. Basically did only that question and solved it. Didn't care about the rest of the exam.",
        },
    ];

    return (
        <div className="flex flex-col gap-y-4 h-5/6 overflow-auto">
            {accolades.map((accolade, n) => (
                <div className="flex flex-col gap-y-2 w-5/6 mx-auto border border-black mb-5 px-2">
                    <div className="flex justify-center gap-x-2" key={n}>
                        <div className="text-purple-800 font-bold">
                            {accolade.title},
                        </div>
                        <div className="text-slate-900">{accolade.year}</div>
                    </div>
                    <div className="font-thin text-center">
                        {/*{accolade.reason}*/}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Accolades;
