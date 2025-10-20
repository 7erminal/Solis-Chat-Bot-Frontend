import React from "react";
import Nl2br from "./Nl2br";

const TypewriterEffect: React.FC<{ text: string }> = ({ text }) => {
    const [displayedText, setDisplayedText] = React.useState<string>("");

    React.useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            if (index < text.length) {
                // console.log("index", index)
                // console.log("text[index]: "+ text[index])
                // setDisplayedText((prev) => prev + text[index]);
                setDisplayedText(text.slice(0, index + 1));
                index++;
            } else {
                clearInterval(interval);
            }
        }, 20); // Adjust the speed here (in milliseconds)

        return () => clearInterval(interval);
    }, [text]);

    return <span><Nl2br text={displayedText} /></span>;
}
export default TypewriterEffect;