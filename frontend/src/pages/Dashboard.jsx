import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Dashboard() {

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    if (!token) {
        return <Navigate to="/" />;
    }

    const user =
        JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/");
    };
    console.log(localStorage.getItem("token"));
console.log(localStorage.getItem("user"));

   return (
    <div className="container mt-5">

        <div className="card shadow p-4">

            <h1 className="text-primary">
                Hospital EMR Dashboard
            </h1>

            <hr />

            <h4>
                Name: {user.name}
            </h4>

            <h4>
                Role: {user.role}
            </h4>

            <br />

            <button
                className="btn btn-success me-2"
                onClick={() => navigate("/users")}
            >
                View Users
            </button>

            <button
                className="btn btn-danger"
                onClick={handleLogout}
            >
                Logout
            </button>

        </div>

    </div>
);
}

export default Dashboard;