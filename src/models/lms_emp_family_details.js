'use strict'; 
const{
    Model, DataTypes
} = require('sequelize'); 
module.exports = (sequelize, DataTypes) =>{
    class lms_emp_family_details extends Model{
        /**
         * helper method for defining associations.
         * this method is not a part of Sequelize lifecycle
         * this 'model/index' file will call this method automatically
         */
        static associations(models){
            //define association here
        }
    };
    lms_emp_family_details.init({
   organizationId : {
      type : DataTypes.INTEGER,
      allowNull : false,
    }, 
       institutionId: DataTypes.INTEGER, 
       groupId: DataTypes.INTEGER, 
       employeeId: DataTypes.STRING, 
       serialNumber:DataTypes.INTEGER,
       formCode: DataTypes.STRING, 
       maritalStatus: DataTypes.INTEGER, 
       spouseName: DataTypes.STRING, 
       relationshipCode: DataTypes.STRING, 
       relationName: DataTypes.STRING, 
       dateOfBirth: DataTypes.DATE, 
       sex: DataTypes.STRING, 
       pfPercentage: DataTypes.INTEGER, 
       status: DataTypes.INTEGER, 
       userId: DataTypes.STRING, 
       terminalId: DataTypes.STRING, 
       isActive: DataTypes.INTEGER, 
       isDeleted: DataTypes.INTEGER, 
        
    },{
        sequelize, 
        modelName: 'lms_emp_family_details',
        defaultScope : {
            where : {
              isActive : 1
            }
          }
    });
    return lms_emp_family_details;  
}