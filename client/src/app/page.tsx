import Header from '@/components/Header';
import ProductLists from '@/components/home-components/ProductLists';

export default function Home() {
  return (
    <div className="w-full max-w-[1920px] mx-auto">
      <Header />
      <main className="px-6">
        <ProductLists />
      </main>
    </div>
  );
}
