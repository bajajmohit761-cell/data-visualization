// State Management
const appState = {
    activeDatasetName: 'saas',
    datasets: {
        saas: [
            { Month: "Jan", MRR: 12000, ActiveUsers: 500, CAC: 85, ChurnRate: 2.5 },
            { Month: "Feb", MRR: 14500, ActiveUsers: 580, CAC: 80, ChurnRate: 2.4 },
            { Month: "Mar", MRR: 18200, ActiveUsers: 690, CAC: 78, ChurnRate: 2.2 },
            { Month: "Apr", MRR: 21000, ActiveUsers: 780, CAC: 75, ChurnRate: 2.6 },
            { Month: "May", MRR: 26400, ActiveUsers: 920, CAC: 72, ChurnRate: 2.1 },
            { Month: "Jun", MRR: 31000, ActiveUsers: 1050, CAC: 70, ChurnRate: 2.0 },
            { Month: "Jul", MRR: 35200, ActiveUsers: 1140, CAC: 68, ChurnRate: 1.9 },
            { Month: "Aug", MRR: 39500, ActiveUsers: 1210, CAC: 65, ChurnRate: 2.3 },
            { Month: "Sep", MRR: 45231, ActiveUsers: 1248, CAC: 70, ChurnRate: 2.1 },
            { Month: "Oct", MRR: 51000, ActiveUsers: 1380, CAC: 63, ChurnRate: 1.8 },
            { Month: "Nov", MRR: 58200, ActiveUsers: 1510, CAC: 60, ChurnRate: 1.7 },
            { Month: "Dec", MRR: 65400, ActiveUsers: 1650, CAC: 58, ChurnRate: 1.5 }
        ],
        crypto: [
            { Date: "06-01", BTC: 61200, ETH: 3400, SOL: 140, Volume: 4500 },
            { Date: "06-02", BTC: 61800, ETH: 3450, SOL: 142, Volume: 4200 },
            { Date: "06-03", BTC: 62500, ETH: 3480, SOL: 148, Volume: 5100 },
            { Date: "06-04", BTC: 60500, ETH: 3320, SOL: 138, Volume: 6200 },
            { Date: "06-05", BTC: 59800, ETH: 3280, SOL: 135, Volume: 4800 },
            { Date: "06-06", BTC: 60800, ETH: 3340, SOL: 139, Volume: 3900 },
            { Date: "06-07", BTC: 61300, ETH: 3390, SOL: 143, Volume: 4100 },
            { Date: "06-08", BTC: 62100, ETH: 3420, SOL: 145, Volume: 4700 },
            { Date: "06-09", BTC: 63200, ETH: 3510, SOL: 152, Volume: 5500 },
            { Date: "06-10", BTC: 64500, ETH: 3580, SOL: 158, Volume: 5800 },
            { Date: "06-11", BTC: 65100, ETH: 3610, SOL: 162, Volume: 5200 },
            { Date: "06-12", BTC: 64200, ETH: 3550, SOL: 155, Volume: 4900 },
            { Date: "06-13", BTC: 63800, ETH: 3510, SOL: 152, Volume: 4100 },
            { Date: "06-14", BTC: 65200, ETH: 3620, SOL: 160, Volume: 6100 },
            { Date: "06-15", BTC: 66800, ETH: 3710, SOL: 168, Volume: 6900 }
        ],
        traffic: [
            { Day: "Day 1", Sessions: 4500, PageViews: 12500, BounceRate: 42.5, Conversions: 90 },
            { Day: "Day 2", Sessions: 4800, PageViews: 13200, BounceRate: 41.8, Conversions: 105 },
            { Day: "Day 3", Sessions: 5200, PageViews: 14800, BounceRate: 40.2, Conversions: 120 },
            { Day: "Day 4", Sessions: 4900, PageViews: 13900, BounceRate: 43.1, Conversions: 98 },
            { Day: "Day 5", Sessions: 4600, PageViews: 12800, BounceRate: 44.5, Conversions: 92 },
            { Day: "Day 6", Sessions: 5100, PageViews: 14200, BounceRate: 40.8, Conversions: 115 },
            { Day: "Day 7", Sessions: 5500, PageViews: 15600, BounceRate: 39.5, Conversions: 138 },
            { Day: "Day 8", Sessions: 5900, PageViews: 16800, BounceRate: 38.2, Conversions: 154 },
            { Day: "Day 9", Sessions: 6200, PageViews: 17500, BounceRate: 37.9, Conversions: 172 },
            { Day: "Day 10", Sessions: 5800, PageViews: 16200, BounceRate: 39.1, Conversions: 148 },
            { Day: "Day 11", Sessions: 6100, PageViews: 17100, BounceRate: 38.5, Conversions: 165 },
            { Day: "Day 12", Sessions: 6500, PageViews: 18400, BounceRate: 36.8, Conversions: 190 },
            { Day: "Day 13", Sessions: 6900, PageViews: 19500, BounceRate: 35.2, Conversions: 215 },
            { Day: "Day 14", Sessions: 7200, PageViews: 20400, BounceRate: 34.6, Conversions: 230 },
            { Day: "Day 15", Sessions: 7600, PageViews: 21800, BounceRate: 33.8, Conversions: 255 }
        ],
        custom: null
    },
    activeTheme: 'aurora',
    activeView: 'dashboard',
    chartType: 'area', // line, area, bar, donut
    xAxisCol: '',
    yAxisCols: [],
    aggregation: 'none',
    
    // Data Table State
    tableSearchQuery: '',
    tableSortCol: '',
    tableSortOrder: 'asc', // asc or desc
    tableCurrentPage: 1,
    tableRowsPerPage: 10
};

