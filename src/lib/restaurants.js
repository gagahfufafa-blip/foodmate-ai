export const categories = ['Ayam', 'Mie', 'Sehat', 'Pedas'];

export const restaurants = [
  {
    id: 1,
    nama: 'Ayam Hijau Sambal Matah',
    alamat: 'Jl. Sudirman No. 14, Jakarta',
    rating: 4.8,
    maps_link: 'https://maps.google.com/?q=Jl.+Sudirman+Jakarta',
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=1200&q=80',
    menus: [
      { id: 1, nama_menu: 'Ayam Geprek Sambal Ijo', harga: 18000, kategori: 'Ayam' },
      { id: 2, nama_menu: 'Ayam Bakar Madu', harga: 24000, kategori: 'Ayam' },
      { id: 3, nama_menu: 'Ayam Geprek Level 5', harga: 19000, kategori: 'Pedas' },
    ],
    reviews: [
      { rating: 5, komentar: 'Sambalnya segar dan porsinya pas.' },
      { rating: 4, komentar: 'Harga ramah mahasiswa.' },
    ],
  },
  {
    id: 2,
    nama: 'Mie Ayam Pak Raka',
    alamat: 'Jl. Melati No. 8, Bandung',
    rating: 4.7,
    maps_link: 'https://maps.google.com/?q=Jl.+Melati+Bandung',
    image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=1200&q=80',
    menus: [
      { id: 4, nama_menu: 'Mie Ayam Original', harga: 15000, kategori: 'Mie' },
      { id: 5, nama_menu: 'Mie Yamin Pedas', harga: 17000, kategori: 'Pedas' },
      { id: 6, nama_menu: 'Bakso Urat', harga: 20000, kategori: 'Mie' },
    ],
    reviews: [
      { rating: 5, komentar: 'Kuahnya gurih, mie-nya kenyal.' },
    ],
  },
  {
    id: 3,
    nama: 'Green Bowl Daily',
    alamat: 'Jl. Asia Afrika No. 22, Bandung',
    rating: 4.9,
    maps_link: 'https://maps.google.com/?q=Jl.+Asia+Afrika+Bandung',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80',
    menus: [
      { id: 7, nama_menu: 'Chicken Salad Bowl', harga: 28000, kategori: 'Sehat' },
      { id: 8, nama_menu: 'Tofu Veggie Rice', harga: 22000, kategori: 'Sehat' },
      { id: 9, nama_menu: 'Protein Wrap', harga: 26000, kategori: 'Sehat' },
    ],
    reviews: [
      { rating: 5, komentar: 'Fresh dan bikin kenyang lama.' },
    ],
  },
  {
    id: 4,
    nama: 'Seblak Ngebul',
    alamat: 'Jl. Kaliurang KM 5, Yogyakarta',
    rating: 4.6,
    maps_link: 'https://maps.google.com/?q=Jl.+Kaliurang+Yogyakarta',
    image: 'https://images.unsplash.com/photo-1604909052743-94e838986d24?auto=format&fit=crop&w=1200&q=80',
    menus: [
      { id: 10, nama_menu: 'Seblak Komplit', harga: 18000, kategori: 'Pedas' },
      { id: 11, nama_menu: 'Seblak Mie Ceker', harga: 20000, kategori: 'Pedas' },
      { id: 12, nama_menu: 'Nasi Padang Mini', harga: 19000, kategori: 'Pedas' },
    ],
    reviews: [
      { rating: 4, komentar: 'Level pedasnya serius.' },
    ],
  },
];

export const spinFoods = [
  { option: 'Bakso' },
  { option: 'Mie Ayam' },
  { option: 'Seblak' },
  { option: 'Ayam Geprek' },
  { option: 'Nasi Padang' },
];
