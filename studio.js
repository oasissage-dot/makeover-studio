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
// Append new options without renumbering existing saved designs.
const originalFaces=faces.slice();
const faceVariations=[
 ["Soft glow",10,-2,1,"#83604a",11],
 ["Rosy",3,4,2,"#795346",7],
 ["Bright eyes",-5,0,3,"#534044",14],
 ["Sun-kissed",-13,5,4,"#674a31",10],
 ["Sweet smile",6,-4,0,"#77565d",9]
];
for(const [name,tone,jaw,eye,iris,eyeShape] of faceVariations)
 for(const base of originalFaces)
  faces.push({...base,name:base.name+" · "+name,skin:shade(base.skin,tone),shade:shade(base.shade,tone),jaw:jaw+base.jaw,eye,iris:base.eye===1?shade(base.iris,tone):shade(iris,tone),eyeShape});
hairstyles.push("Curtain bangs","Bubble ponytails","Side bun","Asymmetric bob","Sleek swept back","Long fishtail");
hairColors.push(
 ["Espresso","#35262a"],["Mocha","#765044"],["Dark auburn","#72352f"],["Cinnamon","#a76039"],["Caramel","#bd8b57"],
 ["Champagne blonde","#e9d3a2"],["Platinum","#f8e8cf"],["Ash brown","#93877c"],["Silver grey","#b8b9c5"],["Slate","#6e7080"],
 ["Strawberry blonde","#e6ae88"],["Coral pink","#ef958d"],["Fuchsia","#b84391"],["Magenta","#98417b"],["Lilac mist","#cfc3ef"],
 ["Indigo","#514f9c"],["Periwinkle","#8999e4"],["Turquoise","#47a7bf"],["Emerald","#3f9878"],["Peacock teal","#235e70"]
);
shadows.push(
 ["Cream","#f0d9bc"],["Vanilla","#f5e5b2"],["Apricot","#ecab80"],["Rose gold","#c79892"],["Bronze","#ad7c51"],
 ["Copper","#b86844"],["Cocoa","#875347"],["Taupe","#968077"],["Espresso","#6f504b"],["Bubblegum","#edadd1"],
 ["Fuchsia","#ce5ba3"],["Mulberry","#8c527c"],["Periwinkle","#929de8"],["Indigo","#6668b2"],["Turquoise","#52c1d0"],
 ["Teal","#3b9e9f"],["Jade","#59a985"],["Lime","#b8cf70"],["Pearl","#f5f0ed"],["Charcoal","#6d6c83"]
);
lipsticks.push(
 ["Ballet pink","#f4a6bd"],["Bubblegum","#ee87c4"],["Dusty pink","#c68e9f"],["Fuchsia","#d34a96"],["Magenta","#b53c81"],
 ["Raspberry","#c94675"],["Cranberry","#a83b58"],["Wine","#77334b"],["Crimson","#b32b44"],["Scarlet","#e34340"],
 ["Tomato","#ee694b"],["Tangerine","#f19553"],["Apricot","#e9b18e"],["Terracotta","#bd7359"],["Cinnamon","#9f5e4e"],
 ["Chocolate","#825449"],["Mocha","#9a7269"],["Sand nude","#cea58e"],["Lilac","#c28acb"],["Amethyst","#925caa"]
);
earringNames.push("Aquamarine halos","Double hearts","Sunflower hoops","Golden comet","Pearl cascade","Emerald fans");
glitterNames.push("Confetti cheeks","Rose crystals","Tiny rainbows","Silver moons","Daisy trail","Golden hearts","Pink stardust","Ocean gems","Purple butterflies","Mint sparkles","Sunshine dots","Blossom arc","Candy hearts","Diamond dust","Little crowns","Blue stars","Peach freckles","Frost snowflakes","Rainbow swirls","Celestial trio");
accessoryNames.push("Sunflower band","Rainbow bow","Sapphire comb","Gemstone clips","Pearl tiara","Fairy wings");
necklaceNames.push("Aquamarine teardrop","Triple hearts","Sunflower garland","Silver star chain","Emerald collar","Moon and stars");
const dresses=[
 ["Lavender satin","#c6a0e7","#f8dcff","satin",0],
 ["Rose petal","#ee92b5","#ffe5f0","flowers",1],
 ["Bluebell dots","#8ebce3","#f9f9ff","dots",2],
 ["Mint garden","#83c7ae","#fff2c7","leaves",3],
 ["Golden princess","#eac16f","#fff4bb","sparkles",4],
 ["Cherry sweetheart","#db5579","#ffd5e1","hearts",0],
 ["Lilac lace","#b29bd7","#f8ebff","lace",1],
 ["Pink picnic","#f2a3be","#fff1f6","gingham",2],
 ["Ocean waves","#599bcf","#c8efff","waves",3],
 ["Ruby ballgown","#bd3c64","#ffbfcc","gems",4],
 ["Sky stripes","#8bb9f0","#fff5e8","stripes",0],
 ["Peach blossom","#f4a988","#fff2bb","flowers",1],
 ["Midnight stars","#61548d","#f4ca83","stars",2],
 ["Lemon daisy","#f4d976","#fff7dc","flowers",3],
 ["Silver frost","#a7c9df","#fffaff","sparkles",4],
 ["Coral butterfly","#ec8e83","#fce6c5","butterflies",0],
 ["Plum velvet","#8c629f","#dbb4ec","satin",1],
 ["Aqua diamonds","#64b8c5","#dafffc","diamonds",2],
 ["Rainbow party","#c28ad5","#fff3bc","rainbow",3],
 ["Emerald leaves","#4fa88d","#c6f2ba","leaves",4],
 ["Cotton candy","#e9a9d6","#fce5fa","dots",0],
 ["Navy sailor","#435c91","#f8eadb","stripes",1],
 ["Apricot ribbons","#edb08f","#fff2eb","bows",2],
 ["Orchid hearts","#ac73bc","#f7d9fc","hearts",3],
 ["Pearl ivory","#f7e8d9","#fff9fa","lace",4],
 ["Watermelon pop","#e6798f","#9ad8a8","dots",0],
 ["Twilight gems","#7966b0","#badaf9","gems",1],
 ["Sunflower picnic","#eab655","#fff6ca","gingham",2],
 ["Jade fairy","#80bd99","#e1fad1","butterflies",3],
 ["Starlight gala","#596eaf","#e2dcff","stars",4]
];
const backdrops=[
 ["Blush pink","#f8d4e5"],["Lilac","#e1d5f8"],["Baby blue","#cde8f8"],["Mint green","#d2f0df"],["Butter yellow","#fff0b6"],["Peach","#ffddc8"],["Ivory","#fff7e7"],["Dusty rose","#e9b7c9"],
 ["Rose garden","garden"],["Enchanted forest","forest"],["Cherry blossom park","cherry"],["Tropical beach","beach"],["Ocean sunset","sunset"],["Starry night","stars"],["Moonlit garden","moon"],["Rainbow meadow","rainbow"],["Cloud kingdom","clouds"],["Mountain valley","mountains"],["Snowy village","snow"],["Autumn park","autumn"],["Butterfly garden","butterflies"],["Candy land","candy"],["Princess castle","castle"],["Flower shop","shop"],["Dreamy bedroom","bedroom"],["City skyline","city"],["Fairy lights","lights"],["Lily pond","pond"],["Underwater world","underwater"],["Outer space","space"]
];
const ART_W=360,ART_H=460,SCENE_H=640;
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function cloud(c,x,y,r,col="#fffaf7"){ellipse(c,x-r*.68,y+r*.15,r*.7,r*.35,col);ellipse(c,x,y-r*.13,r*.68,r*.51,col);ellipse(c,x+r*.65,y+r*.06,r*.67,r*.39,col);ellipse(c,x,y+r*.3,r*1.4,r*.28,col)}
function hill(c,y,col,offset=0){path(c,`M0 ${y+12} Q${90+offset} ${y-90} 180 ${y-1} Q270 ${y-70} 360 ${y+12} V640 H0Z`,col)}
function tree(c,x,y,s,kind="leaf"){const trunk=kind==="snow"?"#886775":"#8f6557";path(c,`M${x-7*s} ${y} L${x-4*s} ${y-105*s} L${x+4*s} ${y-105*s} L${x+9*s} ${y}Z`,trunk);if(kind==="snow"||kind==="pine"){for(let j=0;j<3;j++){let yy=y-50*s-j*40*s;path(c,`M${x} ${yy-85*s} L${x-45*s+j*5*s} ${yy} L${x+45*s-j*5*s} ${yy}Z`,kind==="snow"?"#a3c7c1":"#609a80");if(kind==="snow")line(c,`M${x-30*s} ${yy-25*s} L${x} ${yy-12*s} L${x+30*s} ${yy-25*s}`,"#fff9f7",5*s)}}else{const cols=kind==="cherry"?["#e6abc7","#f4c9df","#fbdceb"]:kind==="autumn"?["#e4a352","#d8875c","#f4c977"]:["#88b79a","#70a98d","#add0a0"];for(let k=0;k<8;k++){let a=k*Math.PI/4;ellipse(c,x+Math.cos(a)*31*s,y-120*s+Math.sin(a)*27*s,33*s,31*s,cols[k%3])}}}
function drawBackdrop(c,id){
 const item=backdrops[id]||backdrops[0];if(id<8){rect(c,0,0,ART_W,SCENE_H,item[1]);return}
 const kind=item[1];let sky=["#cdebf2","#f9e8d9"],ground="#a6c8a2";
 const palettes={garden:["#f9dce9","#fff2c9"],forest:["#b5d8bf","#e3efd0"],cherry:["#f7d9ec","#fff1db"],beach:["#9bdbed","#e9f8f5"],sunset:["#b39acb","#f8b3a5"],stars:["#4f4f83","#9c90bb"],moon:["#5c6297","#a4b0cd"],rainbow:["#b5dff3","#f8f3d4"],clouds:["#bac7fc","#fce6f4"],mountains:["#b5d7ed","#fff4d8"],snow:["#c1d5ef","#f5f1fc"],autumn:["#f5d0a3","#fff0cd"],butterflies:["#d8e8ae","#f9e4eb"],candy:["#f7c3dd","#ffe8c4"],castle:["#c8c3f2","#ffe5ef"],shop:["#f6d2dc","#fff3e3"],bedroom:["#dfc9ed","#fff1e9"],city:["#b4c4e9","#f4d6dd"],lights:["#776096","#c69bc1"],pond:["#addcdd","#e0f0cb"],underwater:["#60b8d5","#c5efdf"],space:["#39395e","#7775ac"]};sky=palettes[kind]||sky;
 rect(c,0,0,360,640,grad(c,0,0,0,640,[[0,sky[0]],[1,sky[1]]]));
 const land=["garden","forest","cherry","rainbow","mountains","snow","autumn","butterflies","castle","pond"];
 if(land.includes(kind)){ground=kind==="snow"?"#f8fafc":kind==="autumn"?"#e9be7e":"#b1ce9a";hill(c,358,shade(ground,-25));hill(c,426,ground,35);hill(c,522,shade(ground,22),-30)}
 if(["garden","cherry","autumn","forest","butterflies"].includes(kind)){const treeKind=kind==="cherry"?"cherry":kind==="autumn"?"autumn":kind==="forest"?"pine":"leaf";tree(c,19,462,1.35,treeKind);tree(c,338,428,1.25,treeKind);if(kind==="forest"){tree(c,64,344,.85,"pine");tree(c,294,361,.82,"pine")}else for(let i=0;i<14;i++){let x=i%2?14+(i*13)%63:292+(i*11)%59,y=445+(i*23)%172;flower(c,x,y,5+i%3,kind==="autumn"?"#e9a65f":kind==="cherry"?"#f2b7d4":accent[i%8])}if(kind==="cherry")for(let i=0;i<14;i++)ellipse(c,(i*83)%360,40+(i*31)%310,4,2.4,"#ffe7f5",null,1,.7);if(kind==="butterflies")for(let i=0;i<7;i++)butterfly(c,i%2?26+i*3:325-i*3,110+i*47,9,accent[i%8]);if(kind==="garden"){for(const x of [24,328]){line(c,`M${x} 520 Q${x+8} 455 ${x} 392`,"#6b9979",4);for(let j=0;j<5;j++)flower(c,x+(j%2?8:-8),410+j*23,11,"#df86aa")}}}
 if(kind==="beach"||kind==="sunset"){ellipse(c,kind==="sunset"?278:62,kind==="sunset"?185:85,40,40,"#ffe6a6");rect(c,0,255,360,270,kind==="sunset"?"#9e95be":"#7cc6d7");hill(c,526,"#f3d49b");for(let i=0;i<6;i++)line(c,`M0 ${292+i*39} Q90 ${270+i*39} 180 ${292+i*39} T360 ${292+i*39}`,"#ffffff88",2);if(kind==="beach"){for(let i=0;i<4;i++)cloud(c,25+i*105,110+(i%2)*28,18);line(c,"M323 530 Q311 318 296 248","#97745b",12);for(let i=0;i<5;i++){let a=-Math.PI+i*.78;path(c,`M296 248 Q${296+Math.cos(a)*50} ${248+Math.sin(a)*62} ${296+Math.cos(a)*85} ${248+Math.sin(a)*63} Q${296+Math.cos(a)*37} ${248+Math.sin(a)*18} 296 248Z`,"#63ac89")}}else for(let i=0;i<6;i++)line(c,`M${38+i*45} ${224+i%2*19} l22 -4`,"#f5d5bf",2)}
 if(kind==="stars"||kind==="moon"||kind==="space"||kind==="lights"){for(let i=0;i<32;i++){let x=(i*89+18)%360,y=(i*47+11)%590;if(kind==="lights")ellipse(c,x,y,3+(i%4),3+i%3,["#ffe6ae","#fac5dd","#e6d5ff"][i%3]);else sparkle(c,x,y,2+i%4,kind==="space"?"#d9e6ff":"#fff5cf")}
 if(kind==="moon"){moon(c,305,72,37,"#fff1bc");hill(c,515,"#768fa1");for(let i=0;i<10;i++)flower(c,i%2?22:338,465+i*17,6,"#c5c7ef")}
 if(kind==="space"){ellipse(c,304,97,33,33,"#c8a7e6");ellipse(c,304,97,56,12,null,"#f5cde8",4,-.32);ellipse(c,49,452,28,28,"#83b7cd")}
 if(kind==="lights"){for(let j=0;j<3;j++){line(c,`M0 ${65+j*65} Q180 ${137+j*65} 360 ${65+j*65}`,"#d3b6d2",1.3);for(let k=0;k<11;k++){const x=k*36,y=65+j*65+Math.sin(k*Math.PI/10)*35;ellipse(c,x,y,5,7,"#ffe8a9");sparkle(c,x,y,12,"#ffffff55")}}}}
 if(kind==="rainbow"){for(let j=0;j<6;j++){c.beginPath();c.arc(180,235,157-j*10,Math.PI,Math.PI*2);c.strokeStyle=["#f1a6bc","#ffd39e","#fff3b6","#b5dba9","#a4cce9","#c9b8e9"][j];c.lineWidth=10;c.stroke()}cloud(c,28,232,23);cloud(c,330,232,23);for(let i=0;i<15;i++)flower(c,i%2?26+(i*11)%50:286+(i*7)%64,410+i*13,5,accent[i%8])}
 if(kind==="clouds"){for(let i=0;i<11;i++)cloud(c,(i*101)%360,67+i*49,23+i%3*10,"#fff5fa");for(let i=0;i<10;i++)star(c,(i*63)%360,50+i*51,5,"#fff0ad")}
 if(kind==="mountains"||kind==="snow"){for(let i=0;i<4;i++){let x=-38+i*120,top=162-i%2*56;path(c,`M${x-62} 390 L${x+51} ${top} L${x+175} 390Z`,"#99afc2");path(c,`M${x+9} ${top+84} L${x+51} ${top} L${x+98} ${top+91} L${x+62} ${top+74} L${x+43} ${top+89} L${x+29} ${top+70}Z`,"#fff9f8")}if(kind==="snow"){for(const x of [25,331])tree(c,x,480,1,"snow");for(let i=0;i<5;i++){let x=i*90-22,y=512+i%2*26;rect(c,x,y,54,75,"#e3b7c5");path(c,`M${x-8} ${y} L${x+27} ${y-32} L${x+62} ${y}Z`,"#fff9ff");rect(c,x+17,y+14,16,19,"#ffe9a8")}for(let i=0;i<24;i++)sparkle(c,(i*83)%360,21+i*25,3,"#fff")}else{tree(c,26,530,1,"pine");tree(c,337,510,1,"pine")}}
 if(kind==="candy"){for(let j=0;j<6;j++){const x=j%2?25+j*6:334-j*6,y=200+j*57;line(c,`M${x} ${y+23} L${x} 620`,"#fff9eb",7);ellipse(c,x,y,24,24,accent[j]);for(let k=0;k<4;k++)line(c,`M${x-17} ${y-12+k*8} Q${x} ${y-20+k*8} ${x+17} ${y-12+k*8}`,"#fff6ef",4)}hill(c,574,"#f8d5eb")}
 if(kind==="castle"){for(const x of [23,270]){rect(c,x,200,67,300,"#f5d8dc");path(c,`M${x-8} 200 L${x+33} 108 L${x+75} 200Z`,"#a894cb");rect(c,x+25,246,16,36,"#ae9cc6");rect(c,x+25,329,16,36,"#ae9cc6")}rect(c,84,281,192,239,"#f6dfdf");for(let x=88;x<276;x+=36)rect(c,x,260,20,24,"#f6dfdf");hill(c,553,"#a7c4a2")}
 if(kind==="shop"||kind==="bedroom"){const wall=kind==="shop"?"#fff4eb":"#ead8f2";rect(c,0,88,360,475,wall);rect(c,0,560,360,80,kind==="shop"?"#e3bba0":"#d9bcce");for(let i=0;i<8;i++)line(c,`M${i*55} 560 L${i*56-40} 640`,"#c9a5b9",1.2);
 if(kind==="shop"){for(let i=0;i<8;i++){let col=i%2?"#fbe6ed":"#d699b9";rect(c,i*45,0,45,112,col);ellipse(c,i*45+22,112,22,15,col)}for(let x of [20,300]){rect(c,x-13,268,55,160,"#c5957e");for(let i=0;i<3;i++){rect(c,x-10,279+i*47,48,4,"#90695f");for(let k=0;k<3;k++)flower(c,x+k*13,268+i*47,6,accent[(i+k)%8])}}}else{rect(c,241,130,106,218,"#b8d4e9");rect(c,289,130,5,218,"#fff");rect(c,241,234,106,5,"#fff");path(c,"M231 128 H264 Q249 227 254 348 H219Z","#c49acc");path(c,"M324 128 H354 V348 H318 Q326 227 324 128Z","#c49acc");rect(c,5,425,70,120,"#e8b5c9");ellipse(c,40,433,37,18,"#fff7f3");rect(c,0,475,90,90,"#bfa1d5");for(let i=0;i<5;i++)star(c,25+i*18,44+i%2*25,5,"#fff4bf")}}
 if(kind==="city"){ellipse(c,295,88,36,36,"#fff1ce");for(let i=0;i<8;i++){let x=i*49-8,y=249+(i*37)%110;rect(c,x,y,45,640-y,["#929ac0","#b29dc4","#8096b0"][i%3]);for(let j=0;j<5;j++)for(let k=0;k<2;k++)rect(c,x+9+k*17,y+14+j*31,8,13,"#f3daa9")}rect(c,0,569,360,71,"#b0a2b7")}
 if(kind==="pond"){ellipse(c,180,522,198,96,"#79bdc9");for(let i=0;i<11;i++){let x=(i*77)%360,y=462+(i*29)%111;ellipse(c,x,y,16,8,"#83b892");flower(c,x,y-4,6,i%2?"#f1a6c8":"#fff3e1")}for(const x of [12,341])for(let j=0;j<4;j++)line(c,`M${x+j*3} 527 Q${x+j*4+7} ${467-j*8} ${x+j*4} ${433-j*8}`,"#679b7d",2)}
 if(kind==="underwater"){for(let i=0;i<21;i++)ellipse(c,(i*71)%360,31+(i*43)%580,3+i%8,3+i%8,null,"#ffffff88",1.8);for(const x of [15,38,309,340]){line(c,`M${x} 640 Q${x-25} 590 ${x} 542 T${x} 456`,"#64ad92",7);line(c,`M${x+5} 640 Q${x+24} 600 ${x+5} 562`,"#e49cc0",5)}for(let i=0;i<4;i++){let x=i%2?28:324,y=117+i*91;ellipse(c,x,y,13,7,accent[i]);path(c,`M${x-10} ${y} L${x-23} ${y-9} L${x-23} ${y+9}Z`,accent[i]);ellipse(c,x+6,y-1,1.5,1.5,dark)}}
}
// All clothing ends at the bottom of the original head-and-shoulders portrait.
function neckline(shape){return [
 "M115 342 Q129 396 180 414 Q231 396 245 342",
 "M115 342 Q129 391 180 402 Q231 391 245 342",
 "M122 342 L135 384 Q180 394 225 384 L238 342",
 "M115 342 Q139 384 180 414 Q221 384 245 342",
 "M115 342 Q133 386 155 389 Q180 379 205 389 Q227 386 245 342"
 ][shape]}
