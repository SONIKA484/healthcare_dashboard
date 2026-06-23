import {
    takeLatest,
    put,
    call,
    all,
    delay
} from "redux-saga/effects";


import {
    FETCH_PATIENTS,
    SET_PATIENTS,

    SUBMIT_PATIENT_FORM,
    QUEUE_PATIENT_FORM,
    SEND_QUEUED_PATIENTS,

    FETCH_PATIENT_DETAILS,
    SET_PATIENT_DETAILS,

    SET_LOADING,
    SET_ERROR
} from "./actions";



// -----------------------------
// Patient List API
// -----------------------------

function fetchPatientsApi() {

    return fetch(
        "https://jsonplaceholder.typicode.com/users"
    )
    .then(response => {

        if(!response.ok) {

            throw new Error(
                "Failed to fetch patients"
            );

        }

        return response.json();

    });

}



function* fetchPatients() {


    try {


        yield put({

            type: SET_LOADING,

            payload: true

        });



        const data = yield call(
            fetchPatientsApi
        );



        yield put({

            type: SET_PATIENTS,

            payload: data

        });



    }
    catch(error) {


        yield put({

            type: SET_ERROR,

            payload: error.message

        });


    }

}



// -----------------------------
// Patient Form API
// -----------------------------


function submitPatientApi(data) {


    return fetch(

        "https://jsonplaceholder.typicode.com/posts",

        {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },


            body: JSON.stringify(data)

        }

    );

}





function* submitPatient(action) {


    const patientData = action.payload;



    if(navigator.onLine) {


        try {


            yield call(

                submitPatientApi,

                patientData

            );


            console.log(
                "Patient saved successfully"
            );


            // send old offline data also

            yield put({

                type: SEND_QUEUED_PATIENTS

            });



        }
        catch(error) {


            yield put({

                type: QUEUE_PATIENT_FORM,

                payload: patientData

            });


        }


    }
    else {


        yield put({

            type: QUEUE_PATIENT_FORM,

            payload: patientData

        });


        console.log(
            "Stored in offline queue"
        );


    }

}





// -----------------------------
// Send Offline Queue
// -----------------------------


function* sendQueuedPatients(action) {


    const queue = action.payload;


    if(queue && queue.length > 0) {


        for(const patient of queue) {


            try {


                yield call(

                    submitPatientApi,

                    patient

                );


                console.log(
                    "Offline patient synced"
                );


            }
            catch(error) {


                console.log(error);

            }


        }

    }

}





// -----------------------------
// Patient Details API
// -----------------------------


function fetchPatientDetailsApi(id) {


    return fetch(

        `https://jsonplaceholder.typicode.com/users/${id}`

    )
    .then(response => response.json());


}




function* fetchPatientDetails(action) {


    try {


        yield put({

            type: SET_LOADING,

            payload:true

        });



        yield delay(2000);



        const data = yield call(

            fetchPatientDetailsApi,

            action.payload

        );



        yield put({

            type: SET_PATIENT_DETAILS,

            payload:data

        });



    }
    catch(error) {


        yield put({

            type: SET_ERROR,

            payload:error.message

        });


    }

}




// -----------------------------
// Watcher Sagas
// -----------------------------


function* watchPatients() {


    yield takeLatest(

        FETCH_PATIENTS,

        fetchPatients

    );

}



function* watchPatientSubmit() {


    yield takeLatest(

        SUBMIT_PATIENT_FORM,

        submitPatient

    );

}



function* watchPatientDetails() {


    yield takeLatest(

        FETCH_PATIENT_DETAILS,

        fetchPatientDetails

    );

}



function* watchOfflineQueue() {


    yield takeLatest(

        SEND_QUEUED_PATIENTS,

        sendQueuedPatients

    );

}



// -----------------------------
// Root Saga
// -----------------------------


export default function* rootSaga() {


    yield all([


        watchPatients(),


        watchPatientSubmit(),


        watchPatientDetails(),


        watchOfflineQueue()


    ]);

}