import React, { useEffect, useRef } from 'react'
import { experienceData } from '../utils/experienceData'
import TimelineItem from './timeline/TimelineItem'

const Experience = () => {
    const timelineRef = useRef(null);

    useEffect(() => {
        if (!timelineRef.current) return;

        const items = timelineRef.current.querySelectorAll('.animate-timeline');

        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('opacity-100');
                    entry.target.classList.remove('opacity-0');
                    observer.unobserve(entry.target);
                }
                });
            },
            {
                threshold: 0.2,
                rootMargin: '0px 0px -80px 0px'
            }
        );

        items.forEach(el => {
            el.classList.add('opacity-0');
            observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <section className="relative flex flex-col items-center w-full my-5" id="experience">
            <div className="mt-8 w-full flex justify-center">
                <div className="relative w-5/6 bg-background rounded p-5 xl:p-10">
                    
                    {/* Header */}
                    <div className="bg-secondary p-5 text-center mb-10 rounded">
                        <p className="text-primary font-bold text-2xl xl:text-3xl">
                            🧵 Experience
                        </p>
                    </div>

                    {/* Timeline */}
                    <div ref={timelineRef} className="relative mx-auto">
                        
                        {/* Línea central solo desktop */}
                        <div className="absolute left-1/2 top-0 h-full w-1 bg-gray-600 -translate-x-1/2 hidden xl:block" />


                        <div className="space-y-12">
                            {experienceData.map((item, index) => (
                                <TimelineItem
                                    key={item.id}
                                    item={item}
                                    index={index}
                                />
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};


export default Experience