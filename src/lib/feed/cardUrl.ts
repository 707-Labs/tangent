/** Keep browser preload and feed requests on the same URL and cache key. */
export function cardUrl(title: string, immediate: boolean): string {
	return `/api/card?title=${encodeURIComponent(title)}${immediate ? '&image=summary' : ''}`;
}
