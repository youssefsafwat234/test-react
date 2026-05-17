import { memo } from "react";

function Footer() {
    console.log("Footer Component Rendered");

    return (
        <footer>
            Footer Component
        </footer>
    );
}

export default memo(Footer);