


// Define a function to send an error message and log it
async function sendErrorMessageAndLogIt(errorDetails, errorObject, filename, res)
{
    // Log the error to the console or your logging system
    console.error(`Error in ${filename}:`, errorDetails);
    console.error('Error Stack Trace:', errorObject.stack);
  
    // Send an error response to the client
    res.status(500).json({
      error: true,
      message: 'An error occurred.',
    });
};

module.exports = sendErrorMessageAndLogIt