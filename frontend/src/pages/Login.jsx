import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function Login() {

    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {

        try {

            const response = await axios.post(
                "http://localhost:5000/api/auth/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem(
                "token",
                response.data.token
            );
            localStorage.setItem(
    "user",
    JSON.stringify(response.data.user)
);
            localStorage.setItem(
    "user",
    JSON.stringify(response.data.user)
);

            navigate("/dashboard");

        } catch (error) {

    alert(
        JSON.stringify(
            error.response?.data || error.message
        )
    );

    console.log(error);
}
    };

    return (
        <div style={{ padding: "50px" }}>

            <h2>Hospital EMR Login</h2>

            <input
                type="email"
                placeholder="Email"
                onChange={(e) =>
                    setEmail(e.target.value)
                }
            />

            <br /><br />

            <input
                type="password"
                placeholder="Password"
                onChange={(e) =>
                    setPassword(e.target.value)
                }
            />

            <br /><br />

            <button onClick={handleLogin}>
                Login
            </button>

        </div>
    );
}

export default Login;