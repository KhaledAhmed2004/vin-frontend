
import { API_BASE_URL } from '@/services/api'; 

export const sendVinReportByEmail = async (
  email: string, 
  vinNumber: string, 
  reportData: any,
) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/email/send-vin-report`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        vinNumber,
        reportData,
      }),
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to send email');
    }
    
    return data;
  } catch (error) {
    console.error('Error sending VIN report email:', error);
    throw error;
  }
};