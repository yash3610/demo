import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ProfileCompletion from './pages/ProfileCompletion';
import Dashboard from './pages/Dashboard';
import LeadResponse from './pages/LeadResponse';
import PricingPlans from './pages/PricingPlans';
import SelectPlan from './pages/SelectPlan';
import SelectBusinessRole from './pages/SelectBusinessRole'; 
import VerifyMembership from './pages/VerifyMembership';
import CompleteSetup from './pages/CompleteSetup';
import SetupComplete from './pages/SetupComplete';

function App() {
    return (
        <Routes>
             <Route path="/" element={<PricingPlans />} />
             <Route path="/select-plan" element={<SelectPlan />} />
              <Route path="/select-role" element={<SelectBusinessRole />} />
              <Route path="/verify-membership" element={<VerifyMembership />} /> 
               <Route path="/complete-setup" element={<CompleteSetup />} />
                <Route path="/setup-complete" element={<SetupComplete />} />
            {/* <Route path="/" element={<ProfileCompletion />} /> */}
            <Route path="/profilecompletion" element={<ProfileCompletion />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/leads/:leadId" element={<LeadResponse />} />
            <Route path="/pricing" element={<PricingPlans />} /> ← ADD THIS ROUTE
        </Routes>
    );
}

export default App;