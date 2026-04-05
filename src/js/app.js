// --- State management ---
let state = {
    auth: { isLoggedIn: false, email: '', password: '' },
    user: null, // { role: 'TaxPayer' | 'CA', details: {} }
    documents: [], // TaxPayer's documents
    clients: [
        { id: 101, name: 'Ananya Sharma', email: 'ananya@example.com', docs: [{id: 1, name: 'Form 16.pdf', status: 'Approved'}], salary: '1200000' },
        { id: 102, name: 'Rajesh Kumar', email: 'rajesh@example.com', docs: [{id: 2, name: 'Rent Agreement.pdf', status: 'Pending'}], salary: '800000' }
    ],
    messages: {} // { clientId: [ {from, text, date} ] }
};

// --- Components ---

const Login = () => `
    <div class="flex items-center justify-center min-h-screen bg-secondary p-4">
        <div class="card w-full max-w-md fade-in bg-white shadow-2xl px-6 py-8 md:p-10 border-t-4 border-indigo-600">
            <h1 class="text-3xl font-black text-primary mb-2">FinTrust Login</h1>
            <p class="text-muted mb-8 text-sm">Secure access to your tax management portal.</p>
            
            <form id="login-form" class="flex flex-col gap-6">
                <div class="flex flex-col gap-2">
                    <label class="text-xs font-bold uppercase tracking-widest text-muted">Email Address</label>
                    <input type="email" name="email" class="input" placeholder="e.g. user@fintrust.com" required>
                </div>
                <div class="flex flex-col gap-2">
                    <label class="text-xs font-bold uppercase tracking-widest text-muted">Password</label>
                    <input type="password" name="password" class="input" placeholder="••••••••" required>
                </div>
                <button type="submit" class="btn btn-primary w-full py-4 text-lg">Sign In</button>
            </form>
            <p class="text-center text-xs text-muted mt-8">Encrypted with Industry Standard RSA-4096</p>
        </div>
    </div>
`;

const RoleSelection = () => `
    <div class="flex items-center justify-center min-h-screen bg-secondary p-4">
        <div class="card w-full max-w-xl fade-in bg-white px-6 py-8 md:p-10 text-center">
            <h1 class="text-2xl md:text-3xl font-extrabold text-primary mb-2">Select Your Role</h1>
            <p class="text-secondary mb-8 text-sm md:text-base">Select your workspace to get started with your tax filing or client management.</p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                <button class="btn btn-secondary flex-row md:flex-col p-6 md:p-10 gap-4 md:gap-6 border-2 hover:border-indigo-500 transition-all duration-300" data-role="TaxPayer">
                    <div class="w-12 h-12 md:w-16 md:h-16 bg-blue-50 flex items-center justify-center rounded-2xl mb-2">
                        <i data-lucide="user-plus" color="#4f46e5" size="24"></i>
                    </div>
                    <div class="text-left md:text-center">
                        <span class="font-black text-lg md:text-xl block mb-1">Tax Payer</span>
                        <span class="text-xs text-muted">File returns & view insights</span>
                    </div>
                </button>
                <button class="btn btn-secondary flex-row md:flex-col p-6 md:p-10 gap-4 md:gap-6 border-2 hover:border-sky-500 transition-all duration-300" data-role="CA">
                    <div class="w-12 h-12 md:w-16 md:h-16 bg-sky-50 flex items-center justify-center rounded-2xl mb-2">
                        <i data-lucide="shield-check" color="#0ea5e9" size="24"></i>
                    </div>
                    <div class="text-left md:text-center">
                        <span class="font-black text-lg md:text-xl block mb-1">Chartered Accountant</span>
                        <span class="text-xs text-muted">Manage clients & docs</span>
                    </div>
                </button>
            </div>
        </div>
    </div>
`;

