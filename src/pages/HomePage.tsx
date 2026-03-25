import { Hero } from '../components/Hero';
import { Product } from '../components/Product';
import { Testimonials } from '../components/Testimonials';
import { Videos } from '../components/Videos';
import { ProblemSolution } from '../components/ProblemSolution';
import { Gallery } from '../components/Gallery';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Product />
      <Testimonials />
      <Videos />
      <ProblemSolution />
      <Gallery />
    </>
  );
}
