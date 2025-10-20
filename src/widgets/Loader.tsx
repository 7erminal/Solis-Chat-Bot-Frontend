import React from "react";
import { Circles } from "react-loader-spinner";

const Loader: React.FC = () => {
    return (
        <div className="centerDiv">
            <Circles
                height="80"
                width="80"
                color="#f06a66"
                ariaLabel="circles-loading"
                wrapperStyle={{}}
                wrapperClass=""
                visible={true}
            />
        </div>
    );
}

export default Loader;