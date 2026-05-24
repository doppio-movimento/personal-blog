const BlogPostNav = (props) => {
    return (
        <div className="mb-5 sm:mb-0 sm:float-left relative z-20 border border-neutral-800 rounded-2xl max-w-max p-2.5 px-5 pt-2.5 mr-5">
            {props.sections.map((section, n) => (
                <div key={n}>
                    <div
                        className="text-neutral-400 opacity-100 cursor-pointer text-sm font-thin hover:opacity-50"
                        onClick={() =>
                            props.sectionRefs.current[n].scrollIntoView({
                                behavior: 'smooth',
                            })
                        }
                    >
                        &#167; {section.number} {section.header}
                    </div>
                    {section.paragraphs.map((paragraph, k) => (
                        <p
                            className="ml-6 text-neutral-700 opacity-100 text-sm cursor-pointer hover:opacity-50 font-thin"
                            onClick={() =>
                                props.paragraphRefs.current[n].refs[
                                    k
                                ].scrollIntoView({
                                    behavior: 'smooth',
                                })
                            }
                            key={k}
                        >
                            Paragraph {section.number}.{paragraph.number}
                        </p>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default BlogPostNav;
