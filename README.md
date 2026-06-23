# Healthcare Doctor Dashboard - Redux Saga

## Project Overview

A Healthcare Doctor Dashboard developed using React, Redux, and Redux-Saga.

This project demonstrates patient data management with optimized API handling, offline form submission support, and API request cancellation for better user experience.

---

# Technologies Used

- React.js
- Redux
- Redux-Saga
- JavaScript
- Fetch API / Mock API
- CSS

---

# Features Implemented

## 1. Pagination Performance Optimization

### Description

The dashboard fetches 10 patient records from the API and stores all records in the Redux Store.

The UI displays only 5 patients at a time.

When the doctor changes the page, the application displays the next 5 patients without making another API request.

### Flow
PatientList Component

    ↓

dispatch(FETCH_PATIENTS)

    ↓

Redux Saga

    ↓

API Call (Fetch 10 Patients)

    ↓

put(SET_PATIENTS)

    ↓

Reducer Updates Redux Store

    ↓

UI Displays Patient Records


### Pagination Behavior

- Page 1 → Displays first 5 patients
- Page 2 → Displays next 5 patients
- No additional API call during pagination

---

# 2. Offline Form Submission Queue

## Description

Patient Registration Form supports offline submission.

### Form Fields

- Patient Name
- Age
- Disease
- Doctor Assigned


## Online Submission Flow
PatientList Component

    ↓

dispatch(FETCH_PATIENTS)

    ↓

Redux Saga

    ↓

API Call (Fetch 10 Patients)

    ↓

put(SET_PATIENTS)

    ↓

Reducer Updates Redux Store

    ↓

UI Displays Patient Records


### Pagination Behavior

- Page 1 → Displays first 5 patients
- Page 2 → Displays next 5 patients
- No additional API call during pagination

---

# 2. Offline Form Submission Queue

## Description

Patient Registration Form supports offline submission.

### Form Fields

- Patient Name
- Age
- Disease
- Doctor Assigned


## Online Submission Flow


Submit Patient Form

    ↓

Dispatch SUBMIT_PATIENT_FORM

    ↓

Redux Saga API Call

    ↓

Patient Data Saved


---

## Offline Submission Flow


Submit Patient Form

    ↓

Internet Not Available

    ↓

Store Data in Redux Queue

    ↓

Wait Until Network Returns

    ↓

Saga Automatically Sends Data to API


Example Redux Queue:


offlineQueue = [

{
name: "John",
age: 45,
disease: "Diabetes"
}

]


---

# 3. API Request Cancellation

## Description

When a doctor quickly switches between patient records, unnecessary API requests are cancelled.

Redux-Saga feature used:

- takeLatest()

### Flow


Doctor Opens Patient A

    ↓

API Request Starts

Doctor Opens Patient B

    ↓

Previous Request Cancelled

    ↓

Only Patient B Data Loads


This improves application performance and user experience.

---

# Bonus Features Added

## Loading Indicator

Displays loading message during API requests.

---

## Error Handling

Handles API failures and displays error messages.

---

## Retry Mechanism

Allows users to retry failed API requests.

---

## Pagination Controls

Allows navigation between patient pages.

---

## Network Status Indicator

Displays current internet availability.

Example:


🟢 Internet Connected

or

🔴 Offline Mode


---

# Redux Architecture


Component

  ↓

Dispatch Action

  ↓

Redux-Saga Middleware

  ↓

Watcher Saga

  ↓

Worker Saga

  ↓

API Call / Queue Logic

  ↓

Reducer

  ↓

Redux Store Updated

  ↓

UI Re-render


---

# Project Structure


src

├── redux

│ ├── actions.js

│ ├── reducer.js

│ ├── saga.js

│ └── store.js

├── components

│ ├── PatientList.js

│ ├── PatientForm.js

│ └── PatientDetails.js

├── App.js

├── App.css

└── index.js


---

# How To Run Project

Install dependencies:


npm install


Run application:


npm start


---

# Conclusion

This project demonstrates how Redux-Saga handles asynchronous operations, API requests, offline reliability, and performance optimization in a Healthcare Dashboard application.