// References to DOM elements
const DOM = {
    datasetPicker: document.getElementById('dataset-picker'),
    customOption: document.getElementById('custom-option'),
    datasetStatus: document.getElementById('dataset-status'),
    viewTitle: document.getElementById('view-title'),
    
    // Theme options
    themeBtns: document.querySelectorAll('.theme-btn'),
    
    // Nav items
    navItems: document.querySelectorAll('.nav-list .nav-item'),
    panelViews: document.querySelectorAll('.panel-view'),
    
    // KPI metrics
    kpiLabels: [
        document.getElementById('kpi-label-1'),
        document.getElementById('kpi-label-2'),
        document.getElementById('kpi-label-3'),
        document.getElementById('kpi-label-4')
    ],
    kpiVals: [
        document.getElementById('kpi-val-1'),
        document.getElementById('kpi-val-2'),
        document.getElementById('kpi-val-3'),
        document.getElementById('kpi-val-4')
    ],
    kpiChanges: [
        document.getElementById('kpi-change-1'),
        document.getElementById('kpi-change-2'),
        document.getElementById('kpi-change-3'),
        document.getElementById('kpi-change-4')
    ],
    
    // Chart Config
    xAxisSelect: document.getElementById('x-axis-select'),
    yAxisSelect: document.getElementById('y-axis-select'),
    aggregateSelect: document.getElementById('aggregate-select'),
    chartTypeTabs: document.getElementById('chart-type-tabs').querySelectorAll('.btn-tab'),
    donutTab: document.getElementById('donut-tab'),
    btnExport: document.getElementById('btn-export'),
    
    // Upload panel elements
    dropZone: document.getElementById('drop-zone'),
    fileInput: document.getElementById('file-input'),
    sampleCards: document.querySelectorAll('.sample-card'),
    
    // Data Explorer Grid elements
    gridSearch: document.getElementById('grid-search'),
    btnExportCsv: document.getElementById('btn-export-csv'),
    tableHeaders: document.getElementById('table-headers'),
    tableBody: document.getElementById('table-body'),
    paginationInfo: document.getElementById('pagination-info'),
    btnPrev: document.getElementById('btn-prev'),
    btnNext: document.getElementById('btn-next')
};

