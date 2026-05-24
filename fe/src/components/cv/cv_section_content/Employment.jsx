const Employment = (props) => {
    const jobs = [
        {
            title: 'Tater House Worker',
            employer: 'Various Potato Farms',
            duties: 'Managed rocks and taters, precious!',
        },
        {
            title: 'Rock Picker',
            employer: 'Various Farmers',
            duties: "Dug up big ol' boulders with meth addicts and various other geezers",
        },
        {
            title: 'Walmart Stockboy',
            employer: 'Walmart',
            duties: 'Zone blazed and stacked Cheerios',
        },
        {
            title: 'Deli Worker',
            employer: 'Shop n Save',
            duties: 'Cut cheese and Hormel ham for fat people, AND mopped the floor',
        },
        {
            title: 'ESL and Math Tutor',
            employer: 'Korean Family',
            duties: 'Taught Korean kids to speak perfect English like I do :)',
        },
        {
            title: 'Calculus I Grader',
            employer: 'University of Maine',
            duties: 'Graded HW, quizzes, and exams',
        },
        {
            title: 'Calculus II Grader',
            employer: 'University of Maine',
            duties: 'Graded HW, quizzes, and exams',
        },
        {
            title: 'Calculus III Grader',
            employer: 'University of Maine',
            duties: "Deciphered engineers' shit math and gave them F's",
        },
        {
            title: 'Abstract Mathematics Grader',
            employer: 'University of Maine',
            duties: "Read horribly-constructed proofs and gave lots of F's",
        },
        {
            title: 'Statistics Grader',
            employer: 'University of Maine',
            duties: "Gave 0's to people who thought negative probabilities were possible. Got hated on.",
        },
        {
            title: 'Physics Tutor',
            employer: 'University of Maine',
            duties: "Did a hot chick's HW for her",
        },
        {
            title: 'Statistics Tutor',
            employer: 'University of Maine',
            duties: 'Helped people crunch some delicious numbers',
        },
        {
            title: 'Computer Science Tutor',
            employer: 'University of Maine',
            duties: "Wrote people's python / Java code for them",
        },
        {
            title: 'Computer Engineering Tutor',
            employer: 'University of Maine',
            duties: "Wrote people's C code for them",
        },
        {
            title: 'Electrical Engineering Tutor',
            employer: 'University of Maine',
            duties: "Jotted down a bunch of j's and ignored the i's (and lost all my math friends)",
        },
        {
            title: 'Philosophy Tutor',
            employer: 'University of Maine',
            duties: "Helped a student write about David Hume's love of port and cheese. Best essay ever written.",
        },
        {
            title: 'Calculus I Graduate Teaching Assistant',
            employer: 'University of Maine',
            duties: 'Taught future engineers how to do basic-bitch math',
        },
        {
            title: 'Calculus II Graduate Teaching Assistant',
            employer: 'University of Maine',
            duties: 'Became a GOD of integration and infinite summation. Oh, and I guess I taught some kids some stuff',
        },
        {
            title: 'Electromagnetics Teaching Assistant',
            employer: 'University of Maine',
            duties: 'Taught tards how to do electromagnetics, an exercise in futility',
        },
        {
            title: 'Electrical Engineering Research Assistant',
            employer: 'LASST',
            duties: 'Wrote SAW / BAW device simulation code in MATLAB and did insane math that was NOT appreciated by my advisor (a mere engineer)',
        },
        {
            title: 'Founder, Manager, Chief Tutor, Engineer',
            employer: 'Eudaimonia',
            duties: 'Finding clients, collecting money, teaching kids, driving in all weather, managing tutors, firing smelly losers, writing code, fending off so-called venture capitalists (Hayward Ventures lulz, nice website bro), writing an insane business plan, BELIEVING in MYSELF, THINKING for MYSELF, living in a car like a champ',
        },
        {
            title: 'Founder, Investor',
            employer: 'Doppio Movimento',
            duties: "Investing in what's obvious: Bitcoin, NVDA, and TSLA",
        },
        {
            title: 'Co-founder, Engineer',
            employer: 'Camel Kiosk',
            duties: 'Programmed an EPSON thermal printer in one night in Swift and got cheesed out of my mind in the city of endless rain: Vancouver, B.C.',
        },
        {
            title: 'Founder, Engineer',
            employer: 'nrhgagnon.com',
            duties: 'Writing the frontend, backend, and infra for this website!',
        },
    ];
    return (
        <div className="flex flex-col gap-y-4 h-5/6 overflow-auto">
            {jobs.map((job, n) => (
                <div className="flex flex-col gap-y-2 w-5/6 mx-auto border border-black rounded-xl mb-5 px-2">
                    <div className="flex justify-center gap-x-2" key={n}>
                        <div className="text-purple-800 font-bold">
                            {job.title},
                        </div>
                        <div className="text-slate-900">{job.employer}</div>
                    </div>
                    <div className="font-thin text-center">
                        {/*{job.duties}*/}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Employment;
