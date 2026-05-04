/**
 * Builder Tab Component - Comprehensive Implementation
 */

/**
 * Render the Builder View
 * @param {HTMLElement} elContainer 
 */
function fnRenderBuilder(elContainer) {
    elContainer.innerHTML = `
        <div class="row">
            <div class="col-md-4">
                <div class="list-group shadow-sm sticky-top" style="top: 80px;" id="elBuilderNav">
                    <a href="#about" class="list-group-item list-group-item-action active" data-section="about">About</a>
                    <a href="#work" class="list-group-item list-group-item-action" data-section="work">Work Experience</a>
                    <a href="#projects" class="list-group-item list-group-item-action" data-section="projects">Projects</a>
                    <a href="#education" class="list-group-item list-group-item-action" data-section="education">Education</a>
                    <a href="#skills" class="list-group-item list-group-item-action" data-section="skills">Skills</a>
                    <a href="#certifications" class="list-group-item list-group-item-action" data-section="certifications">Certifications</a>
                    <a href="#awards" class="list-group-item list-group-item-action" data-section="awards">Awards</a>
                </div>
            </div>
            <div class="col-md-8" id="elBuilderSections">
                <!-- Section content injected here -->
            </div>
        </div>
    `;

    const elNav = document.getElementById('elBuilderNav');
    const elSections = document.getElementById('elBuilderSections');

    if (elNav && elSections) {
        elNav.onclick = (e) => {
            if (e.target.classList.contains('list-group-item')) {
                e.preventDefault();
                // Update nav UI
                elNav.querySelectorAll('.list-group-item').forEach(el => el.classList.remove('active'));
                e.target.classList.add('active');

                const strSection = e.target.getAttribute('data-section');
                fnRenderBuilderSection(elSections, strSection);
            }
        };

        // Initial render (About section)
        fnRenderBuilderSection(elSections, 'about');
    }
}

/**
 * Render a specific builder section
 * @param {HTMLElement} elContainer 
 * @param {string} strSection 
 */
function fnRenderBuilderSection(elContainer, strSection) {
    elContainer.innerHTML = '';

    switch (strSection) {
        case 'about':
            fnRenderAboutSection(elContainer);
            break;
        case 'work':
            fnRenderDynamicSection(elContainer, 'arrWorkExperience', 'Work Experience', [
                { id: 'strTitle', label: 'Job Title', required: true },
                { id: 'strOrganization', label: 'Company/Organization' },
                { id: 'strLocation', label: 'Location' },
                { id: 'strStart', label: 'Start Date' },
                { id: 'strEnd', label: 'End Date' }
            ]);
            break;
        case 'projects':
            fnRenderDynamicSection(elContainer, 'arrProjects', 'Projects', [
                { id: 'strName', label: 'Project Name', required: true },
                { id: 'strDate', label: 'Date' }
            ]);
            break;
        case 'education':
            fnRenderDynamicSection(elContainer, 'arrEducation', 'Education', [
                { id: 'strDegree', label: 'Degree/Certificate', required: true },
                { id: 'strInstitution', label: 'Institution' },
                { id: 'strLocation', label: 'Location' },
                { id: 'strStart', label: 'Start Date' },
                { id: 'strEnd', label: 'End Date' }
            ]);
            break;
        case 'skills':
            fnRenderDynamicSection(elContainer, 'arrSkills', 'Skills', [
                { id: 'strName', label: 'Skill Name', required: true }
            ]);
            break;
        case 'certifications':
            fnRenderDynamicSection(elContainer, 'arrCertifications', 'Certifications', [
                { id: 'strName', label: 'Certification Name', required: true },
                { id: 'strDate', label: 'Date' }
            ]);
            break;
        case 'awards':
            fnRenderDynamicSection(elContainer, 'arrAwards', 'Awards', [
                { id: 'strName', label: 'Award Name', required: true },
                { id: 'strDate', label: 'Date' }
            ]);
            break;
    }
}

/**
 * Render the About Section (Special)
 * @param {HTMLElement} elContainer 
 */
