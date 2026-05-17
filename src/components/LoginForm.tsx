import Input from "./Input";
import TextArea from "./TextArea";
import Footer from "./Footer";

function LoginForm() {
    console.log("LoginForm Component Rendered");

    return (
        <form>
            <Input />
            <Input />
            <Input />

            <TextArea />

            <Footer />
        </form>
    );
}

export default LoginForm;