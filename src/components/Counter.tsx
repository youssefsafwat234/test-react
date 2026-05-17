import { memo } from "react";
import Footer from "./Footer";

function Counter() {
    console.log("Counter Component Rendered");

    return (
        <div>
            <h1>Counter Component</h1>

            <Footer />
        </div>
    );
}

export default memo(Counter);