function fnRenderAboutSection(elContainer) {
    const objAbout = objState.objResumeData.objAbout;

    elContainer.innerHTML = `
        <div class="card shadow-sm border-0">
            <div class="card-header bg-white">
                <h4 class="mb-0 text-dark">About You</h4>
                <p class="text-muted small mb-0">Personal and contact information.</p>
            </div>
            <div class="card-body">
                <form id="elFormAbout">
                    <div class="row g-3">
                        <div class="col-md-6">
                            <label for="strName" class="form-label">Full Name</label>
                            <input type="text" id="strName" class="form-control" name="strName" value="${objAbout.strName ?? ''}" required>
                        </div>
                        <div class="col-md-6">
                            <label for="strEmail" class="form-label">Email</label>
                            <input type="email" id="strEmail" class="form-control" name="strEmail" value="${objAbout.strEmail ?? ''}">
                        </div>
                        <div class="col-md-6">
                            <label for="strPhone" class="form-label">Phone</label>
                            <input type="text" id="strPhone" class="form-control" name="strPhone" value="${objAbout.strPhone ?? ''}">
                        </div>
                        <div class="col-md-6">
                            <label for="strLinkedIn" class="form-label">LinkedIn URL</label>
                            <input type="url" id="strLinkedIn" class="form-control" name="strLinkedIn" value="${objAbout.strLinkedIn ?? ''}">
                        </div>
                        <div class="col-12">
                            <label for="strAddress" class="form-label">Address</label>
                            <input type="text" id="strAddress" class="form-control" name="strAddress" value="${objAbout.strAddress ?? ''}">
                        </div>
                        <div class="col-12">
                            <label for="strWebsite" class="form-label">Website</label>
                            <input type="url" id="strWebsite" class="form-control" name="strWebsite" value="${objAbout.strWebsite ?? ''}">
                        </div>
                        <div class="col-12">
                            <label for="strObjective" class="form-label">Objective Statement</label>
                            <textarea id="strObjective" class="form-control" name="strObjective" rows="4">${objAbout.strObjective ?? ''}</textarea>
                        </div>
                        <div class="col-12 mt-4 text-end">
                            <button type="submit" class="btn btn-primary shadow-sm">Save Changes</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    `;

    const elForm = document.getElementById('elFormAbout');
    elForm.onsubmit = async (e) => {
        e.preventDefault();
        const objFormData = new FormData(elForm);
        const objUpdates = {};
        objFormData.forEach((value, key) => objUpdates[key] = value);
        
        fnSetAbout(objUpdates);
        await fnPersistAbout();
        fnShowToast('Saved', 'About information updated.', 'success');
    };
}

/**
 * Render a Dynamic Section (Work, Projects, etc.)
 */
