import {Link} from 'react-router-dom';
export function  Dashboard(){
    const logout=()=>{
    localStorage.removeItem('token');
    window.location.href='/';



};
return(
    <div >
        <h1 className='flex justify-center items-center font-extrabold'> Stock Management system</h1>
        <div>
            <Link to ='/stock'className='bg-blue-500 to-blue-600 flex justify-center items-center  flex space-x-4'>Stock</Link>
            <Link to ='/stockin'className='bg-green-500 to-blue-600 flex justify-center items-center flex space-x-4'>StockIn</Link>
            <Link to ='/stockout'className='bg-yellow-500 to-blue-600 flex justify-center items-center flex space-x-4'>StockOut</Link>
            
        </div>
        <div>
            <button onclick={logout} className='bg-red-500 to-blue-600 flex justify-center items-center                                                                                                                                                                                                                                                                                                                                                 '>logout</button>
        </div>
    </div>
);
}
export default Dashboard;