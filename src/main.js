import * as THREE from 'three';
import './style.css';

const levels = [
 {name:'الحلقة والوتد',desc:'حرّر الحلقة من العمود الخشبي. ارفعها فوق رأس الوتد ثم أخرجها من الجانب.',diff:'سهل',hint:'الوتد ثابت، لكن رأسه هو العائق الوحيد. ارفع الحلقة إلى أعلى ثم اتجه يميناً.',path:[[0,2.35],[1.0,2.45]],props:'peg',par:5},
 {name:'ممر الحبل',desc:'الحلقة عالقة في حبل يلتف حول وتد. اتبع مسار الانحناء قبل الخروج.',diff:'سهل',hint:'تحرك أولاً إلى أعلى الوتد، ثم إلى يمينه. السحب الأفقي المباشر لن يكفي.',path:[[0,1.95],[.85,2.1]],props:'rope',par:6},
 {name:'القوس المفتوح',desc:'أخرج الحلقة من مسار السلك المعدني عبر الفتحة الوحيدة في طرفه.',diff:'سهل',hint:'الفتحة عند الطرف الأيمن العلوي. ارفع الحلقة ثم اسحبها خارج القوس.',path:[[.45,1.9],[1.35,1.9]],props:'arch',par:6},
 {name:'عين الإبرة',desc:'مرّر الحلقة عبر فتحة ضيقة ثم ارفعها من الخطاف.',diff:'سهل',hint:'لا تذهب إلى الجانب مباشرة. اصعد في منتصف المسار أولاً.',path:[[0,1.9],[.65,2.55]],props:'needle',par:7},
 {name:'الإطار المعلّق',desc:'حلقة داخل إطار خشبي مفتوح من الأسفل. ابحث عن نقطة الخروج.',diff:'متوسط',hint:'اتجه إلى أسفل الإطار، ثم تحرك إلى الخارج من الزاوية اليمنى.',path:[[0,.55],[1.35,.45]],props:'frame',par:7},
 {name:'مسمار مزدوج',desc:'تجاوز رأسي مسمارين متجاورين لتحرير الحلقة.',diff:'متوسط',hint:'ارفع الحلقة فوق المسمار الأول، تحرك أفقياً، ثم تجاوز الثاني.',path:[[-.65,2.2],[.65,2.2],[1.35,2.65]],props:'double',par:9},
 {name:'المتاهة السلكية',desc:'اتبع المسار المتعرج دون الاصطدام بالحواجز.',diff:'متوسط',hint:'المسار الصحيح يتعرج: يساراً، ثم أعلى الوسط، ثم إلى اليمين.',path:[[-.9,1.35],[-.15,2.0],[.75,1.45],[1.4,2.1]],props:'maze',par:10},
 {name:'حلقة في حلقة',desc:'حرّر الحلقة الذهبية من الحلقة المعدنية الأكبر.',diff:'متوسط',hint:'الحلقة الكبيرة ليست حاجزاً مغلقاً؛ ابحث عن نقطة الفتح عند أعلاها.',path:[[0,2.25],[1.15,2.3]],props:'nested',par:8},
 {name:'العقدة الوردية',desc:'حبل معقود حول عمودين. أخرج الحلقة من مسار العقدة.',diff:'متوسط',hint:'اتجه نحو الفراغ بين العمودين ثم ارفع الحلقة فوق نهاية الحبل.',path:[[0,1.45],[.55,2.3],[1.25,2.3]],props:'knot',par:10},
 {name:'الميزان',desc:'حلقة معلقة على عارضة متوازنة. مرّرها إلى طرف العارضة المفتوح.',diff:'متوسط',hint:'حافظ على ارتفاع الحلقة بمحاذاة العارضة حتى تصل إلى الطرف.',path:[[-.55,1.6],[.45,1.6],[1.4,1.6]],props:'balance',par:8},
 {name:'الصليب المعدني',desc:'فك الحلقة من تقاطع الأذرع المعدنية دون الرجوع إلى نقطة البداية.',diff:'صعب',hint:'تحرك أعلى الذراع الطويل، ثم اعبر إلى اليمين قبل النزول.',path:[[0,2.5],[.85,2.1],[1.4,1.35]],props:'cross',par:11},
 {name:'ثلاثة أوتاد',desc:'تجاوز ثلاثة أوتاد بأطوال مختلفة للوصول إلى المخرج.',diff:'صعب',hint:'كل وتد يحتاج إلى تجاوز من أعلى. خطط لمسار مرتفع ومتدرج.',path:[[-.8,2.25],[0,2.65],[.8,2.2],[1.45,2.65]],props:'triple',par:12},
 {name:'القفص المفتوح',desc:'حلقة داخل قفص من الأسلاك، وله باب خروج صغير في الأعلى.',diff:'صعب',hint:'الفتحة أعلى القفص. اصعد في منتصفه ثم تحرك إلى اليمين.',path:[[0,1.55],[0,2.5],[1.15,2.65]],props:'cage',par:12},
 {name:'مسار متعرج',desc:'اعبر المسار المتعرج من بدايته إلى نهايته دون تخطي نقاطه.',diff:'صعب',hint:'ابدأ بالجهة اليسرى، ثم أعلى، ثم يمين، ثم انزل قليلاً قبل الخروج.',path:[[-1.1,1.1],[-.55,2.15],[.25,1.35],[.95,2.1],[1.45,1.65]],props:'zigzag',par:13},
 {name:'البكرة والحبل',desc:'حلقة محاصرة بين بكرتين وحبل مشدود. اعبر فوق البكرة العليا.',diff:'صعب',hint:'ارفع الحلقة فوق البكرة اليسرى، ثم تحرك فوق الحبل إلى الطرف الآخر.',path:[[-.65,2.35],[.25,2.55],[1.35,2.2]],props:'pulleys',par:12},
 {name:'النجمة المحبوسة',desc:'تجاوز أذرع النجمة المعدنية للوصول إلى فتحة التحرير.',diff:'خبير',hint:'الممر الآمن يمر من أعلى الذراع ثم ينعطف بين الذراعين العلويين.',path:[[0,2.55],[.9,2.1],[1.45,2.65]],props:'star',par:13},
 {name:'قفل الحبلين',desc:'حبلان متقاطعان يشكلان قفلاً حول الحلقة. حررها من نقطة التقاطع.',diff:'خبير',hint:'اعبر فوق التقاطع أولاً، ثم ابتعد قطرياً إلى اليمين.',path:[[0,2.25],[.65,2.7],[1.35,1.9]],props:'ropes',par:13},
 {name:'الجسر المتحرك',desc:'حرّك الحلقة عبر جسرين متقاطعين ثم اخرج من الطرف المرتفع.',diff:'خبير',hint:'المسار يمر فوق الجسر الأول، أسفل الثاني، ثم يصعد عند النهاية.',path:[[-.7,2.4],[0,1.3],[.8,1.7],[1.4,2.5]],props:'bridge',par:15},
 {name:'المتاهة الكبرى',desc:'التحدي النهائي: اجتز الحواجز المتعددة وافتح مسار الحلقة.',diff:'خبير',hint:'قسّم الحل إلى أربع نقلات: يسار مرتفع، وسط منخفض، يمين مرتفع، ثم الخروج.',path:[[-1.0,2.45],[-.25,1.25],[.55,2.15],[1.0,1.35],[1.5,2.55]],props:'grand',par:16},
 {name:'تاج العباقرة',desc:'آخر اختبار. حرّر الحلقة من مجموعة العوائق المتشابكة عبر المسار الكامل.',diff:'خبير',hint:'ابدأ بتجاوز الوتد الأوسط، ثم اعبر من الفتحة العليا واتجه إلى اليمين.',path:[[0,2.45],[-.75,2.7],[.55,2.7],[1.5,2.45]],props:'crown',par:17}
];

