export interface Vendor{id:number;name:string;area:string;pincode:string;price:number;rating:number;verified:boolean;img:string;services:string[]}
const U=(i:string)=>`https://images.unsplash.com/photo-${i}?auto=format&fit=crop&w=900&q=85`;
export const images={hero:U('1511795409834-ef04bbd61622'),party:U('1530103862676-de8c9debad1d'),food:U('1555244162-803834f70033'),corp:U('1511578314322-379afb476865')};
export const categories=['Wedding Tent House','Wedding Decoration','Stage Decoration','Lighting','Catering','Birthday Parties','Engagement','Corporate Events','Religious Functions','Sound and DJ','Furniture and Seating','Other'];
const areas=['Sector 16','NIT Faridabad','Sector 21','Ballabgarh','Sector 15'],pins=['121002','121001','121003','121004','121007'];
export const vendors:Vendor[]=['Sharma Tent & Decor','Royal Celebration Events','The Wedding Canvas','Shree Balaji Tent House','Blossom Event Studio','Grand Occasion Planners'].map((name,i)=>({id:i+1,name,area:areas[i%5],pincode:pins[i%5],price:15000+i*5000,rating:+(4.2+i*.1).toFixed(1),verified:i%4!==3,img:Object.values(images)[i%4],services:[categories[i],categories[i+1]]}));
export const inr=(n:number)=>'₹'+n.toLocaleString('en-IN');