// ApexCharts instances
let mainChart = null;
const sparklines = [null, null, null, null];

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    setupThemeSwitcher();
    setupNavigation();
    setupConfigControls();
    setupUploader();
    setupExplorerTable();
    loadDataset(appState.activeDatasetName);
});

// Theme switcher logic
function setupThemeSwitcher() {
    DOM.themeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            DOM.themeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const theme = btn.dataset.theme;
            document.body.className = '';
            document.body.classList.add(`theme-${theme}`);
            appState.activeTheme = theme;
            
            // Re-render chart to pick up color palette adjustments
            updateCharts();
        });
    });
}

// Navigation logic
function setupNavigation() {
    DOM.navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            DOM.navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            const target = item.dataset.target;
            appState.activeView = target;
            
            // Set view title
            if (target === 'dashboard') {
                DOM.viewTitle.innerText = "Executive Dashboard";
            } else if (target === 'datagrid') {
                DOM.viewTitle.innerText = "Data Explorer Grid";
                renderExplorerTable();
            } else if (target === 'upload') {
                DOM.viewTitle.innerText = "Data Load Center";
            }
            
            // Toggle panels
            DOM.panelViews.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === `${target}-view`) {
                    panel.classList.add('active');
                }
            });
            
            // Re-render chart on tab activation to fix canvas sizing issues
            if (target === 'dashboard') {
                setTimeout(updateCharts, 100);
            }
        });
    });
}

// Chart configuration controls
function setupConfigControls() {
    DOM.datasetPicker.addEventListener('change', (e) => {
        loadDataset(e.target.value);
    });

    DOM.xAxisSelect.addEventListener('change', (e) => {
        appState.xAxisCol = e.target.value;
        updateCharts();
    });

    DOM.yAxisSelect.addEventListener('change', (e) => {
        const selected = Array.from(DOM.yAxisSelect.selectedOptions).map(opt => opt.value);
        appState.yAxisCols = selected;
        
        // Donut charts only support a single data column
        if (selected.length > 1 && appState.chartType === 'donut') {
            setChartType('area');
        }
        
        updateCharts();
    });

    DOM.aggregateSelect.addEventListener('change', (e) => {
        appState.aggregation = e.target.value;
        updateCharts();
    });

    DOM.chartTypeTabs.forEach(btn => {
        btn.addEventListener('click', () => {
            DOM.chartTypeTabs.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            setChartType(btn.dataset.type);
        });
    });

    DOM.btnExport.addEventListener('click', () => {
        if (mainChart) {
            mainChart.dataURI().then(({ imgURI }) => {
                const link = document.createElement('a');
                link.download = `${appState.activeDatasetName}-chart-${appState.chartType}.png`;
                link.href = imgURI;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            });
        }
    });
}

function setChartType(type) {
    appState.chartType = type;
    
    // Toggle active state in UI
    DOM.chartTypeTabs.forEach(btn => {
        if (btn.dataset.type === type) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // If switching to donut, force single Y-Axis selection if multiple are selected
    if (type === 'donut' && appState.yAxisCols.length > 1) {
        appState.yAxisCols = [appState.yAxisCols[0]];
        // Update select UI
        Array.from(DOM.yAxisSelect.options).forEach((opt, idx) => {
            opt.selected = opt.value === appState.yAxisCols[0];
        });
    }

    updateCharts();
}

// Drag & Drop / File Uploader logic
function setupUploader() {
    // Click area triggers input file
    DOM.dropZone.addEventListener('click', () => {
        DOM.fileInput.click();
    });

    DOM.fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleUploadedFile(e.target.files[0]);
        }
    });

    // Drag and drop behaviors
    DOM.dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        DOM.dropZone.classList.add('dragover');
    });

    ['dragleave', 'dragend', 'drop'].forEach(evt => {
        DOM.dropZone.addEventListener(evt, () => {
            DOM.dropZone.classList.remove('dragover');
        });
    });

    DOM.dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        if (e.dataTransfer.files.length > 0) {
            handleUploadedFile(e.dataTransfer.files[0]);
        }
    });

    // Preloaded sample list item triggers
    DOM.sampleCards.forEach(card => {
        card.addEventListener('click', () => {
            const sample = card.dataset.sample;
            DOM.datasetPicker.value = sample;
            loadDataset(sample);
            // Navigate back to dashboard view
            document.querySelector('.nav-list [data-target="dashboard"]').click();
        });
    });
}

