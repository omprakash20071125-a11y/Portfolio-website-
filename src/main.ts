function tx(g,s,x,y,f,col=INK,al="center"){g.font=f;g.fillStyle=col;g.textAlign=al;g.fillText(s,x,y);}
function wrap(g,s,x,y,mw,lh,f,col=INK){
  g.font=f;
  g.fillStyle=col;
  g.textAlign="left";
  var ws=s.split(" "),l="";
  ws.forEach(function(w){
    var tt=l+w+" ";
    if(g.measureText(tt).width>mw&&l){
      g.fillText(l,x,y);
      l=w+" ";
      y+=lh;
    } else l=tt;
  });
  g.fillText(l,x,y);
  return y;
}
var GF='900 56px "Grenze Gotisch",serif',BF='17px "JetBrains Mono",monospace',IF='15px "JetBrains Mono",monospace';
function orn(g,y){tx(g,"✦",256,y,"30px serif",VIO)}
function num(g,n){tx(g,"— "+n+" —",256,668,IF,"rgba(26,27,33,.55)")}
function chap(g,k,t,d,n){tx(g,k,256,230,"14px 'JetBrains Mono',monospace","rgba(26,27,33,.6)");tx(g,t,256,320,'900 92px "Grenze Gotisch",serif',VIO);orn(g,380);wrap(g,d,76,450,360,30,BF);num(g,n)}

var coverF=(function(){var c=document.createElement("canvas");c.width=512;c.height=720;var g=c.getContext("2d");
 var b=g.createLinearGradient(0,0,512,720);b.addColorStop(0,"#3a1fa8");b.addColorStop(1,"#14123a");g.fillStyle=b;g.fillRect(0,0,512,720);
 for(var k=0;k<2500;k++){g.fillStyle="rgba(0,0,0,"+(Math.random()*.12)+")";g.fillRect(Math.random()*512,Math.random()*720,1+Math.random()*2,1)}
 g.strokeStyle=LAV;g.lineWidth=4;g.strokeRect(30,30,452,660);g.lineWidth=1.5;g.strokeRect(44,44,424,632);
 [[44,44],[468,44],[44,676],[468,676]].forEach(function(p){g.beginPath();g.arc(p[0],p[1],10,0,7);g.stroke()});
 tx(g,"A PORTFOLIO",256,170,"16px 'JetBrains Mono',monospace",LAV);
 tx(g,"OM",256,330,'900 150px "Grenze Gotisch",serif',LAV);tx(g,"GUPTA",256,450,'900 110px "Grenze Gotisch",serif',LAV);
 tx(g,"✦",256,530,"40px serif",LAV);tx(g,"AI & DATA SCIENCE",256,590,"15px 'JetBrains Mono',monospace",LAV);tx(g,"IIT JODHPUR · 2026",256,640,"13px 'JetBrains Mono',monospace","rgba(208,198,255,.7)");
 var gr=g.createLinearGradient(0,0,70,0);gr.addColorStop(0,"rgba(0,0,0,.55)");gr.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gr;g.fillRect(0,0,70,720);
 return tex(c)})();
var coverB=paper("L",function(g){tx(g,"EX LIBRIS",256,230,'900 64px "Grenze Gotisch",serif',VIO);orn(g,300);tx(g,"This book belongs to",256,380,IF);tx(g,"the curious.",256,410,IF);tx(g,"Om Prakash Gupta",256,520,'900 46px "Grenze Gotisch",serif',INK)});
var F=[null,
 paper("R",function(g){tx(g,"Contents",256,130,GF,VIO);orn(g,180);[["I","Info","03"],["II","Work","07"],["III","GitHub","10"],["IV","Archive","14"],["V","Contact","19"]].forEach(function(r,k){var y=235+k*58;tx(g,r[0],70,y,'900 36px "Grenze Gotisch",serif',VIO,"left");tx(g,r[1],130,y,BF,INK,"left");tx(g,r[2],444,y,BF,INK,"right");g.strokeStyle="rgba(26,27,33,.3)";g.setLineDash([2,6]);g.beginPath();g.moveTo(240,y-6);g.lineTo(410,y-6);g.stroke();g.setLineDash([])});num(g,"i")}),
 paper("R",function(g){tx(g,"Skills",256,130,GF,VIO);orn(g,180);["Python","C / C++","LangChain","LangGraph","RAG","FastAPI","Streamlit"].forEach(function(s,k){tx(g,"· "+s+" ·",256,250+k*58,BF,INK)});num(g,"iii")}),
 paper("R",function(g){chap(g,"CHAPTER II","Work","Five selected projects in agentic AI, RAG and full-stack.","v")}),
 paper("R",function(g){chap(g,"CHAPTER V","Contact","Say hello. The next chapter is still unwritten.","vii")})];
var B=[null,
 paper("L",function(g){tx(g,"Prologue",256,130,GF,VIO);orn(g,180);var y=wrap(g,"B.Tech student in AI & Data Science at IIT Jodhpur, building agentic AI and RAG products.",76,260,360,30,BF);wrap(g,"CGPA 9.36 · JEE Advanced AIR 6876.",76,y+60,360,30,IF);num(g,"ii")}),
 paper("L",function(g){chap(g,"CHAPTER I","Info","AI & Data Science undergraduate at IIT Jodhpur, India.","iv")}),
 paper("L",function(g){chap(g,"CHAPTER IV","Archive","Education, honours and leadership, recorded in order.","vi")}),
 paper("L",function(g){orn(g,300);tx(g,"The story continues…",256,380,BF);tx(g,"keep scrolling",256,420,IF,"rgba(26,27,33,.6)")})];
