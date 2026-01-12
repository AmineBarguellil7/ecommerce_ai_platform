const ai = require('ai');
console.log('AI Exports:', Object.keys(ai));
try {
    const openai = require('@ai-sdk/openai');
    console.log('OpenAI Exports:', Object.keys(openai));
} catch (e) {
    console.log('OpenAI SDK not found or error:', e.message);
}
