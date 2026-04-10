const config = require("../../config");
// const speakeasy = require('speakeasy');
const sgMail = require('@sendgrid/mail');

const options = {
    "method": "POST",
    "hostname": "api.msg91.com",
    "port": null,
    "path": "/api/v5/flow/",
    "headers": {
     // "authkey": "377604AjXS3w6i86290b564P1",
     "authkey": "306223ALDFt9nE5de1122e",
      "content-type": "application/JSON"
    }
  };

// to send otp for employee mobile verification
const verify_phone_number = async (data) => {

    const otpCode = speakeasy.totp({
        secret: Math.random().toString().slice(-6),
        encoding: 'base32',
        step: 300, // Time step in seconds
    });

    const http = require("https");
    const req = http.request(options, function (res) {
      const chunks = [];
    
      res.on("data", function (chunk) {
        chunks.push(chunk);
      });
    
      res.on("end", function () {
        const body = Buffer.concat(chunks);
       
      });
    });
   
    req.write(JSON.stringify({
      "Template ID": "64c340e2d6fc05700c2ca642",
      "sender": "VIMSRC",
      "recipients": [
        {
          "mobiles": "+917408845716",
          "var":otpCode
        }
      ]  
    }));

    return otpCode
}

// to send otp for employee email verification
const verify_email = async (data) => {
    sgMail.setApiKey(config.SEND_GRID_API);

    const otpCode = speakeasy.totp({
        secret: Math.random().toString().slice(-6),
        encoding: 'base32',
        step: 300, // Time step in seconds
    });
    // data.email ="mustaq@dalvkot.com"
    // data.email ="vidyashree@dalvkot.com"
    const msg = {
        to: data.email,
        from: 'vykohms@gmail.com',
        subject: 'OTP Verification Request',
        text: `
        Dear ${data.empName},
        
        OTP : ${otpCode}

        Please note that the OTP is time-sensitive and will expire after  5 minutes. Ensure that you enter the OTP promptly to avoid any inconvenience.
        
        Best regards,
        
        Team Vyko-HR 

        `

    }


    sgMail.send(msg).then((data) => {
        // console.log(JSON.stringify(data))
    })
        .catch((error) => {
            // console.log('This is error', JSON.stringify(error))
        })

    return otpCode
}

// To send Employee registration mail with password & registratioon link to reset.
const EMP_REGISTRATION_MAIL = async (data) => {
    sgMail.setApiKey(config.SEND_GRID_API);

    // data.email ="mustaq@dalvkot.com"
    // data.email ="vidyashree@dalvkot.com"

    const msg = {
        to: data.email,
        from: 'vykohms@gmail.com',
        subject: 'Password reset notification',
        text: `
        Dear ${data.empName},

        We are glad to have you with us.
        This mail is to inform you that you have been registered to our system. We have created a login for you. Please click on the link below and 
        reset your password.

        Link : ${data.link}


        Note: If link is not working then you can visit to below mentioned link and login with your E-Mail and password to reset it.  

        userName: ${data.userName}
        Password: ${data.password}

        WEB-SITE: ${data.siteLink}
        Best regards,
        
        Team Vyko-HR 
        `

    }


    sgMail.send(msg).then((data) => {
        // console.log("Sent Successfully")
    })
        .catch((error) => {
            // console.log('This error form mail', JSON.stringify(error))
            return false
        })

    return true
}

// to send otp for employee email verification
const DOCUMENT_VERIFICATION_OTP = async (data) => {
    sgMail.setApiKey(config.SEND_GRID_API);

    const otpCode = speakeasy.totp({
        secret: Math.random().toString().slice(-6),
        encoding: 'base32',
    });
    // data.email ="mustaq@dalvkot.com"
    // data.email ="vidyashree@dalvkot.com"
    const msg = {
        to: data.email,
        from: 'vykohms@gmail.com',
        subject: 'OTP Verification For Document',
        text: `
        Dear ${data.empName},
        
        OTP : ${otpCode}

        Please Ensure that you enter the OTP promptly to avoid any inconvenience.
        
        Best regards,
        
        Team Vyko-HR 

        `
    }


    sgMail.send(msg).then((data) => {
        // console.log(JSON.stringify(data))
    })
        .catch((error) => {
            // console.log('This is error', JSON.stringify(error))
        })

    return otpCode
}

module.exports = { verify_phone_number, verify_email, EMP_REGISTRATION_MAIL, DOCUMENT_VERIFICATION_OTP }