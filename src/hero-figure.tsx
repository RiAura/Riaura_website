import './landing.css';
import { publicPath } from './paths';

export function HeroFigure({motion}:{motion:boolean}){
  return <div className={'core-portrait-web'+(motion?' core-portrait-motion':'')} data-testid="hero-field">
    <div aria-hidden="true" className="core-portrait-orbit"/>
    <div aria-hidden="true" className="core-portrait-halo"/>
    <img className="core-portrait-image" src={publicPath('/core-growth-portrait.png')} alt="A sculptural human head with a glowing golden brain and growing green leaves" loading="eager" fetchPriority="high"/>
    {Array.from({length:6},(_,i)=><span key={i} aria-hidden="true" className="core-portrait-spark" style={{left:`${18+i*12}%`,top:`${12+(i*19)%64}%`,animationDelay:`${-.7*i}s`}}/>)}
  </div>
}
