import React, { useEffect, useState } from 'react';

const CodeBackground = ({ quantity }) => {
    const words = [
         " Array.push('Hello world') ",
         " world == true ? world : null ", 
         " Math.floor(Math.random() * words.length) ", 
         " setRandomWords(generateRandomWords()) ", 
         " @keyframes moveRight { 0% {transform: translateX(-100)}} "
    ];

    const generateRandomWords = () => {
        return Array.from({ length: quantity * 3 }, () => words[Math.floor(Math.random() * words.length)]);
    };

    const [randomWords, setRandomWords] = useState(generateRandomWords());

    useEffect(() => {
        const intervalId = setInterval(() => {
            setRandomWords(generateRandomWords());
        }, 500);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="absolute xl:mt-[-2rem]  w-full h-dvh overflow-hidden pointer-events-none">
            {randomWords.map((word, index) => (
                <div key={index}>
                    <div className="flex whitespace-nowrap animate-[moveRight_30s_ease_in]" key={index}>
                        <p className="text-white opacity-[.02] text-[8rem]
                                                    md:text-[10rem] 
                                                    lg:text-[8rem] 
                                                    xl:text-[10.5rem]">
                            {word}
                        </p>
                        <p className="text-white opacity-[.01] text-[8rem] 
                                                    md:text-[10rem] 
                                                    lg:text-[8rem] 
                                                    xl:text-[10.5rem]">
                            {word}
                        </p>
                    </div>
                    <div className="flex whitespace-nowrap animate-[moveLeftContinuous_30s_linear_infinite]" key={index + 1}>
                        <p className="text-white opacity-[.02] text-[8rem] animate-[pulseColor_0.8s_infinite]
                                                    md:text-[10rem] 
                                                    lg:text-[8rem] 
                                                    xl:text-[10.5rem]">
                            {word}
                        </p>
                        <p className="text-white opacity-[.01] text-[8rem]  animate-[pulseColor_0.8s_infinite]
                                                    md:text-[10rem] 
                                                    lg:text-[8rem] x
                                                    xl:text-[10.5rem]">
                            {word}
                        </p>
                    </div>

                </div>
            ))}
        </div>
    );
};

export default CodeBackground;