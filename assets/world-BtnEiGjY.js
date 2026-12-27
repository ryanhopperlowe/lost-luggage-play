import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{$ as ye,$a as rc,$i as gs,$n as i,$r as a,A as o,Aa as s,Ai as c,An as l,Ao as u,Ar as d,At as f,B as p,Ba as m,Bi as h,Bn as g,Br as _,Bt as v,C as y,Ca as b,Ci as x,Cn as S,Co as C,Cr as w,Ct as T,D as E,Da as D,Di as O,Do as ee,Dr as k,Dt as A,Ea as te,Ei as ne,Eo as j,Er as re,Et as ie,F as ae,Fa as oe,Fi as se,Fn as M,Fo as N,Fr as ce,G as le,Ga as ue,Gi as de,Gr as fe,H as P,Ha as pe,Hi as me,Hn as he,Hr as ge,I as F,Ia as _e,Ii as ve,In as t,Io as be,Ir as xe,It as Se,J as Ce,Ja as we,Ji as Te,Jn as Ee,Jr as et,K as tt,Ka as I,Ki as nt,Kn as rt,Kr as it,L as ml,La as ot,Li as L,Ln as R,Lo as z,Lr as B,M as st,Ma as ct,Mi as lt,Mn as ut,Mo as dt,Mr as ft,Mt as pt,N as mt,Na as ht,Ni as gt,Nn as _t,No as vt,Nr as yt,Nt as bt,O as V,Oa as xt,Oi as St,On as Ct,Oo as H,Or as wt,Ot as Tt,P as Et,Pa as en,Pi as tn,Po as nn,Pr as rn,Pt as an,Q as on,Qa as sn,Qi as cn,Qn as ln,Qr as un,R as dn,Ra as fn,Ri as pn,Rn as mn,Ro as hn,Rr as gn,S as _n,Sa as vn,Si,Sn,So,Sr,St as Cn,T as wn,Ta,Ti,To,Tr,Tt as cs,U as n,Ua as nc,Ui as tl,Ur as ps,V as cc,Va as Ei,Vi as Co,Vn as vc,Vr as Eo,Vt as xc,W as ys,Wa as ns,Wi as Ea,Wn as sl,Wr as ul,X as Tc,Xa as vl,Xi as cl,Xn as dl,Xr as bn,Y as Cr,Ya as il,Yi as pc,Yn as Er,Yr as Ci,Z as dc,Za as os,Zi as tc,Zn as U,Zr as ss,_ as _s,_a,_i as W,_n as oc,_o,_r,_t as ui,a as ec,aa,ai,ao,ar,at,b as _i,ba,bi,bo,br,bt as gl,c as G,ca,ci,co,cr,ct as ac,d as uc,da,di,do as fc,dr,dt as us,ea,ei,eo,er,et as as,f as r,fa,fi,fo,fr,ft as ds,g as K,ga,gi,go,gr,gt as Sa,h as q,ha,hi,ho,hr,ht as J,i as hl,ia,ii,io,ir,it as es,ja as fs,ji as sc,jn as En,jo as ll,jr as _c,jt as Ca,k as vs,ka as ts,ki as Tn,kn as Sc,ko as Y,kr as nl,kt as wc,l as _l,la,li,lo,lr,lt as rl,m as gc,ma,mi,mo,mr,mt as rs,n as is,na,ni,no,nr,o as ls,oa,oi,oo,or,ot as ms,p as hs,pa,pi,po,pr,pt as bs,q as xs,qa as Ss,qi as Cs,qn as ws,qr as Ts,r as Es,ra,ri,ro,rr,rt as ic,s as X,sa,si,so,sr,t as lc,ta,ti,to,tr,tt as mc,u as hc,ua,ui as Z,uo,ur,ut as yc,v as bc,va,vi,vn as Cc,vo,vr,vt as Ec,w as el,wa,wi,wo,wr,wt as al,x as ol,xa,xi,xn,xo,xr,xt as fl,y as pl,ya,yi,yn,yo,yr,yt as yl,z as bl,za as xl,zi as Sl,zn as Cl,zo as wl,zr as Tl}from"./index-DweALUOs.js";function El(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function eu(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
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
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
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
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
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
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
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
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
	#include <morphinstance_vertex>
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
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
	#include <morphinstance_vertex>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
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
	#include <morphinstance_vertex>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
	#include <morphinstance_vertex>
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
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
	#include <morphinstance_vertex>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
	#include <morphinstance_vertex>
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
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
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
	#include <morphinstance_vertex>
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
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
	#include <morphinstance_vertex>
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
	#include <morphinstance_vertex>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
	#include <morphinstance_vertex>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
	#include <morphinstance_vertex>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`},tu=class extends er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new cc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new V(5,5,5),i=new En({name:`CubemapFromEquirect`,uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ui(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=yc),new bl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},nu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bl(1,10,null),this._boxMesh=new ui(new V(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ou(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=au(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ou(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=au(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ru(e,t,n){return new tu(e,{minFilter:us,generateMipmaps:t,type:es,colorSpace:bs,depthBuffer:n})}function iu(e,t,n){return new En({name:e,uniforms:t,vertexShader:Q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function au(e){return iu(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ou(e){return iu(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var su=256,cu=256,lu=512,uu=class{constructor(e){this._cubeMapGenerator=new nu(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(or(6/i),16),su),o=Math.min(2*a,cu),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ru(a,!1,!1),n.texture.minFilter=yc);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=iu(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(or(n),cu),lu);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ru(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},$={common:{diffuse:{value:new F(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new dl(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new F(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new F(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new F(0xffffff)},opacity:{value:1},center:{value:new dl(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},du={basic:{uniforms:ur([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:ur([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new F(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:ur([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new F(0)},specular:{value:new F(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:ur([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new F(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:ur([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new F(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:ur([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:ur([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:ur([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:ur([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:ur([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:ur([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:ur([$.common,$.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:ur([$.lights,$.fog,{color:{value:new F(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};du.physical={uniforms:ur([du.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new dl(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new F(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new dl},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new F(0)},specularColor:{value:new F(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new dl},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var fu={r:0,b:0,g:0},pu=new Sa,mu=new J;mu.set(-1,0,0,0,1,0,0,0,1);function hu(e,t,n,r,i,a){let o=new F(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new uu(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(fu,cr(e)),n.buffers.color.setClear(fu.r,fu.g,fu.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ui(new V(1,1,1),new En({name:`BackgroundCubeMaterial`,uniforms:nr(du.backgroundCube.uniforms),vertexShader:du.backgroundCube.vertexShader,fragmentShader:du.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pu.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mu),l.material.toneMapped=ml.getTransfer(i.colorSpace)!==Sc,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ui(new pt(2,2),new En({name:`BackgroundMaterial`,uniforms:nr(du.background.uniforms),vertexShader:du.background.vertexShader,fragmentShader:du.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ml.getTransfer(i.colorSpace)!==Sc,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function gu(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function _u(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function vu(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(fr(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&fr(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&fr(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function yu(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ca,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var bu=256,xu=3,Su=20,Cu=256,wu=16,Tu=3,Eu=new U,ed=new F,td=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nu(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Eu}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ed));let h=new bl(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bu,or(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?bu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ru(e,!1,!1),n=Math.log2(e)-xu;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ru(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=iu(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=iu(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/wu);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Tu)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Cu*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=iu(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Su}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function nd(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new td(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new td(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new tu(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function rd(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&pr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function id(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?g:Cl)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ad(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function od(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ar(`WebGLInfo: Unknown draw mode:`,r)}}}}function sd(e,t,n){let r=new WeakMap,i=new ln;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ys(h,p,m,u);g.type=ye,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new dl(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function cd(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ld={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ud(e,t,n,r,i,a){let s=new er(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new o;d.setAttribute(`position`,new on([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new on([0,2,0,0,2,0],2));let f=new yn({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new ui(d,f),m=new wc(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,b=[],x=!1,S=performance.now();this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=s.width,n=s.height;b.length>0&&c===null&&(c=new er(t,n,{type:es,depthBuffer:!1,stencilBuffer:!1}),l=new er(t,n,{type:es,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(s.depthTexture!==null)&&(r===!0&&u===null&&(u=new Ce(t,n),a===!0&&(u.format=xs,u.type=sl)),s.dispose(),s.depthTexture=r?u:null,s.resolveDepthBuffer=r,s.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(s),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-S)/1e3;S=t;let r=s,i=c;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===c?l:c))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},ml.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=ld[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),f.dispose()}}var dd=new t,fd=new Ce(1,1),pd=new p(1),md=new ys,hd=new n,gd=new cc,_d=[],vd=[],yd=new Float32Array(16),bd=new Float32Array(9),xd=new Float32Array(4);function Sd(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_d[i];if(a===void 0&&(a=new Float32Array(i),_d[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Cd(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function wd(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Td(e,t){let n=vd[t];n===void 0&&(n=new Int32Array(t),vd[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ed(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ef(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cd(n,t))return;e.uniform2fv(this.addr,t),wd(n,t)}}function tf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Cd(n,t))return;e.uniform3fv(this.addr,t),wd(n,t)}}function nf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cd(n,t))return;e.uniform4fv(this.addr,t),wd(n,t)}}function rf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cd(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wd(n,t)}else{if(Cd(n,r))return;xd.set(r),e.uniformMatrix2fv(this.addr,!1,xd),wd(n,r)}}function af(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cd(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wd(n,t)}else{if(Cd(n,r))return;bd.set(r),e.uniformMatrix3fv(this.addr,!1,bd),wd(n,r)}}function of(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cd(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wd(n,t)}else{if(Cd(n,r))return;yd.set(r),e.uniformMatrix4fv(this.addr,!1,yd),wd(n,r)}}function sf(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function cf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cd(n,t))return;e.uniform2iv(this.addr,t),wd(n,t)}}function lf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cd(n,t))return;e.uniform3iv(this.addr,t),wd(n,t)}}function uf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cd(n,t))return;e.uniform4iv(this.addr,t),wd(n,t)}}function df(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ff(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cd(n,t))return;e.uniform2uiv(this.addr,t),wd(n,t)}}function pf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cd(n,t))return;e.uniform3uiv(this.addr,t),wd(n,t)}}function mf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cd(n,t))return;e.uniform4uiv(this.addr,t),wd(n,t)}}function hf(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function gf(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?hf(fd):dd,n.setTexture2D(t||a,i)}function _f(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hd,i)}function vf(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?hf(pd):gd,n.setTextureCube(t||a,i)}function yf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||md,i)}function bf(e,t){e.uniform1fv(this.addr,t)}function xf(e,t){let n=Sd(t,this.size,2);e.uniform2fv(this.addr,n)}function Sf(e,t){let n=Sd(t,this.size,3);e.uniform3fv(this.addr,n)}function Cf(e,t){let n=Sd(t,this.size,4);e.uniform4fv(this.addr,n)}function wf(e,t){let n=Sd(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Tf(e,t){let n=Sd(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ef(e,t){let n=Sd(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ep(e,t){e.uniform1iv(this.addr,t)}function tp(e,t){e.uniform2iv(this.addr,t)}function np(e,t){e.uniform3iv(this.addr,t)}function rp(e,t){e.uniform4iv(this.addr,t)}function ip(e,t){e.uniform1uiv(this.addr,t)}function ap(e,t){e.uniform2uiv(this.addr,t)}function op(e,t){e.uniform3uiv(this.addr,t)}function sp(e,t){e.uniform4uiv(this.addr,t)}function cp(e,t,n){let r=this.cache,i=t.length,a=Td(n,i),o;Cd(r,a)||(e.uniform1iv(this.addr,a),wd(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?hf(fd):dd;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function lp(e,t,n){let r=this.cache,i=t.length,a=Td(n,i);Cd(r,a)||(e.uniform1iv(this.addr,a),wd(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hd,a[e])}function up(e,t,n){let r=this.cache,i=t.length,a=Td(n,i),o;Cd(r,a)||(e.uniform1iv(this.addr,a),wd(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?hf(pd):gd;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function dp(e,t,n){let r=this.cache,i=t.length,a=Td(n,i);Cd(r,a)||(e.uniform1iv(this.addr,a),wd(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||md,a[e])}var fp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Ed;case 35664:return ef;case 35665:return tf;case 35666:return nf;case 35674:return rf;case 35675:return af;case 35676:return of;case 5124:case 35670:return sf;case 35667:case 35671:return cf;case 35668:case 35672:return lf;case 35669:case 35673:return uf;case 5125:return df;case 36294:return ff;case 36295:return pf;case 36296:return mf;case 35678:case 36198:case 36298:case 36306:case 35682:return gf;case 35679:case 36299:case 36307:return _f;case 35680:case 36300:case 36308:case 36293:return vf;case 36289:case 36303:case 36311:case 36292:return yf}}(t.type)}},pp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return bf;case 35664:return xf;case 35665:return Sf;case 35666:return Cf;case 35674:return wf;case 35675:return Tf;case 35676:return Ef;case 5124:case 35670:return ep;case 35667:case 35671:return tp;case 35668:case 35672:return np;case 35669:case 35673:return rp;case 5125:return ip;case 36294:return ap;case 36295:return op;case 36296:return sp;case 35678:case 36198:case 36298:case 36306:case 35682:return cp;case 35679:case 36299:case 36307:return lp;case 35680:case 36300:case 36308:case 36293:return up;case 36289:case 36303:case 36311:case 36292:return dp}}(t.type)}},mp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},hp=/(\w+)(\])?(\[|\.)?/g;function gp(e,t){e.seq.push(t),e.map[t.id]=t}function _p(e,t,n){let r=e.name,i=r.length;for(hp.lastIndex=0;;){let a=hp.exec(r),o=hp.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){gp(n,l===void 0?new fp(s,e,t):new pp(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new mp(s),gp(n,e)),n=e}}}var vp=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);_p(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function yp(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var bp=37297,xp=0,Sp=new J;function Cp(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var wp={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Tp=new U;function Ep(e){return e!==``}function em(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nm=/^[ \t]*#include +<([\w\d./]+)>/gm;function rm(e){return e.replace(nm,im)}function im(e,t){let n=Q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return rm(n)}var am=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function om(e){return e.replace(am,sm)}function sm(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function cm(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var lm={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},um={302:`ENVMAP_MODE_REFRACTION`},dm={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function fm(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return lm[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:um[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:dm[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ep).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ep).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ep).join(`
`)).length>0&&(g+=`
`)):(h=[cm(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ep).join(`
`),g=[cm(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=wp[t];return n===void 0?(fr(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,function(e,t){let n=function(e){ml._getMatrix(Sp,ml.workingColorSpace,e);let t=`mat3( ${Sp.elements.map(e=>e.toFixed(4))} )`;switch(ml.getTransfer(e)){case rs:return[t,`LinearTransferOETF`];case Sc:return[t,`sRGBTransferOETF`];default:return fr(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ml.getLuminanceCoefficients(Tp),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Tp.x.toFixed(4)}, ${Tp.y.toFixed(4)}, ${Tp.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ep).join(`
`)),o=rm(o),o=em(o,n),o=tm(o,n),s=rm(s),s=em(s,n),s=tm(s,n),o=om(o),s=om(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=yp(i,i.VERTEX_SHADER,v),x=yp(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Cp(i,b,`vertex`),n=Cp(i,x,`fragment`);ar(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):fr(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new vp(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,bp)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xp++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var pm=0,mm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hm(e),t.set(e,n)),n}},hm=class{constructor(e){this.id=pm++,this.code=e,this.usedTimes=0}};function gm(e,t,n,r,i,a){let o=new rl,s=new mm,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&fr(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=du[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,oe=ae&&x.isPMREMTexture===!0,se=!!i.aoMap,M=!!i.lightMap,N=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,P=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,F=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=P&&!!i.anisotropyMap,be=pe&&!!i.clearcoatMap,xe=pe&&!!i.clearcoatNormalMap,Se=pe&&!!i.clearcoatRoughnessMap,Ce=me&&!!i.diffuseRoughnessMap,we=F&&!!i.iridescenceMap,Te=F&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,I=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=ve&&!!i.transmissionMap,it=ve&&!!i.thicknessMap,ot=!!i.gradientMap,L=!!i.alphaMap,R=i.alphaTest>0,z=!!i.alphaHash,B=!!i.extensions,st=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=oe?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ml.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:oe,envMapMaxLod:oe?ct.length-1:null,envMapSize:oe?ct[0].width:null,aoMap:se,lightMap:M,bumpMap:N,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:P,anisotropyMap:ye,clearcoat:pe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:me,diffuseRoughnessMap:Ce,dispersion:he,retroreflection:ge,iridescence:F,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:I,specularIntensityMap:nt,transmission:ve,transmissionMap:rt,thicknessMap:it,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:L,alphaTest:R,alphaHash:z,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:M&&p(i.lightMap.channel),bumpMapUv:N&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:I&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:L&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||P),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||L),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&ml.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&ml.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:B&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(B&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=du[t];n=vc.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new fm(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function _m(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function vm(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ym(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function bm(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||vm),r.length>1&&r.sort(t||ym),i.length>1&&i.sort(t||ym)}}}function xm(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new bm,e.set(t,[i])):n>=r.length?(i=new bm,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Sm(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new F};break;case`SpotLight`:n={position:new U,direction:new U,color:new F,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new F,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new F,groundColor:new F};break;case`RectAreaLight`:n={color:new F,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var Cm=0;function wm(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Tm(e){let t=new Sm,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dl};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dl,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new Sa,o=new Sa;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(wm);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=Cm++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function Em(e){let t=new Tm(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function eh(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Em(e),t.set(n,[a])):r>=i.length?(a=new Em(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var th=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nh=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,rh=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ih=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ah=new Sa,oh=new U,sh=new U;function ch(e,t,n){let r=new as,i=new dl,a=new dl,s=new ln,c=new yl,l=new gl,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},m=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dl},radius:{value:4}},vertexShader:th,fragmentShader:nh}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new o;g.setAttribute(`position`,new vs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ui(g,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,o){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(fr(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],u=l.shadow;if(u===void 0){fr(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;i.copy(u.mapSize);let h=u.getFrameExtents();i.multiply(h),a.copy(u.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/h.x),i.x=a.x*h.x,u.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/h.y),i.y=a.y*h.y,u.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(u.camera._reversedDepth=g,u.map===null||m===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===3){if(l.isPointLight){fr(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}u.map=new er(i.x,i.y,{format:oc,type:es,minFilter:yc,magFilter:yc,generateMipmaps:!1}),u.map.texture.name=l.name+`.shadowMap`,u.map.depthTexture=new Ce(i.x,i.y,ye),u.map.depthTexture.name=l.name+`.shadowMapDepth`,u.map.depthTexture.format=tt,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=al,u.map.depthTexture.magFilter=al}else l.isPointLight?(u.map=new tu(i.x),u.map.depthTexture=new p(i.x,rt)):(u.map=new er(i.x,i.y),u.map.depthTexture=new Ce(i.x,i.y,rt)),u.map.depthTexture.name=l.name+`.shadowMap`,u.map.depthTexture.format=tt,this.type===1?(u.map.depthTexture.compareFunction=g?518:515,u.map.depthTexture.minFilter=yc,u.map.depthTexture.magFilter=yc):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=al,u.map.depthTexture.magFilter=al);u.camera.updateProjectionMatrix()}u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==i.x||u.map.height!==i.y)&&u.map.setSize(i.x,i.y);let _=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();l.isPointLight!==!0&&u.updateMatrices(l,o);let v=u.camera.layers.mask&0xfffffffe?u.camera.layers:o.layers;for(let t=0;t<_;t++){let i=u.getCamera(t);if(l.isPointLight){let e=u.camera,n=u.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),oh.setFromMatrixPosition(l.matrixWorld),e.position.copy(oh),sh.copy(e.position),sh.add(rh[t]),e.up.copy(ih[t]),e.lookAt(sh),e.updateMatrixWorld(),n.makeTranslation(-oh.x,-oh.y,-oh.z),ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u._frustum.setFromProjectionMatrix(ah,e.coordinateSystem,e.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)e.setRenderTarget(u.map,t),e.clear();else{t===0&&(e.setRenderTarget(u.map),e.clear());let n=u.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(s)}r=u.getFrustum(t),S(n,o,i,l,v,this.type)}u.isPointLightShadow!==!0&&this.type===3&&b(u,o),u.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,u)};function b(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new er(i.x,i.y,{format:oc,type:es}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function lh(e,t){let n=new function(){let t=!1,n=new ln,r=null,i=new ln(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=S[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new F(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,ee=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),A=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),A=te>=1);let j=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new ln().fromArray(ie),se=new ln().fromArray(ae);function M(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let N={};N[e.TEXTURE_2D]=M(e.TEXTURE_2D,e.TEXTURE_2D,1),N[e.TEXTURE_CUBE_MAP]=M(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[e.TEXTURE_2D_ARRAY]=M(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),N[e.TEXTURE_3D]=M(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),P(!1),pe(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==w){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ar(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ar(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ar(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ar(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),C=0,m=t,w=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),C=l),m=t,w=!1}function P(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function pe(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function me(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(O!==n||ee!==i)&&(O=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),P(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:P,setCullFace:pe,setLineWidth:function(t){t!==D&&(A&&e.lineWidth(t),D=t)},setPolygonOffset:me,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+k-1:j);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||N[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=re[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){ar(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){ar(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){ar(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){ar(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){ar(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){ar(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){ar(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){ar(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ar(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ar(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,re={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new F(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function uh(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dl,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ir(`canvas`)}function v(e,t,n){let r=1,i=_e(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),fr(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&fr(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];fr(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||fr(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?rs:ml.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,fr(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function E(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function D(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function O(e){k(e.target)}function ee(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,O),D(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,ee),D(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ne=0;function j(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)fr(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)fr(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ue(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ml.getPrimaries(ml.workingColorSpace),r=o.colorSpace===``?null:ml.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=F(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),ee;if(N(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===xs,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){ee=m[t].mipmaps;for(let r=0;r<ee.length;r++){let i=ee[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?fr(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(ee=o.mipmaps,T&&E){ee.length>0&&O++;let t=_e(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<ee.length;r++){let i=ee[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<ee.length;r++){let i=ee[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let oe={[Sn]:e.REPEAT,[ae]:e.CLAMP_TO_EDGE,[T]:e.MIRRORED_REPEAT},se={[al]:e.NEAREST,[ie]:e.NEAREST_MIPMAP_NEAREST,[cs]:e.NEAREST_MIPMAP_LINEAR,[yc]:e.LINEAR,[ds]:e.LINEAR_MIPMAP_NEAREST,[us]:e.LINEAR_MIPMAP_LINEAR},M={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function N(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&pr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=al,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ie:al),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,M[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,O),E(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ml.getPrimaries(ml.workingColorSpace),r=o.colorSpace===``?null:ml.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=F(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);N(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===xs,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=sr(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else fr(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?fr(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=sr(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=_e(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=_e(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,he(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function P(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):j(i.depthTexture,0);let u=c.__webglTexture,d=he(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)P(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?P(i.__webglFramebuffer[0],t,0):P(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(i.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function F(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ml.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&fr(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ar(`WebGLTextures: Unsupported texture color space:`,n)),t}function _e(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ne;return e>=i.maxTextures&&fr(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ne+=1,e},this.resetTextureUnits=function(){ne=0},this.getTextureUnits=function(){return ne},this.setTextureUnits=function(e){ne=e},this.setTexture2D=j,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ee),E(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ge(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),N(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),N(c,a),de(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),N(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function dh(e,t){return{convert:function(n,r=``){let i,a=ml.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var fh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ph=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new En({vertexShader:fh,fragmentShader:ph,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ui(new pt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hh=class extends Cr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new mh,_={},y=t.getContextAttributes(),b=null,x=null,S=[],C=[],w=new dl,T=null,D=null,O=new f;O.viewport=new ln;let ee=new f;ee.viewport=new ln;let k=[O,ee],A=new E,te=null,ne=null;function j(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}te=null,ne=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(b),p=null,d=null,u=null,r=null,x=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new tr,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new tr,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new tr,S[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&fr(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&fr(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?xs:tt,a=y.stencil?sl:rt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new er(d.textureWidth,d.textureHeight,{format:v,type:he,depthTexture:new Ce(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new er(p.framebufferWidth,p.framebufferHeight,{format:v,type:he,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),A.near=ee.near=O.near=t,A.far=ee.far=O.far=n,(te!==A.near||ne!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),te=A.near,ne=A.far),A.layers.mask=e.layers.mask|6,O.layers.mask=A.layers.mask&-5,ee.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ae(A,i);for(let e=0;e<a.length;e++)ae(a[e],i);A.projectionMatrix.copy(O.projectionMatrix),A.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Se*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(e){return _[e]};let oe=null,se=new El;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=k[n];o===void 0&&(o=new f,o.layers.enable(n),o.viewport=new ln,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new Tc,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},gh=new Sa,_h=new J;_h.set(-1,0,0,0,1,0,0,0,1);function vh(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(gh.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_h),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,cr(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function yh(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?fr(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):fr(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var bh=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xh=null,Sh=class{constructor(e={}){let{canvas:t=rr(),context:n=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=he}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=o;let h=p,g=new Set([xc,Cc,xn]),_=new Set([he,rt,Er,sl,ws,Ee]),v=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},x=null,S=null,C=[],w=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,D=!1,O=null,ee=null,k=null,A=null;this._outputColorSpace=Ct;let te=0,ne=0,j=null,re=-1,ie=null,oe=new ln,se=new ln,M=null,N=new F(0),ce=0,ue=t.width,de=t.height,fe=1,P=null,pe=null,me=new ln(0,0,ue,de),ge=new ln(0,0,ue,de),_e=!1,ve=new as,ye=new mc,be=!1,xe=!1,Se=new Sa,Ce=new U,we=new ln,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function tt(){return j===null?fe:1}let I=n;function nt(e,n){return t.getContext(e,n)}let it,ot,L,R,z,B,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,V,xt,St;try{let e={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,Tt,!1),t.addEventListener(`webglcontextrestored`,Et,!1),t.addEventListener(`webglcontextcreationerror`,en,!1),I===null){let t=`webgl2`;if((I=nt(t,e))===null)throw nt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}H()}catch(e){throw t.removeEventListener(`webglcontextlost`,Tt,!1),t.removeEventListener(`webglcontextrestored`,Et,!1),t.removeEventListener(`webglcontextcreationerror`,en,!1),ar(`WebGLRenderer: `+e.message),e}function H(){it=new rd(I),it.init(),V=new dh(I,it),ot=new vu(I,it,e,V),L=new lh(I,it),ot.reversedDepthBuffer&&f&&L.buffers.depth.setReversed(!0),ee=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),R=new od(I),z=new _m,B=new uh(I,it,L,z,ot,V,R),st=new nd(E),ct=new eu(I),xt=new gu(I,ct),lt=new id(I,ct,R,xt),ut=new cd(I,lt,ct,xt,R),vt=new sd(I,ot,B),ht=new yu(z),dt=new gm(E,st,it,ot,xt,ht),ft=new vh(E,z),pt=new xm,mt=new eh(it),_t=new hu(E,st,L,ut,m,c),gt=new ch(E,ut,ot),St=new yh(I,R,ot,L),yt=new _u(I,it,R),bt=new ad(I,it,R),R.programs=dt.programs,E.capabilities=ot,E.extensions=it,E.properties=z,E.renderLists=pt,E.shadowMap=gt,E.state=L,E.info=R}h!==1009&&(T=new ud(h,t.width,t.height,s,r,a));let wt=new hh(E,I);function Tt(e){e.preventDefault(),lr(`WebGLRenderer: Context Lost.`),D=!0}function Et(){lr(`WebGLRenderer: Context Restored.`),D=!1;let e=R.autoReset,t=gt.enabled,n=gt.autoUpdate,r=gt.needsUpdate,i=gt.type;H(),R.autoReset=e,gt.enabled=t,gt.autoUpdate=n,gt.needsUpdate=r,gt.type=i}function en(e){ar(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function tn(e){let t=e.target;t.removeEventListener(`dispose`,tn),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){dt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&dt.releaseShaderCache(e)})(e),z.remove(e)}(t)}function nn(e,t,n,r){O!==null&&e.isNodeMaterial&&O.setObject(r,e),be===!0&&ht.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,hn(e,t,r),e.side=0,e.needsUpdate=!0,hn(e,t,r),e.side=2):hn(e,t,r)}this.xr=wt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=it.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=it.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&e!==fe&&(fe=e,this.setSize(ue,de,!1))},this.getSize=function(e){return e.set(ue,de)},this.setSize=function(e,n,r=!0){wt.isPresenting?fr(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,de=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ue*fe,de*fe).floor()},this.setDrawingBufferSize=function(e,n,r){ue=e,de=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(h===1009)ar(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){fr(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}T.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(oe)},this.getViewport=function(e){return e.copy(me)},this.setViewport=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),L.viewport(oe.copy(me).multiplyScalar(tt()).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),L.scissor(se.copy(ge).multiplyScalar(tt()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){L.setScissorTest(_e=e)},this.setOpaqueSort=function(e){P=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(j!==null){let t=j.texture.format;e=g.has(t)}if(e){let e=j.texture.type,t=_.has(e),n=_t.getClearColor(),r=_t.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferuiv(I.COLOR,0,v)):(y[0]=i,y[1]=a,y[2]=o,y[3]=r,I.clearBufferiv(I.COLOR,0,y))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),O=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Tt,!1),t.removeEventListener(`webglcontextrestored`,Et,!1),t.removeEventListener(`webglcontextcreationerror`,en,!1),T!==null&&T.dispose(),_t.dispose(),pt.dispose(),mt.dispose(),B.dispose(),z.dispose(),st.dispose(),ut.dispose(),lt.dispose(),xt.dispose(),St.dispose(),dt.dispose(),wt.dispose(),wt.removeEventListener(`sessionstart`,an),wt.removeEventListener(`sessionend`,on),sn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Te);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=Te),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=j===null?E.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ml.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=st.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(h=E.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=S.state.lights;if(be===!0&&(xe===!0||e!==ie)){let t=e===ie&&r.id===re;ht.setState(r,e,t)}let x=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ht.numPlanes||v.numIntersection!==ht.numIntersection)?x=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===mn(S.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):x=!0:x=!0:(x=!0,v.__version=r.version);let w=v.currentProgram;(x===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=hn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):hn(r,t,i),O&&r.isNodeMaterial&&O.onUpdateProgram(r,w,v));let T=!1,D=!1,ee=!1,k=w.getUniforms(),A=v.uniforms;if(L.useProgram(w.program)&&(ee=D=T=!0),r.id!==re&&(re=r.id,D=!0),T||ie!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(I,`projectionMatrix`,e.projectionMatrix),k.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(I,Ce.setFromMatrixPosition(e.matrixWorld)),ot.logarithmicDepthBuffer&&k.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,ee=D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&k.setValue(I,`sunShadowMap`,y.state.sunShadowMap,B),y.state.directionalShadowMap.length>0&&k.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,B),y.state.spotShadowMap.length>0&&k.setValue(I,`spotShadowMap`,y.state.spotShadowMap,B),y.state.pointShadowMap.length>0&&k.setValue(I,`pointShadowMap`,y.state.pointShadowMap,B)),i.isSkinnedMesh){k.setOptional(I,i,`bindMatrix`),k.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(I,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(k.setOptional(I,i,`batchingTexture`),k.setValue(I,`batchingTexture`,i._matricesTexture,B),k.setOptional(I,i,`batchingIdTexture`),k.setValue(I,`batchingIdTexture`,i._indirectTexture,B),k.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(I,`batchingColorTexture`,i._colorsTexture,B));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&vt.update(i,n,w),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(xh===null&&(xh=new le(bh,16,16,oc,es),xh.name=`DFG_LUT`,xh.minFilter=yc,xh.magFilter=yc,xh.wrapS=ae,xh.wrapT=ae,xh.generateMipmaps=!1,xh.needsUpdate=!0),xh)),D){if(k.setValue(I,`toneMappingExposure`,E.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,ee),a&&r.fog===!0&&ft.refreshFogUniforms(A,a),ft.refreshMaterialUniforms(A,r,fe,de,S.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=b,t=0;for(let n of S.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}vp.upload(I,gn(v),A,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(vp.upload(I,gn(v),A,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(I,`center`,i.center),k.setValue(I,`modelViewMatrix`,i.modelViewMatrix),k.setValue(I,`normalMatrix`,i.normalMatrix),k.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];St.update(n,w),St.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=lt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;xt.setup(i,r,s,n,c);let h,g=yt;if(c!==null&&(h=ct.get(c),(g=bt).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*tt()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*tt()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(it.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ct.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),O!==null&&O.renderStart(e,t,n),S=mt.get(n),S.init(t),w.push(S),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(S.pushLight(e),e.castShadow&&S.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(S.pushLight(e),e.castShadow&&S.pushShadow(e))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),xe=this.localClippingEnabled,(be=ht.init(this.clippingPlanes,xe))===!0&&ht.setGlobalState(this.clippingPlanes,t),O!==null&&gt.render(S.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];nn(o,n,t,e),r.add(o)}else nn(i,n,t,e),r.add(i)}}),S=w.pop(),O!==null&&O.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}it.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let rn=null;function an(){sn.stop()}function on(){sn.start()}let sn=new El;function cn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)S.pushLight(e),e.castShadow&&S.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Se);let i=ut.update(e),a=e.material;a.visible&&x.push(e,i,a,n,we.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ut.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),we.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(Se)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&x.push(e,i,c,n,we.z,s,t)}}else a.visible&&x.push(e,i,a,n,we.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)cn(i[e],t,n,r)}function un(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;S.setupLightsView(n),be===!0&&ht.setGlobalState(E.clippingPlanes,n),r&&L.viewport(oe.copy(r)),i.length>0&&fn(i,t,n),a.length>0&&fn(a,t,n),o.length>0&&fn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function dn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[r.id]===void 0){let e=it.has(`EXT_color_buffer_half_float`)||it.has(`EXT_color_buffer_float`);S.state.transmissionRenderTarget[r.id]=new er(1,1,{generateMipmaps:!0,type:e?es:he,minFilter:us,samples:Math.max(4,ot.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ml.workingColorSpace})}let i=S.state.transmissionRenderTarget[r.id],o=r.viewport||oe;i.setSize(o.z*E.transmissionResolutionScale,o.w*E.transmissionResolutionScale);let s=E.getRenderTarget(),c=E.getActiveCubeFace(),l=E.getActiveMipmapLevel();E.setRenderTarget(i),E.getClearColor(N),(ce=E.getClearAlpha())<1&&E.setClearColor(0xffffff,.5),E.clear(),et&&_t.render(n);let u=E.toneMapping;E.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),S.setupLightsView(r),be===!0&&ht.setGlobalState(E.clippingPlanes,r),fn(e,n,r),B.updateMultisampleRenderTarget(i),B.updateRenderTargetMipmap(i),it.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,pn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(i),B.updateRenderTargetMipmap(i))}E.setRenderTarget(s,c,l),E.setClearColor(N,ce),d!==void 0&&(r.viewport=d),E.toneMapping=u}function fn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&pn(o,t,n,s,l,c)}}function pn(e,t,n,r,i,a){O!==null&&i.isNodeMaterial&&O.setObject(e,i),e.onBeforeRender(E,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(E,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,E.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,E.renderBufferDirect(n,t,r,i,e,a),i.side=2):E.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(E,t,n,r,i,a)}function mn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function hn(e,t,n){t.isScene!==!0&&(t=Te);let r=z.get(e),i=S.state.lights,a=S.state.shadowsArray,o=i.state.version,s=dt.getParameters(e,i.state,a,t,n,S.state.lightProbeGridArray),c=dt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=st.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,tn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return _n(e,s),d}else s.uniforms=dt.getUniforms(e),O!==null&&e.isNodeMaterial&&O.build(e,n,s),e.onBeforeCompile(s,E),d=dt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ht.uniform),_n(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=mn(S.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function gn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=vp.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function _n(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function vn(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ot.textureFormatReadable(e.format),t.__typeReadable=ot.textureTypeReadable(e.type)),t}sn.setAnimationLoop(function(e){rn&&rn(e)}),typeof self<`u`&&sn.setContext(self),this.setAnimationLoop=function(e){rn=e,wt.setAnimationLoop(e),e===null?sn.stop():sn.start()},wt.addEventListener(`sessionstart`,an),wt.addEventListener(`sessionend`,on),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ar(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(D===!0)return;O!==null&&O.renderStart(e,t);let n=wt.enabled===!0&&wt.isPresenting===!0,r=T!==null&&(j===null||n)&&T.begin(E,j);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(t),t=wt.getCamera()),e.isScene===!0&&e.onBeforeRender(E,e,t,j),S=mt.get(e,w.length),S.init(t),S.state.textureUnits=B.getTextureUnits(),w.push(S),Se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ye.setFromArrayCamera(t):ve.setFromProjectionMatrix(Se,i,t.reversedDepth),xe=this.localClippingEnabled,be=ht.init(this.clippingPlanes,xe),x=pt.get(e,C.length),x.init(),C.push(x),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let e=E.xr.getDepthSensingMesh();e!==null&&cn(e,t,-1/0,E.sortObjects)}cn(e,t,0,E.sortObjects),x.finish(),O!==null&&O.updateLights(S.state.lightsArray),E.sortObjects===!0&&x.sort(P,pe),(et=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1)&&_t.addToRenderList(x,e),this.info.autoReset===!0&&this.info.reset(),be===!0&&ht.beginShadows();let a=S.state.shadowsArray;if(gt.render(a,e,t),be===!0&&ht.endShadows(),(r&&T.hasRenderPass())===!1){let n=x.opaque,r=x.transmissive;if(S.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)dn(n,r,e,i[t]);et&&_t.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];un(x,e,n,n.viewport)}}else r.length>0&&dn(n,r,e,t),et&&_t.render(e),un(x,e,t)}j!==null&&ne===0&&(B.updateMultisampleRenderTarget(j),B.updateRenderTargetMipmap(j)),r&&T.end(E),e.isScene===!0&&e.onAfterRender(E,e,t),xt.resetDefaultState(),re=-1,ie=null,w.pop(),w.length>0?(S=w[w.length-1],B.setTextureUnits(S.state.textureUnits),be===!0&&ht.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,C.pop(),x=C.length>0?C[C.length-1]:null,O!==null&&O.renderEnd()},this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){j=e,te=t,ne=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),oe.copy(e.viewport),se.copy(e.scissor),M=e.scissorTest,L.viewport(oe),L.scissor(se),L.setScissorTest(M),re=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,oe.copy(e.viewport),se.copy(e.scissor),M=e.scissorTest}else oe.copy(me).multiplyScalar(fe).round(),se.copy(ge).multiplyScalar(fe).round(),M=_e;if(n!==0&&(r=ee),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(oe),L.scissor(se),L.setScissorTest(M),i){let r=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=z.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}re=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ar(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=vn(o);if(u.__formatReadable===!1){ar(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ar(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,V.convert(c),V.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=vn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,V.convert(u),V.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await dr(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=V.convert(t.format),_=V.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){te=0,ne=0,j=null,L.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ml._getDrawingBufferColorSpace(e),t.unpackColorSpace=ml._getUnpackColorSpace()}},Ch=class extends l{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new V;e.deleteAttribute(`uv`);let t=new Cn({side:1}),n=new Cn,r=new bt(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new ui(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new ms(e,n,6),o=new A;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new ui(e,wh(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new ui(e,wh(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new ui(e,wh(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new ui(e,wh(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ui(e,wh(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ui(e,wh(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function wh(e){return new fl({color:0,emissive:0xffffff,emissiveIntensity:e})}var Th=.42,Eh=.98;function eg(e,t,n,r){let i=-t/2;e.box(`gloss`,W.white.top,i,0,t,n,r,Th,.1),e.box(`pane`,`#8fc4ee`,i-.012,.14,t+.024,n-.28,.32,.84,.04),e.box(`matte`,W.trim.top,i-.03,.02,t+.06,n-.04,.07,Th+r-.02,.03);for(let a=.4;a<n-.2;a+=.42)e.box(`matte`,W.white.left,i-.02,a,t+.04,.035,r-.06,.44999999999999996,.01)}var tg=class{group=new ic;slide;head;constructor(e){let t=new ol;eg(t,1,1.25,Eh);let n=new ol;eg(n,.86,1.5,.88),n.add(`metal`,W.steel.top,new P(.06,.06,Th,10),0,Th/2,.95),n.box(`metal`,W.steel.top,-.36,.9,.72,.1,.08,.08,.02);for(let e of[-.36,.36]){let t=new P(.11,.11,.09,16);t.rotateZ(Math.PI/2),n.add(`matte`,W.dark.top,t,e,.11,.95)}let r=new ol;r.box(`gloss`,W.white.top,-.1,.62,.62,.84,.9199999999999999,Th,.08),r.box(`matte`,W.trim.top,.4,.58,.17,.92,1.02,.39,.06),this.slide=n.build(),this.head=r.build(),this.slide.add(this.head),this.group.add(t.build(),this.slide);let[i,a]=_o(e.id,-1.4,0);this.group.position.set(i,0,a),this.group.rotation.y=mo(e.id).turn*Math.PI/2}update(e){let t=a(e);this.slide.position.z=-.28+1.33*t,this.head.position.x=-.1+.4*t}},ng=new Sa,rg=class{copies=new pl({shell:new _i(function(){let e=[new wn(.98,.3,1.98,4,.13).translate(0,.33,0),new wn(.76,.09,.86,3,.04).translate(0,.79,-.1)];return Es(e)}(),60),details:new _i(function(){let e=new ol;e.box(`gloss`,`#27364f`,-.42,-.66,.84,1.12,.36,.42,.13),e.box(`gloss`,`#2b3247`,-.47,-.97,.94,1.94,.1,.16,.04);for(let t of[-.42,.42])for(let n of[-.6,.6]){let r={z:Math.PI/2};e.add(`gloss`,`#22262f`,new P(.18,.18,.15,18),t,.18,n,r),e.add(`gloss`,`#c9d0da`,new P(.09,.09,.17,14),t,.18,n,r)}return e.geometry(`gloss`)}(),60,_n.gloss),lights:new _i(function(){let e=new ol;for(let t of[-.32,.32])e.add(`glow`,`#fff6d8`,new M(.075,10,8),t,.36,.955),e.add(`glow`,`#ff5147`,new M(.06,10,8),t,.36,-.965);return e.geometry(`glow`)}(),60,_n.glow),sign:new _i(function(){let e=new ol;return e.box(`glow`,`#fff3c4`,-.17,-.18,.34,.16,.13,.83,.04),e.geometry(`glow`)}(),60,_n.glow)});group=this.copies.group;car(e,t,n,r,i,a){ng.makeRotationY(Math.atan2(r,i)).setPosition(t,0,n);let{parts:o}=this.copies;o.shell.put(ng,el(W[e].top)),o.details.put(ng),o.lights.put(ng),a&&o.sign.put(ng)}update(){this.copies.clear();let{taxi:e}=H;if(e.hidden||this.car(`yellow`,e.x,e.y,0,(e.trip?.t??9)<2.8?1:-1,!0),!Y.rooms.curb.built)for(let[e,t]of yr)this.car(e,t+.5,-5.6,0,1,!1);for(let e of H.cars)this.car(e.c,e.x,e.y,e.dx,e.dy,e.kind===`taxi`);this.copies.done()}dispose(){this.copies.dispose()}},ig={depthTest:!1,depthWrite:!1,blending:5,blendSrc:204,blendDst:205,roughness:.92},ag=new Cn({...ig,vertexColors:!0}),og=/^rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)$/;function sg(){let e=[],t=[],n=new ic,r=(n,r)=>{let i=og.exec(n),a=i?Number(i[4]):1,o=el(i?`rgb(${i[1]},${i[2]},${i[3]})`:n),s=r.reduce((e,t,n)=>{let i=r[(n+1)%r.length];return e+t[0]*i[1]-i[0]*t[1]},0);for(let n=1;n<r.length-1;n++)for(let i of s>0?[r[0],r[n+1],r[n]]:[r[0],r[n],r[n+1]])e.push(i[0],0,i[1]),t.push(o.r,o.g,o.b,a)},i={poly:(e,t)=>r(e,t),text:(...e)=>n.add(function(e,t,n,r,i,a){let o=document.createElement(`canvas`);o.width=256,o.height=96;let s=o.getContext(`2d`);s.font=`700 84px "Nunito Variable", system-ui, sans-serif`,s.fillStyle=r,s.fillText(e,2,80);let c=new st(o);c.colorSpace=Ct,c.anisotropy=4;let l=i*256/84,u=i*96/84,d=new pt(l,u).rotateX(-Math.PI/2).translate(l/2,0,i*.19-u/2),f=new ui(d,new Cn({...ig,map:c}));return f.rotation.y=a*Math.PI/2,f.position.set(t,0,n),f.receiveShadow=!0,f.renderOrder=-9,f}(...e)),box:()=>void 0};r(gn(),[[-160,-160],[220,-160],[220,220],[-160,220]]);let a=po();fi(i,()=>{B(a),vr(a)});let s=new o;s.setAttribute(`position`,new on(e,3)),s.setAttribute(`color`,new on(t,4));let c=new Float32Array(e.length);for(let e=1;e<c.length;e+=3)c[e]=1;s.setAttribute(`normal`,new on(c,3));let l=new ui(s,ag);return l.receiveShadow=!0,l.renderOrder=-10,l.frustumCulled=!1,n.add(l),n}function cg(e,t,n,r=1){e.add(`matte`,W.white.top,new P(.24*r,.17*r,.36,20),t,.18,n),e.add(`matte`,W.wood.right,new P(.2*r,.2*r,.02,20),t,.36,n);for(let i=0;i<11;i++){let a=i*2.4,o=.25+i%4*.2,s=new M(.12*r,8,6);s.scale(.75,2.3,.32),s.translate(0,.25*r,0),s.rotateX(o),s.rotateY(a),e.add(`matte`,i%3?W.green.top:W.leaf,s,t,.36,n)}}function lg(e,t,n){e.box(`matte`,W.orange.top,t-.18,n-.18,.36,.36,.05),e.add(`matte`,W.orange.top,new dn(.14,.52,20),t,.3,n),e.add(`matte`,W.white.top,new P(.068,.1,.11,20),t,.32,n)}function ug(e){e.add(`matte`,W.wood.right,new P(.08,.12,.8,9),0,.4,0);for(let[t,n,r,i,a]of[[0,1.2,0,.6,W.green.top],[.34,1.02,.2,.42,W.green.left],[-.3,1.05,.26,.4,W.green.top],[.05,1.6,-.05,.42,W.leaf],[-.1,1.05,-.35,.42,W.green.left]])e.add(`matte`,a,new at(i,2),t,n,r)}function dg(e){e.add(`matte`,W.wood.right,new P(.08,.11,.4,9),0,.2,0);for(let[t,n,r,i]of[[.72,.62,.95,W.green.right],[1.22,.48,.85,W.green.left],[1.68,.34,.75,W.green.top]])e.add(`matte`,i,new dn(n,r,12),0,t,0)}function fg(e,t,n,r){e.add(`matte`,W.green.top,new at(.4*r,2),t,.24,n),e.add(`matte`,W.green.left,new at(.28*r,2),t+.2,.2,n+.25)}function pg(e,t,n){e.add(`metal`,W.trim.top,new P(.035,.05,2.1,10),t,1.05,n),e.add(`metal`,W.trim.top,new P(.16,.1,.1,16),t,2.16,n),e.add(`glow`,`#ffe2a8`,new mt(.1,.02,6,12),t,2.08,n)}function mg(e,t,n,r,i=!1){e.box(`matte`,r,t-.6,n+.05,1.2,.42,.52,0,.09),e.box(`matte`,W.white.top,t-.62,n+.45,1.24,.04,.06,.3,.02),e.box(`gloss`,W.white.top,t-.66,n,1.32,.54,.06,.52,.03),e.box(`matte`,W.dark.top,t-.24,n+.16,.48,.05,.32,.64,.02),e.box(`metal`,W.steel.top,t-.03,n+.2,.06,.06,.1,.56,.01),e.box(`glow`,`#8fd0ff`,t-.21,n+.15,.42,.012,.26,.67,.004),e.box(`matte`,W.white.top,t+.36,n+.14,.2,.26,.03,.58,.01),i&&(e.box(`metal`,W.steel.top,t+.55,n+.62,.16,.16,.72,0,.04),e.box(`matte`,W.dark.top,t+.5,n+.58,.26,.24,.06,.72,.02),e.box(`glow`,`#54e08c`,t+.55,n+.63,.16,.14,.012,.78,.005))}function hg(e,t,n,r,i,a){let o=r>i;e.box(`matte`,W.grey.left,t+.05,n+.05,r-.1,i-.1,a-.06,0,.02),e.box(`matte`,`#232a3a`,t+.04,n+.04,r-.08,i-.08,.05,a-.055,.02);for(let s of[!1,!0])o?e.box(`metal`,W.steel.top,t,s?n+i-.07:n,r,.07,.13,a-.09,.025):e.box(`metal`,W.steel.top,s?t+r-.07:t,n,.07,i,.13,a-.09,.025)}function gg(e,t,n,r,i,a){e.box(`matte`,W.dark.top,t,.02,n,.08,i,r,.03),e.box(`glow`,`#16233f`,t+.05,.1,n-.1,.006,i-.1,r+.05,.003);let o=(i-.16)/a.length;a.forEach((a,s)=>{let c=r+i-.1-(s+.62)*o,l=t+.12;for(let t of[.16,.34,.2])e.box(`glow`,a,l,.106,n*t,.006,o*.42,c,.002),l+=n*t+.08})}function _g(e,t,n,r,i){let a=Math.round(r/1.4),o=r/a;{let r=e,s=Array.from({length:a+1},(e,r)=>i?[t,n+r*o]:[t+r*o,n]);s.forEach(([e,t],n)=>{r.add(`metal`,W.steel.top,new P(.025,.025,.55,10),e,.27,t),r.add(`metal`,W.steel.top,new P(.11,.12,.03,18),e,.02,t),r.add(`metal`,W.yellow.top,new M(.045,10,8),e,.57,t);let i=s[n+1];if(!i)return;let a=new Et([new U(e,.52,t),new U((e+i[0])/2,.39,(t+i[1])/2),new U(i[0],.52,i[1])]);r.add(`matte`,W.trim.top,new mn(a,10,.022,6),0,0,0)})}}function vg(e,t,n,r,i,a,o,s){let c=i/2,l=new ut;l.moveTo(-c,c-a/2),l.absarc(0,c-a/2,c,Math.PI,Math.PI*2,!1),l.absarc(0,a/2-c,c,0,Math.PI,!1);let u=new dc(l,{depth:o-.04,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:18});u.rotateX(Math.PI/2),e.add(`matte`,t,u,n+c,s+o-.02,r+a/2)}var yg=(e,t,n,r,i,a,o,s=`matte`)=>e.add(s,t,new P(a,a,o,20),n,r+o/2,i),bg=(e,t)=>e.within(mo(t),()=>function(e,t){let{c:n}=N[t],r=Y.rooms[t];{let n=W.trim.top,r=H.seats[t].map((e,t)=>C(t));for(let[t,i]of r){e.box(`matte`,n,t-.4,i-.52,.8,.5,.11,.22,.055),e.box(`matte`,n,t-.4,i-.62,.8,.1,.5,.28,.05);for(let n of[-.44,.39])e.box(`metal`,W.steel.top,t+n,i-.5,.05,.4,.04,.46,.02),e.box(`metal`,W.steel.top,t+n,i-.14,.05,.05,.24,.24,.02);e.box(`metal`,W.steel.top,t-.5,i-.36,1,.07,.07,.15,.02)}for(let t of new Set(r.map(([,e])=>e))){let n=r.filter(([,e])=>e===t).map(([e])=>e);for(let r of[Math.min(...n)-.2,Math.max(...n)+.15])e.box(`metal`,W.steel.top,r,t-.5,.06,.4,.17,0,.02)}}for(let t=0;t<r.staff.length;t++){let[i,a]=ro(t);mg(e,i,a+.45,W[n].top,r.gear>=3)}r.shops&&function(e,t,n){let r=n*.52;e.box(`matte`,W.wood.top,6.7,13.55,.95,r,.42,0,.05),e.box(`gloss`,W.white.top,6.66,13.510000000000002,1.03,r+.08,.05,.42,.02);for(let t=0;t<n;t++){let n=13.63+t*.52,r=W[eo[t%5]].top,i=W[eo[(t+2)%5]].top;for(let t=0;t<2;t++)e.add(`gloss`,r,new P(.055,.065,.2,12),7.32+t*.17,.57,n+.1),e.add(`metal`,W.steel.top,new P(.03,.03,.05,10),7.32+t*.17,.69,n+.1);e.box(`matte`,i,7.28,n+.24,.3,.15,.13,.47,.025),e.box(`matte`,r,6.86,n,.26,.34,.26,.47,.03),e.box(`matte`,W.white.top,6.8500000000000005,n+.12,.28,.1,.27,.47,.02)}for(let t of[13.57,13.55+r-.08])e.box(`metal`,W.steel.top,6.78,t,.06,.06,.95,.42,.02);let i=n*2+1,a=(r+.16)/i;for(let n=0;n<i;n++){let r=n%2?W.white.top:W[N[t].c].top,i=13.47+(n+.5)*a;for(let[t,n,o,s]of[[.28,1.41,.46,-.12],[.71,1.29,.46,-.45]])e.add(`matte`,r,new V(o,.03,a),6.7+t,n,i,{z:s});e.box(`matte`,r,7.6000000000000005,i-a/2,.03,a,.15,1.05,.012)}}(e,t,r.shops),cg(e,7.5,10.6,1.15),e.add(`metal`,W.steel.top,new P(.17,.15,.42,18),.45,.21,13.75),e.add(`matte`,W.dark.top,new P(.12,.12,.02,18),.45,.43,13.75);for(let t of[.5,1.9])e.box(`metal`,W.steel.top,0+t,10.14,.07,.07,1.05,0,.02);e.box(`matte`,W.dark.top,.36,10.12,1.75,.11,.86,.85,.04)}(e,t)),xg=class{id;group=new ic;canvas=document.createElement(`canvas`);map;shown=``;constructor(e){this.id=e,this.canvas.width=320,this.canvas.height=150,this.map=new st(this.canvas),this.map.colorSpace=Ct,this.map.anisotropy=4;let t=new ui(new pt(1.64,.76),new Ec({map:this.map,toneMapped:!1}));t.position.set(1.235,1.28,10.236),this.group.add(t);let{x:n,y:r,turn:i}=mo(e);this.group.position.set(n,0,r),this.group.rotation.y=i*Math.PI/2}update(){let e=ns(this.id),t=Math.ceil(ue(e)),n=e.phase===`parked`?e.closing?`Doors closing`:t>0?`Leaves in ${t}`:`Late`:e.phase===`out`?`Departed`:`Arriving`,r=`${to[e.route].name}|${n}`;if(r===this.shown)return;this.shown=r;let i=this.canvas.getContext(`2d`);i.fillStyle=`#101a30`,i.fillRect(0,0,320,150),i.fillStyle=W[N[this.id].c].top,i.fillRect(0,0,320,46),i.font=`800 34px "Nunito Variable", system-ui, sans-serif`,i.fillStyle=`#fff`,i.fillText(N[this.id].name,14,35),i.font=`700 32px "Nunito Variable", system-ui, sans-serif`,i.fillText(to[e.route].name,14,87,292),i.fillStyle=n===`Late`?`#ff8a7a`:`#ffd257`,i.fillText(n,14,132,292),this.map.needsUpdate=!0}dispose(){this.map.dispose()}},{long:Sg,wide:Cg}=w,wg=Cg/2;function Tg(e,t,n,r,i){let a=new ut;return a.moveTo(t,-n),a.lineTo(e,-n),a.quadraticCurveTo(e-r*.62,-n*.86,e-r,0),a.quadraticCurveTo(e-r*.62,n*.86,e,n),a.lineTo(t,n),a.quadraticCurveTo(t+.3,0,t,-n),new dc(a,{depth:i,bevelEnabled:!1,curveSegments:14}).rotateX(-Math.PI/2)}function Eg(e,t){let n=new ut;return n.moveTo(0,0),n.lineTo(e,0),n.lineTo(0,t),new dc(n,{depth:.03,bevelEnabled:!1})}var e_=class{group=new ic;ship=function(){let e=new ol;e.add(`gloss`,`#1f4f86`,Tg(0,Sg,wg,2.9,.4),0,-.05,0),e.add(`gloss`,`#ffffff`,Tg(0,Sg,wg,3,.85),0,.35,0),e.add(`gloss`,`#ff6b5e`,Tg(0,Sg+.02,wg+.02,3.02,.1),0,1.02,0),e.add(`matte`,`#d9b98a`,Tg(.1,Sg-.1,wg-.12,2.6,.03),0,1.2,0);let t=(t,n,r,i,a)=>{e.box(`gloss`,`#ffffff`,t,-r/2,n,r,i,a,.09);for(let o of[-1,1])for(let s=.45;s<n-.5;s+=.52)e.box(`lit`,`#5b9fd4`,t+s,r/2*o-.015,.34,.03,i*.42,a+i*.3,.01);e.box(`matte`,W.trim.top,t-.06,-r/2-.06,n+.12,r+.12,.05,a+i-.02,.02)};t(1.5,Sg-3.6,Cg-.9,.62,1.2),t(2.2,7,Cg-1.7,.55,1.82),e.box(`pane`,`#1b2940`,2.12,-(Cg-1.9)/2,.12,Cg-1.9,.26,2,.02);for(let t=.6;t<Sg-.3;t+=.8)for(let n of[-1,1])e.add(`lit`,`#27507a`,new P(.1,.1,.04,16),t,.72,n*wg,{x:Math.PI/2});for(let t of[4.2,6.4])e.add(`gloss`,`#ff6b5e`,new P(.4,.48,.8,24),t,2.76,0),e.add(`gloss`,`#ffffff`,new P(.425,.435,.16,24),t,2.82,0),e.add(`matte`,`#2b3247`,new P(.41,.4,.12,24),t,3.2,0);e.box(`matte`,`#ffffff`,10,-.95,3.4,1.9,.1,1.84,.04),e.box(`gloss`,`#41c4e8`,10.15,-.8,3.1,1.6,.05,1.905,.02);for(let t=0;t<6;t++)for(let n of[-1,1])e.box(`matte`,[`#ffd257`,`#ff8a7a`,`#ffffff`][t%3],9.9+t*.6,n*1.38-.2,.26,.4,.1,1.86,.03);e.add(`gloss`,`#ffd257`,new R(.42,.1,10,24,Math.PI*1.4),14,2.3,0,{x:Math.PI/2-.5});for(let t=0;t<5;t++)for(let n of[-1,1]){let r=3+t*2.5;e.add(`gloss`,`#ff9a4d`,new M(.2,14,10).scale(2,.75,.9),r,1.5,n*(wg-.24)),e.box(`gloss`,`#ffffff`,r-.36,n*(wg-.24)-.16,.72,.32,.07,1.56,.03)}e.add(`metal`,`#ffffff`,new P(.03,.05,1,8),2.9,2.85,0);for(let t=0;t<9;t++)e.box(`matte`,[`#ff6b5e`,`#ffd257`,`#4aa3e0`,`#54c98a`][t%4],2.6-t*.55,-.01,.2,.02,.2,3.1-t*.2,.004);return e.build()}();gangway=function(){let e=new ol;e.box(`matte`,`#c79f6d`,w.x+Sg-.3,w.y-.45,3.2,.9,.1,.12,.03);for(let t of[-.47,.42]){e.box(`metal`,`#ffffff`,w.x+Sg-.3,w.y+t,3.2,.05,.05,.68,.02);for(let n=0;n<5;n++)e.box(`metal`,`#ffffff`,w.x+Sg-.2+n*.74,w.y+t,.05,.05,.56,.14,.02)}return e.build()}();boats=Sr().map(({c:e})=>function(e){let t=new ol;return t.add(`gloss`,`#ffffff`,new M(.5,20,12,0,Math.PI*2,Math.PI/2).scale(1.9,.6,.62),0,.24,0),t.add(`matte`,`#c79f6d`,new P(.48,.48,.04,24).scale(1.9,1,.6),0,.24,0),t.add(`matte`,`#c79f6d`,new P(.03,.035,2.3,8),.05,1.35,0),t.add(`matte`,e,Eg(-.95,1.95),0,.45,0),t.add(`matte`,`#fbf6ea`,Eg(.75,1.6),.12,.45,0),t.add(`matte`,`#c79f6d`,new V(1,.04,.04),-.45,.43,0),t.build()}(W[e].top));constructor(){this.group.add(this.ship,this.gangway,...this.boats)}update(){let{phase:e}=H.ship,t=Y.rooms.cruise.built;this.ship.visible=t&&e!==`away`,this.gangway.visible=t&&e===`docked`;let n=ll?0:Math.sin(H.effects.time*.8);this.ship.position.set(wr(),n*.03,w.y),this.ship.rotation.x=n*.006,Sr().forEach(({x:e,y:t,turn:n,bob:r},i)=>{let a=this.boats[i];a.position.set(e,r*.05,t),a.rotation.set(r*.05,-Math.atan2(n,.35),r*.03,`YXZ`)})}dispose(){for(let e of[this.ship,this.gangway,...this.boats])y(e);this.group.removeFromParent()}},t_={x:5.1,z:11.4,w:1.6,d:4.9,h:.3};function n_(e,t){e.add(`metal`,W.steel.top,new P(.035,.035,1.1,10),-1.2,.55,t),yg(e,W.trim.top,-1.2,0,t,.13,.05),e.box(`matte`,W.dark.top,-1.46,t-.055,.52,.11,.5,1,.06),e.box(`glow`,`#ffc833`,-1.42,t+.05,.44,.014,.42,1.04,.005),e.box(`matte`,`#1c2231`,-1.33,t+.06,.26,.014,.07,1.31,.004),e.box(`matte`,`#1c2231`,-1.2349999999999999,t+.06,.07,.014,.26,1.09,.004)}var r_=new Sa,i_=new U,a_=new U,o_=new an,s_=new U(0,1,0),c_=.3,l_=class{copies=new pl({slat:new _i(new V(1,.012,.03),160),lamp:new _i(G(.07),12,bc)});group=this.copies.group;slat(e,t,n,r,i){r_.compose(a_.set(e,t,n),o_.setFromAxisAngle(s_,i),i_.set(r,1,1)),this.copies.parts.slat.put(r_,el(`#4a566e`))}belt(e,t,n,r,i,a){let o=n>r,s=(o?n:r)-.2,c=(o?r:n)-.16;for(let l=0;l<Math.floor(s/c_);l++){let u=.1+((l*c_+H.effects.time*a)%s+s)%s;o?this.slat(e+u,i,t+r/2,c,Math.PI/2):this.slat(e+n/2,i,t+u,c,0)}}ring(e){let{x:t,z:n,w:r,d:i,h:a}=t_,o=r/2-.26,s=i-r,c=2*(s+Math.PI*o),l=Math.floor(c/c_);for(let u=0;u<l;u++){let d=(u*c/l+H.effects.time*e)%c,f=d>=c/2;f&&(d-=c/2);let p=f?1:-1,[m,h]=[t+r/2,n+i/2];if(d<s)this.slat(m+p*o,a+.006,h-p*(d-s/2),.32,0);else{let e=(d-s)/o,t=p*Math.cos(e)*o,n=-p*(s/2+Math.sin(e)*o);this.slat(m+t,a+.006,h+n,.32,e)}}}update(){this.copies.clear();let e=we(`belt`);this.belt(.35,.25,6.3,.52,.25,-.8*e),this.belt(.45,10.45,.95,5.7,.35,.8*e),Y.rooms.curb.built&&this.ring(.5*e);let t=Y.rooms.security.gear>5;Y.rooms.security.staff.forEach((e,n)=>{if(!we(`scanner`,n))return;let[r,i]=So(xo(`security`,n)[1]);this.belt(r-1,i+.5,2.6,.45,.4,.7);let a=H.people.some(e=>e.role===`security`&&e.i===n&&e.job)?`#3ee07f`:`#ff5147`;this.copies.parts.lamp.put(r_.makeTranslation(r+(t?.43:.18),1.55,i+(t?.32:-.08)),el(a))}),this.copies.done()}dispose(){this.copies.dispose()}},u_=`#e0b150`,d_=`#f1ebdf`,f_={glass:`#7fa6cc`,stone:`#e9e1d2`,gold:`#d9b36a`,dark:`#5b6a8e`};function p_(e,{x:t,y:n,w:r,d:i,h:a,c:o,top:s},c){let l=f_[o];e.box(`matte`,d_,t-.12,n-.12,r+.24,i+.24,.35,0,.04),e.box(o===`glass`?`pane`:`matte`,l,t,n,r,i,a,0,.05);let u=Math.floor((a-.9)/.62);for(let a=0;a<u;a++){let o=.62+a*.62,s=(a*7+c*3)%5>0,l=s?`#8fbfe8`:`#53688f`;e.box(s?`lit`:`pane`,l,t+.25,n+i-.01,r-.5,.03,.34,o,.008),e.box(s?`lit`:`pane`,l,t+r-.01,n+.25,.03,i-.5,.34,o,.008)}for(let o=1;o<4;o++){let[s,c]=[t+r*o/4,n+i*o/4];e.box(`matte`,l,s-.05,n+i-.01,.1,.06,a,0,.01),e.box(`matte`,l,t+r-.01,c-.05,.06,.1,a,0,.01)}e.box(`metal`,u_,t-.06,n-.06,r+.12,i+.12,.12,a,.03);let[d,f]=[t+r/2,n+i/2];if(s===`spire`)e.box(`matte`,l,d-.7,f-.7,1.4,1.4,.8,a+.1,.05),e.add(`metal`,u_,new dn(.16,2.2,10),d,a+2,f),e.add(`glow`,`#ff5a4a`,new M(.07,8,6),d,a+3.1,f);else if(s===`tank`){for(let[t,n]of[[-.35,-.35],[.35,-.35],[-.35,.35],[.35,.35]])e.add(`metal`,W.steel.top,new P(.03,.03,.5,6),d+t,a+.35,f+n);e.add(`matte`,W.wood.top,new P(.6,.6,.8,20),d,a+1,f),e.add(`matte`,W.wood.right,new dn(.68,.36,20),d,a+1.58,f)}else if(s===`garden`){e.box(`matte`,W.green.top,t+.25,n+.25,r-.5,i-.5,.1,a+.1,.03);for(let n of[.3,.7])m_(e,t+r*n,f+(n-.5),a+.55,.4)}else s===`crown`&&(e.box(`metal`,u_,t+.5,n+.5,r-1,i-1,.5,a+.1,.06),e.box(`glow`,`#ffe9a8`,t+.46,n+i-.5,r-.92,.03,.12,a+.3,.01))}var m_=(e,t,n,r,i)=>e.add(`matte`,W.green.top,new at(i,2),t,r,n);function h_(e,t,n,r=1){e.add(`matte`,d_,new P(.42,.46,.14,20),t,.07,n),e.add(`matte`,W.wood.right,new P(.05,.07,.9*r,8),t,.5*r,n),m_(e,t,n,1.15*r,.5*r)}var g_=Math.PI/2;function __(e,t,n,r,i,a,o){e.add(`matte`,t,new V(a,.09,.07),n,r,i,{z:o})}function v_(e,t,n){let r=(t*1.7+n)%3,i=new P(.48,.48,.86,26).rotateX(g_).rotateY(r);e.add(`matte`,W.straw.top,i,t,.46,n);for(let[i,a]of[[.34,W.straw.left],[.18,W.straw.right]]){let o=new R(i,.02,6,22).translate(0,0,.43).rotateY(r);e.add(`matte`,a,o,t,.46,n)}}var y_=Math.PI/2;function b_(e,t,n){let r=Math.abs(Math.sin(t*12.9+n*78.2)),i=1.7+r*.7,a=r*Math.PI*2,[o,s]=[t,n];for(let t=0;t<5;t++){let n=new P(.075-t*.006,.105-t*.008,i/5+.03,9);e.add(`matte`,t%2?`#a9835a`:`#b89268`,n,o,i/5*(t+.5),s),o+=Math.cos(a)*.035*t,s+=Math.sin(a)*.035*t}for(let t=0;t<8;t++){let n=a+t/8*Math.PI*2,r=t%3?`#4fae6d`:`#6cc47f`,[c,l]=[0,i];for(let t=0;t<3;t++){let a=.35-t*.55,u=.42-t*.05,d=c+Math.cos(a)*u/2,f=new V(u+.03,.025,.24-t*.06);f.rotateZ(a).translate(d,l+Math.sin(a)*u/2-i,0).rotateY(n),e.add(`matte`,r,f,o,i,s),c+=Math.cos(a)*u,l+=Math.sin(a)*u}}for(let t=0;t<3;t++)e.add(`matte`,`#7a5534`,new M(.06,8,6),o+Math.cos(t*2.1)*.09,i-.06,s+Math.sin(t*2.1)*.09)}var x_=[`#ff6b5e`,`#ffd257`,`#4aa3e0`,`#ff9a4d`];function S_(e,{x:t,y:n,w:r,d:i,h:a,c:o}){let s=ge[o].top,c=n+i/2;e.box(`matte`,s,t,n,r,i,a,0,.03);for(let n=0;n<6;n++){let o=i*(1-(n+.5)/6);e.box(`matte`,s,t+.02,c-o/2,r-.04,o,.15166666666666667,a+n*.85/6,.004)}let l=Math.atan2(.85,i/2),u=Math.hypot(.85,i/2)+.24;for(let n of[-1,1])e.add(`matte`,n<0?`#e2744f`:`#d2633f`,new V(r+.24,.08,u),t+r/2,a+.425+.02,c+n*(i/4+.05),{x:n*l});let d=Math.max(1,Math.floor(a/.85));for(let a=0;a<d;a++)for(let o=0;o<3;o++){let s=t+.42+o*((r-.84)/2)-.19;!a&&o===1?e.box(`matte`,W.trim.top,s,n+i-.01,.4,.04,.72,0,.015):(e.box(`matte`,`#ffffff`,s-.05,n+i-.01,.48,.03,.54,.26+a*.86,.01),e.box(`lit`,`#7fb6e4`,s,n+i+.012,.38,.02,.44,.31+a*.86,.008))}e.box(`lit`,`#7fb6e4`,t+r-.005,c-.25,.02,.5,.46,.4,.008)}var C_=()=>[...[-26,-20,-14,-8].map(e=>[-.3,e]),...[4,11,18,25,32,39].map(e=>[e,-8.4]),[-1.8,17.6]],w_=[`#ffffff`,`#e9f5dc`,`#d7ecd6`,`#fff6df`],T_=e=>be.look===`seaside`?C_():be.look===`modern`?[...[-26,-20,-14,-8,20.6,26,31.4,36.8].map(e=>[-2.05,e]),...[5,12,26,33,40,47,54,61,68].map(e=>[e,-6.9]),[1.8,32],[8.4,32]]:E_(e),E_=e=>[...[-26,-20,-14,-8].map(e=>[-.3,e]),[4,-2.4],[10,-2.4],[16,-2.4],[e+.7,17.4],[-1.8,17.6]],e1=class{group=new ic;light=new Ec({blending:2,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1});constructor(e){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`),r=n.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,`rgba(255,205,130,1)`),r.addColorStop(.5,`rgba(255,180,100,.4)`),r.addColorStop(1,`rgba(255,170,90,0)`),n.fillStyle=r,n.fillRect(0,0,128,128),this.light.map=new st(t);for(let[t,n]of T_(e))this.pool(t,n,6,6);for(let t of nn(N)){let n=N[t];Y.rooms[t].built&&go(t,e)&&t!==`curb`&&this.pool(n.x+n.w/2,n.y+n.d/2,n.w*1.35,n.d*1.35)}for(let e of H.planes){let[t,n]=_o(e.id,0,3.4);rc(e)?this.pool(t,n,7,9):this.pool(t,n,9,7)}}pool(e,t,n,r){let i=new ui(new pt(n,r),this.light);i.rotation.x=-Math.PI/2,i.position.set(e,0,t),i.renderOrder=-8,this.group.add(i)}set(e){this.group.visible=e>.02,this.light.opacity=e*.34}dispose(){this.light.map?.dispose(),this.light.dispose()}},t1=r({traveler:{},boss:{wears:{tie:`#ffffff`}},agent:{wears:{cap:`top`,tie:`#ffffff`}},handler:{wears:{cap:`top`,stripes:`#fdfdf4`}},cook:{wears:{cap:`top`,apron:`ink_red`}},sunhat:{wears:{hat:`wood`}},scooter:{pieces:[{id:`scooter`,on:`torso`,draw:function(e){let t=`#e0b150`,n=`#22262f`;e.box(`matte`,t,-.12,-.32,.24,.62,.05,-.06,.02),e.box(`matte`,n,-.09,-.26,.18,.46,.012,-.011999999999999983,.004);for(let t of[-.36,.42]){let r=new P(.1,.1,.06,18);e.add(`matte`,n,r,0,-.04999999999999999,t,{z:Math.PI/2});let i=new P(.045,.045,.07,12);e.add(`matte`,`#f1ebdf`,i,0,-.04999999999999999,t,{z:Math.PI/2})}e.box(`matte`,t,-.06,-.47,.12,.2,.03,.06,.012),e.add(`matte`,t,new P(.026,.032,.72,10),0,.31999999999999995,.37,{x:-.13});let r=new P(.02,.02,.5,8);e.add(`matte`,`#8a93a5`,r,0,.6699999999999999,.32,{z:Math.PI/2});for(let t of[-.21,.21]){let r=new P(.034,.034,.12,10);e.add(`matte`,n,r,t,.6699999999999999,.32,{z:Math.PI/2})}e.add(`matte`,`#fff6d8`,new M(.055,12,8),0,.57,.4)}}]}}),n1=[[-1.4,0],[-1.4,0]],r1={outfits:t1,theme:{css:vi},poses:{dine:()=>({up:-.02,legs:n1}),sit:()=>({up:-.02,back:.3,legs:n1}),ride:()=>({legs:n1,arms:is}),scoot:()=>({legs:[[-.24,0],[.24,0]],arms:[[-1.2,-.16],[-1.2,.16]]})},items:{tray:{tint:`steel`,draw:e=>e.add(`matte`,`#ffffff`,new P(.2,.18,.025,20),0,.04,.02)}}},i1=new WeakMap,a1=0,o1=class{cases;strange;drawn=new lc(r1);group=this.drawn.group;constructor(e,t){this.cases=e,this.strange=t}update(e){this.drawn.begin();for(let t of H.people)t.kind===`critter`&&!t.trait?this.strange.critter(t):ei(t)?this.strange.instead(t):t.kind!==`cat`&&t.kind!==`dog`&&!_r(t)&&this.add(t,e);this.drawn.end()}add(e,t){let{cases:n,strange:r}=this,i=this.drawn.add(function(e){let t=i1.get(e);if(!t){let n=e.hair%2/2+(e.hair*3+e.skin+1)/30;t={id:++a1,seed:n,outfit:``,body:{},extras:{},colors:{}},i1.set(e,t)}let n=e.kind===`staff`?W.trim.right:e.hair%2?W.dark.top:`#54617c`,r={top:e.shirt,skin:W.skins[e.skin],hair:W.hair[e.hair],legs:n};return Object.assign(t,{x:e.x,y:e.y,path:e.path,step:e.step,riding:e.ride!==void 0||!!e.scooter,high:e.ride??(e.scooter?.15:0),faces:function(e){let t=e.path[0];if(t&&Math.hypot(t.x-e.x,t.y-e.y)>.02)return Math.atan2(t.x-e.x,t.y-e.y);if(e.faces!==void 0)return e.faces;let n=z(e.room)&&hn(e.room)?Math.PI/2:0;return e.kind===`staff`?e.role===`cruise`?-Math.PI/2:e.role===`passport`?Math.PI:.3+n:e.stage===`seated`?n:e.stage===`dining`?H.tables.indexOf(e)%2?-Math.PI/2:Math.PI/2:e.stage===`counter`?e.counter===`cruise`?e.helper?Math.PI/2:Math.PI:e.counter===`passport`?0:Math.PI:e.stage===`visiting`?e.visit.id===`deck`||e.visit.id===`viplounge`&&e.visit.spot<5?0:Math.PI:e.stage===`desk`||e.stage===`scan`?Math.PI:e.stage===`claim`?Math.PI/2:e.stage===`waiting`?-Math.PI/2:null}(e)??void 0,outfit:e.role===`baggage`||e.role===`curb`?`handler`:e.role===`cafe`||e.role===`grill`?`cook`:e.kind===`staff`?`agent`:e.kind===`boss`?`boss`:`traveler`,extras:{...e.hat&&e.kind!==`staff`&&{hat:`sunhat`},...e.scooter&&{ride:`scooter`}},colors:r,pose:e.ride===void 0?e.scooter?`scoot`:e.stage===`dining`?`dine`:e.stage===`seated`||e.visit?.id===`viplounge`?`sit`:e.job&&!e.resting?`work`:`stand`:`ride`,carries:e.tray?`tray`:e.carry?`bags`:null})}(e),t,H.effects.time);if(e.trait&&r.extra(e,i),e.bag&&n.trolley(i,e.bag),!e.carry)return;let a=Y.rooms.baggage.gear>=2;a&&n.cart(i),e.carry.forEach((e,t)=>{let o=n.carried(i,e.c,t,a);e.mod&&r.bag(e,o)})}dispose(){this.drawn.dispose()}};function s1(e){let t=new ol,[n,r]=e?[W.wood.top,W.wood.right]:[W.orange.top,W.orange.right],i={x:Math.PI/2};t.add(`matte`,n,new mt(.13,.3,6,14),0,.33,0,i),t.add(`matte`,n,new M(.16,16,12),0,.52,.26);for(let n of[-.08,.08]){for(let e of[-.15,.15])t.add(`matte`,r,new mt(.04,.18,4,8),n,.13,e);t.add(`matte`,`#1b2233`,new M(.022,8,6),n*.8,.55,.4),e?t.add(`matte`,r,new mt(.045,.1,4,8),n*1.9,.52,.24):t.add(`matte`,r,new dn(.06,.13,8),n,.69,.24)}return t.add(`matte`,e?`#f0dfc6`:`#fff4e4`,new M(.08,12,8),0,.48,.38),t.add(`matte`,`#1b2233`,new M(.028,8,6),0,.51,.455),t.add(`matte`,r,new mt(.03,e?.16:.3,4,8),0,e?.47:.54,-.3,{x:-.5}),t.build()}var c1=class{group=new ic;models=new Map;update(){for(let[e,t]of this.models)(!H.people.includes(e)||ei(e))&&(y(t),this.models.delete(e));for(let e of H.people){if(e.kind!==`cat`&&e.kind!==`dog`||ei(e))continue;let t=this.models.get(e);t||(this.models.set(e,t=s1(e.kind===`dog`)),this.group.add(t));let n=e.path[0];n&&(t.rotation.y=Math.atan2(n.x-e.x,n.y-e.y)),t.position.set(e.x,n?Math.abs(Math.sin(e.step*1.6))*.09:0,e.y)}}dispose(){for(let e of this.models.values())y(e);this.group.removeFromParent()}},l1=[[-2.62,0],[-2.58,.07],[-2.2,.17],[-1.7,.31],[-1.2,.43],[-.7,.495],[0,.51],[1.2,.51],[1.6,.485],[1.95,.41],[2.2,.31],[2.38,.19],[2.46,.09],[2.48,0]],u1=.82;function d1(e,t,n,r=-9,i=9,a=40){let o=l1.filter(([e])=>e>=r&&e<=i).map(([e,t])=>new dl(t?t+n:0,e)),s=new ac(o,a,e*Math.PI,t*Math.PI);s.rotateZ(-Math.PI/2);let c=s.attributes.position;for(let e=0;e<c.count;e++){let t=Math.max(0,-.5-c.getX(e));c.setY(e,c.getY(e)+t*t*.075)}return s}function f1(e,t){let n=new ut(e.map(([e,t])=>new dl(e,t)));return new dc(n,{depth:t,bevelEnabled:!0,bevelSize:.035,bevelThickness:t*.7,bevelSegments:3})}var p1=[[.75,.3],[-.28,2.72],[-.62,2.72],[-.55,.3]],m1=[[.5,.3],[.32,2.72],[-.38,2.72],[-.5,.3]];function h1(e){e.scale(1,1,-1);for(let{array:t}of[e.attributes.position,e.attributes.normal])for(let e=0;e<t.length;e+=9)for(let n=0;n<3;n++)[t[e+3+n],t[e+6+n]]=[t[e+6+n],t[e+3+n]]}function g1(e,t,n){let r=[[.13,-.42],[.2,-.3],[.245,0],[.25,.22],[.225,.34],[.19,.36],[.18,.3]].map(([e,t])=>new dl(e,t)),i=new ac(r,24);i.rotateZ(-Math.PI/2),e.add(`gloss`,t,i,.42,.39999999999999997,n*1.32);let a=new P(.185,.185,.02,24);a.rotateZ(Math.PI/2),e.add(`matte`,`#20283a`,a,.7,.39999999999999997,n*1.32),e.add(`metal`,`#dfe4ec`,new M(.06,12,8),.72,.39999999999999997,n*1.32),e.box(`gloss`,`#cfd6e0`,.02,n*1.32-.04,.5,.08,.2,.52,.03)}var _1={x:1,y:.6199999999999999,z:1.12};function v1(e,t,n){let r=new P(.23,.13,1.1,22).rotateZ(-Math.PI/2);e.add(`gloss`,`#fbfaf6`,r,.34,_1.y,n*_1.z);let i=new P(.21,.24,.24,22).rotateZ(-Math.PI/2);e.add(`gloss`,t,i,.8,_1.y,n*_1.z)}function y1(){let e=new ol;for(let t of[-1,1])e.box(`gloss`,`#2b3040`,-.02,-.055,.03,.11,.5,t<0?-.5:0,.012);for(let t of[-.5,.42])e.box(`gloss`,`#ffd257`,-.022,-.056,.034,.112,.08,t,.012);return e.add(`metal`,`#dfe4ec`,new M(.075,14,10),.03,0,0),e.build()}var b1=Math.PI*2,x1={east:0,north:Math.PI/2,west:Math.PI,south:-Math.PI/2},S1=class{group=new ic;tilt=new ic;wheels;sea;blink=function(){let e=new ol;return e.add(`glow`,`#ff4a4a`,new M(.07,10,8),-.42,.87,-2.8),e.add(`glow`,`#3ee07f`,new M(.07,10,8),-.42,.87,2.8),e.add(`glow`,`#ffffff`,new M(.05,10,8),-2.64,1.18,0),e.build()}();props=[];spin=0;yaw=null;constructor(e){this.sea=sn(e);let t=be.look===`country`||this.sea;if(this.wheels=this.sea?function(e){let t=new ol;for(let n of[-1,1]){let r=new mt(.17,2.7,6,16).rotateZ(-Math.PI/2).scale(1,.8,1);t.add(`gloss`,e,r,.28,.1,n*.62),t.box(`gloss`,`#fbfaf6`,-1.1,n*.62-.05,2.7,.1,.04,.215,.015);for(let e of[-.55,1.05])t.add(`metal`,W.steel.top,new P(.03,.03,.5,8),e,.4,n*.48,{x:n*.6})}for(let e of[-.55,1.05])t.box(`metal`,W.steel.top,e-.03,-.62,.06,1.24,.05,.2);return t.build()}(W[e.c].top):function(){let e=new ol;for(let[t,n]of[[1.55,0],[-.35,.34],[-.35,-.34]]){e.add(`metal`,W.steel.top,new P(.035,.035,.36,8),t,.28,n);for(let r of[-.06,.06]){let i=new P(.12,.12,.07,18);i.rotateX(Math.PI/2),e.add(`matte`,`#22262f`,i,t,.12,n+r)}}return e.build()}(),this.tilt.add(function(e,t){let n=new ol,r=W[e].top,i=`#fbfaf6`;n.add(`gloss`,i,d1(0,2,0,-9,9,48),0,u1,0),n.add(`gloss`,r,d1(.18,.64,.008,-2.3,2.2),0,u1,0),n.add(`pane`,`#1b2940`,d1(-.84,.68,.01,1.95,2.2),0,u1,0);for(let e of[-1,1]){for(let t=0;t<11;t++){let r=new P(.052,.052,.02,12);r.scale(.85,1,1.25),r.rotateX(Math.PI/2),n.add(`lit`,`#2b3b58`,r,1.42-t*.255,.95,e*.496,{x:e*-.26})}let i=f1(t?m1:p1,.05);i.rotateX(Math.PI/2),e<0&&h1(i),n.add(`gloss`,`#cfd6e0`,i,0,.6199999999999999,0,{x:e*-.075});let a=f1([[-.3,0],[-.55,.42],[-.76,.42],[-.66,0]],.025);t?n.box(`gloss`,r,-.4,e*2.45-.28,.72,.56,.02,.85,.008):n.add(`gloss`,r,a,0,.84,e*2.74-.012,{x:e*.22}),(t?v1:g1)(n,r,e);let o=f1([[-1.72,.05],[-2.28,1.12],[-2.55,1.12],[-2.45,.05]],.035);o.rotateX(Math.PI/2),e<0&&h1(o),n.add(`gloss`,r,o,0,1.18,0,{x:e*-.06})}let a=f1([[-1.2,0],[-1.62,.36],[-2.18,1.4],[-2.62,1.4],[-2.4,0]],.07);n.add(`gloss`,r,a,0,1.24,-.035);for(let e of[-1,1]){n.box(`gloss`,i,-2.42,e*.095-.01,.36,.02,.25,2.02,.008);let t=new R(.075,.02,6,14,Math.PI);n.add(`gloss`,i,t,-2.24,2.27,e*.095)}return n.build()}(e.c,t),this.wheels,this.blink),t)for(let e of[-1,1]){let t=y1();t.position.set(_1.x,_1.y,e*_1.z),this.props.push(t),this.tilt.add(t)}this.group.add(this.tilt)}update(e,t,n){if(this.group.visible=e.phase!==`away`,!this.group.visible)return;this.group.position.set(e.x,e.z,e.y);let r=x1[e.heading],i=e.phase===`in`&&e.t<.3,a=this.yaw??r,o=((r-a+Math.PI)%b1+b1)%b1-Math.PI;this.yaw=i?r:a+o*Math.min(1,t*4.5),this.group.rotation.y=this.yaw;let s=e.side?e.phase===`out`?Math.min(.24,e.z*.12):Math.min(.1,e.z*.05):0;this.tilt.rotation.z+=(s-this.tilt.rotation.z)*Math.min(1,t*6);let c=e.phase===`parked`&&!e.closing?0:26;this.spin+=(c-this.spin)*Math.min(1,t*1.4);for(let e of this.props)e.rotation.x+=this.spin*t;this.wheels.visible=this.sea||e.z<1.6,this.sea&&!ll&&e.z===0&&(this.group.position.y=Math.sin(n*1.4+e.stand)*.035),this.blink.visible=n%1.2<.7}place(){return this.tilt.updateWorldMatrix(!0,!1),this.group.visible?this.tilt.matrixWorld:null}dispose(){y(this.group)}},C1=[`#ff7a5c`,`#ffd257`,`#54c98a`,`#5aa9ff`,`#ff8ad0`];function w1(e,t,n){let r=W.yellow.top;e.box(`matte`,r,t+.02,n+.02,.96,.54,.24,.07,.08),e.box(`matte`,W.yellow.left,t+.14,n+.04,.72,.5,.12,.27,.055),e.box(`matte`,r,t,n-.18,1,.22,.66,.07,.09);for(let i of[-.03,.83])e.box(`matte`,r,t+i,n-.08,.2,.66,.42,.07,.08);for(let r of[.06,.88])for(let i of[-.08,.46])e.box(`matte`,W.wood.right,t+r,n+i,.06,.06,.09,0,.015)}function T1(e,t,n){e.add(`metal`,W.steel.top,new P(.045,.045,.46,10),t,.23,n),e.add(`metal`,W.steel.top,new P(.22,.25,.03,24),t,.02,n),e.add(`gloss`,W.white.top,new P(.45,.43,.05,32),t,.48,n);for(let[r,i,a]of[[-.16,.1,W.magenta.top],[.17,-.1,W.trim.top]])e.add(`gloss`,W.white.top,new P(.1,.1,.015,16),t+r,.515,n+i),e.add(`gloss`,a,new P(.06,.045,.1,14),t+r,.57,n+i);yg(e,W.yellow.top,t+.02,.505,n+.02,.03,.1,`gloss`);for(let[r,i]of[[-.62,.3],[.3,.64]])e.add(`metal`,W.steel.top,new P(.03,.03,.3,8),t+r,.15,n+i),e.add(`metal`,W.steel.top,new P(.15,.17,.025,20),t+r,.015,n+i),e.add(`matte`,W.magenta.top,new P(.21,.2,.09,24),t+r,.33,n+i)}var E1=e=>e.within({x:0,y:N.kennel.y,turn:0},()=>function(e){let t=N.kennel.x;e.box(`matte`,W.wood.top,t+2.2,.55,1.3,1.15,.8,0,.03);for(let n=0;n<4;n++)e.box(`matte`,W.wood.left,t+2.19,.54,1.32,1.17,.02,.17+n*.18,.008);let n=new P(.01,.74,.5,4,1);n.rotateY(Math.PI/4).scale(1.24,1,1.08),e.add(`matte`,W.wood.left,n,t+2.85,1.02,1.125);for(let n of[-1,1])e.add(`matte`,n<0?W.red.top:W.red.left,new V(.98,.09,1.5),t+2.85+n*.4,1.06,1.13,{z:n*-.66});e.box(`matte`,W.red.right,t+2.78,.38,.14,1.5,.09,1.32,.03),e.box(`matte`,`#2a1c14`,t+2.62,1.69,.46,.03,.36,.02,.01),e.add(`matte`,`#2a1c14`,new P(.23,.23,.03,22),t+2.85,.38,1.705,{x:Math.PI/2}),e.box(`matte`,W.white.top,t+2.55,1.7,.6,.03,.14,.68,.015);for(let[n,r,i,a]of[[t+.75,1.1,W.blue.top,`#8fd0ff`],[t+1.35,1.1,W.red.top,`#8a5a35`]])e.add(`gloss`,i,new P(.19,.24,.13,24),n,.065,r),e.add(`matte`,a,new P(.155,.155,.02,24),n,.128,r);e.add(`gloss`,W.red.top,new M(.14,20,14),t+1.4,.14,4.8);let r=new R(.138,.018,8,26);e.add(`gloss`,W.white.top,r,t+1.4,.14,4.8,{x:.6,y:.5}),e.add(`matte`,`#fff4e4`,new mt(.04,.24,4,10),t+2.4,.06,3.4,{z:Math.PI/2,y:.5});for(let[n,r]of[[-.15,.03],[-.12,.13],[.15,-.03],[.12,-.13]])e.add(`matte`,`#fff4e4`,new M(.06,12,8),t+2.4+n,.06,3.4+r);for(let n of[t+.65,t+1.75])e.box(`matte`,W.white.top,n,2.7,.08,.08,.6,0,.02);for(let n=0;n<5;n++)e.box(`matte`,n%2?W.white.top:W.orange.top,t+.73+n*.204,2.71,.204,.06,.07,.34,.012)}(e));function e0(e,t,n){e.box(`matte`,W.steel.top,t-.04,n-.02,.42,.4,.05,0,.02),e.box(`matte`,W.white.top,t,n+.04,.34,.26,.98,.04,.08),e.box(`matte`,W.blue.top,t-.01,n+.03,.36,.28,.12,.92,.05),e.box(`matte`,W.dark.top,t+.03,n+.29,.28,.03,.4,.48,.02),e.box(`glow`,`#8fd0ff`,t+.05,n+.317,.24,.008,.34,.51,.003),e.box(`glow`,`#ffffff`,t+.08,n+.324,.18,.006,.05,.74,.002),e.box(`glow`,`#54e08c`,t+.08,n+.324,.1,.006,.07,.57,.002),e.box(`matte`,W.dark.top,t+.06,n+.3,.22,.05,.05,.34,.01),e.box(`matte`,`#ffffff`,t+.1,n+.33,.13,.08,.012,.36,.004)}var t0=`#e0b150`,n0=[`#ff6fae`,`#ffd257`,`#3fc1b8`,`#ff9a4d`,`#b48cf0`,`#ff6b5e`,`#6db3ff`];function r0(e,t,n,r,i,a){e.box(`gloss`,t,n-.09*a,i-.06*a,.18*a,.12*a,.2*a,r,.03*a),e.box(`metal`,t0,n-.04*a,i-.04*a,.08*a,.08*a,.09*a,r+.2*a,.01*a)}var i0=[{css:`#ff6b5e`,sign:`burger`},{css:`#ffc83c`,sign:`pizza`},{css:`#3fb878`,sign:`noodles`},{css:`#b48cf0`,sign:`cone`}];function a0(e,t,n,r){e.add(`metal`,W.steel.top,new P(.05,.05,.46,10),t,.23,n),e.add(`metal`,W.steel.top,new P(.2,.24,.03,20),t,.02,n),e.add(`gloss`,`#ffffff`,new P(.44,.42,.05,28),t,.48,n),e.add(`metal`,t0,new R(.43,.02,6,32).rotateX(Math.PI/2),t,.48,n);for(let i of[-1,1]){e.box(`matte`,r,t+i*.24-.13,n-.1,.26,.24,.025,.505,.01),e.add(`matte`,`#ffb14a`,new M(.07,12,8).scale(1.2,.7,1),t+i*.24,.55,n);let a=t+i*.7;e.box(`matte`,r,a-.19,n-.17,.38,.38,.06,.27,.03),e.box(`matte`,r,a+(i>0?.14:-.19),n-.17,.05,.38,.38,.32,.02),e.add(`metal`,W.steel.top,new P(.03,.03,.28,8),a,.14,n+.02)}}function o0(e,t,n,r){let i=`#b8455c`;e.box(`matte`,i,t-.52,n-.38,1.04,.76,.24,.07,.07),e.box(`matte`,`#c95a70`,t-.4,n-.32,.8,.64,.1,.28,.05),e.box(`matte`,i,t-.54,r?n+.3:n-.52,1.08,.22,.72,.07,.09);for(let r of[-.62,.44])e.box(`matte`,i,t+r,n-.38,.18,.76,.42,.07,.07);for(let r of[-.5,.42])for(let i of[-.32,.26])e.box(`metal`,t0,t+r,n+i,.07,.07,.09,0,.02)}function s0(e,t,n){e.add(`metal`,W.steel.top,new P(.05,.08,.86,12),t,.43,n),e.add(`metal`,W.steel.top,new P(.17,.2,.05,20),t,.03,n),e.add(`gloss`,`#1f8f8c`,new P(.13,.1,.5,18),t,.98,n+.05,{x:1.35}),e.add(`metal`,t0,new R(.125,.025,8,20),t,1.03,n+.3,{x:-.2}),e.box(`metal`,t0,t-.05,n-.12,.1,.1,.14,.72,.02)}var c0=[`#ff8a5c`,`#7fb6d8`,`#ffb199`,`#9fc7d6`,`#ff7a6a`,`#c9d6df`];function l0(e,t,n,r){let i=new M(.13,14,10).scale(1.7,.6,.8);e.add(`gloss`,t,i,n,.95,r),e.box(`gloss`,t,n+.18,r-.08,.1,.16,.04,.93,.015),e.add(`matte`,`#1b2233`,new M(.02,8,6),n-.14,.98,r+.07)}function u0(e,t,n){e.add(`metal`,W.steel.top,new P(.05,.05,.46,10),t,.23,n),e.add(`metal`,W.steel.top,new P(.24,.27,.03,24),t,.02,n),e.add(`matte`,W.blue.top,new P(.5,.52,.12,36),t,.43,n),e.add(`gloss`,W.white.top,new P(.46,.46,.05,36),t,.485,n);for(let r of[-1,1]){e.add(`gloss`,`#ffffff`,new P(.13,.11,.02,20),t+r*.26,.52,n+.02),e.add(`matte`,`#ff9a62`,new M(.06,12,8).scale(1.3,.6,.8),t+r*.26,.55,n+.02);let[i,a]=[t+r*.72,n+.02];e.box(`matte`,W.trim.top,i-.2,a-.2,.4,.4,.07,.27,.03),e.box(`matte`,W.trim.top,i+(r>0?.15:-.2),a-.2,.06,.4,.42,.32,.025),e.add(`metal`,W.steel.top,new P(.03,.03,.28,8),i,.14,a)}yg(e,`#ffd257`,t,.51,n-.2,.04,.12,`gloss`)}var d0=[`#ff7a8a`,`#ffb14a`,`#c38cf0`,`#54c98a`];function f0(e,t,n,r){let i={y:Math.PI/2};e.add(`gloss`,`#ffffff`,new R(.21,.065,10,28),t,n,r,i);for(let a=0;a<4;a++){let o=new R(.21,.068,10,8,.6).rotateZ(a*Math.PI/2-.3);e.add(`gloss`,`#ff5147`,o,t,n,r,i)}}var p0={checkin:function(e){let{staff:t,gear:n}=Y.rooms.checkin;hg(e,.35,.25,6.3,.52,.25),e.box(`matte`,W.blue.top,.18,.12,.5,.78,.86,0,.08),e.box(`matte`,`#1c2231`,.66,.26,.03,.5,.42,.27,.01),e.box(`glow`,`#ffc94a`,.36,.44,.14,.14,.08,.86,.03),gg(e,1.5,2.3,.86,.62,[`#ffd257`,`#ffffff`,`#ffffff`,`#54e08c`]),gg(e,4.1,2.3,.86,.62,[`#ffd257`,`#ffffff`,`#ff8a7a`,`#ffffff`]),t.forEach((t,n)=>{let[r,i]=xo(`checkin`,n);mg(e,r,i+.4,W.blue.top),e.box(`metal`,W.steel.top,r-.56,i+.98,.62,.4,.07,0,.02),e.box(`matte`,W.dark.top,r-.52,i+1.02,.54,.32,.02,.065,.008)});for(let t=0;t<Math.min(4,Math.ceil(n/2));t++)e0(e,6.42,1.95+t*.85);_g(e,.45,4.75,4.2,!1),_g(e,1.35,5.65,4.2,!1),cg(e,.42,7.12)},security:function(e){Y.rooms.security.staff.forEach((t,n)=>we(`scanner`,n)&&function(e,t){let[n,r]=So(xo(`security`,t)[1]),i=Y.rooms.security.gear>5,a=i?W.blue.top:W.orange.top;hg(e,n-1,r+.5,2.6,.45,.4),e.box(`matte`,W.white.top,n-.34,r+.42,.96,.61,.8,.02,.09),e.box(`matte`,a,n-.36,r+.4,1,.65,.14,.76,.05),e.box(`matte`,`#1c2231`,n+.61,r+.52,.03,.41,.3,.4,.01);for(let t=0;t<4;t++)e.box(`matte`,`#4a546b`,n+.635,r+.53+t*.1,.012,.08,.26,.44,.005);if(e.box(`glow`,`#8fd0ff`,n-.2,r+1.028,.42,.008,.2,.48,.003),e.box(`glow`,`#ff9a4a`,n-.08,r+1.034,.14,.006,.1,.52,.002),e.box(`matte`,W.grey.top,n+.86,r+.55,.46,.34,.07,.41,.025),e.box(`matte`,W.dark.top,n+.9,r+.6,.24,.2,.03,.47,.01),e.box(`matte`,W.red.top,n+1.18,r+.6,.09,.2,.07,.47,.03),i){for(let t of[Math.PI*.2,Math.PI*1.2]){let i=new P(.56,.56,1.5,20,1,!0,t,Math.PI*.6);e.add(`glass`,W.sky,i,n,.8,r-.08)}e.add(`matte`,W.white.top,new P(.62,.62,.05,32),n,.025,r-.08);let t=new R(.57,.05,10,36);t.rotateX(Math.PI/2),e.add(`matte`,a,t,n,1.55,r-.08)}else{for(let t of[-.64,.32])e.box(`matte`,W.white.top,n-.14,r+t,.28,.16,1.45,0,.05);e.box(`matte`,a,n-.17,r-.66,.34,1.16,.22,1.4,.06)}}(e,n)),gg(e,7.7,2.2,.86,.62,[`#ff8a7a`,`#ffffff`,`#ffd257`]),yg(e,W.steel.top,7.5,0,.55,.22,.5,`metal`);for(let[t,n,r]of[[-.07,0,`#7fc4ff`],[.07,.05,`#bfe6ff`],[.02,-.09,`#6fdca0`]])yg(e,r,7.5+t,.42,.55+n,.05,.24,`gloss`);_g(e,9,1.3,5.6,!0),_g(e,8.2,2.2,5,!0),cg(e,12.57,.47)},baggage:function(e){let{gear:t}=Y.rooms.baggage;hg(e,.45,10.45,.95,5.7,.35),function(e,t,n,r,i,a,o){e.box(`matte`,o,t,n,r,i,a,0,.06),e.box(`matte`,`#1c2231`,.48,10.61,.8899999999999999,.03,.8200000000000001,.33,.01);for(let t=0;t<7;t++)e.box(`matte`,`#39435a`,.49+t*.12,10.62+.01,.1,.02,a*.3,a*.62,.008)}(e,.36,10.2,1.13,.42,1.24,W.purple.top),e.box(`glow`,`#ffc94a`,.85,10.34,.15,.15,.09,1.24,.035);for(let t=0;t<6;t++)e.box(`matte`,t%2?W.yellow.top:W.dark.top,.45+t*.158,16.1,.158,.09,.2,.32,.01);for(let n=0;n<Math.min(3,Math.ceil(t/3));n++){let t=4.4+n*.85;e.box(`metal`,W.steel.top,t,10.42,.6,.86,.06,.14,.02),e.box(`matte`,W.orange.top,t,10.4,.6,.06,.62,.16,.025),e.box(`metal`,W.steel.top,t+.06,10.36,.48,.05,.05,.78,.02);for(let n of[.07,.47])for(let r of[10.52,11.1])e.box(`gloss`,`#22262f`,t+n,r,.06,.14,.14,0,.05)}},curb:function(e){(function(e){let{x:t,z:n,w:r,d:i,h:a}=t_;vg(e,W.trim.top,t+.08,n+.08,r-.16,i-.16,.12,0),vg(e,W.steel.top,t,n,r,i,a-.14,.12),vg(e,`#232a3a`,t+.08,n+.08,r-.16,i-.16,.05,a-.045),vg(e,W.steel.top,t+.44,n+.44,r-.88,i-.88,.14,a-.02),vg(e,W.white.top,t+.47,n+.47,r-.94,i-.94,.06,a+.11);let o=n+i/2;e.box(`metal`,W.steel.top,t+r/2-.04,o-.04,.08,.08,.8,a+.1,.03),e.box(`matte`,W.dark.top,t+r/2-.05,o-.5,.12,1,.42,1.08,.04),e.box(`glow`,`#ffd257`,t+r/2+.072,o-.36,.008,.26,.2,1.19,.003);for(let[n,i]of[[1.33,.36],[1.2,.26]])e.box(`glow`,`#ffffff`,t+r/2+.072,o-.02,.008,i,.06,n,.003)})(e),e.box(`matte`,W.trim.top,-.58,6.18,.56,.64,.92,0,.07),e.box(`matte`,W.yellow.top,-.68,6.08,.76,.84,.08,.92,.035),e.box(`matte`,W.dark.top,-.46,6.3,.2,.3,.05,1,.015),e.box(`glow`,`#8fd0ff`,-.43,6.33,.14,.24,.006,1.048,.002),e.box(`gloss`,W.red.top,-.2,6.5,.14,.24,.09,1,.03);for(let t=0;t<4;t++)e.box(`matte`,t%2?W.dark.top:W.yellow.top,-.02,6.24+t*.13,.012,.13,.14,.4,.004);for(let t=0;t<Y.rooms.curb.bays;t++)n_(e,so(t)-1)},lounge:function(e){let{x:t,w:n}=N.lounge;(function(e,t,n){e.box(`matte`,W.red.top,t,n,.74,.5,1.4,0,.06),e.box(`glow`,`#fff6df`,t+.06,.6950000000000001,.46,.014,.92,.38,.005);for(let n=0;n<4;n++){e.box(`matte`,W.dark.top,t+.06,.7,.46,.016,.02,.42+n*.22,.004);for(let r=0;r<4;r++)e.box(`matte`,C1[(r+n*2)%5],t+.085+r*.108,.7,.08,.02,.14,.45+n*.22,.008)}e.box(`matte`,W.dark.top,t+.56,.6950000000000001,.13,.014,.4,.72,.005),e.box(`glow`,`#54e08c`,t+.585,.7050000000000001,.08,.008,.05,1.02,.002),e.box(`matte`,W.dark.top,t+.1,.6950000000000001,.38,.014,.14,.14,.005)})(e,t+.25,.2),e.box(`matte`,W.wood.top,t+1.3,.2,1.8,.5,.5,0,.04);for(let n of[t+1.38,t+1.96,t+2.54])e.box(`matte`,W.wood.left,n,.69,.5,.025,.38,.06,.01),e.box(`metal`,W.steel.top,n+.2,.71,.1,.02,.025,.36,.008);e.box(`gloss`,W.white.top,t+1.25,.17,1.9,.57,.06,.5,.025),e.box(`matte`,W.dark.top,t+1.45,.28,.4,.34,.46,.56,.05),e.box(`metal`,W.steel.top,t+1.5,.6,.3,.04,.12,.84,.01),e.box(`glow`,`#ff8a4a`,t+1.6,.64,.08,.008,.04,.89,.003),e.add(`gloss`,`#5a3421`,new P(.08,.1,.16,16),t+1.65,.66,.66);for(let[n,r]of[[t+2.1,W.red.top],[t+2.3,W.blue.top],[t+2.5,W.green.top]])e.add(`gloss`,r,new P(.06,.05,.12,14),n,.62,.5);e.box(`matte`,W.white.top,t+2.68,.26,.4,.32,.26,.56,.03),e.box(`gloss`,`#27364f`,t+2.71,.58,.26,.014,.18,.6,.005),e.box(`matte`,W.white.top,t+3.42,.25,.36,.36,.78,0,.05),e.add(`glass`,`#4aa3ff`,new P(.15,.15,.4,20),t+3.6,.98,.43),e.add(`gloss`,`#8fcbff`,new P(.135,.135,.24,20),t+3.6,.9,.43);for(let t=0;t<ao();t++)w1(e,...io(t));let r=Ss(`bathrooms`);r<3&&function(e,t){e.box(`matte`,W.wood.top,t,5.35,1.5,.66,.07,.3,.03);for(let n of[t+.08,t+1.34])for(let t of[5.42,5.86])e.box(`matte`,W.wood.right,n,t,.07,.07,.3,0,.02);e.box(`matte`,W.magenta.top,t+.25,5.5,.26,.34,.025,.37,.006),e.box(`matte`,W.blue.top,t+.32,5.53,.26,.34,.025,.395,.006),e.add(`gloss`,W.white.top,new P(.06,.05,.11,14),t+1.05,.425,5.65)}(e,t+(r?n-1.6:n/2-.8)),cg(e,t+n-.48,.57),r<3&&cg(e,t+n-.48,6.42)},inspect:function(e){let t=N.inspect.x;Y.rooms.inspect.staff.forEach((t,n)=>{let[r,i]=xo(`inspect`,n);for(let t of[-.5,.44])for(let n of[.72,1.24])e.box(`metal`,W.steel.top,r+t,i+n,.06,.06,.46,0,.02);e.box(`metal`,W.steel.top,r-.5,i+.78,1,.46,.03,.14,.01),e.box(`gloss`,W.white.top,r-.6,i+.66,1.2,.68,.06,.46,.03),e.box(`matte`,W.red.top,r-.42,i+.86,.5,.36,.12,.52,.04),e.box(`matte`,W.red.left,r-.42,i+.8,.5,.06,.34,.56,.025),e.box(`matte`,`#fff4e4`,r-.38,i+.9,.2,.28,.06,.61,.025),e.box(`matte`,W.blue.top,r-.16,i+.9,.2,.14,.08,.61,.03),e.box(`matte`,W.yellow.top,r-.16,i+1.06,.2,.12,.07,.61,.03),yg(e,W.dark.top,r+.42,.52,i+.82,.08,.03),e.box(`metal`,W.steel.top,r+.4,i+.8,.035,.035,.42,.54,.012),e.box(`metal`,W.steel.top,r+.22,i+.8,.21,.035,.035,.93,.012),e.add(`matte`,W.dark.top,new P(.05,.12,.1,18),r+.22,.91,i+.82),e.add(`glow`,`#fff3c4`,new P(.1,.1,.01,18),r+.22,.857,i+.82)}),e.box(`metal`,W.steel.top,t+.4,.12,3.5,.36,.05,.42,.015),e.box(`metal`,W.steel.top,t+.4,.12,3.5,.36,.05,.86,.015);for(let n of[t+.4,t+2.12,t+3.84])e.box(`metal`,W.steel.top,n,.12,.06,.36,1.2,0,.02);let n=[W.orange.top,W.blue.top,W.green.top,W.magenta.top,W.yellow.top,W.purple.top];for(let r=0;r<11;r++){let i=r%2?.91:.47,a=.16+r%3*.05,o=t+.52+r*.3;r%4==3?yg(e,n[r%6],o+.1,i,.3,.09,a,`gloss`):e.box(`matte`,n[r%6],o,.18,.22,.24,a,i,.03)}cg(e,t+4.55,.45,.9)},cafe:function(e){let{x:t,w:n}=N.cafe;e.box(`matte`,W.wood.top,t+.4,.15,n-2.4,.42,.8,0,.04),e.box(`gloss`,W.white.top,t+.36,.12,n-2.32,.5,.05,.8,.02);for(let r=0;r<Math.floor((n-2.46)/.615);r++)e.box(`matte`,W.wood.left,t+.46+r*.615,.565,.56,.025,.62,.08,.01);gg(e,t+2.1,2.6,1.06,.56,[`#ff9ad5`,`#ffffff`,`#ffd257`]);for(let n=0;n<4;n++)for(let r=0;r<3-n%2;r++)e.add(`gloss`,n%2?W.magenta.top:W.white.top,new P(.075,.055,.12,14),t+.62+n*.22,.91+r*.1,.34);[`#c9812f`,`#ff8ad0`,`#7ad08f`,`#ffd257`,`#a9713f`].forEach((r,i)=>{yg(e,r,t+n-3.05+i*.2,.85,.32,.06,.24,`gloss`),yg(e,W.dark.top,t+n-3.05+i*.2,1.09,.32,.03,.06)}),Y.rooms.cafe.staff.forEach((t,n)=>{let[r,i]=xo(`cafe`,n);mg(e,r,i+.45,W.magenta.top),e.box(`metal`,W.steel.top,r+.24,i+.5,.4,.34,.34,.58,.05),e.box(`matte`,W.red.top,r+.22,i+.48,.44,.38,.07,.9,.03),e.box(`matte`,`#1c2231`,r+.28,i+.835,.32,.014,.16,.6,.004),e.add(`metal`,W.steel.top,new P(.02,.02,.12,8),r+.44,.74,i+.88,{x:Math.PI/2}),e.add(`gloss`,W.white.top,new P(.17,.15,.03,22),r-.44,.6,i+.7);let a=n%2?`#7a4a30`:`#ffb3d6`;e.add(`matte`,a,new P(.11,.11,.1,20),r-.44,.66,i+.7),e.add(`gloss`,W.red.top,new M(.03,10,8),r-.44,.73,i+.7);let o=new M(.155,20,10,0,Math.PI*2,0,Math.PI/2);e.add(`glass`,`#dff0ff`,o,r-.44,.62,i+.7)});for(let t of co())T1(e,t,4.4);cg(e,t+n-.48,.62)},kennel:E1,grill:e=>N.grill.w<15?function(e){let{x:t,w:n}=N.grill;i0.forEach(({css:n,sign:r},i)=>{let a=t+.55+i*2.75;e.box(`matte`,n,a,.12,2.55,.1,1.5,0,.03),e.box(`metal`,`#aeb8c6`,a+.08,.22,2.4,.5,.86,0,.04),e.box(`metal`,`#3b4252`,a+.2,.28,.8,.36,.06,.86,.02),e.box(`glow`,`#ff8a4a`,a+.26,.33,.68,.26,.012,.92,.004),yg(e,`#cfd6e2`,a+1.4,.86,.46,.15,.22,`metal`),yg(e,`#cfd6e2`,a+1.85,.86,.46,.12,.3,`metal`),e.box(`matte`,`#ffffff`,a-.02,.1,2.6,.75,.05,1.5,.02);for(let t=0;t<7;t++)e.add(`matte`,t%2?`#ffffff`:n,new V(2.6/7,.03,.46),a+(t+.5)*2.6/7,1.44,1,{x:.35});{let t=e,n=a+1.28;if(r===`burger`)t.add(`matte`,`#e2a052`,new M(.34,20,10,0,Math.PI*2,0,Math.PI/2),n,1.81,.45),t.add(`matte`,`#6cc47f`,new P(.37,.37,.05,20),n,1.79,.45),t.add(`matte`,`#8a4a2c`,new P(.34,.34,.1,20),n,1.72,.45),t.add(`matte`,`#e2a052`,new P(.34,.3,.12,20),n,1.61,.45);else if(r===`pizza`){t.add(`matte`,`#ffd98a`,new P(.4,.4,.07,28),n,1.9500000000000002,.45,{x:1.25}),t.add(`matte`,`#e2a052`,new R(.39,.05,8,28),n,1.9500000000000002,.45,{x:-.32});for(let e=0;e<6;e++)t.add(`matte`,`#e0523f`,new M(.065,10,8),n+Math.cos(e*1.05)*.22,1.96+Math.sin(e*1.05)*.21,.5)}else if(r===`noodles`){t.add(`gloss`,`#ffffff`,new P(.4,.2,.32,24),n,1.71,.45),t.add(`matte`,`#ffe0a0`,new M(.36,18,10).scale(1,.4,1),n,1.8800000000000001,.45);for(let e of[-.06,.08])t.add(`matte`,`#a8593a`,new P(.02,.02,.8,8),n+e,2.17,.45,{z:-.5})}else t.add(`matte`,`#e2a052`,new dn(.2,.5,18).rotateX(Math.PI),n,1.8,.45),t.add(`matte`,`#ffc2dc`,new M(.24,18,14),n,2.15,.45),t.add(`matte`,`#fff6e2`,new M(.18,18,14),n+.03,2.43,.45)}}),Y.rooms.grill.staff.forEach((t,n)=>{let[r,i]=xo(`grill`,n);mg(e,r,i+.45,i0[n%4].css)});for(let t=0;t<fo();t+=2){let[n,r]=To(t);a0(e,n,r,n0[t/2%7])}cg(e,t+n-.45,1.5,.9)}(e):function(e){let{x:t,w:n}=N.grill,r=t+2.9;e.box(`matte`,W.trim.top,r,.2,9.4,.6,.78,0,.05),e.box(`gloss`,`#e8f5fb`,r+.04,.24,9.32,.52,.12,.78,.04);for(let t=0;t<13;t++)l0(e,c0[t%6],r+.42+t*.71,.5);for(let t=0;t<19;t++){let n=t%2?`#ffffff`:W.blue.top;e.box(`matte`,n,r-.05+t*.5,.12,.5,.86,.05,1.62,.015),e.box(`matte`,n,r-.05+t*.5,.94,.5,.04,.18,1.48,.012)}let i=t+.7;e.box(`metal`,`#3b4252`,i,.18,1.8,.7,.84,0,.05),e.box(`glow`,`#ff7a3d`,i+.1,.26,1.6,.5,.02,.84,.005);for(let t=0;t<10;t++)e.box(`metal`,`#20262f`,i+.14+t*.16,.24,.04,.54,.03,.86,.008);for(let t=0;t<4;t++){let n=new M(.1,12,8).scale(1.5,.45,.8);e.add(`matte`,`#e08a4a`,n,i+.3+t*.4,.92,.5)}e.box(`metal`,W.steel.top,i+.1,.08,1.6,.62,.3,1.55,.05),gg(e,t+12.7,2.2,1,.6,[`#8fe3ff`,`#ffffff`,`#ffd257`]),Y.rooms.grill.staff.forEach((t,n)=>{let[r,i]=xo(`grill`,n);mg(e,r,i+.45,W.trim.top);let a=new M(.16,18,9,0,Math.PI*2,0,Math.PI/2);e.add(`metal`,W.steel.top,a,r-.4,.58,i+.72)});for(let t=0;t<fo();t+=2)u0(e,...To(t));(function(e,t,n,r,i){e.box(`matte`,W.trim.top,t,n,r,i,.42,0,.05),e.box(`matte`,`#f3e2b8`,t+.08,2.2800000000000002,.9400000000000001,4.04,.1,.4,.02);for(let n=0;n<7;n++){let r=2.6+n*3.4000000000000004/6,i=.2+n*7%4*.08,a=new P(.03,.05,i,7);e.add(`matte`,d0[n%4],a,t+.3+n%3*.2,.5+i/2,r,{z:.15}),e.add(`matte`,d0[n%4],new M(.08,10,8),t+.27+n%3*.2,.5+i,r)}for(let n=0;n<9;n++){let r=new M(.09,12,8).scale(.6,.8,1.6);e.add(`gloss`,c0[n%6],r,t+.25+n%3*.25,.72+n*5%4*.13,2.6+n*.4)}e.box(`glass`,`#4ac4ee`,t+.05,2.25,1,4.1000000000000005,.86,.42,.03),e.box(`matte`,W.trim.top,t,n,r,i,.08,1.28,.03)})(e,t+n-1.5,2.2,1.1,4.2),cg(e,t+n-.6,.7,1.1),cg(e,t+.5,2.5,1)}(e),cruise:function(e){let{x:t,y:n,w:r,d:i}=N.cruise,a=n+i/2;Y.rooms.cruise.staff.forEach((t,n)=>{let[r,i]=xo(`cruise`,n);e.within({x:r-.35,y:i,turn:-1},()=>mg(e,0,0,W.blue.top,Y.rooms.cruise.gear>=3));for(let t of[-.72,.6])e.box(`matte`,W.trim.top,r-2.25,i+t,.26,.13,1.55,0,.04);e.box(`matte`,W.trim.top,r-2.28,i-.75,.32,1.51,.2,1.5,.06),e.box(`glow`,`#54e08c`,r-1.95,i-.2,.012,.4,.07,1.57,.004)});for(let r=0;r<6;r++){let i=n+1.95+r*1.32;e.add(`metal`,`#e8bd4e`,new P(.03,.03,.62,10),t+5.75,.31,i),e.add(`metal`,`#e8bd4e`,new M(.055,12,8),t+5.75,.65,i),r<5&&e.box(`matte`,W.blue.top,t+5.73,i,.04,1.32,.04,.5,.015)}for(let n of[-.95,.95])e.box(`matte`,W.white.top,t+.16,a+n-.07,.14,.14,1.3,0,.03),f0(e,t+.36,.86,a+n);for(let[r,a,o]of[[0,0,W.wood.top],[.1,.42,W.red.top],[.16,.76,W.yellow.top]])e.box(`matte`,o,t+.4+r,n+i-1.2+r,1-r*2,.66-r,.4-r*.6,a,.05),e.box(`metal`,`#e8bd4e`,t+.85,n+i-.56,.1,.03,.1,a+.16,.01);e.box(`matte`,W.wood.top,t+r-1.2,n+.25,.7,.4,.7,0,.05);let[o,s]=[t+r-.85,1.12];e.add(`matte`,W.wood.right,new R(.32,.04,10,28),o,s,n+.5);for(let t=0;t<4;t++)e.add(`matte`,W.wood.right,new P(.022,.022,.9,8),o,s,n+.5,{z:t*Math.PI/4});cg(e,t+.5,n+.7,1.2),cg(e,t+r-.5,n+i-.6,1.2)},deck:function(e){let{x:t,y:n,w:r,d:i}=N.deck;for(let r=0;r<5;r++)s0(e,t+1.3+r*1.9,n+i-.35);for(let r of[t+3.2,t+6]){e.box(`matte`,W.wood.top,r,n+3.2,2,.5,.08,.28,.03);for(let t of[.15,1.7])e.box(`metal`,W.trim.top,r+t,n+3.26,.12,.38,.28,0,.02)}let[a,o]=[t+6.4,n+1.5];e.box(`gloss`,`#ffffff`,a-.8,o-.6,1.6,1.2,.5,0,.06),e.box(`metal`,t0,a-.3,o+.6,.6,.02,.18,.16,.008),e.add(`metal`,W.steel.top,new P(.03,.03,.5,8),a,.72,o);let s=new mt(.15,.9,6,16).rotateZ(Math.PI/2);e.add(`gloss`,`#ffffff`,s,a,1.02,o),e.box(`gloss`,`#1f9d9a`,a-.14,o-.75,.3,1.5,.05,.98,.02),e.box(`gloss`,`#1f9d9a`,a-.62,o-.3,.17,.6,.04,1.06,.015),e.box(`gloss`,`#1f9d9a`,a-.64,o-.02,.2,.04,.34,1.06,.015),cg(e,t+.55,n+.7,1.1),cg(e,t+r-.55,n+.7,1.1)},dutyfree:function(e){let{x:t,w:n}=N.dutyfree,r=Math.min(4,Math.floor(Y.rooms.dutyfree.gear/2));e.box(`matte`,W.trim.top,t+.35,.15,n-.7,.55,1.62,0,.04);for(let r=0;r<3;r++){let i=.32+r*.42;e.box(`glow`,`#fff1cf`,t+.45,.695,n-.9,.012,.32,i,.004),e.box(`gloss`,`#ffffff`,t+.4,.62,n-.8,.26,.035,i-.03,.01);for(let a=0;a<20;a++){let o=t+.62+a*((n-1.24)/19);(a+r)%3?r0(e,n0[(a*2+r)%7],o,i,.76,1):e.box(`matte`,n0[(a+r)%7],o-.1,.68,.2,.16,.24,i,.02)}}e.box(`metal`,t0,t+.3,.1,n-.6,.65,.09,1.6,.03);for(let n=0;n<3;n++){let i=t+1.9+n*2.2;e.box(`gloss`,`#ffffff`,i,3.2,1.5,1.5,.5,0,.08),e.box(`metal`,t0,i-.03,3.17,1.56,1.56,.05,.46,.02);for(let t=0;t<5+r;t++){let[r,a]=[i+.28+t%3*.47,3.46+Math.floor(t/3)*.47],o=n0[(n*3+t)%7];n===1?(e.box(`matte`,`#6b3f28`,r-.2,a-.1,.4,.14,.42,.5,.02),e.box(`gloss`,o,r-.21,a-.11,.42,.16,.24,.5,.02)):n?e.add(`gloss`,o,new P(.09,.1,.44,14),r,.72,a):r0(e,o,r,.51,a,1.7)}}e.add(`matte`,`#fff`,new P(.5,.56,.22,28),t+n-.95,.11,4),r0(e,`#ff8fc4`,t+n-.95,.22,4,4.6),e.box(`matte`,W.magenta.top,t+.35,3.1,.75,1.7,.6,0,.06),e.box(`gloss`,W.white.top,t+.3,3.05,.85,1.8,.06,.6,.02),e.box(`matte`,W.dark.top,t+.5,3.6,.1,.42,.3,.68,.02)},passport:function(e){let{x:t,y:n,d:r}=N.passport;Y.rooms.passport.staff.forEach((t,n)=>{let[r,i]=xo(`passport`,n);e.box(`matte`,`#2c3c60`,r-.66,i-.88,1.32,.44,.54,0,.06),e.box(`metal`,t0,r-.7,i-.92,1.4,.52,.05,.54,.02),e.box(`glass`,`#bfe0f5`,r-.66,i-.9,.72,.03,.62,.6,.01),e.box(`matte`,W.dark.top,r+.14,i-.62,.38,.05,.28,.62,.02),e.add(`matte`,`#b8455c`,new P(.05,.07,.12,12),r-.42,.65,i-.6),e.box(`glow`,`#54e08c`,r-.1,i-.925,.2,.012,.07,.42,.004)});let i=n+r;for(let n of[t-3,t-2.05,t-1.1,t-.16])e.box(`gloss`,`#ffffff`,n,i-.45,.16,.9,.66,0,.05),e.box(`metal`,t0,n-.01,i-.46,.18,.92,.05,.64,.02),e.box(`glow`,`#54e08c`,n+.03,i-.3,.1,.3,.012,.69,.004);for(let n of[t-2.84,t-1.89,t-.94])e.box(`glass`,`#9fd8ff`,n,i-.02,.26,.03,.44,.12,.01),e.box(`glass`,`#9fd8ff`,n+.53,i-.02,.26,.03,.44,.12,.01);_g(e,t+.6,n+2.55,5.2,!1)},transfer:function(e){let{x:t,w:n}=N.transfer,r=[`#ffd257`,`#ffffff`,`#54e08c`,`#ffffff`,`#ff8a7a`];gg(e,t+.9,3.2,.82,.86,r),gg(e,t+n/2-1.6,3.2,.82,.86,[...r].reverse()),gg(e,t+n-4.1,3.2,.82,.86,r),Y.rooms.transfer.staff.forEach((t,n)=>{let[r,i]=xo(`transfer`,n);mg(e,r,i+.45,W.blue.top,Y.rooms.transfer.staff.length>2)}),_g(e,t+.8,4.6,n-2,!1),_g(e,t+1.8,5.4,n-2.4,!1),e.box(`matte`,W.wood.top,t+n-.95,2.3,.7,.9,.3,0,.04);for(let[r,i]of[`#6db3ff`,`#ff9a4d`,`#b48cf0`].entries())e.box(`matte`,i,t+n-.9+r*.05,2.36,.55,.74,.1,.3+r*.09,.045);cg(e,t+.42,.6,1.1),cg(e,t+n-.42,.6,1.1)},viplounge:function(e){let{x:t,y:n,w:r,d:i}=N.viplounge;for(let t=0;t<10;t++){let[n,r]=ee(`viplounge`,t);o0(e,n,r,t>=5)}for(let r=0;r<4;r++){let[i,a]=[t+2.4+r*1.8,n+3.15];e.add(`metal`,t0,new P(.03,.12,.3,14),i,.15,a),e.add(`gloss`,`#2b3247`,new P(.34,.34,.04,28),i,.32,a),e.add(`glass`,`#fff0c4`,new P(.05,.03,.16,12),i+.1,.42,a)}let a=t+3.3,o=r-4;e.box(`matte`,`#2c3c60`,a,n+.35,o,.55,.64,0,.06);for(let t=0;t<7;t++)e.box(`metal`,t0,a+.3+t*.88,n+.895,.05,.02,.5,.06,.008);e.box(`metal`,t0,a-.05,n+.3,o+.1,.66,.06,.64,.03);for(let t=0;t<10;t++){let r=a+.35+t*.58;e.add(`gloss`,n0[t*3%7],new P(.06,.07,.24,12),r,.82,n+.52),e.add(`gloss`,n0[t*3%7],new P(.022,.03,.13,10),r,1,n+.52)}for(let a of[t+.55,t+r-.55])e.add(`metal`,t0,new P(.03,.03,1.5,10),a,.75,n+i-.6),e.add(`metal`,t0,new P(.18,.2,.04,20),a,.02,n+i-.6),e.add(`glow`,`#ffe3a4`,new P(.16,.26,.3,20,1,!0),a,1.55,n+i-.6);_g(e,t+.35,n+1.1,1.4,!1),cg(e,t+r-.5,n+.55,1.2)}};function m0(e,t){Y.rooms[t].built?z(t)?bg(e,t):p0[t](e):t!==`curb`&&function(e,t){let{x:n,y:r,w:i,d:a}=N[t];lg(e,n+1.1,r+1.1),lg(e,n+i-1.1,r+a-1.3);let o=n+i-1.75;e.box(`matte`,W.wood.top,o,r+.85,.86,.76,.56,.06,.02);for(let t of[.08,.3,.52])e.box(`matte`,W.wood.left,o-.02,r+.83,.9,.8,.08,t,.012);for(let t of[.86,1.4])e.box(`matte`,W.wood.right,o,r+t,.86,.14,.07,0,.01);let s=n+i/2-.9,c=r+a/2+.9;for(let t=0;t<6;t++)e.box(`matte`,t%2?W.white.top:W.orange.top,s+t*.3,c,.3,.07,.2,.42,.012);for(let t of[.15,1.55])e.box(`matte`,W.dark.top,s+t,c+.01,.07,.05,.62,0,.012),e.box(`matte`,W.dark.top,s+t-.05,c-.2,.17,.46,.05,0,.015)}(e,t)}var h0=e=>e,g0=e({model:()=>_0}),_0=h0({parts:()=>({barrel:X(1,e=>{e.add(`gloss`,`#343c52`,new ac([[0,-.42],[.2,-.4],[.34,-.26],[.36,0],[.33,.7],[.31,1.15],[.36,1.2],[.36,1.32],[.27,1.34],[.25,1.1]].map(([e,t])=>new dl(e,t)),32).rotateZ(-Math.PI/2));for(let t of[.05,.62]){let n=new R(t?.355:.36,.03,8,32).rotateY(Math.PI/2);e.add(`gloss`,`#ffc833`,n,t,0,0)}e.add(`gloss`,`#e5484d`,new R(.33,.055,10,32).rotateY(Math.PI/2),1.3,0,0),e.add(`gloss`,`#11131c`,new P(.25,.25,.02,24).rotateZ(Math.PI/2),1.12,0,0),e.add(`gloss`,`#ffc833`,G(.09),-.48,0,0)},`gloss`),carriage:X(1,e=>{for(let t of[-.42,.32])e.box(`matte`,`#b0713f`,-.6,t,1.15,.1,.3,.22,.03),e.box(`matte`,`#8a5a35`,-.2,t-.01,.42,.12,.34,.42,.04);e.box(`matte`,`#8a5a35`,-.55,-.34,.16,.68,.12,.26,.02);for(let t of[-.38,.36])for(let n of[-.5,.5]){let r=new R(.21,.055,10,24);e.add(`matte`,`#2b3247`,r,t,.26,n),e.add(`matte`,`#ffc833`,new P(.06,.06,.13,14).rotateX(Math.PI/2),t,.26,n);for(let r of[0,Math.PI/3,-Math.PI/3])e.add(`matte`,`#b0713f`,new P(.022,.022,.4,6),t,.26,n,{z:r})}})}),scene(e){let{shots:t,fired:n}=pe.now,r=H.clock-n;if(pe.saved.level||t.length||r<3){let t=Math.max(0,.25-r)*1.2,{x:n,y:i}=Ei;e.put(`carriage`,K(n-t*.5,0,i)),e.put(`barrel`,K(n-.15-t,.82,i,{tip:.5}))}for(let n of t){let{x:t,y:r,z:i}=nc(n);e.bag(n.c,K(t,i,r,{lean:n.t*9,turn:n.t*4}))}}}),v0=e({model:()=>rv,putTrain:()=>nv,trainParts:()=>tv}),y0=`#ffc233`,b0=`#ee9d1f`,x0=`#aab3c2`,S0=.17,C0=.115;function w0(e){e.box(`gloss`,`#39435a`,-.33,-.56,.66,1.12,.14,.13,.04),e.box(`gloss`,y0,-.35,.1,.7,.48,.36,.25,.11),e.box(`gloss`,b0,-.2,.16,.4,.34,.05,.59,.024),e.box(`gloss`,hl,-.18,.56,.36,.04,.15,.34,.02);for(let t of[.37,.42,.47])e.box(`gloss`,x0,-.16,.592,.32,.015,.018,t,.005);e.box(`gloss`,`#2b3247`,-.37,.56,.74,.11,.13,.13,.045);for(let t of[-.29,-.1,.09])e.box(`gloss`,y0,t,.655,.1,.02,.08,.155,.008);for(let t of[-.255,.255])e.add(`gloss`,`#e9edf3`,new P(.075,.075,.05,18),t,.47,.575,{x:Math.PI/2});e.box(`gloss`,y0,-.35,-.58,.7,.24,.3,.25,.08),e.box(`gloss`,y0,-.21,-.42,.42,.34,.2,.25,.04),e.box(`gloss`,`#3b465e`,-.2,-.4,.4,.36,.09,.42,.04),e.box(`gloss`,`#3b465e`,-.2,-.47,.4,.1,.4,.46,.045);for(let t of[-.37,.25])e.box(`gloss`,`#2b3247`,t,-.32,.12,.42,.05,.2,.02);for(let t of[-.31,.31])for(let n of[-.37,.37])e.add(`gloss`,b0,new R(.20500000000000002,.036,8,18,Math.PI).rotateY(Math.PI/2),t,S0,n);e.add(`gloss`,`#59637a`,hc(.022,.78),-.27,.86,-.5),e.add(`gloss`,`#2b3247`,new P(.085,.1,.05,18),-.27,1.27,-.5),e.add(`gloss`,`#8e98aa`,hc(.034,.24),.27,.66,-.5),e.add(`gloss`,`#4c566b`,new P(.052,.04,.05,12),.27,.8,-.5),e.add(`gloss`,`#59637a`,hc(.022,.3),0,.68,.17,{x:-.62}),e.box(`gloss`,`#59637a`,-.05,-.68,.1,.14,.05,.17,.015)}function T0(e){e.box(`matte`,`#59637a`,-.3,-.42,.6,.84,.07,.15,.02),e.box(`matte`,`#c8cfda`,-.38,-.49,.76,.98,.07,.22,.03);for(let t of[-.385,.345])e.box(`matte`,`#ef8435`,t,-.49,.04,.98,.07,.26,.015);for(let t of[-.5,.455]){for(let n of[-.37,.32])e.box(`matte`,`#ef8435`,n,t,.05,.045,.46,.24,.018);e.box(`matte`,`#ef8435`,-.37,t,.74,.045,.06,.65,.022),e.box(`matte`,`#d56f25`,-.35,t+.01,.7,.025,.045,.46,.01)}for(let t of[-.3,.24])e.box(`matte`,`#e5484d`,t,-.505,.06,.02,.045,.235,.008)}function E0(e){let t={z:Math.PI/2};e.add(`gloss`,`#22262f`,new P(1,1,.62,24),0,0,0,t),e.add(`gloss`,`#d7dce5`,new P(.6,.6,.66,20),0,0,0,t);for(let t of[0,Math.PI/3,-Math.PI/3])e.add(`gloss`,`#6d7890`,new V(.7,.16,1.08),0,0,0,{x:t})}function ev(e,t,n){let r=n&&!ll?1:0;return K(e.x,Math.abs(Math.sin(t*3.1))*.014*r,e.y,{turn:e.turn,lean:Math.sin(t*2.3)*.012*r,tip:Math.sin(t*1.7)*.014*r})}var tv=e=>({body:X(e,w0,`gloss`),steer:X(e,e=>{e.add(`gloss`,hl,new R(.125,.021,8,24));for(let t of[0,Math.PI/2])e.add(`gloss`,`#59637a`,new V(.24,.026,.014),0,0,0,{z:t})},`gloss`),cart:X(4*e,T0),bar:X(4*e,e=>e.box(`gloss`,`#59637a`,-.03,-.24,.06,.48,.045,.17,.015),`gloss`),wheel:X(20*e,E0,`gloss`),lamp:new _i(G(.07,1,1.25,1),e,bc),glow:new _i(G(.062,1,1,.5),2*e,bc)});function nv(e,t,n,r){let i=n.speed>.2,a=(t,r,i,a,o=0)=>{for(let s of[-i,i])e.put(`wheel`,q(t,s,r,a,{turn:o,lean:n.at/r,size:[.2,r,r]}))},o=ev(t.tug,n.at,i),s=Math.atan2(Math.sin(t.ahead-t.tug.turn),Math.cos(t.ahead-t.tug.turn));e.put(`body`,o),e.put(`steer`,q(o,0,.83,.07,{lean:-.95,tip:-s*1.6})),a(o,S0,.31,-.37),a(o,S0,.31,.37,s*.8);let c=n.driver&&(ll||H.effects.time%.7<.4);e.put(`lamp`,q(o,-.27,1.34,-.5),c?`#ffb020`:`#a8650c`);for(let t of[-.255,.255])e.put(`glow`,q(o,t,.47,.6),n.driver?`#fff6d8`:`#cfd3d8`);let l=t.carts.map((e,t)=>ev(e,n.at-1.3*(t+1),i));l.forEach((n,r)=>{let i=t.bars[r];e.put(`cart`,n),e.put(`bar`,K(i.x,0,i.y,{turn:i.turn}));for(let e of[-.33,.33])a(n,C0,.31,e)});for(let i of n.cargo){let a=n.hops.find(e=>e.item===i&&e.t>=0),o=n.hops.some(e=>e.item===i&&e.on&&e.t<0),s=i.bag?.c??i.claim.c,c=m(t,i.slot,r);if(a){let t=xl(a,c);t&&e.bag(s,K(t.x,t.z,t.y,{turn:c.turn+t.spin,lean:t.spin}))}else if(o){let t=n.hops.find(e=>e.item===i);e.bag(s,K(t.spot.x,t.spot.z,t.spot.y))}else{let t=l[Math.min(l.length-1,Math.floor(i.slot/r))].elements[13];e.bag(s,K(c.x,c.z+t,c.y,{turn:c.turn}))}}}var rv=h0({parts:()=>({...tv(1),dash:X(400,e=>e.add(`matte`,`#ffffff`,new V(.09,.004,.46)))}),scene(e){if(ot.saved.level){for(let t of di())e.put(`dash`,K(t.x,.004,t.y,{turn:t.turn,size:[1,1,t.long]}),W.paint);nv(e,fn(ot),ot.now,ot.knob.each)}}}),iv=e({model:()=>bv}),av=1.4,ov=1.2,sv=`#f3f8fc`,cv=`#cfe3f2`,lv=`#2b7de0`,uv=`#1665d8`,dv=`#b9c4d2`;function fv(e){e.box(`matte`,sv,0,0,fs,av,.02,0,.004);for(let t=0;t<8;t++)for(let n=t%2;n<7;n+=2)e.box(`matte`,cv,.04+t*.2,n*.2,.2,.2,.006,.02,.002);e.box(`matte`,sv,0,0,.07,av,ov,0,.02),e.box(`matte`,sv,0,0,fs,.07,ov,0,.02),e.box(`matte`,lv,.005,.02,.075,1.3699999999999999,.07,.5,.01),e.box(`matte`,lv,.02,.005,fs-.03,.075,.07,.5,.01),e.box(`matte`,lv,-.015,-.015,.1,1.43,.05,ov,.015),e.box(`matte`,lv,-.015,-.015,fs+.03,.1,.05,ov,.015),e.box(`matte`,sv,fs-.05,.75,.06,.6499999999999999,.3,0,.02),e.box(`matte`,lv,fs-.055,.74,.07,.6699999999999999,.04,.3,.015),e.box(`matte`,lv,.07,1.3499999999999999,fs-.12,.05,.008,.02,.002),e.box(`matte`,`#8d9db0`,.07,.76,.24,.58,.36,.08,.03)}function pv(e){e.box(`gloss`,`#ffffff`,.07,.72,.31,.66,.06,.44,.02);for(let t of[.89,1.21])e.add(`gloss`,`#a9d5f2`,new P(.095,.08,.012,20),.245,.502,t),e.add(`gloss`,dv,new mt(.014,.1,4,8),.12,.55,t),e.add(`gloss`,dv,new mt(.012,.08,4,8),.155,.605,t,{z:1.57});e.add(`gloss`,`#ff8ad0`,new P(.025,.028,.08,10),.13,.54,1.05),e.box(`gloss`,`#8fa3b8`,.068,.76,.025,.6,.42,.68,.01),e.box(`gloss`,`#c4e4f7`,.08,.79,.02,.54,.36,.71,.005);for(let[t,n]of[[.95,.07],[1.06,.03]])e.box(`gloss`,`#ffffff`,.092,t,.012,n,.36,.71,.002)}function mv(e){let t=ts-xt;for(let n of[0,s-.04])e.box(`matte`,`#8cc0ee`,n,.06,.04,t-.06,.92,.14,.012),e.box(`matte`,dv,n,t-.05,.045,.05,1.1,0,.012);e.box(`matte`,dv,0,t-.055,s,.055,.06,1.06,.015),e.box(`matte`,`#ffffff`,s-.12,.34,.08,.12,.12,.5,.03)}function hv(e){let t=s/2;e.box(`gloss`,`#ffffff`,t-.15,.08,.3,.14,.34,.32,.03),e.add(`gloss`,`#ffffff`,new P(.15,.1,.32,20),t,.16,.36),e.add(`gloss`,`#ffffff`,new R(.115,.035,8,22),t,.33,.36,{x:1.57}),e.add(`gloss`,`#7cc4ee`,new P(.1,.1,.01,18),t,.325,.36),e.box(`gloss`,dv,t-.03,.12,.06,.05,.02,.66,.008)}function gv(e){let t=s-.1;e.box(`matte`,lv,0,-.018,t,.036,.88,.16,.014),e.box(`matte`,`#4f97ec`,.06,.012,t-.12,.012,.7,.25,.005),e.add(`matte`,`#ffffff`,G(.028),t-.07,.6,.035)}function _v(e){e.box(`glow`,`#ffffff`,-.62,-.03,1.24,.05,.66,0,.02),e.box(`glow`,uv,-.585,-.02,1.17,.055,.59,.035,.015),[.25,-.25,.25,-.25].forEach((t,n)=>((t,n)=>e.add(`glow`,`#ffffff`,new mt(.044,.35,4,10),t,.33,.045,{z:n}))(-.41+n*.1,t));let t=new R(.175,.046,8,26,Math.PI*1.45).rotateZ(Math.PI*.275);e.add(`glow`,`#ffffff`,t,.26,.33,.045)}function vv(e){for(let t of[-1,1]){let n={x:t*-.24},r=(r,i,a,o,s)=>e.add(`matte`,r,new mt(.03,i-.06,3,8).rotateZ(1.57).scale(1,a/.06,.5),0,o,t*(.115-(o-.05)*.235+s),n);r(`#ffcb2e`,.27,.46,.25,0),r(`#2a2d3a`,.05,.16,.29,.012),r(`#2a2d3a`,.05,.04,.15,.012)}}var yv=[0,1,2,3].map(e=>({stall:e})),bv=h0({parts:()=>({block:X(2,fv),sinks:X(2,pv,`gloss`),stall:X(4,mv),toilet:X(4,hv,`gloss`),door:X(4,gv),lamp:X(4,e=>e.add(`glow`,`#ffffff`,new mt(.07,.14,5,14).rotateZ(Math.PI/2)),`glow`),sign:X(2,_v,`glow`),posts:X(2,e=>{for(let t of[-.45,.45])e.box(`matte`,`#8d9db0`,t-.03,-.03,.06,.05,.14)}),wet:X(1,vv),spare:X(2,e=>cg(e,0,0,.8)),shoes:X(4,e=>{for(let t of[-.1,.1])e.add(`matte`,`#39435a`,new P(.07,.08,.1,12),t,.12,0),e.add(`matte`,`#1f2433`,G(.085,.85,.6,1.35),t,.06,.05)})}),instead(e,t){t.put(`shoes`,K(e.x,0,e.y))},scene(e){let{level:t}=Ta.saved;if(t){e.put(`wet`,K(_e(),0,7.12,{turn:.35}));for(let n=0;n<=ct(t-1);n++){let t=K(ht(n),0,xt);e.put(`block`,t),e.put(`sinks`,t),e.put(`posts`,q(t,fs/2,ov,.035)),e.put(`sign`,q(t,fs/2,1.3199999999999998,.035))}t%2&&e.put(`spare`,K(en(t)[0],.02,xt+.35)),yv.slice(0,t).forEach(t=>{let{stall:n}=t,r=K(oe(n),0,xt);e.put(`stall`,r),e.put(`toilet`,r);let i=e.turn(t,te(n)?0:1.32);e.put(`door`,q(r,.05,0,ts-xt-.03,{turn:i})),e.put(`lamp`,q(r,s/2,1.17,ts-xt-.03),D(n)?`#ff4a3d`:`#2fdc78`)})}}}),xv=e({model:()=>Tv}),Sv=`#7a4f35`,Cv=`#55351f`,wv=`#c99c75`,Tv=h0({parts:()=>({body:X(1,e=>{e.add(`matte`,Sv,G(.46,1,1.12,.92),0,.82,0),e.add(`matte`,wv,G(.34,.95,1.1,.6),0,.76,.26),e.add(`matte`,Cv,G(.1),0,.5,-.42),e.add(`matte`,`#e5484d`,uc(.1,.34,4),0,.98,.46,{x:-.22,z:Math.PI}),e.add(`matte`,`#b8323a`,G(.055),0,1.16,.42)}),head:X(1,e=>{e.add(`matte`,Sv,G(.34,1.05,.95,.95),0,.22,.04);for(let t of[-.25,.25])e.add(`matte`,Cv,G(.12,1,1,.6),t,.48,0),e.add(`matte`,wv,G(.07,1,1,.6),t,.48,.05);e.add(`matte`,wv,G(.17,1.05,.8,.9),0,.12,.33),e.add(`matte`,hl,G(.06,1.3,.9,.8),0,.19,.47),ec(e,.3,.33,.04,.13)}),leg:X(2,e=>{e.add(`matte`,Cv,_l(.15,.24),0,0,0),e.add(`matte`,Cv,G(.17,1,.55,1.3),0,-.33,.07)}),arm:X(2,e=>{e.add(`matte`,Cv,_l(.13,.34),0,0,0),e.add(`matte`,Cv,G(.15),0,-.42,.03);for(let t of[-.07,0,.07])e.add(`matte`,`#fff4e4`,uc(.022,.09,6),t,-.52,.09,{x:Math.PI*.85})})}),critter(e,t){let n=wa.now.bear;if(!n||n.is===`following`&&vo(e))return;let r=e.path.length?Math.sin(e.step*1.6):0,i=n.is===`loose`,a=t.stand(e,Math.abs(r)*.05,{tip:r*.08,size:1.12});t.put(`body`,a),t.put(`head`,q(a,0,1.22,.06,{lean:i?-.12:0,turn:.18*Z(1.6)}));for(let e of[-1,1]){t.put(`leg`,q(a,e*.21,.42,0,{lean:r*e*.6}));let n=i?-2.3+.35*Z(7,e):-r*e*.5;t.put(`arm`,q(a,e*.42,1.08,.04,{lean:n,tip:e*.32}))}}}),Ev=e({model:()=>ty}),ey=()=>X(26,e=>{for(let t=0;t<5;t++)e.add(`matte`,`#ffffff`,uc(.04,.12,6),-.15+t*.075,-.05,0,{x:Math.PI})}),ty=h0({parts:()=>({mouth:X(26,e=>{e.box(`matte`,`#3a0d16`,-.2,.125,.4,.02,.22,.04,.01),e.box(`matte`,`#ff6b7d`,-.09,.13,.18,.1,.03,.05,.012)}),top:ey(),bottom:ey(),eyes:X(26,e=>ls(e,.37,.04,.09,.1))}),bag(e,t,n){let r=.5+.5*Z(9);n.put(`mouth`,t),n.put(`top`,q(t,0,.24+r*.05,.155)),n.put(`bottom`,q(t,0,.06-r*.03,.155,{tip:Math.PI})),n.put(`eyes`,q(t,0,r*.03,0))}}),ny=12,ry=6,iy=.78,ay=new Cn({color:`#e23b3b`,roughness:.75,side:2}),oy=class{shape=new pt(1,1,ry,ny);copies=new _i(this.shape,1,ay);yaws=Array(13).fill(0);put(e,t,n,r,i,a,o){let{yaws:s}=this;s[0]=t;for(let e=1;e<=ny;e++){let t=Math.atan2(Math.sin(s[e-1]-s[e]),Math.cos(s[e-1]-s[e]));s[e]+=t*Math.min(1,o*26)}let{position:c}=this.shape.attributes,[l,u,d]=[0,n,r];for(let e=0;e<=ny;e++){let n=e/ny,r=Math.atan2(Math.sin(s[e]-t),Math.cos(s[e]-t)),o=.2+.42*n*Z(17,-n*6),f=n<.5?-.05:-1.25,p=f+(-.92-f)*a,m=p+(o-p)*i;if(e){let e=iy/ny;l-=Math.sin(r)*Math.cos(m)*e,d-=Math.cos(r)*Math.cos(m)*e,u=Math.max(.025,u+Math.sin(m)*e)}let h=.14+(.12+.07*a)*n,g=(.09+.09*a)*(1-i*.7);for(let t=0;t<=ry;t++){let i=t/ry*2-1,a=.014*Math.cos(i*9)*n;c.setXYZ(e*7+t,l+Math.cos(r)*i*h,Math.max(.02,u-g*i*i+a),d-Math.sin(r)*i*h)}}c.needsUpdate=!0,this.shape.computeVertexNormals(),this.copies.put(e)}},sy=`#f6e6cf`,cy=`#1b2233`,ly=`#ffc62e`,uy=`#26355c`;function dy(e){let t=W.wood.top;e.add(`matte`,t,G(.2,1.03,.98,.98)),e.add(`matte`,sy,G(.105,1.1,.82,1.05),0,-.06,.165),e.add(`matte`,cy,G(.038,1.2,.85,1),0,-.012,.268),e.add(`matte`,`#ff8fa3`,G(.035,1,.45,1.4),0,-.135,.2,{x:.35});for(let t of[-.082,.082])e.add(`matte`,cy,G(.03,1,1.2,.8),t,.035,.177),e.add(`matte`,`#ffffff`,G(.01),t+.009,.05,.199);let n={x:-.12,z:-.14};e.add(`matte`,uy,new P(.155,.15,.06,24),.02,.18,-.01,n),e.add(`matte`,`#fdfcf7`,new P(.205,.16,.075,24),.03,.243,-.02,n),e.add(`matte`,`#fdfcf7`,G(.2,1,.24,1),.034,.28,-.024,n),e.add(`matte`,cy,G(.13,1,.13,.75),.015,.165,.13,{x:.25,z:-.14}),e.add(`matte`,ly,G(.038,1,1,.5),.032,.222,.165)}function fy(e){let t=`#c99a5b`;for(let[n,r,i]of[[.05,.36,`#a97c43`],[.12,.385,t],[.19,.4,`#a97c43`],[.26,.41,t]])e.add(`matte`,i,new R(r,.045,10,36),0,n,0,{x:Math.PI/2});e.add(`matte`,`#a97c43`,new P(.36,.34,.04,28),0,.03,0),e.add(`matte`,W.blue.top,G(.36,1,.25,1),0,.1,0),e.box(`matte`,`#fdfcf7`,-.13,.42,.26,.03,.17,.06,.015),e.add(`matte`,uy,G(.035,1.2,.9,.4),0,.12,.45);for(let[t,n]of[[-.05,.155],[-.018,.178],[.018,.178],[.05,.155]])e.add(`matte`,uy,G(.015,1,1,.5),t,n,.45)}var py=e({model:()=>by}),my=1.45,hy=Math.PI/4,gy,_y={x:0,y:0,speed:0,sit:1,run:0,gait:0},vy=(e,t,n)=>e+(t-e)*n,yy=e=>{let t=e.path.find(t=>Math.hypot(t.x-e.x,t.y-e.y)>.05);return t&&Math.atan2(t.x-e.x,t.y-e.y)},by=h0({parts:()=>(gy=new oy,{body:X(1,e=>{e.add(`matte`,W.wood.top,hc(.145,.27),0,0,.17,{x:Math.PI/2}),e.add(`matte`,W.wood.top,G(.17),0,.01,.34),e.add(`matte`,sy,G(.13,.95,1.05,.9),0,-.03,.4)}),head:X(1,dy),ear:X(2,e=>e.add(`matte`,W.wood.right,_l(.058,.15).scale(.62,1,1.15))),collar:X(1,e=>{e.add(`matte`,`#e23b3b`,new R(.15,.06,12,28).scale(1,1,.8),0,-.05,0,{x:Math.PI/2}),e.add(`matte`,uy,new R(.135,.032,10,26),0,0,0,{x:Math.PI/2}),e.add(`matte`,`#b77d10`,new P(.088,.088,.03,22),0,-.075,.205,{x:Math.PI/2-.2}),e.add(`matte`,ly,new P(.074,.074,.045,22),0,-.075,.21,{x:Math.PI/2-.2}),e.add(`matte`,`#fff3c4`,new Tt(.036),0,-.073,.235)}),leg:X(4,e=>{e.add(`matte`,W.wood.top,_l(.05,.2)),e.add(`matte`,sy,G(.062,1,.75,1.25),0,-.25,.02)}),thigh:X(2,e=>e.add(`matte`,W.wood.top,G(.115,.75,1,1.1))),tail:X(1,e=>{e.add(`matte`,W.wood.right,hc(.036,.2),0,.12,0),e.add(`matte`,sy,G(.045),0,.24,0)}),basket:X(1,fy),cape:gy.copies}),instead(e,t){(function(e,t){let n=Math.hypot(e.x-_y.x,e.y-_y.y);if(Object.assign(_y,{x:e.x,y:e.y}),t<=0)return;let r=e=>Math.min(1,t*e);_y.speed+=(Math.min(n/t,20)-_y.speed)*r(9),_y.run+=(Math.min(1,Math.max(0,(_y.speed-2)/4))-_y.run)*r(8),_y.sit+=(+(xa.now.still>.35)-_y.sit)*r(9),_y.gait+=t*Math.min(22,_y.speed*4.5)})(e,t.dt);let{sit:n,run:r,gait:i}=_y,{now:a}=xa,o=xa.now.still>.35,s=t.turn(e,yy(e)??(o?hy:null)),c=Math.sin(i),l=Math.abs(c)*vy(.03,.13,r)*(1-n),u=e.room===`hall`&&Math.hypot(e.x-b().x,e.y-b().y)<.2&&!Y.rooms.kennel.built?.16:0,d=K(e.x,u+l,e.y,{turn:s,lean:c*.16*r*(1-n),size:my}),f=ll?0:.006*Z(2.4);t.put(`body`,q(d,0,vy(.35,.17,n)+f,vy(-.19,-.15,n),{lean:-.85*n})),t.put(`collar`,q(d,0,vy(.47,.53,n),vy(.23,.13,n),{lean:vy(.55,.12,n)}));let p=n*.16*Z(.7)+.02*Z(3),m=r*.1*c,h=q(d,0,vy(.61,.7,n)+f,vy(.33,.17,n),{lean:m,tip:p});t.put(`head`,h);for(let e of[-1,1]){let i=r*(.9+.35*c);t.put(`ear`,q(h,e*.175,.1,-.02,{lean:i,tip:e*(.3+i*.5)}));let a=c*e*.55*(1-r),o=(a+c*.95*r)*(1-n),s=(-a-c*.95*r)*(1-n);t.put(`leg`,q(d,e*.085,.3,vy(.15,.13,n),{lean:o}));let l={lean:vy(s,-1.35,n),turn:e*.3*n};t.put(`leg`,q(d,e*vy(.085,.15,n),vy(.3,.07,n),vy(-.19,-.08,n),l)),t.put(`thigh`,q(d,e*vy(.085,.12,n),vy(.29,.13,n),vy(-.19,-.1,n)))}let g=Z(o?13:9)*(.55-.3*r);if(t.put(`tail`,q(d,0,vy(.42,.12,n),vy(-.31,-.24,n),{lean:vy(-.7,-1,n),tip:g})),gy.put(d,s,vy(.53,.58,n),vy(.17,.05,n),r,n,t.dt),!a.dash?.picked)return;let[_,...v]=a.dash.loads;t.bag(_.b.c,q(h,0,-.24,.32,{size:.62})),v.forEach(({b:n},r)=>{let o=vn(a.trail,1.5+r*.75);if(!o)return;let s=Math.abs(Math.sin(i*.6+r*1.7))*.22,c=Math.atan2(e.x-o.x,e.y-o.y);t.bag(n.c,K(o.x,s,o.y,{turn:c,tip:Math.sin(i*.6+r)*.2}))})},scene(e){!Y.rooms.kennel.built&&H.dog&&e.put(`basket`,K(b().x,0,b().y,{turn:hy,size:1.18}))}}),xy=e({model:()=>Sy}),Sy=h0({parts:()=>({}),scene(e){for(let t of ba.now.shots){let{x:n,y:r,z:i}=nc(t);e.bag(t.c,K(n+.21,i,r+.13,{lean:t.t*8,turn:t.from.x*9,tip:t.t*3}))}for(let{to:t,c:n}of ba.now.fallen)e.bag(n,K(t.x+.21,0,t.y+.13,{turn:t.x*7}))}}),Cy=`#9a5f36`,wy=`#6f4226`,Ty=`#b97b48`,Ey=`#e2ae2f`,e2=`#cf2f45`;function t2(e,t=0,n=0,r=e2){e.box(`matte`,`#2b2430`,t-.06,n-.045,.12,.09,.025,0,.008),e.box(`matte`,r,t-.055,n-.04,.11,.08,.04,.022,.012),e.add(`matte`,Ty,hc(.02,.06),t,.1,n),e.add(`matte`,Ty,G(.038),t,.165,n)}function n2(e){e.box(`matte`,wy,-.24,-.57,.48,1.14,.06,0,.02),e.box(`matte`,Cy,-.21,-.54,.42,1.08,.5,.05,.03);for(let t of[-.5,-.155,.19])e.box(`matte`,wy,.2,t,.025,.31,.36,.12,.01),e.box(`matte`,Ty,.21,t+.045,.028,.22,.27,.165,.012);for(let t of[.1,.25,.4])e.box(`matte`,Ty,-.15,.53,.3,.025,.125,t,.01),e.add(`gloss`,Ey,G(.018),0,t+.065,.565);e.box(`matte`,wy,-.28,-.62,.56,1.24,.05,.55,.02),e.box(`matte`,Ty,-.265,-.605,.53,1.21,.022,.592,.01),e.box(`matte`,`#3f7a5c`,-.2,-.24,.38,.44,.008,.612,.003),e.box(`matte`,`#fff9ea`,-.15,-.19,.24,.19,.045,.62,.006),e.box(`matte`,`#ffd9e2`,-.13,-.17,.24,.19,.012,.664,.004),e.box(`matte`,`#2b2430`,-.06,.06,.15,.11,.03,.62,.01),e.box(`matte`,e2,-.045,.073,.12,.084,.012,.642,.004),e.box(`matte`,wy,-.23,.24,.12,.33,.04,.612,.012);for(let[t,n]of[[.3,`#3a7fd0`],[.41,`#2f9e6e`],[.51,`#8b5fc4`]])e.box(`matte`,n,-.215,t-.035,.09,.07,.05,.65,.012),e.add(`matte`,Ty,hc(.016,.05),-.17,.72,t),e.add(`matte`,Ty,G(.032),-.17,.77,t);e.add(`matte`,`#c86a43`,new P(.085,.06,.12,18),.03,.675,-.45),e.add(`matte`,`#d9805a`,new P(.094,.094,.03,18),.03,.735,-.45);for(let t=0;t<8;t++){let n=new M(.06,10,7).scale(.75,.3,1.35).translate(0,0,.075);n.rotateX(-.35).rotateY(t*.785),e.add(`matte`,t%2?`#3f8f56`:`#57aa68`,n,.03,.765,-.45)}for(let[t,n]of[[0,0],[.05,.02],[-.04,.035],[.01,-.05]])e.add(`matte`,`#9f6be0`,G(.03),.03+t,.835,-.45+n)}function r2(e){e.add(`gloss`,`#3a2c26`,new P(.095,.1,.022,22),0,.011,0),e.add(`gloss`,Ey,new M(.083,20,10,0,7,0,Math.PI/2),0,.024,0),e.add(`gloss`,Ey,new P(.014,.014,.035,10),0,.115,0),e.add(`gloss`,`#fff3cf`,G(.022,1,.6,1),0,.135,0)}function i2(e){e.box(`matte`,`#8e3350`,-.85,-.78,1.7,1.56,.014,0,.005),e.box(`matte`,`#ecc987`,-.77,-.7,1.54,1.4,.004,.013,.002),e.box(`matte`,`#a5405f`,-.72,-.65,1.44,1.3,.004,.016,.002);for(let t of[-.42,.42])e.add(`matte`,`#ecc987`,new R(.2,.018,4,4).rotateX(Math.PI/2).scale(1,.2,1.8),t,.02,0);for(let t=0;t<17;t++)for(let n of[-1,1])e.box(`matte`,`#ecc987`,-.83+t*.1,n*.82-.04,.035,.08,.01,0,.003)}var a2={N:[[.13,.5,.24,1],[.87,.5,.24,1],[.5,.5,.24,1.02,.62]],E:[[.13,.5,.24,1],[.5,.9,.86,.2],[.46,.5,.74,.2],[.5,.1,.86,.2]],X:[[.5,.5,.25,1.16,.68],[.5,.5,.25,1.16,-.68]],T:[[.5,.9,1,.2],[.5,.45,.24,.9]]};function o2(e){e.add(`gloss`,Ey,new P(.13,.15,.04,22),0,.02,0),e.add(`gloss`,Ey,new P(.024,.024,1.75,12),0,.88,0),e.box(`matte`,wy,-.47,-.045,.94,.09,.38,1.7,.04),e.box(`matte`,`#fff4d6`,-.42,.036,.84,.02,.29,1.745,.012),[...`NEXT`].forEach((t,n)=>{for(let[r,i,a,o,s=0]of a2[t]){let t=new V(a*.14,o*.19,.02).rotateZ(s);e.add(`matte`,e2,t,-.355+n*.19+r*.14,1.795+i*.19,.064)}}),e.add(`gloss`,Ey,G(.045),0,2.11,0)}var s2=`#b3a0d6`,c2=`#7f69ad`,l2=`#d9cdf0`,u2=`#8d1f45`;function d2(e){let t=new M(.243,24,14,0,Math.PI*2,0,Math.PI*.55);e.add(`matte`,s2,t.rotateX(-.42),0,1.04,0);let n=new ac([[.18,0],[.25,.07],[.262,.15],[.25,.23],[.215,.32],[.155,.39],[.075,.435],[0,.445]].map(([e,t])=>new dl(e,t)),28);e.add(`matte`,s2,n,0,1.13,-.035,{x:-.1});for(let[t,n,r,i]of[[1.2,.247,.16,c2],[1.29,.25,-.13,l2],[1.375,.232,.16,c2],[1.465,.182,-.12,l2]]){let a=new R(n,.024,8,30).rotateX(Math.PI/2);e.add(`matte`,i,a,0,t,-.035-(t-1.13)*.1,{x:-.1,z:r})}e.add(`matte`,s2,G(.06,1.2,.8,1),.02,1.585,-.08);for(let t of[-.205,.205])e.add(`matte`,c2,G(.068),t,.97,.05)}function f2(e){for(let t of[-1,1]){let n=new R(.062,.014,8,22).scale(1.12,.86,1);e.add(`matte`,u2,n,t*.082,1,.208,{y:t*.28});let r=new V(.075,.03,.024).rotateZ(t*.55);e.add(`matte`,u2,r,t*.158,1.052,.182),e.add(`matte`,`#ffffff`,G(.012),t*.18,1.066,.186);let i=new V(.085,.017,.016).rotateZ(t*.3);e.add(`matte`,`#5d4a7c`,i,t*.082,1.092,.2),e.add(`matte`,`#ffb3a8`,G(.03,1,.7,.4),t*.128,.93,.158),e.add(`gloss`,`#fff6ea`,G(.024),t*.212,.9,.06)}e.add(`matte`,u2,new V(.045,.016,.016),0,1.01,.216),e.add(`matte`,e2,G(.034,1.25,.42,.5),0,.9,.166)}function p2(e){e.add(`matte`,`#fff4df`,new V(.1,.34,.03),0,.62,.155,{x:-.13});for(let t of[.5,.6,.7])e.add(`gloss`,Ey,G(.015),.068,t,.176-(t-.5)*.1);for(let t of[-1,1]){let n=G(.06,1.1,.25,.7);e.add(`matte`,`#fff4df`,n,t*.07,.765,.135,{z:t*-.5,x:.9})}let t=new P(.195,.24,.3,24).scale(1,1,.86);e.add(`matte`,`#7d5a66`,t,0,.29,0),e.add(`matte`,`#9a7480`,new P(.241,.246,.035,24).scale(1,1,.86),0,.15),e.add(`gloss`,Ey,G(.045,1,1,.4),.115,.7,.142,{y:.4}),e.add(`gloss`,e2,G(.024,1,1,.7),.121,.7,.158);let n=new Et([[-.2,1.02,.1],[-.235,.9,.1],[-.15,.78,.16],[0,.735,.19],[.15,.78,.16],[.235,.9,.1],[.2,1.02,.1]].map(([e,t,n])=>new U(e,t,n)));e.add(`matte`,Ey,new mn(n,36,.007,6));for(let{x:t,y:r,z:i}of n.getSpacedPoints(16))e.add(`matte`,Ey,G(.014),t,r,i)}var m2=e({model:()=>h2}),h2=h0({parts:()=>({hair:X(1,d2),face:X(1,f2),outfit:X(1,p2),shine:X(1,p2,`gloss`),pearls:X(1,f2,`gloss`),stamp:X(16,e=>t2(e)),desk:X(1,n2),knobs:X(1,n2,`gloss`),bell:X(1,r2,`gloss`),rug:X(1,i2),sign:X(1,o2),pole:X(1,o2,`gloss`),wave:function(){let e=new _i(new R(1,.028,6,48).rotateX(Math.PI/2),3,bc);return e.mesh.castShadow=!1,e}()}),extra(e,t,n){if(n.put(`hair`,t),n.put(`face`,t),n.put(`pearls`,t),n.put(`outfit`,t),n.put(`shine`,t),!e.job)return;let r=q(t,.2,.75,0,{lean:-1+Math.sin(H.effects.time*12+1.5)*.18,tip:.16});n.put(`stamp`,q(r,0,-.3,.05,{lean:.9,size:1.25}))},scene(e){let{p:t,sides:n,rushed:r,shout:i}=ya.now;if(!t)return;e.put(`rug`,K(ga.x,.004,ga.y)),e.put(`desk`,K(ha.x,0,ha.y)),e.put(`knobs`,K(ha.x,0,ha.y)),e.put(`sign`,K(va.x,0,va.y,{turn:Math.PI/4})),e.put(`pole`,K(va.x,0,va.y,{turn:Math.PI/4}));let a=[...n,...r].filter(e=>e?.toss),o=i||a.length?Math.abs(Math.sin(H.effects.time*22)):0;e.put(`bell`,K(ha.x+.12,.614+o*.03,ha.y+.4,{tip:o*.12})),t.job||e.put(`stamp`,K(ha.x+.13,.62,ha.y+.13));for(let t of a)if(t?.toss&&t.bag){let{x:n,y:r,z:i}=nc(t.toss);e.bag(t.bag,K(n,i,r,{lean:-t.toss.t*8,turn:t.toss.t*3}))}for(let{c:t,t:n,seconds:i,toss:a}of r){let r=i-n;if(r>.35||(a?.t??0)>.25||t.path.length)continue;let o=1.3+Math.max(0,r)**2*9;e.put(`stamp`,K(t.x,o,t.y,{turn:.5,size:3.6}))}for(let n of[0,.22,.44]){let r=(_a-i-n)/.8;if(!i||r<=0||r>=1)continue;let a=.3+r*3.4;e.put(`wave`,K(t.x,1.1,t.y,{size:[a,1.5-r,a]}),r<.5?`#ff5f93`:`#ffb3cc`)}}}),g2=e({model:()=>_2}),_2=h0({parts:()=>({body:X(40,e=>{e.add(`matte`,`#968b7d`,G(.26,.85,.8,1.35),0,.42,0),e.add(`matte`,`#e9e2d6`,G(.2,.9,.85,1.1),0,.4,.14),e.add(`matte`,`#f6f3ed`,G(.14,.9,.8,1.2),0,.41,-.26),e.add(`matte`,hl,uc(.1,.2,8),0,.46,-.42,{x:-Math.PI/2})}),neck:X(40,e=>{e.add(`matte`,`#26262e`,hc(.062,.36),0,.2,0),e.add(`matte`,`#26262e`,G(.1,.9,.9,1.15),0,.46,.03),e.add(`matte`,`#ffffff`,G(.075,1.35,.7,.7),0,.41,.03),e.add(`matte`,`#e08a2c`,uc(.045,.16,10),0,.45,.19,{x:Math.PI/2}),ec(e,.49,.1,.02,.07)}),wing:X(80,e=>{e.add(`matte`,`#7d7264`,G(.2,1.7,.22,.9),.3,0,-.02,{y:.15}),e.add(`matte`,`#6b6155`,G(.15,2.1,.18,.75),.62,0,-.12,{y:.35})}),rest:X(80,e=>{e.add(`matte`,`#71675b`,G(.2,.32,.75,1.45),0,0,0),e.add(`matte`,`#4e473e`,G(.12,.35,.6,1.7),0,.03,-.24,{x:.15})}),leg:X(80,e=>{e.add(`matte`,`#e08a2c`,_l(.022,.16),0,0,0),e.add(`matte`,`#e08a2c`,G(.07,1,.25,1.3),0,-.19,.05)})}),scene(e){ma.now.flock.forEach((t,n)=>{let r=t.z>.1,i=Math.hypot(t.to.x-t.x,t.to.y-t.y),a=Math.atan2(6*t.face,-4*t.face),o=t.off?a:i>.1?Math.atan2(t.to.x-t.x,t.to.y-t.y):null,s=!r&&i>.1?Z(11,n):0,c=e.turn(t,o),l=K(t.x,t.z,t.y,{turn:c,tip:s*.12,lean:t.off?-.2:0,size:1.35});e.put(`body`,l);let u=!r&&Z(.9,n*2.3)>.8;e.put(`neck`,q(l,0,.47,.25,{lean:r?1.25:u?.75:.1+.08*Z(3,n)}));for(let t of[-1,1]){if(r||u){let i=t<0?Math.PI:0;e.put(`wing`,q(l,t*.1,.52,0,{turn:i,tip:r?Z(17,n)*.8:.6}))}else e.put(`rest`,q(l,t*.2,.47,-.04,{tip:t*.12}));r||e.put(`leg`,q(l,t*.09,.24,0,{lean:s*t*.5}))}})}}),v2=e({model:()=>b2}),y2=new Cn({vertexColors:!0,roughness:.4,emissive:`#9fc0ff`,emissiveIntensity:.35,transparent:!0,opacity:.74}),b2=h0({parts:()=>({sheet:X(1,e=>e.add(`matte`,`#ffffff`,function(){let e=new ac([[.5,0],[.44,.16],[.37,.42],[.34,.72],[.33,.9],[.27,1.1],[.15,1.21],[0,1.24]].map(([e,t])=>new dl(e,t)),48),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=Math.max(0,.45-t.getY(e)),r=Math.atan2(t.getZ(e),t.getX(e))*7,i=1+n*.28*Math.cos(r);t.setXYZ(e,t.getX(e)*i,t.getY(e)+n*.25*Math.sin(r),t.getZ(e)*i)}return e.computeVertexNormals(),e}()),`matte`,y2),arm:X(2,e=>e.add(`matte`,`#ffffff`,_l(.085,.26)),`matte`,y2),face:X(1,e=>{ec(e,.93,.3,.05,.12),e.add(`matte`,hl,G(.05,1,1.2,.6),0,.77,.33)}),hat:X(1,e=>{e.add(`matte`,`#5c5044`,new P(.2,.25,.26,24),0,1.33,0),e.add(`matte`,`#2e2822`,new P(.256,.258,.06,24),0,1.23,0),e.add(`matte`,`#5c5044`,new P(.42,.44,.035,28),0,1.19,0)}),case:X(1,e=>{e.box(`matte`,`#8a5a35`,-.08,-.24,.16,.48,.34,-.36,.04);for(let t of[-.18,.12])e.box(`matte`,`#d9b26a`,-.085,t,.17,.05,.35,-.365,.015);e.box(`matte`,`#4a2f1b`,-.025,-.07,.05,.14,.05,-.03,.02)})}),critter(e,t){let n=pa.now.ghost?.is===`haunting`,r=n?`#d9a8ff`:`#e8f1ff`,i=.42+.09*Z(2),a=t.stand(e,i,{lean:e.path.length?.2:.03*Z(1.4),tip:.05*Z(1.7),size:n?1.2:1.08});t.put(`sheet`,a,r),t.put(`face`,a),t.put(`hat`,a);for(let e of[-1,1]){let i=n?-1.9+.3*Z(6,e):e>0?-.25:-.7+.2*Z(2.2);t.put(`arm`,q(a,e*.36,.78,.04,{lean:i,tip:e*.4}),r)}t.put(`case`,q(a,.54,.42,.12,{lean:.12*Z(2.4)}))}}),x2=e({model:()=>n4}),S2=`#e0b150`,C2=`#1f9d9a`,w2=ci/2;function T2(e,t,n,r=0){let i=new ut,[a,o]=[w2+r,.09];return i.moveTo(-a+o,e),i.lineTo(a-o,e),i.quadraticCurveTo(a,e,a,e+o),i.lineTo(a,t-o),i.quadraticCurveTo(a,t,a-o,t),i.lineTo(-a+o,t),i.quadraticCurveTo(-a,t,-a,t-o),i.lineTo(-a,e+o),i.quadraticCurveTo(-a,e,-a+o,e),new dc(i,{depth:n,bevelEnabled:!1,curveSegments:6}).translate(0,0,-n/2).rotateY(Math.PI/2)}function E2(e,t){for(let n of[-w2+.01,w2-.03])e.box(`glass`,`#a9dcf5`,-t/2+.03,n,t-.06,.02,1.08,sa+.3,.006);e.add(`gloss`,`#ffffff`,T2(sa-.17,sa+.02,t,.02),0,0,0);for(let n of[-w2,w2-.05])e.box(`gloss`,`#ffffff`,-t/2,n,t,.05,.26,sa,.02),e.box(`metal`,S2,-t/2-.01,n-.012,t+.02,.074,.05,sa+.25,.012),e.box(`gloss`,C2,-t/2+.1,n-.008,t-.2,.066,.08,sa+.08,.012);let n=Math.round(t/1.1);for(let r=0;r<=n;r++)for(let i of[-w2+.02,w2-.06])e.box(`gloss`,`#ffffff`,-t/2+.06+r*(t-.17)/n,i,.05,.04,1.12,sa+.27,.01);e.box(`gloss`,`#ffffff`,-t/2,-w2,t,ci,.05,sa+1.38,.02),e.box(`gloss`,C2,-t/2+.2,-w2+.16,t-.4,ci-.32,.05,sa+1.42,.02);for(let n of[-1,1]){let r=new M(.5,20,12,0,Math.PI).rotateY(Math.PI/2).scale(.75,.3,.98);n<0&&r.rotateY(Math.PI),e.add(`gloss`,`#ffffff`,r,n*t/2,sa,0);for(let r of[-.3,.3])e.add(`glow`,`#fff4d0`,new M(.05,10,8),n*(t/2+.29),sa+.02,r);e.add(`metal`,S2,new R(.1,.02,8,20).rotateY(Math.PI/2),n*(t/2+.36),sa,0)}}var e4={beam:{most:70,make:function(e){e.box(`metal`,`#c3cbd8`,-.5,-.09,1,.18,.24,sa-.42,.012),e.box(`metal`,S2,-.5,-.12,1,.24,.04,sa-.2,.01)},of:[`metal`]},pillar:{most:10,make:function(e){e.add(`metal`,S2,new P(.075,.1,sa-.4,16),0,(sa-.4)/2,0),e.add(`matte`,`#f1ebdf`,new P(.2,.24,.12,20),0,.06,0),e.add(`metal`,S2,new P(.17,.08,.16,16),0,sa-.48,0)},of:[`metal`,`matte`]},stop:{most:3,make:function(e){e.box(`metal`,S2,-2.1,-.85,4.2,1.7,.025,0,.01),e.box(`matte`,C2,-2,-.75,4,1.5,.04,0,.01);for(let t of[-.8,.77])e.box(`glow`,`#fff0c4`,-2,t,4,.03,.012,.03,.004);for(let t=0;t<4;t++)for(let n of[-1,1])e.add(`matte`,`#ffffff`,new V(.34,.01,.07),-1.35+t*.9+n*.11,.045,.4,{y:n*.75})},of:[`metal`,`matte`,`glow`]},sign:{most:3,make:e=>{e.box(`gloss`,C2,-.55,-.03,1.1,.06,.34,sa-.86,.04),e.box(`metal`,S2,-.58,-.02,1.16,.04,.03,sa-.53,.01),e.box(`gloss`,`#ffffff`,-.34,.03,.68,.012,.16,sa-.75,.04);for(let t of[-.24,-.06,.12])e.box(`matte`,C2,t,.04,.12,.01,.07,sa-.69,.01);for(let t of[-.4,.38])e.box(`metal`,S2,t,-.01,.02,.02,.1,sa-.5,.004)},of:[`gloss`,`metal`,`matte`]},short:{most:2,make:e=>E2(e,ua(1)),of:[`gloss`,`metal`,`glow`,`glass`]},long:{most:2,make:e=>E2(e,ua(2)),of:[`gloss`,`metal`,`glow`,`glass`]}},t4=Object.keys(e4),n4=h0({parts:()=>Object.fromEntries(t4.flatMap(e=>{let{most:t,make:n,of:r}=e4[e];return r.map(r=>[`${e}-${r}`,X(t,n,r)])})),scene(e){let{level:t}=oa.saved,n=fa().length;if(!t||n<2)return;let r=(t,n)=>{for(let r of e4[t].of)e.put(`${t}-${r}`,K(n,0,11))},i=da(0)-si,a=Math.round(da(n-1)+si-i);for(let e=0;e<a;e++)r(`beam`,i+e+.5);for(let e of li())r(`pillar`,e);for(let e=0;e<n;e++)r(`stop`,da(e)),r(`sign`,da(e)-2.4);for(let e=0;e<ca(t).trains;e++)r(t>1?`long`:`short`,la(oa.now.t,e,t,n).x)}}),r4=e({model:()=>o4}),i4=`#ffd23d`,a4=`#ef8435`,o4=h0({parts:()=>({body:X(8,e=>{e.add(`matte`,i4,G(.34,1,.92,1.08),0,.48,0),e.add(`matte`,`#ffe487`,G(.24,1,.9,.8),0,.44,.16),e.add(`matte`,i4,G(.27),0,.92,.1),e.add(`matte`,a4,uc(.08,.2,10),0,.89,.42,{x:Math.PI/2}),e.add(`matte`,`#ff9f7a`,G(.045,1,.7,.5),-.17,.86,.3),e.add(`matte`,`#ff9f7a`,G(.045,1,.7,.5),.17,.86,.3),ec(e,.98,.32,.042,.12);for(let t of[-.05,.03,.1])e.add(`matte`,i4,uc(.035,.18,8),t,1.22,.06,{z:-t*5});e.add(`matte`,i4,uc(.13,.26,10),0,.58,-.38,{x:-2})}),wing:X(16,e=>e.add(`matte`,`#f0b429`,G(.2,.35,.95,1.1),0,-.13,-.02)),leg:X(16,e=>{e.add(`matte`,a4,_l(.03,.16),0,0,0),e.add(`matte`,a4,G(.085,1,.3,1.35),0,-.18,.05)}),lid:X(8,e=>{e.box(`matte`,`#b0713f`,-.24,-.17,.48,.34,.13,1.13,.05),e.box(`matte`,`#e2b56b`,-.13,-.175,.04,.35,.135,1.13,.01),e.box(`matte`,`#e2b56b`,.09,-.175,.04,.35,.135,1.13,.01),e.box(`matte`,hl,-.06,-.03,.12,.05,.05,1.25,.015)})}),critter(e,t){let n=ia.now.chicks.find(t=>t.p===e);if(!n)return;let r=aa(n,ia.knob.grown),i=e.path.length?Math.sin(e.step*2.2):0,a=(.4+.6*r)*1.2,o=t.stand(e,Math.abs(i)*.09,{tip:i*.14,size:a});t.put(`body`,o),r<.7&&t.put(`lid`,q(o,0,0,.06,{tip:.1}));for(let n of[-1,1]){let r=.25+Math.max(0,Z(e.path.length?14:3,n*.3))*.7;t.put(`wing`,q(o,n*.33,.62,-.02,{tip:n*r})),t.put(`leg`,q(o,n*.13,.23,0,{lean:i*n*.8}))}}}),s4=e({model:()=>l4}),c4=e=>eo[e*7%eo.length],l4=h0({parts:()=>({eyes:X(1,e=>ls(e,0,0,.24,.27)),mouth:X(1,e=>{e.add(`matte`,`#3a0d16`,G(.5,1.15,.62,.7),0,0,0),e.add(`matte`,`#ff6b7d`,G(.28,1.1,.35,.9),0,-.14,.17)}),tooth:X(16,e=>e.add(`matte`,`#fffdf5`,uc(.075,.24,8),0,-.12,0,{x:Math.PI})),leg:X(2,e=>{e.add(`matte`,`#2b3247`,_l(.12,.34),0,0,0),e.add(`matte`,`#2b3247`,G(.2,1,.6,1.4),0,-.4,.09)})}),scene(e){if(!ra.now.beast)for(let t=0;t<Math.min(14,ra.saved.pile);t++){let n=t%5,r=Math.floor(t/5),i=na.x+n*.46-(n>2?1.15:0)+r*.14,a=na.y+(n>2?.4:0);e.bag(c4(t),K(i+.21,r*.3,a+.13,{turn:Math.sin(t*5)*.4}))}},critter(e,t){let n=ra.now.beast;if(!n)return;let r=e.path.length?Math.sin(e.step*1.6):0,i=1+Math.min(.35,n.eaten*.05),a=t.stand(e,Math.abs(r)*.1,{tip:r*.06,size:i});for(let e=0;e<5;e++){let n=[.46,.6,.6,.5,.3][e],r=[6,7,7,6,4][e];for(let i=0;i<r;i++){let o=(i+e%2/2)/r*Math.PI*2+.06*Z(3,e);if((e===1||e===2)&&Math.cos(o)>.72)continue;let s=q(a,Math.sin(o)*n,.42+e*.34,Math.cos(o)*n,{turn:o,tip:.16*Math.sin(e*7+i*3),size:1.28});t.bag(c4(e*4+i),s)}}let o=.5+.5*Z(6);t.put(`mouth`,q(a,0,1.05,.46,{size:[1,.75+o*.35,1]})),t.put(`eyes`,q(a,0,1.78+o*.04,.55));for(let e=0;e<7;e++){let n=(e-3)*.155,r=.8-Math.abs(e-3)*.05;t.put(`tooth`,q(a,n,1.28+o*.08,r)),t.put(`tooth`,q(a,n+.06,.84-o*.06,r,{tip:Math.PI}))}for(let e of[-1,1])t.put(`leg`,q(a,e*.32,.5,0,{lean:r*e*.7}))}}),u4=e({model:()=>e3}),d4=.035,f4=.52,p4=.3,m4=`#ffc72e`,h4=`#1d2029`,g4=.19,_4=.09,v4=(tc[0]+tc[2])/2;function y4(e,{from:t,to:n}){let r=n-t;e.box(`matte`,`#aeb8c6`,t-.05,v4-.66,r+.1,1.32,.03,0,.012);for(let i of[cl,pc]){e.box(`matte`,`#737f93`,t,i-f4/2,r,f4,d4,0,.006);for(let r of[t-.05,n-p4+.05]){e.box(`matte`,m4,r,i-f4/2-.02,p4,.56,.045,0,.012);for(let t=0;t<6;t++)e.box(`matte`,`#8a6a10`,r+.05,i-.21+t*.08,.19999999999999998,.02,.006,.043)}}}function b4(e,t){tc.forEach((n,r)=>{let i=ea(t,r)+.12,a=t.to-.12,o=(i+a)/2;e.box(`matte`,`#d5dce5`,i+.05,n-.035,a-i-.1,.07,_4,0,.02);let s=(e,t)=>new mt(t,a-i-g4*2,4,10).rotateZ(Math.PI/2).translate(o,e,n);e.add(`matte`,h4,s(.47,.036)),e.add(`matte`,h4,s(_4,.022));for(let[t,r]of[[i+g4,Math.PI/2],[a-g4,-Math.PI/2]])e.add(`matte`,h4,new R(g4,.034,8,14,Math.PI),t,.28,n,{z:r})})}function x4(e,t){tc.forEach((n,r)=>{let i=ea(t,r)+.2;e.box(`glass`,`#8cc4ee`,i,n-.015,t.to-.2-i,.03,.34,_4,.01)})}var S4=Object.fromEntries(cn.flatMap((e,t)=>{let n=t=>n=>n.within(gs(e),()=>t(n,e));return[[`bed${t}`,X(1,n(y4))],[`side${t}`,X(1,n(b4))],[`pane${t}`,X(1,n(x4),`glass`)]]})),C4=.2,w4=1.3,T4=1.5;function E4({from:e,to:t},n,r,i){let a=t-e-p4*2+.1,o=Math.floor(a/n);for(let n=0;n<o;n++){let s=(n*a/o+H.effects.time*T4)%a;i(r>0?e+p4-.05+s:t-p4+.05-s)}}var e3=h0({parts:()=>({...S4,rib:X(300,e=>e.add(`matte`,`#5d687b`,new V(.05,.01,.49))),arrow:X(40,e=>e.add(`matte`,`#ffffff`,function(){let e=new ut;e.moveTo(-.24,-.05);for(let[t,n]of[[.02,-.05],[.02,-.16],[.24,0],[.02,.16],[.02,.05],[-.24,.05]])e.lineTo(t,n);return new _t(e).rotateX(-Math.PI/2)}()))}),scene(e){for(let t of ta(Te.saved.level)){let n=cn.indexOf(t);for(let t of[`bed`,`side`,`pane`])e.put(`${t}${n}`,K(0,0,0));let r=gs(t),i=r.turn*Math.PI/2;for(let[n,a]of[[cl,1],[pc,-1]]){let o=(e,t,a)=>{let[o,s]=u(r,e,n);return K(o,t,s,{turn:i+a})};E4(t,C4,a,t=>e.put(`rib`,o(t,d4,0))),E4(t,w4,a,t=>e.put(`arrow`,o(t,.047,a>0?0:Math.PI)))}}}}),t3=e({model:()=>n3}),n3=h0({parts:()=>({mark:X(60,e=>{for(let t of[-Math.PI/4,Math.PI/4]){let n=new V(.24,.055,.025);e.add(`glow`,`#ffffff`,n,0,0,0,{z:t})}},`glow`)}),bag(e,t,n){let r=e===Cs.now.source?1.15+.25*Z(6):.8;n.put(`mark`,q(t,0,.15,.15,{size:r})),n.put(`mark`,q(t,0,.32,0,{lean:-Math.PI/2,size:r}))}}),r3=512,i3=144;function a3(e){e.fillStyle=`#1f66d1`,e.fillRect(0,0,r3,i3),e.fillStyle=`#ffffff`,e.beginPath(),e.arc(76,72,50,0,7),e.fill(),e.strokeStyle=`#1f66d1`,e.lineWidth=17,e.lineCap=e.lineJoin=`round`,e.beginPath(),e.moveTo(53,74),e.lineTo(70,91),e.lineTo(101,53),e.stroke(),e.font=`800 78px "Nunito Variable", system-ui, sans-serif`,e.fillText(`PreCheck`,146,99,350)}var o3=e({model:()=>f3}),s3=`#2f7de1`,c3=`#1f5fc0`,l3=`#f7f9fd`,u3=Math.PI/2,d3={x:8.75,y:8.68,up:2.02,wide:1.84,tall:.52},f3=h0({parts:()=>({lane:X(1,e=>{e.box(`matte`,l3,7.08,nt-.42,5.1,.86,.012,0,.004),e.box(`matte`,`#4b90ea`,7.08,nt-.36,5.04,.74,.016,0,.004);for(let t of[11.2,11.62]){let n=new P(.21,.21,.012,3).rotateY(u3);e.add(`matte`,l3,n,t,.018,nt+.01)}{let t=e,n=nt-.5,r=[7.65,8.6,9.55];r.forEach((e,i)=>{if(t.add(`matte`,l3,new P(.035,.035,.56,12),e,.28,n),t.add(`matte`,s3,new P(.12,.13,.04,18),e,.03,n),t.add(`matte`,s3,G(.055),e,.58,n),i===r.length-1)return;let a=new Et([new U(e,.52,n),new U(e+.475,.41,n),new U(e+.95,.52,n)]);t.add(`matte`,s3,new mn(a,10,.03,6))})}let{x:t,y:n,up:r,wide:i,tall:a}=d3;for(let i of[-.7,.7])e.add(`matte`,l3,new P(.04,.04,r,12),t+i,r/2,n-.03),e.add(`matte`,l3,new P(.1,.11,.04,16),t+i,.03,n-.03);e.box(`matte`,l3,t-i/2-.05,n-.06,i+.1,.09,a+.1,r-a/2-.05,.04);let[o]=de;hg(e,o-.55,7.28,1.35,.34,.42),e.box(`matte`,l3,o-.5,7.24,.5,.42,.78,.02,.1),e.box(`matte`,s3,o-.52,7.22,.54,.46,.1,.76,.045),e.box(`matte`,`#1c2231`,o,7.31,.012,.28,.24,.44,.005),e.box(`matte`,`#c9d6ea`,o+.24,7.31,.38,.27,.06,.42,.025),e.box(`matte`,`#ffc833`,o+.31,7.36,.18,.16,.07,.45,.03)}),hoop:X(1,e=>{let t=[de[0],nt];for(let n of[-.42,.42])e.box(`matte`,l3,t[0]-.08,t[1]+n-.045,.16,.09,1.5,0,.04),e.box(`matte`,s3,t[0]-.12,t[1]+n-.07,.24,.14,.09,0,.03);e.box(`matte`,s3,t[0]-.1,t[1]-.5,.2,1,.15,1.47,.06)}),slat:X(6,e=>e.box(`matte`,`#4a566e`,-.012,-.1,.024,.2,.012,0,.004)),light:X(1,e=>e.box(`glow`,`#ffffff`,-.03,-.34,.06,.68,.045,0,.01),`glow`),sign:function(e,t){let n=document.createElement(`canvas`);n.width=r3,n.height=i3;let r=n.getContext(`2d`),i=new st(n);return i.colorSpace=Ct,i.anisotropy=4,a3(r),document.fonts.ready.then(()=>{a3(r),i.needsUpdate=!0}),new _i(new pt(e,t),1,new Ec({map:i,toneMapped:!1}))}(d3.wide,d3.tall),gate:X(1,e=>{for(let t of[-.36,.36])e.box(`matte`,l3,-.05,t-.05,.1,.1,.5,0,.03);for(let t=0;t<5;t++)e.box(`matte`,t%2?l3:`#e5484d`,-.035,-.4+t*.16,.07,.16,.13,.38,.015)}),lanyard:X(90,e=>{e.add(`matte`,c3,new R(.13,.017,8,22).rotateX(Math.PI/2+.2),0,.805,.005);for(let t of[-1,1])e.add(`matte`,c3,new V(.034,.24,.02),t*.055,.72,.158,{x:-.2,z:-t*.42});e.box(`matte`,l3,-.095,.17,.19,.035,.22,.43,.02),e.box(`matte`,s3,-.095,.172,.19,.036,.055,.6,.012),function(e,t,n,r,i){for(let[a,o,s,c]of[[-.27,-.12,.42,Math.PI/4],[.13,.03,.8,-Math.PI/4]]){let l=new P(.09*i,.09*i,s*i,12);e.add(`matte`,t,l,a*i,n+o*i,r,{z:c})}}(e,s3,.515,.208,.15)})}),extra(e,t,n){e.trait?.is===`member`&&n.put(`lanyard`,t)},scene(e){if(!Ea.saved.level)return;let{open:t,serving:n}=Ea.now,{x:r,y:i,up:a}=d3;e.put(`lane`,K(0,0,0)),e.put(`hoop`,K(0,0,0)),e.put(`light`,K(de[0]+.1,1.52,nt),n?`#54e08c`:t?`#8fd0ff`:`#e5484d`),e.put(`sign`,K(r,a,i+.035),t?`#ffffff`:`#8b93a6`);for(let t=0;t<4;t++)e.put(`slat`,K(de[0]+.05+(t*.18+(n?H.effects.time*.7:0))%.68,.415,7.45));t||e.put(`gate`,K(7.35,0,nt))}}),p3=e({model:()=>_3}),m3=`#8b8f96`,h3=`#50535a`;function g3(e){e.add(`matte`,m3,G(.25,1.08,.92,.95),0,0,0);for(let t of[-.18,.18])e.add(`matte`,h3,uc(.09,.17,10),t,.23,-.02,{z:-t*1.4}),e.add(`matte`,`#2a2b31`,G(.1,1.15,.75,.6),t*.6,.03,.17,{z:-t*2}),e.add(`matte`,`#ffffff`,G(.034),t*.55,.045,.232),e.add(`matte`,hl,G(.02),t*.53,.045,.258);e.add(`matte`,`#e9e9ea`,G(.12,1.1,.75,1),0,-.09,.19),e.add(`matte`,hl,G(.036),0,-.05,.31)}var _3=h0({parts:()=>({head:X(8,g3),cap:X(6,e=>{e.add(`matte`,`#22335c`,new P(.29,.23,.13,24),0,.24,-.02),e.add(`matte`,`#14203d`,new P(.235,.235,.07,24),0,.15,-.02),e.add(`matte`,`#14203d`,G(.16,1.1,.14,.8),0,.13,.2),e.add(`matte`,`#ffc833`,G(.045,1,1,.5),0,.22,.25)}),coat:X(1,e=>{e.add(`matte`,`#c39a62`,new ac([[0,.12],[.35,.12],[.36,.16],[.3,.6],[.27,1],[.25,1.3],[.16,1.42],[0,1.44]].map(([e,t])=>new dl(e,t)),24)),e.box(`matte`,`#94713f`,-.31,-.31,.62,.62,.075,.68,.03),e.box(`matte`,`#ffc833`,-.05,.3,.1,.03,.1,.67,.01);for(let t of[-.12,.12])e.add(`matte`,`#a37f4b`,G(.13,.9,.7,.45),t,1.35,.17,{z:t*4});for(let t of[.32,.5])e.add(`matte`,`#5b4526`,G(.03),.07,t,.345);e.add(`matte`,`#2a2b31`,G(.17,1,1,.4),0,.99,.23)}),arm:X(2,e=>{e.add(`matte`,`#a37f4b`,_l(.095,.4),0,0,0),e.add(`matte`,h3,G(.085),0,-.5,.01)}),foot:X(2,e=>e.add(`matte`,`#2a2b31`,G(.12,.8,.55,1.3),0,0,.04)),tail:X(1,e=>{for(let t=0;t<6;t++)e.add(`matte`,t%2?`#c9cacd`:h3,G(.1-Math.abs(t-3)*.008),0,t*.055,-t*.1)})}),critter(e,t){if(vo(e))return;let n=e.path.length?Math.sin(e.step*1.6):0,r=t.stand(e,Math.abs(n)*.03,{size:1.1}),i=e.path.length?n*.1:.04*Z(3),a=q(r,0,0,0,{tip:i});t.put(`coat`,a),t.put(`head`,q(a,0,.99,.13,{size:.62,turn:.4*Z(1.3)}));let o=q(a,0,1.62,0,{tip:-i*1.6,turn:.2*Z(.9)});t.put(`head`,o),t.put(`cap`,o),t.put(`tail`,q(r,0,.3,-.3,{turn:.4*Z(4)}));for(let e of[-1,1])t.put(`arm`,q(a,e*.27,1.26,0,{lean:-n*e*.5,tip:e*.28})),t.put(`foot`,q(r,e*.14,.07+Math.max(0,n*e)*.08,n*e*.16))},scene(e){for(let t of H.planes){let n=tl.now.crews.includes(t.id)&&e.plane(t);if(!n)continue;let r=(rc(t)?-.75:-.25)*Math.PI+.5*Z(.7,t.stand),i=e.turn(t,t.side?Math.PI/2:r),a=n.clone().multiply(K(1.72,1.42+.03*Z(4,t.stand),0,{turn:i,size:1.05}));e.put(`head`,a),e.put(`cap`,a)}}}),v3=e({model:()=>y3}),y3=h0({parts:()=>({eyes:X(12,e=>ls(e,.33,.1,.1,.1)),leg:X(24,e=>{e.add(`matte`,`#2b3247`,_l(.04,.26),0,0,0),e.add(`matte`,`#e5484d`,G(.1,.8,.6,1.3),0,-.3,.05),e.add(`matte`,`#ffffff`,G(.1,.84,.25,1.34),0,-.345,.05)}),arm:X(24,e=>{e.add(`matte`,`#2b3247`,_l(.032,.18),0,0,0),e.add(`matte`,`#ffffff`,G(.06),0,-.24,0)})}),critter(e,t){let n=e.path.length?Math.sin(e.step*2.2):0,r=t.stand(e,.486+Math.abs(n)*.1,{lean:e.path.length?.22:0,tip:n*.1,size:1.35});t.bag(e.luggage.c,r),t.put(`eyes`,r);for(let e of[-1,1])t.put(`leg`,q(r,e*.12,.02,0,{lean:n*e*1.1})),t.put(`arm`,q(r,e*.21,.2,0,{lean:-n*e*.8,tip:e*2.3}))}});function b3(e){e.box(`matte`,W.steel.top,-.31,-.45,.62,1.02,.05,0,.02),e.box(`matte`,W.white.top,-.3,-.43,.1,.42,.86,.04,.035),e.box(`matte`,W.white.top,.1,-.43,.2,.42,.86,.04,.035),e.box(`matte`,W.white.top,-.26,-.43,.44,.08,.84,.04,.02),e.box(`matte`,`#141a28`,-.21,-.3,.32,.05,.5,.3,.01),e.box(`matte`,W.blue.top,-.32,-.45,.64,.47,.18,.78,.06);for(let t=0;t<4;t++)e.box(`matte`,`#39435a`,-.198+t*.076,-.05,.068,.016,.29,.49,.006);e.box(`matte`,W.grey.left,-.2,-.4,.3,.92,.22,.04,.03),e.box(`matte`,`#232a3a`,-.19,-.38,.28,.9,.05,.25,.02);for(let t of[-.24,.085])e.box(`metal`,W.steel.top,t,-.02,.055,.56,.12,.21,.022);e.box(`matte`,W.yellow.top,-.2,.518,.3,.02,.05,.2,.008),e.box(`matte`,W.dark.top,-.13,.515,.16,.025,.08,.09,.01),e.box(`glow`,`#ffc94a`,-.11,.538,.12,.006,.04,.11,.002),e.box(`matte`,W.white.top,.13,0,.17,.18,.6,.04,.04),e.box(`matte`,W.dark.top,.15,.17,.13,.03,.04,.42,.01),e.box(`metal`,W.steel.top,.18,.03,.07,.07,.2,.6,.02),e.box(`metal`,W.steel.top,.185,-.25,.04,.04,.28,.93,.012)}function x3(e){e.box(`matte`,W.dark.top,-.155,-.04,.31,.045,.27,-.135,.02)}function S3(e){e.box(`glow`,`#ffffff`,-.135,.006,.27,.006,.23,-.115,.002)}function C3(e){e.box(`glow`,`#ffffff`,-.105,.013,.21,.004,.045,.04,.001),e.box(`glow`,`#ffffff`,-.105,.013,.12,.004,.025,0,.001),e.box(`glow`,`#ffffff`,-.105,.013,.095,.004,.055,-.085,.001),e.box(`glow`,`#ffffff`,.01,.013,.095,.004,.055,-.085,.001)}function w3(e){e.box(`matte`,`#ffffff`,-.045,0,.09,.012,.2,-.2,.004);for(let t of[-.06,-.09,-.105,-.14])e.box(`matte`,`#1b2233`,-.033,.01,.066,.006,t===-.09?.006:.016,t,.001);e.box(`matte`,W.blue.top,-.045,.002,.09,.012,.022,-.2,.003)}var T3=e({model:()=>t6}),E3={free:`#8fd0ff`,busy:`#fff0c2`,jammed:`#ff8a7a`},e6={free:`#ffffff`,busy:`#f0a020`,jammed:`#8f1420`},t6=h0({parts:()=>({kiosk:X(3,b3),steel:X(3,b3,`metal`),readout:X(3,b3,`glow`),screen:X(3,x3),picture:X(3,S3,`glow`),buttons:X(3,C3,`glow`),tag:X(3,w3),lamp:new _i(G(.085),3,bc),strip:new _i(new V(.56,.035,.02),6,bc),slat:new _i(new V(.25,.012,.028),12)}),scene(e){L.now.units.slice(0,pn(L.saved.level)).forEach((t,n)=>{let r=K(h[n],0,Co),i=me(t);e.put(`kiosk`,r),e.put(`steel`,r),e.put(`readout`,r);let a=q(r,.215,.86,.1,{lean:-.3});e.put(`screen`,a),e.put(`picture`,a,E3[i]),e.put(`buttons`,a,e6[i]);let o=i===`jammed`&&Z(9)<-.2?`#7d1820`:Sl[i];e.put(`lamp`,q(r,.205,1.27,-.23),o),e.put(`strip`,q(r,0,.87,.026),o);let s=i===`busy`&&!t.slide?Math.min(1,t.t/4):0;s&&e.put(`tag`,q(r,.215,.44,.2,{lean:-.35,size:[1,s,1]}));let c=t.bag?t.slide*1.1%.14:0;for(let t=0;t<4;t++)e.put(`slat`,q(r,-.05,.303,.46-t*.14-c),`#4a566e`);if(!t.bag)return;let l=.42-t.slide*.62;e.bag(t.bag,q(r,-.05,.31,l,{turn:Math.PI/2,size:.92})),Math.sin(H.effects.time*30)>-.3&&e.put(`strip`,q(r,-.05,.6,.03,{size:[.5,.5,1]}),`#ff4d5e`)})}}),n6=e({model:()=>u6}),r6=`#2b3553`,i6=`#1c2338`,a6=`#ffc833`,o6=`#f0b487`,s6=`#54382a`,c6=Math.PI/2;function l6(e,t,n,r){let i=Math.sign(t);for(let a=0;a<3;a++)for(let o of[-1,1])e.add(`matte`,a6,hc(.013,.075),t,n-a*.05,r+o*.036,{x:o*.95,z:i*.05})}var u6=h0({parts:()=>({body:X(1,e=>{for(let t of[-.17,.17])e.box(`matte`,i6,t-.12,-.14,.24,.27,.42,.06,.06),e.box(`gloss`,`#11151f`,t-.135,-.15,.27,.4,.13,0,.055),e.box(`matte`,a6,t+Math.sign(t)*.12-.008,-.03,.016,.05,.32,.14,.005);e.box(`matte`,r6,-.36,-.21,.72,.42,.5,.42,.1),e.box(`matte`,r6,-.46,-.23,.92,.46,.4,.72,.14),e.box(`matte`,`#11151f`,-.37,-.22,.74,.44,.09,.42,.03),e.box(`matte`,a6,-.07,.205,.14,.03,.09,.42,.02),e.box(`matte`,`#e9edf6`,-.17,-.14,.34,.36,.1,1.04,.04),e.box(`matte`,`#11151f`,-.05,.215,.1,.03,.24,.86,.02),e.add(`matte`,a6,function(e){let t=new ut;for(let n=0;n<10;n++){let r=n%2?e*.45:e,i=n/10*Math.PI*2+Math.PI/2;n?t.lineTo(Math.cos(i)*r,Math.sin(i)*r):t.moveTo(Math.cos(i)*r,Math.sin(i)*r)}return new dc(t,{depth:.025,bevelEnabled:!1})}(.085),.24,1,.225);for(let t=0;t<3;t++)e.box(`matte`,[`#e5484d`,a6,`#4b90ea`][t],-.33+t*.07,.222,.065,.02,.05,1,.006);for(let t of[-.35,.35])e.box(`matte`,a6,t-.1,-.09,.2,.18,.035,1.105,.015)}),arms:X(1,e=>{for(let t of[-1,1])e.add(`matte`,r6,hc(.115,.2),t*.49,.88,.02,{z:t*.1}),l6(e,t*.612,.99,.02);e.add(`matte`,o6,hc(.085,.5),-.03,.73,.28,{z:c6-.1,y:.1}),e.add(`matte`,o6,hc(.085,.44),.05,.74,.37,{z:c6+.22,y:-.1});for(let t of[-1,1])e.add(`matte`,i6,G(.125,1,.95,1.1),t*.42,.74,.17);e.add(`matte`,o6,G(.09,1.15,.85,.8),-.27,.83,.38)}),rest:X(1,e=>{e.add(`matte`,r6,_l(.115,.2),.5,.98,0,{z:.08}),e.add(`matte`,o6,_l(.08,.24),.52,.72,0,{z:.08}),e.add(`matte`,o6,G(.1),.55,.42,.02),l6(e,.64,.9,0)}),point:X(1,e=>{e.add(`matte`,r6,hc(.115,.2).rotateX(c6),0,0,.12),e.add(`matte`,o6,hc(.085,.42).rotateX(c6),0,0,.5),e.add(`matte`,o6,G(.11,1,.95,1.05),0,0,.8),e.add(`matte`,o6,hc(.042,.16).rotateX(c6),0,.03,.96)}),head:X(1,e=>{e.add(`matte`,o6,new P(.15,.17,.12,18),0,.02,0),e.box(`matte`,o6,-.21,-.19,.42,.4,.42,.05,.09),e.box(`matte`,o6,-.225,-.15,.45,.39,.17,.03,.07);for(let t of[-.22,.22])e.add(`matte`,o6,G(.06,.6,1,.9),t,.26,-.01);e.box(`matte`,s6,-.215,-.2,.43,.4,.07,.425,.03),e.box(`matte`,`#a87355`,-.218,-.205,.436,.3,.15,.3,.05),e.add(`matte`,`#e39c70`,G(.045,.9,1.1,1),0,.23,.225);for(let t of[-1,1])e.add(`matte`,s6,hc(.052,.1),t*.075,.155,.225,{z:t*1.25}),e.add(`gloss`,`#10141f`,G(.1,1.05,.9,.4),t*.108,.295,.2),e.add(`gloss`,a6,new R(.1,.013,8,24).scale(1.05,.9,1),t*.108,.295,.215),e.add(`gloss`,`#7fa7e6`,hc(.01,.06),t*.108-.03,.32,.24,{z:-.7}),e.box(`matte`,a6,t*.215-.01,-.02,.02,.22,.02,.305,.006);e.box(`matte`,a6,-.03,.205,.06,.02,.02,.325,.006)}),glass:X(1,e=>{for(let t of[-1,1])e.add(`gloss`,`#10141f`,G(.1,1.05,.9,.42),t*.108,.295,.202)},`gloss`),parcel:X(8,e=>{e.box(`matte`,`#c79560`,-.17,-.12,.34,.24,.2,0,.03),e.box(`matte`,`#e5484d`,-.175,-.025,.35,.05,.205,0,.012),e.box(`matte`,`#fff4e4`,.02,.05,.11,.06,.012,.195,.004),e.add(`matte`,`#4caf50`,hc(.024,.13),-.2,.17,.05,{z:1})})}),instead(e,t){if(e.trait?.is!==`hero`)return;let{eyes:n,suspect:r,open:i,dropped:a}=ve.now,o=H.clock<i,s=n?Math.atan2(n.x-e.x,n.y-e.y):c6,c=t.turn(ve,dt(s,c6-1.15,c6+1.15)),l=K(e.x,0,e.y,{turn:c6});t.put(`body`,l);let u=q(l,0,1.13,.02,{turn:c-c6});if(t.put(`head`,u),t.put(`glass`,u),r||o){t.put(`rest`,l);let e=r?c-c6:.35;t.put(`point`,q(l,-.48,1,.04,{turn:e,lean:-.16}))}else t.put(`arms`,l);for(let e of a){let n=Math.min(1,(e.until-H.clock)*3);t.put(`parcel`,K(e.x,0,e.y,{turn:.5,size:n}))}}}),d6=e({bin:()=>m6,hood:()=>h6,mat:()=>_6,model:()=>v6,stripe:()=>g6}),f6=`#aab3c2`,p6=`#e0b150`;function m6(e){e.box(`matte`,f6,-1.4,0,2.8,.95,.46,0,.05),e.box(`matte`,`#1c2231`,-1.22,.48,2.44,.4,.03,.45,.01),e.box(`matte`,p6,-1.44,.88,2.88,.08,.08,.42,.02);for(let t=0;t<18;t++)e.box(`matte`,`#39435a`,-1.2+t*.135,.44,.11,.02,.3,.46,.006)}var h6=e=>e.box(`matte`,`#ffffff`,-1.42,0,2.84,.46,.8,.46,.1),g6=e=>e.box(`matte`,`#ffffff`,-.05,.455,.1,.02,.4,.68,.01);function _6(e){e.box(`matte`,`#d9dce3`,-1.7,0,3.4,1.42,.05,0,.02),e.box(`matte`,p6,-1.7,0,3.4,.06,.16,.05,.02);for(let t of[-1.7,1.64])e.box(`matte`,p6,t,0,.06,1.42,.16,.05,.02)}var v6=h0({parts:()=>({...tv(3),bin:X(3,m6),hood:X(3,h6),stripe:X(6,g6),mat:X(3,_6),flat:X(220,e=>e.add(`matte`,`#ffffff`,new V(1,.004,1)))}),scene(e){let{road:t,lines:n,stops:r}=ri(),i=([t,n,r,i],a,o)=>e.put(`flat`,K(t+r/2,a,n+i/2,{size:[r,1,i]}),o);for(let e of t)i(e,.006,W.road);for(let e of n)i(e,.014,W.paint);for(let e of r)i(e,.014,W.ink_yellow);for(let{i:t}of yo()){let[n,r]=wo(t),i=t?0:-Math.PI/2,a=t?K(n+1.4,0,r,{turn:i}):K(n+.95,0,r+.95,{turn:i,size:[.68,1,1]});e.put(`bin`,a),e.put(`hood`,a,W[ni[t]].top);for(let a=0;a<=t;a++){let o=(a-t/2)*.24;e.put(`stripe`,t?K(n+1.4+o,0,r,{turn:i}):K(n+.95,0,r+.95,{turn:i}))}e.put(`mat`,t?K(n+4.9,0,r):K(n+.95,0,r+4.8,{turn:i,size:[1.46,1,.67]}))}for(let t of se(gt))nv(e,tn(gt,t),t,gt.knob.each)}}),y6=e({model:()=>eb}),b6=`#aab3c2`,x6=`#e0b150`;function S6(e){for(let t of[-.44,.34])e.box(`matte`,`#ffffff`,t,-.48,.1,.96,.92,0,.03);e.box(`matte`,`#ffffff`,-.44,-.48,.88,.96,.16,.8,.06),e.box(`matte`,`#ffffff`,-.44,-.5,.88,.08,.92,0,.03)}function C6(e){e.box(`matte`,`#1c2231`,-.35,-.46,.7,.9,.8,0,.01);for(let t=0;t<6;t++)e.box(`matte`,`#39435a`,-.34+t*.115,.44,.1,.02,.5,.3,.006);e.box(`metal`,x6,-.46,.46,.92,.05,.07,.88,.02)}function w6(e){let t=ne/2;e.box(`matte`,`#ffffff`,-.31,-t,.62,ne,.09,.17,.03);for(let n of[-.31,.27])e.box(`matte`,`#ffffff`,n,-t,.04,ne,.13,.22,.015);for(let n of[-t,t-.04])e.box(`matte`,`#ffffff`,-.31,n,.62,.04,.13,.22,.015)}function T6(e){e.box(`gloss`,`#2b3247`,-.24,-.38,.48,.76,.1,.07,.02);for(let t of[-.22,.16])for(let n of[-.3,.2])e.box(`gloss`,`#22262f`,t,n,.06,.12,.12,.01,.04);e.box(`matte`,`#c8cfda`,-.27,-.41,.54,.82,.02,.255,.01)}function E6(e){e.box(`matte`,`#e6dfd0`,0,0,O.w,O.d,.08,0,.03)}var eb=h0({parts:()=>({bin:X(3,m6),binHood:X(3,h6),stripe:X(18,g6),mat:X(3,_6),hood:X(6,S6),mouth:X(6,C6),cart:X(9,w6),frame:X(9,T6),pad:X(3,E6),flat:X(160,e=>e.add(`matte`,`#ffffff`,new V(1,.012,1))),glass:new _i(new V(.44,.014,.44),70,bc)}),scene(e){let t=wi(xi),n=(t,n,r,i,a,o)=>e.put(`flat`,K(t+r/2,a,n+i/2,{size:[r,1,i]}),o);for(let r of lt()){let{x:i,y:a}=r,o=ti(r,t);n(i-.3,a-.3,.6,.6,.008,b6),e.put(`glass`,K(i,.012,a),o===null?`#3c475f`:W[ni[o]].top)}for(let r of t){let{pier:t}=r,i=W[ni[t]].top,[a,o]=bo(t);e.put(`pad`,K(a,0,o)),n(a,o+O.d-.07,O.w,.07,.08,i);for(let e=0;e<Ti(xi,r);e++){let r=c(t,e);n(r.x-.22,r.y-.14,.44,.28,.078,`#bfb6a4`)}for(let e of sc(t))n(...e,.012,`#7d879a`);for(let{x:n,y:r,turn:a}of Tn(t)){let t=K(n,0,r,{turn:a});e.put(`hood`,t,i),e.put(`mouth`,t)}for(let n=0;n<x(xi,r);n++){let a=St(t,r.at,n);if(a.hidden)continue;let o=K(a.x,0,a.y,{turn:a.turn});e.put(`cart`,o,i),e.put(`frame`,o)}for(let t of Si(xi,r))e.bag(t.c.c,K(t.x,t.z,t.y,{turn:t.turn}));let[s,l]=wo(t),u=t?0:-Math.PI/2,d=t?K(s+1.4,0,l,{turn:u}):K(s+.95,0,l+.95,{turn:u,size:[.68,1,1]});e.put(`bin`,d),e.put(`binHood`,d,i);for(let n=0;n<=t;n++)e.put(`stripe`,t?K(s+1.4+(n-t/2)*.24,0,l,{turn:u}):K(s+.95,0,l+.95,{turn:u}));e.put(`mat`,t?K(s+4.9,0,l):K(s+.95,0,l+4.8,{turn:u,size:[1.46,1,.67]}))}}}),tb=e({model:()=>rb}),nb=90,rb=h0({parts:()=>({hat:X(nb,e=>{[`#e5484d`,`#ffd23d`,`#2f7de1`,`#ffd23d`].forEach((t,n)=>{let r=new M(.245,8,10,n*Math.PI/2,Math.PI/2,0,Math.PI*.45);e.add(`matte`,t,r,0,1.07,0)}),e.add(`matte`,`#e5484d`,G(.17,1.05,.14,.9),0,1.09,.2),e.add(`matte`,`#2b3247`,hc(.018,.1),0,1.35,0)}),propeller:X(nb,e=>{e.add(`matte`,`#2f7de1`,G(.13,1,.16,.36),.13,0,0,{x:.4}),e.add(`matte`,`#e5484d`,G(.13,1,.16,.36),-.13,0,0,{x:-.4}),e.add(`matte`,`#ffd23d`,G(.035),0,.01,0)})}),extra(e,t,n){n.put(`hat`,t),n.put(`propeller`,q(t,0,1.42,0,{turn:ll?e.x:H.effects.time*14+e.x}))}}),ib=e({model:()=>cb}),ab=[`#ff5a5a`,`#ffd84d`,`#5ae08a`,`#5ab8ff`],ob=16,sb=new Ec({color:`#5df08f`,transparent:!0,opacity:.42,depthWrite:!1,side:2,toneMapped:!1}),cb=h0({parts:()=>({hull:X(1,e=>e.add(`metal`,`#b9c4d8`,new ac([[0,-.42],[.55,-.4],[.75,-.3],[1.5,-.14],[2.02,-.02],[2.1,.04],[2.02,.1],[1.4,.26],[.95,.4],[.85,.42],[0,.42]].map(([e,t])=>new dl(e,t)),56)),`metal`),dome:X(1,e=>e.add(`glass`,`#a8e8ff`,new M(.86,32,16,0,Math.PI*2,0,Math.PI/2),0,.4,0),`glass`,_n.glass),bulb:X(ob,e=>e.add(`glow`,`#ffffff`,G(.1)),`glow`),driver:X(1,e=>{e.add(`matte`,`#7bd67f`,G(.3,1.05,1.1,.95),0,.86,0),e.add(`matte`,`#5fbf66`,G(.2,1,.9,.8),0,.5,0);for(let t of[-.13,.13])e.add(`matte`,hl,G(.1,.8,1.25,.5),t,.88,.25,{z:t*3}),e.add(`matte`,`#ffffff`,G(.022),t+.02,.94,.3);e.add(`matte`,`#2f7d3b`,G(.06,1.2,.3,.5),0,.68,.26)}),leg:X(3,e=>{e.add(`matte`,`#8590a6`,_l(.05,.34),0,0,0),e.add(`matte`,`#8590a6`,G(.17,1,.3,1),0,-.4,0)}),beam:(()=>{let e=X(1,e=>e.add(`glow`,`#ffffff`,new P(.42,1.1,1,32,1,!0),0,-.5,0),`glow`,sb);return e.mesh.castShadow=e.mesh.receiveShadow=!1,e})()}),scene(e){let t=bi.now.ship;if(!t)return;let n=t.is===`parked`,r=t.z+.45+(n?0:.12*Z(3)),i=n?0:.05*Z(2.1),a=n?0:.05*Z(1.7),o=K(t.x,r,t.y,{lean:i,tip:a});e.put(`hull`,o),e.put(`dome`,o),e.put(`driver`,q(o,0,0,0,{turn:Math.PI/4+.4*Z(.8)}));for(let t=0;t<ob;t++){let n=t/ob*Math.PI*2,r=ab[(t+Math.floor(H.effects.time*3))%ab.length];e.put(`bulb`,q(o,Math.cos(n)*1.72,.2,Math.sin(n)*1.72),r)}if(t.z<1)for(let n=0;n<3;n++){let i=n/3*Math.PI*2;e.put(`leg`,K(t.x+Math.cos(i)*.95,r-.24,t.y+Math.sin(i)*.95))}yi(t)&&e.put(`beam`,K(t.x,r-.35,t.y,{size:[1,r-.35,1]}))}}),lb=e({model:()=>fb}),ub=`#4caf50`,db=`#ffd84d`,fb=h0({parts:()=>({robe:X(1,e=>{e.add(`matte`,`#6b45b8`,new P(.2,.33,.6,24),0,.36,0),e.add(`matte`,db,new P(.332,.338,.05,24),0,.085,0),e.add(`matte`,`#f4f5fa`,uc(.17,.46,14),0,.72,.17,{x:Math.PI-.12}),e.add(`matte`,`#f4f5fa`,G(.15,1.2,.6,.7),0,.93,.13),e.add(`matte`,`#5a37a3`,new P(.42,.44,.04,28),0,1.15,0),e.add(`matte`,`#6b45b8`,new P(.13,.25,.32,24),0,1.32,0),e.add(`matte`,`#6b45b8`,uc(.13,.42,20),0,1.65,-.055,{x:-.3}),e.add(`matte`,db,new P(.24,.25,.06,24),0,1.19,0);for(let[t,n,r]of[[.02,1.36,.2],[-.13,1.5,.08],[.15,1.3,.13]])e.add(`matte`,db,new Tt(.045),t,n,r)}),staff:X(1,e=>{e.add(`matte`,`#8a5a35`,hc(.03,1.25),0,.66,0),e.add(`matte`,`#6d4426`,G(.06),0,1.3,0)}),orb:X(1,e=>e.add(`glow`,`#ffe66b`,G(.1)),`glow`),frog:X(8,e=>{e.add(`matte`,ub,G(.33,1.05,.72,1.05),0,.27,0),e.add(`matte`,`#cdeba9`,G(.27,1,.68,.9),0,.22,.12),e.add(`matte`,`#2f7d3b`,G(.2,1.1,.07,.2),0,.3,.32);for(let t of[-.15,.15])e.add(`matte`,ub,G(.12),t,.5,.1);ls(e,.53,.15,.095,.15);for(let t of[-.17,.17])e.add(`matte`,`#2f7d3b`,G(.08,1.1,.4,1.5),t,.035,.27)}),thigh:X(16,e=>{e.add(`matte`,`#3d9444`,G(.16,.7,.9,1.25),0,0,0),e.add(`matte`,`#2f7d3b`,G(.11,.8,.35,1.7),.02,-.13,.08)}),cap:X(8,e=>{e.add(`matte`,`#ffffff`,new P(.13,.15,.1,20),0,.68,.06),e.add(`matte`,`#ffffff`,G(.13,1,.14,.8),0,.64,.2)}),rabbit:X(40,e=>{e.add(`matte`,`#f6f3ee`,G(.17,.95,.95,1.25),0,.19,0),e.add(`matte`,`#f6f3ee`,G(.125),0,.37,.16),e.add(`matte`,`#ffffff`,G(.065),0,.2,-.22);for(let t of[-.055,.055])e.add(`matte`,`#f6f3ee`,hc(.036,.17),t,.57,.12,{x:-.2,z:-t*2}),e.add(`matte`,`#ffb3c4`,hc(.019,.14),t,.57,.147,{x:-.2,z:-t*2}),e.add(`matte`,`#f6f3ee`,G(.055,.8,.6,1.6),t*1.6,.035,.12);e.add(`matte`,`#ff8fa8`,G(.022),0,.37,.285),ec(e,.41,.25,.02,.06)})}),extra(e,t,n){if(e.trait?.is!==`wizard`)return;n.put(`robe`,t);let r=q(t,.37,0,.12,{lean:.06,tip:-.06});n.put(`staff`,r),n.put(`orb`,q(r,0,1.42+.02*Z(3),0,{size:1+.25*Z(9)}))},instead(e,t){let n=e.path.length?Math.abs(Math.sin(e.step*1.6)):Math.max(0,Z(3,e.skin)-.8),r=t.stand(e,n*.42,{lean:-n*.3,size:1.2});t.put(`frog`,r),t.put(`cap`,r,W[e.shirt].top);for(let e of[-1,1])t.put(`thigh`,q(r,e*.3,.17,-.12,{lean:n*1.1,turn:e*.35}))},critter(e,t){let n=e.path.length?Math.abs(Math.sin(e.step*1.6)):0;t.put(`rabbit`,t.stand(e,n*.28,{lean:.25-n*.5,size:1.1}))}}),pb=Object.assign({"../mods/bag-cannon/model.ts":g0,"../mods/baggage-tug/model.ts":v0,"../mods/bathrooms/model.ts":iv,"../mods/bear/model.ts":xv,"../mods/biting-bags/model.ts":Ev,"../mods/captain-biscuit/model.ts":py,"../mods/carousel/model.ts":xy,"../mods/dolores/model.ts":m2,"../mods/geese/model.ts":g2,"../mods/ghost/model.ts":v2,"../mods/hall-train/model.ts":x2,"../mods/hatching-bags/model.ts":r4,"../mods/luggage-beast/model.ts":s4,"../mods/moving-walkway/model.ts":u4,"../mods/multiplying-bags/model.ts":t3,"../mods/precheck/model.ts":o3,"../mods/raccoon-pilots/model.ts":p3,"../mods/runaway-bags/model.ts":v3,"../mods/self-bag-drop/model.ts":T3,"../mods/sergeant-stone/model.ts":n6,"../mods/terminal-tugs/model.ts":d6,"../mods/tunnel-carts/model.ts":y6,"../mods/twins/model.ts":tb,"../mods/ufo/model.ts":ib,"../mods/wizard/model.ts":lb}),mb={};for(let[e,t]of Object.entries(pb))mb[e.split(`/`).at(-2)]=t.model;var hb=e=>e in mb,gb=class{tools;group=new ic;sets=new Map;dt=0;constructor(e){this.tools=e}stage(e){let t=this.sets.get(e);t||(this.sets.set(e,t=new pl(mb[e].parts())),this.group.add(t.group));let{parts:n}=t,{dt:r}=this,i=(e,t)=>_s(e,t,r),a=e=>{let t=e.path[0],n=t&&Math.hypot(t.x-e.x,t.y-e.y)>.02;return i(e,n?Math.atan2(t.x-e.x,t.y-e.y):Math.PI/4)};return{...this.tools,dt:r,turn:i,heading:a,put:(e,t,r)=>n[e].put(t,r?el(r):void 0),stand:(e,t=0,n)=>K(e.x,t,e.y,{turn:a(e),...n})}}run(e,t){let n=e&&il(e);n&&n.on&&mb[e]&&vl(n,()=>t(mb[e],this.stage(e)),void 0)}begin(e){this.dt=e;for(let e of this.sets.values())e.clear()}critter(e){this.run(e.mod,(t,n)=>t.critter?.(e,n))}instead(e){this.run(e.trait?.mod,(t,n)=>t.instead?.(e,n))}extra(e,t){this.run(e.trait?.mod,(n,r)=>n.extra?.(e,t,r))}bag(e,t){this.run(e.mod,(n,r)=>n.bag?.(e,t,r))}end(){for(let{id:e}of I())this.run(e,(e,t)=>e.scene?.(t));for(let e of this.sets.values())e.done()}dispose(){for(let e of this.sets.values())e.dispose();this.group.removeFromParent()}},_b=new Sa,vb=new Sa,yb=class{copies=new pl({case:new _i(new wn(.42,.3,.26,3,.05).translate(0,.15,0),420),trim:new _i(function(){let e=new ol;for(let t of[-.11,.11])e.add(`matte`,`#2b3247`,new wn(.035,.312,.272,1,.012),t,.15,0);return e.add(`matte`,`#2b3247`,new R(.05,.014,6,12,Math.PI),0,.3,0),e.geometry(`matte`)}(),420,_n.matte),tall:new _i(new wn(.28,.4,.18,3,.05).translate(0,.27,0),420),pull:new _i(function(){let e=new ol;for(let t of[-.07,.07])e.add(`matte`,`#59637a`,new P(.011,.011,.36,6),t,.58,.07);e.add(`matte`,`#2b3247`,new V(.18,.03,.03),0,.76,.07);for(let t of[-.1,.1]){let n=new P(.04,.04,.03,10);e.add(`matte`,`#22262f`,n,t,.04,.06,{z:Math.PI/2})}for(let t of[.2,.36])e.add(`matte`,`#2b3247`,new wn(.29,.02,.19,1,.008),0,t,0);return e.geometry(`matte`)}(),420,_n.matte),carrier:new _i(function(){let e=new ol;e.box(`matte`,`#fbf6ea`,-.22,-.15,.44,.3,.34,0,.06),e.box(`matte`,`#2b3247`,-.14,.142,.28,.02,.2,.06,.01);for(let t of[-.05,.05])e.box(`matte`,`#ffd84d`,t-.02,.158,.04,.01,.05,.15,.004);return e.geometry(`matte`)}(),12,_n.matte),cart:new _i(function(){let e=new ol;e.box(`matte`,`#aab3c2`,-.34,.28,.68,.62,.06,.12,.02),e.box(`matte`,`#ef8435`,-.34,.27,.68,.05,.55,.14,.02);for(let t of[-.26,.26])for(let n of[.36,.82]){let r=new P(.07,.07,.05,12);e.add(`matte`,`#22262f`,r,t,.07,n,{z:Math.PI/2})}return e.geometry(`matte`)}(),12,_n.matte)});group=this.copies.group;begin(){this.copies.clear()}flat(e,t,n,r,i=!1){_b.makeRotationY(i?Math.PI/2:0).setPosition(t+.21,r,n+.13),this.put(e,_b)}put(e,t){this.copies.parts.case.put(t,el(W[e].top)),this.copies.parts.trim.put(t)}trolley(e,t){_b.multiplyMatrices(e,vb.makeRotationX(.32).setPosition(.2,0,-.4)),this.copies.parts.tall.put(_b,el(W[t].top)),this.copies.parts.pull.put(_b)}cart(e){this.copies.parts.cart.put(e)}carried(e,t,n,r){let i=r?n%2?.16:-.16:0,a=r?.18+Math.floor(n/2)*.31:.42+n*.31;return vb.makeRotationY(r?Math.PI/2:0).setPosition(i,a,r?.6:.36),_b.multiplyMatrices(e,vb),this.put(t,_b),_b}belts(e){for(let{b:t,x:n,y:r,z:i,desk:a}of oi())t.pet?this.copies.parts.carrier.put(_b.makeTranslation(n+.21,i,r+.15)):(this.flat(t.c,n,r,i,!a),t.mod&&e(t,_b));if(Y.rooms.curb.built)for(let{b:e,x:t,y:n,z:r}of ii())this.flat(e.c,t,n,r,!0);for(let e of H.planes)for(let{b:t,x:n,y:r,z:i}of ai(e.id))this.flat(t.c,n,r,i)}end(){this.copies.done()}dispose(){this.copies.dispose()}},bb=Math.PI/6,xb=new U(Math.cos(bb)/Math.SQRT2,Math.sin(bb),Math.cos(bb)/Math.SQRT2),Sb=Math.cos(bb)*Math.SQRT2;function Cb(e){let t=new ol;return e(t),t.build()}function wb(e){let{built:t,gear:n,staff:r,seats:i,shops:a,bays:o}=Y.rooms[e];if(!t)return`closed`;if(z(e))return`gate|${r.length}|${n>=3}|${i}|${a}`;switch(e){case`checkin`:return`checkin|${r.length}|${Math.min(4,Math.ceil(n/2))}`;case`baggage`:return`baggage|${Math.min(3,Math.ceil(n/3))}`;case`security`:return`security|${n>5}|${r.map((e,t)=>!!we(`scanner`,t)).join()}`;case`cafe`:case`grill`:case`inspect`:return String(r.length);case`cruise`:return`cruise|${r.length}|${n>=3}`;case`passport`:case`transfer`:return String(r.length);case`dutyfree`:return String(Math.min(4,Math.floor(n/2)));case`curb`:return String(o);case`lounge`:return String(Ss(`bathrooms`));default:return`open`}}var Tb=class{canvas=document.createElement(`canvas`);lost=!1;modeled=hb;renderer;scene=new l;camera=new wc(-1,1,1,-1,1,400);light=new hs(this.scene);cases=new yb;strange=new gb({bag:(e,t)=>this.cases.put(e,t),plane:e=>this.planes.get(e.id)?.place()??null});people=new o1(this.cases,this.strange);moving=new l_;bits=new gc(vi);harbor=null;cars=new rg;pets=new c1;planes=new Map;still=new Map;bridges=new Map;boards=[];trees=null;dish=null;pools=null;airport=null;palette=``;landscape=``;poolKey=``;size=``;constructor(){this.canvas.id=`world`,this.renderer=new Sh({canvas:this.canvas,antialias:!0,powerPreference:`high-performance`}),this.renderer.toneMapping=7,this.renderer.shadowMap.type=1;let e=new td(this.renderer),t=new Ch;this.scene.environment=e.fromScene(t,.04).texture,t.dispose(),e.dispose(),this.canvas.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.lost=!0});for(let e of this.crowds())this.scene.add(e.group)}crowds(){let{people:e,cases:t,strange:n,cars:r,pets:i,moving:a,bits:o}=this;return[e,t,n,r,i,a,o]}render(e,t){this.fit(t),this.rebuild(),this.light.set(t.hour),this.pools?.set(this.light.night);for(let t of H.planes){let n=this.planes.get(t.id);n||(this.planes.set(t.id,n=new S1(t)),this.scene.add(n.group)),n.update(t,e,H.effects.time),this.bridges.get(t.id)?.update(t)}this.strange.begin(e),this.cases.begin(),this.people.update(e),this.cases.belts((e,t)=>this.strange.bag(e,t)),this.strange.end(),this.cases.end(),this.cars.update(),this.pets.update(),this.moving.update(),this.harbor?.update(),this.bits.update(H.effects.bits);for(let e of this.boards)e.update();if(this.dish){let{look:e}=be,t=H.effects.time;this.dish.rotation.y=e===`country`?.5+Math.sin(t*.7)*.3:t*(e===`seaside`?.5:1.2),this.dish.visible=e!==`seaside`||this.light.night>.1}this.aim(),this.renderer.render(this.scene,this.camera)}aim(){let{x:e,y:t}=hi(mi/2,pi/2),n=new U(e,0,t),r=gi*Math.SQRT2,i=mi/2/r,a=pi/2/r;Object.assign(this.camera,{left:-i,right:i,top:a,bottom:-a}),this.camera.updateProjectionMatrix(),this.camera.position.copy(n).addScaledVector(xb,160),this.camera.lookAt(n),this.light.follow(n,Math.max(i,a*1.5)+7)}fit({sharp:e,shadows:t}){let n=`${mi}x${pi}@${e}`;this.size!==n&&(this.size=n,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e)),this.renderer.setSize(mi,pi,!1)),this.renderer.shadowMap.enabled=t}keep(e,t,n){let r=this.still.get(e);if(r?.key===t)return;let i=n();r&&y(r.group),this.still.set(e,{key:t,group:i}),this.scene.add(i)}rebuild(){(this.airport!==Y||this.palette!==W.grass)&&(this.clear(),this.airport=Y,this.palette=W.grass);let e=po(),t=H.planes.filter(e=>hn(e.id)).map(e=>e.id),n=yo(e).map(e=>e.deep),r=[Y.town,e,j(),...n,...t].join(`|`);r!==this.landscape&&(this.keep(`outside`,r,()=>Cb(t=>function(e,t){for(let[n,r]of T_(t))pg(e,n,r);if(be.look===`country`)return function(e,t){{let n=bn(t);for(let t=Ts.from;t<Ts.to+.1&&(e.box(`matte`,W.post.top,n,t,.14,.14,.8,0,.03),!(t+Ts.step>Ts.to+.1));t+=Ts.step)for(let r of[.26,.56])e.box(`matte`,W.post.left,n+.04,t+.08,.06,Ts.step,.1,r,.02)}for(let[n,r]of Ci(t))v_(e,n,r);(function(e,t){let{y:n,w:r,d:i,h:a,roof:o}=it,s=n+i/2;e.box(`matte`,W.red.top,t,n,r,i,a,0,.03);for(let o=.3;o<r;o+=.42)e.box(`matte`,W.red.left,t+o,n+i-.005,.03,.02,a-.05,.02,.005);for(let o=.3;o<i;o+=.42)e.box(`matte`,W.red.left,t+r-.005,n+o,.02,.03,a,.02,.005);let c=new P(.01,i/Math.SQRT2,o,4,1);c.rotateY(Math.PI/4).scale(1,1,1),c.scale((r-.04)/i,1,1),e.add(`matte`,W.red.left,c,t+r/2,a+o/2-.02,s);for(let n of[.02,r-.14])for(let r=0;r<9;r++){let c=r/9*o,l=i*(1-(r+.5)/9);e.box(`matte`,W.red.top,t+n,s-l/2,.12,l,o/9+.01,a+c,.004)}let l=Math.atan2(o,i/2),u=Math.hypot(o,i/2)+.4;for(let n of[-1,1])e.add(`matte`,n<0?W.trim.top:W.trim.left,new V(r+.5,.1,u),t+r/2,a+o/2-.02,s+n*(i/4+.09),{x:n*l});let d=n+i+.03,f=t+r/2;e.box(`matte`,W.red.right,f-.75,d-.03,1.5,.05,1.5,0,.01);for(let t of[-.78,0,.72])e.box(`matte`,`#fbf6ea`,f+t,d,.08,.05,1.54,0,.01);for(let t of[0,1.48])e.box(`matte`,`#fbf6ea`,f-.78,d,1.58,.05,.08,t,.01);for(let t of[-.37,.38])for(let n of[1.12,-1.12])__(e,`#fbf6ea`,f+t,.77,d+.02,1.6,n);e.box(`matte`,`#fbf6ea`,t+r-.02,s-.4,.06,.8,.8,1.9,.01),e.box(`lit`,`#6b4a2f`,t+r+.02,s-.31,.04,.62,.62,1.99,.01)})(e,t+it.away),function(e,t,n){e.box(`gloss`,W.red.top,t,7.16,1,.48,.42,.4,.08),e.box(`matte`,W.dark.top,t-.5,7.08,.6,.64,.14,.42,.04),e.box(`matte`,W.dark.top,t-.42,7.2,.1,.4,.4,.56,.03),e.add(`metal`,`#3a4050`,new P(.035,.035,.5,8),t+.7,1.02,7.5);for(let r of[-1,1]){let i=new P(.46,.46,.2,24).rotateX(g_);e.add(`matte`,`#22262f`,i,t-.25,.46,n+r*.44);let a=new P(.22,.22,.22,18).rotateX(g_);e.add(`gloss`,W.yellow.top,a,t-.25,.46,n+r*.44);let o=new P(.24,.24,.15,20).rotateX(g_);e.add(`matte`,`#22262f`,o,t+.82,.24,n+r*.32);let s=new P(.11,.11,.17,14).rotateX(g_);e.add(`gloss`,W.yellow.top,s,t+.82,.24,n+r*.32)}}(e,t+it.away-2.4,7.4);let n=un(t);n&&function(e,t,n){for(let r=0;r<4;r++)e.box(`matte`,W.wood.top,t-.38+r*.195,n-.9,.18,1.8,.06,.48,.015);for(let r of[-.76,.5])e.box(`matte`,W.wood.top,t+r,n-.85,.26,1.7,.06,.26,.02);for(let r of[-.62,.52]){e.box(`matte`,W.post.left,t-.72,n+r,1.44,.08,.07,.2,.015);for(let i of[.42,-.42])e.add(`matte`,W.post.left,new V(.09,.56,.08),t+i*.7,.24,n+r+.04,{z:i})}e.box(`matte`,W.red.top,t-.18,n-.3,.36,.44,.22,.54,.05),e.box(`matte`,`#fbf6ea`,t-.19,n-.31,.38,.46,.05,.74,.02),e.add(`gloss`,`#ffd257`,new P(.06,.05,.13,14),t+.1,.6,n+.42),cg(e,t-.62,n-2,1.1),cg(e,t-.62,n+2.3,1.1)}(e,...n),function(e,t,n){for(let r of[-.62,.62])for(let i of[-.62,.62]){let a=new P(.07,.09,3.1,10);e.add(`matte`,W.post.top,a,t+r,1.55,n+i)}for(let r of[.75,2.05])for(let i of[.72,-.72])__(e,W.post.left,t,r,n+.62,1.7,i),e.add(`matte`,W.post.left,new V(.07,.09,1.7),t+.62,r,n,{x:i});e.box(`matte`,W.trim.top,t-.98,n-.98,1.96,1.96,.14,3.05,.03),e.box(`matte`,W.wood.top,t-.78,n-.78,1.56,1.56,.46,3.18,.02);for(let r of[3.3,3.45,3.6])e.box(`matte`,W.wood.right,t-.785,n+.775,1.57,.012,.025,r,.004),e.box(`matte`,W.wood.right,t+.775,n-.785,.012,1.57,.025,r,.004);e.box(`lit`,`#7fb6e4`,t-.74,n-.74,1.48,1.48,.62,3.63,.02);for(let r of[-.77,.67])for(let i of[-.77,.67])e.box(`matte`,W.post.top,t+r,n+i,.1,.1,.66,3.62,.01);for(let[r,i,a,o]of[[-.95,.9,1.9,.05],[.9,-.95,.05,1.9]])e.box(`matte`,W.post.top,t+r,n+i,a,o,.06,3.55,.01);for(let r of[-.92,-.3,.3,.88])e.box(`matte`,W.post.top,t+r,n+.9,.05,.05,.4,3.18,.01),e.box(`matte`,W.post.top,t+.9,n+r,.05,.05,.4,3.18,.01);let r=new dn(1.5,.85,4).rotateY(Math.PI/4);e.add(`matte`,W.trim.top,r,t,4.68,n),e.add(`metal`,W.steel.top,new P(.025,.03,.8,8),t,5.4,n),e.add(`glow`,`#ff4a4a`,new M(.08,10,8),t,5.82,n)}(e,...ss(t));let[r,i]=et;e.add(`metal`,W.steel.top,new P(.04,.06,2.7,10),r,1.35,i);for(let t=-30;t<70;t+=4)for(let n of[ce-.1,ce+3.7])e.add(`glow`,`#ffd97a`,new at(.09,1),t+1.4,.08,n)}(e,t);if(be.look===`seaside`)return function(e,t){for(let[t,n]of C_())pg(e,t,n);for(let t of Tl)S_(e,t);for(let[n,r]of ul(t))b_(e,n,r);fe(t).forEach(([t,n],r)=>function(e,t,n,r){let i=x_[r%4];e.add(`matte`,`#fbf6ea`,new P(.025,.025,1.1,8),t,.55,n);for(let r=0;r<8;r++){let a=new dn(.68,.3,4,1,!0,r*Math.PI/4,Math.PI/4+.01);e.add(`gloss`,r%2?`#ffffff`:i,a,t,1.12,n)}e.box(`matte`,i,t+.5,n-.15,.48,1,.025,0,.01),e.box(`matte`,`#ffffff`,t+.5,n+.1,.48,.12,.027,.001,.01)}(e,t,n,r)),function(e){let[t,n]=Eo;for(let r=0;r<9;r++){let i=r/9*Math.PI*2,a=new at(.42+r%3*.13,0).scale(1,.7,1);e.add(`matte`,r%2?`#a7a297`:`#bdb7a9`,a,t+Math.cos(i)*1.15,.12,n+Math.sin(i)*1.15,{y:r})}e.add(`matte`,`#e9e2d2`,new P(1.05,1.15,.35,28),t,.17,n);for(let r=0;r<6;r++){let[i,a]=[.8-r*.055,.8-(r+1)*.055];e.add(`gloss`,r%2?`#ffffff`:`#ea5145`,new P(a,i,.78,32),t,.35+.78*(r+.5),n)}e.add(`matte`,W.trim.top,new P(.82,.62,.16,28),t,5.109999999999999,n);for(let r=0;r<12;r++){let i=r/12*Math.PI*2;e.add(`metal`,`#ffffff`,new P(.018,.018,.3,6),t+Math.cos(i)*.76,5.329999999999999,n+Math.sin(i)*.76)}e.add(`glass`,`#dff0ff`,new P(.42,.42,.66,24),t,5.51,n),e.add(`glow`,`#ffe9a3`,new P(.16,.16,.4,16),t,5.4799999999999995,n),e.add(`gloss`,`#ea5145`,new dn(.62,.42,28),t,6.049999999999999,n),e.add(`metal`,W.steel.top,new M(.07,12,8),t,6.299999999999999,n)}(e);for(let t=-30;t<ps;t+=4){for(let n of[xe-.1,xe+2.7])e.add(`glow`,`#4aa3ff`,new at(.09,1),t,.06,n);for(let n of[ce-.1,ce+3.7])e.add(`glow`,`#ffd04a`,new at(.1,1),t,.07,n)}let n=fc();if(!(n<=17||t<=30)){for(let t=18;t<n;t+=2.4)e.add(`matte`,`#9a7850`,new P(.13,.15,.6,10),no.x-.05,.1,t);for(let r=10.6;r<n;r+=2)e.add(`matte`,`#e3ddcd`,new P(.17,.19,.34,12),t+.72,.02,r);for(let n of H.planes){if(!z(n.id)||!hn(n.id))continue;let[r,i]=ho(n.id);e.box(`matte`,W[n.c].top,r+.38,i-.55,.7,1.1,.8,0,.08),e.box(`matte`,`#1c2231`,r+.36,i-.4,.03,.8,.5,.14,.01);for(let t=0;t<6;t++)e.box(`matte`,`#39435a`,r+.34,i-.38+t*.13,.02,.11,.3,.32,.006);e.box(`matte`,W.steel.top,r+.05,i+1.55,.95,1.5,.12,0,.03),e.box(`matte`,W.grey.left,t+.6,i+1.3,2.5,.62,.3,.1,.04),e.box(`matte`,`#232a3a`,t+.6,i+1.35,2.5,.52,.03,.39,.01)}for(let t=-22;t<66;t+=5.5)for(let n of[_.from,_.to])e.add(`gloss`,`#ff7a3d`,new mt(.13,.12,4,14),n,.12,t),e.add(`glow`,`#ffe9a3`,new M(.05,8,6),n,.36,t)}}(e,t);{let n=e;ft.forEach((e,t)=>p_(n,e,t));for(let[e,r]of yt(t))h_(n,e,r);for(let[e,t,r,i]of d)n.box(`matte`,W.green.left,e,t,r,i,.5,0,.12);(function(e){let[t,n]=nl;e.add(`matte`,d_,new P(1.95,2.05,.4,48),t,.2,n),e.add(`gloss`,`#7fcbe8`,new P(1.7,1.7,.04,48),t,.41,n),e.add(`metal`,u_,new R(1.86,.05,8,60).rotateX(Math.PI/2),t,.42,n),e.add(`matte`,d_,new P(.2,.34,1.2,20),t,.9,n),e.add(`metal`,u_,new P(.78,.3,.22,32),t,1.5,n),e.add(`gloss`,`#9fdcf2`,new P(.68,.68,.03,32),t,1.62,n),e.add(`glass`,`#dff6ff`,new P(.06,.12,.9,12),t,2.05,n);for(let r=0;r<12;r++){let i=r/12*Math.PI*2,a=new R(.46,.022,6,12,Math.PI*.8).rotateY(-i);e.add(`gloss`,`#e9faff`,a,t+Math.cos(i)*1.1,.95,n+Math.sin(i)*1.1)}})(n),function(e){let[t,n]=_c;e.box(`matte`,d_,t-1.25,n-.95,2.5,1.9,.32,0,.05),e.box(`matte`,`#e2d9c6`,t-1,n-.7,2,1.4,.4,.32,.04),e.box(`matte`,W.trim.top,t-.5,n+.695,1,.03,.22,.42,.01),e.box(`metal`,u_,t-.95,n-.4,1.9,.8,1.4,.72,.16);for(let r of[-.55,.4])e.box(`metal`,`#a87a2c`,t+r,n-.42,.15,.84,1.42,.71,.03);e.box(`metal`,`#fff0c4`,t-.12,n+.4,.24,.05,.16,1.5,.02);let r=new R(.3,.055,10,24,Math.PI);e.add(`metal`,`#a87a2c`,r,t,2.1,n),e.box(`gloss`,`#fff8e8`,t+.62,n+.44,.26,.02,.36,1.25,.008)}(n);for(let[e,t]of re){n.box(`matte`,W.wood.top,e-.2,t-.65,.42,1.3,.07,.26,.02);for(let r of[-.5,.42])n.box(`metal`,W.trim.top,e-.16,t+r,.34,.08,.27,0,.02)}for(let[e,t]of k)n.add(`metal`,u_,new P(.035,.05,3.1,10),t,1.55,wt),n.add(`metal`,u_,new M(.08,12,8),t,3.12,wt),n.box(`gloss`,W[e].top,t+.04,wt-.012,.95,.024,.6,2.4,.01);j()&&function(e,t){for(let n=0;n<t;n++){let[t,r]=lo(n);e.box(`metal`,W.steel.top,t,r,1.5,.95,.46,0,.05),e.box(`matte`,`#1c2231`,t+.14,r+.08,1.22,.42,.03,.45,.01),e.box(`metal`,u_,t-.03,r+.5,1.56,.48,.85,.42,.08),e.box(`matte`,W.trim.top,t+.3,r+.97,.9,.03,.5,.62,.04);for(let i=0;i<=n;i++)e.box(`glow`,`#ffffff`,t+.71+(i-n/2)*.2,r+.995,.09,.012,.34,.7,.01);for(let n=0;n<9;n++)e.box(`matte`,`#39435a`,t+.2+n*.125,r+.485,.1,.02,.3,.46,.006)}}(n,yo(t).length),function(e,t){let n=rn(t);if(!n)return;let{x:r,y:i,w:a,d:o}=n;for(let t=i+1;t<i+o;t+=8.2)for(let n of[.7,a-1.1])e.box(`matte`,`#d8cfbf`,r+n,t,.4,.4,1.9,0,.02),e.box(`metal`,`#a3623c`,r+n+.17,t+.17,.05,.05,.5,1.9,.01);e.box(`matte`,`#d8cfbf`,r+.6,i+9,a-1.2,.35,.3,1.9,.03),function(e,t,n){let r=`#ffc83c`;for(let[i,a]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]])e.box(`matte`,r,t+i-.035,n+a-.035,.07,.07,8.4,0,.01);for(let i=0;i<12;i++)e.add(`matte`,r,new V(.42,.05,.05),t,.4+i*.7,n+.16,{z:i%2?.7:-.7});e.box(`matte`,r,t-.14,n-2,.28,8.6,.26,8.4,.02),e.box(`matte`,`#8a93a5`,t-.36,n-2.2,.72,.9,.7,7.9,.04),e.box(`pane`,`#9fc8ea`,t+.16,n+.1,.42,.5,.55,7.8,.05),e.box(`metal`,`#5d6578`,t-.02,n+5.4,.04,.04,4.8,3.6,.01),e.box(`matte`,`#d8cfbf`,t-.9,n+5.2,1.8,.42,.5,3.1,.03)}(e,r+a/2,i+16.5);for(let[t,n]of[[2,5],[7.4,13],[3,27],[7,34]])lg(e,r+t,i+n);for(let t of[22,31])e.box(`matte`,W.wood.top,r+2,i+t,2.4,1.4,.7,0,.03);for(let t=0;t<o;t+=2)for(let n of[-.5,a+.4])e.box(`matte`,t%4?`#ffffff`:`#ff8f3f`,r+n,i+t,.08,1.9,.5,.3,.02),e.box(`metal`,`#8a93a5`,r+n,i+t,.08,.08,.85,0,.02)}(n,t);let r=oo(t);r<t&&function(e,t){for(let[n,r]of Tr(t))e.box(`matte`,d_,n-.65,r-.65,1.3,1.3,.34,0,.06),e.box(`metal`,u_,n-.67,r-.67,1.34,1.34,.05,.3,.02),h_(e,n,r,1.25),fg(e,n-.25,r+.2,.7);e.add(`matte`,d_,new P(.75,.85,.3,32),t+5,.15,4.6),e.add(`metal`,u_,new P(.06,.1,.5,12),t+5,.5,4.6),e.add(`gloss`,`#4aa3dd`,new M(.62,28,20),t+5,1.25,4.6);for(let n=0;n<7;n++){let[r,i]=[n*1.9,Math.sin(n*2.3)*.8],a=new M(.24,10,8).scale(1,1,.25);a.translate(0,0,.55).rotateX(-i).rotateY(r),e.add(`matte`,`#6cc47f`,a,t+5,1.25,4.6)}e.add(`metal`,u_,new R(.74,.03,8,40),t+5,1.25,4.6,{y:.6})}(n,r),function(e){let{x:t,y:n,tall:r}=wl;e.add(`matte`,d_,new P(.55,.85,r,28),t,r/2,n);for(let r=0;r<4;r++)e.add(`metal`,u_,new P(.82-r*.07,.83-r*.07,.08,28),t,1+r*1.4,n);e.add(`metal`,u_,new P(1.4,.65,.5,28),t,r+.15,n),e.add(`lit`,`#7fb6e4`,new P(1.42,1.18,.95,16),t,r+.85,n),e.add(`matte`,d_,new P(1.3,1.55,.22,28),t,r+1.4,n),e.add(`metal`,W.steel.top,new P(.04,.05,.8,8),t,r+1.8,n)}(n);for(let e=-30;e<98;e+=4){for(let t of[-1.5,1.5])n.add(`glow`,`#4aa3ff`,new at(.09,1),e,.06,46+t);for(let t of[52,os])for(let r of[-2.1,2.1])n.add(`glow`,`#ffd04a`,new at(.1,1),e,.07,t+r)}}}(t,e))),this.trees?.dispose(),this.dish&&y(this.dish),this.trees=function(){let e=e=>{let t=new ol;return e(t),t.geometry(`matte`)},t=xr(),n=new pl({leafy:new _i(e(ug),t.length+12,_n.matte),pine:new _i(e(dg),t.length+12,_n.matte)}),r=new Sa,i=(e,t,i,a)=>{let o=new an().setFromAxisAngle(new U(0,1,0),t*7+i);r.compose(new U(t,0,i),o,new U(a,a*(.92+t*3%1*.12),a)),n.parts[e].put(r,el(w_[Math.abs(Math.floor(t*5+i*3))%w_.length]))};if(be.look===`seaside`)return n.done(),n;for(let e of t)i(e.pine?`pine`:`leafy`,e.x,e.y,e.size);for(let[e,t,n]of br())i(`pine`,e,t,n);return n.done(),n}(),this.dish=be.look===`country`?function(){let e=new ol,t=.08;for(let n=0;n<5;n++){let[r,i]=[.24-n*.032,.24-(n+1)*.032],a=new P(i,r,.32,18,1,!0).rotateZ(-g_);e.add(`gloss`,n%2?`#ffffff`:`#ff7a3d`,a,t+.16,-.03*n,0),t+=.32}let n=e.build();return n.position.set(et[0],2.62,et[1]),n}():be.look===`seaside`?function(){let e=new ol;for(let t of[0,Math.PI]){let n=new P(.95,.12,9,20,1,!0).rotateZ(-y_).translate(4.6,0,0).rotateY(t);e.add(`glass`,`#fff3b8`,n)}let t=e.build();return t.position.set(Eo[0],5.48,Eo[1]),t}():function(){let e=new ol;e.box(`metal`,`#cfd6e2`,-.6,-.06,1.2,.12,.36,0,.05),e.add(`glow`,`#ff4a4a`,new M(.09,10,8),0,.48,0);let t=e.build();return t.position.set(wl.x,wl.tall+2.15,wl.y),t}(),this.scene.add(this.trees.group,this.dish),be.look===`seaside`&&!this.harbor&&this.scene.add((this.harbor=new e_).group),this.landscape=r),this.keep(`floor`,`${r}|${function(){let e=vt(Y.rooms).map(([e,t])=>t.built&&`${e}${t.shops>0}`),{bays:t,spaces:n}=Y.rooms.curb;return[...e,t,n,...H.planes.map(e=>e.id)].join(`|`)}()}`,sg),this.keep(`walls`,gr(e),()=>Cb(t=>function(e,t){let n=be.look===`country`,r=be.look===`modern`,i=n?W.post.top:W.white.top,a=n?`matte`:`metal`;for(let{x:n,y:o,long:s,across:c,tall:l}of gr(t)){let t=(t,r,i,a,u)=>{let d=l?-.08-i/2:-i/2;c?e.box(t,r,n+d,o,i,s,a,u,.012):e.box(t,r,n,o+d,s,i,a,u,.012)};l?(t(`matte`,i,.18,.3,0),t(`glass`,W.sky,.04,hr-.5,.3),r?t(`metal`,W.gold.top,.26,.2,hr-.2):t(`matte`,W.trim.top,.26,.2,hr-.2),c?e.box(a,i,n-.12,o-.03,.08,.06,hr-.4,.25,.01):e.box(a,i,n-.03,o-.12,.06,.08,hr-.4,.25,.01)):(t(`matte`,i,.13,.12,0),t(`glass`,W.sky,.04,mr-.12,.12),t(a,i,.07,.05,mr))}for(let[n,a]of uo(t)){e.box(`matte`,i,n-.15,a-.15,.3,.3,1.7,0,.06);let t=r?W.gold.top:W.trim.top;e.box(r?`metal`:`matte`,t,n-.21,a-.21,.42,.42,.12,1.7),e.box(r?`metal`:`matte`,t,n-.19,a-.19,.38,.38,.1)}let o=yo(t),s=(t,n,r,i)=>e.box(`matte`,W.trim.top,t,n,r,i,.06,0,.01);s(0,16.98,o[0]?o[0].x:t,.06);for(let e of o)s(e.x+10-.02,be.front,.06,e.deep-be.front)}(t,e)));let i=[];for(let[t,n]of vt(Y.rooms))if(go(t,e))this.keep(t,wb(t),()=>Cb(e=>m0(e,t))),n.built&&t!==`curb`&&i.push(t);else{let e=this.still.get(t);e&&(y(e.group),this.still.delete(t))}let a=`${r}|${i.join()}|${H.planes.map(e=>e.stand).join()}`;a!==this.poolKey&&(this.pools&&(y(this.pools.group),this.pools.dispose()),this.pools=new e1(e),this.scene.add(this.pools.group),this.poolKey=a);for(let e of H.planes){let{id:t}=e;if(this.bridges.has(t))continue;let n=new tg(e),r=new xg(t);this.bridges.set(t,n),this.boards.push(r),this.scene.add(n.group,r.group)}}clear(){for(let{group:e}of this.still.values())y(e);this.still.clear(),this.trees?.dispose(),this.harbor?.dispose(),this.harbor=null,this.dish&&y(this.dish),this.pools&&(y(this.pools.group),this.pools.dispose()),this.trees=this.dish=this.pools=null,this.landscape=this.poolKey=``;for(let{group:e}of this.bridges.values())y(e);for(let e of this.boards)y(e.group),e.dispose();for(let e of this.planes.values())e.dispose();this.planes.clear(),this.bridges.clear(),this.boards=[]}dispose(){this.clear();for(let e of this.crowds())e.dispose();this.light.dispose(),this.scene.environment?.dispose(),this.renderer.dispose(),this.canvas.remove()}};export{Sb as RISE,Tb as World};