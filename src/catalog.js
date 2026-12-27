// Outer dimensions in centimetres. Prices reflect the linked India listing at review.
const products = [
  {"id":0,"type":"bed","name":"SLATTUM","finish":"Dark grey · 140 × 200 mattress","price":9990,"w":144,"d":206,"h":85,"tone":"#666460","form":"linen","url":"https://www.ikea.com/in/en/p/slattum-upholstered-bed-frame-vissle-dark-grey-30571244/"},
  {"id":1,"type":"bed","name":"SLATTUM","finish":"Beige cover · 140 × 200 mattress","price":12490,"w":144,"d":206,"h":85,"tone":"#c4b6a4","form":"linen","url":"https://www.ikea.com/in/en/p/slattum-upholstered-bed-frame-vissle-dark-grey-incl-slipcover-for-headboard-oereryd-grey-beige-s29613476/"},
  {"id":78,"type":"bed","name":"MALM","finish":"Black-brown · 160 × 200 mattress","price":22990,"w":176,"d":209,"h":100,"tone":"#46362e","form":"solid","url":"https://www.ikea.com/in/en/p/malm-bed-frame-high-black-brown-luroey-s69030721/"},
  {"id":7,"type":"bed","name":"MALM","finish":"White · 90 × 200 mattress","price":13990,"w":105,"d":209,"h":100,"tone":"#f1eee6","form":"solid","url":"https://www.ikea.com/in/en/p/malm-bed-frame-high-white-20265179/"},
  {"id":8,"type":"sofa","name":"GLOSTAD","finish":"Knisa blue","price":12990,"w":121,"d":78,"h":68,"tone":"#466381","form":"slim","url":"https://www.ikea.com/in/en/p/glostad-2-seat-sofa-knisa-medium-blue-00488821/"},
  {"id":77,"type":"sofa","name":"KLIPPAN","finish":"Vissle green","price":24990,"w":180,"d":88,"h":66,"tone":"#788064","form":"block","url":"https://www.ikea.com/in/en/p/klippan-2-seat-sofa-vissle-green-s59561664/"},
  {"id":11,"type":"pc","name":"LAGKAPTEN / ADILS","finish":"White","price":4990,"w":120,"d":60,"h":73,"tone":"#f0eee7","form":"round","url":"https://www.ikea.com/in/en/p/lagkapten-adils-desk-white-s09416759/"},
  {"id":14,"type":"pc","name":"LAGKAPTEN / ADILS","finish":"Black-brown / white","price":4990,"w":120,"d":60,"h":73,"tone":"#4a362d","form":"round","url":"https://www.ikea.com/in/en/p/lagkapten-adils-desk-black-brown-white-s89417019/"},
  {"id":15,"type":"pc","name":"MICKE","finish":"Black-brown · drawers","price":10990,"w":105,"d":50,"h":75,"tone":"#47352c","form":"drawer","url":"https://www.ikea.com/in/en/p/micke-desk-black-brown-00354275/"},
  {"id":75,"type":"pc","name":"LISABO","finish":"Ash veneer","price":12990,"w":118,"d":45,"h":74,"tone":"#d8b789","form":"timber","url":"https://www.ikea.com/in/en/p/lisabo-desk-ash-veneer-10361746/"},
  {"id":17,"type":"a","name":"POÄNG","finish":"Birch / beige","price":13990,"w":68,"d":82,"h":100,"tone":"#d2c4ac","form":"bent","url":"https://www.ikea.com/in/en/p/poaeng-armchair-birch-veneer-kelinge-beige-s49625299/"},
  {"id":22,"type":"a","name":"EKENÄSET","finish":"Kilanda light beige","price":15990,"w":64,"d":78,"h":76,"tone":"#cec2ab","form":"frame","url":"https://www.ikea.com/in/en/p/ekenaeset-armchair-kilanda-light-beige-70533491/"},
  {"id":24,"type":"tv","name":"LACK","finish":"Black-brown","price":4990,"w":120,"d":35,"h":36,"tone":"#4d382d","form":"low","url":"https://www.ikea.com/in/en/p/lack-tv-bench-black-brown-80498939/"},
  {"id":26,"type":"tv","name":"BAGGEBO","finish":"Metal / white","price":1790,"w":90,"d":35,"h":40,"tone":"#e8e7df","form":"steel","url":"https://www.ikea.com/in/en/p/baggebo-tv-bench-metal-white-50483878/"},
  {"id":27,"type":"tv","name":"BRIMNES","finish":"Black · drawers","price":8990,"w":120,"d":41,"h":53,"tone":"#362f2b","form":"drawer","url":"https://www.ikea.com/in/en/p/brimnes-tv-bench-black-30337699/"},
  {"id":32,"type":"roll","name":"MARKUS","finish":"Dark grey · height 129–140 cm","price":17990,"w":62,"d":60,"h":129,"tone":"#4a4d4d","form":"mesh","url":"https://www.ikea.com/in/en/p/markus-office-chair-vissle-dark-grey-50261151/"},
  {"id":35,"type":"roll","name":"FLINTAN","finish":"Black · max. 114 cm","price":7990,"w":71,"d":71,"h":114,"tone":"#303132","form":"task","url":"https://www.ikea.com/in/en/p/flintan-office-chair-black-30489032/"},
  {"id":42,"type":"robe","name":"KLEPPSTAD","finish":"White · 2 doors","price":9990,"w":79,"d":55,"h":176,"tone":"#f2f0e7","form":"white","url":"https://www.ikea.com/in/en/p/kleppstad-wardrobe-with-2-doors-white-10437237/"},
  {"id":43,"type":"robe","name":"RAKKESTAD","finish":"Black-brown · 2 doors","price":11990,"w":79,"d":55,"h":176,"tone":"#503a2c","form":"dark","url":"https://www.ikea.com/in/en/p/rakkestad-wardrobe-with-2-doors-black-brown-30453759/"},
  {"id":44,"type":"table","name":"KALLAX","finish":"White · four cubes","price":5990,"w":76.5,"d":39,"h":76.5,"tone":"#f0eee7","form":"cube","url":"https://www.ikea.com/in/en/p/kallax-shelving-unit-white-70351886/"},
  {"id":49,"type":"table","name":"BILLY","finish":"Black oak effect","price":5990,"w":80,"d":28,"h":106,"tone":"#45392e","form":"book","url":"https://www.ikea.com/in/en/p/billy-bookcase-black-oak-effect-80477338/"},
  {"id":50,"type":"table","name":"BILLY","finish":"White · narrow","price":2990,"w":40,"d":28,"h":106,"tone":"#f0eee7","form":"book","url":"https://www.ikea.com/in/en/p/billy-bookcase-white-90522038/"},
  {"id":52,"type":"stool","name":"GLADOM","finish":"White · tray table","price":1290,"w":45,"d":45,"h":53,"tone":"#eeece3","form":"tray","url":"https://www.ikea.com/in/en/p/gladom-tray-table-white-50337820/"},
  {"id":53,"type":"stool","name":"GLADOM","finish":"Dark grey-green · tray table","price":1290,"w":45,"d":45,"h":53,"tone":"#596158","form":"tray","url":"https://www.ikea.com/in/en/p/gladom-tray-table-dark-grey-green-50578452/"},
  {"id":54,"type":"stool","name":"LACK","finish":"White · side table","price":999,"w":35,"d":35,"h":35,"tone":"#f1eee6","form":"side","url":"https://www.ikea.com/in/en/p/lack-side-table-white-10514792/"},
  {"id":55,"type":"stool","name":"LACK","finish":"White stained oak effect","price":1990,"w":55,"d":55,"h":45,"tone":"#ddc6a1","form":"side","url":"https://www.ikea.com/in/en/p/lack-side-table-white-stained-oak-effect-70431534/"},
  {"id":57,"type":"rug","name":"TIPHEDE","finish":"Natural / black · cotton","price":899,"w":180,"d":120,"h":0,"tone":"#c6b393","form":"stripes","url":"https://www.ikea.com/in/en/p/tiphede-rug-flatwoven-natural-black-00456759/"},
  {"id":58,"type":"rug","name":"TIPHEDE","finish":"Black / natural · cotton","price":799,"w":150,"d":80,"h":0,"tone":"#59524b","form":"stripes","url":"https://www.ikea.com/in/en/p/tiphede-rug-flatwoven-black-natural-60528881/"},
  {"id":60,"type":"rug","name":"LOHALS","finish":"Natural · jute","price":3990,"w":195,"d":133,"h":0,"tone":"#bc996f","form":"jute","url":"https://www.ikea.com/in/en/p/lohals-rug-flatwoven-natural-50511287/"},
  {"id":61,"type":"rug","name":"LOHALS","finish":"Natural · large jute","price":8990,"w":300,"d":200,"h":0,"tone":"#b7956c","form":"jute","url":"https://www.ikea.com/in/en/p/lohals-rug-flatwoven-natural-80277396/"},
  {"id":79,"type":"lamp","name":"STORSEGEL","finish":"Ash / white · bulb extra","price":1490,"w":18,"d":18,"h":30,"tone":"#ecd7ac","form":"shade","url":"https://www.ikea.com/in/en/p/storsegel-table-lamp-ash-white-80573580/"},
  {"id":80,"type":"lamp","name":"NÄVLINGE","finish":"Black · LED","price":1790,"w":12,"d":12,"h":52,"tone":"#303333","form":"task","url":"https://www.ikea.com/in/en/p/naevlinge-led-work-lamp-black-60404913/"},
  {"id":69,"type":"plant","name":"FEJKA","finish":"Faux bamboo · 9 cm pot","price":449,"w":9,"d":9,"h":26,"tone":"#53734c","form":"leaves","url":"https://www.ikea.com/in/en/p/fejka-artificial-potted-plant-in-outdoor-house-bamboo-40433940/"}
];
const byId = Object.fromEntries(products.map(p=>[p.id,p]));
const kinds = {
  bed:'Bed frame', sofa:'Sofa', pc:'Desk', roll:'Office chair', tv:'TV unit', a:'Armchair 1', b:'Armchair 2',
  robe:'Wardrobe', table:'Storage', stool:'Side table', rug:'Rug', lamp:'Desk lamp', plant:'Plant'
};
const looks = [
  {name:'Soft Nordic', story:'Light ash, hazy daylight and woven cotton. Keep the window clear and repeat the warm white in the bedding.',
   colors:['#efe9dc','#b9946c','#bfc6bc','#426761','#d2c1a7','#cc9364'], floor:'boards', wall:'slats', light:'day', pick:[1,75,57,79,69],
   ref:'Pinterest · Scandinavian interiors', link:'https://guide.pinterest.com/home-decor/scandinavian-minimalist-interior-design/'},
  {name:'Bombay green',story:'A cool green headboard wall, warm teak and cane details. Add pale fabric to break up the darker timber.',
   colors:['#e7e2cd','#916043','#cdab7d','#35614f','#bcc5a9','#a95f39'],floor:'stone',wall:'arch', light:'day',pick:[22,53,60,69,79],
   ref:'Architectural Digest India · Mumbai',link:'https://www.architecturaldigest.in/gallery/a-mumbai-home-with-wood-and-rattan-bedrooms/'},
  {name:'Mid-century',story:'Walnut legs, moss upholstery and a measured hit of burnt orange. A large print keeps the wall uncluttered.',
   colors:['#ecdcc3','#784831','#708069','#ae5030','#ad7545','#ddb253'],floor:'boards',wall:'print',light:'golden',pick:[77,75,55,60,79],
   ref:'Pinterest · Mid-century colour',link:'https://guide.pinterest.com/home-decor/authentic-mid-century-modern-color-palette/'},
  {name:'After hours',story:'Slate tones soften the contrast around the monitor. A task lamp and warm backlight keep the desktop inviting after sunset.',
   colors:['#475057','#644538','#526074','#284753','#47404c','#cf8650'],floor:'dark',wall:'slats',light:'night',pick:[15,32,8,58,80],
   ref:'Reddit · Warm desk lighting',link:'https://www.reddit.com/r/battlestations/comments/1plwknn/'},
  {name:'Goan retreat',story:'Sun-washed plaster, clay linen, a terracotta arch and botanical accents bring an outdoor palette inside.',
   colors:['#f4e1cb','#b4885c','#d9bfb0','#ba7051','#eee2cb','#688268'],floor:'stone',wall:'arch',light:'golden',pick:[1,17,44,60,69],
   ref:'Grazia India · Studio MoMo on Instagram',link:'https://www.grazia.co.in/lifestyle/inspiration-to-craft-the-home-of-your-dreams-4963.html',social:'https://www.instagram.com/studio.momo/'}
];
const colorLabels=['Wall','Timber','Sofa','Accent','Curtain','Cushion'];
const rupees=n=>'₹'+n.toLocaleString('en-IN');
const makeStyle=i=>({look:i,colors:[...looks[i].colors],light:looks[i].light,chosen:{},tints:{},originals:{}});
