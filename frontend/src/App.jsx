
import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    Navigate,
    Outlet,
    useNavigate
} from "react-router-dom";

// STUDENT 1
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import UserList from "./pages/UserList";

// STUDENT 2
import Student2Dashboard from "./modules/student2/pages/Student2Dashboard";
import AppointmentForm from "./modules/student2/pages/AppointmentForm";
import AppointmentList from "./modules/student2/pages/AppointmentList";
import Reports from "./modules/student2/pages/Reports";

// STUDENT 3
import VisitPage from "./modules/student3/pages/VisitForm";
import DiagnosisForm from "./modules/student3/pages/DiagnosisForm";
import PrescriptionForm from "./modules/student3/pages/PrescriptionForm";
import LabReportUpload from "./modules/student3/pages/LabReportUpload";
import MedicalHistory from "./modules/student3/pages/MedicalHistory";

function AppNavigation() {
    const navigate = useNavigate();

    let user = {};

    try {
        user = JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
        user = {};
    }

    const isAdmin =
        String(user.role || user.role_name || "").toLowerCase() === "admin";

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
            <div className="container-fluid">
                <Link className="navbar-brand" to="/dashboard">
                    Hospital EMR
                </Link>

                <div className="navbar-nav me-auto">
                    <Link className="nav-link" to="/dashboard">
                        Dashboard
                    </Link>

                    {isAdmin && (
                        <Link className="nav-link" to="/users">
                            Users
                        </Link>
                    )}

                    <Link className="nav-link" to="/student2/dashboard">
                        Student 2 Dashboard
                    </Link>

                    <Link className="nav-link" to="/student2/appointments">
                        Appointments
                    </Link>

                    <Link className="nav-link" to="/student2/reports">
                        Reports
                    </Link>

                    <Link className="nav-link" to="/student3/visits">
                        Visits
                    </Link>

                    <Link className="nav-link" to="/student3/diagnoses">
                        Diagnosis
                    </Link>

                    <Link className="nav-link" to="/student3/prescriptions">
                        Prescriptions
                    </Link>

                    <Link className="nav-link" to="/student3/lab-reports">
                        Lab Reports
                    </Link>

                    <Link className="nav-link" to="/student3/history">
                        Medical History
                    </Link>

                    <a className="nav-link" href="/student4/index.html">
                        Patients / Doctors / Billing
                    </a>
                </div>

                <button className="btn btn-light btn-sm" onClick={logout}>
                    Logout
                </button>
            </div>
        </nav>
    );
}

function ProtectedLayout() {
    const token = localStorage.getItem("token");

    if (!token) {
        return <Navigate to="/" replace />;
    }

    return (
        <>
            <AppNavigation />
            <main className="container-fluid py-4">
                <Outlet />
            </main>
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* LOGIN */}
                <Route path="/" element={<Login />} />

                {/* PROTECTED APPLICATION PAGES */}
                <Route element={<ProtectedLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/users" element={<UserList />} />

                    {/* STUDENT 2 */}
                    <Route
                        path="/student2/dashboard"
                        element={<Student2Dashboard />}
                    />

                    <Route
                        path="/student2/appointments"
                        element={
                            <>
                                <AppointmentForm />
                                <hr />
                                <AppointmentList />
                            </>
                        }
                    />

                    <Route
                        path="/student2/reports"
                        element={<Reports />}
                    />

                    {/* STUDENT 3 */}
                    <Route path="/student3/visits" element={<VisitPage />} />

                    <Route
                        path="/student3/diagnoses"
                        element={<DiagnosisForm />}
                    />

                    <Route
                        path="/student3/prescriptions"
                        element={<PrescriptionForm />}
                    />

                    <Route
                        path="/student3/lab-reports"
                        element={<LabReportUpload />}
                    />

                    <Route
                        path="/student3/history"
                        element={<MedicalHistory />}
                    />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
