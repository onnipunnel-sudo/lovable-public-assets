import{$t as Oe,E as Re,Ht as Ie,_n as G,_t as Ae,bn as te,dn as ke,en as p,et as z,fn as se,ft as He,gn as u,ht as V,k as ie,l as U,m as Le,p as W,pt as Ge,r as Ve,tt as De,u as de}from"./three.module-DetMKBYr.js";try{(function(){var e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="8a080e86-532a-43ee-a48a-19ccf667c12c",e._sentryDebugIdIdentifier="sentry-dbid-8a080e86-532a-43ee-a48a-19ccf667c12c")})()}catch{}var ae={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},N=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Qe=new He(-1,1,1,-1,0,1),We=class extends de{constructor(){super(),this.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Re([0,2,0,0,2,0],2))}},Ke=new We,pe=class{constructor(e){this._mesh=new z(Ke,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Qe)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},qe=class extends N{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof p?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=se.clone(e.uniforms),this.material=new p({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new pe(this.material)}render(e,t,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Fe=class extends N{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,r){const s=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),i.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),i.buffers.stencil.setClear(l),i.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(s.EQUAL,1,4294967295),i.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),i.buffers.stencil.setLocked(!0)}},je=class extends N{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Ze=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const r=e.getSize(new u);this._width=r.width,this._height=r.height,t=new te(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ie}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qe(ae),this.copyPass.material.blending=0,this.timer=new ke}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let r=!1;for(let s=0,i=this.passes.length;s<i;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),o.needsSwap){if(r){const l=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Fe!==void 0&&(o instanceof Fe?r=!0:o instanceof je&&(r=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new u);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const r=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(r,s),this.renderTarget2.setSize(r,s);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(r,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Y={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Xe=class extends N{constructor(){super(),this.isOutputPass=!0,this.uniforms=se.clone(Y.uniforms),this.material=new Ie({name:Y.name,uniforms:this.uniforms,vertexShader:Y.vertexShader,fragmentShader:Y.fragmentShader}),this._fsQuad=new pe(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Le.getTransfer(this._outputColorSpace)==="srgb"&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},$e=class extends N{constructor(e,t,r=null,s=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=r,this.clearColor=s,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new W}render(e,t,r){const s=e.autoClear;e.autoClear=!1;let i,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}},Ye={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new W(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},me=class ve extends N{constructor(t,r=1,s,i){super(),this.strength=r,this.radius=s,this.threshold=i,this.resolution=t!==void 0?new u(t.x,t.y):new u(256,256),this.clearColor=new W(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);this.renderTargetBright=new te(o,l,{type:ie}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){const x=new te(o,l,{type:ie});x.texture.name="UnrealBloomPass.h"+m,x.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(x);const P=new te(o,l,{type:ie});P.texture.name="UnrealBloomPass.v"+m,P.texture.generateMipmaps=!1,this.renderTargetsVertical.push(P),o=Math.round(o/2),l=Math.round(l/2)}const n=Ye;this.highPassUniforms=se.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new p({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const f=[6,10,14,18,22];o=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(f[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new u(1/o,1/l),o=Math.round(o/2),l=Math.round(l/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=r,this.compositeMaterial.uniforms.bloomRadius.value=.1;const C=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=C,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=se.clone(ae.uniforms),this.blendMaterial=new p({uniforms:this.copyUniforms,vertexShader:ae.vertexShader,fragmentShader:ae.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new W,this._oldClearAlpha=1,this._basic=new De,this._fsQuad=new pe(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,r){let s=Math.round(t/2),i=Math.round(r/2);this.renderTargetBright.setSize(s,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(s,i),this.renderTargetsVertical[o].setSize(s,i),this.separableBlurMaterials[o].uniforms.invSize.value=new u(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2)}render(t,r,s,i,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const l=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let n=this.renderTargetBright;for(let f=0;f<this.nMips;f++)this._fsQuad.material=this.separableBlurMaterials[f],this.separableBlurMaterials[f].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[f].uniforms.direction.value=ve.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[f]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[f].uniforms.colorTexture.value=this.renderTargetsHorizontal[f].texture,this.separableBlurMaterials[f].uniforms.direction.value=ve.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[f]),t.clear(),this._fsQuad.render(t),n=this.renderTargetsVertical[f];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(s),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=l}_getSeparableBlurMaterial(t){const r=[],s=t/3;for(let i=0;i<t;i++)r.push(.39894*Math.exp(-.5*i*i/(s*s))/s);return new p({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new u(.5,.5)},direction:{value:new u(.5,.5)},gaussianCoefficients:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new p({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};me.BlurDirectionX=new u(1,0);me.BlurDirectionY=new u(0,1);var J=`
vec3 stop(float i) {
  if (i < 0.5) return vec3(1.0, 0.1529, 0.011);
  if (i < 1.5) return vec3(1.0, 0.0003, 0.1878);
  if (i < 2.5) return vec3(0.913, 0.1255, 0.831);
  if (i < 3.5) return vec3(0.0762, 0.2918, 1.0);
  return vec3(0.0703, 0.1714, 1.0);
}
vec3 stops(float t) {
  float x = clamp(t, 0.0, 1.0) * 4.0;
  float i = floor(min(x, 3.999));
  return mix(stop(i), stop(i + 1.0), x - i);
}`,ee="uniform vec2 uScale; varying vec2 vP; void main() { vP = position.xy * uScale; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",Q=9e3,fe=900,ce=.3;function tt(e){const t=new Ve({canvas:e,antialias:!1,alpha:!1,powerPreference:"high-performance"});t.setClearColor(new W(0,0,0),1),t.toneMapping=4,t.toneMappingExposure=.85;const r=new Oe,s=new Ge(30,1,10,2e4),i=new Ze(t);i.addPass(new $e(r,s));const o=new me(new u(256,256),.4,.3,.5);i.addPass(o),i.addPass(new Xe);let l=1,n=1,f=1,C=1;const m=(a,h)=>[a-l/2,n/2-h],x=new z(new V(1,1),new De({colorWrite:!1}));x.renderOrder=0,r.add(x);const P=new Float32Array(Q*4),ge=new Float32Array(Q),xe=new Float32Array(Q),Be=new Float32Array(Q*3),c=a=>{const h=Math.sin(a*127.1+3.7)*43758.5453;return h-Math.floor(h)};for(let a=0;a<Q;a++){const h=Math.floor(c(a*3.7)*3),g=(c(a*1.3)+c(a*8.3)+c(a*6.6))/3-.5,b=c(a*2.2)<.78?h/3*Math.PI*2+g*1.1:c(a*1.3)*Math.PI*2;P.set([b,.7+.5*c(a*2.7),(c(a*4.1)-.5)*2,c(a*5.9)],a*4),ge[a]=c(a*9.1),xe[a]=Math.floor(c(a*7.3)*5)}const y=new de;y.setAttribute("position",new U(Be,3)),y.setAttribute("aSeed",new U(P,4)),y.setAttribute("aRank",new U(ge,1)),y.setAttribute("aHue",new U(xe,1));const re=new p({blending:2,transparent:!0,depthWrite:!1,uniforms:{uPull:{value:0},uSpin:{value:0},uDensity:{value:0},uR0:{value:800},uRMin:{value:200},uC:{value:new u},uRelease:{value:0},uDpr:{value:1},uCamZ:{value:1},uGain:{value:1},uRing:{value:0},uSinB:{value:Math.sin(ce)},uCosB:{value:Math.cos(ce)},uFlat:{value:1}},vertexShader:`
uniform float uPull, uSpin, uDensity, uR0, uRMin, uRelease, uDpr, uCamZ, uRing, uSinB, uCosB, uFlat;
uniform vec2 uC;
attribute vec4 aSeed;
attribute float aRank, aHue;
varying vec3 vCol; varying float vA; varying float vAng; varying float vStr;
${J}
vec3 at(float u, float extra) {
  float uin = clamp(u / 0.8, 0.0, 1.0);
  float r = mix(uR0 * aSeed.y, uRMin * (1.0 + 0.05 * aSeed.z), pow(uin, 0.85));
  // A logarithmic spiral: the arms wind tighter toward the middle and turn faster there.
  float phi = aSeed.x + uSpin * (0.92 + 0.16 * aSeed.w) * pow(uRMin / r, 1.3) + log(r / uRMin) * 2.2 + extra;
  float Y = aSeed.z * mix(46.0, 3.0, uin) * uFlat;
  float X = r * cos(phi), Z = r * sin(phi);
  return vec3(uC.x + X, uC.y + Y - Z * uSinB, Z * uCosB);
}
void main() {
  float rate = 0.42 + 0.12 * aSeed.w;
  float u = fract(uPull * rate + aSeed.w * 0.97 + aSeed.y * 0.31);
  float ring = smoothstep(0.78, 0.82, u);
  float extra = max(u - 0.8, 0.0) * (10.0 + 8.0 * uRing);
  vec3 p = at(u, extra);
  vec3 p2 = at(min(u + 0.003, 0.9999), extra + 0.02 + 0.03 * ring);
  vec2 outv = normalize(p.xy - uC + vec2(1e-3));
  float rel = uRelease * uRelease;
  p.xy += outv * rel * (900.0 + 1300.0 * aSeed.w);
  p.z += rel * 400.0 * aSeed.z;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  vec4 c2 = projectionMatrix * modelViewMatrix * vec4(p2, 1.0);
  vec2 sv = c2.xy / c2.w - gl_Position.xy / gl_Position.w;
  vAng = atan(sv.y, sv.x);
  vStr = clamp(1.0 + length(sv) * 900.0, 1.0, 6.0);
  float vis = smoothstep(aRank - 0.03, aRank, uDensity);
  // Faint far out, hot near the pack: the disc's light gathers at its inner edge.
  float rr = length(vec2(p.x - uC.x, (p.y - uC.y) / 0.35));
  float heat = clamp(pow(uRMin * 1.15 / max(rr, 1.0), 1.6), 0.04, 1.0);
  vA = vis * heat * smoothstep(0.0, 0.1, u) * (1.0 - smoothstep(0.84, 1.0, u)) * (1.0 - uRelease);
  // Colour by heat: white at the inner edge, then the gradient outward (blue, magenta, pink, orange at the rim).
  float far = clamp((rr - uRMin) / (uR0 * 0.8), 0.0, 1.0);
  vCol = mix(vec3(1.0), mix(stops(1.0 - far), stop(aHue), 0.25), smoothstep(0.0, 0.25, far) * (1.0 - ring * 0.8));
  float size = (1.4 + 1.8 * aSeed.w) * (1.0 + 0.4 * ring);
  gl_PointSize = vis * size * vStr * uDpr * (uCamZ / -mv.z);
}`,fragmentShader:`
uniform float uGain;
varying vec3 vCol; varying float vA; varying float vAng; varying float vStr;
void main() {
  vec2 q = gl_PointCoord - 0.5;
  q.y = -q.y;
  float c = cos(vAng), s = sin(vAng);
  q = vec2(c * q.x + s * q.y, -s * q.x + c * q.y);
  q.y *= vStr;
  float d = length(q) * 2.0;
  float a = (exp(-d * d * 14.0) + exp(-d * d * 3.5) * 0.25) * vA;
  if (a < 0.002) discard;
  gl_FragColor = vec4(vCol * a * uGain, 1.0);
}`}),oe=new Ae(y,re);oe.frustumCulled=!1,oe.renderOrder=2,r.add(oe);const Ee=new Float32Array(fe*3),be=new Float32Array(fe*4);for(let a=0;a<fe;a++)be.set([c(a*3.3),c(a*6.1),c(a*8.7)*2-1,c(a*1.9)],a*4);const K=new de;K.setAttribute("position",new U(Ee,3)),K.setAttribute("aSeed",new U(be,4));const le=new p({blending:2,transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uSize:{value:new u(1,1)},uC:{value:new u},uK:{value:0},uDpr:{value:1},uCamZ:{value:1}},vertexShader:`
uniform float uT, uK, uDpr, uCamZ;
uniform vec2 uSize, uC;
attribute vec4 aSeed;
varying float vA;
void main() {
  // Each mote drifts slowly toward the pack and starts again, faster as the charge builds.
  float u = fract(aSeed.w + uT * (0.02 + 0.05 * aSeed.y));
  vec3 start = vec3((aSeed.x - 0.5) * uSize.x * 1.3, (aSeed.y - 0.5) * uSize.y * 1.3, aSeed.z * 500.0);
  vec3 p = mix(start, vec3(uC, 0.0), u * u * 0.85);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float d = length(p.xy - uC);
  vA = uK * (0.06 + 0.5 / (1.0 + d * d / 40000.0)) * smoothstep(0.0, 0.1, u) * (1.0 - smoothstep(0.85, 1.0, u));
  gl_PointSize = (1.2 + 1.4 * aSeed.x) * uDpr * (uCamZ / -mv.z);
}`,fragmentShader:`
varying float vA;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = exp(-d * d * 4.0) * vA;
  if (a < 0.002) discard;
  gl_FragColor = vec4(vec3(0.85, 0.88, 1.0) * a, 1.0);
}`}),ne=new Ae(K,le);ne.frustumCulled=!1,ne.renderOrder=1,r.add(ne);const _e=`
float sdPack(vec2 p, vec2 h, float r) { vec2 q = abs(p) - h + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }`,R=new p({blending:2,transparent:!0,depthWrite:!1,uniforms:{uScale:{value:new u(1,1)},uHalf:{value:new u(1,1)},uK:{value:0},uT:{value:0}},vertexShader:ee,fragmentShader:`
uniform vec2 uHalf; uniform float uK, uT;
varying vec2 vP;
${J}
${_e}
void main() {
  float d = max(sdPack(vP, uHalf, 14.0), 0.0);
  float ang = atan(vP.y, vP.x) / 6.2831853 + 0.5;
  vec3 tint = stops(abs(fract(ang * 2.0 + uT * 0.03) * 2.0 - 1.0));
  vec3 c = mix(tint, vec3(1.0), exp(-d / 10.0)) * (exp(-d / 3.0) * 0.7 + exp(-d / 18.0) * 0.28 + exp(-d / 80.0) * 0.06);
  gl_FragColor = vec4(c * uK, 1.0);
}`}),O=new z(new V(1,1),R);O.renderOrder=1,r.add(O);const A=new p({blending:2,transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{uScale:{value:new u(1,1)},uHalf:{value:new u(1,1)},uK:{value:0},uWhite:{value:0}},vertexShader:ee,fragmentShader:`
uniform vec2 uHalf; uniform float uK, uWhite;
varying vec2 vP;
${J}
${_e}
void main() {
  // The cards inside: their outline glows through the film; the pack's own edge leaks light.
  vec2 hb = uHalf * vec2(0.74, 0.6);
  float sc = sdPack(vP + vec2(0.0, uHalf.y * 0.15), hb, uHalf.x * 0.12);
  float se = sdPack(vP, uHalf, 10.0);
  float card = exp(-abs(sc) / 3.0) * 0.9 + (1.0 - smoothstep(-6.0, 6.0, sc)) * 0.05;
  float edge = exp(-abs(se) / 4.0);
  vec3 tint = mix(stops(0.5 - vP.y / uHalf.y * 0.45), vec3(1.0), uWhite);
  gl_FragColor = vec4(tint * (card * 0.2 + edge * 0.7) * uK, 1.0);
}`}),I=new z(new V(1,1),A);I.renderOrder=3,r.add(I);const k=new p({blending:2,transparent:!0,depthWrite:!1,side:2,uniforms:{uScale:{value:new u(1,1)},uR:{value:[0,0,0,0]},uA:{value:[0,0,0,0]}},vertexShader:ee,fragmentShader:`
uniform float uR[4]; uniform float uA[4];
varying vec2 vP;
${J}
void main() {
  float d = length(vP);
  vec3 c = vec3(0.0);
  for (int i = 0; i < 4; i++) {
    float x = (d - uR[i]) / (1.5 + uR[i] * 0.006);
    c += (stops(0.5 - x * 0.1) * exp(-x * x * 0.6) * 0.6 + vec3(exp(-x * x * 4.0))) * uA[i];
  }
  gl_FragColor = vec4(c, 1.0);
}`}),M=new z(new V(1,1),k);M.rotation.x=Math.PI/2+ce,M.renderOrder=2,r.add(M);const H=new p({blending:2,transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{uScale:{value:new u(1,1)},uK:{value:0},uW:{value:1}},vertexShader:ee,fragmentShader:`
uniform float uK, uW;
varying vec2 vP;
void main() {
  float a = exp(-vP.y * vP.y / 3.0) * exp(-abs(vP.x) / (uW * 0.22)) + exp(-vP.y * vP.y / 40.0) * exp(-abs(vP.x) / (uW * 0.08)) * 0.3;
  gl_FragColor = vec4(mix(vec3(0.0762, 0.2918, 1.0), vec3(1.0), 0.55) * a * uK, 1.0);
}`}),L=new z(new V(1,1),H);L.renderOrder=4,r.add(L);let Se=!1;const Ue=t.compileAsync(r,s).then(()=>{Se||(i.render(0),t.clear())}).catch(()=>{});let Ce=0,Me=0,we=0,w=0,q=!1;return{size(a,h,g){l=Math.max(1,a),n=Math.max(1,h),C=Math.min(1.5,g),t.setPixelRatio(C),t.setSize(l,n,!1),i.setPixelRatio(C),i.setSize(l,n),s.aspect=l/n,f=n/2/Math.tan(15*Math.PI/180),s.position.set(0,0,f),s.updateProjectionMatrix()},frame(a){const{k:h,full:g,on:b,beat:ze,heart:Te,release:_,frozen:ue,dt:F}=a;if(ue||(Ce+=F*(b?.18+.9*h**1.3+(g?.35:0):_>0?0:.25),Me+=F*(b?.9+3.2*h+(g?2:0):1.5),we+=F*(.4+1.2*h)),w+=((b?.12+.88*h**1.1:_>0?w:0)-w)*(1-Math.exp(-F/(b?.25:.4))),_>=1&&(w=0),!(w>.004||_>0&&_<1))return q&&(t.clear(),q=!1,e.style.visibility="hidden"),!1;q||(q=!0,e.style.visibility="visible");const[T,he]=m(a.pack.cx,a.pack.cy),{hx:v,hy:S}=a.pack;x.position.set(T,he,0),x.scale.set(v*2,S*2,1);const j=ze+.7*Te,Pe=(b?.15+.85*h:0)*(1-_)+(ue?.4:0),d=re.uniforms;d.uPull.value=Ce,d.uSpin.value=Me,d.uDensity.value=w*.75,d.uR0.value=Math.min(Math.hypot(l,n)*.42,v*7)*a.reach,d.uRMin.value=v*1.3;const D=n/2-a.discY;s.position.y=D,s.setViewOffset(l,n,0,D,l,n),d.uC.value.set(T,D),d.uSinB.value=Math.sin(a.beta),d.uCosB.value=Math.cos(a.beta),d.uFlat.value=a.flat,M.rotation.x=Math.PI/2+a.beta,d.uRelease.value=_,d.uDpr.value=C,d.uCamZ.value=f,d.uGain.value=(.35+.55*h+.3*j)*(g?1.2:1),d.uRing.value=g?1:h;const B=le.uniforms;B.uT.value=we,B.uSize.value.set(l,n),B.uC.value.set(T,D),B.uK.value=w*(1-_),B.uDpr.value=C,B.uCamZ.value=f;const Z=S*3;O.position.set(T,he,-3),O.scale.set(v*2+Z,S*2+Z,1),R.uniforms.uScale.value.set(v*2+Z,S*2+Z),R.uniforms.uHalf.value.set(v,S),R.uniforms.uK.value=Pe*(.45+.25*j),R.uniforms.uT.value+=F,I.position.set(T,he,1),I.scale.set(v*2+40,S*2+40,1),A.uniforms.uScale.value.set(v*2+40,S*2+40),A.uniforms.uHalf.value.set(v,S),A.uniforms.uK.value=Pe*(.35+.5*j),A.uniforms.uWhite.value=g?.6:.15*h;const X=v*9;M.position.set(T,D,0),M.scale.set(X,X,1),k.uniforms.uScale.value.set(X,X);const Ne=k.uniforms.uR.value,ye=k.uniforms.uA.value;for(let E=0;E<4;E++){const $=a.rings[a.rings.length-1-E];if($===void 0||$>.75){ye[E]=0;continue}Ne[E]=v*1.3+v*3*(1-(1-$/.75)**4),ye[E]=(1-$/.75)**3*.45}return L.position.set(T,D,2),L.scale.set(l*1.6,160,1),H.uniforms.uScale.value.set(l*1.6,160),H.uniforms.uW.value=l,H.uniforms.uK.value=g&&b?.35+.5*Te:ue?.3:0,o.strength=.3+.35*h+.2*j+(g?.1:0),o.radius=.28+.1*h,i.render(F),!0},dispose(){Se=!0,Ue.then(()=>{for(const a of i.passes)a.dispose();i.dispose();for(const a of[x,O,I,M,L])a.geometry.dispose();x.material.dispose();for(const a of[y,K])a.dispose();for(const a of[re,le,R,A,k,H])a.dispose();t.dispose()})}}}export{tt as createVortex};
