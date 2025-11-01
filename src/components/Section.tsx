import type React from "react";

interface SectionProps {
    title: string;
    children: React.ReactNode;
    // many data type in this ReactNode type for children

}


function Section({title,children}: SectionProps){
    return (
            <section className='p-5'>
                <h2 className='mb-5'>{title}</h2>
                {children}
                {/* //anything wrap in/you can pass anything in children */}
            </section>
    )
}

export default Section;
