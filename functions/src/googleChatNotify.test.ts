import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import axios from 'axios';
import { pushToGoogleChat } from './lib/googleChatNotify';

vi.mock('axios', () => ({ default: { post: vi.fn() } }));
const post = vi.mocked(axios.post);
const url = 'https://chat.example.test/webhook';
const cards = [{ cardId: 'synthetic', card: { sections: [] } }];
const refusal = (status: number, retryAfter?: string) => ({ response: { status, headers: { 'retry-after': retryAfter } } });

beforeEach(() => {
  post.mockReset();
  vi.useFakeTimers();
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

it('retries the original card after Retry-After instead of swapping to text', async () => {
  post.mockRejectedValueOnce(refusal(429, '2')).mockResolvedValueOnce({status: 200});
  const result = pushToGoogleChat(url, 'test', cards);
  await vi.advanceTimersByTimeAsync(1999);
  expect(post).toHaveBeenCalledTimes(1);
  await vi.runAllTimersAsync();
  await result;
  expect(post).toHaveBeenCalledTimes(2);
  expect(post.mock.calls[1][1]).toEqual(post.mock.calls[0][1]);
  expect(post.mock.calls[1][1]).toHaveProperty('cardsV2');
});

it('does not keep sending or use text fallback if throttling persists', async () => {
  post.mockRejectedValue(refusal(429));
  const result = pushToGoogleChat(url, 'test', cards);
  await vi.runAllTimersAsync();
  await result;
  expect(post).toHaveBeenCalledTimes(2);
  expect(console.error).toHaveBeenCalledOnce();
});

it('does not retry before a Retry-After longer than the time budget', async () => {
  post.mockRejectedValue(refusal(429, '60'));
  await pushToGoogleChat(url, 'test', cards);
  expect(post).toHaveBeenCalledOnce();
});

it('still sends the text fallback when the card is rejected with HTTP 400', async () => {
  post.mockRejectedValueOnce(refusal(400)).mockResolvedValueOnce({status: 200});
  await pushToGoogleChat(url, 'test', cards);
  expect(post).toHaveBeenCalledTimes(2);
  expect(post.mock.calls[1][1]).not.toHaveProperty('cardsV2');
  expect(JSON.stringify(post.mock.calls[1][1])).toContain('卡片被 Google Chat 拒收');
});

it('sends the text fallback without blaming the card when Google Chat is down', async () => {
  post.mockRejectedValueOnce(refusal(503)).mockResolvedValueOnce({status: 200});
  await pushToGoogleChat(url, 'test', cards);
  expect(post).toHaveBeenCalledTimes(2);
  expect(JSON.stringify(post.mock.calls[1][1])).toContain('卡片這次沒有送成功');
});