const TaxPayerDashboard = (state) => {
    const { details } = state.user;
    const { id, name, age, salary, aadhaar } = details || {};
    
    return `
    <header class="flex items-center justify-between px-10 border-b bg-white h-20 shadow-sm sticky top-0 z-50">
        <div class="flex items-center gap-3">
            <div class="bg-indigo-600 p-2 rounded-lg text-white">
                <i data-lucide="wallet"></i>
            </div>
            <h1 class="text-xl font-black text-primary tracking-tight">FinTrust</h1>
        </div>
        <div class="flex items-center gap-4">
            <button class="btn btn-secondary p-3 border-transparent" onclick="toggleTheme()" title="Toggle Theme">
                <i data-lucide="sun" class="sun-icon"></i>
                <i data-lucide="moon" class="moon-icon hidden"></i>
            </button>
            <p class="text-sm font-bold text-secondary desktop-only">ID: TP-2026</p>
            <button class="btn btn-secondary bg-red-50 text-red-600 border-red-100 px-6" onclick="logout()">Logout</button>
        </div>
    </header>
    
    <div class="dashboard-layout bg-secondary">
        <aside class="sidebar bg-white border-r">
            <div class="p-6 mb-8 bg-indigo-50 rounded-2xl">
                <p class="text-xs font-black text-indigo-400 uppercase tracking-widest mb-4">Financial Guard</p>
                <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg">
                        ${name ? name[0] : 'U'}
                    </div>
                    <div>
                        <p class="font-black text-sm text-primary">${name || 'Personal Account'}</p>
                        <p class="text-xs text-indigo-600">Tax Payer</p>
                    </div>
                </div>
            </div>
            
            <nav class="flex flex-col gap-3">
                <button class="btn btn-secondary justify-start gap-4 p-4 border-transparent hover:bg-indigo-50 hover:text-indigo-600 active-tab font-bold">
                    <i data-lucide="layout"></i> <span class="desktop-only text-sm">Dashboard</span>
                </button>
                <button class="btn btn-secondary justify-start gap-4 p-4 border-transparent hover:bg-blue-50 hover:text-blue-600 font-bold">
                    <i data-lucide="folder-open"></i> <span class="desktop-only text-sm">Document Center</span>
                </button>
                <button class="btn btn-secondary justify-start gap-4 p-4 border-transparent hover:bg-sky-50 hover:text-sky-600 font-bold">
                    <i data-lucide="message-square"></i> <span class="desktop-only text-sm">Messages</span>
                </button>
            </nav>
            
            <div class="mt-auto card ai-section p-5 animate-float shadow-lg border-2 border-dashed border-indigo-200">
               <span class="ai-badge mb-3">AI Tax Optimization</span>
               <p class="text-xs font-medium text-secondary leading-relaxed">System detected Salary over ₹10L. You can save up to <b>₹46,800</b> by diversifying into ELSS funds.</p>
            </div>
        </aside>

        <main class="content p-10 overflow-y-auto w-full">
            <div class="max-w-6xl mx-auto flex flex-col gap-10">
                
                <!-- TOP STATS & AI ANALYTICS row -->
                <div class="grid grid-cols-12 gap-8">
                    <div class="col-span-8 card p-10 flex items-center gap-16 relative bg-white min-h-[300px]">
                         <div class="flex-1">
                            <h3 class="text-3xl font-black text-primary mb-4">Filing Status</h3>
                            <p class="text-muted text-sm mb-10 leading-relaxed max-w-sm">Your overall document submission health. AI recommends uploading 'Form 16' by 15th April to avoid rush.</p>
                            <div class="grid grid-cols-2 gap-6">
                                <div class="p-6 bg-emerald-50 rounded-2xl border border-emerald-100 shadow-sm">
                                    <p class="text-xs text-emerald-600 font-black uppercase mb-1">Approved Docs</p>
                                    <p class="text-3xl font-black text-emerald-700">${state.documents.filter(d => d.status === 'Approved').length}</p>
                                </div>
                                <div class="p-6 bg-amber-50 rounded-2xl border border-amber-100 shadow-sm">
                                    <p class="text-xs text-amber-600 font-black uppercase mb-1">Action Required</p>
                                    <p class="text-3xl font-black text-amber-700">${state.documents.filter(d => d.status === 'Needs Review' || d.status === 'Disapproved').length}</p>
                                </div>
                            </div>
                         </div>
                         <div class="w-48 h-48 relative">
                            <canvas id="statusChart"></canvas>
                            <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <p class="text-xl font-black text-primary">${Math.round((state.documents.filter(d => d.status === 'Approved').length / (state.documents.length || 1)) * 100)}%</p>
                            </div>
                         </div>
                    </div>

                    <div class="col-span-4 card ai-section p-10 flex flex-col justify-center items-center text-center">
                        <div class="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center mb-6">
                            <i data-lucide="brain-circuit" color="#4f46e5" size="32"></i>
                        </div>
                        <h3 class="text-xl font-black mb-2">Yearly System Changes</h3>
                        <p class="text-xs text-secondary mb-8 leading-relaxed">Tax slab 2026 update: Surcharge for ₹50L+ reduced. Standard deduction capped at ₹60k.</p>
                        <button class="btn btn-primary w-full shadow-lg shadow-indigo-200">View Full Update</button>
                    </div>
                </div>

                <!-- PERSONAL DETAILS SECTION -->
                <div class="grid grid-cols-1 gap-8">
                     <div class="card p-10 shadow-xl border-none">
                        <div class="flex items-center justify-between mb-10">
                            <h3 class="text-2xl font-black flex items-center gap-4 text-primary">
                                <i data-lucide="id-card" color="#4f46e5"></i> Tax Payer Personal Profile
                            </h3>
                            <span class="text-xs font-black bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full uppercase tracking-tighter">Required for Returns</span>
                        </div>
                        <form id="profile-form" class="grid grid-cols-4 gap-8">
                            <div class="flex flex-col gap-3">
                                <label class="text-xs font-bold text-muted uppercase tracking-widest">Full Legal Name</label>
                                <input type="text" name="name" class="input py-4 font-bold" placeholder="e.g. Myra Joseph" value="${name || ''}" required>
                            </div>
                            <div class="flex flex-col gap-3">
                                <label class="text-xs font-bold text-muted uppercase tracking-widest">Age (Years)</label>
                                <input type="number" name="age" class="input py-4 font-bold" placeholder="e.g. 28" value="${age || ''}" required>
                            </div>
                            <div class="flex flex-col gap-3">
                                <label class="text-xs font-bold text-muted uppercase tracking-widest">Annual Gross Salary (₹)</label>
                                <input type="number" id="salary" name="salary" class="input py-4 font-bold" placeholder="e.g. 1200000" value="${salary || ''}" required>
                            </div>
                            <div class="flex flex-col gap-3">
                                <label class="text-xs font-bold text-muted uppercase tracking-widest">Aadhaar Card No.</label>
                                <input type="text" name="aadhaar" class="input py-4 font-bold" placeholder="0000 0000 0000" value="${aadhaar || ''}" required>
                            </div>
                            <div class="col-span-4 flex justify-end gap-4 mt-4">
                                <button type="reset" class="btn btn-secondary px-8 font-bold">Discard Changes</button>
                                <button type="submit" class="btn btn-primary px-12 py-4 font-black shadow-lg shadow-indigo-100">Save Profile Details</button>
                            </div>
                        </form>
                        <div id="tax-result"></div>
                    </div>
                </div>

                <!-- DOCUMENT CENTER & AI SCANNER row -->
                <div class="grid grid-cols-12 gap-8 mb-10">
                    <div class="col-span-7 card p-10 border-none shadow-sm h-full">
                         <div class="flex items-center justify-between mb-8">
                            <h3 class="text-2xl font-black flex items-center gap-4">
                                <i data-lucide="folders" color="#4f46e5"></i> Document Center
                            </h3>
                            <button class="text-indigo-600 font-bold text-sm">Create New Folder</button>
                         </div>
                         
                         <div class="grid grid-cols-3 gap-6">
                            <div class="p-6 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center gap-4 hover:bg-white hover:border-indigo-300 transition-all cursor-pointer">
                                <i data-lucide="file-text" color="#94a3b8" size="32"></i>
                                <p class="text-xs font-black text-muted uppercase tracking-tighter">Income Proofs</p>
                                <span class="text-[10px] bg-slate-200 px-2 py-0.5 rounded-md font-bold text-slate-500">Empty</span>
                            </div>
                            <div class="p-6 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center gap-4 hover:bg-white hover:border-indigo-300 transition-all cursor-pointer">
                                <i data-lucide="briefcase" color="#94a3b8" size="32"></i>
                                <p class="text-xs font-black text-muted uppercase tracking-tighter">Business Exp</p>
                                <span class="text-[10px] bg-slate-200 px-2 py-0.5 rounded-md font-bold text-slate-500">Empty</span>
                            </div>
                             <div class="p-6 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center gap-4 hover:bg-white hover:border-indigo-300 transition-all cursor-pointer">
                                <i data-lucide="shield" color="#94a3b8" size="32"></i>
                                <p class="text-xs font-black text-muted uppercase tracking-tighter">Exemptions</p>
                                <span class="text-[10px] bg-slate-200 px-2 py-0.5 rounded-md font-bold text-slate-500">Empty</span>
                            </div>
                         </div>

                         <div class="mt-10 overflow-hidden">
                            <p class="text-xs font-black uppercase text-muted tracking-widest mb-4">Live Submissions</p>
                            <div class="flex flex-col gap-3">
                                ${state.documents.map(d => `
                                    <div class="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-xl hover:shadow-md transition-all">
                                        <div class="flex items-center gap-4">
                                            <div class="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center">
                                                <i data-lucide="file" size="18" color="#64748b"></i>
                                            </div>
                                            <div>
                                                <p class="text-sm font-bold text-primary">${d.name}</p>
                                                <p class="text-[10px] font-bold text-muted uppercase">${d.date}</p>
                                            </div>
                                        </div>
                                        <div class="flex items-center gap-6">
                                            <span class="text-[11px] font-black uppercase tracking-tighter px-3 py-1 rounded-full ${d.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}">${d.status}</span>
                                            <button class="text-slate-400"><i data-lucide="more-horizontal" size="18"></i></button>
                                        </div>
                                    </div>
                                `).join('')}
                                ${state.documents.length === 0 ? '<p class="text-center py-10 text-muted font-medium bg-slate-50 rounded-2xl border-2 border-dotted border-slate-200">No documents indexed yet.</p>' : ''}
                            </div>
                         </div>
                    </div>

                    <div class="col-span-5 flex flex-col gap-8 h-full">
                        <div class="card p-10 ai-section flex-1 flex flex-col justify-center items-center text-center shadow-xl border-dashed border-2 border-indigo-300">
                            <div class="w-20 h-20 bg-indigo-600 rounded-3xl shadow-xl shadow-indigo-200 flex items-center justify-center mb-8 pulse">
                                <i data-lucide="scan" color="white" size="36"></i>
                            </div>
                            <h3 class="text-2xl font-black mb-3">AI Smart Scanner</h3>
                            <p class="text-sm text-secondary mb-10 px-10 leading-relaxed font-medium">Instantly scan, verify, and index your tax documents using optical recognition.</p>
                            
                            <label class="btn btn-primary w-full py-5 text-lg font-black tracking-tight cursor-pointer shadow-indigo-600/20 hover:scale-[1.02]">
                                <span>Capture or Upload</span>
                                <input type="file" id="doc-upload" class="hidden">
                            </label>
                            
                            <div id="scanner-status" class="w-full"></div>
                        </div>

                        <div class="card p-8 bg-black text-white border-none shadow-2xl flex items-center justify-between">
                            <div>
                                <p class="text-xs font-black text-indigo-400 uppercase mb-1">Your Personal CA</p>
                                <p class="text-xl font-bold">Alex Thompson</p>
                            </div>
                            <button class="bg-indigo-600 p-4 rounded-2xl text-white hover:bg-indigo-500 transition-all">
                                <i data-lucide="send" size="24"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>
    `;
};

