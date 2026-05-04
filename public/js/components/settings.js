/**
 * Settings Tab Component
 * @param {HTMLElement} elContainer 
 */
function fnRenderSettings(elContainer) {
    elContainer.innerHTML = `
        <div class="row justify-content-center">
            <div class="col-md-8">
                <div class="card shadow-sm">
                    <div class="card-header bg-white">
                        <h5 class="mb-0 text-dark">Settings</h5>
                    </div>
                    <div class="card-body">
                        <div class="mb-3">
                            <label for="elInputGeminiKey" class="form-label">Google Gemini API Key</label>
                            <input type="password" class="form-control" id="elInputGeminiKey" placeholder="Enter your API key" aria-describedby="elGeminiKeyHelp">
                            <div id="elGeminiKeyHelp" class="form-text text-secondary">Your API key is stored locally in SQLite and never sent to our servers.</div>
                        </div>
                        <button class="btn btn-primary shadow-sm" id="elBtnSaveSettings" aria-label="Save settings">Save Settings</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Bind events
    const elInput = document.getElementById('elInputGeminiKey');
    const elBtn = document.getElementById('elBtnSaveSettings');

    if (elInput) elInput.value = objState.strGeminiKey;

    if (elBtn) {
        elBtn.onclick = async () => {
            const strKey = elInput.value.trim();
            fnSetGeminiKey(strKey);
            await fnPersistSettings();
            fnShowToast('Settings Saved', 'API Key updated successfully.', 'success');
        };
    }
}
