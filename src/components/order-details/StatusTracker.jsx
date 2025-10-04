// import React from 'react';
// import { CheckCircle, Loader, Truck, PackageCheck } from 'lucide-react';

// const statuses = [
//     { name: 'Order Placed', icon: CheckCircle },
//     { name: 'Processing', icon: Loader },
//     { name: 'Shipped', icon: Truck },
//     { name: 'Delivered', icon: PackageCheck },
// ];

// const StatusTracker = ({ currentStatus }) => {
//     const currentIndex = statuses.findIndex(s => s.name === currentStatus);

//     return (
//         <div className="w-full">
//             <div className="flex items-center">
//                 {statuses.map((status, index) => {
//                     const isCompleted = index < currentIndex;
//                     const isActive = index === currentIndex;
//                     const isFuture = index > currentIndex;

//                     return (
//                         <React.Fragment key={status.name}>
//                             <div className="flex flex-col items-center">
//                                 <div className={`w-10 h-10 rounded-full flex items-center justify-center
//                                     ${isCompleted || isActive ? 'bg-brand-accent' : 'bg-gray-600'}
//                                     ${isActive ? 'animate-pulse' : ''}
//                                 `}>
//                                     <status.icon className="w-6 h-6 text-white" />
//                                 </div>
//                                 <p className={`mt-2 text-xs text-center font-semibold
//                                     ${isCompleted || isActive ? 'text-white' : 'text-brand-subtext'}
//                                 `}>
//                                     {status.name}
//                                 </p>
//                             </div>
//                             {index < statuses.length - 1 && (
//                                 <div className={`flex-1 h-1 mx-2 
//                                     ${isCompleted ? 'bg-brand-accent' : 'bg-gray-600'}
//                                 `}></div>
//                             )}
//                         </React.Fragment>
//                     );
//                 })}
//             </div>
//         </div>
//     );
// };

// export default StatusTracker;
