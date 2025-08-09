import { getCostcoTireBooking } from './costco-tire-booking.js';

export const handler = async (event) => {
  console.log('Lambda event:', event);
  
  try {
    const result = await getCostcoTireBooking();
    
    return {
      statusCode: result.success ? 200 : 500,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(result)
    };
  } catch (error) {
    console.error('Lambda handler error:', error);
    
    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        success: false,
        error: 'Internal server error',
        message: error.message
      })
    };
  }
};

// Run locally for testing when not in Lambda environment
if (process.env.AWS_LAMBDA_FUNCTION_NAME === undefined) {
  console.log('Running locally - testing Costco Tire Booking API...');
  handler({}).then(result => {
    console.log('Handler result:', JSON.stringify(result, null, 2));
  }).catch(error => {
    console.error('Test error:', error);
  });
}
