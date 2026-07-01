import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroReady, type HeroComponentProps } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';

const W: Record<string, string> = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };

function ThreeDDepthTextHero(props: HeroComponentProps & Record<string, any>) {
	const { rootRef, reducedMotion, pointer,
		heading = 'DEEP',
		depthLayers = 22, depthSpacing = 2, tiltStrength = 12,
		faceColor = '#ffffff', sideColor = '#5b8def',
		fontSize = 220, headingFontFamily = 'Inter', headingFontWeight = '900',
		transparentBackground = false, bgColor = '#0a0c14',
	} = props;
	const weight = W[String(headingFontWeight)] ?? '900';
	useHeroReady(props);
	React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit') return; try { loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] }); } catch { /* */ } }, [headingFontFamily]);

	const hRef = React.useRef<HTMLDivElement | null>(null);

	const shadow = React.useMemo(() => {
		const layers: string[] = [];
		const N = Math.max(4, Math.floor(depthLayers));
		for (let i = 1; i <= N; i++) {
			const dx = i * depthSpacing;
			const dy = i * depthSpacing;
			layers.push(`${dx}px ${dy}px 0 ${sideColor}`);
		}
		return layers.join(', ');
	}, [depthLayers, depthSpacing, sideColor]);

	// Pointer is the only driver. The previous rAF tick orbited the
	// 3D tilt on its own when the cursor sat still — the cube kept
	// rotating gently even when nobody was interacting.
	React.useEffect(() => {
		const px = reducedMotion ? 0 : ((pointer?.x ?? 0.5) - 0.5) * 2;
		const py = reducedMotion ? 0 : ((pointer?.y ?? 0.5) - 0.5) * 2;
		const rx = -py * tiltStrength;
		const ry = px * tiltStrength;
		if (hRef.current) hRef.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
	}, [pointer?.x, pointer?.y, tiltStrength, reducedMotion]);

	const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';

	return (
		<>
			<crazygl-stage style={{ background: transparentBackground ? 'transparent' : bgColor }} />
			<crazygl-content>
				<div ref={hRef} className="crazygl-d3d-h" style={{ fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(40, fontSize)}px`, color: faceColor, textShadow: shadow }}>{heading}</div>
			</crazygl-content>
		</>
	);
}

export default function ThreeDDepthText(props: any) { return <CrazyGLWrapper hero={ThreeDDepthTextHero} metadata={metadata as any} {...props} />; }
export { metadata };
