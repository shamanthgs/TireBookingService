import axios from 'axios';
import { URL, URLSearchParams } from 'url';

const baseURL = new URL(
  'https://www.costcotireappointments.com/api/v1/locations'
);

const nextSevenDays = () => {
    const today = new Date();
    const days = [];
    for (let i = 0; i < 7; i++) {
        const nextDay = new Date(today);
        nextDay.setDate(today.getDate() + i);
        days.push(nextDay);
    }
    return days;
}

const buildRequestForDate = (date) => {
    const fromDate = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}T00:00`;
    const toDate = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}T23:59`;
    const params = new URLSearchParams();
    params.append('fromDate', fromDate);
    params.append('toDate', toDate);
    baseURL.search = params.toString();
    return baseURL.toString();
}

export const getCostcoTireBooking = async () => {
   const dates = nextSevenDays();
   
   try {
     const allSlots = [];
     
     for (const date of dates) {
       const apiUrl = buildRequestForDate(date);
       console.log(`Fetching slots for ${date.toDateString()}: ${apiUrl}`);
       
       const response = await axios.get(apiUrl);
       allSlots.push({
         date: date.toDateString(),
         slots: response.data
       });
     }
     
     return {
       success: true,
       dateRange: `${dates[0].toDateString()} - ${dates[dates.length - 1].toDateString()}`,
       results: allSlots
     };
   } catch (error) {
     console.error('Error fetching Costco tire booking slots:', error.message);
     return {
       success: false,
       error: error.message,
       dateRange: `${dates[0].toDateString()} - ${dates[dates.length - 1].toDateString()}`
     };
   }
};
