/**
 * Service layer (mock implementations).
 * UI components call these interfaces / the Demo Store — never scatter demo
 * data through components. To go live, replace each mock with a real API
 * client (server authentication, database, etc.) keeping the same signatures.
 */
export interface MemberService { list(): Promise<unknown>; getById(id: string): Promise<unknown>; }
export interface ApplicationService { approve(id: string): Promise<unknown>; reject(id: string, reason?: string): Promise<unknown>; }
export interface EnquiryService { create(input: unknown): Promise<unknown>; updateStatus(id: string, status: string): Promise<unknown>; }
export interface NotificationService { listForMember(id: string): Promise<unknown>; }
export interface AdminService { stats(): Promise<unknown>; }
export interface SettingsService { get(): Promise<unknown>; update(patch: unknown): Promise<unknown>; }

/** Mock services — the real demo implementations live in lib/store.tsx. */
export const memberService: MemberService = { list: async () => [], getById: async () => null };
export const applicationService: ApplicationService = { approve: async () => null, reject: async () => null };
export const enquiryService: EnquiryService = { create: async () => null, updateStatus: async () => null };
export const notificationService: NotificationService = { listForMember: async () => [] };
export const adminService: AdminService = { stats: async () => null };
export const settingsService: SettingsService = { get: async () => null, update: async () => null };