function dressShape(shape){const neck=neckline(shape);return neck+" Q280 351 312 369 Q345 389 343 460 H17 Q15 389 48 369 Q80 351 "+(shape===2?"122":"115")+" 342Z"}
function drawDress(c,id){const [name,col,acc,pattern,shape]=dresses[id]||dresses[0],d=dressShape(shape);
 c.save();path(c,d,grad(c,30,350,330,460,[[0,shade(col,30)],[.52,col],[1,shade(col,-20)]]),shade(col,-46),1.8);c.clip(new Path2D(d));
 if(pattern==="satin"){for(let x=15;x<350;x+=38)path(c,`M${x} 348 Q${x+12} 400 ${x+20} 460 L${x+5} 460 Q${x-8} 400 ${x} 348Z`,"#ffffff25")}
 else if(pattern==="gingham"){for(let x=0;x<360;x+=24)rect(c,x,340,11,125,acc+"66");for(let y=340;y<465;y+=24)rect(c,0,y,360,11,acc+"66")}
 else if(pattern==="stripes"){for(let y=349;y<465;y+=21)rect(c,0,y,360,8,acc+"bb")}
 else if(pattern==="waves"){for(let y=350;y<465;y+=22)line(c,`M0 ${y} Q45 ${y-17} 90 ${y} T180 ${y} T270 ${y} T360 ${y}`,acc,3)}
 else if(pattern==="lace"){for(let y=354;y<465;y+=20)for(let x=5;x<360;x+=20){ellipse(c,x,y,9,7,null,acc,1.4);ellipse(c,x+10,y+10,4.5,4.5,acc+"88")}}
 else if(pattern==="rainbow"){for(let y=350;y<465;y+=18)rect(c,0,y,360,12,["#ffcad4","#ffebb0","#bde6d3","#b6d6f4","#dfc1f1"][Math.round((y-350)/18)%5])}
 else{for(let row=0;row<5;row++)for(let i=0;i<12;i++){const x=8+i*31+(row%2)*15,y=352+row*26,r=pattern==="dots"?3.8:6.5;if(pattern==="dots")ellipse(c,x,y,r,r,acc);else if(pattern==="sparkles")sparkle(c,x,y,r,acc);else if(pattern==="diamonds")path(c,`M${x} ${y-r} L${x+r} ${y} L${x} ${y+r} L${x-r} ${y}Z`,acc);else motif(c,({flowers:"flower",leaves:"leaf",hearts:"heart",gems:"gem",stars:"star",butterflies:"butterfly",bows:"bow"})[pattern],x,y,r,acc)}}
 c.restore();line(c,neckline(shape),acc,4);for(const x of [76,284])line(c,`M${x} 377 Q${x+(x<180?-13:13)} 409 ${x+(x<180?-15:15)} 459`,shade(col,-25),1.2);
 if(shape===1||shape===3)bow(c,180,422,11,acc);else if(shape===4)jewel(c,180,411,6,acc);
}

