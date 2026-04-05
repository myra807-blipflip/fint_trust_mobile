export function TaxPayerDashboard(state) {
    const { user, documents } = state;
    const details = user.details || {};
    const approvedCount = documents.filter(d => d.status === 'Approved').length;
    const pendingCount = documents.filter(d => d.status === 'Pending').length;
    
    return `
    <header class="flex items-center justify-between px-8 border-b">
        <h1 class="text-xl font-bold text-primary flex items-center gap-2">
            <i data-lucide="layout-dashboard"></i> FinTrust Dashboard
        </h1>
        <button class="btn btn-secondary text-sm" onclick="logout()">Logout</button>
    </header>
    
    <div class="dashboard-layout">
        <!-- Sidebar -->
        <aside class="sidebar bg-secondary">
            <div class="mb-8">
                <p class="text-xs font-bold text-muted uppercase tracking-wider mb-4">Account</p>
                <div class="flex items-center gap-4 p-2 rounded-lg hover:bg-white cursor-pointer transition-fast">
                    <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-primary font-bold">
                        ${details.name ? details.name[0] : 'U'}
                    </div>
                    <div>
                        <p class="font-bold text-sm text-primary">${details.name || 'Set Profile Name'}</p>
                        <p class="text-xs text-secondary">Tax Payer</p>
                    </div>
                </div>
            </div>
            
            <nav class="flex flex-col gap-2">
                <p class="text-xs font-bold text-muted uppercase tracking-wider mb-4">Menu</p>
                <button class="btn btn-secondary justify-start gap-4 p-3 bg-white shadow-sm border-blue-500">
                    <i data-lucide="home"></i> Dashboard
                </button>
                <button class="btn btn-secondary justify-start gap-4 p-3 border-transparent">
                    <i data-lucide="file-text"></i> My Documents
                </button>
                <button class="btn btn-secondary justify-start gap-4 p-3 border-transparent">
                    <i data-lucide="trending-up"></i> Tax Reports
                </button>
            </nav>
            
            <!-- AI Insights Mini-card in Sidebar -->
            <div class="card ai-section mt-12 p-4">
               <span class="ai-badge mb-3">AI Recommendation</span>
               <p class="text-xs text-secondary">Save ₹1,50,000 extra this year under 80C by investing in NPS early.</p>
            </div>
        </aside>

        <!-- Main Content -->
        <main class="content bg-white overflow-y-auto">
            <div class="container py-8 max-w-4xl mx-auto">
                <div class="flex flex-col gap-8">
                    <!-- Dashboard Statistics Card -->
                    <div class="grid grid-cols-2 gap-8">
                        <div class="card p-8 flex items-center gap-12 bg-white relative overflow-hidden">
                             <div class="flex-1">
                                <h3 class="text-2xl font-bold text-primary mb-2">Document Summary</h3>
                                <p class="text-muted text-sm mb-6">Total submitted: ${documents.length}</p>
                                <div class="flex gap-4">
                                    <div class="flex-1 bg-green-50 p-4 rounded-xl border border-green-100">
                                        <p class="text-xs text-green-600 font-bold uppercase mb-1">Approved</p>
                                        <p class="text-2xl font-black text-green-700">${approvedCount}</p>
                                    </div>
                                    <div class="flex-1 bg-amber-50 p-4 rounded-xl border border-amber-100">
                                        <p class="text-xs text-amber-600 font-bold uppercase mb-1">Pending</p>
                                        <p class="text-2xl font-black text-amber-700">${pendingCount}</p>
                                    </div>
                                </div>
                             </div>
                             <div class="w-40 h-40">
                                <canvas id="statusChart"></canvas>
                             </div>
                        </div>
                        
                        <!-- AI Scanner Card -->
                        <div class="card p-8 ai-section flex flex-col items-center justify-center text-center">
                            <i data-lucide="upload-cloud" color="#4f46e5" size="40" class="mb-4"></i>
                            <h3 class="text-lg font-bold mb-2">AI Document Scanner</h3>
                            <p class="text-sm text-secondary mb-6 px-8">Upload documents for instant verification and automated processing.</p>
                            <label class="btn btn-primary w-full cursor-pointer">
                                <span>Upload File</span>
                                <input type="file" id="doc-upload" class="hidden">
                            </label>
                            <div id="scanner-status" class="w-full"></div>
                        </div>
                    </div>

                    <!-- Personal Details and AI Calculator Section -->
                    <div class="grid grid-cols-3 gap-8">
                        <div class="col-span-2 card">
                            <h3 class="text-xl font-bold mb-6 flex items-center gap-4">
                                <i data-lucide="user"></i> Personal & Salary Profile
                            </h3>
                            <form id="profile-form" class="grid grid-cols-2 gap-6">
                                <div class="flex flex-col gap-2">
                                    <label class="text-sm font-bold text-muted uppercase tracking-tight">Full Name</label>
                                    <input type="text" name="name" class="input" placeholder="e.g. Myra Joseph" value="${details.name || ''}" required>
                                </div>
                                <div class="flex flex-col gap-2">
                                    <label class="text-sm font-bold text-muted uppercase tracking-tight">Annual Salary (₹)</label>
                                    <input type="number" id="salary" name="salary" class="input" placeholder="e.g. 1200000" value="${details.salary || ''}" required>
                                </div>
                                <div class="flex flex-col gap-2">
                                    <label class="text-sm font-bold text-muted uppercase tracking-tight">Aadhaar Card No.</label>
                                    <input type="text" name="aadhaar" class="input" placeholder="0000 0000 0000" value="${details.aadhaar || ''}" required>
                                </div>
                                <div class="flex flex-col gap-2">
                                    <label class="text-sm font-bold text-muted uppercase tracking-tight">Date of Birth</label>
                                    <input type="date" name="dob" class="input" value="${details.dob || ''}" required>
                                </div>
                                <div class="flex flex-col gap-2">
                                    <label class="text-sm font-bold text-muted uppercase tracking-tight">Age</label>
                                    <input type="number" name="age" class="input" placeholder="e.g. 28" value="${details.age || ''}" required>
                                </div>
                                <div class="flex items-end">
                                    <button type="submit" class="btn btn-primary w-full">Update Profile</button>
                                </div>
                            </form>
                            <div id="tax-result"></div>
                        </div>

                        <!-- Yearly Tax Changes Section -->
                        <div class="col-span-1 card ai-section relative h-fit overflow-hidden">
                            <div class="relative z-10">
                                <span class="ai-badge inline-block mb-4">New Updates 2026</span>
                                <h4 class="text-lg font-bold mb-4">Tax System Changes</h4>
                                <ul class="flex flex-col gap-4">
                                    <li class="flex items-start gap-3">
                                        <i data-lucide="chevron-right" class="text-blue-500 mt-1"></i>
                                        <p class="text-sm text-secondary">New tax slab for income above ₹15L increased by 2%.</p>
                                    </li>
                                    <li class="flex items-start gap-3">
                                        <i data-lucide="chevron-right" class="text-blue-500 mt-1"></i>
                                        <p class="text-sm text-secondary">Benefits for renewable energy investments increased to ₹50,000.</p>
                                    </li>
                                    <li class="flex items-start gap-3">
                                        <i data-lucide="chevron-right" class="text-blue-500 mt-1"></i>
                                        <p class="text-sm text-secondary">Standard deduction revised to ₹60,000 for salaried users.</p>
                                    </li>
                                </ul>
                                <button class="btn btn-secondary w-full mt-8 text-xs font-bold text-primary uppercase tracking-widest">Read Full Report</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>
    `;
}
