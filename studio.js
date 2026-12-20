/* Little Glow Studio — original layered cartoon artwork. No image uploads needed. */
"use strict";
const faces=[
 {name:"Chinese",skin:"#f8d0ac",shade:"#dca382",iris:"#684038",jaw:0,brow:"#493137",eye:0},
 {name:"Eurasian",skin:"#ffddb9",shade:"#dda38c",iris:"#547b73",jaw:3,brow:"#66453c",eye:1},
 {name:"Malay",skin:"#dca77a",shade:"#af734d",iris:"#754a32",jaw:2,brow:"#473236",eye:2},
 {name:"Indian",skin:"#bb805e",shade:"#925540",iris:"#55382c",jaw:-2,brow:"#39272d",eye:3},
 {name:"Black",skin:"#8f5745",shade:"#653a35",iris:"#50382e",jaw:4,brow:"#34272b",eye:4}
];
const hairstyles=["Silky long","Side-swept long","Beach waves","Voluminous curls","Classic bob","French bob","Pixie cut","Side pixie","High ponytail","Low ponytail","Twin ponytails","High bun","Double buns","Low bun","Braided crown","Twin braids","Side braid","Half-up bow","Shoulder lob","Full fringe","Ringlets","Cloud curls","Twists","Top knot"];
const hairColors=[["Midnight","#271c29"],["Chocolate","#57352f"],["Chestnut","#92533d"],["Honey blonde","#d49b4e"],["Golden blonde","#f2c965"],["Copper","#be6040"],["Rose pink","#df7aa5"],["Lavender","#a98cda"],["Ocean blue","#5683bd"],["Mint","#6ebfa7"]];
const shadows=[["Rose","#dc86a7"],["Peach","#e9a076"],["Champagne","#e4c594"],["Lavender","#a18acf"],["Plum","#975c9c"],["Sky blue","#71abd9"],["Mint","#70bca5"],["Gold","#cda343"],["Coral","#e58277"],["Silver","#b4b6d2"]];
const lipsticks=[["Pink","#ed7b9d"],["Cherry","#bf4565"],["Coral","#f47f73"],["Berry","#9d426d"],["Peach","#e99886"],["Rosewood","#b86a75"],["Plum","#874774"],["Poppy","#d84c57"],["Mauve","#b578ad"],["Caramel","#a96c59"]];
const earringNames=["Pearl studs","Rose studs","Star studs","Heart studs","Diamond studs","Moon studs","Flower studs","Butterfly studs","Gold hoops","Silver hoops","Rose hoops","Gem drops","Pearl drops","Heart drops","Star drops","Moon drops","Flower drops","Butterfly drops","Tassel drops","Crystal chandeliers","Rainbow drops","Bow drops","Leaf drops","Cherry drops"];
const glitterNames=["Star freckles","Tiny hearts","Moonbeam","Rainbow dots","Butterfly kisses","Golden sparks","Pearl freckles","Flower cheeks","Crystal twinkles","Galaxy stars"];
const accessoryNames=["Pink ribbon","Lavender ribbon","Blue ribbon","Pearl headband","Gold headband","Flower crown","Daisy clip","Rose clip","Star clip","Heart clip","Moon clip","Butterfly clip","Crystal tiara","Princess crown","Rainbow barrette","Cherry clip","Pearl barrette","Leaf clip","Double bows","Bunny ears","Cat ears","Lotus clip","Sparkle comb","Velvet headband"];
const necklaceNames=["Pearl strand","Gold chain","Silver chain","Rose choker","Lavender choker","Heart pendant","Star pendant","Moon pendant","Diamond pendant","Flower pendant","Butterfly pendant","Rainbow pendant","Pearl drop","Ruby drop","Sapphire drop","Emerald drop","Crystal collar","Gold locket","Bow necklace","Double pearls","Golden leaves","Cherry necklace","Pink gems","Royal jewels"];
const defaultLook={face:0,hair:2,hair_color:1,shadow:0,lipstick:0,earrings:0,glitter:0,accessory:0,necklace:0};
const fields=Object.keys(defaultLook);
const categories=[
 {key:"face",title:"Choose a face",label:"Face",icon:"☺",names:faces.map(f=>f.name),help:"Five cartoon characters. Every style works on every face."},
 {key:"hair",title:"Hairstyles",label:"Hair style",icon:"❦",names:hairstyles,help:"Choose from 24 cuts and styles."},
 {key:"hair_color",title:"Hair colour",label:"Hair colour",icon:"🌈",palette:hairColors,help:"Ten colours for any hairstyle."},
 {key:"shadow",title:"Eye shadow",label:"Eye shadow",icon:"✦",palette:shadows,help:"A little colour above the eyes.",clear:true},
 {key:"lipstick",title:"Lipstick",label:"Lipstick",icon:"💄",palette:lipsticks,help:"Try ten lovely shades.",clear:true},
 {key:"earrings",title:"Earrings",label:"Earrings",icon:"◇",names:earringNames,help:"24 matching pairs.",clear:true},
 {key:"glitter",title:"Face glitter",label:"Glitter",icon:"✨",names:glitterNames,help:"10 sparkling cheek designs.",clear:true},
 {key:"accessory",title:"Hair accessories",label:"Hair accessories",icon:"🎀",names:accessoryNames,help:"24 crowns, clips, bows and more.",clear:true},
 {key:"necklace",title:"Necklaces",label:"Necklaces",icon:"♧",names:necklaceNames,help:"24 pieces of jewellery for the neck.",clear:true}
];
const dark="#55323d",gold="#ddae52",silver="#bfc9d9",pink="#e879ac",lavender="#ae91d8",mint="#77c9b6",blue="#70acd6",white="#fff9e7";
const accent=[pink,lavender,blue,mint,"#f7ba53","#d96985","#9daadc","#d99f81"];
function shade(c,amount){const n=parseInt(c.slice(1),16);return "#"+[n>>16,n>>8&255,n&255].map(x=>Math.max(0,Math.min(255,Math.round(x+amount))).toString(16).padStart(2,"0")).join("")}
function path(c,d,fill,stroke=null,w=1.5){const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.lineJoin="round";c.lineCap="round";c.stroke(p)}}
function ellipse(c,x,y,rx,ry,fill,stroke=null,w=1.5,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
function line(c,d,color,w=2){path(c,d,null,color,w)}
function grad(c,x1,y1,x2,y2,stops){let g=c.createLinearGradient(x1,y1,x2,y2);stops.forEach(([p,v])=>g.addColorStop(p,v));return g}
function sparkle(c,x,y,r,col=white){path(c,`M${x} ${y-r} Q${x+1} ${y-1} ${x+r} ${y} Q${x+1} ${y+1} ${x} ${y+r} Q${x-1} ${y+1} ${x-r} ${y} Q${x-1} ${y-1} ${x} ${y-r}Z`,col)}
function star(c,x,y,r,color,stroke=null){let d="";for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,k=i%2?r*.45:r;d+=(i?"L":"M")+(x+Math.cos(a)*k)+" "+(y+Math.sin(a)*k)}path(c,d+"Z",color,stroke,1.1)}
function heart(c,x,y,r,color,stroke=null){path(c,`M${x} ${y+r*.85} C${x-r*1.55} ${y-r*.08} ${x-r*.87} ${y-r*1.2} ${x} ${y-r*.45} C${x+r*.87} ${y-r*1.2} ${x+r*1.55} ${y-r*.08} ${x} ${y+r*.85}Z`,color,stroke,1.1)}
function flower(c,x,y,r,col,center=gold){for(let i=0;i<5;i++){let a=i*Math.PI*2/5-Math.PI/2;ellipse(c,x+Math.cos(a)*r*.65,y+Math.sin(a)*r*.65,r*.51,r*.7,col,shade(col,-35),.6,a+Math.PI/2)}ellipse(c,x,y,r*.35,r*.35,center)}
function bow(c,x,y,r,col){path(c,`M${x} ${y} Q${x-r} ${y-r*.9} ${x-r} ${y-r*.15} Q${x-r*1.2} ${y+r*.65} ${x} ${y} Q${x+r*1.2} ${y+r*.65} ${x+r} ${y-r*.15} Q${x+r} ${y-r*.9} ${x} ${y}Z`,col,shade(col,-35));path(c,`M${x-3} ${y+2} L${x-r*.67} ${y+r*.88} L${x-r*.25} ${y+r*.68} L${x} ${y+r} L${x+r*.15} ${y+3}Z`,shade(col,-10));ellipse(c,x,y,4.5,5,shade(col,27),shade(col,-30))}
function butterfly(c,x,y,r,col){ellipse(c,x-r*.53,y-r*.25,r*.57,r*.78,col,shade(col,-35),.7,-.5);ellipse(c,x+r*.53,y-r*.25,r*.57,r*.78,col,shade(col,-35),.7,.5);ellipse(c,x-r*.4,y+r*.4,r*.42,r*.49,shade(col,24));ellipse(c,x+r*.4,y+r*.4,r*.42,r*.49,shade(col,24));ellipse(c,x,y,1.7,r*.62,gold)}
function jewel(c,x,y,r,col){path(c,`M${x} ${y-r} L${x+r*.8} ${y-r*.25} L${x+r*.55} ${y+r*.4} L${x} ${y+r} L${x-r*.55} ${y+r*.4} L${x-r*.8} ${y-r*.25}Z`,col,shade(col,-45),1.2);path(c,`M${x} ${y-r} L${x+r*.25} ${y-r*.1} L${x} ${y+r} L${x-r*.25} ${y-r*.1}Z`,shade(col,42));sparkle(c,x-r*.22,y-r*.22,r*.33)}
function moon(c,x,y,r,col){path(c,`M${x+r*.55} ${y-r} A${r} ${r} 0 1 0 ${x+r*.55} ${y+r} Q${x-r*.25} ${y} ${x+r*.55} ${y-r}Z`,col,shade(col,-35),.8)}
function pearl(c,x,y,r){ellipse(c,x,y,r,r,grad(c,x-r,y-r,x+r,y+r,[[0,"#fff"],[.55,"#fff5dc"],[1,"#d9bbd0"]]),"#c9a8b4",.6);ellipse(c,x-r*.25,y-r*.28,r*.27,r*.18,"#fff")}
function motif(c,kind,x,y,r,col=gold){
 switch(kind){case "heart":heart(c,x,y,r,col,shade(col,-35));break;case "star":star(c,x,y,r,col,shade(col,-35));break;case "moon":moon(c,x,y,r,col);break;case "flower":flower(c,x,y,r,col);break;case "butterfly":butterfly(c,x,y,r,col);break;case "bow":bow(c,x,y,r,col);break;case "gem":jewel(c,x,y,r,col);break;case "pearl":pearl(c,x,y,r*.78);break;case "leaf":path(c,`M${x-r} ${y+r} Q${x-r} ${y-r} ${x+r} ${y-r} Q${x+r} ${y+r} ${x-r} ${y+r}Z`,col,shade(col,-35));line(c,`M${x-r} ${y+r} L${x+r} ${y-r}`,shade(col,-40),.8);break;case "cherry":line(c,`M${x} ${y-r} Q${x-r*.7} ${y-r*.5} ${x-r*.5} ${y+r*.4} M${x} ${y-r} Q${x+r*.7} ${y-r*.5} ${x+r*.5} ${y+r*.4}`,mint,1.5);ellipse(c,x-r*.48,y+r*.42,r*.48,r*.48,"#e35e76",dark,.6);ellipse(c,x+r*.48,y+r*.42,r*.48,r*.48,"#e35e76",dark,.6);break;case "rainbow":for(let i=0;i<4;i++){c.beginPath();c.arc(x,y+r*.45,r-i*r*.20,Math.PI,2*Math.PI);c.strokeStyle=[pink,gold,mint,lavender][i];c.lineWidth=r*.22;c.stroke()}break;default:ellipse(c,x,y,r,r,col,shade(col,-35),.9)}
}
const backPaths={
 long:"M70 182 Q57 83 112 52 Q180 12 248 52 Q306 86 290 184 L306 344 Q282 381 239 350 Q180 370 121 350 Q79 381 54 344Z",
 wave:"M75 176 Q48 86 112 47 Q180 10 248 47 Q311 86 285 176 Q321 215 292 248 Q323 279 300 315 Q320 364 275 375 Q240 348 210 360 Q180 384 150 360 Q120 348 85 375 Q40 364 60 315 Q37 279 68 248 Q39 215 75 176Z",
 bob:"M70 174 Q55 93 107 54 Q180 14 253 54 Q305 93 290 174 L284 258 Q270 286 231 268 L129 268 Q90 286 76 258Z",
 lob:"M70 174 Q55 93 107 54 Q180 14 253 54 Q305 93 290 174 L300 302 Q276 325 242 310 L118 310 Q84 325 60 302Z",
 short:"M75 174 Q55 91 109 58 Q180 23 251 58 Q305 91 285 174 L277 214 L83 214Z",
 up:"M76 169 Q60 94 112 57 Q180 19 248 57 Q300 94 284 169 L272 219 L88 219Z"
};
function braid(c,x,y,len,col,side=1){let outline=shade(col,-55),g=grad(c,x-16,y,x+16,y,[[0,outline],[.4,shade(col,25)],[1,col]]);for(let k=0;k<8;k++){let yy=y+k*len/8,xx=x+side*(k*k*.15);ellipse(c,xx-7,yy,14,13,g,outline,1,-.65);ellipse(c,xx+7,yy+5,14,13,g,outline,1,.65)}ellipse(c,x+side*7,y+len,11,4,pink,shade(pink,-30));path(c,`M${x+side*7-10} ${y+len} Q${x+side*7+13} ${y+len+17} ${x+side*7} ${y+len+25} Q${x+side*7-13} ${y+len+17} ${x+side*7-10} ${y+len}Z`,col,outline)}
function drawHairBack(c,h,col){const outline=shade(col,-50),g=grad(c,55,50,310,365,[[0,shade(col,22)],[.5,col],[1,outline]]);let type=["long","long","wave","wave","bob","bob","short","short","up","up","up","up","up","up","up","up","up","long","lob","long","wave","up","lob","up"][h];
 if(h===8||h===9){path(c,h===8?"M227 74 Q316 6 329 116 Q345 172 308 259 Q315 182 274 171 L229 145Z":"M239 158 Q335 177 317 267 Q303 325 271 347 Q286 269 245 230Z",g,outline,2)}
 if(h===10){for(const x of [72,288]){path(c,`M${x} 117 Q${x+(x<180?-70:70)} 130 ${x+(x<180?-34:34)} 265 Q${x} 316 ${x+(x<180?22:-22)} 221Z`,g,outline,2)}}
 if(h===11||h===23)ellipse(c,180,h===11?44:32,h===11?54:35,h===11?42:31,g,outline,2);
 if(h===12){ellipse(c,105,52,43,41,g,outline,2);ellipse(c,255,52,43,41,g,outline,2)}
 if(h===13)ellipse(c,253,208,44,42,g,outline,2);
 if(h===21||h===3||h===20){const r=h===21?39:h===3?31:22;for(let i=0;i<22;i++){const a=i*Math.PI*2/22,xx=180+Math.cos(a)*(h===21?112:102),yy=147+Math.sin(a)*(h===21?101:115);ellipse(c,xx,yy,r,r*.9,g,outline,1.3)}}
 path(c,h===5?"M72 173 Q55 91 110 55 Q180 19 250 55 Q305 91 288 173 L277 221 Q251 244 230 228 L130 228 Q109 244 83 221Z":backPaths[type],g,outline,2);
 if(h===2||h===3||h===20){for(const x of [73,87,101,259,273,287])line(c,`M${x} 168 Q${x-13} 205 ${x+7} 234 T${x} 289 T${x-3} 347`,shade(col,27),2.2)}
 else if(type==="long"||type==="lob"||type==="bob"){let bottom=type==="long"?340:type==="lob"?296:250;for(const x of [81,95,106,254,265,279])line(c,`M${x} 156 Q${x-10} 217 ${x} ${bottom}`,shade(col,24),2)}
 if(h===15){braid(c,83,174,151,col,-1);braid(c,277,174,151,col,1)}
 if(h===16)braid(c,273,169,170,col,1);
 if(h===22)for(const xx of [76,96,116,244,264,284])braid(c,xx,170,112,col,xx<180?-1:1);
}
function drawHairFront(c,h,col){const out=shade(col,-48),g=grad(c,92,43,260,180,[[0,shade(col,37)],[.3,shade(col,12)],[.72,col],[1,shade(col,-20)]]);
 let d;
 if([0,2,3,10,14,15,16,17,18,20,21,22].includes(h))d="M77 181 Q53 108 99 65 Q134 34 180 41 Q226 34 261 65 Q307 108 283 181 Q271 137 246 110 Q212 100 180 73 Q151 104 114 113 Q89 143 77 181Z";
 else if([1,7,8,9,13].includes(h))d="M76 181 Q52 96 102 58 Q150 21 211 45 Q275 43 291 114 Q296 151 281 181 Q271 126 241 96 Q206 143 130 123 Q91 136 76 181Z";
 else if([4,5,19].includes(h))d="M75 180 Q52 105 101 61 Q180 12 259 61 Q308 105 285 180 L269 154 Q260 128 257 116 Q245 131 229 125 Q214 137 196 126 Q179 139 162 124 Q143 138 128 125 Q109 135 99 117 Q85 152 75 180Z";
 else d="M76 181 Q58 106 101 60 Q161 16 224 43 Q279 53 289 121 Q294 156 281 181 Q274 130 249 103 Q200 75 156 103 Q118 98 91 140Z";
 path(c,d,g,out,2);
 for(let i=0;i<6;i++){let xx=92+i*11;line(c,`M${xx} 121 Q${xx+11} 75 ${148+i*5} 53`,shade(col,36),1.6)}
 for(let i=0;i<5;i++){let xx=268-i*12;line(c,`M${xx} 124 Q${xx-3} 79 ${202-i*5} 53`,shade(col,32),1.6)}
 if(h===6)path(c,"M82 153 Q77 60 173 43 Q232 34 257 71 Q213 64 169 112 Q143 141 124 112 Q111 155 82 153Z",g,out,2);
 if(h===7)path(c,"M79 149 Q52 78 155 43 Q222 11 263 64 Q232 118 157 123 Q111 132 79 149Z",g,out,2);
 if(h===14){for(let i=0;i<11;i++){const a=Math.PI+i*Math.PI/10;ellipse(c,180+Math.cos(a)*91,119+Math.sin(a)*61,15,8,g,out,.9,a+Math.PI/2)}}
 if(h===17)bow(c,180,53,17,pink);
 if(h===21||h===3||h===20){for(let i=0;i<10;i++){let x=86+21*i,y=68+Math.abs(i-4.5)*4;ellipse(c,x,y,h===21?20:15,h===21?18:13,g,out,.9);line(c,`M${x-7} ${y} Q${x} ${y-9} ${x+7} ${y}`,shade(col,35),1.3)}}
 if(h===23)line(c,"M150 52 Q180 42 210 52",pink,5);
}
function drawFace(c,look){let f=faces[look.face],sk=f.skin,s=f.shade;
 // Shoulders, collar, neck.
 path(c,"M128 292 Q132 326 100 341 Q52 349 29 393 Q17 425 17 460 H343 Q343 425 331 393 Q308 349 260 341 Q228 326 232 292Z",grad(c,160,290,185,453,[[0,s],[.35,sk],[1,shade(sk,12)]]),shade(s,-25),1.8);
 path(c,"M17 460 Q15 389 48 369 Q80 351 115 342 Q125 396 180 414 Q235 396 245 342 Q280 351 312 369 Q345 389 343 460Z",grad(c,30,365,330,460,[[0,"#dcb7e6"],[.5,"#fae0f1"],[1,"#c9a1de"]]),"#ae82c0",1.8);line(c,"M115 342 Q129 396 180 414 Q231 396 245 342","#fff3fa",4);for(const x of [76,284])line(c,`M${x} 377 Q${x+(x<180?-13:13)} 409 ${x+(x<180?-15:15)} 459`,"#b38bc8",1.2);
 for(const x of [79,281]){ellipse(c,x,191,19,31,sk,shade(s,-27),1.8);ellipse(c,x,193,10,19,s);ellipse(c,x,193,6,12,sk)}
 const jaw=f.jaw;
 path(c,`M180 72 Q107 64 88 133 Q74 182 91 230 Q102 267 ${139-jaw} 295 Q180 320 ${221+jaw} 295 Q258 267 269 230 Q286 182 272 133 Q253 64 180 72Z`,grad(c,100,90,265,300,[[0,shade(sk,17)],[.52,sk],[1,shade(sk,-17)]]),shade(s,-30),2);
 ellipse(c,124,234,28,14,grad(c,96,227,152,241,[[0,"#e28e8b00"],[.55,shade(sk,-30)],[1,"#e28e8b00"]]),null,1,-.14);ellipse(c,236,234,28,14,grad(c,208,227,264,241,[[0,"#e28e8b00"],[.55,shade(sk,-30)],[1,"#e28e8b00"]]),null,1,.14);
 // Eyebrows and makeup, large expressive cartoon eyes.
 for(const x of [132,228]){
  let shape=f.eye===0?7:f.eye===4?13:10;
  line(c,`M${x-28} 151 Q${x} ${132-shape*.15} ${x+28} 151`,f.brow,4.1);
  if(look.shadow>=0){let cc=shadows[look.shadow][1];path(c,`M${x-32} 185 Q${x-26} 151 ${x} 153 Q${x+27} 151 ${x+32} 185 Q${x} 166 ${x-32} 185Z`,grad(c,x,151,x,185,[[0,shade(cc,28)],[.65,cc],[1,shade(cc,-8)]]));for(let i=0;i<4;i++)sparkle(c,x-18+i*12,160+Math.abs(i-1.5)*3,1.9,"#fff4e4")}
  const y=190,ry=shape+9;
  path(c,`M${x-32} ${y} Q${x-19} ${y-ry-9} ${x} ${y-ry} Q${x+19} ${y-ry-3} ${x+32} ${y} Q${x+14} ${y+ry+4} ${x} ${y+ry} Q${x-20} ${y+ry+4} ${x-32} ${y}Z`,"#fffdf9",dark,1.6);
  ellipse(c,x,y,13,Math.min(ry-1,18),grad(c,x-7,y-15,x+8,y+16,[[0,shade(f.iris,-20)],[.45,f.iris],[1,shade(f.iris,40)]]),shade(f.iris,-40),1.2);
  ellipse(c,x,y,7,10,"#231e2a");ellipse(c,x-4,y-7,4.5,5,"#fff");ellipse(c,x+4,y+6,1.9,2.2,"#fff");
  line(c,`M${x-32} ${y} Q${x-19} ${y-ry-9} ${x} ${y-ry} Q${x+19} ${y-ry-3} ${x+32} ${y}`,dark,3.5);
  let ex=x<180?x-29:x+29,dir=x<180?-1:1;for(let k=0;k<3;k++)line(c,`M${ex-dir*k*6} ${y-3-k*3} Q${ex+dir*9-dir*k*6} ${y-10-k*3} ${ex+dir*9-dir*k*6} ${y-15-k*3}`,dark,2.3);
 }
 line(c,"M180 200 Q175 218 174 228 Q178 233 187 229",shade(s,-8),1.7);ellipse(c,181,224,5,2.5,shade(sk,24));let lip=look.lipstick<0?shade(sk,-30):lipsticks[look.lipstick][1];
 path(c,"M155 260 Q166 252 176 255 Q180 258 184 255 Q194 252 205 260 Q192 278 180 279 Q168 278 155 260Z",grad(c,180,254,180,279,[[0,shade(lip,-23)],[.5,lip],[1,shade(lip,22)]]),shade(lip,-35),1.2);
 line(c,"M156 261 Q179 268 204 261",shade(lip,-55),1.1);line(c,"M174 271 Q180 273 188 269",shade(lip,65),2);
}
function drawEarring(c,id,x,y){if(id<0)return;let col=accent[id%accent.length];if(id<8){motif(c,["pearl","flower","star","heart","gem","moon","flower","butterfly"][id],x,y,8,id===2||id===5?gold:col);return}
 if(id<11){ellipse(c,x,y+13,9,15,null,[gold,silver,pink][id-8],3.8);pearl(c,x,y,3.6);return}
 pearl(c,x,y,3.5);line(c,`M${x} ${y+3} L${x} ${y+14}`,gold,2);
 if(id===18){for(let i=-2;i<=2;i++)line(c,`M${x} ${y+9} L${x+i*3} ${y+26-Math.abs(i)*2}`,col,2.6);return}
 if(id===19){for(let i=-1;i<=1;i++)jewel(c,x+i*7,y+18+Math.abs(i)*-4,5,lavender);return}
 motif(c,["gem","pearl","heart","star","moon","flower","butterfly","leaf","gem","rainbow","bow","leaf","cherry"][id-11],x,y+21,10,col);
}
function drawGlitter(c,id){if(id<0)return;for(const side of [-1,1])for(let i=0;i<5;i++){let x=180+side*(48+i*7),y=225+Math.sin(i*1.5)*5+Math.abs(i-2)*1.5,r=i===2?5:2.7,col=[gold,pink,lavender,mint,white][(i+id)%5];if(id===0||id===9)star(c,x,y,r,id===9?col:white);else if(id===1)heart(c,x,y,r,pink);else if(id===2)moon(c,x,y,r,white);else if(id===3)ellipse(c,x,y,r,r,col);else if(id===4)butterfly(c,x,y,r,col);else if(id===5||id===8)sparkle(c,x,y,r+1,id===5?gold:white);else if(id===6)pearl(c,x,y,r);else flower(c,x,y,r,pink)}}
function drawAccessory(c,id){if(id<0)return;const x=245,y=86,col=accent[id%8];
 if(id<3){bow(c,242,72,21,[pink,lavender,blue][id]);return}
 if(id===3||id===4||id===23){line(c,"M85 119 Q101 44 180 42 Q259 44 275 119",id===4?gold:id===23?lavender:"#f5cddd",id===23?10:7);if(id===3)for(let i=0;i<13;i++){let a=Math.PI+i*Math.PI/12;pearl(c,180+Math.cos(a)*94,120+Math.sin(a)*79,4)}return}
 if(id===5){for(let i=0;i<7;i++){let a=Math.PI+i*Math.PI/6;flower(c,180+Math.cos(a)*88,106+Math.sin(a)*62,10,accent[i])}return}
 if(id===12||id===13){let a=id===12?"M123 66 L133 42 L153 58 L180 18 L207 58 L227 42 L237 66Z":"M126 66 L116 28 L150 43 L180 15 L210 43 L244 28 L234 66Z";path(c,a,grad(c,140,20,220,68,[[0,"#fff4b3"],[.6,gold],[1,"#b78636"]]),"#aa7139",1.7);for(const j of [-1,0,1])jewel(c,180+j*32,j===0?37:55,j===0?8:5,j===0?pink:blue);return}
 if(id===19||id===20){for(const i of [-1,1]){let xx=180+i*60;if(id===19){ellipse(c,xx,33,14,33,white,shade(pink,-25),1.5,i*.25);ellipse(c,xx,33,6,23,pink,null,1,i*.25)}else path(c,`M${xx-22} 65 L${xx} 12 L${xx+22} 65Z`,lavender,shade(lavender,-42),1.8)}return}
 if(id===18){bow(c,110,83,15,pink);bow(c,250,83,15,lavender);return}
 if(id===14||id===16||id===22){line(c,"M226 78 L264 94",id===22?gold:lavender,6);for(let i=0;i<5;i++){let xx=227+i*8,yy=79+i*3.5;if(id===16)pearl(c,xx,yy,4);else if(id===22)star(c,xx,yy,5,white);else ellipse(c,xx,yy,4,4,accent[i])}return}
 let kind=({6:"flower",7:"flower",8:"star",9:"heart",10:"moon",11:"butterfly",15:"cherry",17:"leaf",21:"flower"})[id];motif(c,kind,x,y,15,id===6?white:id===7?pink:id===10?gold:id===17?mint:col)
}
function drawNecklace(c,id){if(id<0)return;const col=accent[id%8],metal=id===2?silver:gold;let cy=id===3||id===4?330:355;
 if(id===0||id===19){for(let k=0;k<15;k++){let t=k/14,x=130+t*100,y=331+Math.sin(t*Math.PI)*(id===19?27:24);pearl(c,x,y,4.3);if(id===19)pearl(c,x,y+11,3.6)}return}
 if(id===3||id===4){line(c,"M132 326 Q180 352 228 326",id===3?pink:lavender,10);jewel(c,180,339,5,white);return}
 line(c,`M128 330 Q180 ${cy+28} 232 330`,metal,2.8);if([1,2].includes(id)){for(let i=0;i<11;i++){let t=i/10;ellipse(c,130+t*100,330+Math.sin(t*Math.PI)*25,2.8,1.8,null,metal,.8)}return}
 if(id===16||id===20||id===22||id===23){for(let i=0;i<7;i++){let t=i/6,x=140+t*80,y=337+Math.sin(t*Math.PI)*22;motif(c,id===20?"leaf":"gem",x,y,id===23?8:5,id===20?gold:id===22?pink:accent[i])}return}
 const kind=({5:"heart",6:"star",7:"moon",8:"gem",9:"flower",10:"butterfly",11:"rainbow",12:"pearl",13:"gem",14:"gem",15:"gem",17:"heart",18:"bow",21:"cherry"})[id];let color=id===13?"#d95272":id===14?blue:id===15?mint:id===17?gold:col;motif(c,kind,180,365,11,color);
}
function validLook(raw){const out={};for(const cat of categories){const lo=cat.clear?-1:0,hi=(cat.names||cat.palette).length-1,v=raw[cat.key];if(!Number.isInteger(v)||v<lo||v>hi)return null;out[cat.key]=v}return out}
function draw(canvas,look,mode="full"){const c=canvas.getContext("2d");const scale=Math.min(canvas.width/360,canvas.height/460);c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);c.setTransform(scale,0,0,scale,(canvas.width-360*scale)/2,(canvas.height-460*scale)/2);c.lineJoin="round";c.lineCap="round";if(mode==="full"){for(const [x,y,r] of [[35,84,10],[305,54,7],[325,241,10],[26,299,6],[315,361,8],[50,31,4],[318,120,4]])sparkle(c,x,y,r,"#fff")};
 const hc=hairColors[look.hair_color][1];drawHairBack(c,look.hair,hc);drawFace(c,look);drawHairFront(c,look.hair,hc);drawGlitter(c,look.glitter);drawEarring(c,look.earrings,79,214);drawEarring(c,look.earrings,281,214);drawNecklace(c,look.necklace);drawAccessory(c,look.accessory);
}

