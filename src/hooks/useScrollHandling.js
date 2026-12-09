import { useEffect, useRef, useState } from "react";

function useScrollHandling() {
    const [scrollPosition, setScrollPosition] = useState(0);
    const previousScrollPosition = useRef(0);
    const [scrollDirection, setScrollDirection] = useState(null);
    const scrollTracking = () => {
        const currentScrollPosition = window.pageYOffset;
        if (currentScrollPosition > previousScrollPosition.current) {
            setScrollDirection("down");
        } else if (currentScrollPosition < previousScrollPosition.current) {
            setScrollDirection("up");
        }
        previousScrollPosition.current = currentScrollPosition;
        setScrollPosition(currentScrollPosition);
    };
    useEffect(() => {
        window.addEventListener("scroll", scrollTracking);
        return () => window.removeEventListener("scroll", scrollTracking);
    }, []);
    return {
        scrollPosition,
        scrollDirection,
    };
}

export default useScrollHandling;
