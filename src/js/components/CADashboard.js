export function CADashboard(state) {
    const { documents } = state;
    
    return `
    <header class="flex items-center justify-between px-8 border-b">
        <h1 class="text-xl font-bold text-primary flex items-center gap-2">
            <i data-lucide="shield-check"></i> FinTrust | CA Dashboard
        </h1>
        <button class="btn btn-secondary text-sm" onclick="logout()">Logout</button>
    </header>
    
    <div class="dashboard-layout">
        <aside class="sidebar bg-secondary">
            <div class="mb-8">
                <p class="text-xs font-bold text-muted uppercase tracking-wider mb-4">Account</p>
                <div class="flex items-center gap-4 p-2 rounded-lg hover:bg-white cursor-pointer transition-fast">
                    <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-primary font-bold">
                        CA
                    </div>
                    <div>
                        <p class="font-bold text-sm text-primary">Senior CA Alex</p>
                        <p class="text-xs text-secondary">Verified Partner</p>
                    </div>
                </div>
            </div>
            
            <nav class="flex flex-col gap-2">
                <p class="text-xs font-bold text-muted uppercase tracking-wider mb-4">Control Hub</p>
                <button class="btn btn-secondary justify-start gap-4 p-3 bg-white shadow-sm border-blue-500">
                    <i data-lucide="home"></i> All Submissions
                </button>
                <button class="btn btn-secondary justify-start gap-4 p-3 border-transparent">
                    <i data-lucide="users"></i> Client List
                </button>
                <button class="btn btn-secondary justify-start gap-4 p-3 border-transparent">
                    <i data-lucide="activity"></i> Audit Logs
                </button>
            </nav>
        </aside>

        <main class="content bg-white">
            <div class="container py-8 mx-auto">
                <h2 class="text-2xl font-bold mb-8">Pending Document Verifications</h2>
                <div class="card overflow-hidden p-0 border-transparent shadow-lg">
                    <table class="w-full text-left border-collapse border border-gray-100 rounded-xl overflow-hidden">
                        <thead class="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th class="p-4 text-xs font-bold text-muted uppercase">Client Document</th>
                                <th class="p-4 text-xs font-bold text-muted uppercase">Submission Date</th>
                                <th class="p-4 text-xs font-bold text-muted uppercase">Status</th>
                                <th class="p-4 text-xs font-bold text-muted uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            ${documents.map(doc => `
                                <tr class="hover:bg-gray-50 transition-fast" data-id="${doc.id}">
                                    <td class="p-4 flex items-center gap-3">
                                        <div class="p-2 bg-blue-50 text-blue-600 rounded-lg">
                                            <i data-lucide="file-text" size="18"></i>
                                        </div>
                                        <p class="font-semibold text-sm text-primary">${doc.name}</p>
                                    </td>
                                    <td class="p-4 text-sm text-secondary">${doc.date}</td>
                                    <td class="p-4">
                                        <span class="text-xs font-bold px-2 py-1 rounded-full ${
                                            doc.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                                        }">
                                            ${doc.status}
                                        </span>
                                    </td>
                                    <td class="p-4">
                                        <div class="flex gap-2">
                                            <button class="btn btn-verify bg-green-500 text-white p-2 rounded-lg hover:bg-green-600">
                                                <i data-lucide="check" size="16"></i>
                                            </button>
                                            <button class="btn bg-red-500 text-white p-2 rounded-lg hover:bg-red-600">
                                                <i data-lucide="x" size="16"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    </div>
    `;
}
