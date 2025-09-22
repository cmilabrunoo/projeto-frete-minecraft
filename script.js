// Dados dos transportes Minecraft
const transportOptions = [
    {
        id: 1,
        name: "Rocheta",
        type: "terrestre",
        basePrice: 15.00,
        pricePerKm: 0.80,
        speed: "normal",
        description: "Transporte confiável para curtas distâncias",
        image: "🚚",
        rarity: "common",
        rarityText: "comum"
    },
    {
        id: 2,
        name: "Cavalo",
        type: "terrestre",
        basePrice: 25.00,
        pricePerKm: 0.50,
        speed: "rápido",
        description: "Veloz e eficiente para entregas médias",
        image: "🐴",
        rarity: "rare",
        rarityText: "raro"
    },
    {
        id: 3,
        name: "Minecart",
        type: "ferroviario",
        basePrice: 35.00,
        pricePerKm: 0.30,
        speed: "muito rápido",
        description: "Sistema de trilhos para longas distâncias",
        image: "🚂",
        rarity: "epic",
        rarityText: "épico"
    },
    {
        id: 4,
        name: "Elytra",
        type: "aereo",
        basePrice: 50.00,
        pricePerKm: 0.20,
        speed: "ultra rápido",
        description: "Voo direto para entregas urgentes",
        image: "🦋",
        rarity: "legendary",
        rarityText: "lendário"
    },
    {
        id: 5,
        name: "Nether Portal",
        type: "dimensional",
        basePrice: 100.00,
        pricePerKm: 0.10,
        speed: "instantâneo",
        description: "Teletransporte através do Nether",
        image: "🔥",
        rarity: "legendary",
        rarityText: "lendário"
    }
];

// Variáveis globais
let selectedTransport = null;
let currentCalculation = null;

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    renderTransportOptions();
    setupEventListeners();
}

function renderTransportOptions() {
    const transportGrid = document.getElementById('transportOptions');
    transportGrid.innerHTML = '';

    transportOptions.forEach(transport => {
        const transportElement = createTransportElement(transport);
        transportGrid.appendChild(transportElement);
    });

    // Selecionar o primeiro transporte por padrão
    if (transportOptions.length > 0) {
        selectTransport(transportOptions[0].id);
    }
}

function createTransportElement(transport) {
    const div = document.createElement('div');
    div.className = `transport-option ${transport.rarity}`;
    div.setAttribute('data-transport-id', transport.id); // CORREÇÃO AQUI
    div.innerHTML = `
        <div class="transport-icon">${transport.image}</div>
        <div class="transport-info">
            <div class="transport-name">
                ${transport.name}
                <span class="rarity ${transport.rarity}">${transport.rarityText}</span>
            </div>
            <div class="transport-description">${transport.description}</div>
            <div class="transport-stats">
                <span>⚡ ${transport.speed}</span>
                <span>💎 Base: ${transport.basePrice.toFixed(2)}</span>
            </div>
        </div>
    `;

    div.addEventListener('click', () => selectTransport(transport.id));
    return div;
}

function selectTransport(transportId) {
    selectedTransport = transportId;
    
    // Remover seleção anterior
    document.querySelectorAll('.transport-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Adicionar seleção atual - CORREÇÃO AQUI
    const selectedOption = document.querySelector(`.transport-option[data-transport-id="${transportId}"]`);
    if (selectedOption) {
        selectedOption.classList.add('selected');
    }
    
    console.log('Transporte selecionado:', transportId); // Para debug
}

function setupEventListeners() {
    const calculateBtn = document.getElementById('calculateBtn');
    const distanceInput = document.getElementById('distanceInput');

    calculateBtn.addEventListener('click', calculateShipping);
    distanceInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            calculateShipping();
        }
    });
}

function calculateShipping() {
    const distanceInput = document.getElementById('distanceInput');
    const distance = parseInt(distanceInput.value);
    const calculateBtn = document.getElementById('calculateBtn');

    // Validações
    if (!distance || distance <= 0) {
        showError('⚠️ Digite uma distância válida!');
        return;
    }

    if (!selectedTransport) {
        showError('⚠️ Selecione um meio de transporte!');
        return;
    }

    // Simular loading
    calculateBtn.disabled = true;
    calculateBtn.textContent = '⏳ Calculando...';

    // Simular delay de cálculo
    setTimeout(() => {
        const transport = transportOptions.find(t => t.id === selectedTransport);
        
        if (!transport) {
            showError('❌ Transporte não encontrado!');
            calculateBtn.disabled = false;
            calculateBtn.textContent = '⚡ Calcular Frete';
            return;
        }
        
        const calculation = performCalculation(distance, transport);
        
        displayCalculationResult(calculation);
        playSound('success');
        
        calculateBtn.disabled = false;
        calculateBtn.textContent = '⚡ Calcular Frete';
    }, 1000);
}

