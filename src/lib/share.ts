import { Prompt } from '../types';
import { trackEvent } from './analytics';

const MAX_URL_PROMPT_CHARS = 3200;

export function buildFormattedPromptPayload(prompt: Prompt, includeLinks = true): string {
  const sections: string[] = [prompt.promptText.trim()];

  if (includeLinks) {
    const externalLinks = prompt.referenceMedia.filter((m) => m.type === 'link');
    if (externalLinks.length > 0) {
      const linkLines = externalLinks
        .map((item) => `- ${item.title}: ${item.url}`)
        .join('\n');
      sections.push(`\nReference Links:\n${linkLines}`);
    }
  }

  return sections.join('\n');
}

export function hasBinaryReferenceMedia(prompt: Prompt): boolean {
  return prompt.referenceMedia.some((m) => m.type === 'image' || m.type === 'video');
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to execCommand below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export async function copyPrompt(prompt: Prompt): Promise<boolean> {
  const payload = buildFormattedPromptPayload(prompt, true);
  const success = await copyTextToClipboard(payload);
  if (success) {
    trackEvent('prompt_copy', { promptId: prompt.id, slug: prompt.slug });
  }
  return success;
}

export interface AIShareResult {
  url: string;
  truncatedForUrl: boolean;
  copiedFullToClipboard: boolean;
  requiresManualMediaUpload: boolean;
}

function buildPrefilledText(prompt: Prompt): { text: string; truncated: boolean } {
  const full = buildFormattedPromptPayload(prompt, true);
  if (full.length <= MAX_URL_PROMPT_CHARS) {
    return { text: full, truncated: false };
  }
  return {
    text: `${full.slice(0, MAX_URL_PROMPT_CHARS - 120)}\n\n[Full prompt copied to your clipboard — paste to replace if needed.]`,
    truncated: true,
  };
}

export function getChatGPTShareUrl(prompt: Prompt): { url: string; truncated: boolean } {
  const { text, truncated } = buildPrefilledText(prompt);
  return {
    url: `https://chatgpt.com/?q=${encodeURIComponent(text)}`,
    truncated,
  };
}

export function getClaudeShareUrl(prompt: Prompt): { url: string; truncated: boolean } {
  const { text, truncated } = buildPrefilledText(prompt);
  return {
    url: `https://claude.ai/new?q=${encodeURIComponent(text)}`,
    truncated,
  };
}

export async function prepareAIShare(
  platform: 'chatgpt' | 'claude',
  prompt: Prompt
): Promise<AIShareResult> {
  const { url, truncated } =
    platform === 'chatgpt' ? getChatGPTShareUrl(prompt) : getClaudeShareUrl(prompt);

  let copiedFullToClipboard = false;
  if (truncated) {
    copiedFullToClipboard = await copyTextToClipboard(buildFormattedPromptPayload(prompt, true));
  }

  trackEvent(platform === 'chatgpt' ? 'share_chatgpt' : 'share_claude', {
    promptId: prompt.id,
    slug: prompt.slug,
  });

  return {
    url,
    truncatedForUrl: truncated,
    copiedFullToClipboard,
    requiresManualMediaUpload: hasBinaryReferenceMedia(prompt),
  };
}
