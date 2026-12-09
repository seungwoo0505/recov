const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/makeCard-CnREa-Qj.js","assets/crews-DX_B8hdK.js","assets/index-BlhsO5z9.js"])))=>i.map(i=>d[i]);
import{n as e,o as t,r as n,s as r,t as i}from"./index-BlhsO5z9.js";import{a,banApplicant as o,c as s,canCreateCrew as c,createCrew as l,crewLinkUrl as u,d,decideJoinRequest as f,deleteCrew as p,getCrewLinkToken as m,getCrewListed as h,i as g,l as _,leaveCrew as v,listBans as y,listJoinRequests as b,listMembers as x,listMyCrews as S,listParkCrews as C,listPlaces as w,n as T,o as E,previewCrew as D,previewCrewById as O,r as k,regenerateCrewLink as A,removeMember as j,requestJoin as M,requestJoinByCrew as N,s as P,setCrewListed as ee,setMemberRole as F,transferOwner as te,u as I,unbanMember as L}from"./crews-DX_B8hdK.js";var ne=`crew-logos`;async function R(e){let t=_(await I.from(`crews`).select(`flag_spot, logo_path, logo_hidden`).eq(`id`,e).single());return{flagSpot:t.flag_spot,logoPath:t.logo_path,logoHidden:t.logo_hidden}}async function re(e,t){_(await I.rpc(`set_crew_flag_spot`,{p_crew:e,p_spot:t}))}function z(e){return I.storage.from(ne).getPublicUrl(e).data.publicUrl}async function ie(e,t,n){let r=t.type===`image/jpeg`?`jpg`:t.type===`image/webp`?`webp`:`png`,i=`${e}/${Date.now().toString(36)}.${r}`;if((await I.storage.from(`crew-logos`).upload(i,t,{contentType:t.type||`image/png`,upsert:!1,cacheControl:`31536000`})).error)throw s({message:`not_allowed`});return _(await I.rpc(`set_crew_logo`,{p_crew:e,p_path:i})),n&&n!==i&&await I.storage.from(ne).remove([n]).catch(()=>{}),i}async function ae(e,t){_(await I.rpc(`set_crew_logo`,{p_crew:e,p_path:null})),t&&await I.storage.from(ne).remove([t]).catch(()=>{})}async function oe(e,t){_(await I.rpc(`report_crew_logo`,{p_crew:e,p_reason:t}))}var B=1e3,se=1001,V=1002,H=1003,U=1004,ce=1005,W=1006,le=1007,ue=1008,de=1009,fe=1014,pe=1015,me=1016,he=1020,ge=1023,_e=1026,ve=1027,ye=2300,be=2301,xe=2302,Se=2400,Ce=2401,we=2402,Te=3e3,Ee=3001,De=3200,Oe=3201,ke=`srgb`,Ae=`srgb-linear`,je=`display-p3`,Me=`display-p3-linear`,Ne=`linear`,Pe=`srgb`,Fe=`rec709`,Ie=7680,Le=35044,Re=1035,ze=2e3,Be=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},Ve=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),He=Math.PI/180,Ue=180/Math.PI;function We(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Ve[e&255]+Ve[e>>8&255]+Ve[e>>16&255]+Ve[e>>24&255]+`-`+Ve[t&255]+Ve[t>>8&255]+`-`+Ve[t>>16&15|64]+Ve[t>>24&255]+`-`+Ve[n&63|128]+Ve[n>>8&255]+`-`+Ve[n>>16&255]+Ve[n>>24&255]+Ve[r&255]+Ve[r>>8&255]+Ve[r>>16&255]+Ve[r>>24&255]).toLowerCase()}function Ge(e,t,n){return Math.max(t,Math.min(n,e))}function Ke(e,t){return(e%t+t)%t}function qe(e,t,n){return(1-n)*e+n*t}function Je(e){return!(e&e-1)&&e!==0}function Ye(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Xe(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function Ze(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var G=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},K=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Qe.makeScale(e,t)),this}rotate(e){return this.premultiply(Qe.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qe.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qe=new K;function $e(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function et(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function tt(){let e=et(`canvas`);return e.style.display=`block`,e}var nt={};function rt(e){e in nt||(nt[e]=!0,console.warn(e))}var it=new K().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),at=new K().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ot={[Ae]:{transfer:Ne,primaries:Fe,toReference:e=>e,fromReference:e=>e},[ke]:{transfer:Pe,primaries:Fe,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[Me]:{transfer:Ne,primaries:`p3`,toReference:e=>e.applyMatrix3(at),fromReference:e=>e.applyMatrix3(it)},[je]:{transfer:Pe,primaries:`p3`,toReference:e=>e.convertSRGBToLinear().applyMatrix3(at),fromReference:e=>e.applyMatrix3(it).convertLinearToSRGB()}},st=new Set([Ae,Me]),ct={enabled:!0,_workingColorSpace:Ae,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!st.has(e))throw Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;let r=ot[t].toReference;return(0,ot[n].fromReference)(r(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return ot[e].primaries},getTransfer:function(e){return e===``?Ne:ot[e].transfer}};function lt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ut(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var dt,ft=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{dt===void 0&&(dt=et(`canvas`)),dt.width=e.width,dt.height=e.height;let n=dt.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=dt}return t.width>2048||t.height>2048?(console.warn(`THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons`,e),t.toDataURL(`image/jpeg`,.6)):t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=et(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=lt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(lt(t[e]/255)*255):t[e]=lt(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},pt=0,mt=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pt++}),this.uuid=We(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ht(r[t].image)):e.push(ht(r[t]))}else e=ht(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ht(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ft.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var gt=0,_t=class e extends Be{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=se,i=se,a=W,o=ue,s=ge,c=de,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gt++}),this.uuid=We(),this.name=``,this.source=new mt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u==`string`?this.colorSpace=u:(rt(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace=u===3001?ke:``),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case B:e.x-=Math.floor(e.x);break;case se:e.x=e.x<0?0:1;break;case V:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case B:e.y-=Math.floor(e.y);break;case se:e.y=e.y<0?0:1;break;case V:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return rt(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace===`srgb`?Ee:Te}set encoding(e){rt(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace=e===3001?ke:``}};_t.DEFAULT_IMAGE=null,_t.DEFAULT_MAPPING=300,_t.DEFAULT_ANISOTROPY=1;var vt=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yt=class extends Be{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(rt(`THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace.`),n.colorSpace=n.encoding===3001?ke:``),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:W,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new _t(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new mt(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},bt=class extends yt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xt=class extends _t{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=H,this.minFilter=H,this.wrapR=se,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},St=class extends _t{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=H,this.minFilter=H,this.wrapR=se,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ct=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),i=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(i),n*Math.cos(i),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wt.copy(this).projectOnVector(e),this.sub(wt)}reflect(e){return this.sub(wt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wt=new q,Tt=new Ct,Et=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ot.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ot.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ot.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ot):Ot.fromBufferAttribute(r,t),Ot.applyMatrix4(e.matrixWorld),this.expandByPoint(Ot);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),kt.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),kt.copy(e.boundingBox)),kt.applyMatrix4(e.matrixWorld),this.union(kt)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Ot),Ot.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(It),Lt.subVectors(this.max,It),At.subVectors(e.a,It),jt.subVectors(e.b,It),Mt.subVectors(e.c,It),Nt.subVectors(jt,At),Pt.subVectors(Mt,jt),Ft.subVectors(At,Mt);let t=[0,-Nt.z,Nt.y,0,-Pt.z,Pt.y,0,-Ft.z,Ft.y,Nt.z,0,-Nt.x,Pt.z,0,-Pt.x,Ft.z,0,-Ft.x,-Nt.y,Nt.x,0,-Pt.y,Pt.x,0,-Ft.y,Ft.x,0];return!Bt(t,At,jt,Mt,Lt)||(t=[1,0,0,0,1,0,0,0,1],!Bt(t,At,jt,Mt,Lt))?!1:(Rt.crossVectors(Nt,Pt),t=[Rt.x,Rt.y,Rt.z],Bt(t,At,jt,Mt,Lt))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ot).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ot).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Dt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dt)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Dt=[new q,new q,new q,new q,new q,new q,new q,new q],Ot=new q,kt=new Et,At=new q,jt=new q,Mt=new q,Nt=new q,Pt=new q,Ft=new q,It=new q,Lt=new q,Rt=new q,zt=new q;function Bt(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){zt.fromArray(e,a);let o=i.x*Math.abs(zt.x)+i.y*Math.abs(zt.y)+i.z*Math.abs(zt.z),s=t.dot(zt),c=n.dot(zt),l=r.dot(zt);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Vt=new Et,Ht=new q,Ut=new q,Wt=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Vt.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ht.subVectors(e,this.center);let t=Ht.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ht,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ut.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ht.copy(e.center).add(Ut)),this.expandByPoint(Ht.copy(e.center).sub(Ut))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gt=new q,Kt=new q,qt=new q,Jt=new q,Yt=new q,Xt=new q,Zt=new q,Qt=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gt.copy(this.origin).addScaledVector(this.direction,t),Gt.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Kt.copy(e).add(t).multiplyScalar(.5),qt.copy(t).sub(e).normalize(),Jt.copy(this.origin).sub(Kt);let i=e.distanceTo(t)*.5,a=-this.direction.dot(qt),o=Jt.dot(this.direction),s=-Jt.dot(qt),c=Jt.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Kt).addScaledVector(qt,d),f}intersectSphere(e,t){Gt.subVectors(e.center,this.origin);let n=Gt.dot(this.direction),r=Gt.dot(Gt)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Gt)!==null}intersectTriangle(e,t,n,r,i){Yt.subVectors(t,e),Xt.subVectors(n,e),Zt.crossVectors(Yt,Xt);let a=this.direction.dot(Zt),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Jt.subVectors(this.origin,e);let s=o*this.direction.dot(Xt.crossVectors(Jt,Xt));if(s<0)return null;let c=o*this.direction.dot(Yt.cross(Jt));if(c<0||s+c>a)return null;let l=-o*Jt.dot(Zt);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/en.setFromMatrixColumn(e,0).length(),i=1/en.setFromMatrixColumn(e,1).length(),a=1/en.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nn,e,rn)}lookAt(e,t,n){let r=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),an.crossVectors(n,sn),an.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),an.crossVectors(n,sn)),an.normalize(),on.crossVectors(sn,an),r[0]=an.x,r[4]=on.x,r[8]=sn.x,r[1]=an.y,r[5]=on.y,r[9]=sn.y,r[2]=an.z,r[6]=on.z,r[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=en.set(r[0],r[1],r[2]).length(),a=en.set(r[4],r[5],r[6]).length(),o=en.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],tn.copy(this);let s=1/i,c=1/a,l=1/o;return tn.elements[0]*=s,tn.elements[1]*=s,tn.elements[2]*=s,tn.elements[4]*=c,tn.elements[5]*=c,tn.elements[6]*=c,tn.elements[8]*=l,tn.elements[9]*=l,tn.elements[10]*=l,t.setFromRotationMatrix(tn),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=ze){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else if(o===2001)f=-a/(a-i),p=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ze){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else if(o===2001)p=i*u,m=-1*u;else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},en=new q,tn=new $t,nn=new q(0,0,0),rn=new q(1,1,1),an=new q,on=new q,sn=new q,cn=new $t,ln=new Ct,un=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Ge(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Ge(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ln.setFromEuler(this),this.setFromQuaternion(ln,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER=`XYZ`;var dn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fn=0,pn=new q,mn=new Ct,hn=new $t,gn=new q,_n=new q,vn=new q,yn=new Ct,bn=new q(1,0,0),xn=new q(0,1,0),Sn=new q(0,0,1),Cn={type:`added`},wn={type:`removed`},Tn=class e extends Be{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fn++}),this.uuid=We(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new un,r=new Ct,i=new q(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $t},normalMatrix:{value:new K}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mn.setFromAxisAngle(e,t),this.quaternion.multiply(mn),this}rotateOnWorldAxis(e,t){return mn.setFromAxisAngle(e,t),this.quaternion.premultiply(mn),this}rotateX(e){return this.rotateOnAxis(bn,e)}rotateY(e){return this.rotateOnAxis(xn,e)}rotateZ(e){return this.rotateOnAxis(Sn,e)}translateOnAxis(e,t){return pn.copy(e).applyQuaternion(this.quaternion),this.position.add(pn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bn,e)}translateY(e){return this.translateOnAxis(xn,e)}translateZ(e){return this.translateOnAxis(Sn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gn.copy(e):gn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(_n,gn,this.up):hn.lookAt(gn,_n,this.up),this.quaternion.setFromRotationMatrix(hn),r&&(hn.extractRotation(r.matrixWorld),mn.setFromRotationMatrix(hn),this.quaternion.premultiply(mn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Cn)):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wn)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(hn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,e,vn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,yn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++){let n=e[t];n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(e=>({boxInitialized:e.boxInitialized,boxMin:e.box.min.toArray(),boxMax:e.box.max.toArray(),sphereInitialized:e.sphereInitialized,sphereRadius:e.sphere.radius,sphereCenter:e.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Tn.DEFAULT_UP=new q(0,1,0),Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new q,Dn=new q,On=new q,kn=new q,An=new q,jn=new q,Mn=new q,Nn=new q,Pn=new q,Fn=new q,In=!1,Ln=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),En.subVectors(e,t),r.cross(En);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){En.subVectors(r,t),Dn.subVectors(n,t),On.subVectors(e,t);let a=En.dot(En),o=En.dot(Dn),s=En.dot(On),c=Dn.dot(Dn),l=Dn.dot(On),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,kn)!==null&&kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getUV(e,t,n,r,i,a,o,s){return In===!1&&(console.warn(`THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation().`),In=!0),this.getInterpolation(e,t,n,r,i,a,o,s)}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,kn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,kn.x),s.addScaledVector(a,kn.y),s.addScaledVector(o,kn.z),s)}static isFrontFacing(e,t,n,r){return En.subVectors(n,t),Dn.subVectors(e,t),En.cross(Dn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),En.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getUV(t,n,r,i,a){return In===!1&&(console.warn(`THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation().`),In=!0),e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;An.subVectors(r,n),jn.subVectors(i,n),Nn.subVectors(e,n);let s=An.dot(Nn),c=jn.dot(Nn);if(s<=0&&c<=0)return t.copy(n);Pn.subVectors(e,r);let l=An.dot(Pn),u=jn.dot(Pn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(An,a);Fn.subVectors(e,i);let f=An.dot(Fn),p=jn.dot(Fn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(jn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Mn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Mn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(An,a).addScaledVector(jn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},zn={h:0,s:0,l:0},Bn={h:0,s:0,l:0};function Vn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ke){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=ct.workingColorSpace){if(e=Ke(e,1),t=Ge(t,0,1),n=Ge(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Vn(i,r,e+1/3),this.g=Vn(i,r,e),this.b=Vn(i,r,e-1/3)}return ct.toWorkingColorSpace(this,r),this}setStyle(e,t=ke){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ke){let n=Rn[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lt(e.r),this.g=lt(e.g),this.b=lt(e.b),this}copyLinearToSRGB(e){return this.r=ut(e.r),this.g=ut(e.g),this.b=ut(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ke){return ct.fromWorkingColorSpace(Hn.copy(this),e),Math.round(Ge(Hn.r*255,0,255))*65536+Math.round(Ge(Hn.g*255,0,255))*256+Math.round(Ge(Hn.b*255,0,255))}getHexString(e=ke){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(Hn.copy(this),t);let n=Hn.r,r=Hn.g,i=Hn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=ke){ct.fromWorkingColorSpace(Hn.copy(this),e);let t=Hn.r,n=Hn.g,r=Hn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(Bn);let n=qe(zn.h,Bn.h,t),r=qe(zn.s,Bn.s,t),i=qe(zn.l,Bn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new J;J.NAMES=Rn;var Un=0,Wn=class extends Be{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Un++}),this.uuid=We(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ie,this.stencilZFail=Ie,this.stencilZPass=Ie,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Gn=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kn=new q,qn=new G,Jn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Le,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=pe,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn(`THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead.`),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix3(e),this.setXY(t,qn.x,qn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix3(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xe(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ze(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xe(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xe(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xe(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xe(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array),r=Ze(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Ze(t,this.array),n=Ze(n,this.array),r=Ze(r,this.array),i=Ze(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},Yn=class extends Jn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Xn=class extends Jn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Zn=class extends Jn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qn=0,$n=new $t,er=new Tn,tr=new q,nr=new Et,rr=new Et,ir=new q,ar=class e extends Be{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qn++}),this.uuid=We(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new($e(e)?Xn:Yn)(e,1):e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return er.lookAt(e),er.updateMatrix(),this.applyMatrix4(er.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute(`position`,new Zn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Et);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];nr.setFromBufferAttribute(n),this.morphTargetsRelative?(ir.addVectors(this.boundingBox.min,nr.min),this.boundingBox.expandByPoint(ir),ir.addVectors(this.boundingBox.max,nr.max),this.boundingBox.expandByPoint(ir)):(this.boundingBox.expandByPoint(nr.min),this.boundingBox.expandByPoint(nr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(nr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];rr.setFromBufferAttribute(n),this.morphTargetsRelative?(ir.addVectors(nr.min,rr.min),nr.expandByPoint(ir),ir.addVectors(nr.max,rr.max),nr.expandByPoint(ir)):(nr.expandByPoint(rr.min),nr.expandByPoint(rr.max))}nr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ir.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ir));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ir.fromBufferAttribute(a,t),o&&(tr.fromBufferAttribute(e,t),ir.add(tr)),r=Math.max(r,n.distanceToSquared(ir))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=e.array,r=t.position.array,i=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new Jn(new Float32Array(4*o),4));let s=this.getAttribute(`tangent`).array,c=[],l=[];for(let e=0;e<o;e++)c[e]=new q,l[e]=new q;let u=new q,d=new q,f=new q,p=new G,m=new G,h=new G,g=new q,_=new q;function v(e,t,n){u.fromArray(r,e*3),d.fromArray(r,t*3),f.fromArray(r,n*3),p.fromArray(a,e*2),m.fromArray(a,t*2),h.fromArray(a,n*2),d.sub(u),f.sub(u),m.sub(p),h.sub(p);let i=1/(m.x*h.y-h.x*m.y);isFinite(i)&&(g.copy(d).multiplyScalar(h.y).addScaledVector(f,-m.y).multiplyScalar(i),_.copy(f).multiplyScalar(m.x).addScaledVector(d,-h.x).multiplyScalar(i),c[e].add(g),c[t].add(g),c[n].add(g),l[e].add(_),l[t].add(_),l[n].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let e=0,t=y.length;e<t;++e){let t=y[e],r=t.start,i=t.count;for(let e=r,t=r+i;e<t;e+=3)v(n[e+0],n[e+1],n[e+2])}let b=new q,x=new q,S=new q,C=new q;function w(e){S.fromArray(i,e*3),C.copy(S);let t=c[e];b.copy(t),b.sub(S.multiplyScalar(S.dot(t))).normalize(),x.crossVectors(C,t);let n=x.dot(l[e])<0?-1:1;s[e*4]=b.x,s[e*4+1]=b.y,s[e*4+2]=b.z,s[e*4+3]=n}for(let e=0,t=y.length;e<t;++e){let t=y[e],r=t.start,i=t.count;for(let e=r,t=r+i;e<t;e+=3)w(n[e+0]),w(n[e+1]),w(n[e+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new Jn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ir.fromBufferAttribute(e,t),ir.normalize(),e.setXYZ(t,ir.x,ir.y,ir.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Jn(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},or=new $t,sr=new Qt,cr=new Wt,lr=new q,ur=new q,dr=new q,fr=new q,pr=new q,mr=new q,hr=new G,gr=new G,_r=new G,vr=new q,yr=new q,br=new q,xr=new q,Sr=new q,Y=class extends Tn{constructor(e=new ar,t=new Gn){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){mr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(pr.fromBufferAttribute(s,e),a?mr.addScaledVector(pr,r):mr.addScaledVector(pr.sub(t),r))}t.add(mr)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(i),sr.copy(e.ray).recast(e.near),cr.containsPoint(sr.origin)===!1&&(sr.intersectSphere(cr,lr)===null||sr.origin.distanceToSquared(lr)>(e.far-e.near)**2)||(or.copy(i).invert(),sr.copy(e.ray).applyMatrix4(or),(n.boundingBox===null||sr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,sr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=wr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=wr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=wr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=wr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Cr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Sr.copy(s),Sr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Sr);return l<n.near||l>n.far?null:{distance:l,point:Sr.clone(),object:e}}function wr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ur),e.getVertexPosition(c,dr),e.getVertexPosition(l,fr);let u=Cr(e,t,n,r,ur,dr,fr,xr);if(u){i&&(hr.fromBufferAttribute(i,s),gr.fromBufferAttribute(i,c),_r.fromBufferAttribute(i,l),u.uv=Ln.getInterpolation(xr,ur,dr,fr,hr,gr,_r,new G)),a&&(hr.fromBufferAttribute(a,s),gr.fromBufferAttribute(a,c),_r.fromBufferAttribute(a,l),u.uv1=Ln.getInterpolation(xr,ur,dr,fr,hr,gr,_r,new G),u.uv2=u.uv1),o&&(vr.fromBufferAttribute(o,s),yr.fromBufferAttribute(o,c),br.fromBufferAttribute(o,l),u.normal=Ln.getInterpolation(xr,ur,dr,fr,vr,yr,br,new q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let e={a:s,b:c,c:l,normal:new q,materialIndex:0};Ln.getNormal(ur,dr,fr,e.normal),u.face=e}return u}var Tr=class e extends ar{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Zn(c,3)),this.setAttribute(`normal`,new Zn(l,3)),this.setAttribute(`uv`,new Zn(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Er(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function Dr(e){let t={};for(let n=0;n<e.length;n++){let r=Er(e[n]);for(let e in r)t[e]=r[e]}return t}function Or(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function kr(e){return e.getRenderTarget()===null?e.outputColorSpace:ct.workingColorSpace}var Ar={clone:Er,merge:Dr},jr=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mr=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nr=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jr,this.fragmentShader=Mr,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=Or(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Pr=class extends Tn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=ze}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fr=class extends Pr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ue*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(He*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ue*2*Math.atan(Math.tan(He*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(He*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ir=-90,Lr=1,Rr=class extends Tn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Fr(Ir,Lr,e,t);r.layers=this.layers,this.add(r);let i=new Fr(Ir,Lr,e,t);i.layers=this.layers,this.add(i);let a=new Fr(Ir,Lr,e,t);a.layers=this.layers,this.add(a);let o=new Fr(Ir,Lr,e,t);o.layers=this.layers,this.add(o);let s=new Fr(Ir,Lr,e,t);s.layers=this.layers,this.add(s);let c=new Fr(Ir,Lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},zr=class extends _t{constructor(e,t,n,r,i,a,o,s,c,l){e=e===void 0?[]:e,t=t===void 0?301:t,super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Br=class extends bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(rt(`THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace.`),t.colorSpace=t.encoding===3001?ke:``),this.texture=new zr(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?W:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Tr(5,5,5),i=new Nr({name:`CubemapFromEquirect`,uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Y(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=W),new Rr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Vr=new q,Hr=new q,Ur=new K,Wr=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Vr.subVectors(n,t).cross(Hr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Vr),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ur.getNormalMatrix(e),r=this.coplanarPoint(Vr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gr=new Wt,Kr=new q,qr=class{constructor(e=new Wr,t=new Wr,n=new Wr,r=new Wr,i=new Wr,a=new Wr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ze){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===2e3)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else if(t===2001)n[5].setComponents(o,u,m,v).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){return Gr.center.set(0,0,0),Gr.radius=.7071067811865476,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Kr.x=r.normal.x>0?e.max.x:e.min.x,Kr.y=r.normal.y>0?e.max.y:e.min.y,Kr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jr(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Yr(e,t){let n=t.isWebGL2,r=new WeakMap;function i(t,r){let i=t.array,a=t.usage,o=i.byteLength,s=e.createBuffer();e.bindBuffer(r,s),e.bufferData(r,i,a),t.onUploadCallback();let c;if(i instanceof Float32Array)c=e.FLOAT;else if(i instanceof Uint16Array){if(t.isFloat16BufferAttribute){if(n)c=e.HALF_FLOAT;else throw Error(`THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.`)}else c=e.UNSIGNED_SHORT}else if(i instanceof Int16Array)c=e.SHORT;else if(i instanceof Uint32Array)c=e.UNSIGNED_INT;else if(i instanceof Int32Array)c=e.INT;else if(i instanceof Int8Array)c=e.BYTE;else if(i instanceof Uint8Array)c=e.UNSIGNED_BYTE;else if(i instanceof Uint8ClampedArray)c=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+i);return{buffer:s,type:c,bytesPerElement:i.BYTES_PER_ELEMENT,version:t.version,size:o}}function a(t,r,i){let a=r.array,o=r._updateRange,s=r.updateRanges;if(e.bindBuffer(i,t),o.count===-1&&s.length===0&&e.bufferSubData(i,0,a),s.length!==0){for(let t=0,r=s.length;t<r;t++){let r=s[t];n?e.bufferSubData(i,r.start*a.BYTES_PER_ELEMENT,a,r.start,r.count):e.bufferSubData(i,r.start*a.BYTES_PER_ELEMENT,a.subarray(r.start,r.start+r.count))}r.clearUpdateRanges()}o.count!==-1&&(n?e.bufferSubData(i,o.offset*a.BYTES_PER_ELEMENT,a,o.offset,o.count):e.bufferSubData(i,o.offset*a.BYTES_PER_ELEMENT,a.subarray(o.offset,o.offset+o.count)),o.count=-1),r.onUploadCallback()}function o(e){return e.isInterleavedBufferAttribute&&(e=e.data),r.get(e)}function s(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=r.get(t);n&&(e.deleteBuffer(n.buffer),r.delete(t))}function c(e,t){if(e.isGLBufferAttribute){let t=r.get(e);(!t||t.version<e.version)&&r.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}e.isInterleavedBufferAttribute&&(e=e.data);let n=r.get(e);if(n===void 0)r.set(e,i(e,t));else if(n.version<e.version){if(n.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);a(n.buffer,e,t),n.version=e.version}}return{get:o,remove:s,update:c}}var Xr=class e extends ar{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Zn(p,3)),this.setAttribute(`normal`,new Zn(m,3)),this.setAttribute(`uv`,new Zn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Z={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},Zr={basic:{uniforms:Dr([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:Dr([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new J(0)}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:Dr([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:Dr([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:Dr([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new J(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:Dr([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:Dr([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:Dr([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:Dr([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:Dr([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:Dr([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distanceRGBA:{uniforms:Dr([Z.common,Z.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distanceRGBA_vert,fragmentShader:X.distanceRGBA_frag},shadow:{uniforms:Dr([Z.lights,Z.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};Zr.physical={uniforms:Dr([Zr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var Qr={r:0,b:0,g:0};function $r(e,t,n,r,i,a,o){let s=new J(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(a,m){let g=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?n:t).get(_)),_===null?h(s,c):_&&_.isColor&&(h(_,1),g=!0);let v=e.xr.getEnvironmentBlendMode();v===`additive`?r.buffers.color.setClear(0,0,0,1,o):v===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||g)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),_&&(_.isCubeTexture||_.mapping===306)?(u===void 0&&(u=new Y(new Tr(1,1,1),new Nr({name:`BackgroundCubeMaterial`,uniforms:Er(Zr.backgroundCube.uniforms),vertexShader:Zr.backgroundCube.vertexShader,fragmentShader:Zr.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=ct.getTransfer(_.colorSpace)!==Pe,(d!==_||f!==_.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),u.layers.enableAll(),a.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Y(new Xr(2,2),new Nr({name:`BackgroundMaterial`,uniforms:Er(Zr.background.uniforms),vertexShader:Zr.background.vertexShader,fragmentShader:Zr.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=ct.getTransfer(_.colorSpace)!==Pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),l.layers.enableAll(),a.unshift(l,l.geometry,l.material,0,0,null))}function h(t,n){t.getRGB(Qr,kr(e)),r.buffers.color.setClear(Qr.r,Qr.g,Qr.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:m}}function ei(e,t,n,r){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),a=r.isWebGL2?null:t.get(`OES_vertex_array_object`),o=r.isWebGL2||a!==null,s={},c=g(null),l=c,u=!1;function d(t,r,i,a,s){let c=!1;if(o){let e=h(a,i,r);l!==e&&(l=e,p(l.object)),c=_(t,a,i,s),c&&v(t,a,i,s)}else{let e=r.wireframe===!0;(l.geometry!==a.id||l.program!==i.id||l.wireframe!==e)&&(l.geometry=a.id,l.program=i.id,l.wireframe=e,c=!0)}s!==null&&n.update(s,e.ELEMENT_ARRAY_BUFFER),(c||u)&&(u=!1,w(t,r,i,a),s!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(s).buffer))}function f(){return r.isWebGL2?e.createVertexArray():a.createVertexArrayOES()}function p(t){return r.isWebGL2?e.bindVertexArray(t):a.bindVertexArrayOES(t)}function m(t){return r.isWebGL2?e.deleteVertexArray(t):a.deleteVertexArrayOES(t)}function h(e,t,n){let r=n.wireframe===!0,i=s[e.id];i===void 0&&(i={},s[e.id]=i);let a=i[t.id];a===void 0&&(a={},i[t.id]=a);let o=a[r];return o===void 0&&(o=g(f()),a[r]=o),o}function g(e){let t=[],n=[],r=[];for(let e=0;e<i;e++)t[e]=0,n[e]=0,r[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:n,attributeDivisors:r,object:e,attributes:{},index:null}}function _(e,t,n,r){let i=l.attributes,a=t.attributes,o=0,s=n.getAttributes();for(let t in s)if(s[t].location>=0){let n=i[t],r=a[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;o++}return l.attributesNum!==o||l.index!==r}function v(e,t,n,r){let i={},a=t.attributes,o=0,s=n.getAttributes();for(let t in s)if(s[t].location>=0){let n=a[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,o++}l.attributes=i,l.attributesNum=o,l.index=r}function y(){let e=l.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function b(e){x(e,0)}function x(n,i){let a=l.newAttributes,o=l.enabledAttributes,s=l.attributeDivisors;a[n]=1,o[n]===0&&(e.enableVertexAttribArray(n),o[n]=1),s[n]!==i&&((r.isWebGL2?e:t.get(`ANGLE_instanced_arrays`))[r.isWebGL2?`vertexAttribDivisor`:`vertexAttribDivisorANGLE`](n,i),s[n]=i)}function S(){let t=l.newAttributes,n=l.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function C(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function w(i,a,o,s){if(r.isWebGL2===!1&&(i.isInstancedMesh||s.isInstancedBufferGeometry)&&t.get(`ANGLE_instanced_arrays`)===null)return;y();let c=s.attributes,l=o.getAttributes(),u=a.defaultAttributeValues;for(let t in l){let a=l[t];if(a.location>=0){let o=c[t];if(o===void 0&&(t===`instanceMatrix`&&i.instanceMatrix&&(o=i.instanceMatrix),t===`instanceColor`&&i.instanceColor&&(o=i.instanceColor)),o!==void 0){let t=o.normalized,c=o.itemSize,l=n.get(o);if(l===void 0)continue;let u=l.buffer,d=l.type,f=l.bytesPerElement,p=r.isWebGL2===!0&&(d===e.INT||d===e.UNSIGNED_INT||o.gpuType===1013);if(o.isInterleavedBufferAttribute){let n=o.data,r=n.stride,l=o.offset;if(n.isInstancedInterleavedBuffer){for(let e=0;e<a.locationSize;e++)x(a.location+e,n.meshPerAttribute);i.isInstancedMesh!==!0&&s._maxInstanceCount===void 0&&(s._maxInstanceCount=n.meshPerAttribute*n.count)}else for(let e=0;e<a.locationSize;e++)b(a.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<a.locationSize;e++)C(a.location+e,c/a.locationSize,d,t,r*f,(l+c/a.locationSize*e)*f,p)}else{if(o.isInstancedBufferAttribute){for(let e=0;e<a.locationSize;e++)x(a.location+e,o.meshPerAttribute);i.isInstancedMesh!==!0&&s._maxInstanceCount===void 0&&(s._maxInstanceCount=o.meshPerAttribute*o.count)}else for(let e=0;e<a.locationSize;e++)b(a.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<a.locationSize;e++)C(a.location+e,c/a.locationSize,d,t,c*f,c/a.locationSize*e*f,p)}}else if(u!==void 0){let n=u[t];if(n!==void 0)switch(n.length){case 2:e.vertexAttrib2fv(a.location,n);break;case 3:e.vertexAttrib3fv(a.location,n);break;case 4:e.vertexAttrib4fv(a.location,n);break;default:e.vertexAttrib1fv(a.location,n)}}}}S()}function T(){O();for(let e in s){let t=s[e];for(let e in t){let n=t[e];for(let e in n)m(n[e].object),delete n[e];delete t[e]}delete s[e]}}function E(e){if(s[e.id]===void 0)return;let t=s[e.id];for(let e in t){let n=t[e];for(let e in n)m(n[e].object),delete n[e];delete t[e]}delete s[e.id]}function D(e){for(let t in s){let n=s[t];if(n[e.id]===void 0)continue;let r=n[e.id];for(let e in r)m(r[e].object),delete r[e];delete n[e.id]}}function O(){k(),u=!0,l!==c&&(l=c,p(l.object))}function k(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:O,resetDefaultState:k,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:b,disableUnusedAttributes:S}}function ti(e,t,n,r){let i=r.isWebGL2,a;this.setMode=function(e){a=e},this.render=function(t,r){e.drawArrays(a,t,r),n.update(r,a,1)},this.renderInstances=function(r,o,s){if(s===0)return;let c,l;if(i)c=e,l=`drawArraysInstanced`;else if(c=t.get(`ANGLE_instanced_arrays`),l=`drawArraysInstancedANGLE`,c===null){console.error(`THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.`);return}c[l](a,r,o,s),n.update(o,a,s)},this.renderMultiDraw=function(e,r,i){if(i===0)return;let o=t.get(`WEBGL_multi_draw`);if(o===null)for(let t=0;t<i;t++)this.render(e[t],r[t]);else{o.multiDrawArraysWEBGL(a,e,0,r,0,i);let t=0;for(let e=0;e<i;e++)t+=r[e];n.update(t,a,1)}}}function ni(e,t,n){let r;function i(){if(r!==void 0)return r;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);r=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=typeof WebGL2RenderingContext<`u`&&e.constructor.name===`WebGL2RenderingContext`,s=n.precision===void 0?`highp`:n.precision,c=a(s);c!==s&&(console.warn(`THREE.WebGLRenderer:`,s,`not supported, using`,c,`instead.`),s=c);let l=o||t.has(`WEBGL_draw_buffers`),u=n.logarithmicDepthBuffer===!0,d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,b=o||t.has(`OES_texture_float`),x=y&&b,S=o?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:a,precision:s,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:b,floatVertexTextures:x,maxSamples:S}}function ri(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Wr,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function ii(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r))return n(t.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Br(a.height/2);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var ai=class extends Pr{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oi=4,si=[.125,.215,.35,.446,.526,.582],ci=20,li=new ai,ui=new J,di=null,fi=0,pi=0,mi=(1+Math.sqrt(5))/2,hi=1/mi,gi=[new q(1,1,1),new q(-1,1,1),new q(1,1,-1),new q(-1,1,-1),new q(0,mi,hi),new q(0,mi,-hi),new q(hi,0,mi),new q(-hi,0,mi),new q(mi,hi,0),new q(-mi,hi,0)],_i=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){di=this._renderer.getRenderTarget(),fi=this._renderer.getActiveCubeFace(),pi=this._renderer.getActiveMipmapLevel(),this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,n,r,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ci(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Si(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(di,fi,pi),e.scissorTest=!1,bi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),di=this._renderer.getRenderTarget(),fi=this._renderer.getActiveCubeFace(),pi=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:W,minFilter:W,generateMipmaps:!1,type:me,format:ge,colorSpace:Ae,depthBuffer:!1},r=yi(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yi(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vi(r)),this._blurMaterial=xi(r,e,t)}return r}_compileMaterial(e){let t=new Y(this._lodPlanes[0],e);this._renderer.compile(t,li)}_sceneToCubeUV(e,t,n,r){let i=new Fr(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,c=s.autoClear,l=s.toneMapping;s.getClearColor(ui),s.toneMapping=0,s.autoClear=!1;let u=new Gn({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),d=new Y(new Tr,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(ui),f=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(i.up.set(0,a[t],0),i.lookAt(o[t],0,0)):n===1?(i.up.set(0,0,a[t]),i.lookAt(0,o[t],0)):(i.up.set(0,a[t],0),i.lookAt(0,0,o[t]));let c=this._cubeSize;bi(r,n*c,t>2?c:0,c,c),s.setRenderTarget(r),f&&s.render(d,i),s.render(e,i)}d.geometry.dispose(),d.material.dispose(),s.toneMapping=l,s.autoClear=c,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ci()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Si());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new Y(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;bi(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,li)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let t=1;t<this._lodPlanes.length;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),r=gi[(t-1)%gi.length];this._blur(e,t-1,t,n,r)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new Y(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):ci;m>ci&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ci}`);let h=[],g=0;for(let e=0;e<ci;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];bi(t,3*v*(r>_-oi?r-_+oi:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,li)}};function vi(e){let t=[],n=[],r=[],i=e,a=e-oi+1+si.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-oi?s=si[o-e+oi-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new ar;h.setAttribute(`position`,new Jn(f,3)),h.setAttribute(`uv`,new Jn(p,2)),h.setAttribute(`faceIndex`,new Jn(m,1)),t.push(h),i>oi&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function yi(e,t,n){let r=new bt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function bi(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function xi(e,t,n){let r=new Float32Array(ci),i=new q(0,1,0);return new Nr({name:`SphericalGaussianBlur`,defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:wi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Si(){return new Nr({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:wi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ci(){return new Nr({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function wi(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ti(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let i=t.get(r);return n===null&&(n=new _i(e)),i=s?n.fromEquirectangular(r,i):n.fromCubemap(r,i),t.set(r,i),i.texture}if(t.has(r))return t.get(r).texture;{let o=r.image;if(s&&o&&o.height>0||c&&o&&i(o)){n===null&&(n=new _i(e));let i=s?n.fromEquirectangular(r):n.fromCubemap(r);return t.set(r,i),r.addEventListener(`dispose`,a),i.texture}return null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function Ei(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(e){e.isWebGL2?(n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`)):(n(`WEBGL_depth_texture`),n(`OES_texture_float`),n(`OES_texture_half_float`),n(`OES_texture_half_float_linear`),n(`OES_standard_derivatives`),n(`OES_element_index_uint`),n(`OES_vertex_array_object`),n(`ANGLE_instanced_arrays`)),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`)},get:function(e){let t=n(e);return t===null&&console.warn(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Di(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);for(let e in s.morphAttributes){let n=s.morphAttributes[e];for(let e=0,r=n.length;e<r;e++)t.remove(n[e])}s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER);let i=n.morphAttributes;for(let n in i){let r=i[n];for(let n=0,i=r.length;n<i;n++)t.update(r[n],e.ARRAY_BUFFER)}}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new($e(n)?Xn:Yn)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Oi(e,t,n,r){let i=r.isWebGL2,a,o,s;this.setMode=function(e){a=e},this.setIndex=function(e){o=e.type,s=e.bytesPerElement},this.render=function(t,r){e.drawElements(a,r,o,t*s),n.update(r,a,1)},this.renderInstances=function(r,c,l){if(l===0)return;let u,d;if(i)u=e,d=`drawElementsInstanced`;else if(u=t.get(`ANGLE_instanced_arrays`),d=`drawElementsInstancedANGLE`,u===null){console.error(`THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.`);return}u[d](a,c,o,r*s,l),n.update(c,a,l)},this.renderMultiDraw=function(e,r,i){if(i===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<i;t++)this.render(e[t]/s,r[t]);else{c.multiDrawElementsWEBGL(a,r,0,o,e,0,i);let t=0;for(let e=0;e<i;e++)t+=r[e];n.update(t,a,1)}}}function ki(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ai(e,t){return e[0]-t[0]}function ji(e,t){return Math.abs(t[1])-Math.abs(e[1])}function Mi(e,t,n){let r={},i=new Float32Array(8),a=new WeakMap,o=new vt,s=[];for(let e=0;e<8;e++)s[e]=[e,0];function c(c,l,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let r=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,i=r===void 0?0:r.length,s=a.get(l);if(s===void 0||s.count!==i){s!==void 0&&s.texture.dispose();let e=l.morphAttributes.position!==void 0,n=l.morphAttributes.normal!==void 0,r=l.morphAttributes.color!==void 0,c=l.morphAttributes.position||[],u=l.morphAttributes.normal||[],d=l.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),r===!0&&(f=3);let p=l.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*i),g=new xt(h,p,m,i);g.type=pe,g.needsUpdate=!0;let _=f*4;for(let t=0;t<i;t++){let i=c[t],a=u[t],s=d[t],l=p*m*4*t;for(let t=0;t<i.count;t++){let c=t*_;e===!0&&(o.fromBufferAttribute(i,t),h[l+c+0]=o.x,h[l+c+1]=o.y,h[l+c+2]=o.z,h[l+c+3]=0),n===!0&&(o.fromBufferAttribute(a,t),h[l+c+4]=o.x,h[l+c+5]=o.y,h[l+c+6]=o.z,h[l+c+7]=0),r===!0&&(o.fromBufferAttribute(s,t),h[l+c+8]=o.x,h[l+c+9]=o.y,h[l+c+10]=o.z,h[l+c+11]=s.itemSize===4?o.w:1)}}s={count:i,texture:g,size:new G(p,m)},a.set(l,s);function v(){g.dispose(),a.delete(l),l.removeEventListener(`dispose`,v)}l.addEventListener(`dispose`,v)}let c=0;for(let e=0;e<d.length;e++)c+=d[e];let f=l.morphTargetsRelative?1:1-c;u.getUniforms().setValue(e,`morphTargetBaseInfluence`,f),u.getUniforms().setValue(e,`morphTargetInfluences`,d),u.getUniforms().setValue(e,`morphTargetsTexture`,s.texture,n),u.getUniforms().setValue(e,`morphTargetsTextureSize`,s.size)}else{let t=d===void 0?0:d.length,n=r[l.id];if(n===void 0||n.length!==t){n=[];for(let e=0;e<t;e++)n[e]=[e,0];r[l.id]=n}for(let e=0;e<t;e++){let t=n[e];t[0]=e,t[1]=d[e]}n.sort(ji);for(let e=0;e<8;e++)e<t&&n[e][1]?(s[e][0]=n[e][0],s[e][1]=n[e][1]):(s[e][0]=2**53-1,s[e][1]=0);s.sort(Ai);let a=l.morphAttributes.position,o=l.morphAttributes.normal,c=0;for(let e=0;e<8;e++){let t=s[e],n=t[0],r=t[1];n!==2**53-1&&r?(a&&l.getAttribute(`morphTarget`+e)!==a[n]&&l.setAttribute(`morphTarget`+e,a[n]),o&&l.getAttribute(`morphNormal`+e)!==o[n]&&l.setAttribute(`morphNormal`+e,o[n]),i[e]=r,c+=r):(a&&l.hasAttribute(`morphTarget`+e)===!0&&l.deleteAttribute(`morphTarget`+e),o&&l.hasAttribute(`morphNormal`+e)===!0&&l.deleteAttribute(`morphNormal`+e),i[e]=0)}let f=l.morphTargetsRelative?1:1-c;u.getUniforms().setValue(e,`morphTargetBaseInfluence`,f),u.getUniforms().setValue(e,`morphTargetInfluences`,i)}}return{update:c}}function Ni(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var Pi=class extends _t{constructor(e,t,n,r,i,a,o,s,c,l){if(l=l===void 0?_e:l,l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);n===void 0&&l===1026&&(n=fe),n===void 0&&l===1027&&(n=he),super(null,r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o===void 0?H:o,this.minFilter=s===void 0?H:s,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fi=new _t,Ii=new Pi(1,1);Ii.compareFunction=515;var Li=new xt,Ri=new St,zi=new zr,Bi=[],Vi=[],Hi=new Float32Array(16),Ui=new Float32Array(9),Wi=new Float32Array(4);function Gi(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Bi[i];if(a===void 0&&(a=new Float32Array(i),Bi[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ki(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function qi(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ji(e,t){let n=Vi[t];n===void 0&&(n=new Int32Array(t),Vi[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Yi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Xi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ki(n,t))return;e.uniform2fv(this.addr,t),qi(n,t)}}function Zi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ki(n,t))return;e.uniform3fv(this.addr,t),qi(n,t)}}function Qi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ki(n,t))return;e.uniform4fv(this.addr,t),qi(n,t)}}function $i(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ki(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),qi(n,t)}else{if(Ki(n,r))return;Wi.set(r),e.uniformMatrix2fv(this.addr,!1,Wi),qi(n,r)}}function ea(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ki(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),qi(n,t)}else{if(Ki(n,r))return;Ui.set(r),e.uniformMatrix3fv(this.addr,!1,Ui),qi(n,r)}}function ta(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ki(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),qi(n,t)}else{if(Ki(n,r))return;Hi.set(r),e.uniformMatrix4fv(this.addr,!1,Hi),qi(n,r)}}function na(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ra(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ki(n,t))return;e.uniform2iv(this.addr,t),qi(n,t)}}function ia(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ki(n,t))return;e.uniform3iv(this.addr,t),qi(n,t)}}function aa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ki(n,t))return;e.uniform4iv(this.addr,t),qi(n,t)}}function oa(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function sa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ki(n,t))return;e.uniform2uiv(this.addr,t),qi(n,t)}}function ca(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ki(n,t))return;e.uniform3uiv(this.addr,t),qi(n,t)}}function la(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ki(n,t))return;e.uniform4uiv(this.addr,t),qi(n,t)}}function ua(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a=this.type===e.SAMPLER_2D_SHADOW?Ii:Fi;n.setTexture2D(t||a,i)}function da(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ri,i)}function fa(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||zi,i)}function pa(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Li,i)}function ma(e){switch(e){case 5126:return Yi;case 35664:return Xi;case 35665:return Zi;case 35666:return Qi;case 35674:return $i;case 35675:return ea;case 35676:return ta;case 5124:case 35670:return na;case 35667:case 35671:return ra;case 35668:case 35672:return ia;case 35669:case 35673:return aa;case 5125:return oa;case 36294:return sa;case 36295:return ca;case 36296:return la;case 35678:case 36198:case 36298:case 36306:case 35682:return ua;case 35679:case 36299:case 36307:return da;case 35680:case 36300:case 36308:case 36293:return fa;case 36289:case 36303:case 36311:case 36292:return pa}}function ha(e,t){e.uniform1fv(this.addr,t)}function ga(e,t){let n=Gi(t,this.size,2);e.uniform2fv(this.addr,n)}function _a(e,t){let n=Gi(t,this.size,3);e.uniform3fv(this.addr,n)}function va(e,t){let n=Gi(t,this.size,4);e.uniform4fv(this.addr,n)}function ya(e,t){let n=Gi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ba(e,t){let n=Gi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function xa(e,t){let n=Gi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Sa(e,t){e.uniform1iv(this.addr,t)}function Ca(e,t){e.uniform2iv(this.addr,t)}function wa(e,t){e.uniform3iv(this.addr,t)}function Ta(e,t){e.uniform4iv(this.addr,t)}function Ea(e,t){e.uniform1uiv(this.addr,t)}function Da(e,t){e.uniform2uiv(this.addr,t)}function Oa(e,t){e.uniform3uiv(this.addr,t)}function ka(e,t){e.uniform4uiv(this.addr,t)}function Aa(e,t,n){let r=this.cache,i=t.length,a=Ji(n,i);Ki(r,a)||(e.uniform1iv(this.addr,a),qi(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||Fi,a[e])}function ja(e,t,n){let r=this.cache,i=t.length,a=Ji(n,i);Ki(r,a)||(e.uniform1iv(this.addr,a),qi(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ri,a[e])}function Ma(e,t,n){let r=this.cache,i=t.length,a=Ji(n,i);Ki(r,a)||(e.uniform1iv(this.addr,a),qi(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||zi,a[e])}function Na(e,t,n){let r=this.cache,i=t.length,a=Ji(n,i);Ki(r,a)||(e.uniform1iv(this.addr,a),qi(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Li,a[e])}function Pa(e){switch(e){case 5126:return ha;case 35664:return ga;case 35665:return _a;case 35666:return va;case 35674:return ya;case 35675:return ba;case 35676:return xa;case 5124:case 35670:return Sa;case 35667:case 35671:return Ca;case 35668:case 35672:return wa;case 35669:case 35673:return Ta;case 5125:return Ea;case 36294:return Da;case 36295:return Oa;case 36296:return ka;case 35678:case 36198:case 36298:case 36306:case 35682:return Aa;case 35679:case 36299:case 36307:return ja;case 35680:case 36300:case 36308:case 36293:return Ma;case 36289:case 36303:case 36311:case 36292:return Na}}var Fa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ma(t.type)}},Ia=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pa(t.type)}},La=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ra=/(\w+)(\])?(\[|\.)?/g;function za(e,t){e.seq.push(t),e.map[t.id]=t}function Ba(e,t,n){let r=e.name,i=r.length;for(Ra.lastIndex=0;;){let a=Ra.exec(r),o=Ra.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){za(n,l===void 0?new Fa(s,e,t):new Ia(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new La(s),za(n,e)),n=e}}}var Va=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ba(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ha(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ua=37297,Wa=0;function Ga(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}function Ka(e){let t=ct.getPrimaries(ct.workingColorSpace),n=ct.getPrimaries(e),r;switch(t===n?r=``:t===`p3`&&n===`rec709`?r=`LinearDisplayP3ToLinearSRGB`:t===`rec709`&&n===`p3`&&(r=`LinearSRGBToLinearDisplayP3`),e){case Ae:case Me:return[r,`LinearTransferOETF`];case ke:case je:return[r,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space:`,e),[r,`LinearTransferOETF`]}}function qa(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ga(e.getShaderSource(t),r)}return i}function Ja(e,t){let n=Ka(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function Ya(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`OptimizedCineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}function Xa(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.shaderID===`physical`?`#extension GL_OES_standard_derivatives : enable`:``,(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?`#extension GL_EXT_frag_depth : enable`:``,e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?`#extension GL_EXT_draw_buffers : require`:``,(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?`#extension GL_EXT_shader_texture_lod : enable`:``].filter(eo).join(`
`)}function Za(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``].filter(eo).join(`
`)}function Qa(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function $a(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function eo(e){return e!==``}function to(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function no(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ro=/^[ \t]*#include +<([\w\d./]+)>/gm;function io(e){return e.replace(ro,oo)}var ao=new Map([[`encodings_fragment`,`colorspace_fragment`],[`encodings_pars_fragment`,`colorspace_pars_fragment`],[`output_fragment`,`opaque_fragment`]]);function oo(e,t){let n=X[t];if(n===void 0){let e=ao.get(t);if(e!==void 0)n=X[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return io(n)}var so=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function co(e){return e.replace(so,lo)}function lo(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function uo(e){let t=`precision `+e.precision+` float;
precision `+e.precision+` int;`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function fo(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function po(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function mo(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function ho(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function go(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function _o(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=fo(n),l=po(n),u=mo(n),d=ho(n),f=go(n),p=n.isWebGL2?``:Xa(n),m=Za(n),h=Qa(a),g=i.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(eo).join(`
`),_.length>0&&(_+=`
`),v=[p,`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(eo).join(`
`),v.length>0&&(v+=`
`)):(_=[uo(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors&&n.isWebGL2?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_TEXTURE`:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.useLegacyLights?`#define LEGACY_LIGHTS`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?`#define USE_LOGDEPTHBUF_EXT`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )`,`	attribute vec3 morphTarget0;`,`	attribute vec3 morphTarget1;`,`	attribute vec3 morphTarget2;`,`	attribute vec3 morphTarget3;`,`	#ifdef USE_MORPHNORMALS`,`		attribute vec3 morphNormal0;`,`		attribute vec3 morphNormal1;`,`		attribute vec3 morphNormal2;`,`		attribute vec3 morphNormal3;`,`	#else`,`		attribute vec3 morphTarget4;`,`		attribute vec3 morphTarget5;`,`		attribute vec3 morphTarget6;`,`		attribute vec3 morphTarget7;`,`	#endif`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(eo).join(`
`),v=[p,uo(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.useLegacyLights?`#define LEGACY_LIGHTS`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?`#define USE_LOGDEPTHBUF_EXT`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:Ya(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,Ja(`linearToOutputTexel`,n.outputColorSpace),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(eo).join(`
`)),o=io(o),o=to(o,n),o=no(o,n),s=io(s),s=to(s,n),s=no(s,n),o=co(o),s=co(s),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`precision mediump sampler2DArray;`,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`precision mediump sampler2DArray;`,`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+o,x=y+v+s,S=Ha(i,i.VERTEX_SHADER,b),C=Ha(i,i.FRAGMENT_SHADER,x);i.attachShader(g,S),i.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(g,0,`position`):i.bindAttribLocation(g,0,n.index0AttributeName),i.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(g).trim(),r=i.getShaderInfoLog(S).trim(),a=i.getShaderInfoLog(C).trim(),o=!0,s=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1){if(o=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,g,S,C);else{let e=qa(i,S,`vertex`),t=qa(i,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Program Info Log: `+n+`
`+e+`
`+t)}}else n===``?(r===``||a===``)&&(s=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,n);s&&(t.diagnostics={runnable:o,programLog:n,vertexShader:{log:r,prefix:_},fragmentShader:{log:a,prefix:v}})}i.deleteShader(S),i.deleteShader(C),T=new Va(i,g),E=$a(i,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(g,Ua)),D},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Wa++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var vo=0,yo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bo(e),t.set(e,n)),n}},bo=class{constructor(e){this.id=vo++,this.code=e,this.usedTimes=0}};function xo(e,t,n,r,i,a,o){let s=new dn,c=new yo,l=[],u=i.isWebGL2,d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return e===0?`uv`:`uv${e}`}function g(a,s,l,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=Zr[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let j=e.getRenderTarget(),M=_.isInstancedMesh===!0,N=_.isBatchedMesh===!0,P=!!a.map,ee=!!a.matcap,F=!!x,te=!!a.aoMap,I=!!a.lightMap,L=!!a.bumpMap,ne=!!a.normalMap,R=!!a.displacementMap,re=!!a.emissiveMap,z=!!a.metalnessMap,ie=!!a.roughnessMap,ae=a.anisotropy>0,oe=a.clearcoat>0,B=a.iridescence>0,se=a.sheen>0,V=a.transmission>0,H=ae&&!!a.anisotropyMap,U=oe&&!!a.clearcoatMap,ce=oe&&!!a.clearcoatNormalMap,W=oe&&!!a.clearcoatRoughnessMap,le=B&&!!a.iridescenceMap,ue=B&&!!a.iridescenceThicknessMap,de=se&&!!a.sheenColorMap,fe=se&&!!a.sheenRoughnessMap,pe=!!a.specularMap,me=!!a.specularColorMap,he=!!a.specularIntensityMap,ge=V&&!!a.transmissionMap,_e=V&&!!a.thicknessMap,ve=!!a.gradientMap,ye=!!a.alphaMap,be=a.alphaTest>0,xe=!!a.alphaHash,Se=!!a.extensions,Ce=!!y.attributes.uv1,we=!!y.attributes.uv2,Te=!!y.attributes.uv3,Ee=0;return a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ee=e.toneMapping),{isWebGL2:u,shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:N,instancing:M,instancingColor:M&&_.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ae,map:P,matcap:ee,envMap:F,envMapMode:F&&x.mapping,envMapCubeUVHeight:S,aoMap:te,lightMap:I,bumpMap:L,normalMap:ne,displacementMap:f&&R,emissiveMap:re,normalMapObjectSpace:ne&&a.normalMapType===1,normalMapTangentSpace:ne&&a.normalMapType===0,metalnessMap:z,roughnessMap:ie,anisotropy:ae,anisotropyMap:H,clearcoat:oe,clearcoatMap:U,clearcoatNormalMap:ce,clearcoatRoughnessMap:W,iridescence:B,iridescenceMap:le,iridescenceThicknessMap:ue,sheen:se,sheenColorMap:de,sheenRoughnessMap:fe,specularMap:pe,specularColorMap:me,specularIntensityMap:he,transmission:V,transmissionMap:ge,thicknessMap:_e,gradientMap:ve,opaque:a.transparent===!1&&a.blending===1,alphaMap:ye,alphaTest:be,alphaHash:xe,combine:a.combine,mapUv:P&&h(a.map.channel),aoMapUv:te&&h(a.aoMap.channel),lightMapUv:I&&h(a.lightMap.channel),bumpMapUv:L&&h(a.bumpMap.channel),normalMapUv:ne&&h(a.normalMap.channel),displacementMapUv:R&&h(a.displacementMap.channel),emissiveMapUv:re&&h(a.emissiveMap.channel),metalnessMapUv:z&&h(a.metalnessMap.channel),roughnessMapUv:ie&&h(a.roughnessMap.channel),anisotropyMapUv:H&&h(a.anisotropyMap.channel),clearcoatMapUv:U&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:ce&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:de&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:fe&&h(a.sheenRoughnessMap.channel),specularMapUv:pe&&h(a.specularMap.channel),specularColorMapUv:me&&h(a.specularColorMap.channel),specularIntensityMapUv:he&&h(a.specularIntensityMap.channel),transmissionMapUv:ge&&h(a.transmissionMap.channel),thicknessMapUv:_e&&h(a.thicknessMap.channel),alphaMapUv:ye&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ne||ae),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,vertexUv1s:Ce,vertexUv2s:we,vertexUv3s:Te,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(P||ye),fog:!!v,useFog:a.fog===!0,fogExp2:v&&v.isFogExp2,flatShading:a.flatShading===!0,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ee,useLegacyLights:e._useLegacyLights,decodeVideoTexture:P&&a.map.isVideoTexture===!0&&ct.getTransfer(a.map.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionDerivatives:Se&&a.extensions.derivatives===!0,extensionFragDepth:Se&&a.extensions.fragDepth===!0,extensionDrawBuffers:Se&&a.extensions.drawBuffers===!0,extensionShaderTextureLOD:Se&&a.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Se&&a.extensions.clipCullDistance&&r.has(`WEBGL_clip_cull_distance`),rendererExtensionFragDepth:u||r.has(`EXT_frag_depth`),rendererExtensionDrawBuffers:u||r.has(`WEBGL_draw_buffers`),rendererExtensionShaderTextureLod:u||r.has(`EXT_shader_texture_lod`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()}}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.isWebGL2&&s.enable(0),t.supportsVertexTextures&&s.enable(1),t.instancing&&s.enable(2),t.instancingColor&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.skinning&&s.enable(4),t.morphTargets&&s.enable(5),t.morphNormals&&s.enable(6),t.morphColors&&s.enable(7),t.premultipliedAlpha&&s.enable(8),t.shadowMapEnabled&&s.enable(9),t.useLegacyLights&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=Zr[t];n=Ar.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new _o(e,n,t,a),l.push(r)),r}function S(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:l,dispose:w}}function So(){let e=new WeakMap;function t(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function n(t){e.delete(t)}function r(t,n,r){e.get(t)[n]=r}function i(){e=new WeakMap}return{get:t,remove:n,update:r,dispose:i}}function Co(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wo(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function To(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||Co),r.length>1&&r.sort(t||wo),i.length>1&&i.sort(t||wo)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function Eo(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new To,e.set(t,[i])):n>=r.length?(i=new To,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Do(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new q,color:new J};break;case`SpotLight`:n={position:new q,direction:new q,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function Oo(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ko=0;function Ao(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function jo(e,t){let n=new Do,r=Oo(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)i.probe.push(new q);let a=new q,o=new $t,s=new $t;function c(a,o){let s=0,c=0,l=0;for(let e=0;e<9;e++)i.probe[e].set(0,0,0);let u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;a.sort(Ao);let x=o===!0?Math.PI:1;for(let e=0,t=a.length;e<t;e++){let t=a[e],o=t.color,S=t.intensity,C=t.distance,w=t.shadow&&t.shadow.map?t.shadow.map.texture:null;if(t.isAmbientLight)s+=o.r*S*x,c+=o.g*S*x,l+=o.b*S*x;else if(t.isLightProbe){for(let e=0;e<9;e++)i.probe[e].addScaledVector(t.sh.coefficients[e],S);b++}else if(t.isDirectionalLight){let e=n.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity*x),t.castShadow){let e=t.shadow,n=r.get(t);n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,i.directionalShadow[u]=n,i.directionalShadowMap[u]=w,i.directionalShadowMatrix[u]=t.shadow.matrix,h++}i.directional[u]=e,u++}else if(t.isSpotLight){let e=n.get(t);e.position.setFromMatrixPosition(t.matrixWorld),e.color.copy(o).multiplyScalar(S*x),e.distance=C,e.coneCos=Math.cos(t.angle),e.penumbraCos=Math.cos(t.angle*(1-t.penumbra)),e.decay=t.decay,i.spot[f]=e;let a=t.shadow;if(t.map&&(i.spotLightMap[v]=t.map,v++,a.updateMatrices(t),t.castShadow&&y++),i.spotLightMatrix[f]=a.matrix,t.castShadow){let e=r.get(t);e.shadowBias=a.bias,e.shadowNormalBias=a.normalBias,e.shadowRadius=a.radius,e.shadowMapSize=a.mapSize,i.spotShadow[f]=e,i.spotShadowMap[f]=w,_++}f++}else if(t.isRectAreaLight){let e=n.get(t);e.color.copy(o).multiplyScalar(S),e.halfWidth.set(t.width*.5,0,0),e.halfHeight.set(0,t.height*.5,0),i.rectArea[p]=e,p++}else if(t.isPointLight){let e=n.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity*x),e.distance=t.distance,e.decay=t.decay,t.castShadow){let e=t.shadow,n=r.get(t);n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,n.shadowCameraNear=e.camera.near,n.shadowCameraFar=e.camera.far,i.pointShadow[d]=n,i.pointShadowMap[d]=w,i.pointShadowMatrix[d]=t.shadow.matrix,g++}i.point[d]=e,d++}else if(t.isHemisphereLight){let e=n.get(t);e.skyColor.copy(t.color).multiplyScalar(S*x),e.groundColor.copy(t.groundColor).multiplyScalar(S*x),i.hemi[m]=e,m++}}p>0&&(t.isWebGL2?e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=Z.LTC_FLOAT_1,i.rectAreaLTC2=Z.LTC_FLOAT_2):(i.rectAreaLTC1=Z.LTC_HALF_1,i.rectAreaLTC2=Z.LTC_HALF_2):e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=Z.LTC_FLOAT_1,i.rectAreaLTC2=Z.LTC_FLOAT_2):e.has(`OES_texture_half_float_linear`)===!0?(i.rectAreaLTC1=Z.LTC_HALF_1,i.rectAreaLTC2=Z.LTC_HALF_2):console.error(`THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.`)),i.ambient[0]=s,i.ambient[1]=c,i.ambient[2]=l;let S=i.hash;(S.directionalLength!==u||S.pointLength!==d||S.spotLength!==f||S.rectAreaLength!==p||S.hemiLength!==m||S.numDirectionalShadows!==h||S.numPointShadows!==g||S.numSpotShadows!==_||S.numSpotMaps!==v||S.numLightProbes!==b)&&(i.directional.length=u,i.spot.length=f,i.rectArea.length=p,i.point.length=d,i.hemi.length=m,i.directionalShadow.length=h,i.directionalShadowMap.length=h,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=h,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=_+v-y,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=b,S.directionalLength=u,S.pointLength=d,S.spotLength=f,S.rectAreaLength=p,S.hemiLength=m,S.numDirectionalShadows=h,S.numPointShadows=g,S.numSpotShadows=_,S.numSpotMaps=v,S.numLightProbes=b,i.version=ko++)}function l(e,t){let n=0,r=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=i.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=i.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=i.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s.identity(),o.copy(f.matrixWorld),o.premultiply(d),s.extractRotation(o),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(s),e.halfHeight.applyMatrix4(s),l++}else if(f.isPointLight){let e=i.point[r];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),r++}else if(f.isHemisphereLight){let e=i.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:c,setupView:l,state:i}}function Mo(e,t){let n=new jo(e,t),r=[],i=[];function a(){r.length=0,i.length=0}function o(e){r.push(e)}function s(e){i.push(e)}function c(e){n.setup(r,e)}function l(e){n.setupView(r,e)}return{init:a,state:{lightsArray:r,shadowsArray:i,lights:n},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function No(e,t){let n=new WeakMap;function r(r,i=0){let a=n.get(r),o;return a===void 0?(o=new Mo(e,t),n.set(r,[o])):i>=a.length?(o=new Mo(e,t),a.push(o)):o=a[i],o}function i(){n=new WeakMap}return{get:r,dispose:i}}var Po=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=De,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fo=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Io=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lo=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ro(e,t,n){let r=new qr,i=new G,a=new G,o=new vt,s=new Po({depthPacking:Oe}),c=new Fo,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Nr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:Io,fragmentShader:Lo}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ar;m.setAttribute(`position`,new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Y(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:H,magFilter:H};d.map!==null&&d.map.dispose(),d.map=new bt(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new bt(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function zo(e,t,n){let r=n.isWebGL2;function i(){let t=!1,n=new vt,r=null,i=new vt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function a(){let t=!1,n=null,r=null,i=null;return{setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(r){n!==r&&!t&&(e.depthMask(r),n=r)},setFunc:function(t){if(r!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}r=t}},setLocked:function(e){t=e},setClear:function(t){i!==t&&(e.clearDepth(t),i=t)},reset:function(){t=!1,n=null,r=null,i=null}}}function o(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let s=new i,c=new a,l=new o,u=new WeakMap,d=new WeakMap,f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new J(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,N=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,ee=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),P=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(F)[1]),P=ee>=1);let te=null,I={},L=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),R=new vt().fromArray(L),re=new vt().fromArray(ne);function z(t,n,i,a){let o=new Uint8Array(4),s=e.createTexture();e.bindTexture(t,s),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let s=0;s<i;s++)r&&(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)?e.texImage3D(n,0,e.RGBA,1,1,a,0,e.RGBA,e.UNSIGNED_BYTE,o):e.texImage2D(n+s,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,o);return s}let ie={};ie[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(ie[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),s.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ae(e.DEPTH_TEST),c.setFunc(3),le(!1),ue(1),ae(e.CULL_FACE),ce(0);function ae(t){f[t]!==!0&&(e.enable(t),f[t]=!0)}function oe(t){f[t]!==!1&&(e.disable(t),f[t]=!1)}function B(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,r&&(t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n)),!0)}function se(r,i){let a=h,o=!1;if(r){if(a=m.get(i),a===void 0&&(a=[],m.set(i,a)),r.isWebGLMultipleRenderTargets){let t=r.texture;if(a.length!==t.length||a[0]!==e.COLOR_ATTACHMENT0){for(let n=0,r=t.length;n<r;n++)a[n]=e.COLOR_ATTACHMENT0+n;a.length=t.length,o=!0}}else a[0]!==e.COLOR_ATTACHMENT0&&(a[0]=e.COLOR_ATTACHMENT0,o=!0)}else a[0]!==e.BACK&&(a[0]=e.BACK,o=!0);o&&(n.isWebGL2?e.drawBuffers(a):t.get(`WEBGL_draw_buffers`).drawBuffersWEBGL(a))}function V(t){return g!==t&&(e.useProgram(t),g=t,!0)}let H={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};if(r)H[103]=e.MIN,H[104]=e.MAX;else{let e=t.get(`EXT_blend_minmax`);e!==null&&(H[103]=e.MIN_EXT,H[104]=e.MAX_EXT)}let U={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)_===!0&&(oe(e.BLEND),_=!1);else if(_===!1&&(ae(e.BLEND),_=!0),t!==5){if(t!==v||u!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=u}}else a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(H[n],H[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(U[r],U[i],U[o],U[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function W(t,n){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let r=t.side===1;n&&(r=!r),le(r),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),c.setFunc(t.depthFunc),c.setTest(t.depthTest),c.setMask(t.depthWrite),s.setMask(t.colorWrite);let i=t.stencilWrite;l.setTest(i),i&&(l.setMask(t.stencilWriteMask),l.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),l.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function le(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function ue(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function de(t){t!==A&&(P&&e.lineWidth(t),A=t)}function fe(t,n,r){t?(ae(e.POLYGON_OFFSET_FILL),(j!==n||M!==r)&&(e.polygonOffset(n,r),j=n,M=r)):oe(e.POLYGON_OFFSET_FILL)}function pe(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function me(t){t===void 0&&(t=e.TEXTURE0+N-1),te!==t&&(e.activeTexture(t),te=t)}function he(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+N-1:te);let i=I[r];i===void 0&&(i={type:void 0,texture:void 0},I[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)}function ge(){let t=I[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function _e(){try{e.compressedTexImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ve(){try{e.compressedTexImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ye(){try{e.texSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function be(){try{e.texSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function xe(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Se(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ce(){try{e.texStorage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function we(){try{e.texStorage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Te(){try{e.texImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ee(){try{e.texImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(t){R.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),R.copy(t))}function Oe(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))}function ke(t,n){let r=d.get(n);r===void 0&&(r=new WeakMap,d.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Ae(t,n){let r=d.get(n).get(t);u.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),u.set(n,r))}function je(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),r===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),f={},te=null,I={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new J(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,R.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),s.reset(),c.reset(),l.reset()}return{buffers:{color:s,depth:c,stencil:l},enable:ae,disable:oe,bindFramebuffer:B,drawBuffers:se,useProgram:V,setBlending:ce,setMaterial:W,setFlipSided:le,setCullFace:ue,setLineWidth:de,setPolygonOffset:fe,setScissorTest:pe,activeTexture:me,bindTexture:he,unbindTexture:ge,compressedTexImage2D:_e,compressedTexImage3D:ve,texImage2D:Te,texImage3D:Ee,updateUBOMapping:ke,uniformBlockBinding:Ae,texStorage2D:Ce,texStorage3D:we,texSubImage2D:ye,texSubImage3D:be,compressedTexSubImage2D:xe,compressedTexSubImage3D:Se,scissor:De,viewport:Oe,reset:je}}function Bo(e,t,n,r,i,a,o){let s=i.isWebGL2,c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):et(`canvas`)}function h(e,t,n,r){let i=1;if((e.width>r||e.height>r)&&(i=r/Math.max(e.width,e.height)),i<1||t===!0){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let r=t?Ye:Math.floor,a=r(i*e.width),o=r(i*e.height);d===void 0&&(d=m(a,o));let s=n?m(a,o):d;return s.width=a,s.height=o,s.getContext(`2d`).drawImage(e,0,0,a,o),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+e.width+`x`+e.height+`) to (`+a+`x`+o+`).`),s}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+e.width+`x`+e.height+`).`),e}return e}function g(e){return Je(e.width)&&Je(e.height)}function _(e){return s?!1:e.wrapS!==1001||e.wrapT!==1001||e.minFilter!==1003&&e.minFilter!==1006}function v(e,t){return e.generateMipmaps&&t&&e.minFilter!==1003&&e.minFilter!==1006}function y(t){e.generateMipmap(t)}function b(n,r,i,a,o=!1){if(s===!1)return r;if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c=r;if(r===e.RED&&(i===e.FLOAT&&(c=e.R32F),i===e.HALF_FLOAT&&(c=e.R16F),i===e.UNSIGNED_BYTE&&(c=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(c=e.R8UI),i===e.UNSIGNED_SHORT&&(c=e.R16UI),i===e.UNSIGNED_INT&&(c=e.R32UI),i===e.BYTE&&(c=e.R8I),i===e.SHORT&&(c=e.R16I),i===e.INT&&(c=e.R32I)),r===e.RG&&(i===e.FLOAT&&(c=e.RG32F),i===e.HALF_FLOAT&&(c=e.RG16F),i===e.UNSIGNED_BYTE&&(c=e.RG8)),r===e.RGBA){let t=o?Ne:ct.getTransfer(a);i===e.FLOAT&&(c=e.RGBA32F),i===e.HALF_FLOAT&&(c=e.RGBA16F),i===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),c}function x(e,t,n){return v(e,n)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function S(t){return t===1003||t===1004||t===1005?e.NEAREST:e.LINEAR}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),T(t),t.isVideoTexture&&u.delete(t)}function w(e){let t=e.target;t.removeEventListener(`dispose`,w),D(t)}function T(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&E(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}function E(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}function D(t){let n=t.texture,i=r.get(t),a=r.get(n);if(a.__webglTexture!==void 0&&(e.deleteTexture(a.__webglTexture),o.memory.textures--),t.depthTexture&&t.depthTexture.dispose(),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(i.__webglFramebuffer[t]))for(let n=0;n<i.__webglFramebuffer[t].length;n++)e.deleteFramebuffer(i.__webglFramebuffer[t][n]);else e.deleteFramebuffer(i.__webglFramebuffer[t]);i.__webglDepthbuffer&&e.deleteRenderbuffer(i.__webglDepthbuffer[t])}else{if(Array.isArray(i.__webglFramebuffer))for(let t=0;t<i.__webglFramebuffer.length;t++)e.deleteFramebuffer(i.__webglFramebuffer[t]);else e.deleteFramebuffer(i.__webglFramebuffer);if(i.__webglDepthbuffer&&e.deleteRenderbuffer(i.__webglDepthbuffer),i.__webglMultisampledFramebuffer&&e.deleteFramebuffer(i.__webglMultisampledFramebuffer),i.__webglColorRenderbuffer)for(let t=0;t<i.__webglColorRenderbuffer.length;t++)i.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(i.__webglColorRenderbuffer[t]);i.__webglDepthRenderbuffer&&e.deleteRenderbuffer(i.__webglDepthRenderbuffer)}if(t.isWebGLMultipleRenderTargets)for(let t=0,i=n.length;t<i;t++){let i=r.get(n[t]);i.__webglTexture&&(e.deleteTexture(i.__webglTexture),o.memory.textures--),r.remove(n[t])}r.remove(n),r.remove(t)}let O=0;function k(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function A(t,i){let a=r.get(t);if(t.isVideoTexture&&ie(t),t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{F(a,t,i);return}}n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let j={[B]:e.REPEAT,[se]:e.CLAMP_TO_EDGE,[V]:e.MIRRORED_REPEAT},M={[H]:e.NEAREST,[U]:e.NEAREST_MIPMAP_NEAREST,[ce]:e.NEAREST_MIPMAP_LINEAR,[W]:e.LINEAR,[le]:e.LINEAR_MIPMAP_NEAREST,[ue]:e.LINEAR_MIPMAP_LINEAR},N={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function P(n,a,o){if(o?(e.texParameteri(n,e.TEXTURE_WRAP_S,j[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,j[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,j[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,M[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,M[a.minFilter])):(e.texParameteri(n,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(n,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(a.wrapS!==1001||a.wrapT!==1001)&&console.warn(`THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping.`),e.texParameteri(n,e.TEXTURE_MAG_FILTER,S(a.magFilter)),e.texParameteri(n,e.TEXTURE_MIN_FILTER,S(a.minFilter)),a.minFilter!==1003&&a.minFilter!==1006&&console.warn(`THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.`)),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,N[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){let o=t.get(`EXT_texture_filter_anisotropic`);if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1||s===!1&&a.type===1016&&t.has(`OES_texture_half_float_linear`)===!1)return;(a.anisotropy>1||r.get(a).__currentAnisotropy)&&(e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy)}}function ee(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=k(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&E(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function F(t,o,c){let l=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(l=e.TEXTURE_3D);let u=ee(t,o),d=o.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=r.get(d);if(d.version!==f.__version||u===!0){n.activeTexture(e.TEXTURE0+c);let t=ct.getPrimaries(ct.workingColorSpace),r=o.colorSpace===``?null:ct.getPrimaries(o.colorSpace),p=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,p);let m=_(o)&&g(o.image)===!1,S=h(o.image,m,!1,i.maxTextureSize);S=ae(o,S);let C=g(S)||s,w=a.convert(o.format,o.colorSpace),T=a.convert(o.type),E=b(o.internalFormat,w,T,o.colorSpace,o.isVideoTexture);P(l,o,C);let D,O=o.mipmaps,k=s&&o.isVideoTexture!==!0&&E!==36196,A=f.__version===void 0||u===!0,j=x(o,S,C);if(o.isDepthTexture)E=e.DEPTH_COMPONENT,s?E=o.type===1015?e.DEPTH_COMPONENT32F:o.type===1014?e.DEPTH_COMPONENT24:o.type===1020?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT16:o.type===1015&&console.error(`WebGLRenderer: Floating point depth texture requires WebGL2.`),o.format===1026&&E===e.DEPTH_COMPONENT&&o.type!==1012&&o.type!==1014&&(console.warn(`THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture.`),o.type=fe,T=a.convert(o.type)),o.format===1027&&E===e.DEPTH_COMPONENT&&(E=e.DEPTH_STENCIL,o.type!==1020&&(console.warn(`THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture.`),o.type=he,T=a.convert(o.type))),A&&(k?n.texStorage2D(e.TEXTURE_2D,1,E,S.width,S.height):n.texImage2D(e.TEXTURE_2D,0,E,S.width,S.height,0,w,T,null));else if(o.isDataTexture){if(O.length>0&&C){k&&A&&n.texStorage2D(e.TEXTURE_2D,j,E,O[0].width,O[0].height);for(let t=0,r=O.length;t<r;t++)D=O[t],k?n.texSubImage2D(e.TEXTURE_2D,t,0,0,D.width,D.height,w,T,D.data):n.texImage2D(e.TEXTURE_2D,t,E,D.width,D.height,0,w,T,D.data);o.generateMipmaps=!1}else k?(A&&n.texStorage2D(e.TEXTURE_2D,j,E,S.width,S.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,w,T,S.data)):n.texImage2D(e.TEXTURE_2D,0,E,S.width,S.height,0,w,T,S.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){k&&A&&n.texStorage3D(e.TEXTURE_2D_ARRAY,j,E,O[0].width,O[0].height,S.depth);for(let t=0,r=O.length;t<r;t++)D=O[t],o.format===1023?k?n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,D.width,D.height,S.depth,w,T,D.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,E,D.width,D.height,S.depth,0,w,T,D.data):w===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):k?n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,D.width,D.height,S.depth,w,D.data,0,0):n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,E,D.width,D.height,S.depth,0,D.data,0,0)}else{k&&A&&n.texStorage2D(e.TEXTURE_2D,j,E,O[0].width,O[0].height);for(let t=0,r=O.length;t<r;t++)D=O[t],o.format===1023?k?n.texSubImage2D(e.TEXTURE_2D,t,0,0,D.width,D.height,w,T,D.data):n.texImage2D(e.TEXTURE_2D,t,E,D.width,D.height,0,w,T,D.data):w===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):k?n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,D.width,D.height,w,D.data):n.compressedTexImage2D(e.TEXTURE_2D,t,E,D.width,D.height,0,D.data)}}else if(o.isDataArrayTexture)k?(A&&n.texStorage3D(e.TEXTURE_2D_ARRAY,j,E,S.width,S.height,S.depth),n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,S.width,S.height,S.depth,w,T,S.data)):n.texImage3D(e.TEXTURE_2D_ARRAY,0,E,S.width,S.height,S.depth,0,w,T,S.data);else if(o.isData3DTexture)k?(A&&n.texStorage3D(e.TEXTURE_3D,j,E,S.width,S.height,S.depth),n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,S.width,S.height,S.depth,w,T,S.data)):n.texImage3D(e.TEXTURE_3D,0,E,S.width,S.height,S.depth,0,w,T,S.data);else if(o.isFramebufferTexture){if(A){if(k)n.texStorage2D(e.TEXTURE_2D,j,E,S.width,S.height);else{let t=S.width,r=S.height;for(let i=0;i<j;i++)n.texImage2D(e.TEXTURE_2D,i,E,t,r,0,w,T,null),t>>=1,r>>=1}}}else if(O.length>0&&C){k&&A&&n.texStorage2D(e.TEXTURE_2D,j,E,O[0].width,O[0].height);for(let t=0,r=O.length;t<r;t++)D=O[t],k?n.texSubImage2D(e.TEXTURE_2D,t,0,0,w,T,D):n.texImage2D(e.TEXTURE_2D,t,E,w,T,D);o.generateMipmaps=!1}else k?(A&&n.texStorage2D(e.TEXTURE_2D,j,E,S.width,S.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,w,T,S)):n.texImage2D(e.TEXTURE_2D,0,E,w,T,S);v(o,C)&&y(l),f.__version=d.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function te(t,o,c){if(o.image.length!==6)return;let l=ee(t,o),u=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+c);let t=ct.getPrimaries(ct.workingColorSpace),r=o.colorSpace===``?null:ct.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,_=[];for(let e=0;e<6;e++)!p&&!m?_[e]=h(o.image[e],!1,!0,i.maxCubemapSize):_[e]=m?o.image[e].image:o.image[e],_[e]=ae(o,_[e]);let S=_[0],C=g(S)||s,w=a.convert(o.format,o.colorSpace),T=a.convert(o.type),E=b(o.internalFormat,w,T,o.colorSpace),D=s&&o.isVideoTexture!==!0,O=d.__version===void 0||l===!0,k=x(o,S,C);P(e.TEXTURE_CUBE_MAP,o,C);let A;if(p){D&&O&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,E,S.width,S.height);for(let t=0;t<6;t++){A=_[t].mipmaps;for(let r=0;r<A.length;r++){let i=A[r];o.format===1023?D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,w,T,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,E,i.width,i.height,0,w,T,i.data):w===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):D?n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,w,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,E,i.width,i.height,0,i.data)}}}else{A=o.mipmaps,D&&O&&(A.length>0&&k++,n.texStorage2D(e.TEXTURE_CUBE_MAP,k,E,_[0].width,_[0].height));for(let t=0;t<6;t++)if(m){D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_[t].width,_[t].height,w,T,_[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,E,_[t].width,_[t].height,0,w,T,_[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,w,T,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,E,i.width,i.height,0,w,T,i.data)}}else{D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,w,T,_[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,E,w,T,_[t]);for(let r=0;r<A.length;r++){let i=A[r];D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,w,T,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,E,w,T,i.image[t])}}}v(o,C)&&y(e.TEXTURE_CUBE_MAP),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function I(t,i,o,s,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.colorSpace);if(!r.get(i).__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),z(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,r.get(o).__webglTexture,0,re(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,r.get(o).__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function L(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer&&!n.stencilBuffer){let i=s===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(r||z(n)){let t=n.depthTexture;t&&t.isDepthTexture&&(t.type===1015?i=e.DEPTH_COMPONENT32F:t.type===1014&&(i=e.DEPTH_COMPONENT24));let r=re(n);z(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,r,i,n.width,n.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,r,i,n.width,n.height)}else e.renderbufferStorage(e.RENDERBUFFER,i,n.width,n.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,t)}else if(n.depthBuffer&&n.stencilBuffer){let i=re(n);r&&z(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,i,e.DEPTH24_STENCIL8,n.width,n.height):z(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,i,e.DEPTH24_STENCIL8,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,t)}else{let t=n.isWebGLMultipleRenderTargets===!0?n.texture:[n.texture];for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,s,l,o.colorSpace),d=re(n);r&&z(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):z(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ne(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);r.get(i.depthTexture).__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),A(i.depthTexture,0);let a=r.get(i.depthTexture).__webglTexture,o=re(i);if(i.depthTexture.format===1026)z(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,a,0,o):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,a,0);else if(i.depthTexture.format===1027)z(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,a,0,o):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,a,0);else throw Error(`Unknown depthTexture format`)}function R(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);ne(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]=e.createRenderbuffer(),L(i.__webglDepthbuffer[r],t,!1)}else n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer=e.createRenderbuffer(),L(i.__webglDepthbuffer,t,!1);n.bindFramebuffer(e.FRAMEBUFFER,null)}function re(e){return Math.min(i.maxSamples,e.samples)}function z(e){let n=r.get(e);return s&&e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ie(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ae(e,n){let r=e.colorSpace,i=e.format,a=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||e.format===1035||r!==`srgb-linear`&&r!==``&&(ct.getTransfer(r)===`srgb`?s===!1?t.has(`EXT_sRGB`)===!0&&i===1023?(e.format=Re,e.minFilter=W,e.generateMipmaps=!1):n=ft.sRGBToLinear(n):(i!==1023||a!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,r)),n}this.allocateTextureUnit=function(){let e=O;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),O+=1,e},this.resetTextureUnits=function(){O=0},this.setTexture2D=A,this.setTexture2DArray=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?F(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?F(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?te(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&I(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&R(t)},this.setupRenderTarget=function(t){let c=t.texture,l=r.get(t),u=r.get(c);t.addEventListener(`dispose`,w),t.isWebGLMultipleRenderTargets!==!0&&(u.__webglTexture===void 0&&(u.__webglTexture=e.createTexture()),u.__version=c.version,o.memory.textures++);let d=t.isWebGLCubeRenderTarget===!0,f=t.isWebGLMultipleRenderTargets===!0,p=g(t)||s;if(d){l.__webglFramebuffer=[];for(let t=0;t<6;t++)if(s&&c.mipmaps&&c.mipmaps.length>0){l.__webglFramebuffer[t]=[];for(let n=0;n<c.mipmaps.length;n++)l.__webglFramebuffer[t][n]=e.createFramebuffer()}else l.__webglFramebuffer[t]=e.createFramebuffer()}else{if(s&&c.mipmaps&&c.mipmaps.length>0){l.__webglFramebuffer=[];for(let t=0;t<c.mipmaps.length;t++)l.__webglFramebuffer[t]=e.createFramebuffer()}else l.__webglFramebuffer=e.createFramebuffer();if(f){if(i.drawBuffers){let n=t.texture;for(let t=0,i=n.length;t<i;t++){let i=r.get(n[t]);i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture(),o.memory.textures++)}}else console.warn(`THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.`)}if(s&&t.samples>0&&z(t)===!1){let r=f?c:[c];l.__webglMultisampledFramebuffer=e.createFramebuffer(),l.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer);for(let n=0;n<r.length;n++){let i=r[n];l.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let o=a.convert(i.format,i.colorSpace),s=a.convert(i.type),c=b(i.internalFormat,o,s,i.colorSpace,t.isXRRenderTarget===!0),u=re(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,l.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(l.__webglDepthRenderbuffer=e.createRenderbuffer(),L(l.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(d){n.bindTexture(e.TEXTURE_CUBE_MAP,u.__webglTexture),P(e.TEXTURE_CUBE_MAP,c,p);for(let n=0;n<6;n++)if(s&&c.mipmaps&&c.mipmaps.length>0)for(let r=0;r<c.mipmaps.length;r++)I(l.__webglFramebuffer[n][r],t,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else I(l.__webglFramebuffer[n],t,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);v(c,p)&&y(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(f){let i=t.texture;for(let a=0,o=i.length;a<o;a++){let o=i[a],s=r.get(o);n.bindTexture(e.TEXTURE_2D,s.__webglTexture),P(e.TEXTURE_2D,o,p),I(l.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+a,e.TEXTURE_2D,0),v(o,p)&&y(e.TEXTURE_2D)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s?r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error(`THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.`)),n.bindTexture(r,u.__webglTexture),P(r,c,p),s&&c.mipmaps&&c.mipmaps.length>0)for(let n=0;n<c.mipmaps.length;n++)I(l.__webglFramebuffer[n],t,c,e.COLOR_ATTACHMENT0,r,n);else I(l.__webglFramebuffer,t,c,e.COLOR_ATTACHMENT0,r,0);v(c,p)&&y(r),n.unbindTexture()}t.depthBuffer&&R(t)},this.updateRenderTargetMipmap=function(t){let i=g(t)||s,a=t.isWebGLMultipleRenderTargets===!0?t.texture:[t.texture];for(let o=0,s=a.length;o<s;o++){let s=a[o];if(v(s,i)){let i=t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,a=r.get(s).__webglTexture;n.bindTexture(i,a),y(i),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(s&&t.samples>0&&z(t)===!1){let i=t.isWebGLMultipleRenderTargets?t.texture:[t.texture],a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=[],u=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,d=r.get(t),f=t.isWebGLMultipleRenderTargets===!0;if(f)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,d.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,d.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,d.__webglFramebuffer);for(let n=0;n<i.length;n++){c.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&c.push(u);let p=d.__ignoreDepthValues!==void 0&&d.__ignoreDepthValues;if(p===!1&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),f&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,d.__webglColorRenderbuffer[n]),p===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[u]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[u])),f){let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,c)}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),f)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,d.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,d.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,d.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=R,this.setupFrameBufferTexture=I,this.useMultisampledRTT=z}function Vo(e,t,n){let r=n.isWebGL2;function i(n,i=``){let a,o=ct.getTransfer(i);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return r?e.HALF_FLOAT:(a=t.get(`OES_texture_half_float`),a===null?null:a.HALF_FLOAT_OES);if(n===1021)return e.ALPHA;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1035)return a=t.get(`EXT_sRGB`),a===null?null:a.SRGB_ALPHA_EXT;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(o===`srgb`){if(a=t.get(`WEBGL_compressed_texture_s3tc_srgb`),a!==null){if(n===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(a=t.get(`WEBGL_compressed_texture_s3tc`),a!==null){if(n===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(a=t.get(`WEBGL_compressed_texture_pvrtc`),a!==null){if(n===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196)return a=t.get(`WEBGL_compressed_texture_etc1`),a===null?null:a.COMPRESSED_RGB_ETC1_WEBGL;if(n===37492||n===37496){if(a=t.get(`WEBGL_compressed_texture_etc`),a!==null){if(n===37492)return o===`srgb`?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===37496)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(a=t.get(`WEBGL_compressed_texture_astc`),a!==null){if(n===37808)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(a=t.get(`EXT_texture_compression_bptc`),a!==null){if(n===36492)return o===`srgb`?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(a=t.get(`EXT_texture_compression_rgtc`),a!==null){if(n===36492)return a.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?r?e.UNSIGNED_INT_24_8:(a=t.get(`WEBGL_depth_texture`),a===null?null:a.UNSIGNED_INT_24_8_WEBGL):e[n]===void 0?null:e[n]}return{convert:i}}var Ho=class extends Fr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Uo=class extends Tn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Wo={type:`move`},Go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Uo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Uo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Uo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Uo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ko=class extends Be{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=t.getContextAttributes(),h=null,g=null,_=[],v=[],y=new G,b=null,x=new Fr;x.layers.enable(1),x.viewport=new vt;let S=new Fr;S.layers.enable(2),S.viewport=new vt;let C=[x,S],w=new Ho;w.layers.enable(1),w.layers.enable(2);let T=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=_[e];return t===void 0&&(t=new Go,_[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=_[e];return t===void 0&&(t=new Go,_[e]=t),t.getGripSpace()},this.getHand=function(e){let t=_[e];return t===void 0&&(t=new Go,_[e]=t),t.getHandSpace()};function D(e){let t=v.indexOf(e.inputSource);if(t===-1)return;let n=_[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function O(){r.removeEventListener(`select`,D),r.removeEventListener(`selectstart`,D),r.removeEventListener(`selectend`,D),r.removeEventListener(`squeeze`,D),r.removeEventListener(`squeezestart`,D),r.removeEventListener(`squeezeend`,D),r.removeEventListener(`end`,O),r.removeEventListener(`inputsourceschange`,k);for(let e=0;e<_.length;e++){let t=v[e];t!==null&&(v[e]=null,_[e].disconnect(t))}T=null,E=null,e.setRenderTarget(h),f=null,d=null,u=null,r=null,g=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(h=e.getRenderTarget(),r.addEventListener(`select`,D),r.addEventListener(`selectstart`,D),r.addEventListener(`selectend`,D),r.addEventListener(`squeeze`,D),r.addEventListener(`squeezestart`,D),r.addEventListener(`squeezeend`,D),r.addEventListener(`end`,O),r.addEventListener(`inputsourceschange`,k),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let n={antialias:r.renderState.layers!==void 0||m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new bt(f.framebufferWidth,f.framebufferHeight,{format:ge,type:de,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let n=null,a=null,o=null;m.depth&&(o=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=m.stencil?ve:_e,a=m.stencil?he:fe);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new bt(d.textureWidth,d.textureHeight,{format:ge,type:de,depthTexture:new Pi(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0});let c=e.properties.get(g);c.__ignoreDepthValues=d.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function k(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=v.indexOf(n);r>=0&&(v[r]=null,_[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=v.indexOf(n);if(r===-1){for(let e=0;e<_.length;e++)if(e>=v.length){v.push(n),r=e;break}else if(v[e]===null){v[e]=n,r=e;break}if(r===-1)break}let i=_[r];i&&i.connect(n)}}let A=new q,j=new q;function M(e,t,n){A.setFromMatrixPosition(t.matrixWorld),j.setFromMatrixPosition(n.matrixWorld);let r=A.distanceTo(j),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert();let g=o+m,_=s+m,v=f-h,y=p+(r-h),b=c*s/_*g,x=l*s/_*g;e.projectionMatrix.makePerspective(v,y,b,x,g,_),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;w.near=S.near=x.near=e.near,w.far=S.far=x.far=e.far,(T!==w.near||E!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),T=w.near,E=w.far);let t=e.parent,n=w.cameras;N(w,t);for(let e=0;e<n.length;e++)N(n[e],t);n.length===2?M(w,x,S):w.projectionMatrix.copy(x.projectionMatrix),P(e,w,t)};function P(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ue*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)};let ee=null;function F(t,r){if(l=r.getViewerPose(c||a),p=r,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(g,f.framebuffer),e.setRenderTarget(g));let n=!1;t.length!==w.cameras.length&&(w.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(f!==null)a=f.getViewport(i);else{let t=u.getViewSubImage(d,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(g,t.colorTexture,d.ignoreDepthValues?void 0:t.depthStencilTexture),e.setRenderTarget(g))}let o=C[r];o===void 0&&(o=new Fr,o.layers.enable(r),o.viewport=new vt,C[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(w.matrix.copy(o.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),n===!0&&w.cameras.push(o)}}for(let e=0;e<_.length;e++){let t=v[e],n=_[e];t!==null&&n!==void 0&&n.update(t,r,c||a)}ee&&ee(t,r),r.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:r}),p=null}let te=new Jr;te.setAnimationLoop(F),this.setAnimationLoop=function(e){ee=e},this.dispose=function(){}}};function qo(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,kr(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(r,i){r.opacity.value=i.opacity,i.color&&r.diffuse.value.copy(i.color),i.emissive&&r.emissive.value.copy(i.emissive).multiplyScalar(i.emissiveIntensity),i.map&&(r.map.value=i.map,n(i.map,r.mapTransform)),i.alphaMap&&(r.alphaMap.value=i.alphaMap,n(i.alphaMap,r.alphaMapTransform)),i.bumpMap&&(r.bumpMap.value=i.bumpMap,n(i.bumpMap,r.bumpMapTransform),r.bumpScale.value=i.bumpScale,i.side===1&&(r.bumpScale.value*=-1)),i.normalMap&&(r.normalMap.value=i.normalMap,n(i.normalMap,r.normalMapTransform),r.normalScale.value.copy(i.normalScale),i.side===1&&r.normalScale.value.negate()),i.displacementMap&&(r.displacementMap.value=i.displacementMap,n(i.displacementMap,r.displacementMapTransform),r.displacementScale.value=i.displacementScale,r.displacementBias.value=i.displacementBias),i.emissiveMap&&(r.emissiveMap.value=i.emissiveMap,n(i.emissiveMap,r.emissiveMapTransform)),i.specularMap&&(r.specularMap.value=i.specularMap,n(i.specularMap,r.specularMapTransform)),i.alphaTest>0&&(r.alphaTest.value=i.alphaTest);let a=t.get(i).envMap;if(a&&(r.envMap.value=a,r.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=i.reflectivity,r.ior.value=i.ior,r.refractionRatio.value=i.refractionRatio),i.lightMap){r.lightMap.value=i.lightMap;let t=e._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=i.lightMapIntensity*t,n(i.lightMap,r.lightMapTransform)}i.aoMap&&(r.aoMap.value=i.aoMap,r.aoMapIntensity.value=i.aoMapIntensity,n(i.aoMap,r.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,r){e.metalness.value=r.metalness,r.metalnessMap&&(e.metalnessMap.value=r.metalnessMap,n(r.metalnessMap,e.metalnessMapTransform)),e.roughness.value=r.roughness,r.roughnessMap&&(e.roughnessMap.value=r.roughnessMap,n(r.roughnessMap,e.roughnessMapTransform)),t.get(r).envMap&&(e.envMapIntensity.value=r.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Jo(e,t,n,r){let i={},a={},o=[],s=n.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=h(i[e]),a=n%16;a!==0&&16-a<r.boundary&&(n+=16-a),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var Yo=class{constructor(e={}){let{canvas:t=tt(),context:n=null,depth:r=!0,stencil:i=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;d=n===null?a:n.getContextAttributes().alpha;let f=new Uint32Array(4),p=new Int32Array(4),m=null,h=null,g=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this._useLegacyLights=!1,this.toneMapping=0,this.toneMappingExposure=1;let v=this,y=!1,b=0,x=0,S=null,C=-1,w=null,T=new vt,E=new vt,D=null,O=new J(0),k=0,A=t.width,j=t.height,M=1,N=null,P=null,ee=new vt(0,0,A,j),F=new vt(0,0,A,j),te=!1,I=new qr,L=!1,ne=!1,R=null,re=new $t,z=new G,ie=new q,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function oe(){return S===null?M:1}let B=n;function se(e,n){for(let r=0;r<e.length;r++){let i=e[r],a=t.getContext(i,n);if(a!==null)return a}return null}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r160`),t.addEventListener(`webglcontextlost`,Fe,!1),t.addEventListener(`webglcontextrestored`,Ie,!1),t.addEventListener(`webglcontextcreationerror`,Le,!1),B===null){let t=[`webgl2`,`webgl`,`experimental-webgl`];if(v.isWebGL1Renderer===!0&&t.shift(),B=se(t,e),B===null)throw se(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}typeof WebGLRenderingContext<`u`&&B instanceof WebGLRenderingContext&&console.warn(`THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163.`),B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let V,H,U,ce,W,le,fe,pe,he,ge,_e,ve,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,je,Me;function Ne(){V=new Ei(B),H=new ni(B,V,e),V.init(H),Oe=new Vo(B,V,H),U=new zo(B,V,H),ce=new ki(B),W=new So,le=new Bo(B,V,U,W,H,Oe,ce),fe=new ii(v),pe=new Ti(v),he=new Yr(B,H),je=new ei(B,V,he,H),ge=new Di(B,he,ce,je),_e=new Ni(B,ge,he,ce),Te=new Mi(B,H,le),Se=new ri(W),ve=new xo(v,fe,pe,V,H,je,Se),ye=new qo(v,W),be=new Eo,xe=new No(V,H),we=new $r(v,fe,pe,U,_e,d,s),Ce=new Ro(v,_e,H),Me=new Jo(B,ce,H,U),Ee=new ti(B,V,ce,H),De=new Oi(B,V,ce,H),ce.programs=ve.programs,v.capabilities=H,v.extensions=V,v.properties=W,v.renderLists=be,v.shadowMap=Ce,v.state=U,v.info=ce}Ne();let Pe=new Ko(v,B);this.xr=Pe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=V.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=V.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return M},this.setPixelRatio=function(e){e!==void 0&&(M=e,this.setSize(A,j,!1))},this.getSize=function(e){return e.set(A,j)},this.setSize=function(e,n,r=!0){Pe.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(A=e,j=n,t.width=Math.floor(e*M),t.height=Math.floor(n*M),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(A*M,j*M).floor()},this.setDrawingBufferSize=function(e,n,r){A=e,j=n,M=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(T)},this.getViewport=function(e){return e.copy(ee)},this.setViewport=function(e,t,n,r){e.isVector4?ee.set(e.x,e.y,e.z,e.w):ee.set(e,t,n,r),U.viewport(T.copy(ee).multiplyScalar(M).floor())},this.getScissor=function(e){return e.copy(F)},this.setScissor=function(e,t,n,r){e.isVector4?F.set(e.x,e.y,e.z,e.w):F.set(e,t,n,r),U.scissor(E.copy(F).multiplyScalar(M).floor())},this.getScissorTest=function(){return te},this.setScissorTest=function(e){U.setScissorTest(te=e)},this.setOpaqueSort=function(e){N=e},this.setTransparentSort=function(e){P=e},this.getClearColor=function(e){return e.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor.apply(we,arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha.apply(we,arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(S!==null){let t=S.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=S.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=we.getClearColor(),r=we.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(f[0]=i,f[1]=a,f[2]=o,f[3]=r,B.clearBufferuiv(B.COLOR,0,f)):(p[0]=i,p[1]=a,p[2]=o,p[3]=r,B.clearBufferiv(B.COLOR,0,p))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Fe,!1),t.removeEventListener(`webglcontextrestored`,Ie,!1),t.removeEventListener(`webglcontextcreationerror`,Le,!1),be.dispose(),xe.dispose(),W.dispose(),fe.dispose(),pe.dispose(),_e.dispose(),je.dispose(),Me.dispose(),ve.dispose(),Pe.dispose(),Pe.removeEventListener(`sessionstart`,We),Pe.removeEventListener(`sessionend`,Ge),R&&=(R.dispose(),null),Ke.stop()};function Fe(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),y=!0}function Ie(){console.log(`THREE.WebGLRenderer: Context Restored.`),y=!1;let e=ce.autoReset,t=Ce.enabled,n=Ce.autoUpdate,r=Ce.needsUpdate,i=Ce.type;Ne(),ce.autoReset=e,Ce.enabled=t,Ce.autoUpdate=n,Ce.needsUpdate=r,Ce.type=i}function Le(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Re(e){let t=e.target;t.removeEventListener(`dispose`,Re),ze(t)}function ze(e){Be(e),W.remove(e)}function Be(e){let t=W.get(e).programs;t!==void 0&&(t.forEach(function(e){ve.releaseProgram(e)}),e.isShaderMaterial&&ve.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ae);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=nt(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ge.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;je.setup(i,r,s,n,c);let h,g=Ee;if(c!==null&&(h=he.get(c),g=De,g.setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*oe()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*oe()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh)g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ve(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Qe(e,t,n),e.side=0,e.needsUpdate=!0,Qe(e,t,n),e.side=2):Qe(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),h=xe.get(n),h.init(),_.push(h),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(h.pushLight(e),e.castShadow&&h.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(h.pushLight(e),e.castShadow&&h.pushShadow(e))}),h.setupLights(v._useLegacyLights);let r=new Set;return e.traverse(function(e){let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Ve(a,n,e),r.add(a)}else Ve(t,n,e),r.add(t)}}),_.pop(),h=null,r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){W.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}V.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let He=null;function Ue(e){He&&He(e)}function We(){Ke.stop()}function Ge(){Ke.start()}let Ke=new Jr;Ke.setAnimationLoop(Ue),typeof self<`u`&&Ke.setContext(self),this.setAnimationLoop=function(e){He=e,Pe.setAnimationLoop(e),e===null?Ke.stop():Ke.start()},Pe.addEventListener(`sessionstart`,We),Pe.addEventListener(`sessionend`,Ge),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(y===!0)return;e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(t),t=Pe.getCamera()),e.isScene===!0&&e.onBeforeRender(v,e,t,S),h=xe.get(e,_.length),h.init(),_.push(h),re.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),I.setFromProjectionMatrix(re),ne=this.localClippingEnabled,L=Se.init(this.clippingPlanes,ne),m=be.get(e,g.length),m.init(),g.push(m),qe(e,t,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(N,P),this.info.render.frame++,L===!0&&Se.beginShadows();let n=h.state.shadowsArray;if(Ce.render(n,e,t),L===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset(),we.render(m,e),h.setupLights(v._useLegacyLights),t.isArrayCamera){let n=t.cameras;for(let t=0,r=n.length;t<r;t++){let r=n[t];Je(m,e,r,r.viewport)}}else Je(m,e,t);S!==null&&(le.updateMultisampleRenderTarget(S),le.updateRenderTargetMipmap(S)),e.isScene===!0&&e.onAfterRender(v,e,t),je.resetDefaultState(),C=-1,w=null,_.pop(),h=_.length>0?_[_.length-1]:null,g.pop(),m=g.length>0?g[g.length-1]:null};function qe(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)h.pushLight(e),e.castShadow&&h.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||I.intersectsSprite(e)){r&&ie.setFromMatrixPosition(e.matrixWorld).applyMatrix4(re);let t=_e.update(e),i=e.material;i.visible&&m.push(e,t,i,n,ie.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||I.intersectsObject(e))){let t=_e.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),ie.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ie.copy(e.boundingSphere.center)),ie.applyMatrix4(e.matrixWorld).applyMatrix4(re)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&m.push(e,t,s,n,ie.z,o)}}else i.visible&&m.push(e,t,i,n,ie.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)qe(i[e],t,n,r)}function Je(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;h.setupLightsView(n),L===!0&&Se.setGlobalState(v.clippingPlanes,n),a.length>0&&Xe(i,a,t,n),r&&U.viewport(T.copy(r)),i.length>0&&Ze(i,t,n),a.length>0&&Ze(a,t,n),o.length>0&&Ze(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function Xe(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;let i=H.isWebGL2;R===null&&(R=new bt(1,1,{generateMipmaps:!0,type:V.has(`EXT_color_buffer_half_float`)?me:de,minFilter:ue,samples:i?4:0})),v.getDrawingBufferSize(z),i?R.setSize(z.x,z.y):R.setSize(Ye(z.x),Ye(z.y));let a=v.getRenderTarget();v.setRenderTarget(R),v.getClearColor(O),k=v.getClearAlpha(),k<1&&v.setClearColor(0xffffff,.5),v.clear();let o=v.toneMapping;v.toneMapping=0,Ze(e,n,r),le.updateMultisampleRenderTarget(R),le.updateRenderTargetMipmap(R);let s=!1;for(let e=0,i=t.length;e<i;e++){let i=t[e],a=i.object,o=i.geometry,c=i.material,l=i.group;if(c.side===2&&a.layers.test(r.layers)){let e=c.side;c.side=1,c.needsUpdate=!0,K(a,n,r,o,c,l),c.side=e,c.needsUpdate=!0,s=!0}}s===!0&&(le.updateMultisampleRenderTarget(R),le.updateRenderTargetMipmap(R)),v.setRenderTarget(a),v.setClearColor(O,k),v.toneMapping=o}function Ze(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=r===null?a.material:r,l=a.group;o.layers.test(n.layers)&&K(o,t,n,s,c,l)}}function K(e,t,n,r,i,a){e.onBeforeRender(v,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(v,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,v.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,v.renderBufferDirect(n,t,r,i,e,a),i.side=2):v.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(v,t,n,r,i,a)}function Qe(e,t,n){t.isScene!==!0&&(t=ae);let r=W.get(e),i=h.state.lights,a=h.state.shadowsArray,o=i.state.version,s=ve.getParameters(e,i.state,a,t,n),c=ve.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?pe:fe).get(e.envMap||r.environment),l===void 0&&(e.addEventListener(`dispose`,Re),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return et(e,s),u}else s.uniforms=ve.getUniforms(e),e.onBuild(n,s,v),e.onBeforeCompile(s,v),u=ve.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Se.uniform),et(e,s),r.needsLights=it(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function $e(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Va.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function et(e,t){let n=W.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nt(e,t,n,r,i){t.isScene!==!0&&(t=ae),le.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Ae,c=(r.isMeshStandardMaterial?pe:fe).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(m=v.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,y=W.get(r),b=h.state.lights;if(L===!0&&(ne===!0||e!==w)){let t=e===w&&r.id===C;Se.setState(r,e,t)}let x=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version?x=!0:y.outputColorSpace===s?i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null?x=!0:y.envMap===c?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==Se.numPlanes||y.numIntersection!==Se.numIntersection)?x=!0:y.vertexAlphas===l&&y.vertexTangents===u&&y.morphTargets===d&&y.morphNormals===f&&y.morphColors===p&&y.toneMapping===m?H.isWebGL2===!0&&y.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,y.__version=r.version);let T=y.currentProgram;x===!0&&(T=Qe(r,t,i));let E=!1,D=!1,O=!1,k=T.getUniforms(),A=y.uniforms;if(U.useProgram(T.program)&&(E=!0,D=!0,O=!0),r.id!==C&&(C=r.id,D=!0),E||w!==e){k.setValue(B,`projectionMatrix`,e.projectionMatrix),k.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(B,ie.setFromMatrixPosition(e.matrixWorld)),H.logarithmicDepthBuffer&&k.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),w!==e&&(w=e,D=!0,O=!0)}if(i.isSkinnedMesh){k.setOptional(B,i,`bindMatrix`),k.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(H.floatVertexTextures?(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(B,`boneTexture`,e.boneTexture,le)):console.warn(`THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required.`))}i.isBatchedMesh&&(k.setOptional(B,i,`batchingTexture`),k.setValue(B,`batchingTexture`,i._matricesTexture,le));let N=n.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0&&H.isWebGL2===!0)&&Te.update(i,n,T),(D||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,k.setValue(B,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),D&&(k.setValue(B,`toneMappingExposure`,v.toneMappingExposure),y.needsLights&&rt(A,O),a&&r.fog===!0&&ye.refreshFogUniforms(A,a),ye.refreshMaterialUniforms(A,r,M,j,R),Va.upload(B,$e(y),A,le)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Va.upload(B,$e(y),A,le),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(B,`center`,i.center),k.setValue(B,`modelViewMatrix`,i.modelViewMatrix),k.setValue(B,`normalMatrix`,i.normalMatrix),k.setValue(B,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++)if(H.isWebGL2){let n=e[t];Me.update(n,T),Me.bind(n,T)}else console.warn(`THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.`)}return T}function rt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function it(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(e,t,n){W.get(e.texture).__webglTexture=t,W.get(e.depthTexture).__webglTexture=n;let r=W.get(e);r.__hasExternalTextures=!0,r.__hasExternalTextures&&(r.__autoAllocateDepthBuffer=n===void 0,r.__autoAllocateDepthBuffer||V.has(`WEBGL_multisampled_render_to_texture`)===!0&&(console.warn(`THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided`),r.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(e,t){let n=W.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){S=e,b=t,x=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=W.get(e);s.__useDefaultFramebuffer===void 0?s.__webglFramebuffer===void 0?le.setupRenderTarget(e):s.__hasExternalTextures&&le.rebindTextures(e,W.get(e.texture).__webglTexture,W.get(e.depthTexture).__webglTexture):(U.bindFramebuffer(B.FRAMEBUFFER,null),r=!1);let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=W.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=H.isWebGL2&&e.samples>0&&le.useMultisampledRTT(e)===!1?W.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,T.copy(e.viewport),E.copy(e.scissor),D=e.scissorTest}else T.copy(ee).multiplyScalar(M).floor(),E.copy(F).multiplyScalar(M).floor(),D=te;if(U.bindFramebuffer(B.FRAMEBUFFER,i)&&H.drawBuffers&&r&&U.drawBuffers(e,i),U.viewport(T),U.scissor(E),U.setScissorTest(D),a){let r=W.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=W.get(e.texture),i=t||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,n||0,i)}C=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let s=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){U.bindFramebuffer(B.FRAMEBUFFER,s);try{let o=e.texture,s=o.format,c=o.type;if(s!==1023&&Oe.convert(s)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}let l=c===1016&&(V.has(`EXT_color_buffer_half_float`)||H.isWebGL2&&V.has(`EXT_color_buffer_float`));if(c!==1009&&Oe.convert(c)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE)&&!(c===1015&&(H.isWebGL2||V.has(`OES_texture_float`)||V.has(`WEBGL_color_buffer_float`)))&&!l){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,Oe.convert(s),Oe.convert(c),a)}finally{let e=S===null?null:W.get(S).__webglFramebuffer;U.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.copyFramebufferToTexture=function(e,t,n=0){let r=2**-n,i=Math.floor(t.image.width*r),a=Math.floor(t.image.height*r);le.setTexture2D(t,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,e.x,e.y,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n,r=0){let i=t.image.width,a=t.image.height,o=Oe.convert(n.format),s=Oe.convert(n.type);le.setTexture2D(n,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,n.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,n.unpackAlignment),t.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,r,e.x,e.y,i,a,o,s,t.image.data):t.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,r,e.x,e.y,t.mipmaps[0].width,t.mipmaps[0].height,o,t.mipmaps[0].data):B.texSubImage2D(B.TEXTURE_2D,r,e.x,e.y,o,s,t.image),r===0&&n.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),U.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n,r,i=0){if(v.isWebGL1Renderer){console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.`);return}let a=e.max.x-e.min.x+1,o=e.max.y-e.min.y+1,s=e.max.z-e.min.z+1,c=Oe.convert(r.format),l=Oe.convert(r.type),u;if(r.isData3DTexture)le.setTexture3D(r,0),u=B.TEXTURE_3D;else if(r.isDataArrayTexture||r.isCompressedArrayTexture)le.setTexture2DArray(r,0),u=B.TEXTURE_2D_ARRAY;else{console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.`);return}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,r.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,r.unpackAlignment);let d=B.getParameter(B.UNPACK_ROW_LENGTH),f=B.getParameter(B.UNPACK_IMAGE_HEIGHT),p=B.getParameter(B.UNPACK_SKIP_PIXELS),m=B.getParameter(B.UNPACK_SKIP_ROWS),h=B.getParameter(B.UNPACK_SKIP_IMAGES),g=n.isCompressedTexture?n.mipmaps[i]:n.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,g.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,g.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,e.min.x),B.pixelStorei(B.UNPACK_SKIP_ROWS,e.min.y),B.pixelStorei(B.UNPACK_SKIP_IMAGES,e.min.z),n.isDataTexture||n.isData3DTexture?B.texSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,l,g.data):n.isCompressedArrayTexture?(console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture.`),B.compressedTexSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,g.data)):B.texSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,l,g),B.pixelStorei(B.UNPACK_ROW_LENGTH,d),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,f),B.pixelStorei(B.UNPACK_SKIP_PIXELS,p),B.pixelStorei(B.UNPACK_SKIP_ROWS,m),B.pixelStorei(B.UNPACK_SKIP_IMAGES,h),i===0&&r.generateMipmaps&&B.generateMipmap(u),U.unbindTexture()},this.initTexture=function(e){e.isCubeTexture?le.setTextureCube(e,0):e.isData3DTexture?le.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?le.setTexture2DArray(e,0):le.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){b=0,x=0,S=null,U.reset(),je.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ze}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===`display-p3`?`display-p3`:`srgb`,t.unpackColorSpace=ct.workingColorSpace===`display-p3-linear`?`display-p3`:`srgb`}get outputEncoding(){return console.warn(`THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead.`),this.outputColorSpace===`srgb`?Ee:Te}set outputEncoding(e){console.warn(`THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead.`),this.outputColorSpace=e===3001?ke:Ae}get useLegacyLights(){return console.warn(`THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733.`),this._useLegacyLights}set useLegacyLights(e){console.warn(`THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733.`),this._useLegacyLights=e}},Xo=class extends Yo{};Xo.prototype.isWebGL1Renderer=!0;var Zo=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new J(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Qo=class extends Tn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},$o=class extends Jn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},es=new $t,ts=new $t,ns=[],rs=new Et,is=new $t,as=new Y,os=new Wt,ss=class extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $o(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,is)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Et),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),rs.copy(e.boundingBox).applyMatrix4(es),this.boundingBox.union(rs)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),os.copy(e.boundingSphere).applyMatrix4(es),this.boundingSphere.union(os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(as.geometry=this.geometry,as.material=this.material,as.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(n),e.ray.intersectsSphere(os)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,es),ts.multiplyMatrices(n,es),as.matrixWorld=ts,as.raycast(e,ns);for(let e=0,n=ns.length;e<n;e++){let n=ns[e];n.instanceId=i,n.object=this,t.push(n)}ns.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $o(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`})}},cs=class extends _t{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ls=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200}getPoint(){return console.warn(`THREE.Curve: .getPoint() not implemented.`),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new G:new q);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new q,r=[],i=[],a=[],o=new q,s=new $t;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new q)}i[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Ge(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Ge(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},us=class extends ls{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t){let n=t||new G,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ds=class extends us{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function fs(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ps=new q,ms=new fs,hs=new fs,gs=new fs,_s=class extends ls{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ps.subVectors(r[0],r[1]).add(r[0]),c=ps);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ps.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ps),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ms.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),hs.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),gs.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ms.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),hs.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),gs.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ms.calc(s),hs.calc(s),gs.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vs(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ys(e,t){let n=1-e;return n*n*t}function bs(e,t){return 2*(1-e)*e*t}function xs(e,t){return e*e*t}function Ss(e,t,n,r){return ys(e,t)+bs(e,n)+xs(e,r)}function Cs(e,t){let n=1-e;return n*n*n*t}function ws(e,t){let n=1-e;return 3*n*n*e*t}function Ts(e,t){return 3*(1-e)*e*e*t}function Es(e,t){return e*e*e*t}function Ds(e,t,n,r,i){return Cs(e,t)+ws(e,n)+Ts(e,r)+Es(e,i)}var Os=class extends ls{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ds(e,r.x,i.x,a.x,o.x),Ds(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ks=class extends ls{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ds(e,r.x,i.x,a.x,o.x),Ds(e,r.y,i.y,a.y,o.y),Ds(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},As=class extends ls{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},js=class extends ls{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ms=class extends ls{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ss(e,r.x,i.x,a.x),Ss(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ns=class extends ls{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ss(e,r.x,i.x,a.x),Ss(e,r.y,i.y,a.y),Ss(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ps=class extends ls{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(vs(o,s.x,c.x,l.x,u.x),vs(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}},Fs=Object.freeze({__proto__:null,ArcCurve:ds,CatmullRomCurve3:_s,CubicBezierCurve:Os,CubicBezierCurve3:ks,EllipseCurve:us,LineCurve:As,LineCurve3:js,QuadraticBezierCurve:Ms,QuadraticBezierCurve3:Ns,SplineCurve:Ps}),Is=class extends ls{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Fs[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Fs[n.type]().fromJSON(n))}return this}},Ls=class extends Is{constructor(e){super(),this.type=`Path`,this.currentPoint=new G,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new As(this.currentPoint.clone(),new G(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Ms(this.currentPoint.clone(),new G(e,t),new G(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Os(this.currentPoint.clone(),new G(e,t),new G(n,r),new G(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ps([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new us(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Rs=class e extends ar{constructor(e=[new G(0,-.5),new G(.5,0),new G(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ge(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new q,d=new G,f=new q,p=new q,m=new q,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Zn(a,3)),this.setAttribute(`uv`,new Zn(o,2)),this.setAttribute(`normal`,new Zn(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},zs=class e extends Rs{constructor(e=1,t=1,n=4,r=8){let i=new Ls;i.absarc(0,-t/2,e,Math.PI*1.5,0),i.absarc(0,t/2,e,0,Math.PI*.5),super(i.getPoints(n),r),this.type=`CapsuleGeometry`,this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(t){return new e(t.radius,t.length,t.capSegments,t.radialSegments)}},Bs=class e extends ar{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new q,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Zn(a,3)),this.setAttribute(`normal`,new Zn(o,3)),this.setAttribute(`uv`,new Zn(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Vs=class e extends ar{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Zn(u,3)),this.setAttribute(`normal`,new Zn(d,3)),this.setAttribute(`uv`,new Zn(f,2));function _(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=m[t][e],r=m[t+1][e],i=m[t+1][e+1],a=m[t][e+1];l.push(n,r,a),l.push(r,i,a),v+=6}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new G,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Hs=class e extends Vs{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Us=class e extends ar{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Zn(i,3)),this.setAttribute(`normal`,new Zn(i.slice(),3)),this.setAttribute(`uv`,new Zn(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new q,r=new q,i=new q;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new q;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new q;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new q,t=new q,n=new q,r=new q,o=new G,s=new G,c=new G;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},Ws=class extends Ls{constructor(e){super(e),this.uuid=We(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Ls().fromJSON(n))}return this}},Gs={triangulate:function(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Ks(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l,u,d,f,p;if(r&&(a=$s(e,t,a,n)),e.length>80*n){s=l=e[0],c=u=e[1];for(let t=n;t<i;t+=n)d=e[t],f=e[t+1],d<s&&(s=d),f<c&&(c=f),d>l&&(l=d),f>u&&(u=f);p=Math.max(l-s,u-c),p=p===0?0:32767/p}return Js(a,o,n,s,c,p,0),o}};function Ks(e,t,n,r,i){let a,o;if(i===Sc(e,t,n,r)>0)for(a=t;a<n;a+=r)o=yc(a,e[a],e[a+1],o);else for(a=n-r;a>=t;a-=r)o=yc(a,e[a],e[a+1],o);return o&&dc(o,o.next)&&(bc(o),o=o.next),o}function qs(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(dc(n,n.next)||uc(n.prev,n,n.next)===0)){if(bc(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Js(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ic(e,r,i,a);let s=e,c,l;for(;e.prev!==e.next;)if(c=e.prev,l=e.next,a?Xs(e,r,i,a):Ys(e))t.push(c.i/n|0),t.push(e.i/n|0),t.push(l.i/n|0),bc(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Zs(qs(e),t,n),Js(e,t,n,r,i,a,2)):o===2&&Qs(e,t,n,r,i,a):Js(qs(e),t,n,r,i,a,1);break}}function Ys(e){let t=e.prev,n=e,r=e.next;if(uc(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=i<a?i<o?i:o:a<o?a:o,d=s<c?s<l?s:l:c<l?c:l,f=i>a?i>o?i:o:a>o?a:o,p=s>c?s>l?s:l:c>l?c:l,m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&cc(i,s,a,c,o,l,m.x,m.y)&&uc(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Xs(e,t,n,r){let i=e.prev,a=e,o=e.next;if(uc(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=s<c?s<l?s:l:c<l?c:l,m=u<d?u<f?u:f:d<f?d:f,h=s>c?s>l?s:l:c>l?c:l,g=u>d?u>f?u:f:d>f?d:f,_=oc(p,m,t,n,r),v=oc(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&cc(s,u,c,d,l,f,y.x,y.y)&&uc(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&cc(s,u,c,d,l,f,b.x,b.y)&&uc(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&cc(s,u,c,d,l,f,y.x,y.y)&&uc(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&cc(s,u,c,d,l,f,b.x,b.y)&&uc(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Zs(e,t,n){let r=e;do{let i=r.prev,a=r.next.next;!dc(i,a)&&fc(i,r,r.next,a)&&gc(i,a)&&gc(a,i)&&(t.push(i.i/n|0),t.push(r.i/n|0),t.push(a.i/n|0),bc(r),bc(r.next),r=e=a),r=r.next}while(r!==e);return qs(r)}function Qs(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&lc(o,e)){let s=vc(o,e);o=qs(o,o.next),s=qs(s,s.next),Js(o,t,n,r,i,a,0),Js(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function $s(e,t,n,r){let i=[],a,o,s,c,l;for(a=0,o=t.length;a<o;a++)s=t[a]*r,c=a<o-1?t[a+1]*r:e.length,l=Ks(e,s,c,r,!1),l===l.next&&(l.steiner=!0),i.push(sc(l));for(i.sort(ec),a=0;a<i.length;a++)n=tc(i[a],n);return n}function ec(e,t){return e.x-t.x}function tc(e,t){let n=nc(e,t);if(!n)return t;let r=vc(n,e);return qs(r,r.next),qs(n,n.next)}function nc(e,t){let n=t,r=-1/0,i,a=e.x,o=e.y;do{if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){let e=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=a&&e>r&&(r=e,i=n.x<n.next.x?n:n.next,e===a))return i}n=n.next}while(n!==t);if(!i)return null;let s=i,c=i.x,l=i.y,u=1/0,d;n=i;do a>=n.x&&n.x>=c&&a!==n.x&&cc(o<l?a:r,o,c,l,o<l?r:a,o,n.x,n.y)&&(d=Math.abs(o-n.y)/(a-n.x),gc(n,e)&&(d<u||d===u&&(n.x>i.x||n.x===i.x&&rc(i,n)))&&(i=n,u=d)),n=n.next;while(n!==s);return i}function rc(e,t){return uc(e.prev,e,t.prev)<0&&uc(t.next,e,e.next)<0}function ic(e,t,n,r){let i=e;do i.z===0&&(i.z=oc(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,ac(i)}function ac(e){let t,n,r,i,a,o,s,c,l=1;do{for(n=e,e=null,a=null,o=0;n;){for(o++,r=n,s=0,t=0;t<l&&(s++,r=r.nextZ,r);t++);for(c=l;s>0||c>0&&r;)s!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,s--):(i=r,r=r.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;n=r}a.nextZ=null,l*=2}while(o>1);return e}function oc(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function sc(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function cc(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function lc(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!hc(e,t)&&(gc(e,t)&&gc(t,e)&&_c(e,t)&&(uc(e.prev,e,t.prev)||uc(e,t.prev,t))||dc(e,t)&&uc(e.prev,e,e.next)>0&&uc(t.prev,t,t.next)>0)}function uc(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function dc(e,t){return e.x===t.x&&e.y===t.y}function fc(e,t,n,r){let i=mc(uc(e,t,n)),a=mc(uc(e,t,r)),o=mc(uc(n,r,e)),s=mc(uc(n,r,t));return!!(i!==a&&o!==s||i===0&&pc(e,n,t)||a===0&&pc(e,r,t)||o===0&&pc(n,e,r)||s===0&&pc(n,t,r))}function pc(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function mc(e){return e>0?1:e<0?-1:0}function hc(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&fc(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function gc(e,t){return uc(e.prev,e,e.next)<0?uc(e,t,e.next)>=0&&uc(e,e.prev,t)>=0:uc(e,t,e.prev)<0||uc(e,e.next,t)<0}function _c(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function vc(e,t){let n=new xc(e.i,e.x,e.y),r=new xc(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function yc(e,t,n,r){let i=new xc(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function bc(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function xc(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sc(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Cc=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];wc(e),Tc(n,e);let a=e.length;t.forEach(wc);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Tc(n,t[e]);let o=Gs.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function wc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Tc(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Ec=class e extends ar{constructor(e=new Ws([new G(.5,.5),new G(-.5,.5),new G(-.5,-.5),new G(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Zn(r,3)),this.setAttribute(`uv`,new Zn(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Dc:t.UVGenerator,g,_=!1,v,y,b,x;m&&(g=m.getSpacedPoints(s),_=!0,l=!1,v=m.computeFrenetFrames(s,!1),y=new q,b=new q,x=new q),l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Cc.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Cc.isClockWise(t)&&(w[e]=t.reverse())}}let T=Cc.triangulateShape(C,w),E=C;for(let e=0,t=w.length;e<t;e++){let t=w[e];C=C.concat(t)}function D(e,t,n){return t||console.error(`THREE.ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let O=C.length,k=T.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new G(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new G(r/a,i/a)}let j=[];for(let e=0,t=E.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(E[e],E[n],E[r]);let M=[],N,P=j.concat();for(let e=0,t=w.length;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}for(let e=0;e<p;e++){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=D(E[e],j[e],r);L(t.x,t.y,-n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=D(t[e],N[e],r);L(i.x,i.y,-n)}}}let ee=d+f;for(let e=0;e<O;e++){let t=l?D(C[e],P[e],ee):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),L(x.x,x.y,x.z)):L(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<O;t++){let n=l?D(C[t],P[t],ee):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),L(x.x,x.y,x.z)):L(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=D(E[e],j[e],r);L(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=D(t[e],N[e],r);_?L(i.x,i.y+g[s-1].y,g[s-1].x+n):L(i.x,i.y,c+n)}}}F(),te();function F(){let e=r.length/3;if(l){let e=0,t=O*e;for(let e=0;e<k;e++){let n=T[e];ne(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=O*e;for(let e=0;e<k;e++){let n=T[e];ne(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<k;e++){let t=T[e];ne(t[2],t[1],t[0])}for(let e=0;e<k;e++){let t=T[e];ne(t[0]+O*s,t[1]+O*s,t[2]+O*s)}}n.addGroup(e,r.length/3-e,0)}function te(){let e=r.length/3,t=0;I(E,t),t+=E.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];I(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function I(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=O*e,a=O*(e+1);R(t+r+n,t+i+n,t+i+a,t+r+a)}}}function L(e,t,n){a.push(e),a.push(t),a.push(n)}function ne(e,t,i){re(e),re(t),re(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);z(o[0]),z(o[1]),z(o[2])}function R(e,t,i,a){re(e),re(t),re(a),re(t),re(i),re(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);z(s[0]),z(s[1]),z(s[3]),z(s[1]),z(s[2]),z(s[3])}function re(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function z(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Oc(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Fs[i.type]().fromJSON(i)),new e(r,t.options)}},Dc={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new G(a,o),new G(s,c),new G(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new G(o,1-c),new G(l,1-d),new G(f,1-m),new G(h,1-_)]:[new G(s,1-c),new G(u,1-d),new G(p,1-m),new G(g,1-_)]}};function Oc(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var kc=class e extends Us{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ac=class e extends ar{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new q,p=new G;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Zn(s,3)),this.setAttribute(`normal`,new Zn(c,3)),this.setAttribute(`uv`,new Zn(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},jc=class e extends ar{constructor(e=new Ws([new G(0,.5),new G(-.5,-.5),new G(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Zn(r,3)),this.setAttribute(`normal`,new Zn(i,3)),this.setAttribute(`uv`,new Zn(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Cc.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Cc.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Cc.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Mc(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Mc(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Nc=class e extends ar{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Zn(p,3)),this.setAttribute(`normal`,new Zn(m,3)),this.setAttribute(`uv`,new Zn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Pc=class e extends ar{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new q,u=new q,d=new q;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new Zn(o,3)),this.setAttribute(`normal`,new Zn(s,3)),this.setAttribute(`uv`,new Zn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Q=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:``},this.type=`MeshStandardMaterial`,this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fc=class extends Q{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new G(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new J(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ic(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Lc(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Rc=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},zc=class extends Rc{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Se,endingEnd:Se}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ce:i=e,o=2*t-n;break;case we:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ce:a=e,s=2*n-t;break;case we:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Bc=class extends Rc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Vc=class extends Rc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Hc=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ic(t,this.TimeBufferType),this.values=Ic(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ic(e.times,Array),values:Ic(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ye:t=this.InterpolantFactoryMethodDiscrete;break;case be:t=this.InterpolantFactoryMethodLinear;break;case xe:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ye;case this.InterpolantFactoryMethodLinear:return be;case this.InterpolantFactoryMethodSmooth:return xe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Lc(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===xe,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Hc.prototype.TimeBufferType=Float32Array,Hc.prototype.ValueBufferType=Float32Array,Hc.prototype.DefaultInterpolation=be;var Uc=class extends Hc{};Uc.prototype.ValueTypeName=`bool`,Uc.prototype.ValueBufferType=Array,Uc.prototype.DefaultInterpolation=ye,Uc.prototype.InterpolantFactoryMethodLinear=void 0,Uc.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends Hc{};Wc.prototype.ValueTypeName=`color`;var Gc=class extends Hc{};Gc.prototype.ValueTypeName=`number`;var Kc=class extends Rc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ct.slerpFlat(i,0,a,c-o,a,c,s);return i}},qc=class extends Hc{InterpolantFactoryMethodLinear(e){return new Kc(this.times,this.values,this.getValueSize(),e)}};qc.prototype.ValueTypeName=`quaternion`,qc.prototype.DefaultInterpolation=be,qc.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends Hc{};Jc.prototype.ValueTypeName=`string`,Jc.prototype.ValueBufferType=Array,Jc.prototype.DefaultInterpolation=ye,Jc.prototype.InterpolantFactoryMethodLinear=void 0,Jc.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends Hc{};Yc.prototype.ValueTypeName=`vector`;var Xc=class extends Tn{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Zc=class extends Xc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Qc=new $t,$c=new q,el=new q,tl=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;$c.setFromMatrixPosition(e.matrixWorld),t.position.copy($c),el.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(el),t.updateMatrixWorld(),Qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nl=new $t,rl=new q,il=new q,al=class extends tl{constructor(){super(new Fr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new G(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),rl.setFromMatrixPosition(e.matrixWorld),n.position.copy(rl),il.copy(n.position),il.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(il),n.updateMatrixWorld(),r.makeTranslation(-rl.x,-rl.y,-rl.z),nl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nl)}},ol=class extends Xc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new al}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},sl=class extends tl{constructor(){super(new ai(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cl=class extends Xc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new sl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ll=`\\[\\]\\.:\\/`,ul=RegExp(`[\\[\\]\\.:\\/]`,`g`),dl=`[^\\[\\]\\.:\\/]`,fl=`[^`+ll.replace(`\\.`,``)+`]`,pl=`((?:WC+[\\/:])*)`.replace(`WC`,dl),ml=`(WCOD+)?`.replace(`WCOD`,fl),hl=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,dl),gl=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,dl),_l=RegExp(`^`+pl+ml+hl+gl+`$`),vl=[`material`,`materials`,`bones`,`map`],yl=class{constructor(e,t,n){let r=n||bl.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bl=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ul,``)}static parseTrackName(e){let t=_l.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);vl.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate===void 0?t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate):s=this.Versioning.NeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bl.Composite=yl,bl.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},bl.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},bl.prototype.GetterByBindingType=[bl.prototype._getValue_direct,bl.prototype._getValue_array,bl.prototype._getValue_arrayElement,bl.prototype._getValue_toArray],bl.prototype.SetterByBindingTypeAndVersioning=[[bl.prototype._setValue_direct,bl.prototype._setValue_direct_setNeedsUpdate,bl.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bl.prototype._setValue_array,bl.prototype._setValue_array_setNeedsUpdate,bl.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bl.prototype._setValue_arrayElement,bl.prototype._setValue_arrayElement_setNeedsUpdate,bl.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bl.prototype._setValue_fromArray,bl.prototype._setValue_fromArray_setNeedsUpdate,bl.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xl=class{constructor(e,t,n=0,r=1/0){this.ray=new Qt(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new dn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error(`THREE.Raycaster: Unsupported camera type: `+t.type)}intersectObject(e,t=!0,n=[]){return Cl(e,this,n,t),n.sort(Sl),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Cl(e[r],this,n,t);return n.sort(Sl),n}};function Sl(e,t){return e.distance-t.distance}function Cl(e,t,n,r){if(e.layers.test(t.layers)&&e.raycast(t,n),r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Cl(r[e],t,n,!0)}}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`160`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`160`);var wl={rx:11,rz:7},Tl=2.5,El=2.5,Dl=16,Ol=7;function kl(e){let t=[];for(let n=0,r=e;r>0;n++,r-=Dl){let e=Math.min(Dl,r),i=wl.rx+Tl+n*El,a=wl.rz+Tl+n*El;for(let n=0;n<e;n++){let e=((n%2==0?n/2:15-(n-1)/2)+.5)/Dl*Math.PI*2,r=-i*Math.sin(e),o=a*Math.cos(e);t.push({x:r,z:o,ry:Math.atan2(-r,-o)})}}return t}function Al(e,t){let n=wl.rx+Ol,r=wl.rz+Ol;return(e/n)**2+(t/r)**2<=1}var jl=1.1;function Ml(e,t,n=jl){let r=-1,i=n;return t.forEach((t,n)=>{let a=Math.hypot(e.x-t.x,e.z-t.z);a<=i&&(i=a,r=n)}),r}function Nl(e,t=24){return{shown:e.slice(0,t),more:Math.max(0,e.length-t)}}function Pl(e,t){let n=Array(e.length).fill(-1),r=new Set;e.forEach((e,i)=>{let a=e.flagSpot;a!=null&&Number.isInteger(a)&&a>=0&&a<t&&!r.has(a)&&(n[i]=a,r.add(a))});let i=0;for(let t=0;t<e.length;t++)if(!(n[t]>=0)){for(;r.has(i);)i++;n[t]=i,r.add(i)}return n}function Fl(e,t){let n=Uint8Array.from(atob(e),e=>e.charCodeAt(0)),r=new Uint8Array(t);for(let e=0;e<t;e++)r[e]=n[e>>3]>>(e&7)&1;return r}var Il=e=>typeof e==`number`&&Number.isFinite(e),Ll=e=>Array.isArray(e)&&e.length===2&&Il(e[0])&&Il(e[1]),Rl=(e,t)=>Array.isArray(e)&&e.length>=t&&e.every(Ll),zl=(e,t)=>Array.isArray(e)&&e.every(t),Bl=e=>typeof e==`object`&&!!e;function Vl(e){try{if(!Bl(e)||e.version!==1||typeof e.placeId!=`string`||!Il(e.scale)||e.scale<=0||e.license!==void 0&&typeof e.license!=`string`)return null;let t=e.bounds;if(!Bl(t)||![t.minX,t.minZ,t.maxX,t.maxZ].every(Il))return null;let n=e.walk;return!Bl(n)||![n.cell,n.cols,n.rows,n.originX,n.originZ].every(Il)||n.cell<=0||n.cols<1||n.rows<1||typeof n.bits!=`string`||!/^[A-Za-z0-9+/]*={0,2}$/.test(n.bits)||Math.floor(n.bits.replace(/=+$/,``).length*6/8)<Math.ceil(n.cols*n.rows/8)?null:zl(e.water,e=>Rl(e,3))&&zl(e.park,e=>Rl(e,3))&&(e.sport===void 0||zl(e.sport,e=>Rl(e,3)))&&(e.track===void 0||zl(e.track,e=>Rl(e,3)))&&(e.sand===void 0||zl(e.sand,e=>Rl(e,3)))&&zl(e.buildings,e=>Bl(e)&&Rl(e.poly,3)&&Il(e.h))&&zl(e.roads,e=>Bl(e)&&Rl(e.line,2)&&Il(e.w))&&zl(e.paths,e=>Bl(e)&&Rl(e.line,2)&&Il(e.w)&&(e.kind===`foot`||e.kind===`cycle`))&&zl(e.bridges,e=>Bl(e)&&Rl(e.line,2)&&Il(e.w))&&Bl(e.entrance)&&Il(e.entrance.x)&&Il(e.entrance.z)&&zl(e.tentSpots,e=>Bl(e)&&Il(e.x)&&Il(e.z)&&Il(e.ry))?e:null}catch{return null}}var Hl=`banpo-hangang.seoul-botanic-park.olympic-park.seoul-forest.banpo-stadium.mokdong-stadium.yeouido-park.seokchon-lake.jamsil-hangang.jamsil-stadium.ttukseom-hangang.childrens-park.haneul-park.peace-park.yangjae-forest.dream-forest.boramae-park.omokgyo-anyangcheon.ilsan-lake.songdo-central.gwanggyo-lake.yuldong-park.dongtan-lake.haeundae-beach.gwangalli-beach.busan-citizens-park.samnak-park.duryu-park.hanbat-arboretum.sangmu-park.taehwagang-garden.sejong-lake.gongjicheon.gyeongpo-beach.deokjin-park.yongji-lake.yeongildae-beach.sarabong-park`.split(`.`);async function Ul(e){if(!Hl.includes(e))return null;try{let t=await fetch(`${n}maps/${e}.json`);return t.ok?Vl(await t.json()):null}catch{return null}}var Wl=new WeakMap;function Gl(e){let t=Wl.get(e);return t||(t=Fl(e.walk.bits,e.walk.cols*e.walk.rows),Wl.set(e,t)),t}function Kl(e){let{cell:t,cols:n,rows:r,originX:i,originZ:a}=e.walk;return{cell:t,cols:n,rows:r,originX:i,originZ:a,data:Gl(e)}}function ql(e,t,n){let{cell:r,cols:i,rows:a,originX:o,originZ:s}=e.walk,c=Math.floor((t-o)/r),l=Math.floor((n-s)/r);return c<0||l<0||c>=i||l>=a?!1:Gl(e)[l*i+c]===1}function Jl(e,t,n){if(ql(e,t.x,t.z))return t;let{cell:r,cols:i,rows:a,originX:o,originZ:s}=e.walk,c=Gl(e),l=Math.min(i-1,Math.max(0,Math.floor((t.x-o)/r))),u=Math.min(a-1,Math.max(0,Math.floor((t.z-s)/r))),d=-1,f=1/0,p=-1,m=Math.max(i,a);for(let e=0;e<=m&&!(p>=0&&e>p+1);e++)for(let m=u-e;m<=u+e;m++){if(m<0||m>=a)continue;let h=m===u-e||m===u+e;for(let a=l-e;a<=l+e;a+=h||e===0?1:2*e){if(a<0||a>=i||c[m*i+a]!==1)continue;let l=o+(a+.5)*r,u=s+(m+.5)*r;if(n&&!n(l,u))continue;let h=Math.hypot(l-t.x,u-t.z);h<f&&(f=h,d=m*i+a),p<0&&(p=e)}}return d<0?n?Jl(e,t):t:{x:o+(d%i+.5)*r,z:s+(Math.floor(d/i)+.5)*r}}function Yl(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);i&&n(i,e,t);let a=new cs(r);return a.colorSpace=ke,a.anisotropy=4,a}var Xl=()=>Yl(512,512,(e,t,n)=>{e.fillStyle=`#9aa1ab`,e.fillRect(0,0,t,n);for(let r=0;r<4e3;r++){let r=Math.random();e.fillStyle=r<.45?`rgba(255,255,255,.35)`:r<.9?`rgba(40,45,55,.35)`:`rgba(47,91,255,.5)`,e.fillRect(Math.random()*t,Math.random()*n,2,2)}e.strokeStyle=`rgba(60,65,75,.25)`,e.lineWidth=2;for(let r=0;r<=t;r+=128)e.beginPath(),e.moveTo(r,0),e.lineTo(r,n),e.stroke();for(let r=0;r<=n;r+=128)e.beginPath(),e.moveTo(0,r),e.lineTo(t,r),e.stroke()}),Zl=()=>Yl(1024,128,(e,t,n)=>{e.fillStyle=`#c4473a`,e.fillRect(0,0,t,n),e.fillStyle=`#f3f1ec`;for(let n of[0,42,84,124])e.fillRect(0,n,t,4);e.font=`800 30px "Archivo",sans-serif`,e.textBaseline=`middle`,[`1`,`2`,`3`].forEach((t,n)=>{e.save(),e.translate(60,21+n*42),e.fillText(t,0,2),e.restore()}),e.fillRect(t-160,0,6,n),e.font=`800 24px "Archivo",sans-serif`,e.fillText(`FINISH`,t-140,64)});function Ql(e,t,n=!1,r=``){return Yl(n?512:256,n?432:768,(n,i,a)=>{n.fillStyle=e,n.fillRect(0,0,i,a);let o=n.createLinearGradient(0,0,i,0);o.addColorStop(0,`rgba(255,255,255,.12)`),o.addColorStop(1,`rgba(0,0,0,.15)`),n.fillStyle=o,n.fillRect(0,0,i,a),n.fillStyle=`rgba(0,0,0,.35)`;for(let e=0;e<6;e++)n.fillRect(i*.25,a*.07+e*a*.028,i*.5,a*.012);n.fillStyle=`#f3f1ec`,n.fillRect(i*.36,a*.32,i*.28,a*.09),n.fillStyle=`#151b2b`,n.font=`800 ${a*.06}px "Archivo",sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(t,i/2,a*.367),n.fillStyle=`#d7dbe2`,n.fillRect(i*.8,a*.45,i*.05,a*.14),r&&(n.fillStyle=`rgba(255,255,255,.9)`,n.font=`700 ${a*.055}px "Gothic A1",sans-serif`,n.fillText(r,i/2,a*.7))})}var $l=()=>Yl(256,360,(e,t,n)=>{for(let r=0;r<n*.62;r+=32)for(let n=0;n<t;n+=32)e.fillStyle=(n+r)/32%2?`#151b2b`:`#ffffff`,e.fillRect(n,r,32,32);e.fillStyle=`#ffffff`,e.fillRect(0,n*.62,t,n*.38)}),eu=()=>Yl(256,384,(e,t,n)=>{e.fillStyle=`#3b4252`,e.fillRect(0,0,t,n);let r=e.createLinearGradient(0,0,t,0);r.addColorStop(0,`rgba(255,255,255,.12)`),r.addColorStop(1,`rgba(0,0,0,.18)`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#1f9d6b`,e.fillRect(t*.14,n*.1,t*.72,n*.16),e.fillStyle=`#ffffff`,e.font=`800 ${n*.1}px "Gothic A1",sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`출구`,t/2,n*.185),e.fillStyle=`#d7dbe2`,e.fillRect(t*.78,n*.5,t*.06,n*.14)}),tu=()=>Yl(256,256,(e,t,n)=>{e.fillStyle=`#7fb069`,e.fillRect(0,0,t,n);for(let r=0;r<2500;r++)e.fillStyle=Math.random()<.5?`rgba(255,255,255,.12)`:`rgba(30,70,30,.16)`,e.fillRect(Math.random()*t,Math.random()*n,2,3)}),nu=(e,t)=>Yl(1024,256,(n,r,i)=>{n.fillStyle=`#151b2b`,n.fillRect(0,0,r,i),n.strokeStyle=`#f3f1ec`,n.lineWidth=8,n.strokeRect(14,14,r-28,i-28),n.fillStyle=`#fff`,n.textAlign=`center`,n.textBaseline=`middle`;let a=(e,t,i,a)=>{let o=t;for(n.font=`800 ${o}px "Gothic A1",sans-serif`;o>24&&n.measureText(e).width>r-100;)o-=4,n.font=`800 ${o}px "Gothic A1",sans-serif`;n.fillStyle=a,n.fillText(e,r/2,i,r-100)};a(e,92,98,`#fff`),a(t,56,190,`#ffb27a`)}),ru=(e,t)=>Yl(256,160,(n,r,i)=>{n.fillStyle=t,n.fillRect(0,0,r,i),n.fillStyle=`rgba(255,255,255,.22)`,n.fillRect(0,0,r,12),n.fillRect(0,i-12,r,12),n.textAlign=`center`,n.textBaseline=`middle`;let a=52;for(n.font=`800 ${a}px "Gothic A1",sans-serif`;a>18&&n.measureText(e).width>r-28;)a-=4,n.font=`800 ${a}px "Gothic A1",sans-serif`;n.fillStyle=t===`#e0a62b`?`#151b2b`:`#fff`,n.fillText(e,r/2,i/2,r-28)});function iu(e,t,n){let r=Yl(256,256,(n,r,i)=>au(n,r,i,e,t)),i=new Image;return i.crossOrigin=`anonymous`,i.onload=()=>{let e=r.image,n=e.getContext(`2d`);n&&(n.fillStyle=t,n.fillRect(0,0,e.width,e.height),n.fillStyle=`#fff`,n.fillRect(12,12,e.width-24,e.height-24),n.drawImage(i,20,20,e.width-40,e.height-40),r.needsUpdate=!0)},i.src=n,r}function au(e,t,n,r,i){e.fillStyle=i,e.fillRect(0,0,t,n),e.textAlign=`center`,e.textBaseline=`middle`;let a=56;for(e.font=`800 ${a}px "Gothic A1",sans-serif`;a>18&&e.measureText(r).width>t-28;)a-=4,e.font=`800 ${a}px "Gothic A1",sans-serif`;e.fillStyle=i===`#e0a62b`?`#151b2b`:`#fff`,e.fillText(r,t/2,n/2,t-28)}function ou(e){let t=new Uo,n=new Q({color:`#f2c9a0`,roughness:.7}),r=new Q({color:e.shirt,roughness:.75}),i=new Q({color:`#2b2d33`,roughness:.8}),a=new Q({color:e.hair,roughness:.6}),o=new Q({color:`#f5f2ea`,roughness:.6}),s=(e,t,n,r,i)=>{let a=new Y(e,t);return a.position.set(n,r,i),a.castShadow=!0,a},c=s(new zs(.24,.26,6,16),r,0,.78,0);t.add(c);let l=new Y(new Xr(.22,.15),new Q({map:Yl(128,88,(e,t)=>{e.fillStyle=`#fff`,e.fillRect(0,0,t,88),e.fillStyle=`#c0453a`,e.fillRect(0,0,t,14),e.fillStyle=`#24201b`,e.font=`800 44px "Gothic A1",sans-serif`,e.textAlign=`center`,e.fillText(`1004`,t/2,66)}),roughness:.9}));l.position.set(0,.8,.245),t.add(l),t.add(s(new Vs(.25,.23,.16,16),i,0,.52,0));let u=[],d=[];for(let e of[-1,1]){let r=new Uo;r.position.set(e*.11,.46,0),r.add(s(new zs(.07,.2,4,10),n,0,-.18,0)),r.add(s(new Tr(.13,.08,.2),o,0,-.36,.03)),t.add(r),u.push(r);let i=new Uo;i.position.set(e*.29,.95,0),i.add(s(new zs(.06,.2,4,10),n,0,-.15,0)),i.rotation.z=e*.18,t.add(i),d.push(i)}let f=new Uo;f.position.y=1.36,t.add(f),f.add(s(new Nc(.36,32,24),n,0,0,0));let p=s(new Nc(.375,32,16,0,Math.PI*2,0,Math.PI*.52),a,0,.03,-.02);p.rotation.x=-.35,f.add(p);let m=new Q({color:`#24201b`,roughness:.3});for(let e of[-1,1]){f.add(s(new Nc(.035,12,8),m,e*.12,-.02,.33));let t=s(new Bs(.05,16),new Gn({color:`#f29b8a`,transparent:!0,opacity:.55}),e*.19,-.1,.315);t.rotation.y=e*.4,f.add(t)}let h=s(new Pc(.35,.035,8,32),new Q({color:e.shirt,roughness:.7}),0,.1,0);return h.rotation.x=Math.PI/2-.3,f.add(h),t.userData={legs:u,arms:d,head:f,body:c,walk:0},t}function su(e,t,n,r){let i=e.userData;i.walk+=n*(t?11:0);let a=t?Math.sin(i.walk)*.7:0;i.legs[0].rotation.x=a,i.legs[1].rotation.x=-a,i.arms[0].rotation.x=-a*.8,i.arms[1].rotation.x=a*.8,i.body.position.y=.78+(t?Math.abs(Math.sin(i.walk))*.04:Math.sin(r*2)*.012),i.head.position.y=1.36+(t?Math.abs(Math.sin(i.walk))*.05:Math.sin(r*2)*.015)}var cu=new q;function lu(e,t,n,r){let i=document.createElement(r?`button`:`div`);r&&(i.type=`button`,i.addEventListener(`click`,r)),i.setAttribute(`data-nametag`,``),Object.assign(i.style,{position:`absolute`,transform:`translate(-50%,-100%)`,pointerEvents:r?`auto`:`none`,zIndex:`3`,font:`800 12px sans-serif`,color:`#fff`,background:`#2f5bff`,padding:`3px 9px`,borderRadius:`999px`,whiteSpace:`nowrap`,display:`none`,...r?{border:`0`,cursor:`pointer`,minHeight:`36px`,maxWidth:`min(11rem, calc(100% - 12px))`,alignItems:`center`,boxSizing:`border-box`}:{}});let a=document.createElement(`span`);if(a.textContent=t,r&&(Object.assign(a.style,{overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`,minWidth:`0`}),i.title=t,i.setAttribute(`aria-label`,n?`${t} (${n})`:t)),i.appendChild(a),n){let e=document.createElement(`span`);e.textContent=n,Object.assign(e.style,{marginLeft:`6px`,padding:`0 6px`,borderRadius:`999px`,background:`#ff6a13`,fontSize:`10px`,flex:`none`}),i.appendChild(e)}e.appendChild(i);let o=r?`inline-flex`:``,s=0,c=0;return{el:i,follow(e,t,n,a){e.getWorldPosition(cu),cu.y+=1.95,cu.project(t);let l=(cu.x*.5+.5)*n,u=(-cu.y*.5+.5)*a,d=cu.z<1;if(r&&d){i.style.display=o,s||(i.style.left=`0px`,s=i.offsetWidth/2,c=i.offsetHeight);let e=44+c,t=a-64;l<-s||l>n+s||u<0||u>a+c||t<e?d=!1:(l=Math.min(Math.max(l,s+4),Math.max(s+4,n-s-4)),u=Math.min(Math.max(u,e),t))}i.style.display=d?o:`none`,i.style.left=l+`px`,i.style.top=u+`px`},remove(){i.remove()}}}var uu=class extends Qo{constructor(e=null){super();let t=new Tr;t.deleteAttribute(`uv`);let n=new Q({side:1}),r=new Q,i=5;e!==null&&e._useLegacyLights===!1&&(i=900);let a=new ol(0xffffff,i,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new Y(t,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let s=new Y(t,r);s.position.set(-10.906,2.009,1.846),s.rotation.set(0,-.195,0),s.scale.set(2.328,7.905,4.651),this.add(s);let c=new Y(t,r);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let l=new Y(t,r);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let u=new Y(t,r);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new Y(t,r);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let f=new Y(t,r);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let p=new Y(t,du(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let m=new Y(t,du(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let h=new Y(t,du(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let g=new Y(t,du(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let _=new Y(t,du(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let v=new Y(t,du(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function du(e){let t=new Gn;return t.color.setScalar(e),t}var fu=.6,pu=e=>Math.min(3,Math.max(fu,e));function mu(e){e.traverse(e=>{let t=e;t.geometry?.dispose(),e.isInstancedMesh&&e.dispose();let n=[].concat(t.material??[]);for(let e of n){for(let t of Object.values(e))t&&t.isTexture&&t.dispose();e.dispose()}})}function hu(){try{let e=document.createElement(`canvas`),t=e.getContext(`webgl2`)||e.getContext(`webgl`);return t?.getExtension(`WEBGL_lose_context`)?.loseContext(),!!t}catch{return!1}}function gu(e){e.shadowMap.enabled=!0,e.shadowMap.type=2,e.toneMapping=4,e.toneMappingExposure=1.05;let t=new Qo;t.background=new J(`#dfe6ef`);let n=new _i(e),r=new uu(e),i=n.fromScene(r,.04);t.environment=i.texture,n.dispose();let a=new Fr(38,1,.1,200);t.add(new Zc(`#f4f7ff`,`#7f8794`,.95));let o=new cl(`#ffffff`,1.6);return o.position.set(-6,11,7),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:30}),o.shadow.bias=-8e-4,t.add(o),{scene:t,camera:a,dispose(){i.dispose(),mu(r),t.environment=null}}}function _u(e,t){if(!hu())throw Error(`no_webgl`);let n;try{n=new Yo({canvas:e,antialias:!0,preserveDrawingBuffer:!0})}catch{throw Error(`no_webgl`)}n.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let{scene:r,camera:i,dispose:a}=gu(n),o={w:1,h:1},s=null,c=0,l=performance.now(),u=!0,d=()=>{let t=e.parentElement??e,r=Math.max(1,t.clientWidth),a=Math.max(1,t.clientHeight);o.w=r,o.h=a,n.setSize(r,a,!1),i.aspect=r/a,i.updateProjectionMatrix()},f=new ResizeObserver(d);f.observe(e.parentElement??e),d();let p=null,m=new Map,h=0,g=()=>{let[e,t]=[...m.values()];return Math.hypot(e[0]-t[0],e[1]-t[1])},_=e=>{m.set(e.pointerId,[e.clientX,e.clientY]),m.size===2?(h=g(),p=null):m.size===1&&(p=[e.clientX,e.clientY])},v=e=>{if(m.has(e.pointerId)&&(m.set(e.pointerId,[e.clientX,e.clientY]),m.size===2&&h>0)){let e=g();e>0&&(s?.zoomBy?.(h/e),h=e)}},y=t=>{let n=m.size>=2||h>0;if(m.delete(t.pointerId),m.size<2&&(h=0),n){p=null;return}if(!p||Math.hypot(t.clientX-p[0],t.clientY-p[1])>10)return;p=null;let r=e.getBoundingClientRect();r.width&&r.height&&s?.onTap?.((t.clientX-r.left)/r.width*2-1,-((t.clientY-r.top)/r.height)*2+1)},b=e=>{m.delete(e.pointerId),m.size<2&&(h=0),p=null},x=e=>{s?.zoomBy&&(e.preventDefault(),s.zoomBy(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.004)))};e.addEventListener(`pointerdown`,_),e.addEventListener(`pointermove`,v),e.addEventListener(`pointerup`,y),e.addEventListener(`pointercancel`,b),e.addEventListener(`wheel`,x,{passive:!1});let S={scene:r,camera:i,tagLayer:t,size:o,setRoom(e){s?.dispose(),s=null,s=e(S)},dispose(){u&&(u=!1,cancelAnimationFrame(c),f.disconnect(),e.removeEventListener(`pointerdown`,_),e.removeEventListener(`pointermove`,v),e.removeEventListener(`pointerup`,y),e.removeEventListener(`pointercancel`,b),e.removeEventListener(`wheel`,x),s?.dispose(),s=null,a(),n.dispose(),n.forceContextLoss())}},C=e=>{if(!u)return;let t=Math.min(.1,(e-l)/1e3),a=e/1e3;l=e,s?.tick?.(t,a),n.render(r,i),c=requestAnimationFrame(C)};return c=requestAnimationFrame(C),S}var vu=3.2;function yu(e,t,n){let r=t.position.clone(),i=[],a=new Y(new Ac(.18,.26,32),new Gn({color:`#2f5bff`,transparent:!0,opacity:0}));a.rotation.x=-Math.PI/2,a.position.y=.02,e.add(a);let o=a.material,s={},c=e=>{/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||(s[e.key.toLowerCase()]=!0)},l=e=>{s[e.key.toLowerCase()]=!1};addEventListener(`keydown`,c),addEventListener(`keyup`,l);let u=()=>{let e=0,n=t.position.x,a=t.position.z;for(let t of i)e+=Math.hypot(t.x-n,t.z-a),n=t.x,a=t.z;return e+Math.hypot(r.x-n,r.z-a)},d=1/0,f=0,p=(e,t)=>{if(r.copy(n(e.clone().setY(0))),i.length=0,t)for(let e of t)i.push({x:e.x,z:e.z});a.position.set(r.x,.02,r.z),o.opacity=1,d=u()},m=(e,t)=>{p(e,t),f=0},h=()=>{r.copy(t.position).setY(0),i.length=0,o.opacity=0,d=1/0};return{goTo:m,step(e,a){let c=(s.d||s.arrowright?1:0)-(s.a||s.arrowleft?1:0),l=(s.s||s.arrowdown?1:0)-(s.w||s.arrowup?1:0);(c||l)&&p(t.position.clone().add(new q(c,0,l).normalize().multiplyScalar(.6)),void 0);let m=i.length>0||Math.hypot(r.x-t.position.x,r.z-t.position.z)>.05;if(m){let a=t.position.x,o=t.position.z,s=e*vu;for(;i.length&&s>0;){let e=i[0],n=Math.hypot(e.x-t.position.x,e.z-t.position.z);n<=s?(t.position.x=e.x,t.position.z=e.z,s-=n,i.shift()):(t.position.x+=(e.x-t.position.x)/n*s,t.position.z+=(e.z-t.position.z)/n*s,s=0)}if(!i.length&&s>0){let e=r.x-t.position.x,n=r.z-t.position.z,i=Math.hypot(e,n);if(i>0){let r=Math.min(i,s);t.position.x+=e/i*r,t.position.z+=n/i*r}}let c=t.position.x-a,l=t.position.z-o;if(n(t.position),c||l){let n=Math.atan2(c,l);t.rotation.y+=((n-t.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,e*12)}let p=u();p<d-e*vu*.2?(d=p,f=0):f+=e,f>=.4&&(h(),m=!1)}return m||(o.opacity=Math.max(0,o.opacity-e*2)),su(t,m,e,a),m},dispose(){removeEventListener(`keydown`,c),removeEventListener(`keyup`,l)}}}var bu=Math.SQRT2,xu=[1,-1,0,0,1,1,-1,-1],Su=[0,0,1,-1,1,-1,1,-1],Cu=1e-9,wu=0,Tu=1,Eu=2,Du=6;function Ou(e,t=[]){let{cell:n,cols:r,rows:i,originX:a,originZ:o}=e,s=r*i,c=e.data,l=new Uint8Array(s);for(let e=0;e<s;e++)l[e]=c[e]===1?Eu:wu;let u=n*Math.SQRT1_2;for(let e of t){let t=e.r+n*n/(4*e.r)+1e-6,s=Math.max(0,Math.floor((e.x-t-a)/n)),c=Math.min(r-1,Math.floor((e.x+t-a)/n)),d=Math.max(0,Math.floor((e.z-t-o)/n)),f=Math.min(i-1,Math.floor((e.z+t-o)/n));for(let i=d;i<=f;i++)for(let d=s;d<=c;d++){let s=i*r+d;if(l[s]===wu)continue;let c=Math.hypot(a+(d+.5)*n-e.x,o+(i+.5)*n-e.z);c<=e.r-u?l[s]=wu:c<t&&(l[s]=Tu)}}let d=(e,t)=>{let s=Math.floor((e-a)/n),c=Math.floor((t-o)/n);return s<0||c<0||s>=r||c>=i?-1:c*r+s},f=e=>({x:a+(e%r+.5)*n,z:o+(Math.floor(e/r)+.5)*n}),p=-1,m=-1,h=(e,t)=>{if(e<0||t<0||e>=r||t>=i)return!1;let n=t*r+e;return c[n]===1||n===p||n===m};function g(e,n){let r=n.x-e.x,i=n.z-e.z,a=r*r+i*i;for(let n of t){let t=a>0?Math.max(0,Math.min(1,((n.x-e.x)*r+(n.z-e.z)*i)/a)):0;if(Math.hypot(e.x+r*t-n.x,e.z+i*t-n.z)<n.r-Cu)return!1}return!0}function _(e,t){let r=(e.x-a)/n,i=(e.z-o)/n,s=(t.x-a)/n,c=(t.z-o)/n,l=Math.floor(r),u=Math.floor(i),d=Math.floor(s),f=Math.floor(c),p=s-r,m=c-i,g=p>0?1:p<0?-1:0,_=m>0?1:m<0?-1:0,v=g===0&&r===l,y=_===0&&i===u,b=(e,t)=>h(e,t)&&(!v||h(e-1,t))&&(!y||h(e,t-1));if(!b(l,u))return!1;let x=g?Math.abs(1/p):1/0,S=_?Math.abs(1/m):1/0,C=g>0?(l+1-r)*x:g<0?(r-l)*x:1/0,w=_>0?(u+1-i)*S:_<0?(i-u)*S:1/0;for(let e=Math.abs(d-l)+Math.abs(f-u);e>0&&(l!==d||u!==f);e--){let e=l!==d,t=u!==f;if(e&&t&&Math.abs(C-w)<Cu){if(!b(l+g,u)||!b(l,u+_))return!1;l+=g,u+=_,C+=x,w+=S}else e&&(!t||C<w)?(l+=g,C+=x):(u+=_,w+=S);if(!b(l,u))return!1}return!0}let v=(e,t)=>g(e,t)&&_(e,t),y=new Float32Array(s),b=new Float32Array(s),x=new Int32Array(s),S=new Int32Array(s),C=new Int32Array(s),w=new Uint32Array(s),T=0,E=0,D=(e,t)=>b[e]<b[t]||b[e]===b[t]&&y[e]>y[t],O=e=>{let t=S[e];for(;e>0;){let n=e-1>>1,r=S[n];if(!D(t,r))break;S[e]=r,C[r]=e,e=n}S[e]=t,C[t]=e},k=e=>{let t=S[e];for(;;){let n=2*e+1;if(n>=E||(n+1<E&&D(S[n+1],S[n])&&n++,!D(S[n],t)))break;S[e]=S[n],C[S[e]]=e,e=n}S[e]=t,C[t]=e};function A(e,t,s,c,u){T++,T>=0x7ffffffe&&(w.fill(0),T=1);let d=2*T,p=d+1,m=(c.x-a)/n-.5,h=(c.z-o)/n-.5,_=e=>{let t=e%r,n=(e-t)/r,i=Math.abs(t-m),a=Math.abs(n-h);return i+a+(bu-2)*Math.min(i,a)},v=u?Eu:Tu,D=n=>l[n]>=v||n===e||n===t;y[e]=0,x[e]=-1,b[e]=_(e),w[e]=d,S[0]=e,C[e]=0,E=1;let A=e,j=1/0;for(;E>0;){let n=S[0];if(E--,E>0&&(S[0]=S[E],C[S[0]]=0,k(0)),w[n]=p,n===t){A=n;break}let a=n%r,o=(n-a)/r,v=Math.hypot(a-m,o-h);v<j&&(j=v,A=n);for(let m=0;m<8;m++){let h=a+xu[m],v=o+Su[m];if(h<0||v<0||h>=r||v>=i)continue;let T=v*r+h;if(w[T]===p||!D(T))continue;let k=m>=4;if(k&&(!D(o*r+h)||!D(v*r+a))||u&&(n===e||T===t)&&!g(n===e?s:f(n),T===t?c:f(T)))continue;let A=y[n]+(k?bu:1)*(l[T]===Tu&&T!==t?Du:1);if(w[T]===d){if(A>=y[T])continue;y[T]=A,x[T]=n,b[T]=A+_(T),O(C[T])}else w[T]=d,y[T]=A,x[T]=n,b[T]=A+_(T),S[E]=T,C[T]=E,E++,O(E-1)}}let M=[];for(let e=A;e>=0;e=x[e])M.push(e);return M.reverse()}return{clear(e,t){return p=m=-1,v(e,t)},route(e,n){let r=d(e.x,e.z);if(r<0)return null;let i=d(n.x,n.z),a=i>=0&&c[i]===1?i:-1;p=r,m=a;try{if(r===a)return{via:[],end:{x:n.x,z:n.z}};let i=t.some(e=>Math.hypot(n.x-e.x,n.z-e.z)<e.r-Cu)?[r]:A(r,a,e,n,!0);if(i[i.length-1]!==a){let t=e=>{let t=f(e[e.length-1]);return e.length<2?1/0:Math.hypot(t.x-n.x,t.z-n.z)},o=A(r,a,e,n,!1);(o[o.length-1]===a||t(o)<t(i)-Cu)&&(i=o)}if(i.length<2)return{via:[],end:{x:e.x,z:e.z}};let o=i[i.length-1],s=[{x:e.x,z:e.z}];for(let e=1;e<i.length-1;e++)s.push(f(i[e]));s.push(o===a?{x:n.x,z:n.z}:f(o));let c=[],l=0;for(let e=2;e<s.length;e++)v(s[l],s[e])||(c.push(s[e-1]),l=e-1);return c.push(s[s.length-1]),{via:c.slice(0,-1),end:c[c.length-1]}}finally{p=m=-1}}}}var ku={ground:-.05,sport:-.025,sand:-.015,park:0,track:.015,water:.03,road:.05,cycle:.07,foot:.09,deck:2.65,deckBottom:2.4},Au={step:4,half:.15,clear:.3},ju=class{pos=[];uv=[];col=[];color=null;tri(e,t,n,r,i,a,o){let s=t[0]-e[0],c=t[1]-e[1],l=t[2]-e[2],u=n[0]-e[0],d=n[1]-e[1],f=n[2]-e[2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u;if(p*r[0]+m*r[1]+h*r[2]<0){let e=t;t=n,n=e;let r=a;a=o,o=r}this.pos.push(...e,...t,...n),i&&a&&o&&this.uv.push(...i,...a,...o),this.color&&this.col.push(...this.color,...this.color,...this.color)}quad(e,t,n,r,i,a,o,s,c){this.tri(e,t,n,i,a,o,s),this.tri(e,n,r,i,a,s,c)}geometry(){let e=new ar;return e.setAttribute(`position`,new Zn(this.pos,3)),this.uv.length&&this.uv.length===this.pos.length/3*2&&e.setAttribute(`uv`,new Zn(this.uv,2)),this.col.length&&this.col.length===this.pos.length&&e.setAttribute(`color`,new Zn(this.col,3)),e.computeVertexNormals(),e}},Mu=[0,1,0];function Nu(e,t,n){let r=t.map(([e,t])=>new G(e,t)),i=Cc.triangulateShape(r,[]);for(let[t,a,o]of i)e.tri([r[t].x,n,r[t].y],[r[a].x,n,r[a].y],[r[o].x,n,r[o].y],Mu)}function Pu(e,t){let n=e.length,r=[];for(let t=0;t<n-1;t++){let n=e[t+1][0]-e[t][0],i=e[t+1][1]-e[t][1],a=Math.hypot(n,i)||1;r.push([-i/a,n/a])}let i=[],a=[];for(let o=0;o<n;o++){let s=r[Math.max(0,o-1)],c=r[Math.min(n-2,o)],l=s[0]+c[0],u=s[1]+c[1],d=Math.hypot(l,u);d<1e-6?(l=c[0],u=c[1]):(l/=d,u/=d);let f=Math.min(2,1/Math.max(.5,l*c[0]+u*c[1]))*t/2;i.push([e[o][0]+l*f,e[o][1]+u*f]),a.push([e[o][0]-l*f,e[o][1]-u*f])}return{l:i,r:a}}function Fu(e,t,n,r){if(t.length<2)return;let{l:i,r:a}=Pu(t,n);for(let n=0;n<t.length-1;n++)e.quad([i[n][0],r,i[n][1]],[i[n+1][0],r,i[n+1][1]],[a[n+1][0],r,a[n+1][1]],[a[n][0],r,a[n][1]],Mu)}function Iu(e,t,n,r){if(t.length<2)return;Fu(e,t,n,ku.deck);let{l:i,r:a}=Pu(t,n),o=(t,n,r)=>e.quad([t[0],ku.deck,t[1]],[n[0],ku.deck,n[1]],[n[0],ku.deckBottom,n[1]],[t[0],ku.deckBottom,t[1]],r);for(let e=0;e<t.length-1;e++)for(let[t,n]of[[i,1],[a,-1]]){let r=t[e+1][0]-t[e][0],i=t[e+1][1]-t[e][1];o(t[e],t[e+1],[-i*n,0,r*n])}let s=t.length-1;o(i[0],a[0],[t[0][0]-t[1][0],0,t[0][1]-t[1][1]]),o(i[s],a[s],[t[s][0]-t[s-1][0],0,t[s][1]-t[s-1][1]]);let c=Au.half,l=Au.clear,u=(t,n)=>{let i=[[t-c,n-c],[t+c,n-c],[t+c,n+c],[t-c,n+c]];if(!i.some(([e,t])=>r(e,t))){for(let[e,i]of[[0,0],[l,0],[-l,0],[0,l],[0,-l],[l,l],[l,-l],[-l,l],[-l,-l]])if(r(t+e,n+i))return;for(let r=0;r<4;r++){let a=i[r],o=i[(r+1)%4];e.quad([a[0],ku.ground,a[1]],[o[0],ku.ground,o[1]],[o[0],ku.deckBottom,o[1]],[a[0],ku.deckBottom,a[1]],[(a[0]+o[0])/2-t,0,(a[1]+o[1])/2-n])}}},d=0;for(let e=0;e<s;e++){let[n,r]=t[e],[i,a]=t[e+1],o=Math.hypot(i-n,a-r);for(let e=d;e<o;e+=Au.step)u(n+(i-n)*e/o,r+(a-r)*e/o);d=(d-o)%Au.step,d<0&&(d+=Au.step)}u(t[s][0],t[s][1])}function Lu(e,t,n){Nu(e,t,n);let r=0;for(let e=0;e<t.length;e++){let[n,i]=t[e],[a,o]=t[(e+1)%t.length];r+=n*o-a*i}let i=r>=0?1:-1;for(let r=0;r<t.length;r++){let[a,o]=t[r],[s,c]=t[(r+1)%t.length];(a!==s||o!==c)&&e.quad([a,0,o],[s,0,c],[s,n,c],[a,n,o],[(c-o)*i,0,-(s-a)*i])}}function Ru(e,t){if(!e.length)return null;let n=new ju;for(let r of e)t(n,r);return n.pos.length?n.geometry():null}function zu(e,t){let n=e.attributes.position,r=new Float32Array(n.count*2);for(let e=0;e<n.count;e++)r[e*2]=n.getX(e)/t,r[e*2+1]=n.getZ(e)/t;return e.setAttribute(`uv`,new Jn(r,2)),e}function Bu(e,t,n,r,i){if(t.length<2)return;let{l:a,r:o}=Pu(t,n),s=0;for(let n=0;n<t.length-1;n++){let c=Math.hypot(t[n+1][0]-t[n][0],t[n+1][1]-t[n][1]),l=s/i,u=(s+c)/i;e.quad([a[n][0],r,a[n][1]],[a[n+1][0],r,a[n+1][1]],[o[n+1][0],r,o[n+1][1]],[o[n][0],r,o[n][1]],Mu,[0,l],[0,u],[1,u],[1,l]),s+=c}}function Vu(e,t,n,r){let i=0;for(let e=0;e<t.length;e++){let[n,r]=t[e],[a,o]=t[(e+1)%t.length];i+=n*o-a*r}let a=i>=0?1:-1;for(let i=0;i<t.length;i++){let[o,s]=t[i],[c,l]=t[(i+1)%t.length],u=Math.hypot(c-o,l-s);if(u===0)continue;let d=Math.max(1,Math.round(u/r));e.quad([o,0,s],[c,0,l],[c,n,l],[o,n,s],[(l-s)*a,0,-(c-o)*a],[0,0],[d,0],[d,n/r],[0,n/r])}}function Hu(e,t,n){Nu(e,t,n)}function Uu(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ar,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Wu(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Wu(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function Wu(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(s.isInterleavedBufferAttribute)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported.`),null;if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.array.length}let o=new t(a),s=0;for(let t=0;t<e.length;++t)o.set(e[t].array,s),s+=e[t].array.length;let c=new Jn(o,n,r);return i!==void 0&&(c.gpuType=i),c}var Gu=Hl,Ku=1200,qu=e=>Gu.includes(e.placeId);function Ju(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);let n=t>>>0;return()=>{n=n+0x6d2b79f5>>>0;let e=n;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Yu(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c)):0;return Math.hypot(e-n-l*o,t-r-l*s)}function Xu(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}var Zu=class{x0;z0;cols;rows;data;cell;constructor(e,t=.25,n=2){this.cell=t,this.x0=e.minX-n,this.z0=e.minZ-n,this.cols=Math.ceil((e.maxX-e.minX+2*n)/t),this.rows=Math.ceil((e.maxZ-e.minZ+2*n)/t),this.data=new Uint8Array(this.cols*this.rows)}has(e,t){let n=Math.floor((e-this.x0)/this.cell),r=Math.floor((t-this.z0)/this.cell);return n<0||r<0||n>=this.cols||r>=this.rows||this.data[r*this.cols+n]===1}seg(e,t,n,r,i){let a=this.cell,o=Math.max(0,Math.floor((Math.min(e,n)-i-this.x0)/a)),s=Math.min(this.cols-1,Math.floor((Math.max(e,n)+i-this.x0)/a)),c=Math.max(0,Math.floor((Math.min(t,r)-i-this.z0)/a)),l=Math.min(this.rows-1,Math.floor((Math.max(t,r)+i-this.z0)/a));for(let u=c;u<=l;u++){let c=this.z0+(u+.5)*a;for(let l=o;l<=s;l++)Yu(this.x0+(l+.5)*a,c,e,t,n,r)<=i&&(this.data[u*this.cols+l]=1)}}line(e,t){for(let n=0;n<e.length-1;n++)this.seg(e[n][0],e[n][1],e[n+1][0],e[n+1][1],t)}disk(e,t,n){this.seg(e,t,e,t,n)}poly(e,t=0){let n=this.cell;for(let t=0;t<this.rows;t++){let r=this.z0+(t+.5)*n,i=[];for(let t=0,n=e.length-1;t<e.length;n=t++){let[a,o]=e[t],[s,c]=e[n];o>r!=c>r&&i.push(a+(r-o)*(s-a)/(c-o))}if(!(i.length<2)){i.sort((e,t)=>e-t);for(let e=0;e+1<i.length;e+=2){let r=Math.max(0,Math.ceil((i[e]-this.x0)/n-.5)),a=Math.min(this.cols-1,Math.floor((i[e+1]-this.x0)/n-.5));for(let e=r;e<=a;e++)this.data[t*this.cols+e]=1}}}t>0&&this.line([...e,e[0]],t)}};function Qu(e){let t=[],n=e.bounds,r=.001,i=e=>Math.abs(e[0]-n.minX)<r||Math.abs(e[0]-n.maxX)<r||Math.abs(e[1]-n.minZ)<r||Math.abs(e[1]-n.maxZ)<r,a=(e,t)=>`${e[0].toFixed(3)},${e[1].toFixed(3)}>${t[0].toFixed(3)},${t[1].toFixed(3)}`,o=e.sand??[],s=(e,t)=>{if(!o.length)return!1;let n=(e[0]+t[0])/2,r=(e[1]+t[1])/2,i=t[0]-e[0],a=t[1]-e[1],s=Math.hypot(i,a)||1,c=-a/s*.35,l=i/s*.35;return o.some(e=>Xu(e,n+c,r+l)||Xu(e,n-c,r-l))};for(let n of e.water){let e=new Set;for(let t=0;t<n.length;t++)e.add(a(n[t],n[(t+1)%n.length]));let r=[];for(let o=0;o<n.length;o++){let c=n[o],l=n[(o+1)%n.length];e.has(a(l,c))||i(c)&&i(l)||c[0]===l[0]&&c[1]===l[1]||s(c,l)?(r.length>1&&t.push(r),r=[]):(r.length||r.push(c),r.push(l))}r.length>1&&t.push(r)}return t}function $u(e,t,n,r=(e,t)=>String(t)){if(e.length<=t)return e;let i=e.map((e,t)=>({i:t,r:Ju(`${n}:${r(e,t)}`)()})),a=new Set(i.sort((e,t)=>e.r-t.r).slice(0,t).map(e=>e.i));return e.filter((e,t)=>a.has(t))}function ed(e){let t=0;for(let n=0;n<e.length;n++){let[r,i]=e[n],[a,o]=e[(n+1)%e.length];t+=r*o-a*i}return Math.abs(t/2)}var td=e=>(e.sport??[]).filter(e=>ed(e)>=300);function nd(e,t,n,r){for(let t of n)e.disk(t.x,t.z,1.75*r),e.seg(t.x,t.z,t.x,t.z+3*r,1.3*r);for(let n of t.tentSpots)e.disk(n.x,n.z,1.1*r);let i=t.entrance;e.disk(i.x,i.z,2.8*r),e.seg(i.x,i.z,i.x,i.z+5.5*r,2.2*r)}function rd(e,t){let n=new Zu(e.bounds);for(let t of e.water)n.poly(t,.2);for(let t of e.buildings)n.poly(t.poly,.2);for(let t of e.roads)n.line(t.line,t.w/2+.12);for(let t of e.paths)n.line(t.line,t.w/2+.04);for(let t of[...e.track??[],...e.sport??[],...e.sand??[]])n.poly(t,.05);nd(n,e,t,.85);let r=[],i=[],a=(e,t,n)=>r.some(r=>Math.hypot(r.x-e,r.z-t)<n)||i.some(r=>Math.hypot(r.x-e,r.z-t)<n);e.paths.filter(e=>e.kind===`foot`).forEach((e,t)=>{let o=0,s=1.2,c=3.1,l=t%2?1:-1;for(let t=0;t<e.line.length-1;t++){let[u,d]=e.line[t],[f,p]=e.line[t+1],m=Math.hypot(f-u,p-d);if(m===0)continue;let h=(f-u)/m,g=(p-d)/m,_=-g,v=h;for(;s<=o+m||c<=o+m;){let t=s<=c,f=(t?s:c)-o,p=u+h*f,m=d+g*f;if(t){let t=e.w/2+.16,i=p+_*t*l,o=m+v*t*l;!n.has(i,o)&&!a(i,o,1.2)&&r.push({x:i,z:o}),l=-l,s+=3.4}else{let t=-l,r=e.w/2+.26,o=p+_*r*t,s=m+v*r*t;n.has(o,s)||n.has(o+_*.2*t,s+v*.2*t)||a(o,s,1.4)||i.push({x:o,z:s,ry:Math.atan2(-_*t,-v*t)}),c+=6}}o+=m}});let o=e=>`${e.x.toFixed(3)},${e.z.toFixed(3)}`;return{lamps:$u(r,220,`thin-lamps:${e.placeId}`,o),benches:$u(i,80,`thin-benches:${e.placeId}`,o)}}function id(e,t,n={lamps:[],benches:[]}){let r=Ju(`trees:${e.placeId}`),i=new Zu(e.bounds),a=new Zu(e.bounds);for(let t of e.water)i.poly(t,.35);for(let t of e.buildings)i.poly(t.poly,.3);for(let t of e.roads)i.line(t.line,t.w/2+.3);for(let t of e.paths)i.line(t.line,t.w/2+.32);for(let t of e.bridges)i.line(t.line,t.w/2+.5);for(let t of[...e.track??[],...e.sport??[],...e.sand??[]])i.poly(t,.3);nd(i,e,t,1);for(let e of n.lamps)i.disk(e.x,e.z,.6);for(let e of n.benches)i.disk(e.x,e.z,.7);for(let t of e.park)a.poly(t);let o=td(e),s=new Zu(e.bounds),c=new Zu(e.bounds);if(o.length){for(let e of o)s.poly(e);for(let t of e.water)c.poly(t,.35);for(let t of e.buildings)c.poly(t.poly,.3);for(let t of e.roads)c.line(t.line,t.w/2+.3);for(let t of e.paths)c.line(t.line,t.w/2+.32);for(let t of e.bridges)c.line(t.line,t.w/2+.5);for(let t of[...e.track??[],...e.sand??[]])c.poly(t,.5);for(let t of e.park)c.poly(t,.4);nd(c,e,t,1);for(let e of n.lamps)c.disk(e.x,e.z,.6);for(let e of n.benches)c.disk(e.x,e.z,.7)}let l=(e,t)=>!i.has(e,t)||o.length>0&&s.has(e,t)&&!c.has(e,t),u=[],d=new Map,f=(e,t)=>Math.floor(e)*100003+Math.floor(t),p=(e,t,n)=>{for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++)for(let a of d.get(f(e+r,t+i))??[])if(Math.hypot(a.x-e,a.z-t)<n)return!0;return!1},m=(e,t,n,r,i,a)=>{let o={x:e,z:t,kind:n<.62?0:n<.82?1:2,s:.85+r*.4,ry:i*Math.PI*2,tint:a};u.push(o);let s=f(e,t);d.set(s,[...d.get(s)??[],o])},h=1.3,g=e.bounds;for(let t=g.minZ+h/2;t<g.maxZ;t+=h)for(let n=g.minX+h/2;n<g.maxX;n+=h){let o=r(),s=r(),c=r(),l=r(),u=r(),d=r(),f=r(),g=n+(o-.5)*h*.85,_=t+(s-.5)*h*.85;i.has(g,_)||c>(a.has(g,_)?ql(e,g,_)?.52:.8:0)||p(g,_,.85)||m(g,_,l,u,d,f)}let _=e=>o.length>0&&e.line.some(([e,t])=>s.has(e,t));for(let t of e.roads){if(t.w<.45&&!_(t))continue;let e=0,n=.8;for(let i=0;i<t.line.length-1;i++){let[a,o]=t.line[i],[s,c]=t.line[i+1],u=Math.hypot(s-a,c-o);if(u===0)continue;let d=(s-a)/u,f=(c-o)/u;for(;n<=e+u;n+=1.6){let i=n-e,s=a+d*i,c=o+f*i;for(let e of[-1,1]){let n=t.w/2+.45,i=s-f*n*e,a=c+d*n*e,o=r(),u=r(),h=r();l(i,a)&&!p(i,a,.85)&&m(i,a,0,o*.5,u,h)}}e+=u}}for(let e of o){let t=[...e,e[0]],n=0,i=.8;for(let a=0;a<t.length-1;a++){let[o,s]=t[a],[c,u]=t[a+1],d=Math.hypot(c-o,u-s);if(d===0)continue;let f=(c-o)/d,h=(u-s)/d;for(;i<=n+d;i+=1.6){let t=i-n,a=o+f*t,c=s+h*t,u=r(),d=r(),g=r(),_=Xu(e,a-h*.8,c+f*.8)?1:-1,v=a-h*.8*_,y=c+f*.8*_;Xu(e,v,y)&&l(v,y)&&!p(v,y,.85)&&m(v,y,0,u*.5,d,g)}n+=d}}return $u(u,Ku,`thin-trees:${e.placeId}`,e=>`${e.x.toFixed(3)},${e.z.toFixed(3)}`)}function ad(e){return e.wrapS=e.wrapT=B,e}function od(e,t,n,r,i,a,o){for(let s=0;s<i;s++){e.fillStyle=a[Math.floor(r()*a.length)];let i=o[0]+r()*(o[1]-o[0]);e.fillRect(r()*t,r()*n,i,i)}}var sd=()=>ad(Yl(256,256,(e,t,n)=>{let r=Ju(`grass`);e.fillStyle=`#5a8e45`,e.fillRect(0,0,t,n);for(let i=0;i<5200;i++){let i=r()*t,a=r()*n,o=2+r()*4,s=-1.9+r()*.8,c=r();e.strokeStyle=c<.45?`rgba(150,196,104,.55)`:c<.85?`rgba(52,96,38,.5)`:`rgba(196,210,120,.5)`,e.lineWidth=1;for(let[r,c]of[[0,0],[t,0],[-t,0],[0,n],[0,-n]])r&&i>8&&i<t-8||c&&a>8&&a<n-8||(e.beginPath(),e.moveTo(i+r,a+c),e.lineTo(i+r+Math.cos(s)*o,a+c+Math.sin(s)*o),e.stroke())}})),cd=()=>ad(Yl(256,256,(e,t,n)=>{let r=Ju(`ground`);e.fillStyle=`#c9bfa6`,e.fillRect(0,0,t,n),od(e,t,n,r,2600,[`rgba(120,106,84,.28)`,`rgba(240,234,220,.4)`,`rgba(150,138,112,.3)`],[1,3])})),ld=e=>ad(Yl(128,128,(t,n,r)=>{let i=Ju(e);t.fillStyle=`#f4f4f4`,t.fillRect(0,0,n,r),od(t,n,r,i,1500,[`rgba(0,0,0,.10)`,`rgba(255,255,255,.9)`,`rgba(0,0,0,.05)`],[1,2])})),ud=()=>ad(Yl(256,256,(e,t,n)=>{let r=Ju(`plaza`);e.fillStyle=`#e2e2e0`,e.fillRect(0,0,t,n);let i=t/4;for(let t=0;t<4;t++)for(let n=0;n<4;n++){let a=240+Math.floor(r()*12);e.fillStyle=`rgb(${a},${a},${a-3})`,e.fillRect(n*i+2,t*i+2,i-4,i-4)}od(e,t,n,r,900,[`rgba(0,0,0,.06)`,`rgba(255,255,255,.5)`],[1,2])})),dd=()=>ad(Yl(256,256,(e,t,n)=>{let r=Ju(`paver`);e.fillStyle=`#a9a39a`,e.fillRect(0,0,t,n);let i=t/3,a=n/6;for(let t=0;t<6;t++)for(let n=-1;n<4;n++){let o=n*i+(t%2?i/2:0),s=t*a,c=196+Math.floor(r()*22);e.fillStyle=`rgb(${c},${c-6},${c-14})`,e.fillRect(o+2,s+2,i-4,a-4)}od(e,t,n,r,900,[`rgba(90,84,76,.18)`,`rgba(255,255,255,.2)`],[1,2])}));function fd(e,t,n,r){return ad(Yl(128,256,(i,a,o)=>{let s=Ju(r);i.fillStyle=e,i.fillRect(0,0,a,o),od(i,a,o,s,1400,[`rgba(0,0,0,.14)`,`rgba(255,255,255,.12)`],[1,2]),i.fillStyle=t,i.fillRect(a/2-3,0,6,o*.5),n&&(i.fillStyle=n,i.fillRect(6,0,4,o),i.fillRect(a-10,0,4,o))}))}var pd=()=>fd(`#55585e`,`rgba(255,255,255,.75)`,`rgba(255,255,255,.55)`,`road`),md=()=>fd(`#b56459`,`rgba(255,236,170,.9)`,null,`cycle`),hd=()=>ad(Yl(64,64,(e,t,n)=>{e.fillStyle=`#ffffff`,e.fillRect(0,0,t,n),e.fillStyle=`#e4e2dd`,e.fillRect(0,n-6,t,6);let r=e.createLinearGradient(0,14,0,46);r.addColorStop(0,`#6f8093`),r.addColorStop(1,`#4d5a69`),e.fillStyle=r,e.fillRect(12,14,t-24,n-30),e.fillStyle=`rgba(255,255,255,.35)`,e.fillRect(12,14,t-24,4)}));function gd(){let e=Yl(128,128,e=>{let t=e.createImageData(128,128),n=[[3,1,.9,0],[-2,3,.7,1.3],[5,-2,.45,2.1],[1,6,.35,.4],[7,3,.25,2.9]],r=(e,t)=>n.reduce((n,[r,i,a,o])=>n+a*Math.sin((r*e+i*t)/128*Math.PI*2+o),0);for(let e=0;e<128;e++)for(let n=0;n<128;n++){let i=r(n+1,e)-r(n-1,e),a=r(n,e+1)-r(n,e-1),o=-i*.9,s=-a*.9,c=Math.hypot(o,s,1),l=(e*128+n)*4;t.data[l]=(o/c*.5+.5)*255,t.data[l+1]=(s/c*.5+.5)*255,t.data[l+2]=(1/c*.5+.5)*255,t.data[l+3]=255}e.putImageData(t,0,0)});return e.colorSpace=``,ad(e)}var _d={top:`#86b3e3`,haze:`#dfe8ef`},vd=()=>Yl(4,256,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,_d.top),r.addColorStop(.75,`#c4d8ea`),r.addColorStop(1,_d.haze),e.fillStyle=r,e.fillRect(0,0,t,n)}),yd=`
  vec4 rlW = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    rlW = instanceMatrix * rlW;
  #endif
  vRlW = (modelMatrix * rlW).xyz;`;function bd(e){e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vRlW;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>${yd}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRlW;`)}function xd(e,t,n){return e.onBeforeCompile=e=>{bd(e),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
float rlHash(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float rlNoise(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(rlHash(i), rlHash(i + vec2(1.0, 0.0)), u.x), mix(rlHash(i + vec2(0.0, 1.0)), rlHash(i + vec2(1.0, 1.0)), u.x), u.y); }`).replace(`#include <map_fragment>`,`#include <map_fragment>
  { float n = .6 * rlNoise(vRlW.xz * .21 + 3.1) + .4 * rlNoise(vRlW.xz * .73); diffuseColor.rgb *= mix(${t.toFixed(3)}, ${n.toFixed(3)}, n); }`)},e.customProgramCacheKey=()=>`rl-tint-${t}-${n}`,e}function Sd(e,t){return e.onBeforeCompile=e=>{bd(e),e.uniforms.uRlFade=t.uRlFade,e.uniforms.uRlFadeR=t.uRlFadeR;let n=`
uniform vec3 uRlFade;
uniform vec2 uRlFadeR;
varying vec4 vRlClip;
varying vec4 vRlAv;
varying vec2 vRlK;`;e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>${n}`).replace(`#include <project_vertex>`,`#include <project_vertex>
  vRlClip = gl_Position;
  vRlAv = projectionMatrix * viewMatrix * vec4(uRlFade, 1.0);
  vRlK = vec2(projectionMatrix[1][1] / projectionMatrix[0][0], projectionMatrix[1][1]);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>${n}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
  if (vRlAv.w > 0.0 && distance(vRlW, cameraPosition) < distance(uRlFade, cameraPosition) - 0.6) {
    vec2 dd = vRlClip.xy / vRlClip.w - vRlAv.xy / vRlAv.w;
    vec2 rr = uRlFadeR * vRlK.y / vRlAv.w;          // 타원 반지름(화면 세로 단위)
    float e = length(vec2(dd.x * vRlK.x / rr.x, dd.y / rr.y));
    float k = 1.0 - smoothstep(.7, 1.0, e);
    float dth = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    if (k * .82 > dth) discard;
  }`)},e.customProgramCacheKey=()=>`rl-xray2`,e}function Cd(e,t,n){let r=Ju(n),i=e.attributes.position,a=new Map;for(let e=0;e<i.count;e++){let n=`${i.getX(e).toFixed(4)},${i.getY(e).toFixed(4)},${i.getZ(e).toFixed(4)}`,o=a.get(n);o||(o=[(r()-.5)*t,(r()-.5)*t,(r()-.5)*t],a.set(n,o)),i.setXYZ(e,i.getX(e)+o[0],i.getY(e)+o[1],i.getZ(e)+o[2])}return e.computeVertexNormals(),e}function wd(e){let t={uRlFade:{value:new q(e.entrance.x,.9,e.entrance.z)},uRlFadeR:{value:new G(.75,1.15)}},n=null,r=e=>new Q({roughness:.95,envMapIntensity:.55,...e});return{terrain(i){let a=(e,t,n,r={})=>{if(!e)return;t.polygonOffset=n!==0,t.polygonOffsetFactor=-n*10,t.polygonOffsetUnits=-n*10;let a=new Y(e,t);a.position.y=n,a.castShadow=!!r.cast,a.receiveShadow=!0,r.name&&(a.name=r.name),i.add(a)},o=e.bounds,s=new Xr(o.maxX-o.minX+320,o.maxZ-o.minZ+320).rotateX(-Math.PI/2);s.translate((o.minX+o.maxX)/2,0,(o.minZ+o.maxZ)/2),a(zu(s,4),xd(r({map:cd()}),.86,1.08),ku.ground);let c=(e,t)=>{let n=Ru(e,(e,t)=>Nu(e,t,0));return n&&zu(n,t)};a(c(e.sport??[],td(e).length?2.4:3),xd(r({color:`#bcae90`,map:td(e).length?ud():ld(`sport`)}),.92,1.05),ku.sport),a(c(e.sand??[],2),xd(r({color:`#e8d6a0`,map:ld(`sand`)}),.93,1.05),ku.sand),a(c(e.park,2.6),xd(r({map:sd()}),.8,1.12),ku.park),a(c(e.track??[],1.5),r({color:`#c0563d`,map:ld(`track`)}),ku.track),a(Ru(Qu(e),(e,t)=>Fu(e,t,.2,0)),r({color:`#cbc5b4`,roughness:.95}),ku.water+.008),n=gd(),a(c(e.water,9),r({color:`#3a7399`,roughness:.3,metalness:.05,envMapIntensity:.9,normalMap:n,normalScale:new G(.2,.2)}),ku.water);let l=(e,t)=>Ru(e,(e,n)=>Bu(e,n.line,n.w,0,t(n.w)));a(l(e.roads,e=>e*5),r({map:pd(),roughness:.9}),ku.road),a(l(e.paths.filter(e=>e.kind===`cycle`),e=>e*4),r({map:md(),roughness:.9}),ku.cycle),a(l(e.paths.filter(e=>e.kind===`foot`),e=>e*1.6),r({map:dd(),roughness:.92}),ku.foot);let u=[`#f2efe7`,`#e8e2d4`,`#dedad2`,`#ece6d8`,`#d9dde2`,`#efe9df`],d=Ju(`bld:${e.placeId}`),f=new ju,p=new ju;for(let t of e.buildings){let e=new J(u[Math.floor(d()*u.length)]);f.color=[e.r,e.g,e.b],Vu(f,t.poly,t.h,.16);let n=e.clone().multiplyScalar(.62);p.color=[n.r,n.g,n.b],Hu(p,t.poly,t.h)}if(f.pos.length){let e=hd();e.repeat.set(1,1),a(f.geometry(),Sd(r({map:e,vertexColors:!0,roughness:.85}),t),0,{cast:!0,name:`building-walls`}),a(p.geometry(),Sd(r({vertexColors:!0,roughness:.9}),t),0,{cast:!0,name:`building-roofs`})}},decor(n){let i=new Uo;i.name=`decor`;let a=rd(e,n),o=id(e,n,a),s=new Tn,c=(e,t,n,r,a=!0)=>{let o=new Uo;if(o.name=r,i.add(o),!n.length){e.dispose(),t.dispose();return}let c=new Map;for(let e of n){let t=`${Math.floor(e.x/24)},${Math.floor(e.z/24)}`,n=c.get(t);n?n.push(e):c.set(t,[e])}for(let n of c.values()){let r=new ss(e,t,n.length);n.forEach((e,t)=>{s.position.set(e.x,0,e.z),s.rotation.set(0,e.ry??0,0);let n=e.s??1;s.scale.set(n,n,n),s.updateMatrix(),r.setMatrixAt(t,s.matrix),e.color&&r.setColorAt(t,e.color)}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),r.castShadow=a,r.receiveShadow=!0,o.add(r)}},l=(e,t)=>{let n=e.index?e.toNonIndexed():e,r=new J(t),i=n.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a[e*3]=r.r,a[e*3+1]=r.g,a[e*3+2]=r.b;return n.setAttribute(`color`,new Jn(a,3)),n},u=`#6b4f3a`,d=(e=1)=>new Vs(.045,.07,.62,6).scale(1,e,1).translate(0,.31*e,0),f=[`#ffffff`,`#e6f2d6`,`#f7fbe6`,`#d9e6cc`,`#fff6dc`,`#eef4ff`],p=e=>new J(f[Math.floor(e*f.length)%f.length]).multiplyScalar(.82+e*7%1*.28),m=()=>Sd(r({vertexColors:!0,flatShading:!0,roughness:.9}),t),h=e=>o.filter(t=>t.kind===e).map(e=>({...e,color:p(e.tint)}));return c(Uu([l(d(),u),l(Cd(new kc(.46,1),.12,`crown`).scale(1,.88,1).translate(0,.98,0),`#62a04a`)]),m(),h(0),`tree-round`),c(Uu([l(d(),u),l(new Hs(.42,.78,7).translate(0,.82,0),`#3a7442`),l(new Hs(.3,.66,7).translate(0,1.22,0),`#3a7442`)]),m(),h(1),`tree-conifer`),c(Uu([l(d(1.2),u),l(Cd(new Hs(.3,1.55,7,2).translate(0,1.15,0),.05,`tall`),`#5e8a3a`)]),m(),h(2),`tree-tall`),c(Uu([new Vs(.022,.03,.95,6).translate(0,.475,0),new Tr(.05,.05,.05).translate(0,.96,0)]),r({color:`#7a828c`,roughness:.45,metalness:.4}),a.lamps,`lamp-poles`),c(new Nc(.065,8,6).translate(0,1.02,0),new Q({color:`#fff3d6`,emissive:`#ffd58a`,emissiveIntensity:.7,roughness:.4}),a.lamps,`lamp-heads`,!1),c(Uu([new Tr(.46,.035,.15).translate(0,.19,0),new Tr(.46,.1,.025).translate(0,.29,-.07),new Tr(.035,.19,.14).translate(-.19,.095,0),new Tr(.035,.19,.14).translate(.19,.095,0)]),r({color:`#9a6a42`,roughness:.85}),a.benches,`benches`),i},atmosphere(e){let t=e.background,n=e.fog,r=vd();return e.background=r,e.fog=new Zo(_d.haze,.0047),()=>{e.background=t,e.fog=n,r.dispose()}},tick(e,r){n&&(n.offset.x+=e*.012,n.offset.y-=e*.007),t.uRlFade.value.set(r.x,.9,r.z)}}}var Td=`#2f5bff`,Ed=`#e0a62b`,Dd=1.4,Od=1.1,kd={w:1.6,d:1.3};function Ad(e){return Math.min(24,e.tentSpots.length)}function jd(e){return{x:e.x-Math.sin(e.ry)*Dd,z:e.z-Math.cos(e.ry)*Dd}}function Md(e,t){let n=n=>{let i=Jl(e,n);n.x=i.x,n.z=i.z;for(let e of t){let t=n.x-e.x,r=n.z-e.z,i=Math.hypot(t,r);if(i<Od){let a=Od/(i||1);n.x=e.x+t*a,n.z=e.z+r*a}}let a=Jl(e,n,r);return n.x=a.x,n.z=a.z,n},r=(e,n)=>t.every(t=>Math.hypot(e-t.x,n-t.z)>=Od),i=Ou(Kl(e),t.map(e=>({x:e.x,z:e.z,r:Od})));return{clamp:n,planner:i,tapTo:(e,t,r)=>{let a=n(r.clone().setY(0)),o=i.route(t,a);o?e.goTo(new q(o.end.x,0,o.end.z),o.via):e.goTo(t.clone())}}}function Nd(e,t){let n=new Uo,r=[],i=()=>{for(;r.length;)r.pop()();mu(n)};try{return{...Pd(e,t,n,r),dispose:i}}catch(e){throw i(),e}}function Pd(e,t,n,r){let i=t.map,a=new Uo;a.name=`terrain`,n.add(a);let o=(e,t,n,r={})=>{if(!e)return;let i=new Y(e,new Q({color:t,roughness:r.rough??.95,polygonOffset:!0,polygonOffsetFactor:-n*10,polygonOffsetUnits:-n*10}));i.position.y=n,i.castShadow=!!r.cast,i.receiveShadow=r.receive!==!1,a.add(i)},s=qu(i)?wd(i):null;if(s)s.terrain(a);else{let e=i.bounds,t=new Xr(e.maxX-e.minX+120,e.maxZ-e.minZ+120).rotateX(-Math.PI/2);t.translate((e.minX+e.maxX)/2,0,(e.minZ+e.maxZ)/2),o(t,`#d9d3c0`,ku.ground),o(Ru(i.sport??[],(e,t)=>Nu(e,t,0)),`#bcae90`,ku.sport),o(Ru(i.sand??[],(e,t)=>Nu(e,t,0)),`#e8d6a0`,ku.sand),o(Ru(i.park,(e,t)=>Nu(e,t,0)),`#79b068`,ku.park),o(Ru(i.track??[],(e,t)=>Nu(e,t,0)),`#c0563d`,ku.track),o(Ru(i.water,(e,t)=>Nu(e,t,0)),`#4a8fcb`,ku.water,{rough:.35}),o(Ru(i.roads,(e,t)=>Fu(e,t.line,t.w,0)),`#6d7078`,ku.road),o(Ru(i.paths.filter(e=>e.kind===`cycle`),(e,t)=>Fu(e,t.line,t.w,0)),`#d98f88`,ku.cycle),o(Ru(i.paths.filter(e=>e.kind===`foot`),(e,t)=>Fu(e,t.line,t.w,0)),`#c7ccd3`,ku.foot)}o(Ru(i.bridges,(e,t)=>Iu(e,t.line,t.w,(e,t)=>ql(i,e,t))),`#b9a58a`,0,{cast:!0}),s||o(Ru(i.buildings,(e,t)=>Lu(e,t.poly,t.h)),`#f4f2ee`,0,{cast:!0,rough:.9});let c=new Q({color:`#c9ced6`,metalness:.6,roughness:.35}),l=new Uo;n.add(l);let u=i.entrance.x,d=i.entrance.z,f=[[0,-1.3],[1.5,0],[-1.5,0],[0,1.3]].find(([e,t])=>ql(i,u+e,d+t)&&ql(i,u+e-1,d+t)&&ql(i,u+e+1,d+t))??[0,-1.3];l.position.set(u+f[0],0,d+f[1]);for(let e of[-1.05,1.05]){let t=new Y(new Vs(.06,.06,1.05,10),c);t.position.set(e,.52,0),t.castShadow=!0,l.add(t)}let p=new Y(new Xr(2.4,.62),new Q({map:nu(t.placeName,`크루 천막을 찾아가 보세요`),roughness:.8}));p.position.set(0,.92,0),l.add(p);let m=Nl(t.crews,Ad(i)).shown,h=Pl(m,Ad(i)),g=h.map(e=>i.tentSpots[e]),_=[],v={[Td]:new Q({color:Td,roughness:.8}),[Ed]:new Q({color:Ed,roughness:.8})},y=new Q({color:`#f3f1ec`,roughness:.9}),b=new Hs(1.35,.95,4),x=new Tr(kd.w,.8,kd.d),S=new Vs(.04,.04,3.2,8),C=new Xr(1.1,.69),w=new Xr(1.3,1.3),T=[],E=[],D=[];m.forEach((i,a)=>{let o=g[a],s=i.myStatus===`member`,l=s?Td:Ed,u=jd(o),d=new Uo;d.name=`tent-${a}`,d.position.set(u.x,0,u.z),d.rotation.y=o.ry;let f=new Y(x,y);f.position.y=.4,f.castShadow=!0,f.receiveShadow=!0,d.add(f);let p=new Y(b,v[l]);p.position.y=1.27,p.rotation.y=Math.PI/4,p.castShadow=!0,d.add(p);let m=new Y(S,c);m.position.set(.95,1.6,.3),m.castShadow=!0,d.add(m);let O=i.logoPath&&t.logoUrl?t.logoUrl(i.logoPath):null,k=new Q({map:O?iu(i.name,l,O):ru(i.name,l),roughness:.9}),A=new Uo;A.position.set(.95,0,.3),O&&(A.rotation.y=-o.ry),d.add(A);let j=O?w:C,M=O?.66:.55,N=O?2.55:2.85,P=new Y(j,k);P.name=O?`logo-flag`:`flag`,P.position.set(M,N,0),A.add(P);let ee=new Y(j,k);ee.position.set(M,N,-.005),ee.rotation.y=Math.PI,A.add(ee),P.userData.crewId=ee.userData.crewId=i.crewId,T.push(P,ee),_.push({crewId:i.crewId,spot:h[a],logo:!!O}),n.add(d),D.push({x:d.position.x,z:d.position.z});let F=new Tn;F.position.set(d.position.x,1.45,d.position.z),n.add(F);let te=lu(e.tagLayer,i.name,s?`내 크루`:void 0,()=>t.onSelect(i.crewId));r.push(()=>te.remove()),s||(te.el.style.background=Ed,te.el.style.color=`#151b2b`),E.push({tag:te,at:F})}),s&&(n.add(s.decor(i.tentSpots.map(jd))),r.push(s.atmosphere(e.scene)));let O=ou(t.me);O.position.set(t.start?.x??u,0,t.start?.z??d),O.rotation.y=t.start?.ry??Math.PI,n.add(O);let k=Md(i,D),A=yu(n,O,k.clamp);r.push(()=>A.dispose()),e.scene.add(n),r.push(()=>e.scene.remove(n));let j=lu(e.tagLayer,`${t.me.nickname} (나)`);r.push(()=>j.remove()),j.el.style.background=`#151b2b`;let M=e.scene.children.find(e=>e.isDirectionalLight),N=M?M.position.clone():new q;if(M){let t={pos:M.position.clone(),target:M.target.position.clone()};e.scene.add(M.target),r.push(()=>{M.position.copy(t.pos),M.target.position.copy(t.target),M.target.updateMatrixWorld(!0),e.scene.remove(M.target),M.updateMatrixWorld(!0)})}let P=new xl,ee=new G,F=new Wr(new q(0,1,0),0),te=new q,I={pos:new q,look:new q},L=new q,ne=new q,R=pu(t.zoom??1),re=()=>{let t=e.camera.aspect<1?1.7:1;I.pos.set(O.position.x,13*t*R,O.position.z+12*t*R),I.look.set(O.position.x,.6,O.position.z+3.2*t)};re(),L.copy(I.pos),ne.copy(I.look);let z=-1,ie=NaN,ae=NaN,oe=NaN,B=0,se=0;return{debugAvatarPos(){return{x:O.position.x,z:O.position.z}},debugTents(){return _.map(e=>({...e}))},zoomBy(e){return R=pu(R*e),R},onTap(n,r){ee.set(n,r),P.setFromCamera(ee,e.camera);let i=P.intersectObjects(T,!1)[0];i?t.onSelect(i.object.userData.crewId):P.ray.intersectPlane(F,te)&&k.tapTo(A,O.position,te)},tick(n,r){A.step(n,r),s?.tick(n,O.position);let i=Ml(O.position,g);i!==z&&(z=i,i>=0&&t.onSelect(m[i].crewId)),re();let a=Math.min(1,n*3.5);if(L.lerp(I.pos,a),ne.lerp(I.look,a),e.camera.position.copy(L),e.camera.lookAt(ne),e.camera.updateMatrixWorld(),M&&(M.position.copy(O.position).add(N),M.target.position.copy(O.position)),j.follow(O,e.camera,e.size.w,e.size.h),L.x!==ie||L.y!==ae||L.z!==oe||e.size.w!==B||e.size.h!==se){ie=L.x,ae=L.y,oe=L.z,B=e.size.w,se=e.size.h;for(let t of E)t.tag.follow(t.at,e.camera,e.size.w,e.size.h)}}}}var Fd,Id,Ld,Rd,zd=Object.is,Bd=0,Vd=[],Hd=[],Ud=r,Wd=Ud.__b,Gd=Ud.__r,Kd=Ud.diffed,qd=Ud.__c,Jd=Ud.unmount,Yd=Ud.__;function Xd(e,t){Ud.__h&&Ud.__h(Id,e,Bd||t),Bd=0;var n=Id.__H||(Id.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function $(e){return Bd=1,Zd(lf,e)}function Zd(e,t,n){var r=Xd(Fd++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):lf(void 0,t),function(e){var t=(r.__N||r.__)[0],n=r.t(t,e);zd(t,n)||(r.__N=[n,r.__[1]],r.__c.setState({}))}],r.__c=Id,!Id.__f)){Id.__f=!0;var i=Id.shouldComponentUpdate;Id.shouldComponentUpdate=function(e,t,n){var r=this.__H;if(!r)return!0;var a=!1,o=this.props!=e;if(r.__.some(function(e){e.__N&&(a=!0,zd(e.__[0],e.__N[0])||(o=!0))}),i){var s=i.call(this,e,t,n);return a?s||o:s}return!a||o}}return r.__}function Qd(e,t){var n=Xd(Fd++,3);!Ud.__s&&cf(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,Id.__H.__h.push(n))}function $d(e){return Bd=5,ef(function(){return{current:e}},[])}function ef(e,t){var n=Xd(Fd++,7);return cf(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function tf(){var e;do{for(;e=Hd.shift();)try{of(e)}catch(t){Ud.__e(t,{__:(e=e.__P)&&e.__v})}for(;e=Vd.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(of),t.__h.some(sf),t.__h=[]}catch(n){t.__h=[],Ud.__e(n,e.__v)}}}while(Hd.length)}Ud.__b=function(e){Id=null,Wd&&Wd(e)},Ud.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Yd&&Yd(e,t)},Ud.__r=function(e){Gd&&Gd(e),Fd=0;var t=(Id=e.__c).__H;t&&(Ld==Id?Id.__h=[]:(t.__h.some(of),t.__h.some(sf),Fd=0),t.__h=[],t.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),Ld=Id},Ud.diffed=function(e){Kd&&Kd(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&af(Vd.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),Ld=Id=null},Ud.__c=function(e,t){t.some(function(e){try{e.__h.some(of),e.__h=e.__h.filter(function(e){return!e.__||sf(e)})}catch(t){e.__h=[function(){throw t}]}}),qd&&qd(e,t)},Ud.unmount=function(e){Jd&&Jd(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n&&=n.__c}r.__P=n,af(Hd.push(r))}else of(r)}catch(e){t=e}}),r.__H=void 0,t&&Ud.__e(t,r.__v))};var nf=typeof requestAnimationFrame==`function`;function rf(e){var t,n=function(){clearTimeout(r),nf&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);nf&&(t=requestAnimationFrame(n))}function af(e){e!=1&&Rd==Ud.requestAnimationFrame||((Rd=Ud.requestAnimationFrame)||rf)(tf)}function of(e){var t=Id,n=e.__c;typeof n==`function`&&(e.__c=void 0,n()),Id=t}function sf(e){var t=Id;e.__c=e.__(),Id=t}function cf(e,t){return!e||e.length!=t.length||t.some(function(t,n){return!zd(t,e[n])})}function lf(e,t){return typeof t==`function`?t(e):t}var uf=`medal-photos`,df=`cert-photos`,ff={caseType:`hex`,body:`#161616`,text:`#F4A925`,route:`#F4A925`,led:!1},pf=e=>({metal:e.metal,shape:e.shape,seed:e.seed,photoPath:e.photo_path,look:{caseType:e.case_type,body:e.body,text:e.text_color,route:e.route,led:e.led}}),mf=e=>({case_type:e.caseType,body:e.body,text_color:e.text,route:e.route,led:e.led});function hf(e,t){return t.record.raceDate.localeCompare(e.record.raceDate)||t.record.createdAt.localeCompare(e.record.createdAt)}async function gf(){let e=await k();return _(await I.from(`race_records`).select(`id, race_name, race_date, category, time_sec, created_at, cert_path, crew_board_hidden(crews(name)), medals(metal, shape, case_type, body, text_color, route, led, seed, photo_path)`).eq(`user_id`,e)).map(e=>({record:{id:e.id,raceName:e.race_name,raceDate:e.race_date,category:e.category,timeSec:e.time_sec,createdAt:e.created_at},medal:e.medals?pf(e.medals):null,cert:e.cert_path,hiddenIn:(e.crew_board_hidden??[]).flatMap(e=>e.crews?[e.crews.name]:[])})).sort(hf)}async function _f(e){let t={race_name:e.raceName,race_date:e.raceDate,category:e.category,time_sec:e.timeSec},n=e.id?I.from(`race_records`).update(t).eq(`id`,e.id).select(`id`).single():I.from(`race_records`).insert(t).select(`id`).single();return _(await n).id}async function vf(e,t){_(await I.from(`medals`).update({metal:t.metal,shape:t.shape}).eq(`record_id`,e).select(`record_id`)).length||_(await I.from(`medals`).insert({record_id:e,metal:t.metal,shape:t.shape,...mf(ff),seed:Math.floor(Math.random()*9973)}))}var yf=async(e,t=uf)=>{e&&await I.storage.from(t).remove([e]).catch(()=>{})};async function bf(e,t){_(await I.from(`medals`).delete().eq(`record_id`,e)),await yf(t)}async function xf(e,t,n=null){_(await I.from(`race_records`).delete().eq(`id`,e)),await yf(t),await yf(n,df)}async function Sf(e,t){_(await I.from(`medals`).update(mf(t)).eq(`record_id`,e))}async function Cf(e,t,n,r,i,a){let o=`${await k()}/${t}-${Date.now().toString(36)}.${r}`;if((await I.storage.from(e).upload(o,n,{contentType:n.type||`image/webp`,upsert:!1,cacheControl:`31536000`})).error)return null;try{_(await a(o))}catch{return await yf(o,e),null}return i&&i!==o&&await yf(i,e),o}function wf(e,t,n){return Cf(uf,e,t,t.type===`image/png`?`png`:`webp`,n,t=>I.from(`medals`).update({photo_path:t}).eq(`record_id`,e))}function Tf(e,t,n){return Cf(df,e,t,t.type===`image/jpeg`?`jpg`:`webp`,n,t=>I.from(`race_records`).update({cert_path:t}).eq(`id`,e))}async function Ef(e,t){_(await I.from(`race_records`).update({cert_path:null}).eq(`id`,e)),await yf(t,df)}async function Df(e){try{let{data:t,error:n}=await I.storage.from(df).createSignedUrl(e,3600);return n||!t?null:t.signedUrl}catch{return null}}async function Of(e,t){_(await I.from(`medals`).update({photo_path:null}).eq(`record_id`,e)),await yf(t)}async function kf(e){let t=new Map;if(!e.length)return t;try{let{data:n,error:r}=await I.storage.from(uf).createSignedUrls(e,3600);if(r||!n)return t;for(let e of n)e.path&&e.signedUrl&&!e.error&&t.set(e.path,e.signedUrl)}catch{}return t}var Af={operator:`레코브랩(RECOV LAB)`,officer:`이승우`,email:`boneul_official@naver.com`};function jf(){return Object.values(Af).filter(e=>/^\[.*\]$/.test(e))}var Mf=Af,Nf=`Supabase Pte. Ltd.`,Pf=`GitHub, Inc.`,Ff={title:`런라커 개인정보 처리방침`,intro:`런라커의 운영자는 ${Mf.operator}입니다. 운영자는 「개인정보 보호법」에 따라 이용자의 개인정보를 지키고, 개인정보와 관련한 고충을 빠르게 처리하려고 이 처리방침을 둡니다. 런라커는 광고를 붙이지 않고, 개인정보를 팔거나 마케팅에 쓰지 않습니다.`,summary:[{label:`모으는 정보`,value:`카카오 회원번호, 런라커 닉네임, 이용자가 직접 넣은 기록 · 사진`},{label:`제3자 제공`,value:`없음`},{label:`맡기는 곳(국외 포함)`,value:`Supabase(저장 · 로그인), GitHub(웹페이지 전달)`},{label:`문의`,value:Mf.email}],sections:[{id:`purpose`,title:`1. 개인정보를 쓰는 목적`,blocks:[{kind:`list`,items:[`회원 가입 · 로그인과 본인 확인(카카오 로그인)`,`서비스 제공: 내 라커(대회 기록 · 메달 진열), 크루 만들기 · 가입 · 운영, 크루 전광판 · 명예의 전당, 공원 깃발`,`부정 이용 막기와 신고 처리(크루 로고 신고 등)`,`문의 · 불만 처리와 탈퇴 처리`]},{kind:`p`,text:`위 목적 밖으로 쓰지 않으며, 목적이 바뀌면 미리 알리고 필요한 경우 다시 동의를 받습니다.`}]},{id:`items`,title:`2. 처리하는 개인정보 항목`,blocks:[{kind:`table`,head:[`구분`,`항목`,`받는 때`,`근거`],rows:[[`카카오 로그인(필수)`,`카카오 회원번호`,`가입할 때 카카오에서 받음`,`계약 이행(법 제15조 제1항 제4호)`],[`카카오 로그인(선택)`,`카카오 닉네임, 프로필 사진 주소, 카카오계정 이메일`,`카카오 동의 화면에서 동의한 항목만`,`동의(법 제15조 제1항 제1호)`],[`처음 설정(필수)`,`런라커 닉네임, 캐릭터 셔츠 · 머리 색, 만 14세 이상 확인 시각, 약관 판 · 동의 시각`,`처음 설정할 때`,`계약 이행`],[`내 기록(넣을 때만)`,`대회 이름 · 날짜 · 종목 · 기록, 메달 모양 · 색 · 꾸미기, 메달 사진, 기록증 사진`,`이용자가 넣을 때`,`계약 이행`],[`크루(쓸 때만)`,`크루 이름 · 종목 · 소개 · 정기런 · 모임 공원 · 로고, 가입한 크루 · 역할 · 가입 시각, 가입 신청 · 내보냄 기록, 공원 깃발 자리, 로고 신고 내역, 전광판에서 내린 기록`,`크루를 만들거나 들어가거나 쓸 때`,`계약 이행`],[`자동으로 생기는 정보`,`접속 IP 주소, 브라우저 · 기기 정보, 접속 시각, 서버 요청 기록`,`서비스를 쓸 때`,`안전한 운영(법 제15조 제1항 제6호)`]]},{kind:`list`,items:[`카카오 선택 항목(닉네임 · 프로필 사진 · 이메일)은 런라커 화면에 쓰지 않지만, 로그인 서비스(Supabase)가 카카오에서 받은 값을 함께 저장합니다. 동의하지 않아도 가입과 이용에 지장이 없습니다.`,`메달 사진의 배경 지우기는 이용자의 기기 안에서 합니다. 원본 사진은 서버로 보내지 않고, 오려 낸 메달 그림만 올립니다.`,`기록증 사진은 기기에서 크기를 줄여 다시 저장한 뒤 올립니다. 이때 사진 속 위치(GPS) 같은 촬영 정보는 빠집니다. 기록증에는 실명 · 배번이 찍혀 있을 수 있어, 본인과 내가 속한 크루의 크루장 · 운영진만 볼 수 있습니다.`,`주민등록번호 같은 고유식별정보, 결제 정보, 비밀번호는 받지 않습니다.`]}]},{id:`children`,title:`3. 만 14세 미만 아동`,blocks:[{kind:`p`,text:`런라커는 만 14세 이상만 가입할 수 있습니다. 처음 설정에서 만 14세 이상인지 확인하며, 만 14세 미만이 가입한 것을 알게 되면 그 계정과 정보를 바로 지웁니다.`}]},{id:`retention`,title:`4. 보유 기간과 탈퇴`,blocks:[{kind:`list`,items:[`회원 정보와 이용자가 넣은 정보는 탈퇴할 때까지 보관합니다.`,`탈퇴 방법: 런라커 「내 계정」 → 「탈퇴하기」를 누르면 계정과 정보를 바로 지웁니다. 이때 카카오 연결도 함께 끊습니다.`,`카카오계정의 「연결된 서비스 관리」에서 런라커의 연결 끊기를 하거나 카카오계정을 탈퇴해도, 카카오가 런라커에 알려 주어 바로 지웁니다. 13번 문의처로 요청해도 지웁니다.`,`함께 지우는 것: 프로필, 대회 기록, 메달, 메달 · 기록증 사진, 크루 가입 정보, 전광판 순위.`,`크루장이던 크루는 가장 먼저 들어온 운영진에게(운영진이 없으면 가장 먼저 들어온 크루원에게) 크루장 자리를 넘깁니다. 혼자인 크루는 지웁니다.`,`내가 올린 크루 로고는 크루의 것이라 크루에 남고, 올린 사람 표시만 지웁니다.`,`접속 기록은 Supabase에 현재 1일 동안 남고, GitHub 접속 기록은 GitHub 정책에 따릅니다.`,`결제 · 거래가 없어 법령에 따라 따로 보관하는 정보는 없습니다.`,`지운 정보는 되살릴 수 없습니다. 다시 카카오로 시작하면 새 계정으로 가입됩니다.`]}]},{id:`destroy`,title:`5. 파기 절차와 방법`,blocks:[{kind:`p`,text:`보유 기간이 끝나거나 탈퇴하면 바로 파기합니다. 데이터베이스의 정보는 되살릴 수 없게 지우고, 사진 파일은 저장소에서 지웁니다. 종이로 출력해 두는 개인정보는 없습니다.`}]},{id:`provide`,title:`6. 다른 이용자에게 보이는 정보와 제3자 제공`,blocks:[{kind:`p`,text:`런라커는 개인정보를 다른 회사나 사람에게 팔거나 넘기지 않습니다(제3자 제공 없음). 법령에 특별한 규정이 있거나 수사기관이 법령이 정한 절차로 요구하는 경우만 예외입니다. 다만 크루 기능을 쓰면 아래 정보가 다른 이용자에게 보입니다.`},{kind:`table`,head:[`누구에게`,`보이는 정보`],rows:[[`같은 크루의 크루원`,`닉네임, 캐릭터, 크루 안 역할, 메달 기록 · 메달 사진, 대표 기록 1개, 전광판 · 명예의 전당 순위(닉네임 · 종목 · 기록 · 대회 이름 · 날짜)`],[`내가 속한 크루의 크루장 · 운영진`,`기록증 사진(전광판에 올릴 기록 확인용)`],[`런라커 이용자 누구나`,`크루 이름 · 소개 · 정기런 · 로고 · 공원 깃발 자리(크루 로고 그림은 주소를 아는 누구나 볼 수 있음)`]]}]},{id:`outsourcing`,title:`7. 처리 위탁`,blocks:[{kind:`table`,head:[`맡는 곳`,`맡긴 일`,`기간`],rows:[[`${Nf} (데이터 센터: Amazon Web Services 서울 리전)`,`회원 정보 · 기록 · 사진 저장, 카카오 로그인 처리, 서버 기능 실행, 접속 기록`,`탈퇴할 때까지 또는 위탁 계약이 끝날 때까지`],[Pf,`런라커 웹페이지 전달(호스팅), 접속 기록`,`GitHub 정책에 따름`]]},{kind:`p`,text:`카카오는 위탁 받는 곳이 아니라 이용자가 직접 동의해 쓰는 로그인 수단입니다. 카카오가 처리하는 정보는 카카오 개인정보 처리방침을 따릅니다. 런라커에서 탈퇴하면 연결을 끊으려고 카카오에 카카오 회원번호를 보냅니다. 맡기는 곳이 바뀌면 이 처리방침으로 알립니다.`}]},{id:`overseas`,title:`8. 국외 이전`,blocks:[{kind:`p`,text:`런라커 정보는 대한민국 서울의 데이터 센터에 저장하지만, 맡는 곳이 외국 회사라서 운영 · 장애 대응 중 외국에서 접근할 수 있습니다. 그래서 국외 이전으로 보고 아래 사항을 알립니다.`},{kind:`table`,head:[``,`Supabase`,`GitHub`],rows:[[`받는 자 · 연락처`,`${Nf} (privacy@supabase.com)`,`${Pf} (privacy@github.com)`],[`나라`,`저장은 대한민국 서울. 운영 · 지원은 싱가포르 · 미국 등에서 접근할 수 있음`,`미국 등 GitHub 서버가 있는 나라`],[`시기와 방법`,`서비스를 쓸 때마다 암호화한 인터넷 통신으로`,`웹페이지를 열 때 인터넷 통신으로`],[`항목`,`2번의 모든 항목`,`접속 IP 주소, 브라우저 정보, 접속 시각, 연 페이지`],[`목적`,`7번의 맡긴 일`,`웹페이지 전달과 보안`],[`기간`,`탈퇴할 때까지(접속 기록은 현재 1일)`,`GitHub 정책에 따름`],[`근거`,`법 제28조의8 제1항 제3호(계약 이행에 필요한 처리 위탁 · 보관으로, 이 처리방침에 공개)`,`법 제28조의8 제1항 제3호`],[`거부 방법과 효과`,`거부할 수 있지만, 그러면 런라커를 쓸 수 없습니다`,`거부할 수 있지만, 그러면 런라커 웹페이지를 열 수 없습니다`]]}]},{id:`security`,title:`9. 안전성 확보 조치`,blocks:[{kind:`list`,items:[`접근 제한: 데이터베이스는 행 단위 권한 규칙으로 본인과 허락된 크루원만 읽고 쓰게 합니다. 서버 관리 키는 서버에만 둡니다.`,`암호화: 모든 통신은 HTTPS로 암호화하고, 저장한 정보는 Supabase가 암호화해 보관합니다.`,`비밀번호를 받지 않습니다(카카오 로그인만 씀).`,`메달 · 기록증 사진은 비공개 저장소에 두고, 1시간만 유효한 주소로 보여 줍니다.`,`개인정보를 다루는 사람을 운영자로 한정하고, 접속 기록으로 이상한 접근을 확인합니다.`]}]},{id:`auto`,title:`10. 자동 수집 장치(쿠키 등)`,blocks:[{kind:`list`,items:[`런라커는 쿠키를 쓰지 않고, 방문 통계 · 광고 도구도 쓰지 않습니다. 맞춤형 광고를 위한 행태정보를 모으지 않습니다.`,`로그인 상태를 유지하려고 브라우저 저장소(localStorage)에 로그인 정보(토큰)를 저장하고, 로그인 전에 연 크루 초대 링크를 잠시 기억합니다.`,`지우는 방법: 로그아웃하거나, 브라우저의 사이트 설정에서 이 사이트의 데이터를 삭제하면 됩니다.`,`메달 사진 배경 지우기를 처음 쓸 때 브라우저가 공개 배포 서버(jsDelivr)에서 계산 프로그램을 받습니다. 이때 접속 IP가 그 서버에 전달될 수 있지만 사진은 보내지 않습니다.`]}]},{id:`sensitive`,title:`11. 민감정보 · 가명정보 · 자동화된 결정`,blocks:[{kind:`list`,items:[`건강 · 사상 같은 민감정보와 고유식별정보는 처리하지 않습니다. 대회 기록은 기록으로만 쓰고 건강 정보로 쓰지 않습니다. 사진에 다른 사람의 얼굴이나 민감한 내용이 찍히지 않게 주의해 주세요.`,`가명정보를 만들거나 쓰지 않습니다.`,`자동화된 결정을 하지 않습니다. 전광판 순위는 기록 순서로 줄 세울 뿐이고, 크루 로고 신고가 3건 모이면 로고를 자동으로 가립니다. 이것은 사람을 평가하는 결정이 아니며, 문의처로 다시 확인을 요청할 수 있습니다.`]}]},{id:`rights`,title:`12. 이용자의 권리와 행사 방법`,blocks:[{kind:`list`,items:[`언제든 내 개인정보의 열람 · 정정 · 삭제 · 처리 정지를 요구하고, 동의를 철회할 수 있습니다(법 제35조 ~ 제37조).`,`대회 기록 · 메달 · 기록증은 「내 기록」에서 직접 고치거나 지울 수 있습니다. 탈퇴(전부 지우기)는 「내 계정」 → 「탈퇴하기」로 바로 할 수 있습니다(4번).`,`그 밖의 요구는 13번 문의처로 보내 주세요. 받은 날부터 10일 안에 처리하고 결과를 알려 드립니다. 법령에 따라 거절할 때는 그 이유를 알려 드립니다.`,`법정대리인이나 위임받은 사람을 통해서도 요구할 수 있습니다(위임장 필요).`,`카카오 선택 항목의 동의를 철회하면, 문의처로 알려 주시면 저장된 값도 지웁니다.`,`다른 사람의 개인정보나 사진을 함부로 올리면 안 됩니다.`]}]},{id:`officer`,title:`13. 개인정보 보호책임자와 문의처`,blocks:[{kind:`table`,head:[`구분`,`내용`],rows:[[`운영자`,Mf.operator],[`개인정보 보호책임자`,Mf.officer],[`문의 · 권리 행사`,Mf.email]]}]},{id:`remedy`,title:`14. 권익침해 구제 방법`,blocks:[{kind:`p`,text:`개인정보 침해로 도움이 필요하면 아래 기관에 분쟁 조정이나 상담을 신청할 수 있습니다.`},{kind:`list`,items:[`개인정보분쟁조정위원회: 국번 없이 1833-6972 (www.kopico.go.kr)`,`개인정보침해신고센터: 국번 없이 118 (privacy.kisa.or.kr)`,`대검찰청: 국번 없이 1301 (www.spo.go.kr)`,`경찰청: 국번 없이 182 (ecrm.police.go.kr)`]}]},{id:`changes`,title:`15. 처리방침 변경`,blocks:[{kind:`p`,text:`이 처리방침은 공개하는 날부터 적용합니다. 내용이 바뀌면 바뀌기 7일 전에(이용자에게 불리하게 바뀌면 30일 전에) 런라커 화면에서 알립니다.`},{kind:`list`,items:[{date:`2026-12-09`,note:`초안(공개 전)`}].map(e=>`${e.date}: ${e.note}`)}]}]},If=`2026-12-09`,Lf=[{date:`2026-12-09`,note:`처음 판`}],Rf=Af,zf={title:`런라커 이용약관`,intro:`런라커는 ${Rf.operator}가 만드는 러닝 크루 · 기록 서비스입니다. 가입하기 전에 아래 약관을 읽어 주세요. 개인정보를 어떻게 다루는지는 개인정보 처리방침에 따로 적었습니다.`,sections:[{id:`purpose`,title:`제1조 (목적)`,blocks:[{kind:`p`,text:`이 약관은 ${Rf.operator}(이하 「운영자」)가 제공하는 런라커 서비스를 이용하는 조건과 절차, 운영자와 이용자의 권리 · 의무를 정합니다.`}]},{id:`definitions`,title:`제2조 (정의)`,blocks:[{kind:`list`,items:[`「서비스」: 운영자가 웹(recovlab.kr/runlocker)으로 제공하는 런라커와 그 기능 전부를 말합니다.`,`「이용자」: 이 약관에 동의하고 가입해 서비스를 쓰는 사람을 말합니다.`,`「크루」: 이용자가 서비스 안에서 만든 러닝 모임을 말합니다. 크루를 만든 사람이나 넘겨받은 사람이 「크루장」, 크루장이 정한 도우미가 「운영진」, 그 밖의 사람이 「크루원」입니다.`,`「게시물」: 이용자가 서비스에 넣거나 올린 대회 기록, 메달 꾸미기 · 사진, 기록증 사진, 닉네임, 크루 이름 · 소개 · 정기런 · 로고, 가입 인사 같은 모든 글과 그림을 말합니다.`]}]},{id:`notice`,title:`제3조 (약관의 게시와 변경)`,blocks:[{kind:`list`,items:[`운영자는 이 약관을 로그인 화면, 처음 설정 화면, 「내 계정」에서 언제든 볼 수 있게 둡니다.`,`운영자는 관련 법을 어기지 않는 범위에서 약관을 바꿀 수 있습니다. 바꿀 때는 바뀌는 내용과 적용일을 적용일 7일 전부터(이용자에게 불리하게 바뀌면 30일 전부터) 서비스 화면에 알립니다.`,`알릴 때 「적용일까지 거부하지 않으면 바뀐 약관에 동의한 것으로 본다」는 점을 함께 알립니다. 이용자가 그때까지 거부하지 않고 계속 쓰면 동의한 것으로 봅니다. 동의하지 않으면 탈퇴할 수 있습니다.`]}]},{id:`signup`,title:`제4조 (가입)`,blocks:[{kind:`list`,items:[`만 14세 이상만 가입할 수 있습니다.`,`카카오 로그인을 한 뒤 처음 설정(닉네임 정하기 · 만 14세 이상 확인 · 이 약관과 개인정보 처리방침 동의)을 마치면 가입이 끝납니다.`,`다른 사람의 카카오계정으로 가입하거나, 만 14세 미만이거나, 이 약관을 어겨 이용이 해지된 사람이 다시 가입하면 운영자는 가입을 거절하거나 나중에 해지할 수 있습니다.`,`카카오계정은 이용자가 직접 관리합니다. 카카오계정이 남에게 쓰여 생긴 일은 운영자의 잘못이 없으면 운영자가 책임지지 않습니다.`]}]},{id:`service`,title:`제5조 (서비스 내용)`,blocks:[{kind:`list`,items:[`내 라커: 대회 기록 넣기, 메달 진열 · 꾸미기, 메달 사진과 기록증 사진 올리기`,`크루: 크루 만들기, 초대 링크, 가입 신청 · 승인, 운영진 정하기, 크루원 내보내기 · 막기`,`크루 전광판 · 명예의 전당: 기록증이 있는 기록으로 종목별 순위 보기`,`공원: 러닝 명소 지도에서 크루 찾기, 크루 깃발 세우기`]},{kind:`p`,text:`서비스는 무료이고 광고를 붙이지 않습니다. 지금은 시험 운영(베타) 단계라 기능이 자주 바뀔 수 있고, 크루 만들기 같은 일부 기능은 운영자가 허락한 이용자만 쓸 수 있습니다.`}]},{id:`change`,title:`제6조 (서비스의 변경과 중단)`,blocks:[{kind:`list`,items:[`운영자는 더 나은 서비스를 위해 기능을 더하거나 바꾸거나 없앨 수 있습니다. 이용자에게 크게 영향을 주는 변경은 미리 서비스 화면에 알립니다.`,`점검, 고장, 통신 장애, 서비스를 받쳐 주는 외부 서비스(Supabase · GitHub · 카카오)의 문제로 서비스가 잠시 멈출 수 있습니다.`,`서비스를 아주 끝낼 때는 30일 전에 서비스 화면에 알리고, 끝나면 개인정보 처리방침에 따라 정보를 지웁니다.`]}]},{id:`duties`,title:`제7조 (이용자의 의무와 금지 행위)`,blocks:[{kind:`p`,text:`이용자는 관련 법과 이 약관을 지켜야 하며, 아래 행동을 해서는 안 됩니다.`},{kind:`list`,items:[`다른 사람 행세를 하거나, 다른 사람의 개인정보 · 사진을 허락 없이 올리는 일`,`대회 기록이나 기록증을 꾸며 내 전광판 · 명예의 전당 순위를 속이는 일`,`욕설, 혐오 · 차별, 음란하거나 폭력적인 글과 그림, 그 밖에 법을 어기는 게시물을 올리는 일`,`다른 사람의 저작권 · 상표권 같은 권리를 침해하는 로고나 사진을 올리는 일`,`서비스에 몰래 접근하거나, 자동 프로그램으로 요청을 쏟아 내거나, 오류를 악용해 서비스를 방해하는 일`,`운영자의 허락 없이 영리 목적의 광고나 같은 글을 되풀이해 올리는 일`]}]},{id:`posts`,title:`제8조 (게시물)`,blocks:[{kind:`list`,items:[`게시물의 권리는 올린 이용자에게 있습니다. 운영자는 서비스를 제공하는 데 필요한 범위(저장 · 크기 줄이기 · 같은 크루원이나 이용자에게 보여 주기)에서만 게시물을 쓰고, 홍보 같은 다른 목적으로 쓸 때는 따로 동의를 받습니다.`,`게시물이 누구에게 보이는지는 개인정보 처리방침 6번에 적었습니다.`,`제7조를 어긴 게시물은 운영자가 이용자에게 알린 뒤 가리거나 지울 수 있습니다. 피해가 커질 우려가 있으면 먼저 가리고 나중에 알립니다.`,`크루 로고는 크루원이 아닌 서로 다른 이용자 3명이 신고하면 자동으로 가려집니다. 크루가 새 로고를 올리면 다시 보입니다.`,`크루장 · 운영진은 기록증을 확인하고 그 크루의 전광판 · 명예의 전당에서 기록을 내리거나 다시 올릴 수 있습니다. 내린 기록도 이용자 본인의 라커에는 그대로 남습니다.`,`게시물을 가리거나 지운 조치에 이의가 있으면 제13조 문의처로 알려 주세요.`]}]},{id:`crew`,title:`제9조 (크루 운영)`,blocks:[{kind:`list`,items:[`크루장은 크루 정보 · 공원에 보이기를 정하고, 운영진을 정하고, 크루장 자리를 넘기거나 크루를 지울 수 있습니다.`,`크루장 · 운영진은 가입 신청을 받아들이거나 거절하고, 크루원을 내보내거나 다시 신청하지 못하게 막고, 깃발 자리와 로고를 정할 수 있습니다. 운영진은 크루장과 다른 운영진을 내보낼 수 없습니다.`,`크루장이 탈퇴하면 가장 먼저 들어온 운영진에게(운영진이 없으면 가장 먼저 들어온 크루원에게) 크루장 자리가 넘어갑니다. 혼자인 크루는 지워집니다.`,`크루는 이용자들이 스스로 꾸리는 모임입니다. 운영자는 크루의 모임이나 달리기를 열거나 이끌지 않으니, 크루 모임에 나갈 때는 스스로 안전에 주의해 주세요.`]}]},{id:`withdraw`,title:`제10조 (탈퇴와 이용 제한)`,blocks:[{kind:`list`,items:[`이용자는 언제든 「내 계정」 → 「탈퇴하기」로 탈퇴할 수 있습니다. 카카오계정의 「연결된 서비스 관리」에서 런라커의 연결 끊기를 하거나 카카오계정을 탈퇴해도 탈퇴됩니다.`,`탈퇴하면 계정과 이용자가 넣은 정보를 바로 지웁니다. 지운 정보는 되살릴 수 없습니다(개인정보 처리방침 4번).`,`이용자가 제7조를 어기면 운영자는 경고, 게시물 가리기, 일정 기간 이용 정지, 이용 해지 순으로 이용을 제한할 수 있습니다. 위반이 무겁거나 되풀이되면 바로 해지할 수 있습니다.`,`이용을 제한할 때는 그 이유를 미리 알리고 의견을 낼 기회를 드립니다. 급한 경우에는 먼저 제한하고 바로 알립니다. 이의가 있으면 제13조 문의처로 알려 주세요.`]}]},{id:`liability`,title:`제11조 (책임의 한계)`,blocks:[{kind:`list`,items:[`운영자는 무료로 서비스를 제공하며, 운영자의 고의 또는 중대한 과실이 없는 한 아래 일로 생긴 손해는 책임지지 않습니다.`,`천재지변, 통신 장애, 외부 서비스(Supabase · GitHub · 카카오)의 장애처럼 운영자가 막을 수 없는 일`,`이용자 자신의 잘못이나 카카오계정 관리 소홀`,`이용자끼리, 또는 크루 안에서 생긴 다툼과 크루 모임에서 생긴 일`,`이용자가 올린 기록 · 게시물이 정확하지 않아 생긴 일`,`다만 이 조항은 법이 정한 운영자의 책임을 줄이지 않습니다.`]}]},{id:`dispute`,title:`제12조 (분쟁 해결과 관할)`,blocks:[{kind:`p`,text:`운영자와 이용자는 서비스와 관련한 분쟁을 성실하게 협의해 풀도록 노력합니다. 협의로 풀리지 않아 소송이 생기면 대한민국 법을 따르고, 「민사소송법」에 따른 관할 법원에서 다룹니다.`}]},{id:`contact`,title:`제13조 (운영자와 문의처)`,blocks:[{kind:`table`,head:[`구분`,`내용`],rows:[[`운영자`,Rf.operator],[`문의 · 신고 · 이의`,Rf.email]]}]},{id:`addenda`,title:`부칙`,blocks:[{kind:`p`,text:`이 약관은 런라커를 공개하는 날부터 시행합니다.`},{kind:`list`,items:Lf.map(e=>`${e.date}: ${e.note}`)}]}]};async function Bf(){let{error:e}=await I.auth.signInWithOAuth({provider:`kakao`,options:{redirectTo:location.origin+n}});if(e)throw e}async function Vf(){await I.auth.signOut()}function Hf(){let[e,t]=$({ready:!1,userId:null});return Qd(()=>{let e=!0;I.auth.getSession().then(({data:n})=>{e&&t({ready:!0,userId:n.session?.user.id??null})});let{data:n}=I.auth.onAuthStateChange((e,n)=>{t({ready:!0,userId:n?.user.id??null})});return()=>{e=!1,n.subscription.unsubscribe()}},[]),e}var Uf=`runlocker.pendingJoin`,Wf=864e5;function Gf(e,t=Date.now()){try{localStorage.setItem(Uf,JSON.stringify({token:e,at:t}))}catch{}}function Kf(e=Date.now()){try{let t=localStorage.getItem(Uf);if(t===null)return null;localStorage.removeItem(Uf);let n=JSON.parse(t);return typeof n.token!=`string`||!n.token||typeof n.at!=`number`||e-n.at>Wf?null:n.token}catch{return null}}function qf(e,t=!1){let n=e.replace(/^#\/?/,``).split(`/`),[r,i,a]=n;if(r===`j`&&i&&n.length===2)return{name:`join`,token:i};if(r===`crew`&&i){if(n.length===2)return{name:`crew`,crewId:i};if(n.length===3&&a===`manage`)return{name:`manage`,crewId:i};if(n.length===4&&a===`mate`&&n[3])return{name:`mate`,crewId:i,userId:n[3]}}return r===`new-crew`&&n.length===1?{name:`newCrew`}:r===`terms`&&n.length===1?{name:`terms`}:r===`privacy`&&n.length===1?{name:`privacy`}:r===`account`&&n.length===1?{name:`account`}:r===`park`&&i&&n.length===2?{name:`park`,placeId:i}:t&&r===`dev`&&i===`park`&&n.length===2?{name:`devPark`}:t&&r===`dev`&&i===`realpark`&&n.length===2?{name:`devRealPark`}:t&&r===`dev`&&i===`realpark`&&a&&n.length===3?{name:`devRealPark`,placeId:a}:t&&r===`dev`&&i===`place30`&&n.length===2?{name:`devPlace30`}:{name:`locker`}}function Jf(e){switch(e.name){case`locker`:return`#/`;case`join`:return`#/j/${e.token}`;case`crew`:return`#/crew/${e.crewId}`;case`manage`:return`#/crew/${e.crewId}/manage`;case`mate`:return`#/crew/${e.crewId}/mate/${e.userId}`;case`newCrew`:return`#/new-crew`;case`terms`:return`#/terms`;case`privacy`:return`#/privacy`;case`account`:return`#/account`;case`park`:return`#/park/${e.placeId}`;case`devPlace30`:return`#/dev/place30`;case`devPark`:return`#/dev/park`;case`devRealPark`:return e.placeId?`#/dev/realpark/${e.placeId}`:`#/dev/realpark`}}function Yf(e){location.hash=Jf(e)}function Xf(){let[e,t]=$(location.hash);return Qd(()=>{let e=()=>t(location.hash);return window.addEventListener(`hashchange`,e),e(),()=>window.removeEventListener(`hashchange`,e)},[]),qf(e)}function Zf(e,t,n){return new Promise(r=>{let i=setTimeout(()=>r(n),t);e.then(e=>{clearTimeout(i),r(e)},()=>{clearTimeout(i),r(n)})})}function Qf(e){let t=new Image;return t.crossOrigin=`anonymous`,t.src=e,Zf(t.decode().then(()=>t,()=>null),1e4,null)}var $f=[`full`,`half`,`10k`,`5k`,`trail`,`etc`],ep={full:`풀`,half:`하프`,"10k":`10K`,"5k":`5K`,trail:`트레일`,etc:`기타`},tp=[`full`,`half`,`10k`,`5k`],np=`기록은 014530(1시간 45분 30초)처럼 넣어 주세요.`;function rp(e){let t=e.trim(),n,r,i;if(t.includes(`:`)){let e=t.split(`:`);if(e.length>3||e.some(e=>!/^\d{1,2}$/.test(e)))return null;[n,r,i]=(e.length===3?e:[`0`,...e]).map(Number)}else{let e=t.replace(/\D/g,``);if(!e||e.length>6)return null;let a=e.padStart(6,`0`);n=+a.slice(0,2),r=+a.slice(2,4),i=+a.slice(4,6)}if(r>59||i>59)return null;let a=n*3600+r*60+i;return a>=1&&a<=359999?a:null}var ip=e=>String(e).padStart(2,`0`);function ap(e){let t=Math.floor(e/3600),n=Math.floor(e%3600/60),r=e%60;return t?`${t}:${ip(n)}:${ip(r)}`:`${n}:${ip(r)}`}function op(e,t){return e.timeSec-t.timeSec||e.raceDate.localeCompare(t.raceDate)||e.createdAt.localeCompare(t.createdAt)}function sp(e){let t={};for(let n of e){let e=t[n.category];(!e||op(n,e)<0)&&(t[n.category]=n)}return t}function cp(e){let t=sp(e);for(let e of tp)if(t[e])return t[e];return null}function lp(e){return e?e===`full`?`풀코스 최고 기록`:`${ep[e]} 최고 기록`:`기록을 넣어 보세요`}var up=e=>e.replaceAll(`-`,`.`),dp=[[`#161616`,`검정`],[`#FFFFFF`,`흰색`],[`#5F6367`,`쥐색`],[`#DCDCDC`,`마블 흰색`]],fp=[[`#161616`,`검정`],[`#3C3C3C`,`회색`],[`#C4C7CA`,`실버`],[`#F4A925`,`금색`],[`#FFFFFF`,`흰색`]],pp=[[`#F4A925`,`금색`],[`#C12E1F`,`빨강`],[`#FF6A13`,`주황`]],mp=(e,t)=>Yl(512,166,(n,r,i)=>{n.fillStyle=`#10141c`,n.fillRect(0,0,r,i),n.fillStyle=`#ff6a13`,n.font=`800 92px "Archivo",monospace`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,r/2,i*.58),n.fillStyle=`#8b93a3`,n.font=`700 22px "Gothic A1",sans-serif`,n.fillText(t,r/2,20)}),hp={gold:[`#f7d77b`,`#c8952f`,`#7a5414`],silver:[`#f1f3f5`,`#aeb4bb`,`#5d646c`],bronze:[`#e8b083`,`#a8673a`,`#5a3218`],gun:[`#a9afb6`,`#62676e`,`#2b2e33`]},gp={full:`42.195 KM`,half:`21.0975 KM`,"10k":`10 KM`,"5k":`5 KM`,trail:`TRAIL`,etc:`FINISHER`},_p=[`#b3322a`,`#2b4f9e`,`#1f6b55`,`#c58a1c`,`#6a3b8f`],vp=e=>e.record.raceName.slice(0,12),yp=e=>e.record.raceDate.slice(0,4);function bp(e,t=512){let n=e.medal,[r,i,a]=hp[n.metal]??hp.gold,o=n.shape===`rect`;return Yl(t,o?t*1.25:t,(t,n,s)=>{let c=t.createRadialGradient(n*.35,s*.3,10,n*.5,s*.5,n*.7);c.addColorStop(0,r),c.addColorStop(.6,i),c.addColorStop(1,a),t.fillStyle=c,t.fillRect(0,0,n,s),t.strokeStyle=a,t.lineWidth=n*.03,o?t.strokeRect(n*.07,s*.06,n*.86,s*.88):(t.beginPath(),t.arc(n/2,s/2,n*.43,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n/2,s/2,n*.3,0,Math.PI*2),t.lineWidth=n*.015,t.stroke()),t.fillStyle=a,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`800 ${n*.2}px "Gothic A1",sans-serif`,t.fillText(yp(e),n/2,s/2-n*.02),t.font=`800 ${n*.065}px "Gothic A1",sans-serif`,t.fillText(vp(e),n/2,s/2+n*.14),t.font=`700 ${n*.055}px "Gothic A1",sans-serif`,t.fillText(gp[e.record.category],n/2,s/2-n*.2)})}var xp=e=>Yl(64,8,t=>{t.fillStyle=e,t.fillRect(0,0,64,8),t.fillStyle=`#f3d27a`,t.fillRect(12,0,4,8),t.fillRect(48,0,4,8)}),Sp=e=>e.naturalWidth||e.width||1,Cp=e=>e.naturalHeight||e.height||1;function wp(e,t,n){let r=e.medal,i=new Uo,[,a]=hp[r.metal]??hp.gold,o=[],s=(e,n)=>{let r=new Q({map:xp(_p[t%_p.length]),roughness:.8,side:2});for(let t of[-1,1]){let a=new Y(new Xr(.14,.62),r);a.position.set(t*.05,e+.27,n),a.rotation.z=t*.17,i.add(a),o.push(a)}};if(n){let e=r.shape===`rect`,t=Cp(n)/Sp(n),a=Math.min(e?.5:.62,.8/t),c=a*t,l=e?.02:Math.max(0,(c-a)/2),u=new _t(n);u.colorSpace=ke,u.anisotropy=8,u.needsUpdate=!0;let d=new Xr(a,c),f=new Y(d,new Q({map:u,color:`#2a2c30`,alphaTest:.5,side:2,roughness:.6}));f.position.set(0,l,-.012),f.castShadow=!0,i.add(f);let p=new Y(d,new Q({map:u,alphaTest:.5,metalness:.3,roughness:.5}));return p.position.set(0,l,.014),i.add(p),s(l+c/2-.03,-.02),i.userData={photo:!0,ribbons:o},i}let c=new Q({color:a,metalness:1,roughness:.28}),l=new Q({map:bp(e),metalness:.55,roughness:.32}),u;if(r.shape===`rect`){let e=.46,t=.58,n=new Y(new Tr(e,t,.05),c);n.castShadow=!0,i.add(n);let r=new Y(new Xr(e*.94,t*.94),l);r.position.z=.026,i.add(r),u=t/2}else{let e=.3,t=new Y(new Vs(e,e,.05,48),c);t.rotation.x=Math.PI/2,t.castShadow=!0,i.add(t);let n=new Y(new Bs(e*.95,48),l);n.position.z=.026,i.add(n),u=e}return s(u,-.01),i.userData={photo:!1,ribbons:o},i}function Tp(e,t,n){let r=wp(e,t,n);for(let e of r.userData.ribbons)r.remove(e);return r}function Ep(e){let t=e*9301+49297;return()=>(t=(t*9301+49297)%233280)/233280}function Dp(e){let t=Ep(e.medal.seed),n=[],r=.22+t()*.1,i=.7;for(let e=0;e<9;e++)n.push([r,i]),r+=.07+t()*.03,i+=(t()-.55)*.22,i=Math.min(.78,Math.max(.22,i));if(e.record.category===`full`||e.record.category===`trail`)for(let e=0;e<5;e++){let[e,r]=n[n.length-1];n.push([e-.1-t()*.05,Math.max(.2,r-.08-t()*.06)])}return n}var Op=(e,t,n)=>Array.from({length:6},(r,i)=>[e+n*Math.cos(Math.PI/3*i),t+n*Math.sin(Math.PI/3*i)]);function kp(e,t){let n=n=>Yl(512,512,(r,i,a)=>{let o=Op(i/2,a/2,i/2);if(r.save(),r.beginPath(),o.forEach(([e,t],n)=>n?r.lineTo(e,t):r.moveTo(e,t)),r.closePath(),r.clip(),n)r.fillStyle=`#000`,r.fillRect(0,0,i,a);else{r.fillStyle=`#c9c6bf`,r.fillRect(0,0,i,a);let t=Ep(e.medal.seed+5);for(let e=0;e<14;e++){r.strokeStyle=`rgba(90,85,78,${.18+t()*.15})`,r.lineWidth=2,r.beginPath();let e=t()*i,n=t()*a;for(let i=1;i<5;i++)r.ellipse(e,n,i*(18+t()*14),i*(12+t()*10),t()*3,0,Math.PI*2);r.stroke()}r.fillStyle=`#7fa7b8`,r.beginPath(),r.moveTo(0,a*.58),r.bezierCurveTo(i*.3,a*.5,i*.55,a*.72,i,a*.6),r.lineTo(i,a*.68),r.bezierCurveTo(i*.55,a*.8,i*.3,a*.58,0,a*.66),r.fill(),r.strokeStyle=`#efece6`,r.lineWidth=4;for(let e=0;e<5;e++)r.beginPath(),r.moveTo(t()*i,0),r.lineTo(t()*i,a),r.stroke()}r.strokeStyle=t,r.lineWidth=n?16:11,r.lineJoin=r.lineCap=`round`,r.beginPath(),Dp(e).forEach(([e,t],n)=>{let o=e*i,s=t*a*.9;n?r.lineTo(o,s):r.moveTo(o,s)}),r.stroke(),n||(r.fillStyle=`#2a2622`,r.fillRect(0,a*.84,i,a*.16),r.fillStyle=`#f3efe6`,r.font=`800 ${i*.052}px "Gothic A1",sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(vp(e)+`  `+yp(e),i/2,a*.905)),r.restore()});return{map:n(!1),glow:n(!0)}}function Ap(e){let t=new Ws;return Op(0,0,e).forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),t}function jp(e,t){let n=e.attributes.position,r=e.attributes.uv;for(let e=0;e<n.count;e++)r.setXY(e,(n.getX(e)+t)/(2*t),(n.getY(e)+t)/(2*t))}function Mp(){return Yl(640,840,(e,t,n)=>{let r=t/160,i=e=>n-e*r,a=80*r,o=i(112);e.fillStyle=`#d9d6ce`,e.fillRect(0,0,t,n),e.strokeStyle=`#85817a`,e.lineWidth=4,e.lineCap=`round`;let s=[20,52,84,112,140,168,190,210];s.forEach((n,a)=>{if(e.beginPath(),e.moveTo(0,i(n)),e.lineTo(t,i(n)),e.stroke(),a<s.length-1)for(let t of a%2?[22,58,102,138]:[40,80,120])e.beginPath(),e.moveTo(t*r,i(n)),e.lineTo(t*r,i(s[a+1])),e.stroke()}),e.fillStyle=`#d9d6ce`,e.beginPath(),e.arc(a,o,67*r,Math.PI,0),e.lineTo(a+50*r,o),e.arc(a,o,50*r,0,Math.PI,!0),e.closePath(),e.fill(),e.beginPath(),e.arc(a,o,67*r,Math.PI,0),e.stroke(),e.beginPath(),e.arc(a,o,50*r,Math.PI,0),e.stroke();for(let t=0;t<=15;t++){let n=Math.PI+t*Math.PI/15;e.beginPath(),e.moveTo(a+Math.cos(n)*50*r,o+Math.sin(n)*50*r),e.lineTo(a+Math.cos(n)*67*r,o+Math.sin(n)*67*r),e.stroke()}})}function Np(e,t){return Yl(256,400,(n,r,i)=>{n.fillStyle=t?`#5e5648`:`#b4b0a7`,n.fillRect(0,0,r,i);let a=Ep(e.medal.seed+9);for(let e=0;e<16;e++){let e=a()*r,o=a()*i,s=30+a()*60,c=n.createRadialGradient(e,o,2,e,o,s),l=t?`20,16,10`:`84,80,74`;c.addColorStop(0,`rgba(${l},.55)`),c.addColorStop(1,`rgba(${l},0)`),n.fillStyle=c,n.fillRect(e-s,o-s,s*2,s*2)}n.strokeStyle=t?`#ffffff`:`#fbfaf6`,n.lineWidth=7,n.lineJoin=n.lineCap=`round`,n.beginPath(),Dp(e).forEach(([e,t],a)=>{let o=r*(.12+e*.76),s=i*(.5+t*.46);a?n.lineTo(o,s):n.moveTo(o,s)}),n.stroke()})}function Pp(e,t,n){let r=e.medal.look,i=new Uo,a=.0055,o=160*a,s=210*a,c=55*a,l=new Ws;l.moveTo(-.43999999999999995,0),l.lineTo(o/2,0),l.lineTo(o/2,s),l.lineTo(-.43999999999999995,s),l.closePath();let u=new Ls;u.moveTo(-50*a,20*a),u.lineTo(50*a,20*a),u.lineTo(50*a,112*a),u.absarc(0,112*a,50*a,0,Math.PI,!1),u.lineTo(-50*a,20*a),l.holes.push(u);let d=new Ec(l,{depth:c,bevelEnabled:!1,curveSegments:24});{let e=d.attributes.position,t=d.attributes.uv;for(let n=0;n<e.count;n++)t.setXY(n,(e.getX(n)+o/2)/o,e.getY(n)/s)}let f=new Q({map:Mp(),roughness:.85}),p=new Q({color:`#d3d0c8`,roughness:.85}),m=new Y(d,[f,p]);m.position.z=-.15125,m.castShadow=!0,m.receiveShadow=!0,i.add(m);let h=new Q({map:Np(e,!1),roughness:.9,emissive:`#ffd9a8`,emissiveMap:Np(e,!0),emissiveIntensity:r.led?1.1:0}),g=new Y(new Xr(100*a,142*a),h);g.position.set(0,91*a,c/2-26*a),i.add(g);let _=new Y(new Xr(o,s),p);_.position.set(0,s/2,-.15225),_.rotation.y=Math.PI,i.add(_);let v=new Y(new Tr(24*a,22*a,6*a),new Q({color:_p[t%_p.length],roughness:.8}));v.position.set(0,148*a,c/2-18*a),i.add(v);let y=Tp(e,t,n);y.scale.setScalar(.66),y.position.set(0,100*a,c/2-19*a),i.add(y),i.position.z=.22;let b=new Uo;return b.add(i),b.userData={recordId:e.record.id,photo:!!n},b}function Fp(e,t,n){if(e.medal.look.caseType===`gwang`)return Pp(e,t,n);let r=e.medal.look,i=new Uo,a=.42,o=new Q({color:r.body,roughness:r.body===`#DCDCDC`?.55:.42,metalness:0}),s=new Y(new Ec(Ap(.45499999999999996),{depth:.1,bevelEnabled:!1}),o);s.castShadow=!0;let{map:c,glow:l}=kp(e,r.route),u=new jc(Ap(a),1);jp(u,a);let d=new Y(u,new Q({map:c,roughness:.8,emissive:r.route,emissiveMap:l,emissiveIntensity:r.led?2.2:0}));d.position.z=.101;let f=new Uo;f.add(s,d),f.position.set(0,.45499999999999996*Math.cos(Math.PI/6)+.11,-.12),f.rotation.x=-.06,i.add(f);let p=new Uo;p.position.set(0,.07,.3),p.rotation.x=.32;let m=new Y(new Ec(Ap(.47),{depth:.07,bevelEnabled:!0,bevelThickness:.01,bevelSize:.01,bevelSegments:2}),o);m.rotation.x=-Math.PI/2,m.rotation.z=Math.PI/6,m.castShadow=!0,m.receiveShadow=!0,p.add(m);let h=new Y(new Bs(.4,6),new Q({color:new J(r.body).multiplyScalar(.75),roughness:.6}));h.rotation.x=-Math.PI/2,h.rotation.z=Math.PI/6,h.position.y=.072,p.add(h);let g=Tp(e,t,n);g.rotation.x=-Math.PI/2,g.position.set(0,.1,.02),g.scale.setScalar(e.medal.shape===`rect`?.95:1.05),p.add(g),i.add(p);let _=`${vp(e)}   ${ap(e.record.timeSec)}`,v=new Y(new Xr(.5,.07),new Gn({map:Yl(512,72,(e,t,n)=>{e.fillStyle=r.body,e.fillRect(0,0,t,n),e.fillStyle=r.text,e.font=`800 30px "Gothic A1",sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(_,t/2,n/2+2)})}));return v.position.set(0,.07,.72),v.rotation.x=-.32,i.add(v),i.userData={recordId:e.record.id,photo:!!n},i}var Ip=3,Lp=2,Rp=1.9,zp=1.6,Bp=1.5,Vp=-3*Rp/2,Hp=.35,Up=Bp/2,Wp=()=>Yl(380,168,(e,t,n)=>{e.fillStyle=`rgba(255,255,255,.14)`,e.beginPath(),e.roundRect(4,4,t-8,n-8,26),e.fill(),e.strokeStyle=`rgba(255,255,255,.55)`,e.lineWidth=4,e.setLineDash([14,10]),e.stroke(),e.fillStyle=`#ffffff`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`800 64px "Archivo",sans-serif`,e.fillText(`+`,t/2,n*.36),e.font=`800 30px "Gothic A1",sans-serif`,e.fillText(`메달 넣기`,t/2,n*.72)}),Gp=e=>Yl(128,30,(t,n,r)=>{t.fillStyle=`#f3f1ec`,t.fillRect(0,0,n,r),t.fillStyle=`#151b2b`,t.font=`800 24px "Archivo",sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,n/2,r/2+2)});function Kp(e,t,n,r=!1){let i=new Uo,a=new Q({color:`#c9ced6`,metalness:.6,roughness:.35}),o=new Q({color:`#28303b`,roughness:.8}),s=(e,t,n,r,a,o,s)=>{let c=new Y(new Tr(e,t,n),s);c.position.set(r,a,o),c.castShadow=!0,c.receiveShadow=!0,i.add(c)};s(5.799999999999999,3.3000000000000003,.06,0,1.9500000000000002,-.75,o);for(let e=0;e<=Lp;e++)s(5.799999999999999,.07,Bp,0,Hp+e*zp,0,a);for(let e=0;e<=Ip;e++)s(.07,3.27,Bp,Vp+e*Rp,1.9500000000000002,0,a);s(5.799999999999999,Hp,Bp,0,Hp/2,0,new Q({color:`#2a2f38`,roughness:.7}));let c=[];for(let e=1;e>=0;e--)for(let t=0;t<Ip;t++)c.push(new q(Vp+(t+.5)*Rp,Hp+e*zp+.04,-.32));let l=e.filter(e=>e.medal),u=Math.max(1,Math.ceil(l.length/6)),d=Math.max(0,Math.min(Math.floor(n)||0,u-1)),f=l.slice(d*6,d*6+6),p=[],m=[],h=[],g=new Fc({color:`#ffffff`,roughness:.05,metalness:0,transparent:!0,opacity:.1}),_=new Gn({color:`#eef4ff`}),v=new Gn({visible:!1});return c.forEach((e,n)=>{let a=new Y(new Tr(1.7,.025,.04),_);a.position.set(e.x,e.y+zp-.1,Bp/2-.12),i.add(a);let o=e.y+zp/2-.04;if(h.push(new q(e.x,o,Bp/2)),n<f.length){let r=f[n],a=Fp(r,d*6+n,t.get(r.record.id)??null);a.position.copy(e);let o=new Y(new Tr(1.4,1.3,1),v);o.position.set(0,.6,.2),a.add(o),i.add(a),p.push(a)}else if(!r){let t=new Y(new Xr(.95,.42),new Gn({transparent:!0,map:Wp()}));t.position.set(e.x,e.y+zp*.45,-.1),i.add(t);let n=new Y(new Tr(1.7999999999999998,1.5,.03),v);n.position.set(e.x,o+.02,Bp/2),i.add(n),m.push(n)}let s=new Y(new Xr(1.8299999999999998,1.53),g);s.position.set(e.x,o,Bp/2-.01),i.add(s);let c=new Y(new Xr(.26,.06),new Gn({map:Gp(String(1+n+d*6).padStart(2,`0`))}));c.position.set(e.x,e.y-.04,.751),i.add(c)}),{group:i,cases:p,empties:m,cells:h,page:d,pages:u}}var qp={w:12,d:9,h:4},Jp=`#2f4a7a`,Yp=.6,Xp=-qp.d/2+.8,Zp=-4,Qp=-qp.d/2,$p=[{x:4.1,z:-.1,r:.45},{x:4.1,z:1,r:.45},{x:4.1,z:2.1,r:.45},{x:-5.4,z:0,r:.05}],em={x0:-qp.w/2+.5,x1:qp.w/2-.5,z0:-qp.d/2+.7,z1:qp.d/2-.4};function tm(e){e.x=Math.max(em.x0,Math.min(em.x1,e.x)),e.z=Math.max(em.z0,Math.min(em.z1,e.z));let t=Xp+Up+.35;Math.abs(e.x-Yp)<3.05&&e.z<t&&(e.z=t);for(let t of $p){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r);if(i<t.r+.3){let a=(t.r+.3)/(i||1);e.x=t.x+n*a,e.z=t.z+r*a}}return e}function nm(e,t,n){let r=()=>n.onDoor(),i=new Uo,a=new Uo;i.add(a);let o=new Q({color:`#c9ced6`,metalness:.6,roughness:.35}),s=Xl();s.wrapS=s.wrapT=B,s.repeat.set(3,2.2);let c=new Y(new Tr(qp.w,.3,qp.d),new Q({map:s,roughness:.9}));c.position.y=-.15,c.receiveShadow=!0,a.add(c);let l=new Y(new Xr(qp.w,1.4),new Q({map:Zl(),roughness:.85}));l.rotation.x=-Math.PI/2,l.position.set(0,.003,qp.d/2-.8),l.receiveShadow=!0,a.add(l);let u=new Q({color:`#e6e9ee`,roughness:.95}),d=new Y(new Tr(qp.w,qp.h,.2),u);d.position.set(0,qp.h/2,-qp.d/2-.1),d.receiveShadow=!0,a.add(d);let f=new Y(new Tr(.2,qp.h,qp.d),u);f.position.set(-qp.w/2-.1,qp.h/2,0),f.receiveShadow=!0,a.add(f);let p=new Y(new Tr(qp.w,.16,.02),new Q({color:Jp,roughness:.6}));p.position.set(0,3.75,-qp.d/2+.01),a.add(p);let m=new Y(new Tr(qp.w,.14,.04),new Q({color:`#2a2f38`,roughness:.7}));m.position.set(0,.07,-qp.d/2+.02),a.add(m);for(let e=0;e<7;e++){let t=new Uo;t.position.set(-qp.w/2+.32,0,-3.3+e*.82);let n=new Y(new Tr(.6,2.4,.8),o);n.position.y=1.2,n.castShadow=!0,n.receiveShadow=!0,t.add(n);let r=new Y(new Tr(.02,2.25,.74),new Q({map:Ql(Jp,String(11+e)),metalness:.35,roughness:.45}));r.position.set(.31,1.2,0),t.add(r),a.add(t)}let h=new Gn,g=``,_=e=>{let t=cp(e.map(e=>e.record));g=t?ap(t.timeSec):`--:--`,h.map?.dispose(),h.map=mp(g,lp(t?.category??null)),h.needsUpdate=!0};_(n.items);let v=new Y(new Xr(1.7,.55),h);a.add(v);let y=new q(Zp,3.2,-qp.d/2+.02),b=new q(Yp,3.81,Xp-.5),x=()=>{let t=e.camera.aspect<1;v.position.copy(t?b:y),v.scale.setScalar(t?.8:1)};x();let S={items:n.items,photos:n.photos,page:n.page},C=Kp(n.items,n.photos,n.page,n.readOnly);C.group.position.set(Yp,0,Xp),a.add(C.group);let w=new Y(new Xr(1.1,1.55),new Q({map:$l(),roughness:.9,side:2}));w.position.set(4.75,3,-qp.d/2+.02),a.add(w);let T=new Uo;T.position.set(Zp,0,Qp),a.add(T);let E=new Y(new Tr(1.5,2.6,.12),o);E.position.set(0,1.3,.04),E.castShadow=!0,T.add(E);let D=new Y(new Tr(1.26,2.46,.06),new Q({map:eu(),metalness:.35,roughness:.45}));D.position.set(0,1.25,.1),T.add(D);let O=new Y(new Tr(1.6,2.7,.6),new Gn({visible:!1}));O.position.set(0,1.35,.2),T.add(O);let k=new Q({color:`#c08a52`,roughness:.55}),A=new Uo;A.position.set(4.1,0,1),A.rotation.y=Math.PI/2,a.add(A);let j=new Y(new Tr(2.8,.1,.5),k);j.position.set(0,.45,0),j.castShadow=!0,j.receiveShadow=!0,A.add(j);for(let e of[-1.15,0,1.15]){let t=new Y(new Tr(.06,.42,.4),o);t.position.set(e,.21,0),t.castShadow=!0,A.add(t)}let M=new Q({color:t.shirt,roughness:.6}),N=new Q({color:`#f2f2ef`,roughness:.7});for(let e of[0,1]){let t=new Uo;t.position.set(-.9+e*.22,.5,-.03+e*.04),t.rotation.y=.3+e*.1;let n=new Y(new zs(.07,.18,4,10),M);n.rotation.z=Math.PI/2,n.position.y=.07,n.castShadow=!0,t.add(n);let r=new Y(new Tr(.34,.04,.12),N);r.position.y=.02,t.add(r),A.add(t)}let P=new Y(new Vs(.06,.06,.26,16),new Q({color:`#7fc6e8`,roughness:.2,transparent:!0,opacity:.85}));P.position.set(1,.63,0),P.castShadow=!0,A.add(P);let ee=new Y(new Tr(.5,.04,.4),new Q({color:`#f0ece4`,roughness:1}));ee.position.set(.2,.52,0),ee.rotation.y=-.2,A.add(ee);let F=ou(t);F.position.set(.5,0,3),F.rotation.y=Math.PI,i.add(F);let te=yu(i,F,tm);e.scene.add(i);let I=lu(e.tagLayer,n.readOnly?t.nickname:`${t.nickname} (나)`),L=new xl,ne=new G,R={pos:new q,look:new q},re=new q(2.2,12,14),z=new q,ie=!1,ae=()=>{let e=Math.abs(F.position.x-Zp)<.9&&F.position.z-Qp<1.3;e&&!ie&&r(),ie=e};return{setShowcase(e,t,r){(e!==S.items||t!==S.photos||r!==S.page)&&(S={items:e,photos:t,page:r},a.remove(C.group),mu(C.group),C=Kp(e,t,r,n.readOnly),C.group.position.set(Yp,0,Xp),a.add(C.group),_(e))},debugAvatarPos(){return{x:F.position.x,z:F.position.z}},dispose(){te.dispose(),I.remove(),e.scene.remove(i),mu(i)},onTap(t,i){if(ne.set(t,i),L.setFromCamera(ne,e.camera),L.intersectObject(O)[0]){r();return}if(L.intersectObjects(C.empties)[0]){n.onAdd();return}let a=L.intersectObjects(C.cases,!0)[0];if(a){let e=a.object;for(;e&&!e.userData.recordId;)e=e.parent;if(e){n.onOpen(e.userData.recordId);return}}let o=L.intersectObject(c)[0];o&&te.goTo(o.point)},debugShowcase(){return{cases:C.cases.map(e=>({recordId:e.userData.recordId,photo:!!e.userData.photo})),empties:C.empties.length,page:C.page,pages:C.pages,clock:g}},debugClockAt(){i.updateMatrixWorld(!0),e.camera.updateMatrixWorld();let t=[[-.85,-.275],[.85,-.275],[-.85,.275],[.85,.275]].map(([t,n])=>{let r=v.localToWorld(new q(t,n,0)).project(e.camera);return{x:(r.x+1)/2*e.size.w,y:(1-r.y)/2*e.size.h}});return{x0:Math.min(...t.map(e=>e.x)),x1:Math.max(...t.map(e=>e.x)),y0:Math.min(...t.map(e=>e.y)),y1:Math.max(...t.map(e=>e.y))}},debugCellAt(t){let n=C.cells[t];if(!n)return null;i.updateMatrixWorld(!0),e.camera.updateMatrixWorld();let r=C.group.localToWorld(n.clone()).project(e.camera);return{x:(r.x+1)/2*e.size.w,y:(1-r.y)/2*e.size.h}},tick(t,n){te.step(t,n),x(),ae();let r=e.camera.aspect<1?1.75:1,i=e.camera.aspect<1?.6:.45;R.pos.set(F.position.x*i+(e.camera.aspect<1?.4:2.2),7.2*r,F.position.z*.35+9.4*r),R.look.set(F.position.x*i,.9,F.position.z*.35-1.4);let a=Math.min(1,t*3.5);re.lerp(R.pos,a),z.lerp(R.look,a),e.camera.position.copy(re),e.camera.lookAt(z),e.camera.updateMatrixWorld(),I.follow(F,e.camera,e.size.w,e.size.h)}}}function rm({token:t}){let[n,r]=$({status:`loading`}),[i,a]=$(``),[o,s]=$(!1),[c,l]=$(``);async function u(){try{r({status:`ready`,crew:await D(t)})}catch(e){r({status:`error`,text:P(e)})}}Qd(()=>{r({status:`loading`}),u()},[t]);async function d(e){if(e.preventDefault(),!o){s(!0),l(``);try{await M(t,i.trim())}catch(e){l(P(e))}await u(),s(!1)}}if(n.status===`loading`)return e(`p`,{children:`불러오는 중…`});if(n.status===`error`)return e(`p`,{role:`alert`,children:n.text});let f=n.crew;return e(`main`,{children:[e(`h1`,{children:f.name}),e(`dl`,{children:[e(`dt`,{children:`장소`}),e(`dd`,{children:f.placeName??`정해지지 않았어요`}),e(`dt`,{children:`정기런`}),e(`dd`,{children:f.runSchedule||`정해지지 않았어요`}),e(`dt`,{children:`소개`}),e(`dd`,{children:f.intro||`소개가 아직 없어요`})]}),f.myStatus===`none`&&e(`form`,{onSubmit:d,children:[e(`label`,{children:[`한 줄 인사 (선택)`,e(`input`,{value:i,maxLength:40,onInput:e=>a(e.target.value)})]}),e(`button`,{type:`submit`,disabled:o,children:`가입 신청`})]}),f.myStatus===`pending`&&e(`p`,{role:`status`,children:`승인 기다리는 중`}),f.myStatus===`member`&&e(`button`,{type:`button`,onClick:()=>Yf({name:`crew`,crewId:f.crewId}),children:`모임 장소로 가기`}),f.myStatus===`banned`&&e(`p`,{role:`alert`,children:E.banned}),c&&e(`p`,{role:`alert`,children:c})]})}var im=e=>e===`owner`||e===`staff`,am=e=>e===`owner`,om=e=>e===`owner`;function sm(e,t){return t===`owner`?!1:e===`owner`||e===`staff`&&t===`member`}function cm({title:t,message:n,confirmLabel:r,checkbox:i,requireText:a,onConfirm:o,onCancel:s}){let[c,l]=$(!1),[u,d]=$(``);return e(`div`,{style:{position:`fixed`,inset:0,background:`rgba(0,0,0,0.45)`,display:`grid`,placeItems:`center`,zIndex:50},children:e(`div`,{role:`dialog`,"aria-modal":`true`,"aria-label":t,style:{background:`#fff`,borderRadius:`12px`,padding:`1.2rem`,maxWidth:`22rem`,width:`calc(100% - 32px)`},children:[e(`h2`,{style:{margin:`0 0 0.6rem`,fontSize:`1.05rem`},children:t}),n&&e(`p`,{children:n}),i&&e(`label`,{children:[e(`input`,{type:`checkbox`,checked:c,onChange:e=>l(e.target.checked)}),i]}),a!==void 0&&e(`label`,{children:[`크루 이름을 그대로 입력`,e(`input`,{value:u,onInput:e=>d(e.target.value)})]}),e(`div`,{style:{display:`flex`,gap:`0.6rem`,marginTop:`0.8rem`,justifyContent:`flex-end`},children:[e(`button`,{type:`button`,onClick:s,children:`취소`}),e(`button`,{type:`button`,disabled:a!==void 0&&u!==a,onClick:()=>o(c),children:r})]})]})})}var lm=[`image/png`,`image/jpeg`,`image/webp`];function um(e){if(!lm.includes(e.type))throw new a(`logo_type`);if(e.size>0xa00000)throw new a(`logo_size`)}function dm(e,t){let n=Math.min(e,t);return{sx:Math.floor((e-n)/2),sy:Math.floor((t-n)/2),s:n}}var fm=(e,t,n)=>new Promise(r=>e.toBlob(r,t,n));async function pm(e){um(e);let t;try{t=await createImageBitmap(e)}catch{throw new a(`logo_type`)}let{sx:n,sy:r,s:i}=dm(t.width,t.height),o=document.createElement(`canvas`);o.width=o.height=256;let s=o.getContext(`2d`);s.imageSmoothingQuality=`high`,s.drawImage(t,n,r,i,i,0,0,256,256),t.close?.();let c=await fm(o,`image/png`);if(c&&c.size<=256e3)return c;let l=document.createElement(`canvas`);l.width=l.height=256;let u=l.getContext(`2d`);u.fillStyle=`#fff`,u.fillRect(0,0,256,256),u.drawImage(o,0,0);let d=await fm(l,`image/jpeg`,.86);if(!d)throw new a(`logo_type`);return d}function mm({crew:n}){let[r,i]=$(null),[a,o]=$(!1),[s,c]=$(``),[l,u]=$(``);async function d(){try{let[e,t,r]=await Promise.all([R(n.id),n.placeId?Ul(n.placeId):Promise.resolve(null),n.placeId?C(n.placeId):Promise.resolve([])]),a=new Map;for(let e of r)e.crewId!==n.id&&e.flagSpot!=null&&a.set(e.flagSpot,e.name);i({flag:e,map:t,taken:a})}catch(e){c(P(e))}}Qd(()=>{d()},[n.id]);async function f(e,t){if(!a){o(!0),c(``),u(``);try{await e(),u(t)}catch(e){c(P(e))}await d(),o(!1)}}if(!r)return e(`section`,{"aria-label":`공원 깃발`,children:[e(`h2`,{children:`공원 깃발`}),s?e(`p`,{role:`alert`,children:s}):e(`p`,{children:`불러오는 중…`})]});let{flag:p,map:m,taken:h}=r,g=m?Ad(m):0;return e(`section`,{"aria-label":`공원 깃발`,style:{display:`grid`,gap:`0.6rem`},children:[e(`h2`,{style:{margin:0},children:`공원 깃발`}),e(`p`,{style:{margin:0},children:`크루가 모이는 공원에 크루 깃발을 세워요. 로고를 올리면 깃발에 로고가, 없으면 크루 이름이 보여요.`}),e(`div`,{style:{display:`flex`,gap:`0.8rem`,alignItems:`center`,flexWrap:`wrap`},children:[p.logoPath&&!p.logoHidden?e(`img`,{src:z(p.logoPath),alt:`크루 로고`,width:72,height:72,style:{borderRadius:`12px`,border:`1px solid #c9ced6`}}):e(`span`,{style:{display:`grid`,placeItems:`center`,width:72,height:72,borderRadius:`12px`,background:`#2f5bff`,color:`#fff`,fontWeight:800,fontSize:`0.8rem`,textAlign:`center`,overflowWrap:`anywhere`,padding:`4px`},children:n.name}),e(`label`,{style:{display:`inline-flex`,alignItems:`center`,minHeight:`2.5rem`,padding:`0.5rem 1rem`,borderRadius:`10px`,background:`#2f5bff`,color:`#fff`,fontWeight:700,cursor:a?`default`:`pointer`,opacity:a?.5:1,position:`relative`},children:[`로고 올리기`,e(`input`,{type:`file`,accept:lm.join(`,`),disabled:a,style:{position:`absolute`,inset:0,opacity:0,width:`100%`,height:`100%`,cursor:`inherit`},onChange:e=>{let t=e.target,r=t.files?.[0];t.value=``,r&&f(async()=>{await ie(n.id,await pm(r),p.logoPath)},`로고를 달았어요.`)}})]}),p.logoPath&&e(`button`,{type:`button`,disabled:a,onClick:()=>void f(()=>ae(n.id,p.logoPath),`로고를 내렸어요. 크루 이름 깃발로 보여요.`),children:`로고 내리기`})]}),p.logoHidden&&e(`p`,{role:`alert`,style:{margin:0},children:`신고가 쌓여 로고가 숨겨졌어요. 새 로고를 올리면 다시 보여요.`}),e(`small`,{children:`PNG·JPG·WebP, 가운데를 정사각으로 잘라 올려요. 로고 그림의 저작권·상표 문제는 올린 크루가 책임져요. 부적절한 로고는 신고되면 숨겨져요.`}),e(`h3`,{style:{margin:`0.4rem 0 0`,fontSize:`0.95rem`},children:`깃발 자리`}),!n.placeId&&e(`p`,{style:{margin:0},children:`모이는 공원을 정하지 않은 크루예요. 공원을 정하면 자리를 고를 수 있어요.`}),n.placeId&&!m&&e(`p`,{style:{margin:0},children:[n.placeName??`이 공원`,`은 아직 실제 지형 지도가 없어 자리를 고를 수 없어요. 공원에 들어온 차례대로 서요.`]}),m&&e(t,{children:[e(`p`,{style:{margin:0},children:[p.flagSpot!=null&&p.flagSpot<g?`지금 자리: ${p.flagSpot+1}번. 다른 동그라미를 누르면 옮겨요.`:`아직 고르지 않았어요 — 공원에 들어온 차례대로 서요. 동그라미를 눌러 자리를 고르세요.`,` `,`회색은 다른 크루 자리, 노란 점은 공원 입구예요.`]}),e(hm,{map:m,cap:g,mine:p.flagSpot,taken:h,busy:a,onPick:e=>void f(()=>re(n.id,e),`${e+1}번 자리에 깃발을 세웠어요.`)}),p.flagSpot!=null&&e(`button`,{type:`button`,disabled:a,onClick:()=>void f(()=>re(n.id,null),`깃발 자리를 내렸어요. 차례대로 서요.`),style:{justifySelf:`start`},children:`자리 내리기`})]}),l&&e(`p`,{role:`status`,style:{margin:0},children:l}),s&&e(`p`,{role:`alert`,style:{margin:0},children:s})]})}function hm({map:t,cap:n,mine:r,taken:i,busy:a,onPick:o}){let s=t.bounds,c=t.tentSpots.slice(0,n),l=[...c.map(e=>e.x),t.entrance.x],u=[...c.map(e=>e.z),t.entrance.z],d=Math.max(s.minX,Math.min(...l)-10),f=Math.min(s.maxX,Math.max(...l)+10),p=Math.max(s.minZ,Math.min(...u)-10),m=Math.min(s.maxZ,Math.max(...u)+10),h=f-d,g=m-p,_=Math.max(h,g)/45,v=e=>e.map(([e,t])=>`${e},${t}`).join(` `);return e(`svg`,{role:`group`,"aria-label":`깃발 자리 고르기`,viewBox:`${d} ${p} ${h} ${g}`,style:{width:`100%`,maxHeight:`22rem`,background:`#ebe8e1`,borderRadius:`12px`},children:[[...t.park,...t.sport??[],...t.sand??[]].map((t,n)=>e(`polygon`,{points:v(t),fill:`#c5e3ad`},`p${n}`)),t.water.map((t,n)=>e(`polygon`,{points:v(t),fill:`#8bb8e8`},`w${n}`)),e(`circle`,{cx:t.entrance.x,cy:t.entrance.z,r:_*.7,fill:`#f2c200`,stroke:`#151b2b`,"stroke-width":_*.15,children:e(`title`,{children:`입구`})}),c.map((t,n)=>{let s=r===n,c=i.get(n),l=s?`#2f5bff`:c?`#9aa1ad`:`#fff`;return e(`g`,{children:[e(`circle`,{cx:t.x,cy:t.z,r:_,fill:l,stroke:`#151b2b`,"stroke-width":_*.12,role:`button`,"aria-label":s?`${n+1}번 자리(우리 크루)`:c?`${n+1}번 자리(${c})`:`${n+1}번 자리 고르기`,"aria-disabled":a||!!c||s,style:{cursor:a||c||s?`default`:`pointer`},onClick:()=>{a||c||s||o(n)}}),e(`text`,{x:t.x,y:t.z,"font-size":_*1.1,"text-anchor":`middle`,"dominant-baseline":`central`,fill:s?`#fff`:`#151b2b`,style:{pointerEvents:`none`},children:n+1})]},n)})]})}var gm=[[`story`,`스토리(세로)`],[`feed`,`게시물`]],_m=e=>({flex:1,padding:`0.55rem 0`,borderRadius:`999px`,border:0,fontWeight:800,background:e?`#151b2b`:`#eef0f4`,color:e?`#fff`:`#151b2b`});function vm({crew:n,token:r}){let[a,o]=$(`story`),[s,c]=$({status:`idle`}),[l,u]=$(``),d=$d(null),f=$d(``);Qd(()=>()=>{f.current&&URL.revokeObjectURL(f.current)},[]),Qd(()=>{d.current=null,c({status:`idle`})},[n.id,r]);async function p(e){o(e),u(``),c({status:`busy`});try{let t=await i(()=>import(`./makeCard-CnREa-Qj.js`),__vite__mapDeps([0,1,2]));d.current??=await t.loadCardSource(n,r);let a=await t.renderCard(d.current,e),o=new File([a],t.cardFileName(d.current.data.crewName,e),{type:`image/png`});f.current&&URL.revokeObjectURL(f.current),f.current=URL.createObjectURL(a);let s=typeof navigator.canShare==`function`&&navigator.canShare({files:[o]});c({status:`ready`,kind:e,url:f.current,file:o,canShare:s})}catch{c({status:`error`,text:`카드를 만들지 못했어요. 잠시 뒤 다시 해 주세요.`})}}function m(){if(s.status!==`ready`)return;let e=document.createElement(`a`);e.href=s.url,e.download=s.file.name,document.body.append(e),e.click(),e.remove(),u(`그림을 저장했어요.`)}async function h(){if(s.status===`ready`)try{await navigator.share({files:[s.file],title:d.current?.data.crewName,text:`같이 달려요! 가입 신청: ${d.current?.data.link??``}`})}catch(e){e?.name!==`AbortError`&&u(`공유하지 못했어요. 「이미지 저장」으로 저장해서 올려 주세요.`)}}let g=s.status===`busy`;return e(`section`,{"aria-label":`공유 카드`,style:{display:`grid`,gap:`0.6rem`},children:[e(`h2`,{style:{margin:0},children:`공유 카드`}),e(`p`,{style:{margin:0},children:`인스타에 올릴 크루 소개 그림을 만들어요. 우리 크루 천막이 선 공원 사진과 가입 QR이 들어가요.`}),e(`div`,{role:`radiogroup`,"aria-label":`카드 크기`,style:{display:`flex`,gap:`0.4rem`},children:gm.map(([t,n])=>e(`button`,{type:`button`,role:`radio`,"aria-checked":a===t,disabled:g,style:_m(a===t),onClick:()=>{s.status===`ready`||s.status===`error`?p(t):o(t)},children:n},t))}),(s.status===`idle`||s.status===`error`)&&e(`button`,{type:`button`,onClick:()=>void p(a),children:`공유 카드 만들기`}),g&&e(`p`,{role:`status`,style:{margin:0},children:`카드를 만드는 중…`}),s.status===`error`&&e(`p`,{role:`alert`,style:{margin:0},children:s.text}),s.status===`ready`&&e(t,{children:[e(`img`,{src:s.url,alt:`공유 카드 미리보기`,style:{width:`100%`,maxWidth:`22rem`,justifySelf:`center`,borderRadius:`12px`,border:`1px solid #e3e6ec`}}),e(`div`,{style:{display:`flex`,gap:`0.5rem`,flexWrap:`wrap`},children:[s.canShare&&e(`button`,{type:`button`,onClick:()=>void h(),children:`공유하기`}),e(`button`,{type:`button`,onClick:m,children:`이미지 저장`})]}),e(`small`,{children:`인스타 스토리에 올린 뒤 「링크」 스티커에 위 크루 링크를 붙이면 보는 사람이 바로 가입 신청으로 와요. 크루 링크를 다시 만들면 예전 카드의 QR은 더 이상 안 열려요.`})]}),l&&e(`p`,{role:`status`,style:{margin:0},children:l})]})}var ym={owner:`크루장`,staff:`운영진`};function bm({url:t}){let[n,r]=$(``);async function i(){try{if(!navigator.clipboard)throw Error(`no clipboard`);await navigator.clipboard.writeText(t),r(`복사했어요`)}catch{r(`복사하지 못했어요. 위 링크를 눌러 직접 복사해 주세요.`)}}return e(`div`,{children:[e(`label`,{children:[`크루 링크`,e(`input`,{readOnly:!0,value:t,onFocus:e=>e.target.select(),style:{width:`100%`}})]}),e(`button`,{type:`button`,onClick:i,children:`링크 복사`}),n&&e(`span`,{role:`status`,children:[` `,n]})]})}function xm({crewId:n}){let[r,i]=$(null),[a,s]=$(!1),[c,l]=$(``),[d,g]=$(!1),[_,C]=$(null);async function w(){try{let e=(await S()).find(e=>e.id===n);if(!e){s(!0);return}let t=im(e.role),[r,a,o,c,l]=await Promise.all([x(n),t?b(n):Promise.resolve([]),t?y(n):Promise.resolve([]),t?m(n):Promise.resolve(``),e.role===`owner`?h(n):Promise.resolve(!0)]);s(!1),i({crew:e,members:r,requests:a,bans:o,link:c?u(c):``,token:c,listed:l})}catch(e){l(P(e))}}Qd(()=>{i(null),s(!1),l(``),w()},[n]);async function T(e,t=!1){if(d)return;g(!0),l(``);let n=!1;try{await e(),n=!0}catch(e){l(P(e))}n&&t?Yf({name:`locker`}):await w(),g(!1)}if(a)return e(`p`,{role:`alert`,children:E.not_member});if(!r)return c?e(`p`,{role:`alert`,children:c}):e(`p`,{children:`불러오는 중…`});let{crew:D,members:O,requests:k,bans:M,link:N,token:I,listed:ne}=r,R=D.role,re=im(R);return e(`main`,{children:[e(`h1`,{children:D.name}),c&&e(`p`,{role:`alert`,children:c}),re&&N&&e(`section`,{children:[e(bm,{url:N}),e(`button`,{type:`button`,disabled:d,onClick:()=>C({title:`링크를 다시 만들까요?`,message:`지금 링크는 더 이상 쓸 수 없어요.`,confirmLabel:`다시 만들기`,run:async()=>{await A(n)}}),children:`다시 만들기`})]}),R===`owner`&&e(`section`,{children:[e(`label`,{children:[e(`input`,{type:`checkbox`,checked:ne,disabled:d,onChange:e=>{let t=e.target.checked;T(()=>ee(n,t))}}),`공원에 보이기`]}),e(`p`,{children:`끄면 공원에 안 보이고, 크루 링크로만 신청할 수 있어요.`})]}),re&&e(mm,{crew:D}),re&&I&&e(vm,{crew:D,token:I}),re&&e(`section`,{children:[e(`h2`,{children:`가입 신청`}),k.length===0?e(`p`,{children:`기다리는 신청이 없어요.`}):e(`ul`,{children:k.map(t=>e(`li`,{children:[e(`strong`,{children:t.nickname}),t.greeting&&e(`span`,{children:[` `,t.greeting]}),e(`button`,{type:`button`,disabled:d,onClick:()=>T(()=>f(t.requestId,!0)),children:`승인`}),e(`button`,{type:`button`,disabled:d,onClick:()=>T(()=>f(t.requestId,!1)),children:`거절`}),e(`button`,{type:`button`,disabled:d,onClick:()=>C({title:`${t.nickname}님을 막을까요?`,message:`신청을 거절하고, 다시 신청할 수 없게 막아요.`,confirmLabel:`막기`,run:()=>o(t.requestId)}),children:`막기`})]},t.requestId))})]}),e(`section`,{children:[e(`h2`,{children:`크루원`}),e(`ul`,{children:O.map(t=>e(`li`,{children:[e(`span`,{children:t.nickname}),ym[t.role]&&e(`small`,{children:[` `,ym[t.role]]}),am(R)&&t.role===`member`&&e(`button`,{type:`button`,disabled:d,onClick:()=>T(()=>F(n,t.userId,`staff`)),children:`운영진으로`}),am(R)&&t.role===`staff`&&e(`button`,{type:`button`,disabled:d,onClick:()=>T(()=>F(n,t.userId,`member`)),children:`크루원으로`}),om(R)&&t.role!==`owner`&&e(`button`,{type:`button`,disabled:d,onClick:()=>C({title:`${t.nickname}님에게 크루장을 넘길까요?`,message:`넘기면 나는 운영진이 돼요.`,confirmLabel:`넘기기`,run:()=>te(n,t.userId)}),children:`크루장 넘기기`}),sm(R,t.role)&&e(`button`,{type:`button`,disabled:d,onClick:()=>C({title:`${t.nickname}님을 내보낼까요?`,confirmLabel:`내보내기`,checkbox:`다시 신청 못 하게`,run:e=>j(n,t.userId,e)}),children:`내보내기`})]},t.userId))})]}),re&&e(`section`,{children:[e(`h2`,{children:`막은 사람`}),M.length===0?e(`p`,{children:`막은 사람이 없어요.`}):e(`ul`,{children:M.map(t=>e(`li`,{children:[e(`span`,{children:t.nickname}),e(`button`,{type:`button`,disabled:d,onClick:()=>T(()=>L(n,t.userId)),children:`막기 풀기`})]},t.userId))})]}),e(`section`,{children:R===`owner`?e(t,{children:[e(`p`,{children:E.transfer_first}),e(`button`,{type:`button`,disabled:d,onClick:()=>C({title:`크루를 지울까요?`,message:`지우면 되돌릴 수 없어요.`,confirmLabel:`지우기`,requireText:D.name,leaves:!0,run:()=>p(n)}),children:`크루 지우기`})]}):e(`button`,{type:`button`,disabled:d,onClick:()=>C({title:`크루에서 나갈까요?`,confirmLabel:`나가기`,leaves:!0,run:()=>v(n)}),children:`크루 나가기`})}),_&&e(cm,{title:_.title,message:_.message,confirmLabel:_.confirmLabel,checkbox:_.checkbox,requireText:_.requireText,onCancel:()=>C(null),onConfirm:e=>{let t=_;C(null),T(()=>t.run(e),t.leaves)}})]})}async function Sm(e,t){return _(await I.rpc(e,t))}async function Cm(e,t=3){return(await Sm(`crew_board`,{p_crew:e,p_limit:t})??[]).map(e=>({category:e.category,rank:e.rank,nickname:e.nickname,recordId:e.record_id,timeSec:e.time_sec,raceName:e.race_name,raceDate:e.race_date,mine:e.mine}))}async function wm(e){return(await Sm(`crew_hidden_records`,{p_crew:e})??[]).map(e=>({recordId:e.record_id,nickname:e.nickname,category:e.category,timeSec:e.time_sec,raceName:e.race_name,hiddenAt:e.hidden_at}))}var Tm=(e,t)=>Sm(`crew_record_cert`,{p_crew:e,p_record:t});async function Em(e,t){await Sm(`hide_board_record`,{p_crew:e,p_record:t})}async function Dm(e,t){await Sm(`unhide_board_record`,{p_crew:e,p_record:t})}async function Om(e,t){return(await Sm(`mate_locker`,{p_crew:e,p_user:t})??[]).map(e=>({record:{id:e.record_id,raceName:e.race_name,raceDate:e.race_date,category:e.category,timeSec:e.time_sec,createdAt:e.created_at},medal:e.has_medal?pf(e):null,cert:null,hiddenIn:[]})).sort(hf)}var km=`기록증을 올리면 여기 올라가요`,Am=`전광판을 불러오지 못했어요`,jm=1e4;function Mm(e,t,n=jm){let r=0;return async()=>{let i=++r,a=await Zf(e().then(Nm),n,`error`);i===r&&t(a)}}function Nm(e){return tp.flatMap(t=>{let n=e.filter(e=>e.category===t).sort((e,t)=>e.rank-t.rank);return n.length?[{category:t,rows:n}]:[]})}function Pm(e,t){if(e.rank===1)return`1위예요`;let n=e.timeSec-t.timeSec;if(n<=0)return`1위와 같은 기록`;let r=Math.floor(n/3600),i=Math.floor(n%3600/60),a=n%60;return`1위와 ${[r?`${r}시간`:``,i?`${i}분`:``,a?`${a}초`:``].filter(Boolean).join(` `)} 차이`}var Fm=4.8,Im=1.9,Lm=5,Rm=`#F4A925`,zm=`#a8761a`,Bm=`#3a2c10`,Vm=1024,Hm=Math.round(Vm*Im/Fm),Um=`불러오는 중…`,Wm=(e,t)=>Array.from(e).slice(0,t).join(``),Gm=e=>({rank:String(e.rank),name:Wm(e.nickname,6),time:`${ap(e.timeSec)} ✓`,race:Wm(e.raceName,8)});function Km(e){return e.rows.map(e=>{let t=Gm(e);return`${t.rank}  ${t.name}  ${t.time}  ${t.race}`})}function qm(){let e=new Uo,t=new Gn({color:`#ffffff`}),n=new Y(new Xr(Fm,Im),t);n.name=`crew-board`,e.add(n);let r=new Y(new Tr(4.96,2.06,.12),new Q({color:`#1c2230`,metalness:.4,roughness:.5}));r.position.z=-.07,e.add(r);let i=`loading`,a=0,o=0,s=0,c=()=>Array.isArray(i)?i:[];function l(){if(i===`loading`)return{category:null,lines:[Um]};if(i===`error`)return{category:null,lines:[Am]};let e=i[a];return e?{category:e.category,lines:Km(e)}:{category:null,lines:[km]}}function u(){let e=c(),n=e[a];t.map?.dispose(),t.map=Yl(Vm,Hm,(t,r,i)=>{t.fillStyle=`#07090d`,t.fillRect(0,0,r,i),t.fillStyle=`#10141b`;for(let e=4;e<i;e+=8)for(let n=4;n<r;n+=8)t.fillRect(n,e,3,3);if(t.textBaseline=`middle`,!n){t.fillStyle=Rm,t.textAlign=`center`,t.font=`800 46px "Gothic A1",sans-serif`,t.fillText(l().lines[0],r/2,i/2);return}t.textAlign=`left`,t.fillStyle=Rm,t.font=`800 46px "Gothic A1",sans-serif`,t.fillText(`크루 기록 · ${ep[n.category]}`,40,52),n.rows.slice(0,3).forEach((e,n)=>{let r=Gm(e),i=138+n*78;t.fillStyle=Rm,t.textAlign=`left`,t.font=`800 54px "Archivo",monospace`,t.fillText(r.rank,40,i),t.font=`800 44px "Gothic A1",sans-serif`,t.fillText(r.name,100,i),t.textAlign=`right`,t.font=`800 52px "Archivo",monospace`,t.fillText(ap(e.timeSec),650,i),t.textAlign=`left`,t.font=`800 36px "Gothic A1",sans-serif`,t.fillText(`✓`,660,i),t.fillStyle=zm,t.font=`700 34px "Gothic A1",sans-serif`,t.fillText(r.race,715,i)});let o=r/2-(e.length-1)*30/2;e.forEach((e,n)=>{t.fillStyle=n===a?Rm:Bm,t.beginPath(),t.arc(o+n*30,i-26,8,0,Math.PI*2),t.fill()})}),t.needsUpdate=!0}return u(),{group:e,hit:n,set(e){i=e,a=0,o=s,u()},tick(e){s=e;let t=c();if(t.length<2)return;let n=Math.floor(Math.max(0,e-o)/Lm)%t.length;n!==a&&(a=n,u())},state:l,dispose(){mu(e)}}}var Jm=1.6,Ym={x:0,z:14};function Xm(e){let t=[];for(let n=0,r=e;r>0;n++,r-=10){let e=Math.min(10,r),i=-n*Jm,a=Array.from({length:e},(t,n)=>n-(e-1)/2);a.sort((e,t)=>Math.abs(e)-Math.abs(t)||e-t);for(let e of a)t.push({x:e,z:i,ry:Math.atan2(Ym.x-e,Ym.z-i)})}return t}var Zm={owner:`크루장`,staff:`운영진`},Qm=12,$m=e=>e*Math.PI/180,eh=Math.tan(19*Math.PI/180),th=3.4,nh=th+Im;function rh(e,t){let n=new Uo,r=Xm(t.members.length),i=Math.max(1,Math.ceil(t.members.length/10)),a=-(i-1)*1.6,o=t.members.length>Qm,s=tu();s.wrapS=s.wrapT=B,s.repeat.set(8,6);let c=new Y(new Tr(34,.3,26),new Q({map:s,roughness:1}));c.position.set(0,-.15,a/2-2),c.receiveShadow=!0,n.add(c);let l=Zl();l.wrapS=l.wrapT=B,l.repeat.set(1,Math.max(2,i+1));let u=new Y(new Xr(26,(i+2)*1.6+2),new Q({map:l,roughness:.85}));u.rotation.x=-Math.PI/2,u.position.set(0,.01,a/2-.4),u.receiveShadow=!0,n.add(u);let d=new Uo;d.position.set(0,0,a-2.6),n.add(d);let f=new Y(new Xr(4.8,1.2),new Q({map:nu(t.crewName,t.placeName??`장소 준비 중`),roughness:.8}));f.position.y=2.6999999999999997,d.add(f);let p=qm(),m=th+Im/2;p.group.position.y=m,d.add(p.group);let h=new Q({color:`#c9ced6`,metalness:.6,roughness:.35});for(let e of[-2.1,2.1]){let t=new Y(new Vs(.05,.05,m,8),h);t.position.set(e,m/2,-.16),d.add(t)}let g=[],_=new Gn({visible:!1}),v=new Vs(.45,.45,1.9,10),y=[];t.members.forEach((i,a)=>{let s=r[a],c=ou({shirt:i.shirt,hair:i.hair});c.position.set(s.x,0,s.z),c.rotation.y=s.ry,su(c,!1,0,0),o&&c.traverse(e=>{e.castShadow=!1}),n.add(c);let l=new Y(v,_);l.position.set(s.x,.95,s.z),l.userData.userId=i.userId,n.add(l),y.push(l);let u=i.userId===t.meId,d=lu(e.tagLayer,u?`${i.nickname} (나)`:i.nickname,Zm[i.role]);u&&(d.el.style.background=`#151b2b`),o&&(d.el.style.fontSize=`10px`,Math.floor(s.x+100)%2&&(d.el.style.marginTop=`-20px`)),g.push({tag:d,at:c})}),e.scene.add(n),n.updateMatrixWorld(!0),n.traverse(e=>{e.matrixAutoUpdate=!1});let b=r.reduce((e,t)=>Math.max(e,Math.abs(t.x)+1.1),4),x=new q(0,.9,a/2-1),S=(i-1)*1.6+2.6+1.5,C=0,w=0,T=0,E=d.localToWorld(new q(0,nh+.08,0)),D=new q(0,0,r.reduce((e,t)=>Math.max(e,t.z),0)+.4),O=new q,k=new q,A=new xl,j=new G,M=t=>{e.camera.updateMatrixWorld();let n=t.project(e.camera);return{x:(n.x+1)/2*e.size.w,y:(1-n.y)/2*e.size.h}};return{setBoard(e){p.set(e)},dispose(){for(let e of g)e.tag.remove();e.scene.remove(n),mu(n),v.dispose()},onTap(n,r){j.set(n,r),A.setFromCamera(j,e.camera);let i=A.intersectObjects([p.hit,...y],!1)[0];i&&(i.object===p.hit?t.onBoard?.(p.state().category):t.onMate?.(i.object.userData.userId))},debugBoard(){return{...p.state(),at:M(p.hit.getWorldPosition(new q)),top:M(d.localToWorld(new q(0,nh+.08,0))).y}},debugMemberAt(e){let t=y.find(t=>t.userData.userId===e);return t?M(t.getWorldPosition(new q)):null},debugBoardVisible(e){p.group.visible=e},tick(t,n){p.tick(n);let{aspect:r}=e.camera;if(r===C&&e.size.w===w&&e.size.h===T)return;C=r,w=e.size.w,T=e.size.h;let i=$m(r<1?58:30),a=b/(eh*r),o=((S*Math.sin(i)+nh*Math.cos(i))/2+.8)/eh,s=Math.max(a,o,9),c=0,l=new q(0,Math.cos(i),-Math.sin(i)),u=1-128/e.size.h,d=-1+240/e.size.h;for(let t=0;t<200;t++){O.copy(x).addScaledVector(l,c),e.camera.position.set(O.x,O.y+s*Math.sin(i),O.z+s*Math.cos(i)),e.camera.lookAt(O),e.camera.updateMatrixWorld();let t=k.copy(E).project(e.camera).y-u,n=d-k.copy(D).project(e.camera).y;if(t<=0&&n<=0)break;t>0&&-n>t?c+=.05:n>0&&-t>n?c-=.05:s*=1.03}for(let t of g)t.tag.follow(t.at,e.camera,e.size.w,e.size.h)}}}function ih({title:t,onClose:n,children:r}){return e(`div`,{onClick:e=>{e.target===e.currentTarget&&n()},style:{position:`absolute`,inset:0,zIndex:20,display:`grid`,placeItems:`center`,padding:`16px`,background:`rgba(21,27,43,.45)`},children:e(`div`,{role:`dialog`,"aria-label":t,style:{width:`100%`,maxWidth:`22rem`,maxHeight:`100%`,overflowY:`auto`,overscrollBehavior:`contain`,background:`#fff`,borderRadius:`16px`,padding:`0 1rem 1rem`,display:`grid`,gap:`0.8rem`},children:[e(`div`,{style:{position:`sticky`,top:0,zIndex:1,display:`flex`,alignItems:`center`,gap:`0.5rem`,padding:`0.8rem 0 0.4rem`,background:`#fff`},children:[e(`h2`,{style:{margin:0,flex:1,fontSize:`1.05rem`,overflowWrap:`anywhere`},children:t}),e(`button`,{type:`button`,"aria-label":`닫기`,onClick:n,style:{flex:`none`,width:`40px`,height:`40px`,borderRadius:`50%`,border:0,background:`#eef0f4`,color:`#151b2b`,fontSize:`1.1rem`,fontWeight:800},children:`✕`})]}),r]})})}var ah={width:`100%`,padding:`0.7rem 1rem`,borderRadius:`12px`,border:`1px solid #c9ced6`,background:`#fff`,fontWeight:800,textAlign:`left`,overflowWrap:`anywhere`},oh=`기록증을 불러오지 못했어요`,sh=e=>({flex:1,padding:`0.45rem 0`,borderRadius:`999px`,border:`1px solid #151b2b`,background:e?`#151b2b`:`#fff`,color:e?`#fff`:`#151b2b`,fontWeight:800}),ch={padding:`0.3rem 0.6rem`,borderRadius:`999px`,border:`1px solid #151b2b`,background:`#fff`,color:`#151b2b`,fontWeight:700,fontSize:`.8rem`};function lh({crewId:t,role:n,initial:r,onClose:i,onChanged:a}){let o=n===`owner`||n===`staff`,[s,c]=$(null),[l,u]=$([]),[d,f]=$(r??null),[p,m]=$(``),[h,g]=$({}),[_,v]=$(null),[y,b]=$(!1);async function x(){try{let[e,n]=await Promise.all([Cm(t,1e3),o?wm(t):Promise.resolve([])]);c(e),u(n),m(``),f(t=>t??Nm(e)[0]?.category??`full`)}catch(e){m(P(e)),c(e=>e??[])}}Qd(()=>{x()},[t]);async function S(e){try{let n=await Tm(t,e.recordId),r=n?await Df(n):null;g(t=>({...t,[e.recordId]:r??``}))}catch{g(t=>({...t,[e.recordId]:``}))}}async function C(e){b(!0);try{await e(),a(),await x()}catch(e){m(P(e))}finally{b(!1)}}let w=(s??[]).filter(e=>e.category===d).sort((e,t)=>e.rank-t.rank),T=w[0],E=w.find(e=>e.mine);return e(ih,{title:`명예의 전당`,onClose:i,children:[e(`div`,{style:{display:`flex`,gap:`0.35rem`},children:tp.map(t=>e(`button`,{type:`button`,"aria-pressed":t===d,style:sh(t===d),onClick:()=>f(t),children:ep[t]},t))}),s===null&&e(`p`,{style:{margin:0},children:`불러오는 중…`}),p&&e(`p`,{role:`alert`,style:{margin:0,color:`#a23a1c`},children:p}),T&&e(`div`,{"data-testid":`hof-top`,style:{display:`grid`,gap:`0.2rem`,padding:`0.9rem 1rem`,borderRadius:`14px`,background:`#07090d`,color:`#F4A925`},children:[e(`span`,{style:{fontSize:`.8rem`,fontWeight:700},children:[`1위 · `,ep[T.category]]}),e(`strong`,{style:{fontSize:`1.25rem`,overflowWrap:`anywhere`},children:T.nickname}),e(`span`,{style:{fontSize:`1.6rem`,fontWeight:800,fontVariantNumeric:`tabular-nums`},children:[ap(T.timeSec),` ✓`]}),e(`span`,{style:{fontSize:`.85rem`,color:`#d9b25a`,overflowWrap:`anywhere`},children:[T.raceName,` · `,up(T.raceDate)]})]}),s!==null&&!E&&e(`p`,{style:{margin:0,color:`#3a4252`,fontSize:`.88rem`},children:`기록증을 올리면 여기 올라가요. 라커룸 「내 기록」에서 기록을 열어 기록증을 올려 주세요.`}),w.length>0&&e(`section`,{style:{display:`grid`,gap:`0.3rem`},children:w.map(t=>e(`div`,{"data-testid":t.mine?`hof-mine`:`hof-row`,style:{display:`grid`,gap:`0.3rem`,padding:`0.5rem 0.6rem`,borderRadius:`10px`,border:`1px solid #eef0f4`,background:t.mine?`#fff3d6`:`#fff`},children:[e(`div`,{style:{display:`flex`,gap:`0.5rem`,alignItems:`baseline`},children:[e(`strong`,{style:{width:`2.2rem`,flex:`none`},children:[t.rank,`위`]}),e(`span`,{style:{flex:1,minWidth:0,fontWeight:700,overflowWrap:`anywhere`},children:t.nickname}),e(`span`,{style:{flex:`none`,fontWeight:800,fontVariantNumeric:`tabular-nums`},children:[ap(t.timeSec),` ✓`]})]}),e(`span`,{style:{color:`#3a4252`,fontSize:`.8rem`,overflowWrap:`anywhere`},children:[t.raceName,` · `,up(t.raceDate)]}),t.mine&&T&&e(`span`,{style:{fontSize:`.85rem`,fontWeight:800,color:`#8a5a00`},children:Pm(t,T)}),o&&e(`div`,{style:{display:`flex`,gap:`0.35rem`,flexWrap:`wrap`},children:[e(`button`,{type:`button`,style:ch,onClick:()=>{S(t)},children:`기록증 보기`}),e(`button`,{type:`button`,style:{...ch,borderColor:`#a23a1c`,color:`#a23a1c`},disabled:y,onClick:()=>v(t),children:`전광판에서 내리기`})]}),t.recordId in h&&(h[t.recordId]?e(`img`,{src:h[t.recordId],alt:`기록증`,style:{width:`100%`,borderRadius:`8px`}}):e(`p`,{style:{margin:0,color:`#a23a1c`,fontSize:`.85rem`},children:oh}))]},t.recordId))}),o&&l.length>0&&e(`details`,{children:[e(`summary`,{style:{fontWeight:800},children:[`내린 기록 `,l.length,`개`]}),e(`div`,{style:{display:`grid`,gap:`0.3rem`,marginTop:`0.4rem`},children:l.map(n=>e(`div`,{style:{display:`flex`,gap:`0.4rem`,alignItems:`center`,flexWrap:`wrap`},children:[e(`span`,{style:{flex:1,minWidth:0,fontSize:`.85rem`,overflowWrap:`anywhere`},children:[n.nickname,` · `,ep[n.category],` · `,ap(n.timeSec),` · `,n.raceName]}),e(`button`,{type:`button`,style:ch,disabled:y,onClick:()=>{C(()=>Dm(t,n.recordId))},children:`다시 올리기`})]},n.recordId))})]}),_&&e(cm,{title:`전광판에서 내리기`,message:`이 기록을 우리 크루 전광판에서 내릴까요? 본인 라커에는 남아요.`,confirmLabel:`내리기`,onCancel:()=>v(null),onConfirm:()=>{let e=_;v(null),C(()=>Em(t,e.recordId))}})]})}var uh=`채팅은 다음 단계에서 열려요`;function dh({crewId:t,title:n,placeId:r,onHall:i}){let a={pointerEvents:`auto`,padding:`0.6rem 1.1rem`,borderRadius:`999px`,border:0,background:`#151b2b`,color:`#fff`,fontWeight:800};return e(`div`,{style:{position:`absolute`,inset:0,pointerEvents:`none`,zIndex:5},children:[e(`h1`,{style:{position:`absolute`,top:`0.6rem`,left:`16px`,right:`16px`,margin:0,fontSize:`1.05rem`,textAlign:`center`,color:`#151b2b`,textShadow:`0 1px 2px #fff`},children:n}),e(`div`,{style:{position:`absolute`,bottom:`calc(1rem + env(safe-area-inset-bottom))`,left:`16px`,right:`16px`,display:`grid`,gap:`0.4rem`,justifyItems:`center`},children:[e(`small`,{style:{color:`#151b2b`,textShadow:`0 1px 2px #fff`},children:uh}),e(`div`,{style:{display:`flex`,gap:`0.5rem`,flexWrap:`wrap`,justifyContent:`center`},children:[e(`button`,{type:`button`,style:a,onClick:()=>Yf({name:`locker`}),children:`라커룸으로`}),i&&e(`button`,{type:`button`,style:a,onClick:i,children:`명예의 전당`}),r&&e(`button`,{type:`button`,style:a,onClick:()=>Yf({name:`park`,placeId:r}),children:`공원으로`}),e(`button`,{type:`button`,style:a,onClick:()=>Yf({name:`manage`,crewId:t}),children:`크루원·관리`}),e(`button`,{type:`button`,style:{...a,background:`#8a92a3`},disabled:!0,title:uh,children:`채팅`})]})]})]})}var fh=`이 브라우저에서는 3D 화면을 열 수 없어요. 크롬이라면 설정 → 시스템 → 「가능한 경우 그래픽 가속 사용」을 켜고 다시 열거나, 다른 브라우저로 열어 주세요.`;function ph({build:t,deps:n,children:r}){let i=$d(null),a=$d(t);a.current=t;let[o,s]=$(!1);return Qd(()=>{let e=i.current;if(!e)return;let t=document.createElement(`canvas`);Object.assign(t.style,{position:`absolute`,inset:`0`,width:`100%`,height:`100%`,display:`block`,touchAction:`none`});let n=document.createElement(`div`);Object.assign(n.style,{position:`absolute`,inset:`0`,pointerEvents:`none`,overflow:`hidden`}),e.append(t,n);let r;try{r=_u(t,n)}catch{t.remove(),n.remove(),s(!0);return}try{r.setRoom(e=>a.current(e))}catch{r.dispose(),t.remove(),n.remove(),s(!0);return}return()=>{r.dispose(),t.remove(),n.remove()}},n),e(`div`,{style:{position:`relative`,width:`100%`,height:`calc(100dvh - 3.2rem - env(safe-area-inset-top))`,minHeight:`60vh`,overflow:`hidden`,background:`#dfe6ef`},children:[o?e(`p`,{role:`alert`,style:{position:`absolute`,top:`3rem`,left:0,right:0,margin:0,padding:`0 16px`,zIndex:4},children:fh}):e(`div`,{ref:i,style:{position:`absolute`,inset:0}}),r]})}var mh=(e,t)=>`${e} · ${t??`장소 준비 중`}`;function hh({children:t}){return e(`main`,{style:{padding:`1rem 16px`},children:[e(`p`,{role:`alert`,children:t}),e(`button`,{type:`button`,onClick:()=>Yf({name:`locker`}),children:`라커룸으로`})]})}function gh({crewId:t,meId:n}){let[r,i]=$({status:`loading`}),a=$d(`loading`),o=$d(null),s=e=>{a.current=e,o.current?.setBoard(e)},[c,l]=$(null),u=$d(!0);Qd(()=>()=>{u.current=!1},[]);let d=$d(t);d.current=t;let f=$d(null);f.current??=Mm(()=>Cm(d.current),e=>{u.current&&s(e)});let p=()=>f.current();if(Qd(()=>{},[]),Qd(()=>{let e=!0;return i({status:`loading`}),(async()=>{try{let n=(await S()).find(e=>e.id===t);if(!n){e&&i({status:`denied`});return}let r=await x(t);if(!e)return;i({status:`ready`,crew:n,members:r}),s(`loading`),p()}catch(t){e&&i({status:`error`,text:P(t)})}})(),()=>{e=!1}},[t]),r.status===`loading`)return e(`p`,{children:`불러오는 중…`});if(r.status===`denied`)return e(hh,{children:`이 크루 모임 장소에는 크루원만 들어갈 수 있어요.`});if(r.status===`error`)return e(hh,{children:r.text});let{crew:m,members:h}=r;return e(`div`,{"data-testid":`place`,children:e(ph,{build:e=>{let r=rh(e,{crewName:m.name,placeName:m.placeName,members:h,meId:n,onBoard:e=>l({initial:e??void 0}),onMate:e=>Yf(e===n?{name:`locker`}:{name:`mate`,crewId:t,userId:e})});return r.setBoard(a.current),o.current=r,r},deps:[r],children:[e(dh,{crewId:m.id,placeId:m.placeId,title:mh(m.name,m.placeName),onHall:()=>l({})}),c&&e(lh,{crewId:m.id,role:m.role,initial:c.initial,onClose:()=>l(null),onChanged:()=>{p()}})]})})}var _h=[`#e4572e`,`#2f5bff`,`#17bebb`,`#ffc914`,`#76b041`,`#a23b72`,`#f28f3b`,`#4b3f72`],vh=[`#24201b`,`#5b3a29`,`#a8741a`,`#c9ced6`],yh=Array.from({length:30},(e,t)=>{let n=t===0?`owner`:t<3?`staff`:`member`;return{userId:`fake-${t}`,role:n,nickname:t===0?`크루장`:`달리미${t}`,shirt:_h[t%_h.length],hair:vh[t%vh.length]}}),bh=[{category:`full`,rank:1,nickname:`크루장`,recordId:`f1`,timeSec:10560,raceName:`춘천마라톤`,raceDate:`2026-10-25`,mine:!1},{category:`full`,rank:2,nickname:`달리미3`,recordId:`f2`,timeSec:11720,raceName:`JTBC 서울마라톤`,raceDate:`2026-11-01`,mine:!1},{category:`full`,rank:3,nickname:`달리미5`,recordId:`f3`,timeSec:12345,raceName:`경주국제마라톤`,raceDate:`2026-10-18`,mine:!0},{category:`10k`,rank:1,nickname:`달리미1`,recordId:`f4`,timeSec:2460,raceName:`서울10K`,raceDate:`2026-04-01`,mine:!1},{category:`10k`,rank:2,nickname:`달리미8`,recordId:`f5`,timeSec:2610,raceName:`한강나이트런`,raceDate:`2026-08-15`,mine:!1}];function xh(){let t=$d(null);return Qd(()=>{},[]),e(`div`,{"data-testid":`place`,children:e(ph,{build:e=>{let n=rh(e,{crewName:`시험 크루 30명`,placeName:`반포한강공원`,members:yh,meId:`fake-5`});return n.setBoard(Nm(bh)),t.current=n,n},deps:[],children:e(dh,{crewId:`dev`,title:mh(`시험 크루 30명`,`반포한강공원`)})})})}var Sh=`#2f5bff`,Ch=`#e0a62b`,wh=wl.rz+7.6,Th=wl.rz+5.6,Eh=1.4;function Dh(e,t){if(!Al(e.x,e.z)){let t=wl.rx+7,n=wl.rz+7,r=1/Math.sqrt((e.x/t)**2+(e.z/n)**2);e.x*=r*.999,e.z*=r*.999}for(let n of t){let t=e.x-n.x,r=e.z-n.z,i=Math.hypot(t,r);if(i<1.1){let a=1.1/(i||1);e.x=n.x+t*a,e.z=n.z+r*a}}return e}function Oh(e,t,n){let r=new Ws;if(r.absellipse(0,0,e,t,0,Math.PI*2,!1,0),n){let e=new Ls;e.absellipse(0,0,n.rx,n.rz,0,Math.PI*2,!0,0),r.holes.push(e)}return r}function kh(e,t){let n=new Uo,r=kl(t.crews.length),i=tu();i.wrapS=i.wrapT=B,i.repeat.set(22,20);let a=new Y(new Tr(110,.3,100),new Q({map:i,roughness:1}));a.position.y=-.15,a.receiveShadow=!0,n.add(a);let o=new Y(new jc(Oh(wl.rx+1.3,wl.rz+1.3,{rx:wl.rx-1.3,rz:wl.rz-1.3}),64),new Q({color:`#eadfc9`,roughness:.95}));o.rotation.x=-Math.PI/2,o.position.y=.012,o.receiveShadow=!0,n.add(o);let s=new Y(new jc(Oh(wl.rx-1.3,wl.rz-1.3),64),new Q({color:`#8fc27a`,roughness:1}));s.rotation.x=-Math.PI/2,s.position.y=.008,s.receiveShadow=!0,n.add(s);let c=new Q({color:`#8a6a45`,roughness:.9}),l=new Q({color:`#5f9d52`,roughness:.9}),u=new Vs(.16,.22,1.2,8),d=new Nc(1,16,12);for(let e=0;e<12;e++){let t=(e+.5)/12*Math.PI*2;if(Math.abs(Math.sin(t))<.22&&Math.cos(t)>0)continue;let r=new Uo;r.position.set((wl.rx+9.6)*Math.sin(t),0,(wl.rz+9.6)*Math.cos(t));let i=.85+e%3*.2,a=new Y(u,c);a.position.y=.6*i,a.scale.setScalar(i),a.castShadow=!0,r.add(a);let o=new Y(d,l);o.position.y=1.9*i,o.scale.set(1.15*i,1.05*i,1.15*i),o.castShadow=!0,r.add(o),n.add(r)}let f=new Q({color:`#c9ced6`,metalness:.6,roughness:.35}),p=new Uo;p.position.set(0,0,wh),n.add(p);for(let e of[-2.7,2.7]){let t=new Y(new Vs(.1,.1,1.1,10),f);t.position.set(e,.55,0),t.castShadow=!0,p.add(t)}let m=new Y(new Xr(4.4,1.1),new Q({map:nu(t.placeName??`런라커 공원`,`크루 천막을 찾아가 보세요`),roughness:.8}));m.rotation.x=-Math.PI/2,m.position.set(0,.03,0),m.receiveShadow=!0,p.add(m);let h={[Sh]:new Q({color:Sh,roughness:.8}),[Ch]:new Q({color:Ch,roughness:.8})},g=new Q({color:`#f3f1ec`,roughness:.9}),_=new Hs(1.35,.95,4),v=new Tr(1.6,.8,1.3),y=new Vs(.04,.04,3.2,8),b=new Xr(1.1,.69),x=new Xr(1.3,1.3),S=[],C=[];t.crews.forEach((i,a)=>{let o=r[a],s=i.myStatus===`member`,c=s?Sh:Ch,l=-Math.sin(o.ry),u=-Math.cos(o.ry),d=new Uo;d.position.set(o.x+l*Eh,0,o.z+u*Eh),d.rotation.y=o.ry;let p=new Y(v,g);p.position.y=.4,p.castShadow=!0,p.receiveShadow=!0,d.add(p);let m=new Y(_,h[c]);m.position.y=1.27,m.rotation.y=Math.PI/4,m.castShadow=!0,d.add(m);let w=new Y(y,f);w.position.set(.95,1.6,.3),w.castShadow=!0,d.add(w);let T=i.logoPath&&t.logoUrl?t.logoUrl(i.logoPath):null,E=new Q({map:T?iu(i.name,c,T):ru(i.name,c),roughness:.9}),D=new Uo;D.position.set(.95,0,.3),T&&(D.rotation.y=-o.ry),d.add(D);let O=T?x:b,k=T?.66:.55,A=T?2.55:2.85,j=new Y(O,E);j.position.set(k,A,0),D.add(j);let M=new Y(O,E);M.position.set(k,A,-.005),M.rotation.y=Math.PI,D.add(M),n.add(d),C.push({x:d.position.x,z:d.position.z});let N=new Tn;N.position.set(d.position.x,1.45,d.position.z),n.add(N);let P=lu(e.tagLayer,i.name,s?`내 크루`:void 0,()=>t.onSelect(i.crewId));s||(P.el.style.background=Ch,P.el.style.color=`#151b2b`),S.push({tag:P,at:N})});let w=ou(t.me);w.position.set(0,0,Th),w.rotation.y=Math.PI,n.add(w);let T=yu(n,w,e=>Dh(e,C));e.scene.add(n);let E=lu(e.tagLayer,`${t.me.nickname} (나)`);E.el.style.background=`#151b2b`;let D=new xl,O=new G,k={pos:new q,look:new q},A=new q,j=new q,M=1,N=()=>{let t=(e.camera.aspect<1?2.2:1.1)*M;k.pos.set(w.position.x*.6,7.2*t,w.position.z*.8+9.4*t),k.look.set(w.position.x*.6,.9,w.position.z*.8-1.6)};N(),A.copy(k.pos),j.copy(k.look);let P=-1,ee=NaN,F=NaN,te=NaN,I=0,L=0;return{zoomBy(e){return M=pu(M*e),M},dispose(){T.dispose();for(let e of S)e.tag.remove();E.remove(),e.scene.remove(n),mu(n)},onTap(t,n){O.set(t,n),D.setFromCamera(O,e.camera);let r=D.intersectObject(a)[0];r&&T.goTo(r.point)},tick(n,i){T.step(n,i);let a=Ml(w.position,r);a!==P&&(P=a,a>=0&&t.onSelect(t.crews[a].crewId)),N();let o=Math.min(1,n*3.5);if(A.lerp(k.pos,o),j.lerp(k.look,o),e.camera.position.copy(A),e.camera.lookAt(j),e.camera.updateMatrixWorld(),E.follow(w,e.camera,e.size.w,e.size.h),A.x!==ee||A.y!==F||A.z!==te||e.size.w!==I||e.size.h!==L){ee=A.x,F=A.y,te=A.z,I=e.size.w,L=e.size.h;for(let t of S)t.tag.follow(t.at,e.camera,e.size.w,e.size.h)}}}}var Ah={color:`#151b2b`,textShadow:`0 1px 2px #fff`},jh={width:`44px`,height:`44px`,borderRadius:`50%`,border:`1px solid #c9ced6`,background:`rgba(255,255,255,.92)`,color:`#151b2b`,fontSize:`1.3rem`,fontWeight:800,lineHeight:1,boxShadow:`0 1px 4px rgba(0,0,0,.15)`};function Mh({title:t,credit:n,empty:r,more:i,canCreate:a,onList:o,onZoom:s}){let c={pointerEvents:`auto`,padding:`0.6rem 1.1rem`,borderRadius:`999px`,border:0,background:`#151b2b`,color:`#fff`,fontWeight:800};return e(`div`,{style:{position:`absolute`,inset:0,pointerEvents:`none`,zIndex:5},children:[e(`h1`,{style:{position:`absolute`,top:`0.6rem`,left:`16px`,right:`16px`,margin:0,fontSize:`1.05rem`,textAlign:`center`,...Ah},children:t}),s&&e(`div`,{style:{position:`absolute`,right:`12px`,top:`38%`,display:`grid`,gap:`0.5rem`,pointerEvents:`auto`},children:[e(`button`,{type:`button`,"aria-label":`가까이 보기`,onClick:()=>s(1/1.35),style:jh,children:`＋`}),e(`button`,{type:`button`,"aria-label":`멀리 보기`,onClick:()=>s(1.35),style:jh,children:`－`})]}),n&&e(`a`,{href:`https://www.openstreetmap.org/copyright`,target:`_blank`,rel:`noopener noreferrer`,style:{position:`absolute`,bottom:`calc(0.05rem + env(safe-area-inset-bottom))`,right:`16px`,pointerEvents:`auto`,fontSize:`0.7rem`,lineHeight:`0.85rem`,color:`#151b2b`,background:`rgba(255,255,255,.7)`,padding:`0 6px`,borderRadius:`4px`},children:`© OpenStreetMap contributors`}),e(`div`,{style:{position:`absolute`,bottom:`calc(1rem + env(safe-area-inset-bottom))`,left:`16px`,right:`16px`,display:`grid`,gap:`0.4rem`,justifyItems:`center`},children:[i>0&&e(`small`,{style:Ah,children:`이 공원에 크루가 더 있어요 — 목록에서 보세요 (+${i})`}),r&&e(`small`,{style:Ah,children:`아직 이 공원에 보이는 크루가 없어요.`}),e(`div`,{style:{display:`flex`,gap:`0.5rem`,flexWrap:`wrap`,justifyContent:`center`},children:[e(`button`,{type:`button`,style:c,onClick:()=>Yf({name:`locker`}),children:`라커룸으로`}),e(`button`,{type:`button`,style:c,onClick:o,children:`이 공원 크루 목록`}),r&&a&&e(`button`,{type:`button`,style:c,onClick:()=>Yf({name:`newCrew`}),children:`크루 만들기`})]})]})]})}var Nh=[`새벽러너스`,`한강 번개`,`반포 달리기`,`야간 5K`,`주말 장거리`,`초보 환영 크루`,`페이스메이커즈`,`러닝 수다방`,`퇴근 후 10K`,`트랙 클럽`,`해뜨기 전에`,`아주 아주 이름이 긴 러닝 크루 이름 시험`].map((e,t)=>({crewId:`dev-${t}`,name:e,runSchedule:`매주 토 7시`,intro:``,myStatus:t===1||t===6?`member`:`none`})),Ph={nickname:`러너`,shirt:`#2f5bff`,hair:`#3a2a1e`};function Fh(){return e(`div`,{"data-testid":`park`,children:e(ph,{build:e=>kh(e,{me:Ph,crews:Nh,onSelect:e=>{console.info(`select`,e)}}),deps:[]})})}function Ih({placeId:t}){let n=t??`banpo-hangang`,[r,i]=$(void 0),a=$d(null);if(Qd(()=>{let e=!0;return Ul(n).then(t=>{e&&i(t)}),()=>{e=!1}},[n]),Qd(()=>{if(!t||!r)return;let e=window,n=e.__rl??={};return n.avatarPos=()=>a.current?.debugAvatarPos?.()??null,n.avatarWalkable=()=>{let e=a.current?.debugAvatarPos?.();return e?ql(r,e.x,e.z):null},()=>{delete n.avatarPos,delete n.avatarWalkable}},[t,r]),r===void 0)return e(`p`,{children:`지도를 불러오는 중…`});if(r===null)return e(`p`,{role:`alert`,children:`지도를 불러오지 못했어요.`});let o=t?Nh.map((e,t)=>({...e,myStatus:t===0?`member`:`none`})):Nh;return e(`div`,{"data-testid":`park`,children:e(ph,{build:e=>{let i=Nd(e,{map:r,me:Ph,crews:o,placeName:t?n:`반포한강공원`,onSelect:e=>{console.info(`select`,e)}});return a.current=i,i},deps:[r],children:t&&e(Mh,{title:n,credit:!0,empty:!1,more:0,canCreate:!1,onList:()=>{},onZoom:e=>{a.current?.zoomBy?.(e)}})})})}var Lh={pointerEvents:`auto`,border:0,borderRadius:`999px`,background:`#151b2b`,color:`#fff`,fontWeight:800};function Rh({nickname:t,count:n,loading:r,page:i,pages:a,onPage:o,onRecords:s,onDoor:c,doorLabel:l=`나가기`,emptyNote:u=`진열장 빈 칸을 눌러 메달을 넣어 보세요`}){return e(`div`,{style:{position:`absolute`,inset:0,pointerEvents:`none`,zIndex:5},children:[e(`h1`,{style:{position:`absolute`,top:`0.6rem`,left:`16px`,right:`16px`,margin:0,fontSize:`1.05rem`,textAlign:`center`,color:`#151b2b`,textShadow:`0 1px 2px #fff`},children:[t,`의 라커룸`]}),e(`p`,{style:{position:`absolute`,top:`2.1rem`,left:`16px`,right:`16px`,margin:0,fontSize:`.85rem`,textAlign:`center`,color:`#3a4252`,textShadow:`0 1px 2px #fff`},children:r?`불러오는 중…`:n?`메달 ${n}개`:u}),s&&e(`button`,{type:`button`,onClick:s,style:{...Lh,position:`absolute`,top:`3.6rem`,right:`16px`,padding:`0.5rem 0.9rem`,fontSize:`.9rem`},children:`내 기록`}),a>1&&e(`div`,{style:{position:`absolute`,bottom:`calc(4.4rem + env(safe-area-inset-bottom))`,left:`50%`,transform:`translateX(-50%)`,display:`flex`,gap:`0.6rem`,alignItems:`center`,pointerEvents:`auto`,background:`rgba(255,255,255,.85)`,borderRadius:`999px`,padding:`0.25rem 0.4rem`},children:[e(`button`,{type:`button`,"aria-label":`앞 진열 줄`,disabled:i<=0,onClick:()=>o(i-1),style:{...Lh,width:`40px`,height:`40px`,fontSize:`1.2rem`},children:`‹`}),e(`span`,{style:{fontWeight:800,minWidth:`3.5rem`,textAlign:`center`},children:[i+1,` / `,a]}),e(`button`,{type:`button`,"aria-label":`다음 진열 줄`,disabled:i>=a-1,onClick:()=>o(i+1),style:{...Lh,width:`40px`,height:`40px`,fontSize:`1.2rem`},children:`›`})]}),e(`button`,{type:`button`,onClick:c,style:{...Lh,position:`absolute`,bottom:`calc(1rem + env(safe-area-inset-bottom))`,left:`50%`,transform:`translateX(-50%)`,padding:`0.7rem 1.6rem`},children:l})]})}var zh=`이 크루원의 라커는 볼 수 없어요.`;function Bh({crewId:t,text:n}){return e(`main`,{style:{padding:`1rem 16px`,display:`grid`,gap:`0.8rem`,justifyItems:`start`},children:[e(`p`,{role:`alert`,style:{margin:0},children:n}),e(`button`,{type:`button`,onClick:()=>Yf({name:`crew`,crewId:t}),children:`크루 모임 장소로`})]})}function Vh({crewId:t,userId:n,meId:r}){let[i,a]=$({status:`loading`}),[o,s]=$(new Map),[c,l]=$(0),[u,d]=$(null),f=$d(null);Qd(()=>{if(n===r){Yf({name:`locker`});return}let e=!0;return(async()=>{try{let r=(await x(t)).find(e=>e.userId===n);if(!r){e&&a({status:`denied`});return}let i=await Om(t,n);if(!e)return;a({status:`ready`,mate:r,items:i});let o=await Zf(kf(i.flatMap(e=>e.medal?.photoPath?[e.medal.photoPath]:[])),8e3,new Map),c=await Promise.all([...o].map(async([e,t])=>[e,await Qf(t)])),l=new Map(c.filter(([,e])=>e)),u=new Map;for(let e of i){let t=e.medal?.photoPath?l.get(e.medal.photoPath):void 0;t&&u.set(e.record.id,t)}e&&u.size&&s(u)}catch(t){if(!e)return;let n=t.code;a(n===`not_member`?{status:`denied`}:{status:`error`,text:P(t)})}})(),()=>{e=!1}},[t,n,r]);let p=i.status===`ready`?i.items:[],m=$d({items:p,photos:o,page:c});if(m.current={items:p,photos:o,page:c},Qd(()=>{f.current?.setShowcase(p,o,c)},[p,o,c]),Qd(()=>{},[]),i.status===`loading`)return e(`p`,{children:`불러오는 중…`});if(i.status===`denied`)return e(Bh,{crewId:t,text:zh});if(i.status===`error`)return e(Bh,{crewId:t,text:i.text});let{mate:h}=i,g=p.filter(e=>e.medal),_=Math.max(1,Math.ceil(g.length/6)),v=()=>Yf({name:`crew`,crewId:t});return e(`div`,{"data-testid":`locker`,children:e(ph,{build:e=>{let t=nm(e,{nickname:h.nickname,shirt:h.shirt,hair:h.hair},{...m.current,readOnly:!0,onDoor:v,onAdd:()=>{},onOpen:e=>{let t=m.current.items.find(t=>t.record.id===e);t&&d(t)}});return f.current=t,t},deps:[h.userId],children:[e(Rh,{nickname:h.nickname,count:g.length,page:Math.min(c,_-1),pages:_,onPage:l,onDoor:v,doorLabel:`크루 모임 장소로`,emptyNote:`진열한 메달이 아직 없어요`}),u&&e(ih,{title:u.record.raceName,onClose:()=>d(null),children:e(`dl`,{style:{margin:0,display:`grid`,gridTemplateColumns:`auto 1fr`,gap:`0.35rem 0.8rem`},children:[e(`dt`,{style:{fontWeight:700},children:`날짜`}),e(`dd`,{style:{margin:0},children:up(u.record.raceDate)}),e(`dt`,{style:{fontWeight:700},children:`종목`}),e(`dd`,{style:{margin:0},children:ep[u.record.category]}),e(`dt`,{style:{fontWeight:700},children:`기록`}),e(`dd`,{style:{margin:0,fontWeight:800,fontVariantNumeric:`tabular-nums`},children:ap(u.record.timeSec)})]})})]})})}var Hh=`runlocker.deleted`;function Uh(){try{sessionStorage.setItem(Hh,`1`)}catch{}}function Wh(){try{let e=sessionStorage.getItem(Hh)===`1`;return sessionStorage.removeItem(Hh),e}catch{return!1}}function Gh(){let[t,n]=$(()=>Wh()?`탈퇴가 끝났어요. 그동안 함께 달려 주셔서 고마워요.`:``),[r,i]=$(!1);async function a(){try{await Bf()}catch{n(`카카오 로그인을 시작하지 못했어요. 잠시 뒤 다시 해 주세요.`)}}return e(`main`,{class:`login`,children:[e(`h1`,{children:`런라커`}),e(`p`,{children:`크루와 함께 달리는 나만의 라커`}),e(`button`,{type:`button`,class:`kakao`,onClick:a,children:`카카오로 시작하기`}),!1,t&&e(`p`,{role:`status`,children:t}),e(`p`,{class:`legal`,children:[e(`a`,{href:`#/terms`,children:`이용약관`}),` · `,e(`a`,{href:`#/privacy`,children:`개인정보 처리방침`})]})]})}var Kh=`광화수문은 돌색 몸통과 흰 지도판으로만 나와요. 지도는 불을 켜면 뒤에서 비쳐요.`,qh=e=>({padding:`0.5rem 0.8rem`,borderRadius:`999px`,border:`1px solid #151b2b`,background:e?`#151b2b`:`#fff`,color:e?`#fff`:`#151b2b`,fontWeight:800});function Jh({label:t,list:n,value:r,onPick:i}){return e(`div`,{style:{display:`grid`,gap:`0.3rem`},children:[e(`span`,{style:{fontWeight:700},children:t}),e(`div`,{style:{display:`flex`,gap:`0.5rem`,flexWrap:`wrap`},children:n.map(([t,n])=>e(`button`,{type:`button`,"aria-label":n,title:n,"aria-pressed":r.toUpperCase()===t.toUpperCase(),onClick:()=>i(t),style:{width:`40px`,height:`40px`,borderRadius:`50%`,background:t,border:r.toUpperCase()===t.toUpperCase()?`3px solid #2f5bff`:`1px solid #c9ced6`}},t))})]})}function Yh({item:n,onChange:r,onEdit:i,onClose:a}){let[o,s]=$(!1),[c,l]=$(``),u=n.record,d=n.medal.look;async function f(e){if(o)return;let t={...d,...e};s(!0),l(``);try{await Sf(u.id,t),r({...n,medal:{...n.medal,look:t}})}catch(e){l(P(e))}finally{s(!1)}}let p=d.caseType===`gwang`;return e(ih,{title:u.raceName,onClose:a,children:[e(`p`,{style:{margin:0,color:`#3a4252`},children:[up(u.raceDate),` · `,ep[u.category],` · `,e(`strong`,{style:{color:`#151b2b`,fontVariantNumeric:`tabular-nums`},children:ap(u.timeSec)})]}),e(`div`,{style:{display:`grid`,gap:`0.3rem`},children:[e(`span`,{style:{fontWeight:700},children:`케이스`}),e(`div`,{style:{display:`flex`,gap:`0.4rem`,flexWrap:`wrap`},children:[e(`button`,{type:`button`,"aria-pressed":!p,style:qh(!p),disabled:o,onClick:()=>{p&&f({caseType:`hex`})},children:`육각 고정형`}),e(`button`,{type:`button`,"aria-pressed":p,style:qh(p),disabled:o,onClick:()=>{p||f({caseType:`gwang`})},children:`광화수문`})]})]}),p?e(`p`,{style:{margin:0,color:`#3a4252`},children:Kh}):e(t,{children:[e(Jh,{label:`본체`,list:dp,value:d.body,onPick:e=>{f({body:e})}}),e(Jh,{label:`글자`,list:fp,value:d.text,onPick:e=>{f({text:e})}}),e(Jh,{label:`코스`,list:pp,value:d.route,onPick:e=>{f({route:e})}})]}),e(`label`,{style:{display:`flex`,gap:`0.5rem`,alignItems:`center`,fontWeight:700},children:[e(`input`,{type:`checkbox`,checked:d.led,disabled:o,onChange:e=>{f({led:e.target.checked})}}),`불 켜기(LED)`]}),c&&e(`p`,{role:`alert`,style:{margin:0},children:c}),e(`div`,{style:{display:`flex`,justifyContent:`flex-end`},children:e(`button`,{type:`button`,style:qh(!0),onClick:i,children:`고치기`})})]})}var Xh=1600;function Zh(e,t,n=Xh){let r=Math.max(e,t);if(r<=n)return{w:e,h:t};let i=n/r;return{w:Math.round(e*i),h:Math.round(t*i)}}async function Qh(e){if(typeof createImageBitmap==`function`)try{return await createImageBitmap(e)}catch{}let t=URL.createObjectURL(e);try{let e=new Image;return e.src=t,await e.decode(),Object.assign(e,{width:e.naturalWidth,height:e.naturalHeight})}finally{URL.revokeObjectURL(t)}}var $h=(e,t,n)=>new Promise(r=>e.toBlob(r,t,n));async function eg(e){let t;try{t=await Qh(e)}catch{throw Error(`cert_unreadable`)}if(!t.width||!t.height)throw Error(`cert_unreadable`);let{w:n,h:r}=Zh(t.width,t.height),i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`);if(!a)throw Error(`cert_unreadable`);a.fillStyle=`#fff`,a.fillRect(0,0,n,r),a.drawImage(t,0,0,n,r),`close`in t&&typeof t.close==`function`&&t.close();for(let e of[.85,.7]){let t=await $h(i,`image/webp`,e);if(t&&t.type===`image/webp`||(t=await $h(i,`image/jpeg`,e)),t&&t.size<=1048576)return t}throw Error(`cert_too_big`)}var tg=(e,t,n,r)=>[t+1<n?e+1:-1,t?e-1:-1,e+n<r?e+n:-1,e-n];function ng(e,t,n){let r=t*n,i=new Int32Array(r),a=new Int32Array(r),o=0,s=0,c=0;for(let n=0;n<r;n++){if(!e[n]||i[n])continue;i[n]=++c;let l=0,u=0;for(a[u++]=n;u;){let n=a[--u];l++;for(let o of tg(n,n%t,t,r))o>=0&&e[o]&&!i[o]&&(i[o]=c,a[u++]=o)}l>o&&(o=l,s=c)}let l=new Uint8Array(r);if(o)for(let e=0;e<r;e++)l[e]=+(i[e]===s);return{mask:l,size:o}}function rg(e,t,n){let r=t,i=n,a=-1,o=-1;for(let s=0;s<t*n;s++){if(!e[s])continue;let n=s%t,c=(s-n)/t;n<r&&(r=n),n>a&&(a=n),c<i&&(i=c),c>o&&(o=c)}return a<0?null:{x0:r,y0:i,x1:a,y1:o}}var ig=e=>e.naturalWidth||e.width,ag=e=>e.naturalHeight||e.height;function og(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}var sg=(e,t,n)=>new Promise(r=>e.toBlob(r,t,n));async function cg(e){let t=e(440),n=await sg(t,`image/webp`,.86);if(n&&n.type===`image/webp`)return{canvas:t,blob:n};let r=e(280),i=await sg(r,`image/png`);if(!i)throw Error(`encode`);return{canvas:r,blob:i}}function lg(e,t){let n=t.x1-t.x0+1,r=t.y1-t.y0+1;return i=>{let a=Math.min(i/n,i/r,1),o=og(Math.max(1,Math.round(n*a)),Math.max(1,Math.round(r*a))),s=o.getContext(`2d`);return s.imageSmoothingQuality=`high`,s.drawImage(e,t.x0,t.y0,n,r,0,0,o.width,o.height),o}}function ug(e){let t=Math.min(420/ig(e),640/ag(e),1),n=Math.max(8,Math.round(ig(e)*t)),r=Math.max(8,Math.round(ag(e)*t)),i=og(n,r),a=i.getContext(`2d`,{willReadFrequently:!0});return a.drawImage(e,0,0,n,r),{c:i,g:a,d:a.getImageData(0,0,n,r),W:n,H:r,N:n*r}}function dg(e,t,n,r,i){let a=e.data,o=t*n,s=[new Float32Array(o),new Float32Array(o),new Float32Array(o)],c=new Float32Array(o);for(let e=0;e<n;e++)for(let r=0;r<t;r++){let i=0,o=0,l=0,u=0;for(let s=Math.max(0,e-1);s<=Math.min(n-1,e+1);s++)for(let e=Math.max(0,r-1);e<=Math.min(t-1,r+1);e++){let n=(s*t+e)*4;i+=a[n],o+=a[n+1],l+=a[n+2],u++}let d=e*t+r;s[0][d]=i/u,s[1][d]=o/u,s[2][d]=l/u,c[d]=(.299*i+.587*o+.114*l)/u}let l=new Uint8Array(o),u=new Int32Array(o),d=0,f=0,p=e=>{!l[e]&&c[e]>95&&(l[e]=1,u[f++]=e)};for(let e=0;e<t;e++)p(e),p(o-t+e);for(let e=0;e<n;e++)p(e*t),p(e*t+t-1);if(i)for(let e=0;e<o;e++)c[e]>150&&p(e);let m=(e,t)=>Math.max(Math.abs(s[0][e]-s[0][t]),Math.abs(s[1][e]-s[1][t]),Math.abs(s[2][e]-s[2][t]))<10;for(;d<f;){let e=u[d++];for(let n of tg(e,e%t,t,o))n>=0&&!l[n]&&c[n]>95&&m(e,n)&&(l[n]=1,u[f++]=n)}l.fill(1,0,Math.round(n*r)*t);let h=new Uint8Array(o);for(let e=0;e<o;e++)h[e]=+!l[e];return h}function fg(e,t,n,r,i,a){let o=e.data,s=t*n,c=og(320,320),l=c.getContext(`2d`),u=l.createImageData(320,320);for(let e=0;e<102400;e++)u.data[e*4+3]=r[e];l.putImageData(u,0,0);let d=og(t,n).getContext(`2d`,{willReadFrequently:!0});d.imageSmoothingQuality=`high`,d.drawImage(c,0,0,t,n);let f=d.getImageData(0,0,t,n).data,p=new Uint8Array(s);for(let e=0;e<s;e++)p[e]=+(f[e*4+3]>128);if(p.fill(0,0,Math.round(n*i)*t),a){let e=new ImageData(new Uint8ClampedArray(o),t,n);for(let t=0;t<s;t++)e.data[t*4+3]=p[t]?0:255;let r=og(t,n);r.getContext(`2d`).putImageData(e,0,0);let i=og(t,n).getContext(`2d`,{willReadFrequently:!0});i.imageSmoothingQuality=`high`;for(let e of[1,2,6]){let a=og(e,Math.max(1,Math.round(e*n/t)));a.getContext(`2d`).drawImage(r,0,0,a.width,a.height),i.drawImage(a,0,0,t,n)}let a=i.getImageData(0,0,t,n).data,c=new Uint8Array(s);for(let e=0;e<s;e++)p[e]&&a[e*4+3]>30&&Math.max(Math.abs(o[e*4]-a[e*4]),Math.abs(o[e*4+1]-a[e*4+1]),Math.abs(o[e*4+2]-a[e*4+2]))<26&&(c[e]=1);let l=new Uint8Array(s),u=new Int32Array(s);for(let e=0;e<s;e++){if(!c[e]||l[e])continue;let n=0,r=0;u[n++]=e,l[e]=1;let i=[];for(;n;){let e=u[--n];i.push(e),r++;for(let r of tg(e,e%t,t,s))r>=0&&c[r]&&!l[r]&&(l[r]=1,u[n++]=r)}if(r>s*.003)for(let e of i)p[e]=0}}return{fg:p,A:f}}async function pg(e,t){let{c:n,g:r,d:i,W:a,H:o,N:s}=ug(e),c=i.data,l;if(t.alpha){let{fg:e,A:n}=fg(i,a,o,t.alpha,t.top,t.holes);l=ng(e,a,o);for(let e=0;e<s;e++)c[e*4+3]=l.mask[e]?t.holes?255:Math.max(0,Math.min(255,(n[e*4+3]-112)*6)):0}else{l=ng(dg(i,a,o,t.top,t.holes),a,o);for(let e=0;e<s;e++){let t=e%a,n=l.mask[e]&&(!t||l.mask[e-1])&&(t+1>=a||l.mask[e+1])&&(e<a||l.mask[e-a])&&(e+a>=s||l.mask[e+a]);c[e*4+3]=n?255:0}}if(l.size<s*.02)return null;let u=new Uint8Array(s);for(let e=0;e<s;e++)u[e]=+(c[e*4+3]>40);let d=rg(u,a,o);return!d||d.x1-d.x0+1<8||d.y1-d.y0+1<8?null:(r.putImageData(i,0,0),cg(lg(n,d)))}function mg(e,t){let n=t.rect?1.25:1,r=t.r*Math.min(ig(e),ag(e));return{x:t.cx*ig(e)-r,y:t.cy*ag(e)-r*n,w:2*r,h:2*r*n}}function hg(e,t,n,r,i,a){a?e.roundRect(t,n,r,i,Math.min(r,i)*.05):e.ellipse(t+r/2,n+i/2,r/2,i/2,0,0,Math.PI*2)}function gg(e,t){let n=mg(e,t);return cg(r=>{let i=Math.min(r/n.w,r/n.h,1),a=og(Math.max(8,Math.round(n.w*i)),Math.max(8,Math.round(n.h*i))),o=a.getContext(`2d`);return o.imageSmoothingQuality=`high`,o.beginPath(),hg(o,0,0,a.width,a.height,t.rect),o.clip(),o.drawImage(e,n.x,n.y,n.w,n.h,0,0,a.width,a.height),a})}var _g=`https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/`,vg=320,yg=()=>window.ort,bg=null;function xg(e){return new Promise((t,n)=>{let r=document.createElement(`script`);r.src=e,r.onload=()=>t(),r.onerror=()=>n(Error(`script`)),document.head.appendChild(r)})}function Sg(){return bg??=(async()=>{try{yg()||await xg(_g+`ort.wasm.min.js`);let e=yg();if(!e)return null;e.env.wasm.wasmPaths=_g,e.env.wasm.numThreads=1;let t=await fetch(`/runlocker/models/u2netp.onnx`);return t.ok?await e.InferenceSession.create(new Uint8Array(await t.arrayBuffer()),{executionProviders:[`wasm`]}):null}catch{return null}})(),bg}async function Cg(e){let t=await Sg(),n=yg();if(!t||!n)return null;try{let r=document.createElement(`canvas`);r.width=r.height=vg;let i=r.getContext(`2d`,{willReadFrequently:!0});if(!i)return null;i.drawImage(e,0,0,vg,vg);let a=i.getImageData(0,0,vg,vg).data,o=new Float32Array(3*vg*vg),s=[.485,.456,.406],c=[.229,.224,.225];for(let e=0;e<vg*vg;e++)for(let t=0;t<3;t++)o[t*vg*vg+e]=(a[e*4+t]/255-s[t])/c[t];let l=(await t.run({[t.inputNames[0]]:new n.Tensor(`float32`,o,[1,3,vg,vg])}))[t.outputNames[0]].data,u=1/0,d=-1/0;for(let e=0;e<vg*vg;e++)l[e]<u&&(u=l[e]),l[e]>d&&(d=l[e]);let f=new Uint8ClampedArray(vg*vg);for(let e=0;e<vg*vg;e++)f[e]=255*(l[e]-u)/(d-u||1);return f}catch{return null}}var wg=[[`gold`,`금`],[`silver`,`은`],[`bronze`,`동`],[`gun`,`건메탈`]],Tg=[[`circle`,`원형`],[`rect`,`사각`]],Eg=240,Dg={cutting:`메달을 오려 내는 중이에요… 처음에는 준비에 시간이 좀 걸려요.`,aiDone:`오려 낸 모습이에요. 리본이 남으면 「위쪽 자르기」를 올리고, 마음에 안 들면 「틀로 자르기」를 눌러 주세요.`,simpleDone:`누끼 도구를 받지 못해(인터넷 확인) 간단한 방식으로 오렸어요. 메달이 잘려 보이면 「틀로 자르기」를 눌러 주세요.`,toFrame:`자동으로는 메달을 찾지 못해 「틀로 자르기」로 바꿨어요. 사진을 끌어서 틀을 메달에 맞춰 주세요.`,frame:`사진을 끌어서 틀을 메달에 맞추고 「틀 크기」로 크기를 맞춰 주세요. 모양(원형·사각)을 바꾸면 틀도 바뀌어요.`,waitCut:`메달을 오려 내는 중이에요. 잠깐 뒤에 다시 눌러 주세요.`,photoFail:`사진을 올리지 못했어요. 그린 메달로 넣었어요.`,certNote:`기록증은 나와 우리 크루 크루장 · 운영진만 볼 수 있어요. 크루원에게는 ✓ 표시만 보여요.`,certOn:`기록증이 올라가 있어요 ✓`,certPicked:`기록증을 골랐어요. 저장하면 올라가요.`,certFail:`기록증을 올리지 못했어요. 기록은 저장했어요.`,certDone:`기록증은 올라갔어요.`,certUnreadable:`사진을 읽지 못했어요. JPG나 PNG로 올려 주세요.`,certBig:`기록증 사진이 너무 커요. 다른 사진으로 올려 주세요.`,certViewFail:`기록증을 불러오지 못했어요. 잠시 뒤 다시 눌러 주세요.`},Og={display:`grid`,gap:`0.25rem`,fontWeight:700},kg={padding:`0.55rem 0.7rem`,borderRadius:`10px`,border:`1px solid #c9ced6`,font:`inherit`},Ag=(e=!1)=>({padding:`0.5rem 0.8rem`,borderRadius:`999px`,border:`1px solid #151b2b`,background:e?`#151b2b`:`#fff`,color:e?`#fff`:`#151b2b`,fontWeight:800});function jg({item:t,withMedal:n,photo:r,onSaved:i,onChanged:a,onDeleted:o,onClose:s}){let c=!!t,[l,u]=$(t?.record.raceName??``),[d,f]=$(t?.record.raceDate??``),[p,m]=$(t?.record.category??`full`),[h,g]=$(t?ap(t.record.timeSec):``),[_,v]=$(t?!!t.medal:n),[y,b]=$(t?.medal?.metal??`gold`),[x,S]=$(t?.medal?.shape??`circle`),[C,w]=$(null),[T,E]=$(void 0),[D,O]=$(`auto`),[k,A]=$(0),[j,M]=$(!1),[N,ee]=$({cx:.5,cy:.5,r:.35}),[F,te]=$(null),[I,L]=$(!1),[ne,R]=$(``),[re,z]=$(!1),[ie,ae]=$(!1),[oe,B]=$(null),se=$d({exists:!!t?.medal,photoPath:t?.medal?.photoPath??null}),V=$d(t?.cert??null),[H,U]=$(null),[ce,W]=$(!1),[le,ue]=$(null),[de,fe]=$(!1),pe=$d(null),me=$d(null),he=$d(0),ge=$d(null);Qd(()=>{if(!C)return;let e=++he.current,t=!0;return(async()=>{if(D===`frame`){let n=await gg(C,{...N,rect:x===`rect`});if(!t||e!==he.current)return;te(n),R(Dg.frame);return}let n=T;if(n===void 0){if(R(Dg.cutting),n=await Cg(C),!t||e!==he.current)return;E(n);return}let r=await pg(C,{top:k/100,holes:j,alpha:n});t&&e===he.current&&(r?(te(r),R(n?Dg.aiDone:Dg.simpleDone)):(te(null),O(`frame`),R(Dg.toFrame)))})().catch(()=>{t&&R(`이 사진은 열 수 없어요. 다른 사진을 골라 주세요.`)}),()=>{t=!1}},[C,T,D,k,j,N,x]),Qd(()=>{let e=me.current,t=e?.getContext(`2d`);if(!e||!t)return;if(t.clearRect(0,0,Eg,Eg),C&&D===`frame`){let e=C.naturalWidth,n=C.naturalHeight,r=Math.min(Eg/e,Eg/n),i=(Eg-e*r)/2,a=(Eg-n*r)/2,o=mg(C,{...N,rect:x===`rect`});t.drawImage(C,i,a,e*r,n*r),t.fillStyle=`rgba(20,24,32,.62)`,t.beginPath(),t.rect(0,0,Eg,Eg),hg(t,i+o.x*r,a+o.y*r,o.w*r,o.h*r,x===`rect`),t.fill(`evenodd`),t.strokeStyle=`#fff`,t.lineWidth=2,t.beginPath(),hg(t,i+o.x*r,a+o.y*r,o.w*r,o.h*r,x===`rect`),t.stroke();return}let n=F?.canvas??(!C&&!I?r??null:null);if(!n)return;let i=n.width||n.naturalWidth,a=n.height||n.naturalHeight,o=Math.min(230/i,230/a);t.drawImage(n,(Eg-i*o)/2,(Eg-a*o)/2,i*o,a*o)},[C,D,N,x,F,r,I]);async function _e(e){let t=e.target.files?.[0];if(!t)return;if(t.size>31457280){R(`사진이 30 MB보다 커요.`);return}let n=URL.createObjectURL(t);try{let e=new Image;e.src=n,await e.decode(),te(null),E(void 0),O(`auto`),A(0),M(!1),ee({cx:.5,cy:.5,r:.35}),w(e)}catch{R(`이 사진은 열 수 없어요. 다른 사진을 골라 주세요.`)}finally{URL.revokeObjectURL(n)}}function ve(){he.current++,w(null),te(null),E(void 0),L(!0),R(``),ge.current&&(ge.current.value=``)}async function ye(e){let t=e.target,n=t.files?.[0];if(n){fe(!0);try{U(await eg(n)),ue(null),R(``)}catch(e){R(e instanceof Error&&e.message===`cert_too_big`?Dg.certBig:Dg.certUnreadable)}finally{fe(!1);try{t.value=``}catch{}}}}async function be(){if(!V.current)return;let e=await Df(V.current);e?ue(e):R(Dg.certViewFail)}function xe(){H?U(null):W(!0),ue(null),R(``)}let Se=$d(!1);function Ce(e){if(!Se.current||!C||D!==`frame`)return;let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)*Eg/t.width,r=(e.clientY-t.top)*Eg/t.height,i=C.naturalWidth,a=C.naturalHeight,o=Math.min(Eg/i,Eg/a),s=(Eg-i*o)/2,c=(Eg-a*o)/2;ee(e=>({...e,cx:Math.max(0,Math.min(1,(n-s)/o/i)),cy:Math.max(0,Math.min(1,(r-c)/o/a))}))}async function we(){let e=l.trim(),n=rp(h);if(!e)R(`대회 이름을 넣어 주세요.`);else if(!d)R(`날짜를 골라 주세요.`);else if(n===null)R(np);else if(_&&C&&!F)R(Dg.waitCut);else{z(!0);try{let r=await _f({id:t?.record.id??oe??void 0,raceName:e,raceDate:d,category:p,timeSec:n});B(r);let o=se.current,s=[];if(_){if(await vf(r,{metal:y,shape:x}),o.exists=!0,C&&F){let e=await wf(r,F.blob,o.photoPath);e?o.photoPath=e:s.push(Dg.photoFail)}else I&&o.photoPath&&(await Of(r,o.photoPath),o.photoPath=null)}else o.exists&&(await bf(r,o.photoPath),o.exists=!1,o.photoPath=null);if(H){let e=await Tf(r,H,V.current);e?(V.current=e,U(null),s.length&&s.push(Dg.certDone)):s.push(Dg.certFail)}else ce&&V.current&&(await Ef(r,V.current),V.current=null);if(s.length){R(s.join(` `)),a();return}i(r)}catch(e){R(P(e))}finally{z(!1)}}}async function Te(){if(t){if(!ie)ae(!0);else{z(!0);try{await xf(t.record.id,se.current.photoPath,V.current),o()}catch(e){R(P(e)),z(!1)}}}}let Ee=!!C||!!r&&!I,De=!!V.current&&!ce&&!H;return e(ih,{title:c?`메달 고치기`:n?`메달 넣기`:`기록 넣기`,onClose:s,children:[e(`label`,{style:Og,children:[`대회명`,e(`input`,{style:kg,value:l,maxLength:40,onInput:e=>u(e.target.value)})]}),e(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`0.6rem`},children:[e(`label`,{style:Og,children:[`날짜`,e(`input`,{style:kg,type:`date`,value:d,onInput:e=>f(e.target.value)})]}),e(`label`,{style:Og,children:[`종목`,e(`select`,{style:kg,value:p,onChange:e=>m(e.target.value),children:$f.map(t=>e(`option`,{value:t,children:ep[t]},t))})]})]}),e(`label`,{style:Og,children:[`기록`,e(`input`,{style:kg,value:h,inputMode:`numeric`,placeholder:`014530`,maxLength:9,autoComplete:`off`,onInput:e=>g(e.target.value)})]}),e(`label`,{style:{display:`flex`,gap:`0.5rem`,alignItems:`center`,fontWeight:700},children:[e(`input`,{type:`checkbox`,checked:_,onChange:e=>v(e.target.checked)}),`메달도 진열하기`]}),_&&e(`div`,{style:{display:`grid`,gap:`0.6rem`},children:[e(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`0.6rem`},children:[e(`label`,{style:Og,children:[`메달 색`,e(`select`,{style:kg,value:y,onChange:e=>b(e.target.value),children:wg.map(([t,n])=>e(`option`,{value:t,children:n},t))})]}),e(`label`,{style:Og,children:[`모양`,e(`select`,{style:kg,value:x,onChange:e=>S(e.target.value),children:Tg.map(([t,n])=>e(`option`,{value:t,children:n},t))})]})]}),e(`label`,{style:Og,children:[`메달 사진`,e(`input`,{ref:ge,type:`file`,accept:`image/*`,onChange:e=>{_e(e)}})]}),Ee&&e(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`0.5rem`},children:[e(`canvas`,{ref:me,width:Eg,height:Eg,"aria-label":`오린 메달 미리보기`,style:{width:`${Eg}px`,maxWidth:`100%`,borderRadius:`12px`,background:`#eef0f4`,touchAction:`none`,cursor:D===`frame`&&C?`grab`:`default`},onPointerDown:e=>{D===`frame`&&C&&(Se.current=!0,e.currentTarget.setPointerCapture(e.pointerId),Ce(e))},onPointerMove:Ce,onPointerUp:()=>{Se.current=!1},onPointerCancel:()=>{Se.current=!1}}),C&&e(`div`,{style:{display:`flex`,gap:`0.4rem`,flexWrap:`wrap`,justifyContent:`center`},children:[e(`button`,{type:`button`,"aria-pressed":D===`auto`,style:Ag(D===`auto`),onClick:()=>O(`auto`),children:`자동 오리기`}),e(`button`,{type:`button`,"aria-pressed":D===`frame`,style:Ag(D===`frame`),onClick:()=>O(`frame`),children:`틀로 자르기`})]}),C&&D===`auto`&&e(`div`,{style:{display:`grid`,gap:`0.4rem`,width:`100%`},children:[e(`label`,{style:Og,children:[`위쪽 자르기`,e(`input`,{type:`range`,min:0,max:40,value:k,onInput:e=>A(+e.target.value)})]}),e(`label`,{style:{display:`flex`,gap:`0.5rem`,alignItems:`center`},children:[e(`input`,{type:`checkbox`,checked:j,onChange:e=>M(e.target.checked)}),`뚫린 곳도 지우기`]})]}),C&&D===`frame`&&e(`label`,{style:{...Og,width:`100%`},children:[`틀 크기`,e(`input`,{type:`range`,min:15,max:50,value:Math.round(N.r*100),onInput:e=>{let t=e.target.value/100;ee(e=>({...e,r:t}))}})]}),e(`button`,{type:`button`,style:Ag(),onClick:ve,children:`사진 빼기`})]})]}),e(`section`,{style:{display:`grid`,gap:`0.4rem`},children:[e(`strong`,{children:`기록증 사진(선택)`}),e(`p`,{style:{margin:0,color:`#3a4252`,fontSize:`.82rem`},children:Dg.certNote}),e(`input`,{ref:pe,type:`file`,accept:`image/*`,"aria-label":`기록증 사진`,style:De||H?{display:`none`}:void 0,onChange:e=>{ye(e)}}),de&&e(`p`,{style:{margin:0,color:`#3a4252`},children:`기록증 사진을 줄이는 중이에요…`}),De&&e(`div`,{style:{display:`grid`,gap:`0.4rem`},children:[e(`p`,{style:{margin:0,fontWeight:700,color:`#1d6b35`},children:Dg.certOn}),e(`div`,{style:{display:`flex`,gap:`0.4rem`,flexWrap:`wrap`},children:[e(`button`,{type:`button`,style:Ag(),onClick:()=>{be()},children:`기록증 보기`}),e(`button`,{type:`button`,style:Ag(),onClick:()=>pe.current?.click(),children:`기록증 바꾸기`}),e(`button`,{type:`button`,style:Ag(),onClick:xe,children:`기록증 빼기`})]}),le&&e(`img`,{src:le,alt:`기록증`,style:{width:`100%`,borderRadius:`10px`,border:`1px solid #eef0f4`}})]}),H&&e(`div`,{style:{display:`flex`,gap:`0.4rem`,alignItems:`center`,flexWrap:`wrap`},children:[e(`p`,{style:{margin:0,fontWeight:700,color:`#1d6b35`,flex:1},children:Dg.certPicked}),e(`button`,{type:`button`,style:Ag(),onClick:xe,children:`기록증 빼기`})]})]}),ne&&e(`p`,{role:`status`,style:{margin:0,color:`#3a4252`},children:ne}),e(`div`,{style:{display:`flex`,gap:`0.5rem`,justifyContent:`flex-end`,flexWrap:`wrap`},children:[c&&e(`button`,{type:`button`,disabled:re,style:{...Ag(),borderColor:`#c0453a`,color:`#c0453a`},onClick:()=>{Te()},children:ie?`정말 지울까요?`:`지우기`}),e(`button`,{type:`button`,disabled:re||de,style:Ag(!0),onClick:()=>{we()},children:c?`고친 대로 저장`:`라커에 넣기`})]})]})}var Mg={flex:`none`,padding:`0.1rem 0.45rem`,borderRadius:`999px`,background:`#eef0f4`,color:`#3a4252`,fontSize:`.75rem`,fontWeight:700},Ng={...Mg,background:`#e3f4e8`,color:`#1d6b35`};function Pg({items:t,onAddRecord:n,onEdit:r,onClose:i}){let a=sp(t.map(e=>e.record)),o=new Map(t.map(e=>[e.record.id,e.cert])),s=e=>!!o.get(e),c=tp.some(e=>a[e]&&!s(a[e].id));return e(ih,{title:`내 기록`,onClose:i,children:[e(`section`,{style:{display:`grid`,gap:`0.35rem`},children:[e(`h3`,{style:{margin:0,fontSize:`.95rem`},children:`종목별 최고 기록`}),c&&e(`p`,{style:{margin:0,color:`#1d6b35`,fontSize:`.85rem`,fontWeight:700},children:`기록증을 올리면 크루 전광판에 올라가요`}),$f.map(t=>{let n=a[t];return e(`div`,{"data-testid":`pb-${t}`,style:{display:`flex`,alignItems:`center`,gap:`0.5rem`,padding:`0.45rem 0`,borderBottom:`1px solid #eef0f4`},children:[e(`strong`,{style:{width:`3.2rem`,flex:`none`},children:ep[t]}),e(`span`,{style:{fontWeight:800,fontVariantNumeric:`tabular-nums`,flex:`none`},children:n?ap(n.timeSec):`—`}),e(`span`,{style:{flex:1,minWidth:0,color:`#3a4252`,fontSize:`.85rem`,overflowWrap:`anywhere`},children:n?n.raceName:``}),n&&(s(n.id)?e(`span`,{style:Ng,children:`기록증 ✓`}):e(`span`,{style:Mg,children:`본인 입력`}))]},t)})]}),e(`section`,{style:{display:`grid`,gap:`0.4rem`},children:[e(`h3`,{style:{margin:0,fontSize:`.95rem`},children:`모든 기록`}),t.length===0&&e(`p`,{style:{margin:0,color:`#3a4252`},children:`아직 넣은 기록이 없어요.`}),t.map(t=>e(`div`,{style:{display:`grid`,gap:`0.2rem`},children:[e(`button`,{type:`button`,style:{...ah,fontWeight:600},onClick:()=>r(t),children:[t.medal?`🏅 `:``,t.cert?`✓ `:``,t.record.raceName,` · `,ep[t.record.category],` · `,ap(t.record.timeSec),` · `,up(t.record.raceDate)]}),t.hiddenIn.map(t=>e(`p`,{style:{margin:`0 0 0 0.6rem`,color:`#a23a1c`,fontSize:`.8rem`},children:[`운영진이 전광판에서 내렸어요(`,t,`)`]},t))]},t.record.id))]}),e(`button`,{type:`button`,onClick:n,style:{padding:`0.7rem 1rem`,borderRadius:`999px`,border:0,background:`#151b2b`,color:`#fff`,fontWeight:800},children:`기록만 넣기`})]})}var Fg=[`서울`,`경기`,`인천`,`부산`,`대구`,`대전`,`광주`,`울산`,`세종`,`강원`,`충북`,`충남`,`전북`,`전남`,`경북`,`경남`,`제주`],Ig=`그 밖`,Lg=e=>e.normalize(`NFC`).replace(/\s+/g,``).toLowerCase();function Rg(e,t){let n=Lg(t);return!n||[e.name,e.region??``,e.area??``].some(e=>Lg(e).includes(n))}function zg(e){let t=new Map;for(let n of e){let e=n.region&&Fg.includes(n.region)?n.region:Ig,r=t.get(e);r?r.push(n):t.set(e,[n])}return[...Fg,Ig].filter(e=>t.has(e)).map(e=>({region:e,places:t.get(e)}))}var Bg=``;function Vg(){let[t,n]=$(null),[r,i]=$([]),[a,o]=$(``),[s,u]=$(Bg),[d,f]=$(``),[p,m]=$(``),[h,g]=$(!1),[_,v]=$(``);Qd(()=>{let e=!0;return Promise.all([c(),w()]).then(([t,r])=>{if(!e)return;n(t),i(r);let a=zg(r)[0]?.places[0];a&&u(a.id)},t=>{e&&(v(P(t)),n(!1))}),()=>{e=!1}},[]);let y=a.trim(),b=y.length>0&&!h;async function x(e){if(e.preventDefault(),b){g(!0),v(``);try{Yf({name:`manage`,crewId:await l({name:y,placeId:s===Bg?null:s,runSchedule:d.trim(),intro:p.trim()})})}catch(e){v(P(e)),g(!1)}}}return t===null?e(`p`,{children:`불러오는 중…`}):t?e(`main`,{children:[e(`h1`,{children:`크루 만들기`}),e(`form`,{onSubmit:x,children:[e(`label`,{children:[`크루 이름`,e(`input`,{value:a,maxLength:20,required:!0,onInput:e=>o(e.target.value)})]}),e(`label`,{children:[`장소`,e(`select`,{value:s,onChange:e=>u(e.target.value),children:[zg(r).map(t=>e(`optgroup`,{label:t.region,children:t.places.map(t=>e(`option`,{value:t.id,children:t.name},t.id))},t.region)),e(`option`,{value:Bg,children:`목록에 없음`})]})]}),e(`p`,{children:s===Bg?`공원에는 안 보이고 크루 링크로만 신청할 수 있어요.`:`고른 장소의 공원에 크루 자리가 생겨요. 크루 관리에서 끌 수 있어요.`}),e(`label`,{children:[`정기런`,e(`input`,{value:d,maxLength:40,placeholder:`예: 매주 화·목 저녁 8시`,onInput:e=>f(e.target.value)})]}),e(`label`,{children:[`소개`,e(`input`,{value:p,maxLength:60,onInput:e=>m(e.target.value)})]}),e(`button`,{type:`submit`,disabled:!b,children:`크루 만들기`}),_&&e(`p`,{role:`alert`,children:_})]})]}):e(`main`,{children:[e(`h1`,{children:`크루 만들기`}),e(`p`,{children:`아직 크루를 만들 수 없어요. 크루 만들기는 순서대로 열고 있어요.`}),_&&e(`p`,{role:`alert`,children:_})]})}var Hg=[`#2f5bff`,`#2f5d50`,`#c0453a`,`#e0a62b`,`#24201b`,`#f2f0ea`],Ug=[`#3a2a20`,`#1e1a17`,`#6b3e26`,`#c9a26b`,`#8a8f98`];function Wg({label:t,colors:n,value:r,onPick:i}){return e(`fieldset`,{children:[e(`legend`,{children:t}),n.map(n=>e(`button`,{type:`button`,"aria-label":`${t} ${n}`,"aria-pressed":r===n,onClick:()=>i(n),style:{background:n,width:`2rem`,height:`2rem`,borderRadius:`50%`,border:r===n?`3px solid #000`:`1px solid #999`,marginRight:`0.4rem`}},n))]})}function Gg({onDone:t}){let[n,r]=$(``),[i,a]=$(Hg[0]),[o,s]=$(Ug[0]),[c,l]=$(!1),[u,d]=$(!1),[f,p]=$(!1),[m,h]=$(``),g=n.trim(),_=g.length>0&&c&&u&&!f;async function v(e){if(e.preventDefault(),_){p(!0),h(``);try{t(await T({nickname:g,shirt:i,hair:o,termsVersion:If}))}catch(e){h(P(e)),p(!1)}}}return e(`main`,{class:`onboarding`,children:[e(`h1`,{children:`처음 설정`}),e(`form`,{onSubmit:v,children:[e(`label`,{children:[`닉네임`,e(`input`,{value:n,maxLength:12,required:!0,onInput:e=>r(e.target.value)})]}),e(Wg,{label:`셔츠 색`,colors:Hg,value:i,onPick:a}),e(Wg,{label:`머리 색`,colors:Ug,value:o,onPick:s}),e(`label`,{children:[e(`input`,{type:`checkbox`,checked:c,onChange:e=>l(e.target.checked)}),`만 14세 이상입니다`]}),e(`label`,{children:[e(`input`,{type:`checkbox`,checked:u,onChange:e=>d(e.target.checked)}),`이용약관·개인정보 처리방침에 동의합니다`]}),e(`p`,{children:[e(`a`,{href:`#/terms`,target:`_blank`,rel:`noopener`,children:`이용약관 보기`}),` · `,e(`a`,{href:`#/privacy`,target:`_blank`,rel:`noopener`,children:`개인정보 처리방침 보기`})]}),e(`button`,{type:`submit`,disabled:!_,children:`시작하기`}),m&&e(`p`,{role:`alert`,children:m})]})]})}function Kg(e,t,n){if(n)try{return{room:Nd(e,{...t,map:n}),real:!0}}catch{}return{room:kh(e,t),real:!1}}function qg(e,t){return Nl(e,t?Ad(t):24)}var Jg=`이 크루는 지금 공원에 없어요.`,Yg=e=>e instanceof a&&e.code===`not_found`?Jg:P(e),Xg={banned:`banned`,already_member:`member`,already_pending:`pending`},Zg=[`부적절한 그림`,`다른 곳 로고를 도용`,`그 밖`];function Qg({crewId:t,name:n,logoPath:r=null,onClose:i}){let[o,s]=$({status:`loading`}),[c,l]=$(``),[u,d]=$(!1),[f,p]=$(``),[m,h]=$(`closed`),[g,_]=$(Zg[0]),v=$d(!0);Qd(()=>()=>{v.current=!1},[]);async function y(){try{let e=await O(t);return v.current&&s({status:`ready`,crew:e}),e}catch(e){return v.current&&s({status:`error`,text:Yg(e)}),null}}Qd(()=>{y()},[t]);async function b(e){if(e.preventDefault(),u)return;d(!0),p(``);let n=null;try{await N(t,c.trim())}catch(e){n=e}let r=await y();v.current&&(n&&!(r&&n instanceof a&&Xg[n.code]===r.myStatus)&&p(Yg(n)),d(!1))}if(o.status===`loading`)return e(ih,{title:n,onClose:i,children:e(`p`,{role:`status`,style:{margin:0},children:`불러오는 중…`})});if(o.status===`error`)return e(ih,{title:n,onClose:i,children:e(`p`,{role:`alert`,style:{margin:0},children:o.text})});async function x(){if(!u){d(!0),p(``);try{await oe(t,g),v.current&&h(`sent`)}catch(e){v.current&&p(Yg(e))}v.current&&d(!1)}}let S=o.crew;return e(ih,{title:S.name,onClose:i,children:[r&&e(`img`,{src:z(r),alt:`${S.name} 로고`,width:72,height:72,style:{borderRadius:`12px`,border:`1px solid #c9ced6`}}),e(`dl`,{style:{margin:0,display:`grid`,gridTemplateColumns:`auto 1fr`,gap:`0.25rem 0.7rem`,overflowWrap:`anywhere`},children:[e(`dt`,{children:`장소`}),e(`dd`,{style:{margin:0},children:S.placeName??`정해지지 않았어요`}),e(`dt`,{children:`정기런`}),e(`dd`,{style:{margin:0},children:S.runSchedule||`정해지지 않았어요`}),e(`dt`,{children:`소개`}),e(`dd`,{style:{margin:0},children:S.intro||`소개가 아직 없어요`})]}),S.myStatus===`none`&&e(`form`,{onSubmit:b,style:{display:`grid`,gap:`0.5rem`},children:[e(`label`,{style:{display:`grid`,gap:`0.25rem`},children:[`한 줄 인사 (선택)`,e(`input`,{value:c,maxLength:40,onInput:e=>l(e.target.value)})]}),e(`button`,{type:`submit`,disabled:u,children:`가입 신청`})]}),S.myStatus===`pending`&&e(`p`,{role:`status`,style:{margin:0},children:`승인 기다리는 중`}),S.myStatus===`member`&&e(`button`,{type:`button`,onClick:()=>Yf({name:`crew`,crewId:S.crewId}),children:`모임 장소로`}),S.myStatus===`banned`&&e(`p`,{role:`alert`,style:{margin:0},children:E.banned}),f&&e(`p`,{role:`alert`,style:{margin:0},children:f}),r&&S.myStatus!==`member`&&m===`closed`&&e(`button`,{type:`button`,onClick:()=>h(`open`),style:{justifySelf:`start`,background:`none`,border:0,padding:0,color:`#5b6474`,textDecoration:`underline`,fontSize:`0.85rem`},children:`로고 신고`}),m===`open`&&e(`section`,{"aria-label":`로고 신고`,style:{display:`grid`,gap:`0.4rem`},children:[e(`label`,{style:{display:`grid`,gap:`0.25rem`},children:[`신고 까닭`,e(`select`,{value:g,onChange:e=>_(e.target.value),children:Zg.map(t=>e(`option`,{value:t,children:t},t))})]}),e(`small`,{children:`서로 다른 세 사람이 신고하면 로고가 숨겨지고 크루 이름 깃발로 바뀌어요.`}),e(`button`,{type:`button`,disabled:u,onClick:()=>void x(),children:`신고하기`})]}),m===`sent`&&e(`p`,{role:`status`,style:{margin:0},children:`신고했어요. 고마워요.`})]})}function $g({children:t}){return e(`main`,{style:{padding:`1rem 16px`},children:[e(`p`,{role:`alert`,children:t}),e(`button`,{type:`button`,onClick:()=>Yf({name:`locker`}),children:`라커룸으로`})]})}var e_={marginLeft:`6px`,padding:`0 6px`,borderRadius:`999px`,background:`#2f5bff`,color:`#fff`,fontSize:`0.75rem`};function t_({placeId:t,profile:n}){let[r,i]=$({status:`loading`}),[a,o]=$(null),[s,l]=$(!1),[u,d]=$(!1),f=$d(null),p=$d(null);if(Qd(()=>{},[]),Qd(()=>{let e=!0;return i({status:`loading`}),o(null),l(!1),d(!1),(async()=>{try{let[n,r,a,o]=await Promise.all([w(),C(t),c().catch(()=>!1),Ul(t)]);if(!e)return;let s=n.find(e=>e.id===t);i(s?{status:`ready`,place:s,crews:r,canCreate:a,map:o}:{status:`error`,text:`없는 공원이에요.`})}catch(t){e&&i({status:`error`,text:P(t)})}})(),()=>{e=!1}},[t]),r.status===`loading`)return e(`main`,{style:{padding:`1rem 16px`},children:[e(`p`,{role:`status`,children:`불러오는 중…`}),e(`button`,{type:`button`,onClick:()=>Yf({name:`locker`}),children:`라커룸으로`})]});if(r.status===`error`)return e($g,{children:r.text});let{place:m,crews:h,canCreate:g,map:_}=r;p.current=_;let v=h.find(e=>e.crewId===a),y=_&&!u?_:null,{more:b}=qg(h,y),x=e=>{l(!1),o(e)};return e(`div`,{"data-testid":`park`,children:e(ph,{build:e=>{let{room:t,real:r}=Kg(e,{me:{nickname:n.nickname,shirt:n.shirt,hair:n.hair},crews:Nl(h).shown,placeName:m.name,onSelect:x,logoUrl:z},_);return _&&d(!r),f.current=t,t},deps:[r,n.nickname,n.shirt,n.hair],children:[e(Mh,{title:m.name,credit:!!y,empty:h.length===0,more:b,canCreate:g,onList:()=>{o(null),l(!0)},onZoom:e=>{f.current?.zoomBy?.(e)}}),s&&e(ih,{title:`이 공원 크루 목록`,onClose:()=>l(!1),children:h.length===0?e(`p`,{style:{margin:0},children:`아직 이 공원에 보이는 크루가 없어요.`}):e(`ul`,{style:{listStyle:`none`,margin:0,padding:0,display:`grid`,gap:`0.5rem`},children:h.map(t=>e(`li`,{children:e(`button`,{type:`button`,style:ah,onClick:()=>x(t.crewId),children:[t.name,t.myStatus===`member`&&e(`span`,{style:e_,children:`내 크루`})]})},t.crewId))})}),a&&e(Qg,{crewId:a,name:v?.name??`크루`,logoPath:v?.logoPath??null,onClose:()=>o(null)},a)]})})}var n_=Math.cos(36.5*Math.PI/180)*111.2,r_=111.2,i_=(e,t)=>[(t-127.5)*n_,(38.7-e)*r_],a_=[[[126.15,37.75],[126.65,37.95],[127.1,38.25],[127.6,38.33],[128.1,38.35],[128.37,38.62],[128.6,38.2],[128.95,37.75],[129.2,37.4],[129.37,36.95],[129.45,36.4],[129.57,36.08],[129.45,35.75],[129.4,35.45],[129.2,35.15],[129,35.05],[128.6,34.85],[128.1,34.85],[127.7,34.7],[127.3,34.5],[126.8,34.35],[126.35,34.4],[126.25,34.75],[126.4,35.2],[126.6,35.75],[126.6,36],[126.45,36.4],[126.15,36.8],[126.55,37],[126.7,37.35],[126.55,37.5]],Array.from({length:16},(e,t)=>{let n=t/16*Math.PI*2;return[126.55+.38*Math.cos(n),33.38+.17*Math.sin(n)]})],o_={서울:[126.98,37.57],경기:[127.45,37.15],인천:[126.45,37.42],강원:[128.4,37.75],충북:[127.7,36.75],충남:[126.75,36.55],세종:[127.05,36.6],대전:[127.45,36.3],전북:[127.1,35.8],광주:[126.85,35.15],전남:[126.9,34.75],경북:[128.75,36.35],대구:[128.6,35.87],울산:[129.3,35.55],경남:[128.45,35.35],부산:[129.05,35.12],제주:[126.55,33.38]},s_=e=>typeof e.lat==`number`&&typeof e.lng==`number`,c_=e=>i_(e.reduce((e,t)=>e+t.lat,0)/e.length,e.reduce((e,t)=>e+t.lng,0)/e.length),l_=e=>e.region&&Fg.includes(e.region)?e.region:Ig;function u_(e){let t=new Map;for(let n of e)if(s_(n)){let e=l_(n);t.set(e,[...t.get(e)??[],n])}return[...Fg,Ig].filter(e=>t.has(e)).map(e=>{let n=t.get(e),r=o_[e],[i,a]=r?i_(r[1],r[0]):c_(n.filter(s_));return{key:e,label:e,count:n.length,x:i,y:a,places:n}})}function d_(e,t){let n=new Map;for(let r of e)if(s_(r)&&l_(r)===t){let e=r.area??`그 밖`;n.set(e,[...n.get(e)??[],r])}return[...n.entries()].map(([e,t])=>{let[n,r]=c_(t.filter(s_));return{key:e,label:e,count:t.length,x:n,y:r,places:t}}).sort((e,t)=>t.count-e.count||e.label.localeCompare(t.label,`ko`))}function f_(e,t,n){return e.filter(e=>s_(e)&&l_(e)===t&&(e.area??`그 밖`)===n).map(e=>{let[t,n]=i_(e.lat,e.lng);return{key:e.id,label:e.name,count:1,x:t,y:n,places:[e]}})}function p_(e,t,n=.25,r=.8){let i=e.map(e=>e.x),a=e.map(e=>e.y),o=Math.min(...i),s=Math.max(...i),c=Math.min(...a),l=Math.max(...a),u=Math.max(s-o,t),d=Math.max(l-c,t);u*=1+n*2,d*=1+n*2,u/d<r?u=d*r:d=u/r;let f=(o+s)/2,p=(c+l)/2;return o=f-u/2,c=p-d/2,{x:o,y:c,w:u,h:d}}function m_(){return p_(a_.flat().map(([e,t])=>{let[n,r]=i_(t,e);return{x:n,y:r}}),0,.04,.62)}var h_={listStyle:`none`,margin:0,padding:0,display:`grid`,gap:`0.5rem`},g_={margin:0,fontSize:`0.95rem`},__=e=>({flex:1,padding:`0.55rem 0`,borderRadius:`999px`,border:0,fontWeight:800,background:e?`#151b2b`:`#eef0f4`,color:e?`#fff`:`#151b2b`});function v_({places:n,minePlaceIds:r,noPlaceCrews:i,canCreate:a,onPick:o,onPickCrew:s,onCreate:c,onClose:l}){let[u,d]=$(``),[f,p]=$(`map`),m=new Set(r),h=t=>e(`li`,{children:e(`button`,{type:`button`,onClick:()=>o(t),style:ah,children:[t.name,t.area&&e(`span`,{style:{marginLeft:`6px`,color:`#5b6474`,fontWeight:500,fontSize:`0.8rem`},children:t.area}),m.has(t.id)&&e(`span`,{style:{marginLeft:`6px`,padding:`0 6px`,borderRadius:`999px`,background:`#2f5bff`,color:`#fff`,fontSize:`0.75rem`},children:`내 크루`})]})},t.id),g=u.trim()?n.filter(e=>Rg(e,u)):null,_=n.filter(e=>m.has(e.id));return e(ih,{title:`어느 공원으로 갈까요?`,onClose:l,children:[e(`label`,{style:{display:`grid`,gap:`0.3rem`,fontSize:`0.9rem`},children:[`공원 찾기`,e(`input`,{type:`search`,value:u,placeholder:`예: 수성못, 부산, 강릉`,onInput:e=>d(e.target.value)})]}),g?g.length>0?e(`ul`,{"aria-label":`찾은 공원`,style:h_,children:g.map(h)}):e(`p`,{role:`status`,style:{margin:0},children:`찾는 공원이 없어요.`}):e(t,{children:[_.length>0&&e(`section`,{"aria-label":`내 크루가 있는 공원`,style:{display:`grid`,gap:`0.5rem`},children:[e(`h3`,{style:g_,children:`내 크루가 있는 공원`}),e(`ul`,{style:h_,children:_.map(h)})]}),e(`div`,{role:`tablist`,"aria-label":`고르는 방법`,style:{display:`flex`,gap:`0.4rem`},children:[e(`button`,{type:`button`,role:`tab`,"aria-selected":f===`map`,onClick:()=>p(`map`),style:__(f===`map`),children:`지도`}),e(`button`,{type:`button`,role:`tab`,"aria-selected":f===`list`,onClick:()=>p(`list`),style:__(f===`list`),children:`목록`})]}),f===`map`?e(y_,{places:n,onPick:o}):zg(n.filter(e=>!m.has(e.id))).map(t=>e(`section`,{"aria-label":t.region,style:{display:`grid`,gap:`0.5rem`},children:[e(`h3`,{style:g_,children:t.region}),e(`ul`,{style:h_,children:t.places.map(h)})]},t.region))]}),i.length>0&&e(`section`,{"aria-label":`내 크루 (장소 없음)`,style:{display:`grid`,gap:`0.5rem`},children:[e(`h3`,{style:g_,children:`내 크루 (장소 없음)`}),e(`ul`,{style:h_,children:i.map(t=>e(`li`,{children:e(`button`,{type:`button`,onClick:()=>s(t),style:ah,children:t.name})},t.id))})]}),a&&e(`button`,{type:`button`,onClick:c,children:`크루 만들기`})]})}function y_({places:n,onPick:r}){let[i,a]=$({}),o=u_(n),s=i.region==null?o:i.area==null?d_(n,i.region):f_(n,i.region,i.area),c=i.region==null?0:i.area==null?1:2;function l(e){if(e.count===1)r(e.places[0]);else if(c===0){let t=d_(n,e.key);a(t.length===1?{region:e.key,area:t[0].key}:{region:e.key})}else c===1?a({region:i.region,area:e.key}):r(e.places[0])}let u=c===0?m_():p_(s,c===1?8:2.5,.3,.8),d=u.w*(c===0?.075:.085),f=a_.map(e=>e.map(([e,t])=>i_(t,e).join(`,`)).join(` `)),p={background:`none`,border:0,padding:`0.3rem 0`,color:`#2f5bff`,fontWeight:800};return e(`section`,{"aria-label":`지도에서 고르기`,style:{display:`grid`,gap:`0.5rem`},children:[e(`nav`,{"aria-label":`지금 보는 곳`,style:{display:`flex`,gap:`0.3rem`,alignItems:`center`,flexWrap:`wrap`,fontSize:`0.9rem`},children:[c===0?e(`strong`,{children:`전국`}):e(`button`,{type:`button`,style:p,onClick:()=>a({}),children:`전국`}),i.region!=null&&e(t,{children:[`›`,c===1?e(`strong`,{children:i.region}):e(`button`,{type:`button`,style:p,onClick:()=>a({region:i.region}),children:i.region})]}),i.area!=null&&e(t,{children:[`›`,e(`strong`,{children:i.area})]})]}),e(`svg`,{viewBox:`${u.x} ${u.y} ${u.w} ${u.h}`,"aria-hidden":`true`,style:{width:`100%`,maxHeight:`46dvh`,background:c===0?`#dbeaf7`:`#eef3ea`,borderRadius:`12px`,touchAction:`manipulation`},children:[c===0&&f.map((t,n)=>e(`polygon`,{points:t,fill:`#f4f1e8`,stroke:`#c9c2ad`,"stroke-width":u.w*.004},n)),s.map(n=>{let r=n.count===1;return e(`g`,{onClick:()=>l(n),style:{cursor:`pointer`},children:[e(`circle`,{cx:n.x,cy:n.y,r:r&&c>0?d*.55:d,fill:r?`#ff6a13`:`#2f5bff`,"fill-opacity":.92,stroke:`#fff`,"stroke-width":d*.12}),r&&c===1?null:r&&c>0?e(`text`,{x:n.x,y:n.y+d*1.15,"font-size":d*.62,"font-weight":`800`,"text-anchor":`middle`,"dominant-baseline":`hanging`,fill:`#151b2b`,stroke:`#fff`,"stroke-width":d*.12,"paint-order":`stroke`,children:n.label}):e(t,{children:[e(`text`,{x:n.x,y:n.y-d*.18,"font-size":d*(n.label.length>3?.42:.55),"font-weight":`800`,"text-anchor":`middle`,"dominant-baseline":`central`,fill:`#fff`,children:n.label}),e(`text`,{x:n.x,y:n.y+d*.45,"font-size":d*.42,"text-anchor":`middle`,"dominant-baseline":`central`,fill:`#fff`,children:r?``:`${n.count}곳`})]})]},n.key)})]}),e(`ul`,{"aria-label":c===0?`지역`:c===1?`${i.region} 시군구`:`${i.area} 공원`,style:{listStyle:`none`,margin:0,padding:0,display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(8.5rem, 1fr))`,gap:`0.4rem`},children:s.map(t=>e(`li`,{children:e(`button`,{type:`button`,onClick:()=>l(t),style:{...ah,padding:`0.6rem 0.8rem`,minHeight:`44px`},children:[t.label,t.count>1&&e(`span`,{style:{marginLeft:`6px`,color:`#5b6474`,fontWeight:500,fontSize:`0.8rem`},children:[t.count,`곳`]}),t.count===1&&c<2&&e(`span`,{style:{display:`block`,color:`#5b6474`,fontWeight:500,fontSize:`0.8rem`},children:t.places[0].name})]})},t.key))})]})}function b_({b:t}){return t.kind===`p`?e(`p`,{children:t.text}):t.kind===`list`?e(`ul`,{children:t.items.map(t=>e(`li`,{children:t},t))}):e(`div`,{class:`table-wrap`,children:e(`table`,{class:t.head.length<=2?`narrow`:void 0,children:[e(`thead`,{children:e(`tr`,{children:t.head.map((t,n)=>e(`th`,{scope:`col`,children:t},n))})}),e(`tbody`,{children:t.rows.map((t,n)=>e(`tr`,{children:t.map((t,n)=>n===0?e(`th`,{scope:`row`,children:t},n):e(`td`,{children:t},n))},n))})]})})}function x_(){let t=zf;return e(`main`,{class:`terms`,children:[e(`h1`,{children:t.title}),e(`p`,{children:[t.intro,` `,e(`a`,{href:`#/privacy`,children:`개인정보 처리방침 보기`})]}),e(`nav`,{"aria-label":`목차`,children:e(`ol`,{children:t.sections.map(t=>e(`li`,{children:e(`a`,{href:`#/terms`,onClick:e=>{e.preventDefault(),document.getElementById(t.id)?.scrollIntoView()},children:t.title})},t.id))})}),t.sections.map(t=>e(`section`,{id:t.id,children:[e(`h2`,{children:t.title}),t.blocks.map((t,n)=>e(b_,{b:t},n))]},t.id)),e(`p`,{children:e(`button`,{type:`button`,onClick:()=>Yf({name:`locker`}),children:`돌아가기`})})]})}function S_(){let t=Ff,n=jf();return e(`main`,{class:`terms privacy`,children:[e(`div`,{role:`note`,children:n.length>0&&e(`p`,{children:e(`strong`,{children:`초안 — 공개 전에 운영자 정보를 채웁니다`})})}),e(`h1`,{children:t.title}),e(`p`,{children:t.intro}),e(`dl`,{class:`privacy-summary`,"aria-label":`주요 처리 요약`,children:t.summary.map(t=>e(`div`,{children:[e(`dt`,{children:t.label}),e(`dd`,{children:t.value})]},t.label))}),e(`nav`,{"aria-label":`목차`,children:e(`ol`,{children:t.sections.map(t=>e(`li`,{children:e(`a`,{href:`#/privacy`,onClick:e=>{e.preventDefault(),document.getElementById(t.id)?.scrollIntoView()},children:t.title.replace(/^\d+\. /,``)})},t.id))})}),t.sections.map(t=>e(`section`,{id:t.id,children:[e(`h2`,{children:t.title}),t.blocks.map((t,n)=>e(b_,{b:t},n))]},t.id)),e(`p`,{children:e(`button`,{type:`button`,onClick:()=>Yf({name:`locker`}),children:`돌아가기`})})]})}async function C_(){let{error:e}=await I.functions.invoke(`delete-account`,{method:`POST`});if(e)throw Error(`delete_failed`);Uh(),await I.auth.signOut({scope:`local`})}var w_=`탈퇴`;function T_({nickname:t}){let[n,r]=$(``),[i,a]=$(!1),[o,s]=$(``);async function c(){if(!(n!==w_||i)){a(!0),s(``);try{await C_()}catch{s(`탈퇴하지 못했어요. 잠시 뒤 다시 해 주세요.`),a(!1)}}}return e(`main`,{class:`terms account`,children:[e(`h1`,{children:`내 계정`}),e(`p`,{children:[`닉네임: `,e(`strong`,{children:t})]}),e(`ul`,{children:[e(`li`,{children:e(`a`,{href:`#/terms`,children:`이용약관`})}),e(`li`,{children:e(`a`,{href:`#/privacy`,children:`개인정보 처리방침`})})]}),e(`p`,{children:e(`button`,{type:`button`,onClick:()=>Vf(),children:`로그아웃`})}),e(`section`,{id:`delete`,"aria-labelledby":`delete-title`,children:[e(`h2`,{id:`delete-title`,children:`탈퇴하기`}),e(`ul`,{children:[e(`li`,{children:`프로필, 대회 기록, 메달, 메달 · 기록증 사진, 크루 가입 정보, 전광판 순위가 바로 지워져요.`}),e(`li`,{children:`크루장인 크루는 가장 먼저 들어온 운영진에게(없으면 가장 먼저 들어온 크루원에게) 크루장 자리가 넘어가요. 혼자인 크루는 지워져요.`}),e(`li`,{children:`내가 올린 크루 로고는 크루에 남아요.`}),e(`li`,{children:`카카오 연결도 함께 끊어요.`}),e(`li`,{children:`지운 정보는 되살릴 수 없어요. 다시 카카오로 시작하면 새로 가입돼요.`})]}),e(`label`,{children:[`확인을 위해 「`,w_,`」라고 적어 주세요`,e(`input`,{value:n,autoComplete:`off`,onInput:e=>r(e.target.value)})]}),e(`p`,{children:e(`button`,{type:`button`,class:`danger`,disabled:n!==w_||i,onClick:c,children:i?`지우는 중…`:`탈퇴하기`})}),o&&e(`p`,{role:`alert`,children:o})]})]})}var E_=44032,D_=55203,O_=8;function k_(e){let t=e.charCodeAt(e.length-1);if(t>=E_&&t<=D_){let n=(t-E_)%28;return e+(n===0||n===O_?`로`:`으로`)}return e+`으로`}function A_({place:t}){return e(`div`,{role:`status`,style:{minHeight:`60vh`,display:`grid`,placeItems:`center`,padding:`0 16px`,textAlign:`center`},children:e(`p`,{style:{fontSize:`1.2rem`,fontWeight:800,margin:0},children:[k_(t),` 가는 중…`]})})}var j_=d({App:()=>N_});function M_({profile:t}){let[n,r]=$({status:`idle`}),i=$d(!1),a=$d(void 0),o=$d(!0);Qd(()=>()=>{o.current=!1,clearTimeout(a.current)},[]);let[s,l]=$([]),[u,d]=$(new Map),[f,p]=$(0),[m,h]=$(null),[g,_]=$(``),[v,y]=$(!1),b=$d(0),x=$d(null),C=$d({items:s,photos:u,page:f});C.current={items:s,photos:u,page:f},Qd(()=>{x.current?.setShowcase(s,u,f)},[s,u,f]);let T=$d(new Map),E=s.filter(e=>e.medal),D=Math.max(1,Math.ceil(E.length/6)),O=e=>{let t=new Map;for(let n of e){let e=n.medal?.photoPath?T.current.get(n.medal.photoPath):void 0;e&&t.set(n.record.id,e)}return t};async function k(e){let t=++b.current;try{let n=await gf();if(!o.current||t!==b.current)return;let r=n.filter(e=>e.medal),i=Math.max(1,Math.ceil(r.length/6)),a=e?r.findIndex(t=>t.record.id===e):-1;l(n),d(O(n)),_(``),y(!0),p(e=>a>=0?Math.floor(a/6):Math.min(e,i-1));let s=n.flatMap(e=>e.medal?.photoPath&&!T.current.has(e.medal.photoPath)?[e.medal.photoPath]:[]);if(!s.length)return;let c=await Zf(kf(s),8e3,new Map),u=await Promise.all([...c].map(async([e,t])=>[e,await Qf(t)]));for(let[e,t]of u)t&&T.current.set(e,t);if(!o.current||t!==b.current||!u.some(([,e])=>e))return;d(O(n))}catch(e){o.current&&t===b.current&&_(P(e))}}Qd(()=>{k()},[]),Qd(()=>{},[]);function A(e,t){o.current&&(r({status:`travel`,label:e,to:t}),clearTimeout(a.current),a.current=setTimeout(()=>Yf(t),700))}async function j(){if(!i.current){i.current=!0,r({status:`loading`});try{let[e,t,n]=await Promise.all([w(),S(),c().catch(()=>!1)]);if(!o.current)return;let i=t.flatMap(e=>e.placeId?[e.placeId]:[]),a=t.filter(e=>!e.placeId);r({status:`pick`,places:e,minePlaceIds:i,noPlaceCrews:a,canCreate:n})}catch(e){o.current&&r({status:`error`,text:P(e)})}finally{i.current=!1}}}let M=()=>r({status:`idle`});if(n.status===`travel`)return e(A_,{place:n.label});let N=m?.kind===`form`?m.item:void 0;return e(`div`,{"data-testid":`locker`,children:e(ph,{build:e=>{let n=nm(e,{nickname:t.nickname,shirt:t.shirt,hair:t.hair},{...C.current,onDoor:()=>{j()},onAdd:()=>h({kind:`form`,withMedal:!0}),onOpen:e=>{let t=C.current.items.find(t=>t.record.id===e);t&&h({kind:`detail`,item:t})}});return x.current=n,n},deps:[t.nickname,t.shirt,t.hair],children:[e(Rh,{nickname:t.nickname,count:E.length,loading:!v&&!g,page:Math.min(f,D-1),pages:D,onPage:p,onDoor:()=>{j()},onRecords:()=>h({kind:`records`})}),g&&e(`p`,{role:`alert`,style:{position:`absolute`,top:`3.4rem`,left:`16px`,right:`16px`,margin:0,zIndex:6,textAlign:`center`},children:g}),m?.kind===`form`&&e(jg,{item:N,withMedal:m.withMedal,photo:N?u.get(N.record.id)??null:null,onSaved:e=>{h(null),k(e)},onChanged:()=>{k()},onDeleted:()=>{h(null),k()},onClose:()=>h(null)},N?.record.id??`new`),m?.kind===`detail`&&e(Yh,{item:m.item,onChange:e=>{l(t=>t.map(t=>t.record.id===e.record.id?e:t)),h({kind:`detail`,item:e})},onEdit:()=>h({kind:`form`,item:m.item,withMedal:!0}),onClose:()=>h(null)},m.item.record.id),m?.kind===`records`&&e(Pg,{items:s,onAddRecord:()=>h({kind:`form`,withMedal:!1}),onEdit:e=>h({kind:`form`,item:e,withMedal:!!e.medal}),onClose:()=>h(null)}),n.status===`pick`&&e(v_,{places:n.places,minePlaceIds:n.minePlaceIds,noPlaceCrews:n.noPlaceCrews,canCreate:n.canCreate,onPick:e=>A(e.name,{name:`park`,placeId:e.id}),onPickCrew:e=>A(e.name,{name:`crew`,crewId:e.id}),onCreate:()=>Yf({name:`newCrew`}),onClose:M}),n.status===`error`&&e(ih,{title:`나갈 수 없어요`,onClose:M,children:e(`p`,{role:`alert`,style:{margin:0},children:n.text})})]})})}function N_(){let t=Xf(),{ready:n,userId:r}=Hf(),[i,a]=$({status:`loading`}),o=t.name===`join`?t.token:``;return Qd(()=>{n&&!r&&o&&Gf(o)},[n,r,o]),Qd(()=>{if(a({status:`loading`}),!r)return;let e=!0;return g().then(t=>{e&&a(t?{status:`ready`,profile:t}:{status:`none`})},()=>{e&&a({status:`error`})}),()=>{e=!1}},[r]),Qd(()=>{if(i.status!==`ready`)return;let e=Kf();e&&Yf({name:`join`,token:e})},[i.status]),t.name===`terms`?e(x_,{}):t.name===`privacy`?e(S_,{}):t.name===`devPlace30`?e(xh,{}):t.name===`devPark`?e(Fh,{}):t.name===`devRealPark`?e(Ih,{placeId:t.placeId},t.placeId??``):n?r?i.status===`loading`?e(`p`,{children:`불러오는 중…`}):i.status===`error`?e(`p`,{role:`alert`,children:`불러오지 못했어요. 새로 고침해 주세요.`}):i.status===`none`?e(Gg,{onDone:e=>a({status:`ready`,profile:e})}):e(`div`,{children:[e(`header`,{class:`topbar`,children:[e(`span`,{class:`who`,children:i.profile.nickname}),e(`span`,{class:`topbar-end`,children:[e(`button`,{type:`button`,onClick:()=>Yf({name:`account`}),children:`내 계정`}),e(`button`,{type:`button`,onClick:()=>Vf(),children:`로그아웃`})]})]}),t.name!==`locker`&&t.name!==`crew`&&t.name!==`park`&&t.name!==`mate`&&e(`p`,{class:`back`,children:e(`button`,{type:`button`,onClick:()=>Yf({name:`locker`}),children:[e(`span`,{"aria-hidden":`true`,children:`‹ `}),`라커룸으로`]})}),t.name===`locker`&&e(M_,{profile:i.profile}),t.name===`join`&&e(rm,{token:t.token},t.token),t.name===`newCrew`&&e(Vg,{}),t.name===`account`&&e(T_,{nickname:i.profile.nickname}),t.name===`manage`&&e(xm,{crewId:t.crewId},t.crewId),t.name===`park`&&e(t_,{placeId:t.placeId,profile:i.profile},t.placeId),t.name===`crew`&&e(gh,{crewId:t.crewId,meId:r},t.crewId),t.name===`mate`&&e(Vh,{crewId:t.crewId,userId:t.userId,meId:r},`${t.crewId}/${t.userId}`)]}):e(Gh,{}):e(`p`,{children:`불러오는 중…`})}export{N_ as App,gu as a,Pl as c,Yo as d,R as f,jd as i,Nl as l,Nd as n,ql as o,z as p,Ad as r,Ul as s,j_ as t,q as u};