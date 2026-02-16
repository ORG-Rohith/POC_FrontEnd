"use client"
import Header from '@/src/components/Header'
import MonthlyTrendChart from '@/src/components/MonthlyTrendChart'
import StatCard from '@/src/components/StatCard'
import UsersDataTable from '@/src/components/UsersDataTable'
import WeeklyTrendChart from '@/src/components/WeeklyTrendChart'
import { Database, Edit, PlusCircle, Trash2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'


const page = () => {
 const router = useRouter();

const [users, setUsers] = useState<any[]>([]);
const [totalCount, setTotalCount] = useState(0);
const [todayCreated, setTodayCreated] = useState(0);
const [totaledited,setTotalEdited] = useState(0);
const [totaldeldata,setTotalDelData] = useState(0);




      useEffect(() => {

const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
      router.push("/login");
    }

    const fetchUsers = async () => {

      try {
        const res = await fetch("http://localhost:3001/person/getall");
        const delData = await fetch("http://localhost:3001/person/deleted/all")
        const countDelData =await delData.json();
        const data = await res.json();
        const today = new Date().toISOString().split("T")[0];
        const updatedCount = data.filter(
  (user: any) => user.updatedAt !== null && user.updatedAt !== ""
).length;
setTotalEdited(updatedCount);


const todayUsers = data.filter((user: any) => {
  const createdDate = new Date(user.createdAt).toISOString().split("T")[0];
  return createdDate === today;
});
        setUsers(data); 
        setTotalCount(data.length);
        setTodayCreated(todayUsers.length);
        setTotalDelData(countDelData.length);


      } catch (error) {
        console.error("Failed to fetch users", error);
      }
    };

    fetchUsers();
  }, []);
  return (
    <div>
   <Header name='Dashboard'/>
    <div className="flex-1 overflow-auto relative z-10">
        <main className="max-w-7xl mx-auto py-4 px-4 lg:px-8">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                <StatCard name="Total records" icon={Database} value={totalCount.toString()} />
                <StatCard name="Total records edited" icon={Edit} value={totaledited.toString()} />
                <StatCard name="total records deleted" icon={Trash2} value={totaldeldata.toString()} />
                <StatCard name="Total records created today" icon={PlusCircle} value={todayCreated.toString()}/>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <WeeklyTrendChart/>
                <MonthlyTrendChart/>
            </div>
            <br/>
             <UsersDataTable users={users}/>

        </main>

    </div>

   </div>
   
  )
}

export default page