const defaultLook={face:0,hair:2,hair_color:1,shadow:0,lipstick:0,earrings:0,glitter:0,accessory:0,necklace:0,dress:0,background:0};
const fields=Object.keys(defaultLook);
const categories=[
 {key:"face",title:"Choose a face",label:"Face",icon:"☺",names:faces.map(f=>f.name),help:"30 faces: six variations of each original face type."},
 {key:"hair",title:"Hairstyles",label:"Hair style",icon:"❦",names:hairstyles,help:"Choose from 30 cuts and styles."},
 {key:"hair_color",title:"Hair colour",label:"Hair colour",icon:"🌈",palette:hairColors,help:"30 colours for any hairstyle."},
 {key:"shadow",title:"Eye shadow",label:"Eye shadow",icon:"✦",palette:shadows,help:"30 eye shadow colours.",clear:true},
 {key:"lipstick",title:"Lipstick",label:"Lipstick",icon:"💄",palette:lipsticks,help:"Try 30 lovely shades.",clear:true},
 {key:"earrings",title:"Earrings",label:"Earrings",icon:"◇",names:earringNames,help:"30 matching pairs.",clear:true},
 {key:"glitter",title:"Face glitter",label:"Glitter",icon:"✨",names:glitterNames,help:"30 sparkling cheek designs.",clear:true},
 {key:"accessory",title:"Hair accessories",label:"Hair accessories",icon:"🎀",names:accessoryNames,help:"30 crowns, clips, bows and more.",clear:true},
 {key:"necklace",title:"Necklaces",label:"Necklaces",icon:"♧",names:necklaceNames,help:"30 pieces of jewellery for the neck.",clear:true},
 {key:"dress",title:"Dresses",label:"Dress",icon:"👗",names:dresses.map(x=>x[0]),help:"30 different colours, prints and dress styles."},
 {key:"background",title:"Backgrounds",label:"Background",icon:"🖼️",names:backdrops.map(x=>x[0]),help:"8 plain colours and 22 illustrated scenes."}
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
function drawHairBack(c,h,col){const outline=shade(col,-50),g=grad(c,55,50,310,365,[[0,shade(col,22)],[.5,col],[1,outline]]);let type=["long","long","wave","wave","bob","bob","short","short","up","up","up","up","up","up","up","up","up","long","lob","long","wave","up","lob","up","long","up","up","bob","up","long"][h];
 if(h===25){for(const side of [-1,1]){let x=180+side*111;for(let i=0;i<4;i++){ellipse(c,x+side*i*4,151+i*49,26-i*3,29-i*2,g,outline,1.8);if(i<3)ellipse(c,x+side*(i*4+2),177+i*49,13-i*2,4,pink)}}}
 if(h===26){ellipse(c,77,195,49,45,g,outline,2);for(let i=0;i<4;i++)ellipse(c,77,195,34-i*7,33-i*7,null,shade(col,30),1.3)}
 if(h===8||h===9){path(c,h===8?"M227 74 Q316 6 329 116 Q345 172 308 259 Q315 182 274 171 L229 145Z":"M239 158 Q335 177 317 267 Q303 325 271 347 Q286 269 245 230Z",g,outline,2)}
 if(h===10){for(const x of [72,288]){path(c,`M${x} 117 Q${x+(x<180?-70:70)} 130 ${x+(x<180?-34:34)} 265 Q${x} 316 ${x+(x<180?22:-22)} 221Z`,g,outline,2)}}
 if(h===11||h===23)ellipse(c,180,h===11?44:32,h===11?54:35,h===11?42:31,g,outline,2);
 if(h===12){ellipse(c,105,52,43,41,g,outline,2);ellipse(c,255,52,43,41,g,outline,2)}
 if(h===13)ellipse(c,253,208,44,42,g,outline,2);
 if(h===21||h===3||h===20){const r=h===21?39:h===3?31:22;for(let i=0;i<22;i++){const a=i*Math.PI*2/22,xx=180+Math.cos(a)*(h===21?112:102),yy=147+Math.sin(a)*(h===21?101:115);ellipse(c,xx,yy,r,r*.9,g,outline,1.3)}}
 path(c,h===27?"M70 174 Q55 93 107 54 Q180 14 253 54 Q305 93 290 174 L306 329 Q278 347 234 316 L130 257 Q90 279 75 240Z":h===5?"M72 173 Q55 91 110 55 Q180 19 250 55 Q305 91 288 173 L277 221 Q251 244 230 228 L130 228 Q109 244 83 221Z":backPaths[type],g,outline,2);
 if(h===2||h===3||h===20){for(const x of [73,87,101,259,273,287])line(c,`M${x} 168 Q${x-13} 205 ${x+7} 234 T${x} 289 T${x-3} 347`,shade(col,27),2.2)}
 else if(type==="long"||type==="lob"||type==="bob"){let bottom=type==="long"?340:type==="lob"?296:250;for(const x of [81,95,106,254,265,279])line(c,`M${x} 156 Q${x-10} 217 ${x} ${bottom}`,shade(col,24),2)}
 if(h===15){braid(c,83,174,151,col,-1);braid(c,277,174,151,col,1)}
 if(h===16)braid(c,273,169,170,col,1);
 if(h===29){braid(c,279,181,174,col,1);braid(c,267,184,172,col,1)}
 if(h===22)for(const xx of [76,96,116,244,264,284])braid(c,xx,170,112,col,xx<180?-1:1);
}
function drawHairFront(c,h,col){const out=shade(col,-48),g=grad(c,92,43,260,180,[[0,shade(col,37)],[.3,shade(col,12)],[.72,col],[1,shade(col,-20)]]);
 let d;
 if(h===24)d="M75 180 Q51 91 106 56 Q180 14 254 56 Q308 93 285 180 L269 214 Q281 153 234 118 Q200 95 180 74 Q160 95 126 118 Q79 153 91 214Z";
 else if(h===28)d="M76 180 Q49 90 116 52 Q180 20 244 52 Q311 90 284 180 Q269 153 266 117 Q180 54 94 117 Q91 153 76 180Z";
 else if(h===27)d="M77 180 Q54 99 104 59 Q186 14 249 58 Q308 94 285 181 L277 247 Q254 204 244 116 Q162 144 119 112 L89 178Z";
 else if([0,2,3,10,14,15,16,17,18,20,21,22,25,29].includes(h))d="M77 181 Q53 108 99 65 Q134 34 180 41 Q226 34 261 65 Q307 108 283 181 Q271 137 246 110 Q212 100 180 73 Q151 104 114 113 Q89 143 77 181Z";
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
 // Original close-up shoulders, collar and neck.
 path(c,"M128 292 Q132 326 100 341 Q52 349 29 393 Q17 425 17 460 H343 Q343 425 331 393 Q308 349 260 341 Q228 326 232 292Z",grad(c,160,290,185,453,[[0,s],[.35,sk],[1,shade(sk,12)]]),shade(s,-25),1.8);
 drawDress(c,look.dress);
 for(const x of [79,281]){ellipse(c,x,191,19,31,sk,shade(s,-27),1.8);ellipse(c,x,193,10,19,s);ellipse(c,x,193,6,12,sk)}
 const jaw=f.jaw;
 path(c,`M180 72 Q107 64 88 133 Q74 182 91 230 Q102 267 ${139-jaw} 295 Q180 320 ${221+jaw} 295 Q258 267 269 230 Q286 182 272 133 Q253 64 180 72Z`,grad(c,100,90,265,300,[[0,shade(sk,17)],[.52,sk],[1,shade(sk,-17)]]),shade(s,-30),2);
 ellipse(c,124,234,28,14,grad(c,96,227,152,241,[[0,"#e28e8b00"],[.55,shade(sk,-30)],[1,"#e28e8b00"]]),null,1,-.14);ellipse(c,236,234,28,14,grad(c,208,227,264,241,[[0,"#e28e8b00"],[.55,shade(sk,-30)],[1,"#e28e8b00"]]),null,1,.14);
 // Eyebrows and makeup, large expressive cartoon eyes.
 for(const x of [132,228]){
  let shape=f.eyeShape??(f.eye===0?7:f.eye===4?13:10);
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
function drawEarring(c,id,x,y){if(id<0)return;let col=accent[id%accent.length];
 if(id>=24){pearl(c,x,y,3.7);
  if(id===24){ellipse(c,x,y+14,10,13,null,silver,2.7);jewel(c,x,y+14,7,"#62ccd4")}
  else if(id===25){heart(c,x,y+9,6,pink);heart(c,x,y+21,9,"#d95f93")}
  else if(id===26){ellipse(c,x,y+12,10,13,null,gold,2.3);flower(c,x,y+23,8,"#f8d36a")}
  else if(id===27){line(c,`M${x} ${y+4} Q${x-5} ${y+14} ${x} ${y+23}`,gold,3);star(c,x,y+23,9,gold)}
  else if(id===28){for(let i=0;i<3;i++)pearl(c,x+(i%2?2:-2),y+9+i*7,4.8)}
  else{for(let i=-1;i<=1;i++)jewel(c,x+i*7,y+19-Math.abs(i)*3,6,"#4cc796")}
  return;
 }if(id<8){motif(c,["pearl","flower","star","heart","gem","moon","flower","butterfly"][id],x,y,8,id===2||id===5?gold:col);return}
 if(id<11){ellipse(c,x,y+13,9,15,null,[gold,silver,pink][id-8],3.8);pearl(c,x,y,3.6);return}
 pearl(c,x,y,3.5);line(c,`M${x} ${y+3} L${x} ${y+14}`,gold,2);
 if(id===18){for(let i=-2;i<=2;i++)line(c,`M${x} ${y+9} L${x+i*3} ${y+26-Math.abs(i)*2}`,col,2.6);return}
 if(id===19){for(let i=-1;i<=1;i++)jewel(c,x+i*7,y+18+Math.abs(i)*-4,5,lavender);return}
 motif(c,["gem","pearl","heart","star","moon","flower","butterfly","leaf","gem","rainbow","bow","leaf","cherry"][id-11],x,y+21,10,col);
}
function drawGlitter(c,id){if(id<0)return;
 if(id>=10){
 const spec=[
 ["confetti","#f3a7d9",6,"arc"],["gem","#e9a1c6",4,"line"],["rainbow","#e4b2e6",3,"arc"],["moon","#f5eefb",4,"line"],
 ["flower","#fff3ba",5,"arc"],["heart","#f7d77a",5,"line"],["sparkle","#ff9ed3",7,"arc"],["gem","#78d7e8",4,"cluster"],
 ["butterfly","#bf99ec",3,"arc"],["sparkle","#b6f5d5",5,"line"],["dot","#ffcf65",7,"cluster"],["flower","#fbc5d7",6,"arc"],
 ["heart","#f2a9d1",4,"cluster"],["gem","#ffffff",7,"line"],["crown","#f1d580",3,"line"],["star","#9acbfd",5,"arc"],
 ["dot","#f2b49b",8,"cluster"],["snow","#e3f8ff",3,"line"],["swirl","#d0b7ec",4,"arc"],["celestial","#ffedae",3,"cluster"]
 ][id-10];
 const [kind,col,count,layout]=spec;
 for(const side of [-1,1])for(let i=0;i<count;i++){let t=count===1?0:i/(count-1),x=180+side*(37+t*42),y=layout==="arc"?225+Math.sin(t*Math.PI)*12:layout==="cluster"?227+Math.sin(i*2.3)*9:229+t*6,r=count<=3?6:count<=5?4.6:2.8;
  if(kind==="confetti")motif(c,["heart","star","gem","flower"][i%4],x,y,r,accent[i%8]);
  else if(kind==="dot")ellipse(c,x,y,r,r,col);
  else if(kind==="sparkle")sparkle(c,x,y,r+2,col);
  else if(kind==="snow"){for(let a=0;a<6;a++)line(c,`M${x} ${y} L${x+Math.cos(a*Math.PI/3)*r} ${y+Math.sin(a*Math.PI/3)*r}`,col,1.4)}
  else if(kind==="crown")path(c,`M${x-r} ${y+r/2} L${x-r} ${y-r} L${x-r/3} ${y} L${x} ${y-r*1.4} L${x+r/3} ${y} L${x+r} ${y-r} L${x+r} ${y+r/2}Z`,col);
  else if(kind==="swirl")motif(c,"rainbow",x,y,r+1,accent[i%8]);
  else if(kind==="celestial")motif(c,["star","moon","gem"][i%3],x,y,r,col);
  else motif(c,kind,x,y,r,col);
 }return;
 }for(const side of [-1,1])for(let i=0;i<5;i++){let x=180+side*(48+i*7),y=225+Math.sin(i*1.5)*5+Math.abs(i-2)*1.5,r=i===2?5:2.7,col=[gold,pink,lavender,mint,white][(i+id)%5];if(id===0||id===9)star(c,x,y,r,id===9?col:white);else if(id===1)heart(c,x,y,r,pink);else if(id===2)moon(c,x,y,r,white);else if(id===3)ellipse(c,x,y,r,r,col);else if(id===4)butterfly(c,x,y,r,col);else if(id===5||id===8)sparkle(c,x,y,r+1,id===5?gold:white);else if(id===6)pearl(c,x,y,r);else flower(c,x,y,r,pink)}}
function drawAccessory(c,id){if(id<0)return;const x=245,y=86,col=accent[id%8];
 if(id>=24){
  if(id===24){line(c,"M91 116 Q180 19 269 116",mint,5);for(let i=0;i<6;i++){let a=Math.PI+i*Math.PI/5;flower(c,180+Math.cos(a)*88,107+Math.sin(a)*63,12,"#f7c54e","#966038")}}
  else if(id===25){bow(c,242,72,27,"#e8a7d3");for(let i=0;i<5;i++)line(c,`M${223+i*9} ${67+(i%2)*7} l4 9`,accent[i],3)}
  else if(id===26){line(c,"M226 69 L267 96",silver,7);for(let i=0;i<5;i++)jewel(c,229+i*9,70+i*5,6,"#6894d8")}
  else if(id===27){for(let i=0;i<3;i++){line(c,`M${229+i*10} ${65+i*9} l23 10`,gold,3);jewel(c,239+i*10,69+i*9,7,accent[i])}}
  else if(id===28){path(c,"M120 65 Q145 32 180 18 Q215 32 240 65 Q180 52 120 65Z",silver,"#a9a2c1",1.7);for(let i=-3;i<=3;i++)pearl(c,180+i*15,28+Math.abs(i)*9,6)}
  else{butterfly(c,114,72,22,"#9adadd");butterfly(c,246,72,22,"#e3a6e8");sparkle(c,180,52,9,white)}
  return;
 }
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
 if(id>=24){line(c,"M128 330 Q180 380 232 330",id===27?silver:gold,2.7);
  if(id===24){jewel(c,180,365,13,"#69cee7");pearl(c,180,353,3)}
  else if(id===25)for(let i=-1;i<=1;i++)heart(c,180+i*20,365-Math.abs(i)*7,i===0?10:7,"#ed88ad");
  else if(id===26)for(let i=-2;i<=2;i++)flower(c,180+i*17,358-Math.abs(i)*4,7,"#f7cd69","#a47743");
  else if(id===27)for(let i=-2;i<=2;i++)star(c,180+i*17,358-Math.abs(i)*4,7,silver);
  else if(id===28)for(let i=-3;i<=3;i++)jewel(c,180+i*13,355-Math.abs(i)*3,7,"#55ba91");
  else{moon(c,180,365,12,"#f4d58e");star(c,154,353,7,gold);star(c,206,353,7,gold)}return;
 }
 if(id===0||id===19){for(let k=0;k<15;k++){let t=k/14,x=130+t*100,y=331+Math.sin(t*Math.PI)*(id===19?27:24);pearl(c,x,y,4.3);if(id===19)pearl(c,x,y+11,3.6)}return}
 if(id===3||id===4){line(c,"M132 326 Q180 352 228 326",id===3?pink:lavender,10);jewel(c,180,339,5,white);return}
 line(c,`M128 330 Q180 ${cy+28} 232 330`,metal,2.8);if([1,2].includes(id)){for(let i=0;i<11;i++){let t=i/10;ellipse(c,130+t*100,330+Math.sin(t*Math.PI)*25,2.8,1.8,null,metal,.8)}return}
 if(id===16||id===20||id===22||id===23){for(let i=0;i<7;i++){let t=i/6,x=140+t*80,y=337+Math.sin(t*Math.PI)*22;motif(c,id===20?"leaf":"gem",x,y,id===23?8:5,id===20?gold:id===22?pink:accent[i])}return}
 const kind=({5:"heart",6:"star",7:"moon",8:"gem",9:"flower",10:"butterfly",11:"rainbow",12:"pearl",13:"gem",14:"gem",15:"gem",17:"heart",18:"bow",21:"cherry"})[id];let color=id===13?"#d95272":id===14?blue:id===15?mint:id===17?gold:col;motif(c,kind,180,365,11,color);
}
function validLook(raw){const out={};for(const cat of categories){const lo=cat.clear?-1:0,hi=(cat.names||cat.palette).length-1,v=(cat.key==="dress"||cat.key==="background")&&raw[cat.key]===undefined?0:raw[cat.key];if(!Number.isInteger(v)||v<lo||v>hi)return null;out[cat.key]=v}return out}
function draw(canvas,look,mode="full"){const c=canvas.getContext("2d");const artHeight=mode==="thumb"?335:ART_H;const scale=Math.min(canvas.width/ART_W,canvas.height/artHeight);c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);c.setTransform(scale,0,0,scale,(canvas.width-ART_W*scale)/2,(canvas.height-artHeight*scale)/2);c.lineJoin="round";c.lineCap="round";c.save();c.scale(1,ART_H/SCENE_H);drawBackdrop(c,look.background);c.restore();
 const hc=hairColors[look.hair_color][1];drawHairBack(c,look.hair,hc);drawFace(c,look);drawHairFront(c,look.hair,hc);drawGlitter(c,look.glitter);drawEarring(c,look.earrings,79,214);drawEarring(c,look.earrings,281,214);drawNecklace(c,look.necklace);drawAccessory(c,look.accessory);
}

const SUPABASE_URL="https://fqhflhtpvoooartintsf.supabase.co";
const SUPABASE_KEY="sb_publishable_ZdDldrP-H9J-MViPJXbghw_PCgxN6si";

const endpoint=SUPABASE_URL+"/rest/v1/makeover_looks";
const headers={apikey:SUPABASE_KEY,"Content-Type":"application/json"};
const $=id=>document.getElementById(id);
let look={...defaultLook},current="face",saving=false,loading=false,loadNumber=0;
const gallerySlots=16;
let deleting=false;
const dateFormat=new Intl.DateTimeFormat("en-SG",{day:"numeric",month:"short",year:"numeric",timeZone:"Asia/Singapore"});
function activeCategory(){return categories.find(cat=>cat.key===current)}
function make(tag,cls,text){let node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node}
function renderPreview(){draw($("portrait"),look);$("look-title").textContent=faces[look.face].name;$("look-details").textContent=hairstyles[look.hair]+" · "+hairColors[look.hair_color][0]+" · "+dresses[look.dress][0]}
function renderTabs(){const nav=$("categories");nav.replaceChildren();for(const cat of categories){let b=make("button","category");b.type="button";b.role="tab";b.setAttribute("aria-selected",String(current===cat.key));b.setAttribute("aria-controls","options");b.append(make("span","",cat.icon),make("span","",cat.label));b.onclick=()=>{current=cat.key;renderTabs();renderOptions()};nav.append(b)}}
function optionArt(canvas,cat,index){
 const preview={...look,[cat.key]:index},c=canvas.getContext("2d");
 if(cat.key==="dress"){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);const scale=canvas.width/360;c.setTransform(scale,0,0,scale,0,(canvas.height-120*scale)/2-340*scale);drawDress(c,index);return}
 if(cat.key==="background"){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);c.setTransform(canvas.width/360,0,0,canvas.height/640,0,0);drawBackdrop(c,index);return}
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
  const {row,look:record}=safe[i],card=make("div","gallery-card"),b=make("button","gallery-open");b.type="button";const pic=make("canvas");pic.width=360;pic.height=460;pic.setAttribute("aria-hidden","true");draw(pic,record);const day=Number.isFinite(Date.parse(row.created_at))?dateFormat.format(new Date(row.created_at)):"Unknown date";b.append(pic,make("strong","",String(row.designer)),make("small","",day));b.setAttribute("aria-label",String(row.designer)+" · "+day+" · Try this look");b.onclick=()=>{look={...record};current="face";renderAll();document.getElementById("studio").scrollIntoView({behavior:"smooth"});$("save-status").textContent=""};
  const remove=make("button","gallery-delete","Remove look");remove.type="button";remove.setAttribute("aria-label","Remove saved look by "+String(row.designer)+" from "+day);remove.onclick=()=>deleteLook(row,remove);card.append(b,remove);grid.append(card);

 }
 $("gallery-count").textContent=safe.length+"/16";$("nav-count").textContent=safe.length+"/16";
}
async function deleteLook(row,button){
 if(deleting||!row.id)return;
 if(!window.confirm("Remove this saved look by "+String(row.designer)+" from the shared gallery? This cannot be undone."))return;
 deleting=true;button.disabled=true;button.textContent="Removing…";
 try{
  const r=await fetch(SUPABASE_URL+"/rest/v1/rpc/remove_makeover_look",{method:"POST",headers,body:JSON.stringify({look_id:row.id})});
  if(!r.ok)throw Error("HTTP "+r.status);
  const removed=await r.json();if(typeof removed!=="boolean")throw Error("Unexpected response");
  const ok=await loadGallery();
  $("gallery-status").textContent=ok?(removed?"Look removed.":"That look was already removed."):"Look updated. Tap Refresh to reload the gallery.";
 }catch(e){$("gallery-status").textContent="Couldn't remove this look. Please try again.";console.error("Gallery removal:",e)}
 finally{deleting=false;button.disabled=false;button.textContent="Remove look"}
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
