import { describe, it, expect } from 'vitest';
import { bookingSchema, jobSchema, bookingMessage, whatsappUrl, localDate } from '../lib/booking';
const valid={service:'Aircond' as const,problem:'Aircond tak sejuk',name:'Aina',phone:'01128195645',state:'Selangor' as const,area:'Semenyih',address:'12 Jalan Semenyih',date:localDate(),time:'14:00'};
describe('Peraturan booking TEJ',()=>{
 it('memerlukan servis dan masalah sebelum meneruskan',()=>{expect(jobSchema.safeParse({...valid,problem:''}).success).toBe(false);expect(jobSchema.safeParse(valid).success).toBe(true)});
 it('hanya menerima Selangor dan KL',()=>{expect(bookingSchema.safeParse({...valid,state:'Johor'}).success).toBe(false);expect(bookingSchema.safeParse({...valid,state:'Kuala Lumpur'}).success).toBe(true)});
 it('menolak nombor telefon tidak sah',()=>{expect(bookingSchema.safeParse({...valid,phone:'abc'}).success).toBe(false);expect(bookingSchema.safeParse(valid).success).toBe(true)});
 it('memerlukan alamat dan masa serta menolak tarikh lampau',()=>{expect(bookingSchema.safeParse({...valid,address:'',time:''}).success).toBe(false);expect(bookingSchema.safeParse({...valid,date:'2020-01-01'}).success).toBe(false)});
 it('menyusun semua butiran untuk pemilik di WhatsApp tanpa mengesahkan booking',()=>{const message=bookingMessage(valid);for(const v of Object.values(valid))expect(message).toContain(v);expect(message).toContain('Boleh sahkan masa dan sebut harga?');const url=new URL(whatsappUrl(message));expect(url.pathname).toBe('/601128195645');expect(url.searchParams.get('text')).toBe(message)});
 it('mengenkod mesej untuk mengelakkan parameter tambahan',()=>{const url=new URL(whatsappUrl('Paip bocor & nama=Aina #rumah'));expect([...url.searchParams.keys()]).toEqual(['text']);expect(url.searchParams.get('text')).toBe('Paip bocor & nama=Aina #rumah')});
});