const $=s=>document.querySelector(s);
const sceneHost=$('#scene');
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;sceneHost.appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x1b2d43,11,24);
const camera=new THREE.PerspectiveCamera(38,1,.1,100);const target=new THREE.Vector3(0,1.25,0);camera.position.set(5,4.4,8);
scene.add(new THREE.HemisphereLight(0xd8e9ff,0x48331e,2.0));
const sun=new THREE.DirectionalLight(0xffdfad,3.0);sun.position.set(4,8,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const fill=new THREE.PointLight(0x7eafff,1.3);fill.position.set(-4,3,-3);scene.add(fill);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshStandardMaterial({color:0x1b2d43,roughness:.95}));floor.rotation.x=-Math.PI/2;floor.position.y=-.05;floor.receiveShadow=true;scene.add(floor);
const grid=new THREE.GridHelper(16,16,0x435a74,0x2a405b);grid.position.y=-.04;scene.add(grid);
const mat={wood:new THREE.MeshStandardMaterial({color:0x986236,roughness:.78}),dark:new THREE.MeshStandardMaterial({color:0x50331e,roughness:.85}),metal:new THREE.MeshStandardMaterial({color:0xb9c8d7,metalness:.88,roughness:.22}),gold:new THREE.MeshStandardMaterial({color:0xe2a53c,metalness:.84,roughness:.19}),rope:new THREE.MeshStandardMaterial({color:0xb94f83,roughness:.82}),red:new THREE.MeshStandardMaterial({color:0x9b4c45,metalness:.45,roughness:.4}),glow:new THREE.MeshBasicMaterial({color:0x73dfb0})};
const group=new THREE.Group();scene.add(group);
const ring=new THREE.Mesh(new THREE.TorusGeometry(.66,.105,18,72),mat.gold);ring.castShadow=true;ring.userData.draggable=true;scene.add(ring);
let current=0,solved=false,dragging=false,orbiting=false,moves=0,step=0,startedAt=Date.now(),elapsed=0,soundOn=true,toastTimer=null;
let checkpointMeshes=[];const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();const dragPlane=new THREE.Plane(new THREE.Vector3(0,0,1),-.15);let lastX=0,lastY=0,moveSinceDown=0;
let progress={};try{progress=JSON.parse(localStorage.getItem('unlock3d-progress')||'{}')||{};}catch{progress={};}if(!progress.done)progress.done={};if(!progress.stars)progress.stars={};if(!progress.best)progress.best={};let dragOrigin=new THREE.Vector3();let lastCheckpointPosition=new THREE.Vector3(0,1.15,.15);let cameraDistance= camera.position.distanceTo(target);
function cyl(parent,r,h,m,x,y,z,rotX=0,rotZ=0){const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,24),m);o.position.set(x,y,z);o.rotation.x=rotX;o.rotation.z=rotZ;o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function bar(parent,a,b,r,m){const v1=new THREE.Vector3(...a),v2=new THREE.Vector3(...b),d=v2.clone().sub(v1);const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),16),m);o.position.copy(v1.add(v2).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function tube(parent,points,m,r=.04){const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));const o=new THREE.Mesh(new THREE.TubeGeometry(curve,50,r,8,false),m);o.castShadow=true;parent.add(o);return o}
function torus(parent,x,y,z,r=.5,t=.06,m=mat.metal){const o=new THREE.Mesh(new THREE.TorusGeometry(r,t,12,48),m);o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o}
function clearGroup(){while(group.children.length){const c=group.children[0];group.remove(c);c.geometry?.dispose();}}
function buildProps(kind){
 clearGroup();const base=new THREE.Mesh(new THREE.BoxGeometry(3.5,.16,2.1),mat.dark);base.position.set(0,.04,0);base.castShadow=true;base.receiveShadow=true;group.add(base);
 const post=(x,y=1.1,h=2.2,m=mat.wood)=>cyl(group,.09,h,m,x,y,0);
 switch(kind){
 case'peg':post(-.45,1.15,2.3);cyl(group,.14,.16,mat.dark,-.45,2.35,0);tube(group,[[-.8,.65,.2],[-.2,.55,.2],[.1,.8,.2]],mat.rope,.035);break;
 case'rope':post(-.5,.85,1.7);cyl(group,.27,.18,mat.wood,-.5,1.75,0);tube(group,[[-1.25,1.8,0],[-.85,1.95,0],[-.5,1.65,0],[.25,1.45,0]],mat.rope,.045);break;
 case'arch':tube(group,[[-1.2,.4,0],[-1.2,1.9,0],[.65,1.9,0],[1.05,1.55,0],[1.05,.5,0]],mat.metal,.06);break;
 case'needle':post(-.25,1.15,2.2);bar(group,[-.25,2.2,0],[.75,2.2,0],.07,mat.metal);bar(group,[.75,2.2,0],[.75,1.25,0],.07,mat.metal);break;
 case'frame':for(const [a,b] of [[[-1,2,0],[1,2,0]],[[1,2,0],[1,.4,0]],[[-1,.4,0],[-1,2,0]]])bar(group,a,b,.09,mat.wood);tube(group,[[-.7,1.9,.15],[-.2,1.55,.15],[.2,1.7,.15],[.75,1.9,.15]],mat.rope,.04);break;
 case'double':post(-.65,1.1,2.2);post(.65,1.35,2.7);break;
 case'maze':for(const [a,b] of [[[-1.1,.5,0],[-1.1,1.65,0]],[[-1.1,1.65,0],[-.35,1.65,0]],[[-.35,1.0,0],[-.35,2.2,0]],[[-.35,1,0],[.55,1,0]],[[.55,1,0],[.55,1.85,0]],[[.55,1.85,0],[1.25,1.85,0]]])bar(group,a,b,.055,mat.metal);break;
 case'nested':torus(group,0,1.35,0,.92,.08,mat.metal);bar(group,[0,2.2,0],[.8,2.2,0],.06,mat.metal);break;
 case'knot':post(-.65,1,1.9);post(.65,1,1.9);tube(group,[[-1.3,1.75,0],[-.8,1.9,.1],[0,1.2,.1],[.8,1.9,.1],[1.3,1.75,0]],mat.rope,.06);break;
 case'balance':bar(group,[-1.5,1.65,0],[1.45,1.65,0],.08,mat.wood);post(0,.75,1.4,mat.dark);cyl(group,.18,.12,mat.gold,0,1.45,0);break;
 case'cross':bar(group,[-.55,.45,0],[-.55,2.55,0],.07,mat.metal);bar(group,[-1.35,1.45,0],[1.2,1.45,0],.07,mat.metal);bar(group,[.45,.55,0],[.45,2.15,0],.06,mat.gold);break;
 case'triple':post(-.9,1,2);post(0,1.3,2.6);post(.9,1.05,2.1);break;
 case'cage':for(let i=0;i<5;i++){const x=-1+i*.5;bar(group,[x,.5,0],[x,2.2,0],.035,mat.metal);}bar(group,[-1,.5,0],[1,.5,0],.045,mat.metal);bar(group,[-1,2.2,0],[.35,2.2,0],.045,mat.metal);break;
 case'zigzag':for(const [a,b] of [[[-1.3,.5,0],[-.65,1.7,0]],[[-.65,1.7,0],[0,.7,0]],[[0,.7,0],[.65,1.7,0]],[[.65,1.7,0],[1.3,.8,0]]])bar(group,a,b,.055,mat.red);break;
 case'pulleys':torus(group,-.75,1.6,0,.36,.09,mat.metal);torus(group,.75,1.6,0,.36,.09,mat.metal);tube(group,[[-1.1,1.6,0],[-.75,2.0,0],[0,1.1,0],[.75,2.0,0],[1.1,1.6,0]],mat.rope,.045);break;
 case'star':for(let i=0;i<5;i++){const a=i*Math.PI*2/5;bar(group,[0,1.35,0],[Math.cos(a)*1.2,1.35+Math.sin(a)*1.2,0],.075,mat.gold);}break;
 case'ropes':tube(group,[[-1.3,.6,0],[0,2.3,0],[1.3,.6,0]],mat.rope,.07);tube(group,[[-1.3,2.2,.1],[0,.65,.1],[1.3,2.2,.1]],mat.metal,.055);break;
 case'bridge':bar(group,[-1.25,1.4,0],[1.25,1.4,0],.08,mat.wood);bar(group,[-.7,.65,.15],[.7,2.15,.15],.07,mat.metal);break;
 case'grand':for(const [a,b] of [[[-1.1,.45,0],[-1.1,2.1,0]],[[-1.1,2.1,0],[-.45,2.1,0]],[[-.45,.8,0],[-.45,2.1,0]],[[-.45,.8,0],[.3,.8,0]],[[.3,.8,0],[.3,2.2,0]],[[.3,2.2,0],[1.1,2.2,0]],[[1.1,1,0],[1.1,2.2,0]]])bar(group,a,b,.055,mat.metal);break;
 case'crown':post(0,1.15,2.3);for(let i=0;i<4;i++){const a=i*Math.PI/2;bar(group,[0,1.5,0],[Math.cos(a)*1.15,1.5+Math.sin(a)*.85,0],.07,mat.gold);}tube(group,[[-1.2,2.25,.15],[-.6,2.55,.15],[0,2.25,.15],[.6,2.55,.15],[1.2,2.25,.15]],mat.rope,.045);break;
 }
 // Small fasteners add scale and tactile detail.
 for(let i=0;i<4;i++){const bolt=new THREE.Mesh(new THREE.SphereGeometry(.07,12,12),mat.metal);bolt.position.set(-1.25+i*.83,.16,.78);bolt.castShadow=true;group.add(bolt);}
}
function clearCheckpoints(){checkpointMeshes.forEach(m=>{scene.remove(m);m.geometry.dispose();if(m.material!==mat.glow)m.material.dispose();});checkpointMeshes=[];}
function drawCheckpoints(){clearCheckpoints();const p=levels[current].path;for(let i=step;i<p.length;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(.18,.025,8,28),i===step?mat.glow:new THREE.MeshBasicMaterial({color:0x8394a8,transparent:true,opacity:.55}));m.position.set(p[i][0],p[i][1],.15);m.rotation.x=0;scene.add(m);checkpointMeshes.push(m);}}
function updateProgressUI(){const n=levels[current].path.length;$('#step-label').textContent=`${step} / ${n}`;$('#step-progress').style.width=`${step/n*100}%`;$('#scene-message').textContent=step===n?'تم اجتياز المسار!':`اتبع الحلقة إلى النقطة ${step+1} من ${n}`;}
function fmtTime(sec){const s=Math.max(0,Math.floor(sec));return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;}
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),1900);}
let audioCtx=null;function beep(freq=520,duration=.08){if(!soundOn)return;try{audioCtx??=new (window.AudioContext||window.webkitAudioContext)();const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=freq;o.type='sine';g.gain.setValueAtTime(.055,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+duration);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+duration);}catch{}}
function starsForLevel(){const t=(Date.now()-startedAt)/1000;const par=levels[current].par;return moves<=par&&t<95?3:moves<=par*1.6?2:1;}
function persist(){try{localStorage.setItem('unlock3d-progress',JSON.stringify(progress));}catch{}}
function refreshLevels(){const done=Object.keys(progress.done).filter(k=>progress.done[k]).length;$('#completed-count').textContent=done;$('#total-stars').textContent=Object.values(progress.stars).reduce((a,b)=>a+b,0);const grid=$('#level-grid');grid.innerHTML='';levels.forEach((l,i)=>{const b=document.createElement('button');const unlocked=i===0||!!progress.done[i-1]||!!progress.done[i];b.className='level-cell'+(i===current?' active':'')+(progress.done[i]?' completed':'')+(!unlocked?' locked':'');b.textContent=String(i+1).padStart(2,'0');if(progress.stars[i]){const st=document.createElement('span');st.className='mini-star';st.textContent='★'.repeat(progress.stars[i]);b.append(st);}b.disabled=!unlocked;b.addEventListener('click',()=>loadLevel(i));grid.append(b);});}
function loadLevel(i){current=Math.max(0,Math.min(levels.length-1,i));const l=levels[current];solved=false;step=0;moves=0;startedAt=Date.now();elapsed=0;ring.position.set(0,1.15,.15);lastCheckpointPosition.copy(ring.position);ring.rotation.set(0,0,0);$('#moves').textContent='0';$('#timer').textContent='00:00';$('#puzzle-title').textContent=l.name;$('#puzzle-description').textContent=l.desc;$('#level-number').textContent=String(current+1).padStart(2,'0');$('#difficulty-tag').textContent=l.diff;$('#difficulty-name').textContent=l.diff;const best=progress.best[current];$('#best-record').textContent=best?`${best.time} • ${best.moves} حركة`:'—';$('#hint-box').hidden=true;$('#win-overlay').hidden=true;buildProps(l.props);drawCheckpoints();updateProgressUI();refreshLevels();camera.position.set(5,4.4,8);camera.lookAt(target);}
function win(){if(solved)return;solved=true;const elapsedSeconds=Math.floor((Date.now()-startedAt)/1000);const previous=progress.best[current];if(!previous||elapsedSeconds<previous.seconds||(elapsedSeconds===previous.seconds&&moves<previous.moves)){progress.best[current]={seconds:elapsedSeconds,time:fmtTime(elapsedSeconds),moves};}const earned=starsForLevel();progress.done[current]=true;progress.stars[current]=Math.max(progress.stars[current]||0,earned);persist();refreshLevels();$('#earned-stars').textContent='★ '.repeat(earned);$('#result-subtitle').textContent=`أنهيت المرحلة في ${fmtTime((Date.now()-startedAt)/1000)} وبعدد ${moves} حركة.`;$('#win-overlay').hidden=false;beep(760,.2);setTimeout(()=>beep(980,.22),120);}
function updateRingDrag(e){const rect=renderer.domElement.getBoundingClientRect();pointer.x=((e.clientX-rect.left)/rect.width)*2-1;pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;ray.setFromCamera(pointer,camera);const point=new THREE.Vector3();if(ray.ray.intersectPlane(dragPlane,point)){ring.position.x=THREE.MathUtils.clamp(point.x,-2.2,2.2);ring.position.y=THREE.MathUtils.clamp(point.y,.35,3.25);ring.position.z=.15;ring.rotation.z=THREE.MathUtils.lerp(ring.rotation.z, (ring.position.x-dragOrigin.x)*.18,.22);}}
function hitRing(e){const rect=renderer.domElement.getBoundingClientRect();pointer.x=((e.clientX-rect.left)/rect.width)*2-1;pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;ray.setFromCamera(pointer,camera);const pt=new THREE.Vector3();if(!ray.ray.intersectPlane(dragPlane,pt))return false;return Math.hypot(pt.x-ring.position.x,pt.y-ring.position.y)<.95;}
function pointerDown(e){e.preventDefault();renderer.domElement.setPointerCapture(e.pointerId);lastX=e.clientX;lastY=e.clientY;moveSinceDown=0;dragging=hitRing(e)&&!solved;orbiting=!dragging;if(dragging)dragOrigin.copy(ring.position);}
function pointerMove(e){if(!dragging&&!orbiting)return;e.preventDefault();const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;moveSinceDown+=Math.abs(dx)+Math.abs(dy);if(dragging){updateRingDrag(e);}else{const off=camera.position.clone().sub(target);off.applyAxisAngle(new THREE.Vector3(0,1,0),-dx*.008);off.y=THREE.MathUtils.clamp(off.y-dy*.012,1.2,8);camera.position.copy(target).add(off);camera.lookAt(target);}}
function pointerUp(){if(dragging){const goal=levels[current].path[step];const d=Math.hypot(ring.position.x-goal[0],ring.position.y-goal[1]);if(moveSinceDown>5){moves++;$('#moves').textContent=moves;}if(d<.40){ring.position.set(goal[0],goal[1],.15);lastCheckpointPosition.copy(ring.position);step++;beep(580+step*65,.09);if(navigator.vibrate)navigator.vibrate(18);if(step>=levels[current].path.length){updateProgressUI();win();}else{drawCheckpoints();toast('ممتاز! تم تثبيت الحلقة عند نقطة آمنة');}}else{ring.position.copy(dragOrigin);ring.rotation.z=0;beep(190,.07);if(navigator.vibrate)navigator.vibrate([20,35,20]);if(moveSinceDown>8)toast('هذه ليست نقطة المسار المطلوبة؛ حاول مجدداً');}updateProgressUI();}dragging=false;orbiting=false;}
renderer.domElement.addEventListener('pointerdown',pointerDown);renderer.domElement.addEventListener('pointermove',pointerMove);renderer.domElement.addEventListener('pointerup',pointerUp);renderer.domElement.addEventListener('pointercancel',pointerUp);
function resize(){const w=sceneHost.clientWidth,h=sceneHost.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}window.addEventListener('resize',resize);if(window.ResizeObserver)new ResizeObserver(resize).observe(sceneHost);resize();
function animate(){requestAnimationFrame(animate);if(!solved){$('#timer').textContent=fmtTime((Date.now()-startedAt)/1000);}renderer.render(scene,camera);}animate();
$('#undo-btn').addEventListener('click',()=>{if(solved)return;ring.position.copy(lastCheckpointPosition);ring.rotation.z=0;toast('تم التراجع إلى آخر نقطة آمنة');beep(360,.08);});
window.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#win-overlay').hidden=true;closeSettings();return;}if(solved||!$('#settings-overlay').hidden)return;const amount=e.shiftKey?0.22:0.10;if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();if(e.key==='ArrowLeft')ring.position.x-=amount;if(e.key==='ArrowRight')ring.position.x+=amount;if(e.key==='ArrowUp')ring.position.y+=amount;if(e.key==='ArrowDown')ring.position.y-=amount;ring.position.x=THREE.MathUtils.clamp(ring.position.x,-2.2,2.2);ring.position.y=THREE.MathUtils.clamp(ring.position.y,.35,3.25);ring.position.z=.15;const goal=levels[current].path[step];if(Math.hypot(ring.position.x-goal[0],ring.position.y-goal[1])<.40){ring.position.set(goal[0],goal[1],.15);lastCheckpointPosition.copy(ring.position);step++;moves++;$('#moves').textContent=moves;beep(580+step*65,.09);if(navigator.vibrate)navigator.vibrate(18);if(step>=levels[current].path.length){updateProgressUI();win();}else{drawCheckpoints();updateProgressUI();toast('نقطة مسار مكتملة');}}});
renderer.domElement.addEventListener('wheel',e=>{e.preventDefault();const off=camera.position.clone().sub(target);const factor=e.deltaY>0?1.08:.92;off.multiplyScalar(factor);const d=THREE.MathUtils.clamp(off.length(),5,14);off.setLength(d);camera.position.copy(target).add(off);camera.lookAt(target);},{passive:false});
$('#hint-btn').addEventListener('click',()=>{$('#hint-box').textContent=levels[current].hint;$('#hint-box').hidden=false;beep(440,.1);});
$('#restart-btn').addEventListener('click',()=>loadLevel(current));
$('#replay-btn').addEventListener('click',()=>loadLevel(current));
$('#next-btn').addEventListener('click',()=>{if(current<levels.length-1)loadLevel(current+1);else{ $('#win-overlay').hidden=true;toast('أنهيت جميع الألغاز! أنت عبقري');}});
function syncSound(){$('#sound-toggle').textContent=soundOn?'🔊':'🔇';$('#settings-sound').textContent=soundOn?'مفعّل':'متوقف';try{localStorage.setItem('unlock3d-sound',soundOn?'1':'0');}catch{}}
try{soundOn=localStorage.getItem('unlock3d-sound')!=='0';}catch{}
function toggleSound(){soundOn=!soundOn;syncSound();if(soundOn)beep();}
$('#sound-toggle').addEventListener('click',toggleSound);
$('#settings-sound-btn').addEventListener('click',toggleSound);
function openSettings(){$('#settings-overlay').hidden=false;}
function closeSettings(){$('#settings-overlay').hidden=true;}
$('#settings-btn').addEventListener('click',openSettings);
$('#settings-close').addEventListener('click',closeSettings);
$('#settings-overlay').addEventListener('click',e=>{if(e.target.id==='settings-overlay')closeSettings();});
$('#reset-progress').addEventListener('click',()=>{if(!confirm('سيتم حذف كل التقدم والنجوم وأفضل النتائج. هل أنت متأكد؟'))return;progress={done:{},stars:{},best:{}};persist();closeSettings();loadLevel(0);toast('تمت إعادة ضبط التقدم');});
syncSound();
$('#view-left').addEventListener('click',()=>{camera.position.applyAxisAngle(new THREE.Vector3(0,1,0),.35);camera.lookAt(target);});
$('#view-right').addEventListener('click',()=>{camera.position.applyAxisAngle(new THREE.Vector3(0,1,0),-.35);camera.lookAt(target);});
$('#view-reset').addEventListener('click',()=>{camera.position.set(5,4.4,8);camera.lookAt(target);});
loadLevel(0);
