const config = {
  "providers": {
    "google": {
      "type": "google",
      "chat_endpoint": "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"
    },
       "groq": {
      "type": "openai_compatible",
      "chat_endpoint": "https://api.groq.com/openai/v1/chat/completions"
    },
    "openrouter": {
      "type": "openai_compatible",
      "chat_endpoint": "https://openrouter.ai/api/v1/chat/completions"
    },
       "mercury": {
      "type": "openai_compatible",
      "chat_endpoint": "https://api.inceptionlabs.ai/v1/chat/completions"
    },
      "internai": {
      "type": "openai_compatible",
      "chat_endpoint": "https://discovery-api.intern-ai.org.cn/v1/chat/completions"
    },
      "orcarouter": {
      "type": "openai_compatible",
      "chat_endpoint": "https://api.orcarouter.ai/v1/chat/completions"
    }
    
  },
  
  "models": [
    { "name": "Google *gemini-flash-lite-latest", "id": "gemini-flash-lite-latest", "provider": "google", "capability": "chat", "rps": 0.08 },
 
    { "name": "Openr *openrouter free", "id": "openrouter/free", "provider": "openrouter", "capability": "chat", "rps": null },
       
    { "name": "Groq *gpt-oss-120b", "id": "openai/gpt-oss-120b", "provider": "groq", "capability": "chat", "rps": 0.5 },
    
        { "name": "Internai *deepseek-v4.1-flash-1017", "id": "deepseek-v4.1-flash-1017", "provider": "internai", "capability": "chat", "rps": null },
    
     { "name": "Orca *orcarouter/free", "id": "orcarouter/free", "provider": "orcarouter", "capability": "chat", "rps": null },
    
   { "name": "Mercury *mercury-3", "id": "mercury-3", "provider": "mercury", "capability": "chat", "rps": 1 }
   
  ]
};
export default config;
