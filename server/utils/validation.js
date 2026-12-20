const validateApplication = (application) => {
    if(
         typeof application.company !== 'string' 
        || !application.company.trim()) {
        return 'Company name is required' ;
    }
    if( typeof application.role !== 'string' 
        || !application.role.trim()) {
        return  'Role is required' ;
    }
    if(  typeof application.dateApplied !== 'string' ||
         !application.dateApplied.trim()) {
        return  'Date applied is required' ;
    }
    if(isNaN(Date.parse(application.dateApplied))) {
        return'Invalid date format' ;
    }
    if( typeof application.status !== 'string'
        || !application.status.trim()) {
        return 'Status is required' ;
    }

    const allowedStatuses =['applied', 'interview', 'offer', 'rejected']
    if(!allowedStatuses.includes(application.status.trim().toLowerCase())) {
        return 'Invalid status' ;
    }

    if(application.jobPostingUrl){
        try {
             new URL(application.jobPostingUrl)
        } catch (error) {
            return 'Invalid job posting URL' ;
        }
    }
    if(application.notes !== undefined && application.notes !==null){
      if(typeof application.notes !== 'string') {
        return 'Notes must be a string' ;
      }
    }
};

const validateId = (id) => {
    const applicationId = Number(id);
    //1 way using || operator
    if(!Number.isInteger(applicationId)|| applicationId <= 0) {
        return null;
    }
    return applicationId;

    //2nd way using && operator
    //   if (Number.isInteger(applicationId) && applicationId > 0) {
    //     return applicationId;
    // }
    //return null.

};  

const normalizeApplication = (application) => {

    return {
        ...application,
        company:  typeof application.company === 'string' ? application.company.trim() : application.company,
        role: typeof application.role === 'string' ? application.role.trim() : application.role,
        dateApplied: typeof application.dateApplied === 'string' ? application.dateApplied.trim() : application.dateApplied,
        status: typeof application.status === 'string' ? application.status.trim().toLowerCase() : application.status,
    };
}
    


module.exports ={ validateApplication, validateId }