function fnRenderDynamicSection(elContainer, strSectionKey, strTitle, arrFields) {
    const arrEntries = objState.objResumeData[strSectionKey];

    elContainer.innerHTML = `
        <div class="card shadow-sm border-0 mb-4">
            <div class="card-header bg-white d-flex justify-content-between align-items-center">
                <h4 class="mb-0 text-dark">${strTitle}</h4>
                <button class="btn btn-outline-primary btn-sm" id="elBtnAddEntry" aria-label="Add new ${strTitle} entry">
                    <i class="bi bi-plus-lg me-1"></i>Add Entry
                </button>
            </div>
            <div class="card-body bg-light">
                <div id="elFormContainer" class="d-none mb-4 p-3 border rounded bg-white shadow-sm">
                    <form id="elFormDynamic">
                        <div class="row g-3">
                            ${arrFields.map(f => `
                                <div class="${f.id.includes('strTitle') || f.id.includes('strName') || f.id.includes('strDegree') ? 'col-12' : 'col-md-6'}">
                                    <label for="elInput_${strSectionKey}_${f.id}" class="form-label">${f.label}</label>
                                    <input type="text" id="elInput_${strSectionKey}_${f.id}" class="form-control" name="${f.id}" ${f.required ? 'required' : ''}>
                                </div>
                            `).join('')}
                            <div class="col-12 text-end">
                                <button type="button" class="btn btn-link text-secondary me-2" id="elBtnCancelAdd">Cancel</button>
                                <button type="submit" class="btn btn-primary shadow-sm">Add to List</button>
                            </div>
                        </div>
                    </form>
                </div>

                <div id="elEntriesList" class="list-group">
                    ${arrEntries.length === 0 ? '<div class="text-center py-4 text-muted">No entries yet.</div>' : ''}
                </div>
            </div>
        </div>
    `;

    const elBtnAdd = document.getElementById('elBtnAddEntry');
    const elFormContainer = document.getElementById('elFormContainer');
    const elForm = document.getElementById('elFormDynamic');
    const elBtnCancel = document.getElementById('elBtnCancelAdd');
    const elList = document.getElementById('elEntriesList');

    if (elBtnAdd) elBtnAdd.onclick = () => elFormContainer.classList.toggle('d-none');
    if (elBtnCancel) elBtnCancel.onclick = () => elFormContainer.classList.add('d-none');

    if (elForm) {
        elForm.onsubmit = async (e) => {
            e.preventDefault();
            const objFormData = new FormData(elForm);
            const objEntry = {};
            objFormData.forEach((value, key) => objEntry[key] = value);

            fnAddEntry(strSectionKey, objEntry);
            await fnPersistEntry(strSectionKey, objState.objResumeData[strSectionKey][0]);
            elForm.reset();
            elFormContainer.classList.add('d-none');
            fnRenderDynamicSection(elContainer, strSectionKey, strTitle, arrFields);
            fnShowToast('Added', 'New entry added.', 'success');
        };
    }

    // Render list entries
    arrEntries.forEach((objEntry, intIndex) => {
        const elEntry = document.createElement('div');
        elEntry.className = 'list-group-item list-group-item-action mb-2 rounded shadow-sm border p-3 bg-white';
        elEntry.setAttribute('draggable', 'true');
        elEntry.dataset.id = objEntry.id;
        elEntry.dataset.index = intIndex;

        const strMainTitle = objEntry.strTitle || objEntry.strName || objEntry.strDegree || 'Untitled';
        const strSubTitle = objEntry.strOrganization || objEntry.strInstitution || objEntry.strDate || '';

        elEntry.innerHTML = `
            <div class="d-flex justify-content-between align-items-start">
                <div class="d-flex align-items-center">
                    <i class="bi bi-grip-vertical text-muted me-2" style="cursor: move;" aria-hidden="true"></i>
                    <div>
                        <h6 class="mb-0 text-dark">${strMainTitle}</h6>
                        <small class="text-secondary">${strSubTitle}</small>
                    </div>
                </div>
                <div class="form-check form-switch mt-1">
                    <input class="form-check-input elToggleInclude" type="checkbox" id="elToggle_${objEntry.id}" ${objEntry.boolIsIncluded ? 'checked' : ''} data-id="${objEntry.id}" aria-label="Include in resume">
                </div>
            </div>
            <div class="mt-3 d-flex gap-2">
                <button class="btn btn-sm btn-outline-secondary elBtnEdit" data-id="${objEntry.id}" aria-label="Edit entry">
                    <i class="bi bi-pencil me-1"></i>Edit
                </button>
                <button class="btn btn-sm btn-outline-info elBtnSuggest" data-id="${objEntry.id}" aria-label="Get AI suggestions">
                    <i class="bi bi-magic me-1"></i>Suggest
                </button>
                <button class="btn btn-sm btn-outline-danger elBtnDelete" data-id="${objEntry.id}" aria-label="Delete entry">
                    <i class="bi bi-trash"></i>
                </button>
            </div>
            <div class="elEditArea d-none mt-3 p-3 border rounded bg-light"></div>
            <div class="elSuggestArea d-none mt-3 p-3 border border-info rounded bg-info bg-opacity-10 text-dark"></div>
        `;

        elList.appendChild(elEntry);

        // Bind Entry Events
        elEntry.querySelector('.elToggleInclude').onchange = async (e) => {
            fnUpdateEntry(strSectionKey, objEntry.id, { boolIsIncluded: e.target.checked });
            const objUpdated = objState.objResumeData[strSectionKey].find(en => en.id === objEntry.id);
            await fnPersistEntry(strSectionKey, objUpdated);
        };

        elEntry.querySelector('.elBtnDelete').onclick = async () => {
            if (confirm('Delete this entry?')) {
                const strId = objEntry.id;
                fnDeleteEntry(strSectionKey, strId);
                await fnPersistDelete(strSectionKey, strId);
                fnRenderDynamicSection(elContainer, strSectionKey, strTitle, arrFields);
            }
        };

        elEntry.querySelector('.elBtnEdit').onclick = () => {
            const elEditArea = elEntry.querySelector('.elEditArea');
            if (elEditArea.classList.contains('d-none')) {
                fnRenderEditMode(elEditArea, strSectionKey, objEntry, arrFields, () => {
                    fnRenderDynamicSection(elContainer, strSectionKey, strTitle, arrFields);
                });
                elEditArea.classList.remove('d-none');
            } else {
                elEditArea.classList.add('d-none');
            }
        };

        elEntry.querySelector('.elBtnSuggest').onclick = async () => {
            const elSuggestArea = elEntry.querySelector('.elSuggestArea');
            elSuggestArea.innerHTML = '<div class="spinner-border spinner-border-sm text-info"></div> Thinking...';
            elSuggestArea.classList.remove('d-none');

            try {
                const strSuggestion = await objGeminiApi.fnSuggestChanges(objEntry, objState.objResumeData.objAbout.strObjective);
                elSuggestArea.innerHTML = `
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <strong class="text-info"><i class="bi bi-magic me-1"></i>AI Suggestions</strong>
                        <button class="btn-close btn-close-sm" onclick="this.parentElement.parentElement.classList.add('d-none')"></button>
                    </div>
                    <div class="small">${strSuggestion.replace(/\n/g, '<br>')}</div>
                `;
            } catch (err) {
                elSuggestArea.classList.add('d-none');
                if (err.message === 'MISSING_KEY') {
                    fnShowToast('API Key Missing', 'Please add your Gemini API key in Settings.', 'warning');
                } else {
                    fnShowToast('API Error', 'Failed to get suggestions.', 'danger');
                }
            }
        };

        // Drag and Drop Logic
        elEntry.ondragstart = (e) => {
            e.dataTransfer.setData('text/plain', intIndex);
            elEntry.classList.add('opacity-50');
        };

        elEntry.ondragend = () => elEntry.classList.remove('opacity-50');

        elEntry.ondragover = (e) => e.preventDefault();

        elEntry.ondrop = async (e) => {
            e.preventDefault();
            const intOldIndex = parseInt(e.dataTransfer.getData('text/plain'));
            const intNewIndex = intIndex;

            if (intOldIndex !== intNewIndex) {
                fnReorderEntries(strSectionKey, intOldIndex, intNewIndex);
                await fnPersistReorder(strSectionKey);
                fnRenderDynamicSection(elContainer, strSectionKey, strTitle, arrFields);
            }
        };
    });
}

