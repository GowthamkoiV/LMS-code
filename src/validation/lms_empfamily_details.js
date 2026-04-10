'use strict'; 
const{
    Model, DataTypes
} = require('sequelize'); 
module.exports = (sequelize, DataTypes) =>{
    class lms_empfamily_details extends Model{
        /**
         * helper method for defining associations.
         * this method is not a part of Sequelize lifecycle
         * this 'model/index' file will call this method automatically
         */
        static associations(models){
            //define association here
        }
    };
    lms_empfamily_details.init({
   organizationId : {
      type : DataTypes.INTEGER,
      allowNull : false,
    }, 
       institutionId: DataTypes.INTEGER, 
       groupId: DataTypes.INTEGER, 
       employeeId: DataTypes.STRING, 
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
       formName: DataTypes.STRING 
        
    },{
        sequelize, 
        modelName: 'lms_empfamily_details',
        defaultScope : {
            where : {
              isActive : 1
            }
          }
    });
    return lms_empfamily_details;  
}