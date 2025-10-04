// import React from 'react';
// import Sidebar from '../components/Sidebar';
// import DashboardHeader from '../components/dashboard/DashboardHeader';
// import ActionCard from '../components/dashboard/ActionCard';
// import QuickActionsBar from '../components/dashboard/QuickActionsBar';
// import { FileText, Send, BarChart3, Globe, Sparkles, UserCheck, Lock } from 'lucide-react';

// const actions = [
//     {
//         icon: FileText,
//         title: 'Create Export Offers',
//         description: 'Upload product details, pricing, MOQ and share basic offers.',
//         isLocked: false,
//     },
//     {
//         icon: Send,
//         title: 'Send & Manage Quotes',
//         description: 'Track and manage your basic buyer quotes manually.',
//         isLocked: false,
//     },
//     {
//         icon: BarChart3,
//         title: 'Analytics',
//         description: 'Available only in Growth & Pro Plans',
//         isLocked: true,
//         plan: 'Growth & Pro',
//     },
//     {
//         icon: Globe,
//         title: 'Buyer Leads',
//         description: 'Available only in Growth & Pro Plans',
//         isLocked: true,
//         plan: 'Growth & Pro',
//     },
//     {
//         icon: Sparkles,
//         title: 'AI Insights',
//         description: 'Available only in Pro Plan',
//         isLocked: true,
//         plan: 'Pro',
//     },
//     {
//         icon: UserCheck,
//         title: 'Dedicated Manager',
//         description: 'Available only in Pro Plan',
//         isLocked: true,
//         plan: 'Pro',
//     },
// ];

// const OrderDetails= () => {
//     return (
//         <div className="min-h-screen bg-brand-dark flex flex-col lg:flex-row">
//             <Sidebar />
//             <main className="flex-1 bg-light-bg p-6 sm:p-8">
//                 <DashboardHeader />
//                 <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
//                     {actions.map((action, index) => (
//                         <ActionCard key={index} {...action} />
//                     ))}
//                 </div>
//                 <QuickActionsBar />
//             </main>
//         </div>
//     );
// };

// export default OrderDetails;