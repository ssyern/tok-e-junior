import { useState } from 'react';
import { ArrowUpRight, Camera, MoveHorizontal, MessageCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import aircond from '@/assets/aircond.png.asset.json';
import elektrik from '@/assets/elektrik.png.asset.json';
import paip from '@/assets/paip.png.asset.json';
import tangki from '@/assets/tangki-air.png.asset.json';
import cctv from '@/assets/cctv.png.asset.json';
import { whatsappUrl } from '@/lib/booking';

const items = [
  { category: 'Aircond', title: 'Sejukkan ruang anda.', detail: 'Servis, cuci & pemasangan aircond.', image: aircond.url },
  { category: 'Elektrik & Wiring', title: 'Terang. Kemas. Selesa.', detail: 'Wiring, plug & troubleshooting elektrik.', image: elektrik.url },
  { category: 'Paip & Maintenance', title: 'Baik pulih, rasa lega.', detail: 'Plumbing, welding & maintenance rumah.', image: paip.url },
  { category: 'CCTV', title: 'Pantau rumah dengan mudah.', detail: 'Pemasangan & penyelenggaraan CCTV.', image: cctv.url },
  { category: 'Tangki Air', title: 'Tangki terjaga, rumah selesa.', detail: 'Servis tangki air rumah.', image: tangki.url },
];

export function ServiceGallery({ category }: { category: string }) {
  const [selected, setSelected] = useState<(typeof items)[number] | null>(null);
  const [split, setSplit] = useState(50);
  const visible = category === 'Semua' ? items : items.filter(item => item.category === category);
  return <>
    <p className="gallery-disclaimer">Kenali servis TEJ melalui ilustrasi. Semua imej di bawah bukan gambar kerja sebenar.</p>
    <div className="gallery-cards" aria-label="Ilustrasi servis TEJ">
      {visible.map(item => <button className="gallery-card" key={item.category} onClick={() => { setSelected(item); setSplit(50); }} aria-label={`Lihat ilustrasi ${item.category}`}>
        <div className="gallery-card-image"><img src={item.image} alt={`Ilustrasi servis ${item.category}, bukan kerja TEJ sebenar`} loading="lazy" width={1792} height={1008}/><span className="gallery-image-label">ILUSTRASI</span><span className="gallery-expand"><ArrowUpRight size={20}/></span></div>
        <div className="gallery-card-copy"><span>{item.category}</span><h3>{item.title}</h3><p>{item.detail}</p><small>Tekan untuk lihat lebih dekat <ArrowUpRight size={13}/></small></div>
      </button>)}
    </div>
    <div className="gallery-real-note"><Camera size={26}/><div><h3>Gambar kerja TEJ akan menyusul.</h3><p>Ruang ini akan diisi dengan gambar sebelum & selepas sebenar. Buat masa ini, kami hanya paparkan ilustrasi.</p></div><a href="#booking">Bincang masalah anda<ArrowUpRight size={17}/></a></div>
    <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}>
      <DialogContent className="gallery-dialog">
        <DialogTitle>{selected?.category} — ilustrasi servis</DialogTitle>
        <DialogDescription>Imej janaan, bukan kerja TEJ sebenar. Perbandingan ini hanya menunjukkan perubahan tona imej, bukan hasil servis.</DialogDescription>
        {selected && <><div className="comparison gallery-comparison"><img src={selected.image} alt={`Ilustrasi ${selected.category}`} width={1792} height={1008}/><div className="comparison-before" style={{clipPath:`inset(0 ${100-split}% 0 0)`}}><img src={selected.image} alt="Simulasi tona gelap pada imej yang sama" width={1792} height={1008}/></div><span className="before-label">TONA GELAP · SIMULASI</span><span className="after-label">IMEJ ASAL · ILUSTRASI</span><div className="slider-line" style={{left:`${split}%`}}><span><MoveHorizontal size={20}/></span></div><input type="range" min="0" max="100" value={split} aria-label="Bandingkan tona ilustrasi" onChange={e=>setSplit(Number(e.target.value))}/></div><p className="gallery-slider-hint">Seret ke kiri atau kanan, atau gunakan kekunci anak panah.</p><a className="button whatsapp" href={whatsappUrl(`Salam TEJ! Saya nak tanya tentang servis ${selected.category}. Boleh berikan sebut harga?`)} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Tanya tentang servis ini<ArrowUpRight size={17}/></a></>}
      </DialogContent>
    </Dialog>
  </>;
}
