/**
 * Stellar Utilities for Cosmic Streams
 * Handles Horizon API interactions and claimable balance logic.
 */

const CONFIG = {
    network: 'TESTNET',
    horizonUrl: 'https://horizon-testnet.stellar.org',
    passphrase: StellarSdk.Networks.TESTNET
};

const server = new StellarSdk.Server(CONFIG.horizonUrl);

/**
 * Fetch account details
 * @param {string} publicKey 
 */
async function getAccountDetails(publicKey) {
    try {
        const account = await server.accounts().accountId(publicKey).call();
        return account;
    } catch (error) {
        console.error("Error fetching account:", error);
        return null;
    }
}

/**
 * Simulated Stream Logic
 * In a real app, this would interact with Soroban or Claimable Balances.
 */
function calculateFlow(total, duration, elapsed) {
    if (elapsed >= duration) return total;
    return (total / duration) * elapsed;
}

/**
 * Format XLM amount for display
 */
function formatXLM(amount) {
    return parseFloat(amount).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 7
    }) + ' XLM';
}

window.StellarUtils = {
    getAccountDetails,
    calculateFlow,
    formatXLM,
    CONFIG
};
