const express = require('express');

const router = express.Router();

const {getAllPatients,getPatientByID,createPatient,updatePatient,deletePatient} = require("../controllers/patientController");

router.get("/", getAllPatients);

// :id tells the router the patient_id is not fixed variable
router.get("/:id", getPatientByID);

//Post the newly created patient details
router.post("/", createPatient);

//Update the existing patient record
router.put("/:id", updatePatient);

//Delete the existing Patient record
router.delete("/:id", deletePatient);

module.exports = router;