const SUPABASE_URL="https://fqhflhtpvoooartintsf.supabase.co";
const SUPABASE_KEY="sb_publishable_ZdDldrP-H9J-MViPJXbghw_PCgxN6si";

const endpoint=SUPABASE_URL+"/rest/v1/makeover_looks";
const headers={apikey:SUPABASE_KEY,"Content-Type":"application/json"};
const $=id=>document.getElementById(id);
let look={...defaultLook},current="face",saving=false,loading=false,loadNumber=0;
const gallerySlots=16;
const dateFormat=new Intl.DateTimeFormat("en-SG",{day:"numeric",month:"short",year:"numeric",timeZone:"Asia/Singapore"});
function activeCategory(){return categories.find(cat=>cat.key===current)}
function make(tag,cls,text){let node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node}
function renderPreview(){draw($("portrait"),look);$("look-title").textContent=faces[look.face].name;$("look-details").textContent=hairstyles[look.hair]+" · "+hairColors[look.hair_color][0]}
function renderTabs(){const nav=$("categories");nav.replaceChildren();for(const cat of categories){let b=make("button","category");b.type="button";b.role="tab";b.setAttribute("aria-selected",String(current===cat.key));b.setAttribute("aria-controls","options");b.append(make("span","",cat.icon),make("span","",cat.label));b.onclick=()=>{current=cat.key;renderTabs();renderOptions()};nav.append(b)}}
function optionArt(canvas,cat,index){
 const preview={...look,[cat.key]:index},c=canvas.getContext("2d");
 if(cat.key==="earrings"||cat.key==="necklace"||cat.key==="accessory"||cat.key==="glitter"){
  c.clearRect(0,0,canvas.width,canvas.height);
  if(cat.key==="earrings"){c.setTransform(2.4,0,0,2.4,0,0);drawEarring(c,index,17,14);drawEarring(c,index,37,14)}
  else if(cat.key==="necklace"){c.setTransform(1.03,0,0,1.03,-120,-271);drawNecklace(c,index)}
  else if(cat.key==="glitter"){c.setTransform(2,0,0,2,-437,-386);drawGlitter(c,index)}
  else{c.setTransform(.55,0,0,.55,-34,22);drawAccessory(c,index)}
  return
 }
 draw(canvas,preview,"thumb");
}
function renderOptions(){const cat=activeCategory(),names=cat.names||cat.palette.map(p=>p[0]);$("category-title").textContent=cat.title;$("category-help").textContent=cat.help;$("clear").hidden=!cat.clear;$("clear").disabled=look[cat.key]<0;
 const options=$("options");options.setAttribute("aria-label",cat.title);options.className="options"+(cat.palette?" swatches":"");options.replaceChildren();
 names.forEach((name,index)=>{const b=make("button","option");b.type="button";b.setAttribute("aria-pressed",String(look[cat.key]===index));b.setAttribute("aria-label",name);
 if(cat.palette){const swatch=make("span","swatch");swatch.style.backgroundColor=cat.palette[index][1];b.append(swatch)}
 else{const c=make("canvas");c.width=132;c.height=132;c.setAttribute("aria-hidden","true");b.append(c);optionArt(c,cat,index)}
 b.append(make("span","",name));b.onclick=()=>{look[cat.key]=index;renderPreview();for(const [i,option] of [...options.children].entries())option.setAttribute("aria-pressed",String(index===i));$("clear").disabled=false};options.append(b)
 });options.scrollTop=0;
}
function renderAll(){renderPreview();renderTabs();renderOptions()}
$("clear").onclick=()=>{const cat=activeCategory();if(!cat.clear)return;look[cat.key]=-1;renderPreview();renderOptions()};
$("reset").onclick=()=>{look={...defaultLook};current="face";renderAll();$("save-status").textContent=""};
$("surprise").onclick=()=>{for(const cat of categories)look[cat.key]=Math.floor(Math.random()*(cat.names||cat.palette).length);renderAll()};
$("download").onclick=()=>{const pic=document.createElement("canvas");pic.width=720;pic.height=920;const c=pic.getContext("2d");draw(pic,look);c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation="destination-over";c.fillStyle="#fce8f2";c.fillRect(0,0,pic.width,pic.height);pic.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="little-glow-look.png";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)},"image/png")};
function renderGallery(rows){const grid=$("gallery-grid");grid.replaceChildren();const safe=rows.map(row=>({row,look:validLook(row)})).filter(x=>x.look).slice(0,gallerySlots);
 for(let i=0;i<gallerySlots;i++){if(!safe[i]){const el=make("div","gallery-card empty");el.append(make("span","empty-mark","✧"),make("small","","Empty"));grid.append(el);continue}
  const {row,look:record}=safe[i],b=make("button","gallery-card");b.type="button";const pic=make("canvas");pic.width=360;pic.height=460;pic.setAttribute("aria-hidden","true");draw(pic,record);const day=Number.isFinite(Date.parse(row.created_at))?dateFormat.format(new Date(row.created_at)):"Unknown date";b.append(pic,make("strong","",String(row.designer)),make("small","",day));b.setAttribute("aria-label",String(row.designer)+" · "+day+" · Try this look");b.onclick=()=>{look={...record};current="face";renderAll();document.getElementById("studio").scrollIntoView({behavior:"smooth"});$("save-status").textContent=""};grid.append(b)
 }
 $("gallery-count").textContent=safe.length+"/16";$("nav-count").textContent=safe.length+"/16";
}
async function loadGallery(){const n=++loadNumber;$("gallery-status").textContent="Loading looks…";$("refresh").disabled=true;loading=true;
 try {const r=await fetch(endpoint+"?select=id,created_at,designer,"+fields.join(",")+"&order=created_at.desc,id.desc&limit=16",{headers,cache:"no-store"});if(!r.ok)throw Error("HTTP "+r.status);const rows=await r.json();if(n!==loadNumber)return false;if(!Array.isArray(rows))throw Error("Unexpected response");renderGallery(rows);$("gallery-status").textContent=rows.length?"":"No saved looks yet. Be the first to save one!";return true}
 catch(e){if(n===loadNumber){$("gallery-status").textContent="Couldn't load the shared lookbook. Tap Refresh to try again.";console.error("Gallery read:",e)}return false}
 finally{if(n===loadNumber){$("refresh").disabled=false;loading=false}}
}
$("refresh").onclick=()=>{if(!loading)void loadGallery()};
$("save-form").addEventListener("submit",async e=>{
 e.preventDefault();if(saving)return;let designer=$("designer").value.trim();
 if(!designer||designer.length>24||/[\x00-\x1f\x7f]/.test(designer)){$("save-status").textContent="Please use a nickname of 1–24 characters.";$("designer").focus();return}
 const snapshot=validLook(look);if(!snapshot)return;
 saving=true;$("save").disabled=true;$("save").textContent="Saving…";$("save-status").textContent="";
 try{const r=await fetch(endpoint,{method:"POST",headers:{...headers,Prefer:"return=minimal"},body:JSON.stringify({designer,...snapshot})});if(!r.ok)throw Error("HTTP "+r.status);const ok=await loadGallery();$("save-status").textContent=ok?"Saved! Your look is in the lookbook.":"Look saved! Tap Refresh to load the gallery."}
 catch(e){$("save-status").textContent="Couldn't save your look. Check your connection and try again.";console.error("Gallery save:",e)}
 finally{saving=false;$("save").disabled=false;$("save").textContent="♡ Save final look"}
});
renderAll();renderGallery([]);void loadGallery();
