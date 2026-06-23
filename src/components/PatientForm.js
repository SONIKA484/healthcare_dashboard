import { useState } from "react";

import { useDispatch } from "react-redux";

import {
    SUBMIT_PATIENT_FORM
} from "../redux/actions";



function PatientForm() {


    const dispatch = useDispatch();



    const [form, setForm] = useState({

        name: "",

        age: "",

        disease: "",

        doctor: ""

    });



    const handleChange = (event) => {


        setForm({

            ...form,

            [event.target.name]:
                event.target.value

        });


    };



    const handleSubmit = (event) => {


        event.preventDefault();



        dispatch({

            type: SUBMIT_PATIENT_FORM,

            payload: form

        });



        setForm({

            name: "",

            age: "",

            disease: "",

            doctor: ""

        });


    };



    return (

        <div className="card">


            <h2>
                Patient Registration
            </h2>



            <form
                className="patient-form"
                onSubmit={handleSubmit}
            >


                <input

                    type="text"

                    name="name"

                    placeholder="Patient Name"

                    value={form.name}

                    onChange={handleChange}

                />



                <input

                    type="number"

                    name="age"

                    placeholder="Age"

                    value={form.age}

                    onChange={handleChange}

                />



                <input

                    type="text"

                    name="disease"

                    placeholder="Disease"

                    value={form.disease}

                    onChange={handleChange}

                />



                <input

                    type="text"

                    name="doctor"

                    placeholder="Doctor Assigned"

                    value={form.doctor}

                    onChange={handleChange}

                />



                <button type="submit">

                    Submit Patient

                </button>


            </form>


        </div>

    );

}


export default PatientForm;