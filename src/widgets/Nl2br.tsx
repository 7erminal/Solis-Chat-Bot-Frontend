import React from "react";

type Props = {
    text: string
}
const Nl2br: React.FC<Props> = ({text}) => {
    const newText = text.split('\n').map((item, key) => {
        return <span key={key}>{item}<br/></span>
    });

    return (
        <div>
            {newText}
        </div>
    );
}
export default Nl2br