// Parser for custom files
function handleUploadedFile(file) {
    const reader = new FileReader();
    
    if (file.name.endsWith('.csv')) {
        Papa.parse(file, {
            header: true,
            dynamicTyping: true,
            skipEmptyLines: true,
            complete: function(results) {
                if (results.data && results.data.length > 0) {
                    processCustomDataset(file.name, results.data);
                } else {
                    alert("The CSV file seems to be empty or misformatted.");
                }
            }
        });
    } else if (file.name.endsWith('.json')) {
        reader.onload = function(e) {
            try {
                const rawData = JSON.parse(e.target.result);
                const arrayData = Array.isArray(rawData) ? rawData : [rawData];
                processCustomDataset(file.name, arrayData);
            } catch (err) {
                alert("Failed to parse JSON file: " + err.message);
            }
        };
        reader.readAsText(file);
    } else {
        alert("Unsupported file format. Please upload .csv or .json files.");
    }
}

function processCustomDataset(filename, data) {
    appState.datasets.custom = data;
    appState.activeDatasetName = 'custom';
    
    // Enable and switch dataset picker
    DOM.customOption.disabled = false;
    DOM.customOption.innerText = `Uploaded: ${filename}`;
    DOM.datasetPicker.value = 'custom';
    
    loadDataset('custom');
    
    // Route back to dashboard tab
    document.querySelector('.nav-list [data-target="dashboard"]').click();
}