function performCalculation(distance, transport) {
    const basePrice = transport.basePrice;
    const distanceCost = distance * transport.pricePerKm;
    const totalCost = basePrice + distanceCost;
    const estimatedTime = calculateEstimatedTime(distance, transport.speed);

    return {
        transport: transport,
        distance: distance,
        cost: totalCost,
        estimatedTime: estimatedTime,
        basePrice: basePrice,
        distanceCost: distanceCost
    };
}

function calculateEstimatedTime(distance, speed) {
    const speedMultipliers = {
        "normal": 10,
        "rápido": 6,
        "muito rápido": 3,
        "ultra rápido": 1.5,
        "instantâneo": 0.1
    };
    
    const baseTime = distance * (speedMultipliers[speed] || 10);
    return Math.max(1, Math.round(baseTime / 10) * 10);
}

function displayCalculationResult(calculation) {
    const resultContainer = document.getElementById('resultContainer');
    
    resultContainer.innerHTML = `
        <div class="calculation-result">
            <div class="result-header">
                <h3 class="result-title">📊 Resultado</h3>
                <button class="clear-button" onclick="clearCalculation()">🗑️ Limpar</button>
            </div>
            
            <div class="transport-selected">
                <div class="transport-header">
                    <span class="transport-icon-result">${calculation.transport.image}</span>
                    <div>
                        <div class="transport-name-result">
                            ${calculation.transport.name}
                            <span class="rarity ${calculation.transport.rarity}">${calculation.transport.rarityText}</span>
                        </div>
                        <div class="transport-description-result">${calculation.transport.description}</div>
                    </div>
                </div>
            </div>

            <div class="calculation-details">
                <div class="detail-item">
                    <span class="detail-label">📏 Distância:</span>
                    <span class="detail-value">${calculation.distance} km</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">⏰ Tempo estimado:</span>
                    <span class="detail-value">${calculation.estimatedTime} min</span>
                </div>
            </div>

            <div class="cost-breakdown">
                <div class="breakdown-item">
                    <span>Taxa base:</span>
                    <span>💎 ${calculation.basePrice.toFixed(2)}</span>
                </div>
                <div class="breakdown-item">
                    <span>Custo por km:</span>
                    <span>💎 ${calculation.distanceCost.toFixed(2)}</span>
                </div>
            </div>

            <div class="total-cost">
                <span>Total:</span>
                <span class="detail-value">💎 ${calculation.cost.toFixed(2)}</span>
            </div>

            <button class="confirm-button" onclick="confirmDelivery()">
                🏁 Confirmar Entrega
            </button>
        </div>
    `;

    currentCalculation = calculation;
}

function clearCalculation() {
    const resultContainer = document.getElementById('resultContainer');
    resultContainer.innerHTML = `
        <div class="waiting-result">
            <div class="waiting-icon">📦</div>
            <h3 class="waiting-title">Aguardando cálculo</h3>
            <p class="waiting-text">Preencha a distância e selecione um transporte</p>
        </div>
    `;
    
    currentCalculation = null;
    playSound('click');
}

function confirmDelivery() {
    if (!currentCalculation) return;

    alert(`🚚 Entrega confirmada!\n\n📏 Distância: ${currentCalculation.distance}km\n🚀 Transporte: ${currentCalculation.transport.name}\n💎 Custo: ${currentCalculation.cost.toFixed(2)} esmeraldas\n⏰ Tempo: ${currentCalculation.estimatedTime} minutos`);
    
    playSound('confirm');
}

function showError(message) {
    alert(message);
    playSound('error');
}

function playSound(soundType) {
    // Simulação de efeitos sonoros do Minecraft
    const sounds = {
        'click': '🔊 UI Click',
        'success': '🔊 Level Up',
        'error': '🔊 Villager No',
        'confirm': '🔊 Experience Orb'
    };
    
    console.log(sounds[soundType] || '🔊 Minecraft Sound');
}

// Funções globais para uso nos eventos HTML
window.selectTransport = selectTransport;
window.clearCalculation = clearCalculation;
window.confirmDelivery = confirmDelivery;