const CADashboard = (state) => {
    return `
    <header class="flex items-center justify-between px-10 border-b bg-white h-20 sticky top-0 z-50 shadow-sm">
        <div class="flex items-center gap-3">
             <div class="bg-sky-600 p-2 rounded-lg text-white">
                <i data-lucide="shield"></i>
            </div>
            <h1 class="text-xl font-bold text-primary tracking-tight">FinTrust <span class="text-sky-600 font-black">PRO</span></h1>
        </div>
        <div class="flex items-center gap-4">
            <button class="btn btn-secondary p-3 border-transparent" onclick="toggleTheme()" title="Toggle Theme">
                <i data-lucide="sun" class="sun-icon"></i>
                <i data-lucide="moon" class="moon-icon hidden"></i>
            </button>
            <span class="text-xs font-black bg-sky-100 text-sky-700 px-4 py-2 rounded-full uppercase tracking-widest desktop-only">CA Portal</span>
            <button class="btn btn-secondary text-sm border-transparent hover:text-red-600" onclick="logout()">Logout</button>
        </div>
    </header>
    
    <div class="dashboard-layout bg-white flex flex-col md:flex-row min-h-screen">
        <aside class="sidebar bg-slate-50 border-r border-slate-100 desktop-only">
            <div class="mb-10">
                <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Expertise</p>
                <div class="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                    <div class="w-12 h-12 rounded-xl bg-sky-600 flex items-center justify-center text-white font-black text-xl">SA</div>
                    <div>
                        <p class="font-black text-sm text-primary">Senior CA Alex</p>
                        <div class="flex items-center gap-1.5 mt-0.5">
                            <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                            <p class="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Active Agent</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <nav class="flex flex-col gap-2">
                <button class="btn btn-secondary justify-start gap-4 p-4 bg-white shadow-md border-sky-500 text-sky-700">
                    <i data-lucide="users"></i> Client Management
                </button>
                <button class="btn btn-secondary justify-start gap-4 p-4 border-transparent hover:bg-slate-100">
                    <i data-lucide="file-check-2"></i> Document Audit
                </button>
                <button class="btn btn-secondary justify-start gap-4 p-4 border-transparent hover:bg-slate-100">
                    <i data-lucide="bar-chart-big"></i> Growth Metrics
                </button>
            </nav>
            
            <div class="mt-auto card bg-sky-600 text-white p-6 border-none shadow-xl relative overflow-hidden">
                <div class="relative z-10">
                    <p class="text-xs font-black text-sky-200 uppercase mb-3">Client Retention</p>
                    <p class="text-3xl font-black mb-1">98.4%</p>
                    <p class="text-[10px] text-sky-200 opacity-80">+2.1% from last quarter</p>
                </div>
                <div class="absolute -right-4 -bottom-4 opacity-10 rotate-12">
                     <i data-lucide="trending-up" size="120"></i>
                </div>
            </div>
        </aside>

        <main class="content bg-white p-10 overflow-y-auto">
            <div class="container mx-auto max-w-7xl">
                <div class="flex items-end justify-between mb-12">
                   <div>
                        <h2 class="text-3xl font-black text-primary mb-2">My Clients</h2>
                        <p class="text-slate-400 font-medium">Overview of active tax filings and document status across your portfolio.</p>
                   </div>
                   <div class="flex gap-4">
                        <div class="relative">
                            <i data-lucide="search" class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size="18"></i>
                            <input type="text" class="input pl-12 bg-slate-50 border-transparent focus:bg-white w-64" placeholder="Search clients...">
                        </div>
                        <button class="btn btn-primary py-3 px-8 shadow-sky-600/20">Add New Client</button>
                   </div>
                </div>

                <div class="grid grid-cols-1 gap-6">
                    ${state.clients.map(client => `
                        <div class="card p-1 border-slate-100 shadow-sm hover:shadow-xl hover:border-sky-100 transition-all flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-slate-100 overflow-hidden">
                            <!-- Client Basic Info -->
                            <div class="p-8 flex-1 flex items-center gap-6">
                                <div class="w-16 h-16 rounded-2xl bg-slate-50 border-2 border-slate-100 flex items-center justify-center text-primary font-black text-xl">
                                    ${client.name[0]}
                                </div>
                                <div>
                                    <h4 class="text-xl font-black text-primary">${client.name}</h4>
                                    <p class="text-sm font-medium text-slate-400 mb-2">${client.email}</p>
                                    <span class="text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-slate-100 rounded-full">Salary: ₹${Number(client.salary).toLocaleString()}</span>
                                </div>
                            </div>

                            <!-- Document Referral Section -->
                            <div class="p-8 flex-1">
                                <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Referenced Documents</p>
                                <div class="flex flex-col gap-2">
                                    ${client.docs.map(doc => `
                                        <div class="flex items-center justify-between p-3 bg-slate-50 rounded-xl hover:bg-sky-50 transition-colors cursor-pointer group">
                                            <div class="flex items-center gap-3">
                                                <i data-lucide="file-text" size="16" class="text-slate-400 group-hover:text-sky-600"></i>
                                                <span class="text-xs font-bold text-slate-600 group-hover:text-sky-700">${doc.name}</span>
                                            </div>
                                            <span class="text-[10px] font-black uppercase ${doc.status === 'Approved' ? 'text-emerald-500' : 'text-amber-500'}">${doc.status}</span>
                                        </div>
                                    `).join('')}
                                    <button class="text-sky-600 text-xs font-black text-left mt-2 hover:underline">Refer All Index...</button>
                                </div>
                            </div>

                            <!-- Quick Action & Messaging -->
                            <div class="p-8 w-full md:w-[380px] flex flex-col gap-4">
                                <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Personal Messaging</p>
                                <div class="flex flex-col gap-3">
                                    <div class="p-4 bg-slate-50 rounded-2xl text-xs font-medium text-slate-500 italic">
                                        No recent messages sent to ${client.name.split(' ')[0]}.
                                    </div>
                                    <div class="flex gap-2">
                                        <input type="text" class="input text-xs py-3 w-full" placeholder="Type instructions here...">
                                        <button class="btn btn-primary px-4 bg-sky-600 shadow-none"><i data-lucide="send" size="18"></i></button>
                                    </div>
                                    <div class="grid grid-cols-2 gap-2 mt-2">
                                        <button class="btn btn-secondary py-2 text-[10px] font-black uppercase tracking-widest border-emerald-100 text-emerald-600 hover:bg-emerald-50">Approve All</button>
                                        <button class="btn btn-secondary py-2 text-[10px] font-black uppercase tracking-widest border-red-100 text-red-600 hover:bg-red-50">Request Clarification</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </main>
    </div>
    `;
};

// --- App Logic ---

function render() {
    const app = document.getElementById('app');
    
    if (!state.auth.isLoggedIn) {
        app.innerHTML = Login();
        attachLoginEvents();
    } else if (!state.user) {
        app.innerHTML = RoleSelection();
        attachRoleEvents();
    } else if (state.user.role === 'TaxPayer') {
        app.innerHTML = TaxPayerDashboard(state);
        attachTaxPayerEvents();
    } else if (state.user.role === 'CA') {
        app.innerHTML = CADashboard(state);
        attachCAEvents();
    }
    
    if (window.lucide) lucide.createIcons();
}

function attachLoginEvents() {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(loginForm);
            state.auth = {
                isLoggedIn: true,
                email: formData.get('email'),
                password: formData.get('password')
            };
            render();
        });
    }
}

function attachRoleEvents() {
    document.querySelectorAll('[data-role]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const role = e.currentTarget.getAttribute('data-role');
            state.user = { role, details: {} };
            render();
        });
    });
}

function attachTaxPayerEvents() {
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(profileForm);
            state.user.details = Object.fromEntries(formData.entries());
            alert('Cloud profile synced and secured!');
            render();
        });
    }

    const fileInput = document.getElementById('doc-upload');
    if (fileInput) {
        fileInput.addEventListener('change', (e) => {
            const fileName = e.target.files[0].name;
            const scannerStatus = document.getElementById('scanner-status');
            scannerStatus.innerHTML = `
                <div class="card ai-section mt-6 fade-in p-6 bg-white border-2 border-indigo-200">
                    <p class="flex items-center gap-4 font-black text-primary">
                        <i data-lucide="loader-2" class="animate-spin text-indigo-600"></i>
                        AI Deep Scanning ${fileName}...
                    </p>
                    <div class="w-full bg-slate-100 h-1 rounded-full mt-4 overflow-hidden">
                        <div class="bg-indigo-600 h-full animate-[loading_2s_ease-in-out_forwards]" style="width: 0%"></div>
                    </div>
                </div>
            `;
            lucide.createIcons();
            
            setTimeout(() => {
                const isApproved = Math.random() > 0.4;
                if (isApproved) {
                    state.documents.push({
                        id: Date.now(),
                        name: fileName,
                        status: 'Approved',
                        date: new Date().toLocaleDateString('en-GB')
                    });
                    scannerStatus.innerHTML = `
                        <div class="card mt-6 success-border border-2 border-emerald-100 bg-emerald-50 fade-in p-6">
                            <p class="text-emerald-700 font-black flex items-center gap-3">
                                <i data-lucide="shield-check"></i>
                                AI Verification Passed
                            </p>
                            <p class="text-[10px] text-emerald-600 mt-2 font-bold uppercase">Document successfully indexed to Cloud Storage.</p>
                        </div>
                    `;
                } else {
                    scannerStatus.innerHTML = `
                        <div class="card mt-6 danger-border border-2 border-red-100 bg-red-50 fade-in p-6">
                            <p class="text-red-700 font-black flex items-center gap-3">
                                <i data-lucide="shield-alert"></i>
                                AI Verification Disapproved
                            </p>
                            <p class="text-red-600 font-bold text-xs mt-3 leading-relaxed"><b>Reason:</b> Standard optical mismatch found. The document appears to be missing a digital stamp or the Aadhaar number is partially occluded.</p>
                        </div>
                    `;
                }
                lucide.createIcons();
                setTimeout(render, 4000);
            }, 2500);
        });
    }

    const salaryInput = document.getElementById('salary');
    if (salaryInput) {
        salaryInput.addEventListener('input', (e) => {
            const salary = Number(e.target.value);
            const taxResult = document.getElementById('tax-result');
            if (salary > 0) {
                const tax = calculateTax(salary);
                taxResult.innerHTML = `
                    <div class="ai-section p-6 rounded-3xl mt-8 flex items-center gap-6 shadow-xl shadow-indigo-100">
                        <div class="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-md">
                            <i data-lucide="pie-chart" class="text-indigo-600"></i>
                        </div>
                        <div>
                            <p class="text-xs font-black text-indigo-400 uppercase tracking-widest mb-1">AI Tax Estimation</p>
                            <p class="text-2xl font-black text-primary">₹${tax.toLocaleString()}</p>
                            <p class="text-[10px] text-secondary font-bold">Estimated based on Current Finance Bill 2026</p>
                        </div>
                    </div>
                `;
                lucide.createIcons();
            }
        });
    }

    if (document.getElementById('statusChart')) {
        setupCharts();
    }
}

function attachCAEvents() {
    // CA specific events could go here
    document.querySelectorAll('.btn-primary').forEach(btn => {
        if(btn.innerHTML.includes('send')) {
             btn.addEventListener('click', () => alert('Personal instruction message sent to client.'));
        }
    });
}

function calculateTax(salary) {
    if (salary <= 500000) return 0;
    if (salary <= 1000000) return (salary - 500000) * 0.1;
    return 50000 + (salary - 1000000) * 0.2;
}

function setupCharts() {
    const ctx = document.getElementById('statusChart').getContext('2d');
    const approved = state.documents.filter(d => d.status === 'Approved').length;
    const action = state.documents.filter(d => d.status !== 'Approved').length;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            datasets: [{
                data: [approved || 1, action || (state.documents.length === 0 ? 0 : 1)],
                backgroundColor: [approved === 0 && action === 0 ? '#f1f5f9' : '#4f46e5', '#f59e0b'],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            cutout: '80%',
            plugins: { legend: { display: false } },
            animation: { animateRotate: true, animateScale: true }
        }
    });
}

window.logout = () => {
    state.auth.isLoggedIn = false;
    state.user = null;
    render();
    updateThemeIcons();
};

window.toggleTheme = () => {
    const current = document.documentElement.getAttribute('data-theme');
    const target = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', target);
    localStorage.setItem('fintrust-theme', target);
    updateThemeIcons();
};

function updateThemeIcons() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('.sun-icon').forEach(el => el.classList.toggle('hidden', isDark));
    document.querySelectorAll('.moon-icon').forEach(el => el.classList.toggle('hidden', !isDark));
}

// Initial Render
const savedTheme = localStorage.getItem('fintrust-theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

render();
updateThemeIcons();
