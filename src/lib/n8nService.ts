import axios, { AxiosError } from 'axios';

export interface N8NResponse {
  success: boolean;
  data?: any;
  message?: string;
  error?: string;
}

export interface SendMessageParams {
  message: string;
  webhookUrl: string;
}

/**
 * Send a message to the n8n webhook
 * @param params - Parameters including message and webhook URL
 * @returns N8N response with success status and data
 */
export async function sendToN8N(params: SendMessageParams): Promise<N8NResponse> {
  const { message, webhookUrl } = params;

  try {
    if (!webhookUrl) {
      throw new Error('Webhook URL is not configured. Please set N8N_WEBHOOK_URL.');
    }

    const response = await axios.post(
      webhookUrl,
      { message },
      {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 30000, // 30 seconds timeout
      }
    );

    // Handle various response formats
    const data = response.data;
    
    // Check if response has a message or output field
    const aiMessage = data.message || data.output || data.reply || data.response || 'No response from n8n';
    
    return {
      success: true,
      data: {
        message: typeof aiMessage === 'string' ? aiMessage : JSON.stringify(aiMessage),
        rawData: data,
      },
      message: 'Message sent successfully',
    };
  } catch (error) {
    const axiosError = error as AxiosError;
    
    console.error('N8N Error:', {
      status: axiosError.response?.status,
      statusText: axiosError.response?.statusText,
      data: axiosError.response?.data,
      message: axiosError.message,
    });

    return {
      success: false,
      error: axiosError.response?.status === 404 
        ? 'Webhook endpoint not found. Please check your N8N_WEBHOOK_URL.'
        : axiosError.message || 'Failed to send message to n8n',
    };
  }
}

/**
 * Get the configured webhook URL from environment or config
 */
export function getWebhookUrl(): string {
  // Try multiple possible env variable names
  return (
    process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL ||
    process.env.N8N_WEBHOOK_URL ||
    ''
  );
}
