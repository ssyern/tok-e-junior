import { z } from 'zod';
export const serviceNames = ['Aircond', 'Elektrik & Wiring', 'Paip & Maintenance', 'CCTV', 'Tangki Air'] as const;
export const jobSchema = z.object({service: z.enum(serviceNames), problem: z.string().trim().min(3, 'Ceritakan masalah anda (minimum 3 aksara).').max(500)});
export const contactSchema = z.object({name: z.string().trim().min(2, 'Masukkan nama anda.').max(100), phone: z.string().trim().regex(/^(\+?60|0)1[0-9 -]{7,13}$/, 'Masukkan nombor telefon Malaysia yang sah.'), state: z.enum(['Selangor','Kuala Lumpur']), area: z.string().trim().min(2, 'Masukkan kawasan anda.').max(100), address: z.string().trim().min(5, 'Masukkan alamat penuh.').max(300), date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Pilih tarikh.').refine(v => v >= localDate(), 'Pilih tarikh hari ini atau akan datang.'), time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Pilih masa.')});
export const bookingSchema = jobSchema.extend(contactSchema.shape);
export type Booking = z.infer<typeof bookingSchema>;
export function localDate() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
export function whatsappUrl(message: string) { return `https://wa.me/601128195645?text=${encodeURIComponent(z.string().trim().min(1).max(2500).parse(message))}`; }
export function bookingMessage(input: Booking) { const d = bookingSchema.parse(input); return `Salam TEJ! Saya nak buat booking.\n\nServis: ${d.service}\nMasalah: ${d.problem}\nNama: ${d.name}\nTelefon: ${d.phone}\nNegeri: ${d.state}\nKawasan: ${d.area}\nAlamat: ${d.address}\nTarikh pilihan: ${d.date}\nMasa pilihan: ${d.time}\n\nBoleh sahkan masa dan sebut harga?`; }
