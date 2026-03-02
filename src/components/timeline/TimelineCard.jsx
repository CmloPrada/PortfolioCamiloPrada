const TimelineCard = ({ item, align }) => (
    <div
        className={`
            p-6 rounded-lg bg-neutral-600 animate-timeline text-sm md:text-md
            ${align === 'right' ? 'xl:text-right' : ''}
        `}
    >
        <h3 className="text-xl font-semibold text-primary">
            {item.role}
        </h3>
        <p className="text-sm text-gray-300">{item.company}</p>
        <div className="my-1 text-white">
            <p> Status : 
                {item.status == "active" ? 
                    <span className="text-green-400 font-semibold"> Active </span> : 
                    <span  className="text-red-400 font-semibold"> Finished </span>
                }  
            </p>
        </div>
        <p className="mt-2 text-gray-200">{item.description}</p>
        <span className="text-sm text-gray-400 mt-2 block">
            {item.period}
        </span>
    </div>
);

export default TimelineCard
