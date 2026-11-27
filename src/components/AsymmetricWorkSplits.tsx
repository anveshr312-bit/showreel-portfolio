import React, { useEffect, useState } from 'react';
import { portfolioConfig } from '../data/portfolioConfig';
import Carousel from './reactbits/Carousel';
interface AsymmetricWorkSplitsProps { onNavigateProject:(slug:string)=>void; onOpenReelModal:()=>void; }
export const AsymmetricWorkSplits:React.FC<AsymmetricWorkSplitsProps> = ({onNavigateProject}) => {
  const [phone, setPhone] = useState(() => window.matchMedia('(max-width: 640px)').matches);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 640px)');
    const update = () => setPhone(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return (
<section id="work" className="work-carousel-section" aria-label="Selected projects">
  <div className="work-carousel-heading"><h2>Selected work</h2><p>Drag to explore. Open a project to see the thinking behind it.</p></div>
  <Carousel baseWidth="100%" aspectRatio={phone ? 0.9 : 1.65} peek={phone ? 14 : 50} gap={phone ? 12 : 24} radius={4} effect="tilt" indicator="counter" arrows loop draggable autoplay={false} frame={false} items={portfolioConfig.projects.map(project => (
    <article className="work-slide" key={project.slug}>
      <img src={project.heroImage.src} alt={`Editorial image for ${project.category}`} draggable={false}/>
      <div className="work-slide-caption"><div><p>{project.category}</p><h3>{project.title}</h3></div><button type="button" onClick={()=>onNavigateProject(project.slug)}>View project</button></div>
    </article>
  ))}/>
</section>);
};
