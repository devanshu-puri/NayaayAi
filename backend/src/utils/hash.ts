import { createHash } from 'crypto';

export function generateHash(data: Buffer | string): string {
  return '0x' + createHash('sha256').update(data).digest('hex');
}

export function generateAadhaarHash(aadhaarNumber: string): string {
  return createHash('sha256').update(aadhaarNumber).digest('hex');
}
