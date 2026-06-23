import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
    FETCH_PATIENT_DETAILS,
    FETCH_PATIENTS
} from "../redux/actions";


function PatientList({ setShowDetails }) {


    const dispatch = useDispatch();


    const patients = useSelector(
        state => state.patients
    );


    const loading = useSelector(
        state => state.loading
    );


    const error = useSelector(
        state => state.error
    );



    const [page, setPage] = useState(1);



    useEffect(() => {

        dispatch({

            type: FETCH_PATIENTS

        });

    }, [dispatch]);



    const recordsPerPage = 5;


    const startIndex =
        (page - 1) * recordsPerPage;



    const currentPatients = patients.slice(

        startIndex,

        startIndex + recordsPerPage

    );



    const viewDetails = (id) => {


        dispatch({

            type: FETCH_PATIENT_DETAILS,

            payload: id

        });


        setShowDetails(true);

    };



    if(loading) {

        return <h3>Loading Patients...</h3>;

    }



    if(error) {

        return (

            <div>

                <p>{error}</p>


                <button
                    onClick={() =>
                        dispatch({
                            type: FETCH_PATIENTS
                        })
                    }
                >

                    Retry

                </button>

            </div>

        );

    }



    return (

        <div className="card">


            <h2>
                Patient List
            </h2>



            <div className="patient-list">


                {
                    currentPatients.map(patient => (


                        <div
                            className="patient-item"
                            key={patient.id}
                        >


                            <h3>
                                {patient.name}
                            </h3>


                            <p>
                                Email: {patient.email}
                            </p>


                            <p>
                                Phone: {patient.phone}
                            </p>



                            <button

                                onClick={() =>
                                    viewDetails(patient.id)
                                }

                            >

                                View Details

                            </button>


                        </div>


                    ))

                }


            </div>



            <div className="pagination">


                <button
                    onClick={() => setPage(1)}
                >

                    Page 1

                </button>



                <button
                    onClick={() => setPage(2)}
                >

                    Page 2

                </button>


            </div>


        </div>

    );

}


export default PatientList;