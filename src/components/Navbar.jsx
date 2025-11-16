import React from "react";

export default function Navbar() {
    const handleLinkClick = (url) => {
        window.open(url, '_blank');
    };

    return (
        <header className="w-full px-4 md:px-8 lg:px-14 py-4 md:py-6 lg:py-8">
            {/* Mobile Layout - Single Column */}
            <div className="flex flex-col gap-4 md:hidden">
                {/* Item 1 */}
                <div 
                    className="text-center cursor-pointer"
                    onClick={() => handleLinkClick("https://tympanus.net/codrops/2025/04/28/animating-in-frames-repeating-image-transition/")}
                >
                    repeating image transition
                </div>

                {/* Item 2 */}
                <div className="text-center flex gap-1 cursor-pointer justify-center">
                    {[
                        { text: "more info", url: "https://tympanus.net/codrops/2025/04/28/animating-in-frames-repeating-image-transition/" },
                        { text: ",", url: null },
                        { text: "code", url: "https://github.com/codrops/" },
                        { text: ",", url: null },
                        { text: "all demos", url: "https://tympanus.net/codrops/hub/" }
                    ].map((item, index) => (
                        item.text === "," ? (
                            <span key={index}>,</span>
                        ) : (
                            <span 
                                key={index} 
                                className="group inline-block"
                                onClick={() => item.url && handleLinkClick(item.url)}
                            >
                                {item.text}
                                <span className="block h-[1.5px] bg-black scale-x-0 
                                    group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                            </span>
                        )
                    ))}
                </div>

                {/* Item 3 */}
                <div className="text-center flex gap-1 cursor-pointer justify-center">
                    {[
                        { text: "page-transition", url: "https://tympanus.net/codrops/hub/tag/page-transition/" },
                        { text: ",", url: null },
                        { text: "repetition", url: "https://tympanus.net/codrops/hub/tag/repetition/" },
                        { text: ",", url: null },
                        { text: "grid", url: "https://tympanus.net/codrops/hub/tag/grid/" }
                    ].map((item, index) => (
                        item.text === "," ? (
                            <span key={index}>,</span>
                        ) : (
                            <span 
                                key={index} 
                                className="group inline-block"
                                onClick={() => item.url && handleLinkClick(item.url)}
                            >
                                {item.text}
                                <span className="block h-[1.5px] bg-black scale-x-0 
                                    group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                            </span>
                        )
                    ))}
                </div>

                {/* Item 4 */}
                <div 
                    className="text-center cursor-pointer group"
                    onClick={() => handleLinkClick("https://spline.design/")}
                >
                    design, animate, and ship real-time 3d experiences with spline.
                    <span className="block h-[1.5px] bg-black scale-x-0 
                         transition-transform duration-300 origin-left mt-1 group-hover:scale-x-100"></span>
                </div>
            </div>

            {/* Desktop Layout - 4 Columns */}
            <div className="hidden md:grid grid-cols-4 text-[15px] font-medium">
                {/* Item 1 — NO underline */}
                <div 
                    className="inline-block w-fit cursor-pointer"
                    onClick={() => handleLinkClick("https://tympanus.net/codrops/2025/04/28/animating-in-frames-repeating-image-transition/")}
                >
                    repeating image transition
                </div>

                {/* Item 2 — Tighter spacing */}
                <div className="text-center w-fit mx-auto flex gap-1 cursor-pointer">
                    {[
                        { text: "more info", url: "https://tympanus.net/codrops/2025/04/28/animating-in-frames-repeating-image-transition/" },
                        { text: ",", url: null },
                        { text: "code", url: "https://github.com/codrops/" },
                        { text: ",", url: null },
                        { text: "all demos", url: "https://tympanus.net/codrops/hub/" }
                    ].map((item, index) => (
                        item.text === "," ? (
                            <span key={index}>,</span>
                        ) : (
                            <span 
                                key={index} 
                                className="group inline-block"
                                onClick={() => item.url && handleLinkClick(item.url)}
                            >
                                {item.text}
                                <span className="block h-[1.5px] bg-black scale-x-0 
                                    group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                            </span>
                        )
                    ))}
                </div>

                {/* Item 3 — Tighter spacing */}
                <div className="text-center w-fit mx-auto flex gap-1 cursor-pointer">
                    {[
                        { text: "page-transition", url: "https://tympanus.net/codrops/hub/tag/page-transition/" },
                        { text: ",", url: null },
                        { text: "repetition", url: "https://tympanus.net/codrops/hub/tag/repetition/" },
                        { text: ",", url: null },
                        { text: "grid", url: "https://tympanus.net/codrops/hub/tag/grid/" }
                    ].map((item, index) => (
                        item.text === "," ? (
                            <span key={index}>,</span>
                        ) : (
                            <span 
                                key={index} 
                                className="group inline-block"
                                onClick={() => item.url && handleLinkClick(item.url)}
                            >
                                {item.text}
                                <span className="block h-[1.5px] bg-black scale-x-0 
                                    group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                            </span>
                        )
                    ))}
                </div>

                {/* Item 4 — Tighter line spacing */}
                <div 
                    className="text-right leading-snug cursor-pointer inline-block w-fit ml-auto group"
                    onClick={() => handleLinkClick("https://spline.design/")}
                >
                    design, animate,<br />
                    and ship real-time<br />
                    3d experiences<br />
                    with spline.
                    <span className="block h-[1.5px] bg-black scale-x-0 
                         transition-transform duration-300 origin-left mt-1"></span>
                </div>
            </div>
        </header>
    );
}