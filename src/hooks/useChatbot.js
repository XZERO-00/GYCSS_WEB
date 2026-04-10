import { useState } from 'react';
import { sendChatMessage } from '../services/chatbotService';
export default function useChatbot(){
  const [messages, setMessages] = useState([]);
  async function send(msg){ const res = await sendChatMessage(msg); setMessages(m=>[...m, {role:'bot', text:res.reply}]); }
  return { messages, send };
}
