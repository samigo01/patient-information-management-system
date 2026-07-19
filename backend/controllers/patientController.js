const pool = require("../config/db");

const getAllPatients = async(req,res) => {
    try {
        const result = await pool.query (
            `SELECT 
            patient_id,
            name,
            sex,
            TO_CHAR(dob, 'YYYY-MM-DD') AS dob,
            address,
            city,
            country,
            mobile_number FROM patients ORDER BY patient_id`
        );

        res.status(200).json(result.rows);
    }
    catch(error) {
        console.error("Error Fetching Patients", error);
        res.status(500).json({
            message: "Error Fetching Patients"
        });
    }
};

const getPatientByID = async(req,res) => {
    try {
        //Router parameter(req.params.id) to store the requested Patient ID
        const {id} = req.params.id;

        const result = await pool.query (
            `SELECT 
                patient_id,
                name,
                sex,
                TO_CHAR(dob, 'YYYY-MM-DD') AS dob,
                address,
                city,
                country,
                mobile_number FROM patients WHERE patient_id =$1`,
                [id]
        );

        if(result.rows.length === 0){
            return res.status(404).json({
                message: "Patient Not Found"
            });
        }
        res.status(200).json(result.rows);1
    }
    catch(error) {
        console.error("Error Fetching Patient Details by ID", error);
        res.status(500).json({
            message: "Error Fetching Patient Details by ID"
        });
    }
};

const createPatient = async (req,res) => {
    try {
        const {
            name,
            sex,
            dob,
            address,
            city,
            country,
            mobile_number
        } = req.body;// to store the data 

        const result = await pool.query (
            `INSERT INTO patients 
            (name, sex, dob, address, city, country, mobile_number)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING *`,
            [name, sex, dob, address, city, country, mobile_number]
        );
        res.status(201).json(result.rows[0]);
    }
    catch(error) {
        console.error("Error Creating Patient", error);
        res.status(500).json({
            message: "Error Creating Patient"
        });
    }
}

const updatePatient = async (req,res) => {

        const {id} = req.params;

        const {
            name,
            sex,
            dob,
            address,
            city,
            country,
            mobile_number
        } = req.body;

        try {

            const result = await pool.query (
                `UPDATE patients 
                SET 
                    name = $1,
                    sex = $2,
                    dob = $3,
                    address = $4,
                    city =$5,
                    country = $6,
                    mobile_number = $7
                    WHERE patient_id =$8
                    RETURNING *`,
                    [name, sex, dob, address, city, country, mobile_number, id]
            );
            if(result.rows.length ===0) {
                return res.status(400).json({
                    message: "Patient Not Found"
                });
            }
            res.status(200).json(result.rows[0]);
        }
        catch(error) {
            console.error("Error Updating Patient", error);
            res.status(500).json({
                message: "Error Updating Patient"
            });
        }
};

const deletePatient = async(req,res) => {
    const {id} = req.params;

    try{
        const result = await pool.query(
            `DELETE FROM patients WHERE patient_id=$1
            RETURNING *`,
            [id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Patient Not Found"
            });
        }
        res.status(200).json({
            message: "Patient Deleted Sucessfully",
            patient: result.rows[0]
        });
    }   
    catch (error) {
        console.error("Error Deleting Patient", error)
        res.status(500).json({
            message: "Error Deleting Patient"
        });
    }
};

module.exports = {getAllPatients,getPatientByID,createPatient,updatePatient,deletePatient};