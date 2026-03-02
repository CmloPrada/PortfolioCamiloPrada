import TimelineCard from "./TimelineCard";

const TimelineItem = ({ item, index }) => {
    const isLeft = index % 2 === 0;

    return (
        <div className="relative flex flex-col xl:flex-row items-start xl:items-center xl:justify-between">
        
            <div className="w-full xl:hidden">
                <TimelineCard item={item} />
            </div>

            {/* Columna izquierda (solo xl) */}
            <div className="hidden xl:block xl:w-5/12">
                {isLeft && <TimelineCard item={item} align="right" />}
            </div>

            {/* Punto central (solo xl) */}
            <div className="hidden xl:flex items-center justify-center w-10 h-10 rounded-full bg-primary border-4 border-background z-10">
                <span className="w-3 h-3 bg-white rounded-full" />
            </div>

            {/* Columna derecha */}
            <div className="hidden xl:block xl:w-5/12">
                {!isLeft && <TimelineCard item={item} />}
            </div>
        </div>
    );
};

export default TimelineItem
