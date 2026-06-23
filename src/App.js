import { useEffect, useState } from "react";

import PatientList from "./components/PatientList";

import PatientForm from "./components/PatientForm";

import PatientDetails from "./components/PatientDetails";

import "./App.css";


function App() {


    const [online, setOnline] = useState(navigator.onLine);

    const [showForm, setShowForm] = useState(false);

    const [showDetails, setShowDetails] = useState(false);

    useEffect(() => {

        const handleOnline = () => {

            setOnline(true);

        };

        const handleOffline = () => {

            setOnline(false);

        };


        window.addEventListener( "online", handleOnline );

        window.addEventListener( "offline", handleOffline );


        return () => {


            window.removeEventListener( "online", handleOnline);

            window.removeEventListener( "offline", handleOffline);

        };


    }, []);

    return (

        <div className="dashboard">


            <h1>
                Healthcare Doctor Dashboard
            </h1>

            <div className={online ? "online" : "offline"}>


                {
                    online
                    ? "🟢 Internet Connected"
                    : "🔴 Offline Mode"
                }

            </div>

            <button
                onClick={() => setShowForm(true)}
            >
                Add New Patient

            </button>

            {
                showForm && (

                    <PatientForm />

                )
            }

            {
                showDetails && (

                    <PatientDetails />

                )
            }

            <PatientList

                setShowDetails={setShowDetails}

            />

        </div>

    );

}


export default App;