var topR=paper("R",function(g){orn(g,300);tx(g,"Read on",256,380,'900 48px "Grenze Gotisch",serif',VIO);tx(g,"↓",256,450,"48px serif",VIO)});
var plain=paper("L",function(g){});

var edge=new THREE.MeshStandardMaterial({color:0xcfc4ff,roughness:.9}),ledge=new THREE.MeshStandardMaterial({color:0x1b1b4a,roughness:.7});
function mat(t){return new THREE.MeshStandardMaterial({map:t,roughness:.85})}
var root=new THREE.Group(),shift=new THREE.Group();root.add(shift);S.add(root);
var rb=new THREE.Mesh(new THREE.BoxGeometry(Wd-.04,Hd-.06,.14),[edge,edge,edge,edge,mat(topR),edge]);rb.geometry.translate(Wd/2,0,-.07);shift.add(rb);
var rl=new THREE.Mesh(new THREE.BoxGeometry(Wd+.06,Hd+.12,.04),ledge);rl.geometry.translate(Wd/2,0,-.16);shift.add(rl);
var lg=new THREE.Group();shift.add(lg);
var lb=new THREE.Mesh(new THREE.BoxGeometry(Wd-.04,Hd-.06,.14),[edge,edge,edge,edge,mat(plain),edge]);lb.geometry.translate(-Wd/2,0,-.07);lg.add(lb);
var ll=new THREE.Mesh(new THREE.BoxGeometry(Wd+.06,Hd+.12,.04),ledge);ll.geometry.translate(-Wd/2,0,-.16);lg.add(ll);
var leaves=[];
for(var i=0;i<=N;i++){
 var cov=i===0,w=cov?Wd+.06:Wd-.02,hh=cov?Hd+.12:Hd-.04,d=cov?.02:TH;
 var geo=new THREE.BoxGeometry(w,hh,d);geo.translate(w/2,0,0);
 var e=cov?ledge:edge,mf=cov?new THREE.MeshStandardMaterial({map:coverF,roughness:.5,metalness:.15}):mat(F[i]),mb=cov?mat(coverB):mat(B[i]);
 var m=new THREE.Mesh(geo,[e,e,e,e,mf,mb]);var pv2=new THREE.Group();pv2.add(m);shift.add(pv2);leaves.push(pv2)}
var pc=120,pa=new Float32Array(pc*3);for(var q=0;q<pc;q++){pa[q*3]=(Math.random()-.5)*14;pa[q*3+1]=(Math.random()-.5)*8;pa[q*3+2]=Math.random()*6-3}
var pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(pa,3));
var dust=new THREE.Points(pg,new THREE.PointsMaterial({color:0xd0c6ff,size:.035,transparent:true,opacity:.7}));S.add(dust);

function rs(){
  var w=innerWidth,hh=innerHeight;
  R.setSize(w,hh,false);
  C.aspect=w/hh;
  C.fov=w<820?44:40;
  C.position.z=w<520?10.5:w<820?9.8:9;
  C.lookAt(0,0,0);
  C.updateProjectionMatrix();
 }
 rs();addEventListener("resize",rs);
function ez(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
function cl(x){return Math.max(0,Math.min(1,x))}
var cm=0,ch=0,gz=0;
(function loop(){requestAnimationFrame(loop);if(op<.02)return;
 var now=performance.now(),lay=openAt?ez(cl((now-openAt)/1000)):0,auto=openAt?cl((now-openAt-700)/1700):0,lk=openAt?ez(cl((now-openAt-1900)/1500)):0;
 var T=auto;
 var co=ez(cl(T));
 leaves.forEach(function(L,i){var a=ez(cl(T-i));L.rotation.y=-a*Math.PI;var rz=i===0?(N*gap+.02):((N-i)*gap+.004),lz=i===0?.012:(i*gap+.012);L.position.z=rz+(lz-rz)*a+Math.sin(a*Math.PI)*.55});
 shift.position.x=-Wd/2*(1-co);lg.scale.x=Math.max(.001,co);lg.visible=co>.02;
 cm+=(mx-cm)*.05;ch+=(my-ch)*.05;
 /* closed book on the gate is bigger; settles to normal size once opened */
 var big=opened?0:1,sz=innerWidth<820?.6:Math.min(1.05,.55+innerWidth/2400);
 gz+=(big-gz)*.06;var s=sz*(1+gz*.45)*(opened?1:1+Math.sin(now*.002)*.015);root.scale.setScalar(s);
 root.rotation.y=-.5*(1-co)*(1-lay)+cm*(.5-.35*lay);
 root.rotation.x=-.12-1.0*lay+ch*(.25-.12*lay);pgl.intensity=5*lk;
 /* Keep the closed book visually centred in the viewport.
     The cover geometry is hinged on its left edge, so its closed pose
     needs a horizontal composition correction on wide screens. */
  root.position.x=innerWidth>=820?-3.2:0;
  root.position.y=-.15+.2*lay+Math.sin(now*.001)*.06;
 dust.rotation.y+=.0006;dust.position.y=Math.sin(now*.0004)*.15;
 R.render(S,C)})();
}catch(e: unknown){$("#gl").style.display="none";$("#fallback").style.display="block"}
}
var fl=Promise.race([Promise.all([document.fonts.load('900 40px "Grenze Gotisch"'),document.fonts.load('17px "JetBrains Mono"')]),new Promise(function(r){setTimeout(r,2500)})]);
fl.then(startBook,startBook);
/* preview follow */
(function f(){requestAnimationFrame(f);cx+=(px-cx)*.12;cy+=(py-cy)*.12;pv.style.transform="translate("+cx+"px,"+cy+"px)"})();
})();
