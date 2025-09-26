import Link from 'next/link'
import Header from '@/components/Header'
export default function Home() {
  return (
    <main className=" min-h-screen flex flex-col items-center justify-center">
      <Header />
      <h1 className=" font-poppins text-4xl mb-4">Welcome to this NextJS Course!</h1>
      <p className=" text-2xl">🔥 Let&apos;s get started! 🔥</p>
      <Link className='text-[#f4c33d] text-2xl border-b-2' href={'/about'}>About</Link>
    </main>
  );
}