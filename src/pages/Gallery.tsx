import { Gallery as GallerySection } from '../components/sections/Gallery';
import { ContactForm } from '../components/sections/ContactForm';

const Gallery = () => (
  <div className="pt-20">
    <section className="py-24 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">Our Gallery</h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Take a look at our professional packing and moving services in action.
        </p>
      </div>
    </section>
    <GallerySection layout="grid" />
  </div>
);

export default Gallery;
