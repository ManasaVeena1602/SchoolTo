'use client';

import { useRouter } from 'next/navigation';

const BookADemo = () => {
  const router = useRouter();

  const navigator = () => {
    router.push('/DemoForm'); 
  };

  return (
    <div>
      <button
        onClick={navigator}
        className="px-6 py-3 bg-green-500 text-white rounded-full shadow hover:bg-green-600 transition duration-300"
      >
        Book A Demo
      </button>
    </div>
  );
};

export default BookADemo;
