/*======================================
  PRODUCTS
======================================*/


const products = [


/*==============================
  KEBAB
==============================*/

{
id:"kebab01",

name:"كباب عراقي",

category:"kebab",

price:8000,

image:"images/menu/kebab1.webp",

description:"لحم مشوي على الفحم مع الخبز والخضار.",

popular:true
},

{
id:"kebab02",

name:"كباب دجاج",

category:"kebab",

price:7500,

image:"images/menu/kebab2.webp",

description:"كباب دجاج طازج مع صوص خاص.",

popular:false
},

{
id:"kebab03",

name:"كباب حلبي",

category:"kebab",

price:9000,

image:"images/menu/kebab3.webp",

description:"كباب حلبي مع بهارات مميزة.",

popular:true
},

{
id:"kebab04",

name:"كباب بالجبن",

category:"kebab",

price:9500,

image:"images/menu/kebab4.webp",

description:"كباب محشي بالجبنة.",

popular:false
},

{
id:"kebab05",

name:"كباب حار",

category:"kebab",

price:8500,

image:"images/menu/kebab5.webp",

description:"كباب مع فلفل حار.",

popular:false
},

{
id:"kebab06",

name:"كباب مشكل",

category:"kebab",

price:12000,

image:"images/menu/kebab6.webp",

description:"تشكيلة متنوعة من الكباب.",

popular:true
},

/*==============================
  BURGERS
==============================*/

{
id:"burger01",

name:"بركر لحم كلاسيك",

category:"burger",

price:7500,

image:"images/menu/burger1.webp",

description:"بركر لحم بقري مع جبنة وصوص خاص.",

rating:4.9,

time:"15 دقيقة",

discount:0,

popular:true
},

{
id:"burger02",

name:"بركر دجاج",

category:"burger",

price:7000,

image:"images/menu/burger2.webp",

description:"صدر دجاج مقرمش مع خس وجبنة.",

rating:4.8,

time:"15 دقيقة",

discount:0,

popular:false
},

{
id:"burger03",

name:"دبل بركر",

category:"burger",

price:10000,

image:"images/menu/burger3.webp",

description:"قطعتان لحم مع جبنة شيدر.",

rating:5.0,

time:"18 دقيقة",

discount:10,

popular:true
},

{
id:"burger04",

name:"بركر حار",

category:"burger",

price:8000,

image:"images/menu/burger4.webp",

description:"بركر مع صوص سبايسي.",

rating:4.7,

time:"16 دقيقة",

discount:0,

popular:false
},

{
id:"burger05",

name:"بركر مشروم",

category:"burger",

price:9000,

image:"images/menu/burger5.webp",

description:"بركر مع مشروم وجبنة.",

rating:4.9,

time:"17 دقيقة",

discount:5,

popular:true
},

{
id:"burger06",

name:"بركر لحم مدخن",

category:"burger",

price:9500,

image:"images/menu/burger6.webp",

description:"لحم مدخن مع صوص باربكيو.",

rating:4.9,

time:"18 دقيقة",

discount:0,

popular:false
},

/*==============================
  SHAWARMA
==============================*/

{
id:"shawarma01",

name:"شاورما دجاج",

category:"shawarma",

price:5000,

image:"images/menu/shawarma1.webp",

description:"شاورما دجاج مع الثوم والمخلل.",

rating:4.9,

time:"12 دقيقة",

discount:0,

popular:true
},

{
id:"shawarma02",

name:"شاورما لحم",

category:"shawarma",

price:6000,

image:"images/menu/shawarma2.webp",

description:"شاورما لحم مع صوص خاص.",

rating:4.8,

time:"14 دقيقة",

discount:0,

popular:true
},

{
id:"shawarma03",

name:"شاورما دبل",

category:"shawarma",

price:8500,

image:"images/menu/shawarma3.webp",

description:"شاورما دبل مع جبنة.",

rating:5.0,

time:"15 دقيقة",

discount:10,

popular:true
},

{
id:"shawarma04",

name:"صحن شاورما",

category:"shawarma",

price:9000,

image:"images/menu/shawarma4.webp",

description:"صحن شاورما مع بطاطا وخبز.",

rating:4.9,

time:"18 دقيقة",

discount:0,

popular:false
},

/*==============================
  PIZZA
==============================*/

{
id:"pizza01",

name:"بيتزا مارغريتا",

category:"pizza",

price:10000,

image:"images/menu/pizza1.webp",

description:"جبنة موزاريلا وصلصة طماطم.",

rating:4.8,

time:"20 دقيقة",

discount:0,

popular:true
},

{
id:"pizza02",

name:"بيتزا بيبروني",

category:"pizza",

price:12000,

image:"images/menu/pizza2.webp",

description:"بيبروني مع جبنة إضافية.",

rating:5.0,

time:"22 دقيقة",

discount:5,

popular:true
},

{
id:"pizza03",

name:"بيتزا خضار",

category:"pizza",

price:9500,

image:"images/menu/pizza3.webp",

description:"خضار طازجة مع جبنة.",

rating:4.7,

time:"20 دقيقة",

discount:0,

popular:false
},

{
id:"pizza04",

name:"بيتزا دجاج",

category:"pizza",

price:12500,

image:"images/menu/pizza4.webp",

description:"دجاج مشوي مع صوص رانش.",

rating:4.9,

time:"23 دقيقة",

discount:0,

popular:true
},

/*==============================
  APPETIZERS
==============================*/

{
id:"app01",

name:"بطاطا مقلية",

category:"appetizer",

price:3000,

image:"images/menu/fries1.webp",

description:"بطاطا مقلية مقرمشة.",

rating:4.8,

time:"8 دقائق",

discount:0,

popular:true,

available:true,

calories:320,

spicy:false
},

{
id:"app02",

name:"بطاطا ودجز",

category:"appetizer",

price:4000,

image:"images/menu/wedges.webp",

description:"بطاطا ودجز متبلة.",

rating:4.7,

time:"10 دقائق",

discount:0,

popular:false,

available:true,

calories:390,

spicy:false
},

{
id:"app03",

name:"حلقات بصل",

category:"appetizer",

price:4500,

image:"images/menu/onion-rings.webp",

description:"حلقات بصل ذهبية مقرمشة.",

rating:4.8,

time:"10 دقائق",

discount:0,

popular:true,

available:true,

calories:410,

spicy:false
},

{
id:"app04",

name:"أصابع موزاريلا",

category:"appetizer",

price:6000,

image:"images/menu/mozzarella.webp",

description:"جبنة موزاريلا مقلية.",

rating:5.0,

time:"12 دقيقة",

discount:0,

popular:true,

available:true,

calories:470,

spicy:false
},

/*==============================
  DRINKS
==============================*/

{
id:"drink01",

name:"بيبسي",

category:"drink",

price:1000,

image:"images/menu/pepsi.webp",

description:"بيبسي بارد.",

rating:5,

time:"جاهز",

discount:0,

popular:true,

available:true,

calories:150,

spicy:false
},

{
id:"drink02",

name:"ميرندا",

category:"drink",

price:1000,

image:"images/menu/mirinda.webp",

description:"ميرندا برتقال.",

rating:4.9,

time:"جاهز",

discount:0,

popular:true,

available:true,

calories:155,

spicy:false
},

{
id:"drink03",

name:"7UP",

category:"drink",

price:1000,

image:"images/menu/7up.webp",

description:"مشروب غازي منعش.",

rating:4.8,

time:"جاهز",

discount:0,

popular:false,

available:true,

calories:145,

spicy:false
},

{
id:"drink04",

name:"ماء معدني",

category:"drink",

price:500,

image:"images/menu/water.webp",

description:"مياه معدنية.",

rating:5,

time:"جاهز",

discount:0,

popular:true,

available:true,

calories:0,

spicy:false
},

/*==============================
  DESSERTS
==============================*/

{
id:"dessert01",

name:"كيك شوكولاتة",

category:"dessert",

price:5000,

image:"images/menu/cake1.webp",

description:"كيك شوكولاتة طازج.",

rating:5,

time:"جاهز",

discount:0,

popular:true,

available:true,

calories:480,

spicy:false
},

{
id:"dessert02",

name:"تشيز كيك",

category:"dessert",

price:6000,

image:"images/menu/cheesecake.webp",

description:"تشيز كيك كريمي.",

rating:4.9,

time:"جاهز",

discount:0,

popular:true,

available:true,

calories:520,

spicy:false
},

{
id:"dessert03",

name:"دونات",

category:"dessert",

price:2500,

image:"images/menu/donut.webp",

description:"دونات بالشوكولاتة.",

rating:4.8,

time:"جاهز",

discount:0,

popular:false,

available:true,

calories:340,

spicy:false
},

{
id:"dessert04",

name:"آيس كريم",

category:"dessert",

price:3000,

image:"images/menu/icecream.webp",

description:"آيس كريم بالفانيلا.",

rating:5,

time:"جاهز",

discount:0,

popular:true,

available:true,

calories:260,

spicy:false
}

];

/*======================================
  EXPORT
======================================*/

console.log(

"Products Loaded:",

products.length

);

