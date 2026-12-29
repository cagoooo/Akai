/**
 * 共用 Google Chat Webhook 推送 helper (v3.6.81)
 *
 * 負責將純文字與卡片式訊息 (cardsV2) 推送至 Google Chat 空間。
 * 遵循手機推播最佳實踐，確保 Payload 最外層包含 `text` 以利通知欄正常顯示。
 */

import axios from "axios";
import { literalChatText, notificationFailureDetails } from "./googleChatCardSafety";
import { withPlatformCards, withPlatformText } from "./chatPlatformLabel";

const MAX_CHAT_RETRY_WAIT_MS = 5000;
const chatPostOptions = {
    headers: { "Content-Type": "application/json" },
    timeout: 10000,
};

function responseStatus(error: unknown): number | undefined {
    return (error as {response?: {status?: number}} | undefined)?.response?.status;
}

function retryAfterMs(error: unknown): number {
    const response = (error as {response?: {headers?: Record<string, unknown>}} | undefined)?.response;
    const header = response?.headers?.["retry-after"];
    const value = typeof header === "string" ? header.trim() : "";
    if (/^\d+$/.test(value)) return Number(value) * 1000;
    const date = Date.parse(value);
    return Number.isFinite(date) ? Math.max(0, date - Date.now()) : 0;
}

async function postToGoogleChat(url: string, payload: Record<string, unknown>) {
    try {
        return await axios.post(url, payload, chatPostOptions);
    } catch (error: unknown) {
        if (responseStatus(error) !== 429) throw error;
        // Retry the same payload once, after the rate-limit window plus jitter.
        // Never retry sooner than Retry-After or block indefinitely.
        const wait = Math.max(1100, retryAfterMs(error)) + Math.floor(Math.random() * 400);
        if (wait > MAX_CHAT_RETRY_WAIT_MS) throw error;
        await new Promise(resolve => setTimeout(resolve, wait));
        return axios.post(url, payload, chatPostOptions);
    }
}

export async function pushToGoogleChat(
    webhookUrl: string | undefined,
    text: string,
    cardsV2?: any[],
    contextLabel: string = "GoogleChat"
): Promise<void> {
    if (!webhookUrl || webhookUrl === "PLACEHOLDER_NOT_CONFIGURED" || webhookUrl.trim() === "") {
        console.warn(
            `[${contextLabel}] GOOGLE_CHAT_WEBHOOK_URL 未配置或無效，略過 Google Chat 通知發送。`
        );
        return;
    }

    // 共用 Chat 空間有多個系統：摘要與卡片標題一律標出「阿凱老師教育工具集」
    text = withPlatformText(text);
    cardsV2 = withPlatformCards(cardsV2);

    const payload: any = {
        text: literalChatText(text).slice(0, 1000), // 使用者內容不得變成 Chat 提及指令
    };

    if (cardsV2 && Array.isArray(cardsV2) && cardsV2.length > 0) {
        payload.cardsV2 = cardsV2;
    }

    const url = webhookUrl.trim();
    try {
        const response = await postToGoogleChat(url, payload);
        const messageName = response.data?.name ? ` message=${response.data.name}` : "";
        console.log(`[${contextLabel}] Google Chat Notification sent successfully. status=${response.status}${messageName}`);
    } catch (error: any) {
        console.error(
            `[${contextLabel}] Failed to send Google Chat notification:`,
            notificationFailureDetails(error)
        );

        // A 429 is not a card format error; immediate fallback would hit the same limit.
        if (responseStatus(error) === 429 || !cardsV2?.length) return;
        const reason = responseStatus(error) === 400 ? "卡片被 Google Chat 拒收" : "卡片這次沒有送成功";

        try {
            const fallbackResponse = await postToGoogleChat(url, {
                text: `${literalChatText(text).slice(0, 900)}\n\n(${reason}，已改送純文字備援)`,
            });
            const fallbackMessageName = fallbackResponse.data?.name ? ` message=${fallbackResponse.data.name}` : "";
            console.log(`[${contextLabel}] Google Chat fallback text notification sent successfully. status=${fallbackResponse.status}${fallbackMessageName}`);
        } catch (fallbackError: any) {
            console.error(
                `[${contextLabel}] Failed to send Google Chat fallback text notification:`,
                notificationFailureDetails(fallbackError)
            );
        }
    }
}