// Table explorer search and pagination logic
function setupExplorerTable() {
    DOM.gridSearch.addEventListener('input', (e) => {
        appState.tableSearchQuery = e.target.value;
        appState.tableCurrentPage = 1;
        renderExplorerTable();
    });

    DOM.btnPrev.addEventListener('click', () => {
        if (appState.tableCurrentPage > 1) {
            appState.tableCurrentPage--;
            renderExplorerTable();
        }
    });

    DOM.btnNext.addEventListener('click', () => {
        const data = getActiveData();
        const maxPage = Math.ceil(filterTableData(data).length / appState.tableRowsPerPage);
        if (appState.tableCurrentPage < maxPage) {
            appState.tableCurrentPage++;
            renderExplorerTable();
        }
    });

    DOM.btnExportCsv.addEventListener('click', () => {
        const data = getActiveData();
        const csvContent = Papa.unparse(data);
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${appState.activeDatasetName}-data-export.csv`;
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
}

// Core Loader for data loading
function loadDataset(name) {
    appState.activeDatasetName = name;
    const data = appState.datasets[name];
    
    if (!data || data.length === 0) return;
    
    // Update Subtitle/Title
    let subtitle = "Active Dataset: ";
    if (name === 'saas') subtitle += "SaaS Platform growth metrics";
    else if (name === 'crypto') subtitle += "Cryptocurrency historical metrics";
    else if (name === 'traffic') subtitle += "Web Traffic Analytics";
    else if (name === 'custom') subtitle += "Uploaded custom dataset";
    DOM.datasetStatus.innerText = subtitle;
    
    // Extract headers (keys from first item)
    const columns = Object.keys(data[0]);
    
    // Partition numeric columns vs categories/dates
    const numericCols = [];
    const nonNumericCols = [];
    
    columns.forEach(col => {
        const isNum = data.every(row => {
            const val = row[col];
            return val === null || val === undefined || !isNaN(Number(val));
        });
        if (isNum) numericCols.push(col);
        else nonNumericCols.push(col);
    });

    // Pick dynamic default columns
    const fallbackX = nonNumericCols.length > 0 ? nonNumericCols[0] : columns[0];
    const fallbackY = numericCols.filter(c => c !== fallbackX);
    
    // Update configuration lists
    populateSelect(DOM.xAxisSelect, columns, fallbackX);
    populateSelect(DOM.yAxisSelect, numericCols, fallbackY.slice(0, 2), true);
    
    appState.xAxisCol = fallbackX;
    appState.yAxisCols = fallbackY.slice(0, 2);
    appState.aggregation = 'none';
    DOM.aggregateSelect.value = 'none';
    
    // Reset Data Grid table paging and searches
    appState.tableSearchQuery = '';
    appState.tableSortCol = '';
    appState.tableCurrentPage = 1;
    DOM.gridSearch.value = '';

    // If there are no non-numeric columns, donut charts won't have categories, or vice versa
    if (numericCols.length === 0) {
        DOM.donutTab.style.display = 'none';
    } else {
        DOM.donutTab.style.display = 'inline-block';
    }
    
    // Re-draw KPIs and charts
    updateKPIs();
    updateCharts();
}

function populateSelect(selectEl, items, selectedItems, isMultiple = false) {
    selectEl.innerHTML = '';
    
    items.forEach(item => {
        const option = document.createElement('option');
        option.value = item;
        option.innerText = item;
        
        if (isMultiple) {
            if (selectedItems.includes(item)) {
                option.selected = true;
            }
        } else {
            if (selectedItems === item) {
                option.selected = true;
            }
        }
        
        selectEl.appendChild(option);
    });
}

function getActiveData() {
    return appState.datasets[appState.activeDatasetName];
}

// KPI counters and updates
function updateKPIs() {
    const data = getActiveData();
    if (!data || data.length === 0) return;
    
    // Set KPIs based on active datasets
    let kpiDataConfigs = [];
    
    if (appState.activeDatasetName === 'saas') {
        kpiDataConfigs = [
            { label: "MRR Growth", col: "MRR", prefix: "$", isInt: true },
            { label: "Active Subscribers", col: "ActiveUsers", prefix: "", isInt: true },
            { label: "Acquisition Cost", col: "CAC", prefix: "$", isInt: true },
            { label: "Customer Churn", col: "ChurnRate", suffix: "%", isInt: false }
        ];
    } else if (appState.activeDatasetName === 'crypto') {
        kpiDataConfigs = [
            { label: "Bitcoin Value", col: "BTC", prefix: "$", isInt: true },
            { label: "Ethereum Value", col: "ETH", prefix: "$", isInt: true },
            { label: "Solana Value", col: "SOL", prefix: "$", isInt: true },
            { label: "Trade Volume", col: "Volume", suffix: "k", isInt: true }
        ];
    } else if (appState.activeDatasetName === 'traffic') {
        kpiDataConfigs = [
            { label: "Daily Sessions", col: "Sessions", prefix: "", isInt: true },
            { label: "Page Views", col: "PageViews", prefix: "", isInt: true },
            { label: "Bounce Rate", col: "BounceRate", suffix: "%", isInt: false },
            { label: "Conversions Goal", col: "Conversions", prefix: "", isInt: true }
        ];
    } else {
        // Dynamic fallback KPIs for uploaded files
        const columns = Object.keys(data[0]);
        const numericCols = columns.filter(col => {
            return data.every(row => row[col] === null || row[col] === undefined || !isNaN(Number(row[col])));
        });
        
        for (let i = 0; i < 4; i++) {
            if (numericCols[i]) {
                kpiDataConfigs.push({
                    label: numericCols[i],
                    col: numericCols[i],
                    prefix: "",
                    isInt: true
                });
            } else {
                kpiDataConfigs.push({
                    label: "No Metric",
                    col: null
                });
            }
        }
    }

    // Process and draw each card
    kpiDataConfigs.forEach((config, idx) => {
        const valEl = DOM.kpiVals[idx];
        const labelEl = DOM.kpiLabels[idx];
        const changeEl = DOM.kpiChanges[idx];
        
        labelEl.innerText = config.label;
        
        if (!config.col || data.length < 2) {
            valEl.innerText = "N/A";
            changeEl.innerHTML = "";
            destroySparkline(idx);
            return;
        }

        const values = data.map(row => Number(row[config.col]));
        const currentVal = values[values.length - 1];
        const previousVal = values[values.length - 2];
        
        // Format Current Value
        let formattedVal = "";
        if (config.prefix) formattedVal += config.prefix;
        
        if (config.isInt) {
            formattedVal += Math.round(currentVal).toLocaleString();
        } else {
            formattedVal += currentVal.toFixed(2);
        }
        
        if (config.suffix) formattedVal += config.suffix;
        valEl.innerText = formattedVal;
        
        // Calculate Percentage Change
        let diffPct = 0;
        if (previousVal !== 0) {
            diffPct = ((currentVal - previousVal) / previousVal) * 100;
        }
        
        const isUp = diffPct >= 0;
        changeEl.className = `kpi-change ${isUp ? 'up' : 'down'}`;
        changeEl.innerHTML = `
            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none">
                <polyline points="${isUp ? '18 15 12 9 6 15' : '6 9 12 15 18 9'}"></polyline>
            </svg>
            ${Math.abs(diffPct).toFixed(1)}%
        `;
        
        // Render Mini Sparkline Chart
        renderSparkline(idx, values);
    });
}

// Sparklines handling
function renderSparkline(idx, values) {
    const elId = `sparkline-${idx + 1}`;
    const container = document.getElementById(elId);
    if (!container) return;
    
    // Destroy previous sparkline if exists
    destroySparkline(idx);
    
    const themeColors = getThemeColors();
    
    const options = {
        series: [{
            data: values.slice(-10) // Show last 10 points
        }],
        chart: {
            type: 'area',
            height: 40,
            sparkline: { enabled: true },
            animations: { enabled: false }
        },
        stroke: {
            curve: 'smooth',
            width: 2
        },
        fill: {
            opacity: 0.1,
            type: 'solid'
        },
        colors: [themeColors.primary],
        tooltip: {
            enabled: false
        }
    };
    
    sparklines[idx] = new ApexCharts(container, options);
    sparklines[idx].render();
}

function destroySparkline(idx) {
    if (sparklines[idx]) {
        sparklines[idx].destroy();
        sparklines[idx] = null;
    }
}

// Theme specific color retriever
function getThemeColors() {
    const styles = getComputedStyle(document.body);
    return {
        primary: styles.getPropertyValue('--color-primary').trim(),
        secondary: styles.getPropertyValue('--color-secondary').trim(),
        bgCard: styles.getPropertyValue('--bg-card').trim(),
        textPrimary: styles.getPropertyValue('--text-primary').trim(),
        textSecondary: styles.getPropertyValue('--text-secondary').trim(),
        borderColor: styles.getPropertyValue('--border-color').trim(),
    };
}

// Interactive Aggregation Engine
function getAggregatedData(data) {
    if (appState.aggregation === 'none' || !appState.xAxisCol) {
        return {
            categories: data.map(r => String(r[appState.xAxisCol])),
            seriesData: appState.yAxisCols.map(yCol => ({
                name: yCol,
                data: data.map(r => Number(r[yCol]) || 0)
            }))
        };
    }
    
    // Group records by X-Axis column value
    const groups = {};
    data.forEach(row => {
        const groupVal = String(row[appState.xAxisCol] ?? 'Unknown');
        if (!groups[groupVal]) {
            groups[groupVal] = [];
        }
        groups[groupVal].push(row);
    });

    const categories = Object.keys(groups);
    const seriesData = appState.yAxisCols.map(yCol => {
        const aggregatedPoints = categories.map(cat => {
            const records = groups[cat];
            const values = records.map(r => Number(r[yCol]) || 0);
            
            if (appState.aggregation === 'sum') {
                return values.reduce((a, b) => a + b, 0);
            } else if (appState.aggregation === 'avg') {
                return values.reduce((a, b) => a + b, 0) / (values.length || 1);
            } else if (appState.aggregation === 'count') {
                return values.length;
            }
            return 0;
        });

        return {
            name: `${yCol} (${appState.aggregation.toUpperCase()})`,
            data: aggregatedPoints
        };
    });

    return { categories, seriesData };
}

// Update primary chart
function updateCharts() {
    const data = getActiveData();
    if (!data || data.length === 0 || !appState.xAxisCol || appState.yAxisCols.length === 0) {
        return;
    }
    
    // Destroy previous chart
    if (mainChart) {
        mainChart.destroy();
        mainChart = null;
    }
    
    const themeColors = getThemeColors();
    const isDonut = appState.chartType === 'donut';
    
    // Compute aggregations
    const { categories, seriesData } = getAggregatedData(data);
    
    let chartOptions = {
        chart: {
            type: appState.chartType === 'donut' ? 'donut' : appState.chartType,
            height: '100%',
            width: '100%',
            background: 'transparent',
            foreColor: themeColors.textSecondary,
            fontFamily: 'Outfit, sans-serif',
            toolbar: { show: false },
            sparkline: { enabled: false }
        },
        theme: {
            mode: 'dark'
        },
        stroke: {
            curve: 'smooth',
            width: isDonut ? 0 : 3
        },
        colors: [themeColors.primary, themeColors.secondary, '#ff007f', '#ffe600', '#06d6a0'],
        grid: {
            borderColor: themeColors.borderColor,
            strokeDashArray: 4,
            padding: {
                left: 20,
                right: 20,
                bottom: 10
            }
        },
        legend: {
            show: true,
            position: 'top',
            horizontalAlign: 'right',
            labels: { colors: themeColors.textPrimary }
        },
        tooltip: {
            theme: 'dark',
            x: { show: true }
        }
    };
    
    if (isDonut) {
        // Donut charts expect a single series list of values + category labels
        const firstSeries = seriesData[0];
        chartOptions.series = firstSeries.data;
        chartOptions.labels = categories;
        chartOptions.dataLabels = {
            enabled: true,
            formatter: function (val, opts) {
                return opts.w.globals.labels[opts.seriesIndex] + ": " + val.toFixed(1) + "%";
            }
        };
        DOM.mainChartTitle.innerText = `${firstSeries.name} Distribution`;
        DOM.mainChartSubtitle.innerText = `Proportional breakdown grouped by ${appState.xAxisCol}`;
    } else {
        // Line, Area, Bar charts
        chartOptions.series = seriesData;
        chartOptions.xaxis = {
            categories: categories,
            axisBorder: { show: false },
            axisTicks: { show: false },
            labels: { style: { colors: themeColors.textSecondary } }
        };
        chartOptions.yaxis = {
            labels: {
                style: { colors: themeColors.textSecondary },
                formatter: function (val) {
                    if (val >= 1000000) return (val / 1000000).toFixed(1) + 'M';
                    if (val >= 1000) return (val / 1000).toFixed(1) + 'K';
                    return val.toFixed(0);
                }
            }
        };
        chartOptions.fill = {
            type: appState.chartType === 'area' ? 'gradient' : 'solid',
            gradient: {
                shadeIntensity: 1,
                opacityFrom: 0.45,
                opacityTo: 0.05,
                stops: [0, 95]
            }
        };
        chartOptions.dataLabels = { enabled: false };
        
        DOM.mainChartTitle.innerText = `Metric Timelines`;
        DOM.mainChartSubtitle.innerText = `Analyzing metrics across ${appState.xAxisCol}`;
    }
    
    const container = document.getElementById('main-chart');
    if (container) {
        mainChart = new ApexCharts(container, chartOptions);
        mainChart.render();
    }
}

// Table filtering, sorting, searching, paging
function filterTableData(data) {
    if (!data) return [];
    
    let filtered = [...data];
    
    // 1. Search Query filtering
    if (appState.tableSearchQuery.trim()) {
        const query = appState.tableSearchQuery.toLowerCase();
        filtered = filtered.filter(row => {
            return Object.values(row).some(val => 
                String(val).toLowerCase().includes(query)
            );
        });
    }
    
    // 2. Sort column ordering
    if (appState.tableSortCol) {
        const col = appState.tableSortCol;
        const order = appState.tableSortOrder === 'asc' ? 1 : -1;
        
        filtered.sort((a, b) => {
            const valA = a[col];
            const valB = b[col];
            
            if (valA === valB) return 0;
            if (valA === null || valA === undefined) return 1;
            if (valB === null || valB === undefined) return -1;
            
            // Check numeric sorts vs strings
            if (!isNaN(Number(valA)) && !isNaN(Number(valB))) {
                return (Number(valA) - Number(valB)) * order;
            }
            return String(valA).localeCompare(String(valB)) * order;
        });
    }
    
    return filtered;
}

function renderExplorerTable() {
    const data = getActiveData();
    if (!data || data.length === 0) return;
    
    const columns = Object.keys(data[0]);
    const filteredData = filterTableData(data);
    
    // Render headers
    DOM.tableHeaders.innerHTML = '';
    columns.forEach(col => {
        const th = document.createElement('th');
        th.innerText = col;
        
        // Add class styling based on active sort
        if (appState.tableSortCol === col) {
            th.className = appState.tableSortOrder === 'asc' ? 'sort-asc' : 'sort-desc';
        }
        
        th.addEventListener('click', () => {
            if (appState.tableSortCol === col) {
                appState.tableSortOrder = appState.tableSortOrder === 'asc' ? 'desc' : 'asc';
            } else {
                appState.tableSortCol = col;
                appState.tableSortOrder = 'asc';
            }
            renderExplorerTable();
        });
        
        DOM.tableHeaders.appendChild(th);
    });
    
    // Paging metrics
    const totalRecords = filteredData.length;
    const startIndex = (appState.tableCurrentPage - 1) * appState.tableRowsPerPage;
    const endIndex = Math.min(startIndex + appState.tableRowsPerPage, totalRecords);
    
    const pageRecords = filteredData.slice(startIndex, endIndex);
    
    // Render body rows
    DOM.tableBody.innerHTML = '';
    if (pageRecords.length === 0) {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = columns.length;
        td.style.textAlign = 'center';
        td.style.padding = '2rem';
        td.innerText = "No matching records found.";
        tr.appendChild(td);
        DOM.tableBody.appendChild(tr);
    } else {
        pageRecords.forEach(row => {
            const tr = document.createElement('tr');
            columns.forEach(col => {
                const td = document.createElement('td');
                const val = row[col];
                
                // Format numbers for better readability in table view
                if (val !== null && val !== undefined && !isNaN(Number(val)) && typeof val === 'number') {
                    if (val % 1 !== 0) {
                        td.innerText = val.toFixed(2);
                    } else {
                        td.innerText = val.toLocaleString();
                    }
                } else {
                    td.innerText = val ?? '-';
                }
                
                tr.appendChild(td);
            });
            DOM.tableBody.appendChild(tr);
        });
    }
    
    // Render pagination labels
    if (totalRecords === 0) {
        DOM.paginationInfo.innerText = "Showing 0 of 0 entries";
    } else {
        DOM.paginationInfo.innerText = `Showing ${startIndex + 1}-${endIndex} of ${totalRecords} entries`;
    }
    
    DOM.btnPrev.disabled = appState.tableCurrentPage === 1;
    DOM.btnNext.disabled = endIndex >= totalRecords;
}
