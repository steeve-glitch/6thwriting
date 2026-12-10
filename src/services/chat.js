/**
 * Talks to the book helper through this site's own Worker (worker/index.js),
 * which holds the Gemini key and builds the system prompt.
 */
const FALLBACK = "I'm having a little trouble thinking right now. Can you ask that again?";

export const askHelper = async (history, userMessage, context) => {
    try {
        const res = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
                // Drop the canned greeting: it was never a real model turn.
                history: history.slice(1).map(({ role, text }) => ({ role, text })),
                message: userMessage,
                context: {
                    studentName: context.studentName || '',
                    book: context.book || '',
                    activity: context.activity || '',
                    data: context.data || '',
                },
            }),
        });
        const body = await res.json().catch(() => null);
        return body?.reply || FALLBACK;
    } catch (error) {
        console.error('Chat error:', error);
        return FALLBACK;
    }
};
