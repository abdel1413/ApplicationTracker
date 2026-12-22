const pool = require("../db");
const { validateId ,validateApplication,normalizeApplication} = require("../utils/validation");

const getApplications = async (req,res, next) => {
    try {
        const result = await pool.query('SELECT id, company, job_posting_url as "jobPostingUrl", role , date_applied as "dateApplied", status, notes, created_at as "createdAt" FROM applications');
        return res.status(200).json(result.rows);
    } catch (error) {
      return  next(error);
    }
}

  const getApplicationById =  async (req, res,next) => {
    const {id} = req.params; 

    const applicationID = validateId(id);
     if(applicationID === null) {
        const error = new Error("Invalid application ID");
        error.status = 400;
       return next(error);
        // return res.status(400).json({ error:"Invalid application ID" });
     }
     try {
         const result = await pool.query('SELECT id, company, job_posting_url as "jobPostingUrl", role, date_applied as "dateApplied", notes,status, created_at as "createdAt" FROM applications WHERE id =$1',
         [applicationID]);

    if (result.rowCount === 0) {
        const error = new Error("Application not found");
        error.status = 404;
        return next(error);
       
    }
    return res.status(200).json(result.rows[0]);
        
     } catch (error) {
      return  next(error);
     }  
}

const createApplication =  async (req, res,next) => {
    try{
    
  const newApplication = {
        company: req.body.company,
        jobPostingUrl: req.body.jobPostingUrl,
        role: req.body.role,
        dateApplied: req.body.dateApplied,
        status: req.body.status,
        notes: req.body.notes,
    };

const normalizedApplication = normalizeApplication(newApplication);

  const validationError = validateApplication(normalizedApplication);

    if(validationError) {
        const error = new Error(validationError);
        error.status = 400;
        return next(error);
        
       
    }

   const result =  await pool.query(
    'INSERT INTO applications(company, job_posting_url, role, date_applied, status, notes) VALUES($1, $2, $3, $4, $5, $6) RETURNING id, company, job_posting_url AS "jobPostingUrl", role, date_applied AS "dateApplied", status, notes, created_at AS "createdAt"',
    [
        normalizedApplication.company, 
        normalizedApplication.jobPostingUrl,
         normalizedApplication.role,
          normalizedApplication.dateApplied, 
        normalizedApplication.status,
        normalizedApplication.notes,
]
     
   )
    return res.status(201).json(result.rows[0]);

    }catch(error){
      return next(error);
    }
   
}

const updateApplication =  async (req, res,next) => {
    const {id} = req.params;

    const applicationId = validateId(id);

     if(applicationId === null) {
         // return res.status(400).json({ error:"Invalid application ID" });
        const error = new Error("Invalid application ID");
        error.status = 400;
        return next(error);
        
     }

   
    const normalizedUpdateApplication = normalizeApplication(req.body );

       const validateError = validateApplication(normalizedUpdateApplication)

       
       if(validateError) {
           const error = new Error(validateError);
           error.status = 400;
           return next(error);
        }  
        
        const { company, jobPostingUrl, role, dateApplied, status, notes } = normalizedUpdateApplication;

    try{
        const result = await pool.query('UPDATE applications SET company=$1, job_posting_url=$2, role=$3, date_applied=$4, status=$5, notes=$6 WHERE id=$7 RETURNING id, company, job_posting_url AS "jobPostingUrl", role, date_applied AS "dateApplied", status, notes, created_at AS "createdAt"',
            [company, jobPostingUrl, role, dateApplied, status, notes, applicationId]
        );
        if(result.rowCount === 0) {
            const error = new Error('Application not found');
            error.status = 404;
            return next(error);
        }
       return res.status(200).json(result.rows[0]);

    }catch(error){
       return next(error);
    }
}

const deleteApplication = async (req, res,next) => {
    const {id} = req.params; 
     const applicationId = validateId(id);
     if(applicationId === null) {
        const error = new Error("Invalid application ID");
        error.status = 400;
        return next(error);
        //return res.status(400).json({ error:"Invalid application ID" });
     }

    try {
         const result = await pool.query('DELETE FROM applications WHERE id=$1 RETURNING id ,company, job_posting_url AS "jobPostingUrl", role, date_applied as "dateApplied", status, notes,created_at as "createdAt"', [applicationId])
 
  if(result.rowCount === 0) {
    const error = new Error('Application not found');
    error.status = 404;
    return next(error);
        
        //return res.status(404).json({ error: 'Application not found' });
    }
  return res.status(200).json({ 
        message: 'Application deleted successfully',
         application: result.rows[0] });
        
    } catch (error) {
       return next(error);
    }
};

module.exports = {getApplications, getApplicationById, createApplication, updateApplication, deleteApplication}