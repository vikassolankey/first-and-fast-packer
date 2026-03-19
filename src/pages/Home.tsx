import { Hero } from '../components/sections/Hero';
import { Stats } from '../components/sections/Stats';
import { WhoWeAre } from '../components/sections/WhoWeAre';
import { Services } from '../components/sections/Services';
import { WhyChooseUs } from '../components/sections/WhyChooseUs';
import { VerifiedProfiles } from '../components/sections/VerifiedProfiles';
import { MovingProcess } from '../components/sections/MovingProcess';
import { PackingMaterials } from '../components/sections/PackingMaterials';
import { Gallery } from '../components/sections/Gallery';
import { Team } from '../components/sections/Team';
import { Testimonials } from '../components/sections/Testimonials';
import { FAQ } from '../components/sections/FAQ';
import { Branches } from '../components/sections/Branches';
import { ContactForm } from '../components/sections/ContactForm';

const Home = ({ onOpenQuote }: { onOpenQuote: () => void }) => (
  <>
    <Hero onOpenQuote={onOpenQuote} />
    <Stats />
    <WhoWeAre />
     <WhyChooseUs />
    <VerifiedProfiles />
    <MovingProcess />
    <Services onOpenQuote={onOpenQuote} />
   
  
    <PackingMaterials onOpenQuote={onOpenQuote} />
    <Gallery layout="marquee" />
    <Team />
    <Testimonials />
    <FAQ />
    <Branches />
    <ContactForm />
  </>
);

export default Home;
