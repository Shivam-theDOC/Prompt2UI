const repo=require('../../repositories/policyRepository');

exports.getPolicy=(policyName)=>{
   const policy = repo.getPolicyByName(policyName);
    if(!policy) {  
        throw new Error("Policy not found");
    }   
    return policy;
    
};