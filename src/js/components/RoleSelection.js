export function RoleSelection() {
    return `
    <div class="flex items-center justify-center min-h-screen bg-secondary">
        <div class="card max-width-md fade-in bg-primary text-center">
            <h1 class="text-3xl font-extrabold text-primary mb-2">FinTrust Dashboard</h1>
            <p class="text-secondary mb-8">Access your tax portal securely. Please select your role to continue.</p>
            
            <div class="grid grid-cols-2 gap-4">
                <button class="btn btn-secondary flex-col p-8 gap-4" data-role="TaxPayer">
                    <i data-lucide="user-plus" color="#4f46e5"></i>
                    <span class="font-bold">Tax Payer</span>
                </button>
                <button class="btn btn-secondary flex-col p-8 gap-4" data-role="CA">
                    <i data-lucide="shield-check" color="#0ea5e9"></i>
                    <span class="font-bold">Chartered Accountant</span>
                </button>
            </div>
            
            <p class="text-muted text-sm mt-8">Secure 256-bit encrypted access</p>
        </div>
    </div>
    `;
}
