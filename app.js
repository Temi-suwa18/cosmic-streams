/**
 * Cosmic Streams Main Application
 * Orchestrates the UI, state, and real-time updates.
 */

let state = {
    connected: false,
    wallet: null,
    streams: [
        {
            id: 1,
            recipient: "GBV3...K2N5",
            total: 1000,
            duration: 3600,
            elapsed: 1200,
            status: "active",
            label: "Ecosystem Grant #42"
        },
        {
            id: 2,
            recipient: "GDTM...P9L1",
            total: 500,
            duration: 86400,
            elapsed: 43200,
            status: "active",
            label: "Frontend Contributor Reward"
        }
    ],
    transactions: [
        { type: 'stream', hash: '8f2a...3d41', amount: 1000, time: '2h ago', status: 'Confirmed' },
        { type: 'claim', hash: '4b1e...9c22', amount: 450, time: '5h ago', status: 'Confirmed' },
        { type: 'stream', hash: '1a9c...7f31', amount: 500, time: '1d ago', status: 'Confirmed' }
    ]
};

const streamsContainer = document.getElementById('streamsContainer');
const txHistory = document.getElementById('txHistory');
const walletStatus = document.getElementById('walletStatus');
const walletText = document.getElementById('walletText');
const newStreamBtn = document.getElementById('newStreamBtn');
const modalOverlay = document.getElementById('modalOverlay');
const closeModal = document.getElementById('closeModal');
const streamForm = document.getElementById('streamForm');

function renderStreams() {
    streamsContainer.innerHTML = state.streams.map(stream => {
        const progress = (stream.elapsed / stream.duration) * 100;
        const currentAmount = StellarUtils.calculateFlow(stream.total, stream.duration, stream.elapsed);
        
        return `
            <div class="stream-card">
                <div class="stream-info">
                    <h3>${stream.label}</h3>
                    <div class="stream-meta">Recipient: <span class="wallet-addr">${stream.recipient}</span></div>
                    <div class="stream-meta">Flowing: ${StellarUtils.formatXLM(stream.total)} over ${stream.duration / 60} mins</div>
                </div>
                <div class="stream-visual">
                    <canvas id="canvas-${stream.id}" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></canvas>
                    <div class="progress-bar" style="width: ${progress}%; opacity: 0.3;"></div>
                </div>
                <div style="text-align: right;">
                    <div style="font-weight: 700; font-family: 'Outfit'; color: var(--secondary);">${StellarUtils.formatXLM(currentAmount)}</div>
                    <div style="font-size: 0.8rem; color: var(--text-dim);">claimed so far</div>
                    <button class="btn-outline" style="margin-top: 1rem; font-size: 0.8rem; padding: 0.4rem 1rem;">View Details</button>
                </div>
            </div>
        `;
    }).join('');

    state.streams.forEach(stream => {
        new FlowVisualizer(`canvas-${stream.id}`);
    });
}

function renderTransactions() {
    txHistory.innerHTML = state.transactions.map(tx => `
        <tr>
            <td><span class="tx-type ${tx.type}">${tx.type.toUpperCase()}</span></td>
            <td><span class="tx-hash">${tx.hash}</span></td>
            <td>${tx.amount} XLM</td>
            <td style="color: var(--text-dim);">${tx.time}</td>
            <td><span style="color: var(--success); font-weight: 600;">${tx.status}</span></td>
        </tr>
    `).join('');
}

function handleWallet() {
    if (state.connected) return;
    
    walletStatus.className = 'wallet-status connecting';
    walletText.innerText = 'Connecting...';
    
    setTimeout(() => {
        state.connected = true;
        state.wallet = "GD3F...A9X2";
        walletStatus.className = 'wallet-status connected';
        walletText.innerText = state.wallet;
        console.log("Wallet Connected:", state.wallet);
    }, 1500);
}

function updateStreams() {
    state.streams = state.streams.map(stream => {
        if (stream.status === 'active' && stream.elapsed < stream.duration) {
            return { ...stream, elapsed: stream.elapsed + 1 };
        }
        return stream;
    });
    renderStreams();
}

// Event Listeners
walletStatus.onclick = handleWallet;
newStreamBtn.onclick = () => modalOverlay.style.display = 'flex';
closeModal.onclick = () => modalOverlay.style.display = 'none';

streamForm.onsubmit = (e) => {
    e.preventDefault();
    const inputs = streamForm.querySelectorAll('input');
    const newStream = {
        id: Date.now(),
        recipient: inputs[0].value,
        total: parseFloat(inputs[1].value),
        duration: parseInt(inputs[2].value),
        elapsed: 0,
        status: "active",
        label: "New Cosmic Stream"
    };
    state.streams.push(newStream);
    state.transactions.unshift({
        type: 'stream',
        hash: Math.random().toString(16).slice(2, 6) + '...' + Math.random().toString(16).slice(2, 6),
        amount: newStream.total,
        time: 'Just now',
        status: 'Confirmed'
    });
    modalOverlay.style.display = 'none';
    renderStreams();
    renderTransactions();
    streamForm.reset();
};

setInterval(updateStreams, 1000);

renderStreams();
renderTransactions();

console.log("Cosmic Streams Dashboard Initialized.");
