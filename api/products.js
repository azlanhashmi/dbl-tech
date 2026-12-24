const express = require('express');
const router = express.Router();

const products = [
  {
    id: 1,
    name: 'DBL Ultrabook Pro 14',
    category: 'Laptops',
    price: 245000,
    rating: 4.9,
    description: '14-inch QHD+ display, 16GB RAM, 1TB NVMe SSD, aluminum chassis.',
    image: 'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/dell-pro/pc14250/media-gallery/notebook-dell-pro-pc14250-hd-fhd-bk-gallery-1.psd?fmt=png-alpha&pscan=auto&scl=1&wid=3564&hei=2407&qlt=100,0&resMode=sharp2&size=3564,2407',
    images: [
      'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/dell-pro/pc14250/media-gallery/notebook-dell-pro-pc14250-hd-fhd-bk-gallery-1.psd?fmt=png-alpha&pscan=auto&scl=1&wid=3564&hei=2407&qlt=100,0&resMode=sharp2&size=3564,2407',
      'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/dell-pro/pc14250/media-gallery/notebook-dell-pro-pc14250-hd-fhd-bk-gallery-2.psd?fmt=png-alpha&pscan=auto&scl=1&wid=3341&hei=2023&qlt=100,0&resMode=sharp2&size=3341,2023',
      'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/dell-pro/pc14250/media-gallery/notebook-dell-pro-pc14250-hd-fhd-bk-gallery-4.psd?fmt=png-alpha&pscan=auto&scl=1&wid=3308&hei=2936&qlt=100,0&resMode=sharp2&size=3308,2936'
    ]
  },
  {
    id: 2,
    name: 'DBL Creator Workstation 16',
    category: 'Laptops',
    price: 385000,
    rating: 4.8,
    description: 'Designed for heavy rendering, video editing, and coding.',
    image: 'https://apiv2.exceldisc.com/media/33048/msi-creator-pro-m16-mobile-workstation-1.jpg',
    images: [
      'https://apiv2.exceldisc.com/media/33048/msi-creator-pro-m16-mobile-workstation-1.jpg',
      'https://apiv2.exceldisc.com/media/33049/msi-creator-pro-m16-mobile-workstation-2.jpg',
      'https://apiv2.exceldisc.com/media/33052/msi-creator-pro-m16-mobile-workstation-5.jpg'
    ]
  },
  {
    id: 3,
    name: 'DBL Apex 75 Mechanical Keyboard',
    category: 'Keyboards',
    price: 18500,
    rating: 4.9,
    description: 'Hot-swappable gasket-mount keyboard with tri-mode wireless and RGB.',
    image: 'https://www.digidirect.com.au/cdn/shop/files/download_19.png?v=1786492741&width=3840',
    images: [
      'https://www.digidirect.com.au/cdn/shop/files/download_19.png?v=1786492741&width=3840',
      'https://www.digidirect.com.au/cdn/shop/files/download_20.png?v=1786492742&width=3840',
      'https://www.digidirect.com.au/cdn/shop/files/download_22.png?v=1786492741&width=3840',
      'https://www.digidirect.com.au/cdn/shop/files/download_23.png?v=1786492741&width=3840',
      'https://www.digidirect.com.au/cdn/shop/files/download_24.png?v=1786492741&width=3840'
    ]
  },
  {
    id: 4,
    name: 'DBL Tactile 65 Compact',
    category: 'Keyboards',
    price: 14500,
    rating: 4.7,
    description: 'Portable 65% wireless mechanical keyboard with PBT keycaps.',
    image: 'https://os-resources.gokwik.co/19g6ilvkiwu4w/images/17949857761357931428.png',
    images: [
      'https://os-resources.gokwik.co/19g6ilvkiwu4w/images/17949857761357931428.png',
      'https://os-resources.gokwik.co/19g6ilvkiwu4w/images/17949857772677966480.png',
      'https://os-resources.gokwik.co/19g6ilvkiwu4w/images/17949857766917951894.png'
    ]
  },
  {
    id: 5,
    name: 'DBL AirLite Wireless Mouse',
    category: 'Mice',
    price: 9500,
    rating: 4.8,
    description: 'Ultra-lightweight 55g wireless mouse with 26K DPI optical sensor.',
    image: 'https://mustafacomputers.pk/cdn/shop/files/Layer1_2372febe-a950-483d-89c1-648ab0f77261.jpg?v=1715289318&width=990',
    images: [
      'https://mustafacomputers.pk/cdn/shop/files/Layer1_2372febe-a950-483d-89c1-648ab0f77261.jpg?v=1715289318&width=990',
      'https://mustafacomputers.pk/cdn/shop/files/Layer2_fb4df921-855f-4a15-9168-6aa842c6a692.jpg?v=1715289319&width=990',
      'https://mustafacomputers.pk/cdn/shop/files/Layer4_8cec6df7-db89-40a9-bbfd-25170b169b04.jpg?v=1715289319&width=990'
    ]
  },
  {
    id: 6,
    name: 'DBL Studio 40 Wireless Headset',
    category: 'Audio',
    price: 16500,
    rating: 4.7,
    description: 'Active noise cancellation with 40-hour battery life and spatial audio.',
    image: 'https://techmartme.com/wp-content/uploads/beats-4.jpg',
    images: [
      'https://techmartme.com/wp-content/uploads/beats-4.jpg',
      'https://techmartme.com/wp-content/uploads/beats.-1.jpg',
      'https://techmartme.com/wp-content/uploads/beats-3.jpg'
    ]
  },
  {
    id: 7,
    name: 'DBL UltraWide 34 Monitor',
    category: 'Monitors',
    price: 115000,
    rating: 4.9,
    description: '34-inch curved WQHD IPS display with 144Hz refresh rate and USB-C.',
    image: 'https://thegamesmen.pk/wp-content/uploads/2025/06/ie-monitors-ch890-lc34h890wguxen-rperspectiveblack-312776073.webp',
    images: [
      'https://thegamesmen.pk/wp-content/uploads/2025/06/ie-monitors-ch890-lc34h890wguxen-rperspectiveblack-312776073.webp',
      'https://thegamesmen.pk/wp-content/uploads/2025/06/ie-monitors-ch890-lc34h890wguxen-backblack-312776074.webp',
      'https://thegamesmen.pk/wp-content/uploads/2025/06/ie-monitors-ch890-lc34h890wguxen-dynamicblack-312776079.webp'
    ]
  }
];

router.get('/', (req, res) => {
  res.json(products);
});

module.exports = router;