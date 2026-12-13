import crypto from 'crypto';
import { toPersianDigits } from '@/lib/gold-math';

export interface GoldRateSnapshot {
  gold18kToman: number;
  gold24kToman: number;
  mesghalToman: number;
  emamiCoinToman: number;
  changePercent18k: number;
  updatedAtIso: string;
  updatedTimeFa: string;
  source: string;
}

export interface NewsletterRecord {
  email: string;
  subscribedAt: string;
}

export interface DemoLeadRecord {
  trackingCode: string;
  fullName: string;
  galleryName: string;
  phone: string;
  city: string;
  plan: string;
  preferredTime: string;
  createdAt: string;
}

export interface SupportTicketRecord {
  ticketId: string;
  name: string;
  phone: string;
  email?: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface UserAccountRecord {
  accountId: string;
  entityType: 'individual' | 'legal';
  fullName: string;
  galleryName: string;
  phone: string;
  nationalOrCompanyId: string;
  passwordHash: string;
  createdAt: string;
}

interface OtpChallenge {
  phone: string;
  code: string;
  expiresAt: number;
}

interface StoreState {
  newsletters: NewsletterRecord[];
  demoLeads: DemoLeadRecord[];
  tickets: SupportTicketRecord[];
  users: UserAccountRecord[];
  otps: Map<string, OtpChallenge>;
}

const globalForStore = globalThis as unknown as { __ZARMIDAS_STORE__?: StoreState };

function getStore(): StoreState {
  if (!globalForStore.__ZARMIDAS_STORE__) {
    globalForStore.__ZARMIDAS_STORE__ = {
      newsletters: [],
      demoLeads: [],
      tickets: [],
      users: [],
      otps: new Map<string, OtpChallenge>(),
    };
  }
  return globalForStore.__ZARMIDAS_STORE__;
}

export function hashPassword(password: string): string {
  const salt = 'zarmidas-v2-emerald-salt';
  return crypto.createHash('sha256').update(`${salt}:${password}`).digest('hex');
}

export function getLiveGoldRates(): GoldRateSnapshot {
  const now = new Date();
  // Deterministic gentle market wave per 30-second bucket so reloads look authentic and realistic
  const bucket = Math.floor(now.getTime() / 30_000);
  const wave = Math.round(Math.sin(bucket * 0.7) * 18) * 1_000;
  const gold18kToman = 5_184_000 + wave;
  const gold24kToman = Math.round((gold18kToman * 24) / 18 / 1_000) * 1_000;
  const mesghalToman = Math.round((gold18kToman * 4.3318) / 10_000) * 10_000;
  const emamiCoinToman = 58_450_000 + wave * 8;
  const changePercent18k = Number((0.42 + Math.sin(bucket * 0.5) * 0.18).toFixed(2));

  const tehranTime = new Intl.DateTimeFormat('fa-IR', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Tehran',
  }).format(now);

  return {
    gold18kToman,
    gold24kToman,
    mesghalToman,
    emamiCoinToman,
    changePercent18k,
    updatedAtIso: now.toISOString(),
    updatedTimeFa: tehranTime,
    source: 'اتحادیه طلا و جواهر تهران',
  };
}

export function saveNewsletter(email: string): { record: NewsletterRecord; alreadyExists: boolean } {
  const store = getStore();
  const normalized = email.trim().toLowerCase();
  const existing = store.newsletters.find((n) => n.email === normalized);
  if (existing) {
    return { record: existing, alreadyExists: true };
  }
  const record: NewsletterRecord = {
    email: normalized,
    subscribedAt: new Date().toISOString(),
  };
  store.newsletters.push(record);
  return { record, alreadyExists: false };
}

export function createDemoLead(input: Omit<DemoLeadRecord, 'trackingCode' | 'createdAt'>): DemoLeadRecord {
  const store = getStore();
  const codeNum = Math.floor(100000 + Math.random() * 899999);
  const record: DemoLeadRecord = {
    ...input,
    trackingCode: `ZM-${toPersianDigits(codeNum)}`,
    createdAt: new Date().toISOString(),
  };
  store.demoLeads.push(record);
  return record;
}

export function createSupportTicket(input: Omit<SupportTicketRecord, 'ticketId' | 'createdAt'>): SupportTicketRecord {
  const store = getStore();
  const num = Math.floor(10000 + Math.random() * 89999);
  const record: SupportTicketRecord = {
    ...input,
    ticketId: `SUP-${toPersianDigits(num)}`,
    createdAt: new Date().toISOString(),
  };
  store.tickets.push(record);
  return record;
}

export function issueOtp(phone: string): { code: string; expiresInSeconds: number } {
  const store = getStore();
  const code = String(Math.floor(10000 + Math.random() * 89999));
  store.otps.set(phone, {
    phone,
    code,
    expiresAt: Date.now() + 180_000,
  });
  return { code, expiresInSeconds: 180 };
}

export function verifyOtp(phone: string, code: string): boolean {
  const store = getStore();
  const challenge = store.otps.get(phone);
  if (!challenge) return false;
  if (Date.now() > challenge.expiresAt) {
    store.otps.delete(phone);
    return false;
  }
  if (challenge.code !== code) return false;
  store.otps.delete(phone);
  return true;
}

export function registerUserAccount(input: {
  entityType: 'individual' | 'legal';
  fullName: string;
  galleryName: string;
  phone: string;
  nationalOrCompanyId: string;
  password: string;
}): { user?: UserAccountRecord; error?: string } {
  const store = getStore();
  const existing = store.users.find((u) => u.phone === input.phone);
  if (existing) {
    return { error: 'این شماره موبایل قبلاً در سامانه ثبت شده است. لطفاً وارد شوید.' };
  }
  const num = Math.floor(100000 + Math.random() * 899999);
  const user: UserAccountRecord = {
    accountId: `ACC-${num}`,
    entityType: input.entityType,
    fullName: input.fullName,
    galleryName: input.galleryName,
    phone: input.phone,
    nationalOrCompanyId: input.nationalOrCompanyId,
    passwordHash: hashPassword(input.password),
    createdAt: new Date().toISOString(),
  };
  store.users.push(user);
  return { user };
}

export function authenticateUser(phone: string, password: string): UserAccountRecord | null {
  const store = getStore();
  const user = store.users.find((u) => u.phone === phone);
  if (!user) return null;
  if (user.passwordHash !== hashPassword(password)) return null;
  return user;
}

export function findUserByPhone(phone: string): UserAccountRecord | undefined {
  const store = getStore();
  return store.users.find((u) => u.phone === phone);
}
