import { useEffect, useState } from "react";

import useScrollHandling from "./useScrollHandling";

function useTranslateXImage() {
    const [translateXPosition, setTranslateXPosition] = useState(0);
    const { scrollPosition, scrollDirection } = useScrollHandling();
    const handleTranslateX = () => {
        if (scrollDirection === "down" && scrollPosition >= 1580) {
            setTranslateXPosition((prev) => (prev >= 80 ? 80 : prev + 1));
        } else if (scrollDirection === "up") {
            setTranslateXPosition((prev) => {
                return prev <= 0 ? 0 : prev - 1;
            });
        }
    };
    useEffect(() => {
        handleTranslateX();
    }, [scrollPosition]);
    return { translateXPosition };
}

export default useTranslateXImage;
