import { CHATBOT_CONFIG } from '../config/chatbot';
export async function sendChatMessage(message){
  return { reply: `Echo: ${message}` };
}
