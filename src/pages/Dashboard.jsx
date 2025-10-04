import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import ProfileStatusCard from '../components/widgets/ProfileStatusCard';
import ProductCatalogCard from '../components/widgets/ProductCatalogCard';
import LeadsCard from '../components/widgets/LeadsCard';
import ComplianceAlertsCard from '../components/widgets/ComplianceAlertsCard';

const Dashboard = () => {
    return (
        <div className="min-h-screen bg-brand-dark flex flex-col lg:flex-row">
            <Sidebar />
            <main className="flex-1 p-6 sm:p-8">
                <Header />
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    <ProfileStatusCard />
                    <ProductCatalogCard />
                    <LeadsCard />
                    <ComplianceAlertsCard />
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
