import { createAgentUIStreamResponse, type UIMessage } from "ai";
import { auth } from "@clerk/nextjs/server";
import { createShoppingAgent } from "@/lib/ai/shopping-agent";

export async function POST(request: Request) {
    const { messages }: { messages: any[] } = await request.json();

    // Sanitize messages to remove 'item_reference' which causes Zod errors in ToolLoopAgent
    const sanitizedMessages = messages
        .filter((m: any) => m.type !== 'item_reference') // Remove item_reference messages
        .map((m: any) => {
            // Also filter content arrays if they exist
            if (m.content && Array.isArray(m.content)) {
                return {
                    ...m,
                    content: m.content.filter((c: any) => c.type !== 'item_reference'),
                };
            }
            return m;
        }) as UIMessage[];

    console.log('[Chat API] Sanitized messages:', JSON.stringify(sanitizedMessages, null, 2));

    // Get the user's session - userId will be null if not authenticated
    const { userId } = await auth();

    // Create agent with user context (orders tool only available if authenticated)
    const agent = createShoppingAgent({ userId });

    return createAgentUIStreamResponse({
        agent,
        uiMessages: sanitizedMessages,
    });
}