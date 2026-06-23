import { useSelector } from "react-redux";


function PatientDetails() {


    const patient = useSelector(

        state => state.selectedPatient

    );



    if(!patient) {

        return null;

    }



    return (

        <div className="card">


            <h2>
                Patient Details
            </h2>



            <div className="details-box">


                <h3>
                    {patient.name}
                </h3>


                <p>
                    Email: {patient.email}
                </p>


                <p>
                    Phone: {patient.phone}
                </p>


                <p>
                    Company: {patient.company?.name}
                </p>


            </div>


        </div>

    );

}


export default PatientDetails;