/**
 * Render Edit Mode for an entry
 */
function fnRenderEditMode(elContainer, strSectionKey, objEntry, arrFields, fnOnSaved) {
    elContainer.innerHTML = `
        <form class="elEditForm">
            <div class="row g-2">
                ${arrFields.map(f => `
                    <div class="col-md-6">
                        <label for="elEdit_${objEntry.id}_${f.id}" class="form-label small">${f.label}</label>
                        <input type="text" id="elEdit_${objEntry.id}_${f.id}" class="form-control form-control-sm" name="${f.id}" value="${objEntry[f.id] || ''}" ${f.required ? 'required' : ''}>
                    </div>
                `).join('')}
                <div class="col-12 mt-3">
                    <label for="elEditArea_${objEntry.id}" class="form-label small">Details (one per line)</label>
                    <textarea id="elEditArea_${objEntry.id}" class="form-control form-control-sm" name="strDetails" rows="3">${(objEntry.arrDetails || []).join('\n')}</textarea>
                </div>
                <div class="col-12 mt-3 text-end">
                    <button type="button" class="btn btn-sm btn-link text-secondary me-2 elBtnCancelEdit">Cancel</button>
                    <button type="submit" class="btn btn-sm btn-success shadow-sm">Save Changes</button>
                </div>
            </div>
        </form>
    `;

    const elForm = elContainer.querySelector('.elEditForm');
    const elBtnCancel = elContainer.querySelector('.elBtnCancelEdit');

    elBtnCancel.onclick = () => elContainer.classList.add('d-none');

    elForm.onsubmit = async (e) => {
        e.preventDefault();
        const objFormData = new FormData(elForm);
        const objUpdates = {};
        objFormData.forEach((value, key) => {
            if (key === 'strDetails') {
                objUpdates.arrDetails = value.split('\n').filter(line => line.trim() !== '');
            } else {
                objUpdates[key] = value;
            }
        });

        fnUpdateEntry(strSectionKey, objEntry.id, objUpdates);
        const objUpdated = objState.objResumeData[strSectionKey].find(en => en.id === objEntry.id);
        await fnPersistEntry(strSectionKey, objUpdated);
        fnShowToast('Saved', 'Entry updated.', 'success');
        fnOnSaved();
    };
}
