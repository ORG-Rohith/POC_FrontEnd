import { Button } from '@/components/ui/button'
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react'
import toast from 'react-hot-toast';

type HeaderProps ={
    name: string;
};

const Header = ({name}: HeaderProps) => {
    const router= useRouter();

    const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    router.push("/login");
    toast.success("Logout successful");
        return;
  };
     const pathname = usePathname();
  return (
       <header className='bg-[#1e1e1e] shadow-lg border-b border-[#1f1f1f] mx-10 sm:mx-6 lg:mx-8 mt-4 mb-2 rounded-lg'>
        <div className='max-w-7xl mx-auto py-4  px-4 sm:px-6 flex items-center justify-between'>
            <h1 className='text-lg sm:text-xl lg:text-2xl font-semibold text-gray-100'>{name}</h1>
            <div className="flex items-center gap-4">
                       {pathname !== "/adduser" && (
            <Link href="/adduser">
              <Button className='bg-amber-50 text-black hover:bg-black hover:text-white'>
                AddUser
              </Button>
            </Link>
          )}

            <Button className='bg-amber-50 text-black hover:bg-black hover:text-white'
            onClick={handleLogout}>
                Logout</Button>
                </div>
        </div>
      
    </header>
  )
}

export default Header