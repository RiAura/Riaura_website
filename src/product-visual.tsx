import assessment from './assets/assessment-concept.jpg';
import labs from './assets/labs-concept.jpg';
import view from './assets/lens-concept.jpg';
import gym from './assets/gym-concept.jpg';

const photos = [assessment, labs, view, gym];

export function ProductVisual({ index, animate }: { index: number; animate: boolean }) {
  return <div className="product-visual">
    <img src={photos[index]} alt="" className={animate ? 'product-visual-motion' : undefined}/>
  </div>;
}
