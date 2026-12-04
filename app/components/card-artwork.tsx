import styles from "./card-artwork.module.css";
type Props={variant?:"noir"|"blanc";className?:string;compact?:boolean};
const cells=[[0,0],[1,0],[2,0],[3,0],[4,0],[0,1],[4,1],[0,2],[2,2],[4,2],[0,3],[4,3],[0,4],[1,4],[2,4],[3,4],[4,4],[6,0],[7,0],[8,0],[9,0],[10,0],[6,1],[10,1],[6,2],[8,2],[10,2],[6,3],[10,3],[6,4],[7,4],[8,4],[9,4],[10,4],[0,6],[1,6],[2,6],[3,6],[4,6],[0,7],[4,7],[0,8],[2,8],[4,8],[0,9],[4,9],[0,10],[1,10],[2,10],[3,10],[4,10],[6,6],[8,6],[9,7],[7,8],[10,8],[6,9],[8,10],[10,10],[7,11],[9,11],[11,6],[11,9]];
export default function CardArtwork({variant="noir",className="",compact=false}:Props){
const noir=variant==="noir";
return <div className={`${styles.stage} ${noir?styles.noir:styles.blanc} ${compact?styles.compact:""} ${className}`} role="img" aria-label={`Kartu DiTapAja ${noir?"Noir":"Blanc"}: tap NFC atau scan QR untuk membuka Google Review`}>
<svg className={styles.card} viewBox="0 0 1000 1000" aria-hidden="true">
<rect className={styles.surface} x="54" y="132" width="892" height="842" rx="54"/><circle className={styles.disc} cx="500" cy="132" r="92"/><circle className={styles.ring} cx="500" cy="132" r="66"/><path className={styles.google} d="M500 132h66M500 132v-31"/>
<g className={styles.phone} transform="translate(145 370) rotate(20 105 150)"><rect x="25" y="0" width="170" height="300" rx="28" fill="none" stroke="currentColor" strokeWidth="7"/><path d="M86 22h48M82 278h56" stroke="currentColor" strokeWidth="7" strokeLinecap="round"/><path d="M211 94c48 28 48 84 0 112M228 72c72 42 72 126 0 168M194 117c27 17 27 51 0 68" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round"/></g>
<path className={styles.rule} d="M500 374v276M100 778h800"/><text className={styles.or} x="500" y="558" textAnchor="middle">or</text>
<g className={styles.qr}>{cells.map(([x,y],i)=><rect key={i} x={620+x*23} y={380+y*23} width="23" height="23"/>)}</g>
<g className={styles.finder}>{[[620,380],[804,380],[620,564]].map(([x,y])=><g key={x+"-"+y}><rect x={x} y={y} width="115" height="115" fill="none" stroke="currentColor" strokeWidth="13"/><rect x={x+29} y={y+29} width="57" height="57" fill="currentColor"/></g>)}</g>
<text className={styles.label} x="278" y="744" textAnchor="middle">TAP HERE</text><text className={styles.label} x="756" y="744" textAnchor="middle">SCAN QR</text>
<text className={styles.message} x="500" y="850" textAnchor="middle">SHARE YOUR EXPERIENCE</text><text className={styles.message} x="500" y="912" textAnchor="middle">AT GOOGLE REVIEW</text><text className={styles.thanks} x="500" y="952" textAnchor="middle">THANK YOU FOR RATING &lt;3</text>
</svg><div className={styles.powered}><span>Powered by</span><b>DiTapAja</b><i><i/><i/><i/></i></div></div>}
