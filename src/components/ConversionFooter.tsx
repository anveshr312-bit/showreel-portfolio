import React from 'react';
import { portfolioConfig } from '../data/portfolioConfig';
interface ConversionFooterProps { isDark:boolean; onToggleTheme:(dark:boolean)=>void; selectedScope:string; onSelectScope:(scope:string)=>void; onOpenEnquiry:()=>void; onDownloadProfile:()=>void; }
export const ConversionFooter:React.FC<ConversionFooterProps> = ({onOpenEnquiry,onDownloadProfile}) => (
<footer id="contact" className="contact-editorial">
  <div className="contact-heading"><span className="handwritten">Have something in mind?</span><h2>LET'S MAKE<br/><button onClick={onOpenEnquiry}>IT HAPPEN.<svg viewBox="0 0 600 30" preserveAspectRatio="none" aria-hidden="true"><path d="M5 22Q230 2 590 15M80 28Q350 14 540 25"/></svg></button></h2><p>Good projects start with a conversation.<br/>Tell me what you're thinking.</p></div>
  <button className="contact-orbit" onClick={onOpenEnquiry} aria-label="Start a project enquiry"><svg viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r="63"/><path d="M40 70h60M70 40v60"/></svg><span>Say hello</span></button>
  <div className="contact-links"><a href={`mailto:${portfolioConfig.contact.email}`}>{portfolioConfig.contact.email}</a><a href={portfolioConfig.contact.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={portfolioConfig.contact.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a><button onClick={onDownloadProfile}>Profile summary</button></div>
  <div className="contact-signoff"><span>Anvesh Rathore / Independent creative</span><a href="https://skiper-ui.com/" target="_blank" rel="noopener noreferrer">Scroll animation adapted from Skiper UI</a><button onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>Back to top</button></div>
</footer>);
