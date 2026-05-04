/**
 * /public/js/main.js
 * Main application entry point - Normalized API Version
 */
async function fnInitApp() {
    console.log('Initializing Resume Genie (Normalized API Mode)...');

    try {
        // Initialize Storage (Check Backend)
        const boolIsReady = await objStorageApi.fnInit();
        if (!boolIsReady) {
            fnShowToast('Backend Error', 'Could not connect to the local database server.', 'danger');
            return;
        }

        // Load All Data
        const objAllData = await objStorageApi.fnLoadAll();
        
        // Load Settings
        if (objAllData.objSettings.strGeminiKey) {
            fnSetGeminiKey(objAllData.objSettings.strGeminiKey);
        }

        // Load Resume Data
        if (objAllData.objResumeData) {
            objState.objResumeData = { ...objState.objResumeData, ...objAllData.objResumeData };
        }

        // Initialize UI
        fnInitUI();

        // Handle Routing
        window.addEventListener('hashchange', fnOnHashChange);
        fnOnHashChange();

        console.log('App initialized successfully');
    } catch (err) {
        console.error('Failed to initialize app', err);
        fnShowToast('Initialization Error', 'Failed to load application data.', 'danger');
    }
}

/**
 * Handle route changes
 */
function fnOnHashChange() {
    const strHash = window.location.hash.replace('#', '') || 'builder';
    fnSetActiveView(strHash);
    fnRenderActiveView();
    fnUpdateNavLinks();
}

/**
 * Update navigation link active states
 */
function fnUpdateNavLinks() {
    const arrNavLinks = document.querySelectorAll('.nav-link');
    arrNavLinks.forEach(elLink => {
        const strHref = elLink.getAttribute('href').replace('#', '');
        if (strHref === objState.strActiveView) {
            elLink.classList.add('active');
        } else {
            elLink.classList.remove('active');
        }
    });
}

/**
 * Persistence helpers (used by components)
 */
async function fnPersistSettings() {
    await objStorageApi.fnSaveSetting('strGeminiKey', objState.strGeminiKey);
}

async function fnPersistAbout() {
    await objStorageApi.fnSaveAbout(objState.objResumeData.objAbout);
}

/**
 * Helper to map section key to database table name
 */
function fnGetTableName(strSectionKey) {
    let strName = strSectionKey.replace('arr', '').toLowerCase();
    if (strName === 'workexperience') return 'work_experience';
    return strName;
}

async function fnPersistEntry(strSectionKey, objEntry) {
    const strTable = fnGetTableName(strSectionKey);
    await objStorageApi.fnSaveEntry(strTable, objEntry);
}

async function fnPersistDelete(strSectionKey, strId) {
    const strTable = fnGetTableName(strSectionKey);
    await objStorageApi.fnDeleteEntry(strTable, strId);
}

async function fnPersistReorder(strSectionKey) {
    const strTable = fnGetTableName(strSectionKey);
    const arrIds = objState.objResumeData[strSectionKey].map(e => e.id);
    await objStorageApi.fnReorder(strTable, arrIds);
}

// Start the app when the DOM is ready
document.addEventListener('DOMContentLoaded', fnInitApp);
