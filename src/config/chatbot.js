export const CHATBOT_CONFIG = {
  provider: 'openai',
  model: 'gpt-4o-mini',
  apiKeyEnv: 'VITE_OPENAI_KEY'
};

export function sendMessageStub(message){
  return Promise.resolve({ reply: 'Stub reply: ' + message });
}
