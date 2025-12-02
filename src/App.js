'use client'

import { useState } from 'react'

export default function MenuList() {
  const [selectedCategory, setSelectedCategory] = useState('Semua')

  const MENU_DATA = [
    // --- KALIMANTAN ---
    { 
      id: 27, name: 'Soto Banjar', category: 'Kalimantan', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Soto_Banjar_ketupat.jpg/640px-Soto_Banjar_ketupat.jpg', 
      desc: 'Soto khas Banjar dengan kuah berempah harum (kayu manis, cengkeh), disajikan dengan ketupat dan perkedel.' 
    },
    { 
      id: 28, name: 'Bubur Pedas', category: 'Kalimantan', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Bubur_100618-4100_sbs.jpg/640px-Bubur_100618-4100_sbs.jpg', 
      desc: 'Bubur tradisional Sambas yang unik karena dimasak dengan daun kesum, pakis, dan jagung. Rasanya gurih segar.' 
    },
    { 
      id: 29, name: 'Chai Kue (Choi Pan)', category: 'Kalimantan', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Chai_Kek_01.jpg/640px-Chai_Kek_01.jpg', 
      desc: 'Kue kukus kulit beras tipis kenyal berisi bengkuang atau kucai, disiram minyak bawang putih goreng.' 
    },
    { 
      id: 30, name: 'Mie Kepiting Pontianak', category: 'Kalimantan', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Yam_iem_mie_khas_pontianak.jpg/640px-Yam_iem_mie_khas_pontianak.jpg', 
      desc: 'Mie keriting (Yam Mian) dengan topping melimpah: capit kepiting, bakso ikan, dan pangsit goreng.' 
    },
    { 
      id: 31, name: 'Ketupat Kandangan', category: 'Kalimantan', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Ketupat_Kandangan.jpg/640px-Ketupat_Kandangan.jpg', 
      desc: 'Ketupat tekstur kasar khas Kandangan disiram kuah santan kental, lauk utamanya ikan gabus (haruan) asap.' 
    },
    { 
      id: 32, name: 'Amplang', category: 'Kalimantan', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Amplang_ikan_Kotabaru.jpg/640px-Amplang_ikan_Kotabaru.jpg', 
      desc: 'Kerupuk ikan tenggiri asli berbentuk bulat/kuku macan. Teksturnya renyah dan rasa ikannya sangat kuat.' 
    },
    { 
      id: 33, name: 'Lempok Durian', category: 'Kalimantan', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Lempuk_Durian_-_Bengkulu_IMG_20220530_043419_834.jpg/640px-Lempuk_Durian_-_Bengkulu_IMG_20220530_043419_834.jpg', 
      desc: 'Dodol durian premium (100% durian) tanpa campuran tepung. Legit, manis, dan wangi khas durian.' 
    },
    { 
      id: 34, name: 'Patin Bakar Bambu', category: 'Kalimantan', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Ikan_Patin_Bakar.jpg/640px-Ikan_Patin_Bakar.jpg', 
      desc: 'Ikan patin berbumbu rempah kuning yang dimasukkan ke dalam bambu lalu dibakar di atas bara api.' 
    },

    // --- SUMATERA ---
    { 
      id: 1, name: 'Rendang', category: 'Sumatera', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Rendang_Padang_-_Padang_Restaurant.jpg/640px-Rendang_Padang_-_Padang_Restaurant.jpg', 
      desc: 'Daging sapi dimasak lama dengan santan dan rempah hingga kering, hitam, dan bumbu meresap sempurna.' 
    },
    { 
      id: 2, name: 'Pempek', category: 'Sumatera', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Pempek_Palembang.jpg/640px-Pempek_Palembang.jpg', 
      desc: 'Olahan ikan tenggiri dan sagu yang digoreng, disajikan dengan kuah cuko pedas asam manis.' 
    },
    { 
      id: 3, name: 'Mie Aceh', category: 'Sumatera', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Mie_Aceh_Sagor.jpg/640px-Mie_Aceh_Sagor.jpg', 
      desc: 'Mie kuning tebal dengan kuah kari kental pedas, biasa disajikan dengan daging kambing atau kepiting.' 
    },

    // --- JAWA ---
    { 
      id: 9, name: 'Nasi Goreng', category: 'Jawa', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Nasi-Goreng.jpg/640px-Nasi-Goreng.jpg', 
      desc: 'Nasi digoreng dengan bumbu bawang dan kecap manis khas Jawa, dilengkapi telur dan kerupuk.' 
    },
    { 
      id: 10, name: 'Gudeg', category: 'Jawa', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Nasi_Gudeg.jpg/640px-Nasi_Gudeg.jpg', 
      desc: 'Nangka muda dimasak sangat lama dengan santan dan gula aren hingga coklat gelap, rasanya manis gurih.' 
    },
    { 
      id: 11, name: 'Rawon', category: 'Jawa', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Nasi_Rawon.jpg/640px-Nasi_Rawon.jpg', 
      desc: 'Sup daging sapi khas Jawa Timur dengan kuah hitam pekat dari buah kluwek.' 
    },

    // --- SULAWESI ---
    { 
      id: 35, name: 'Coto Makassar', category: 'Sulawesi', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Coto_Makassar.jpg/640px-Coto_Makassar.jpg', 
      desc: 'Soto jeroan dan daging sapi rebus lama, kuah kental dicampur kacang tanah sangrai.' 
    },
    { 
      id: 42, name: 'Klappertaart', category: 'Sulawesi', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Klapertart.jpg/640px-Klapertart.jpg', 
      desc: 'Kue kelapa muda khas Manado pengaruh Belanda. Bahan dasar kelapa, susu, telur, dan kenari.' 
    },

    // --- BALI & NUSA TENGGARA ---
    { 
      id: 19, name: 'Ayam Betutu', category: 'Bali & Nusa Tenggara', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Ayam_Betutu_Khas_Gilimanuk_Bali.jpg/640px-Ayam_Betutu_Khas_Gilimanuk_Bali.jpg', 
      desc: 'Ayam utuh dibumbui base genep super pedas khas Bali, dipanggang/dikukus berjam-jam.' 
    },
    { 
      id: 20, name: 'Sate Lilit', category: 'Bali & Nusa Tenggara', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Sate_Lilit_Bali.jpg/640px-Sate_Lilit_Bali.jpg', 
      desc: 'Daging ikan/ayam cincang dicampur parutan kelapa dan bumbu Bali, dililitkan di batang serai.' 
    },

    // --- PAPUA ---
    { 
      id: 43, name: 'Papeda', category: 'Maluku & Papua', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Papeda%2C_Kuah_Kuning%2C_Ikan_Tude_Bakar.jpg/640px-Papeda%2C_Kuah_Kuning%2C_Ikan_Tude_Bakar.jpg', 
      desc: 'Bubur sagu lengket seperti lem, makanan pokok yang disantap dengan ikan kuah kuning asam segar.' 
    },
    { 
      id: 45, name: 'Kue Lontar', category: 'Maluku & Papua', 
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Egg_tart_2008.jpg/640px-Egg_tart_2008.jpg', 
      desc: 'Pie susu (Milk Pie) khas Papua yang dicetak di piring keramik besar. Lembut dan manis.' 
    },
  ]

  const categories = ['Semua', 'Sumatera', 'Jawa', 'Kalimantan', 'Sulawesi', 'Bali & Nusa Tenggara', 'Maluku & Papua']

  const filteredItems = selectedCategory === 'Semua' 
    ? MENU_DATA 
    : MENU_DATA.filter(item => item.category === selectedCategory)

  return (
    <div style={{ fontFamily: '"Courier New", Courier, monospace', padding: '0', backgroundColor: '#fff', minHeight: '100vh', color: 'black' }}>
      
      {/* HEADER */}
      <div style={{ borderBottom: '5px solid black', padding: '20px' }}>
         <h1 style={{ textTransform: 'uppercase', fontSize: '32px', fontWeight: '900', margin: 0 }}>
          LIST KULINER NUSANTARA
        </h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'row', minHeight: 'calc(100vh - 100px)' }}>
        
        {/* SIDEBAR KATEGORI (KIRI) */}
        <div style={{ width: '260px', borderRight: '5px solid black', backgroundColor: '#eeeeee', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '20px', borderBottom: '3px solid black', fontWeight: 'bold', fontSize: '20px', backgroundColor: 'black', color: 'white' }}>
            WILAYAH
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {categories.map(cat => (
              <li key={cat}>
                <button 
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '15px 20px',
                    border: 'none',
                    borderBottom: '2px solid black',
                    backgroundColor: selectedCategory === cat ? 'white' : 'transparent',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    fontWeight: 'bold',
                    fontSize: '14px',
                    textTransform: 'uppercase',
                    color: selectedCategory === cat ? 'black' : '#555'
                  }}
                >
                  {selectedCategory === cat ? '▶ ' : ''} {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* LIST MAKANAN (KANAN) */}
        <div style={{ flex: 1, padding: '20px', backgroundColor: '#fff' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px' }}>
            
            {filteredItems.map(item => (
              <div key={item.id} style={{ border: '4px solid black', display: 'flex', flexDirection: 'column' }}>
                {/* GAMBAR */}
                <div style={{ width: '100%', height: '220px', borderBottom: '4px solid black', overflow: 'hidden', backgroundColor: '#f0f0f0' }}>
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    // Fallback jika gambar gagal load
                    onError={(e) => {
                      e.target.onerror = null; 
                      e.target.src = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/600px-No_image_available.svg.png';
                    }}
                  />
                </div>
                
                {/* TEKS */}
                <div style={{ padding: '15px', flex: 1, backgroundColor: 'white' }}>
                  <h3 style={{ margin: '0 0 10px 0', fontSize: '22px', fontWeight: '900', textTransform: 'uppercase', textDecoration: 'underline' }}>
                    {item.name}
                  </h3>
                  <div style={{ marginBottom: '15px' }}>
                    <span style={{ border: '2px solid black', padding: '4px 8px', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', backgroundColor: '#eee' }}>
                      📍 {item.category}
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.4', fontWeight: '500' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}

            {filteredItems.length === 0 && (
              <div style={{ padding: '40px', border: '4px dashed black', textAlign: 'center', gridColumn: '1 / -1', fontSize: '20px', fontWeight: 'bold' }}>
                BELUM ADA DATA UNTUK KATEGORI INI.
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  )
}