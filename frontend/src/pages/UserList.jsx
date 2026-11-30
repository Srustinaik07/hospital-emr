import { useEffect, useState } from "react";
import axios from "axios";

function UserList() {

    const [users, setUsers] = useState([]);
    const handleEdit = async (user) => {

    const full_name =
        prompt(
            "Enter New Name",
            user.full_name
        );

    const email =
        prompt(
            "Enter New Email",
            user.email
        );

    const role_id =
        prompt(
            "Role ID (1=Admin,2=Doctor,3=Reception)",
            "2"
        );

    if (!full_name || !email) {
        return;
    }

    try {

        const token =
    localStorage.getItem("token");

alert("TOKEN = " + token);

        await axios.put(
            `http://localhost:5000/api/users/${user.user_id}`,
            {
                full_name,
                email,
                role_id
            },
            {
                headers: {
                    Authorization: token
                }
            }
        );

        alert("User Updated");

        window.location.reload();

    } catch (error) {

        console.log(error);
        alert("Update Failed");
    }
};
    const handleDelete = async (id) => {

    try {

        const token =
            localStorage.getItem("token");

        await axios.delete(
            `http://localhost:5000/api/users/${id}`,
            {
                headers: {
                    Authorization: token
                }
            }
        );

        setUsers(
            users.filter(
                (user) => user.user_id !== id
            )
        );

        alert("User Deleted");

    } catch (error) {

        console.log(error);
        alert("Delete Failed");
    }
};

    useEffect(() => {

    const fetchUsers = async () => {

        try {

            const token =
                localStorage.getItem("token");

            console.log("TOKEN:", token);

            const response =
                await axios.get(
                    "http://localhost:5000/api/users",
                    {
                        headers: {
                            Authorization: token
                        }
                    }
                );

            console.log("USERS:", response.data);

            setUsers(response.data);

        } catch (error) {

            console.log("FULL ERROR:", error);

            if (error.response) {
                alert(
                    "Backend Error: " +
                    JSON.stringify(error.response.data)
                );
            } else {
                alert(
                    "JS Error: " +
                    error.message
                );
            }
        }
    };

    fetchUsers();

}, []);
    return (
    <div className="container mt-5">
            <h2 className="text-danger text-center mb-4">
    User Management
</h2>

            <table className="table table-bordered table-striped">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {users.map((user) => (

                        <tr key={user.user_id}>
                            <td>{user.user_id}</td>
                            <td>{user.full_name}</td>
                            <td>{user.email}</td>
                            <td>{user.role_name}</td>
                            <td>
    <button
    className="btn btn-warning me-2"
    onClick={() =>
        handleEdit(user)
    }
>
    Edit
</button>

{" "}

<button
    className="btn btn-danger"
    onClick={() =>
        handleDelete(user.user_id)
    }
>
    Delete
</button>
</td>
                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default UserList;