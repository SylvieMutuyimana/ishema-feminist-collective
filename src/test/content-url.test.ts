import { describe, expect, it } from 'vitest';
import { isSafeContentUrl } from '@/lib/social';
describe('approved content links',()=>{
 it('allows uploaded PDFs and images as well as external web links',()=>{for(const url of ['/media/approved-document.pdf','/media/approved-image.png','https://example.org/resource'])expect(isSafeContentUrl(url)).toBe(true);});
 it('rejects script URLs, traversal and other local paths',()=>{for(const url of ['javascript:alert(1)','//external.example/file.pdf','/media/../private.json','/api/local/export','/media/script.svg'])expect(isSafeContentUrl(url)).toBe(false);});
});
