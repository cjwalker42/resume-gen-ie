/**
 * /public/js/storage.js
 * API Wrapper for Normalized Backend Storage
 */

const objStorageApi = {
    // API_BASE can be configured; defaults to localhost for Electron/file protocol
    strBaseUrl: (window.location.protocol === 'file:') 
        ? 'http://localhost:3001/api' 
        : `${window.location.origin}/api`,

    /**
     * Initialize the storage
     */
    async fnInit() {
        console.log('Using Normalized Centralized SQLite Backend at:', this.strBaseUrl);
        try {
            const objResponse = await fetch(`${this.strBaseUrl}/data`);
            if (!objResponse.ok) {
                throw new Error(`HTTP error! status: ${objResponse.status}`);
            }
            return true;
        } catch (err) {
            console.error('Backend server not reachable at ' + this.strBaseUrl, err);
            return false;
        }
    },

    /**
     * Load all data from storage
     */
    async fnLoadAll() {
        const objResponse = await fetch(`${this.strBaseUrl}/data`);
        const objData = await objResponse.json();
        return objData.data;
    },

    /**
     * Save a setting
     */
    async fnSaveSetting(strKey, strValue) {
        await fetch(`${this.strBaseUrl}/settings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ strKey, strValue })
        });
    },

    /**
     * Save About info
     */
    async fnSaveAbout(objAbout) {
        await fetch(`${this.strBaseUrl}/about`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(objAbout)
        });
    },

    /**
     * Save or update an entry
     */
    async fnSaveEntry(strSectionId, objEntry) {
        await fetch(`${this.strBaseUrl}/section/${strSectionId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(objEntry)
        });
    },

    /**
     * Delete an entry
     */
    async fnDeleteEntry(strSectionId, strId) {
        await fetch(`${this.strBaseUrl}/section/${strSectionId}/${strId}`, {
            method: 'DELETE'
        });
    },

    /**
     * Reorder entries
     */
    async fnReorder(strSectionId, arrIds) {
        await fetch(`${this.strBaseUrl}/reorder/${strSectionId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ arrIds })
        });
    }
};
