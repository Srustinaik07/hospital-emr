import React, { useEffect, useState } from "react";
import API from "../services/api";
import Charts from "../components/Charts";

function Dashboard() {

    const [stats, setStats] = useState({});

    useEffect(() => {

        fetchStats();

    }, []);


    const fetchStats = async () => {

        try {

            const response = await API.get("/dashboard");

            setStats(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };


    return (

        <div className="container mt-4">


            <h1 className="mb-4">

                Dashboard

            </h1>



            <div className="row">


                <div className="col-md-3">

                    <div className="card text-center bg-primary text-white">

                        <div className="card-body">

                            <h5>

                                Total Patients

                            </h5>

                            <h2>

                                {stats.totalPatients}

                            </h2>

                        </div>

                    </div>

                </div>





                <div className="col-md-3">

                    <div className="card text-center bg-success text-white">

                        <div className="card-body">

                            <h5>

                                Total Doctors

                            </h5>

                            <h2>

                                {stats.totalDoctors}

                            </h2>

                        </div>

                    </div>

                </div>





                <div className="col-md-3">

                    <div className="card text-center bg-warning text-dark">

                        <div className="card-body">

                            <h5>

                                Today's Appointments

                            </h5>

                            <h2>

                                {stats.todaysAppointments}

                            </h2>

                        </div>

                    </div>

                </div>





                <div className="col-md-3">

                    <div className="card text-center bg-danger text-white">

                        <div className="card-body">

                            <h5>

                                Completed Appointments

                            </h5>

                            <h2>

                                {stats.completedAppointments}

                            </h2>

                        </div>

                    </div>

                </div>


            </div>



            {/* Charts Section */}

            <div className="mt-5">

                <Charts />

            </div>



        </div>

    );

}


export default Dashboard;