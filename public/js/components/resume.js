/**
 * Resume Tab Component - Preview and Export
 */

/**
 * Render the Resume View
 * @param {HTMLElement} elContainer 
 */
function fnRenderResume(elContainer) {
    elContainer.innerHTML = `
        <div class="row">
            <div class="col-md-8 mx-auto mb-5">
                <div class="d-flex justify-content-between align-items-center mb-4 no-print">
                    <h2 class="mb-0 text-dark">Resume Preview</h2>
                    <div class="btn-group" role="group" aria-label="Resume actions">
                        <button class="btn btn-outline-primary shadow-sm" onclick="window.print()" aria-label="Print or Export Resume as PDF">
                            <i class="bi bi-printer me-1"></i>Print / Export PDF
                        </button>
                        <button class="btn btn-primary shadow-sm" id="elBtnGenerateCoverLetter" aria-label="Generate a tailored cover letter using AI">
                            <i class="bi bi-file-earmark-text me-1"></i>Generate Cover Letter
                        </button>
                    </div>
                </div>

                <div id="elCoverLetterArea" class="no-print mb-4 d-none">
                    <div class="card shadow-sm border-info">
                        <div class="card-header bg-info text-white d-flex justify-content-between align-items-center">
                            <h5 class="mb-0">Generated Cover Letter</h5>
                            <button class="btn-close btn-close-white" onclick="document.getElementById('elCoverLetterArea').classList.add('d-none')" aria-label="Close cover letter"></button>
                        </div>
                        <div class="card-body">
                            <pre id="elCoverLetterText" class="text-dark" style="white-space: pre-wrap; font-family: inherit;"></pre>
                            <hr>
                            <button class="btn btn-sm btn-outline-info" id="elBtnDownloadCL" aria-label="Download cover letter as a text file">
                                <i class="bi bi-download me-1"></i>Download as Text
                            </button>
                        </div>
                    </div>
                </div>

                <div id="elResumeSheet" class="resume-sheet shadow-lg p-5 bg-white">
                    <!-- Resume content rendered here -->
                </div>
            </div>
        </div>
    `;

    fnRenderResumeContent();

    const elBtnCL = document.getElementById('elBtnGenerateCoverLetter');
    if (elBtnCL) {
        elBtnCL.onclick = async () => {
            const elArea = document.getElementById('elCoverLetterArea');
            const elText = document.getElementById('elCoverLetterText');
            
            elArea.classList.remove('d-none');
            elText.innerHTML = '<div class="spinner-border spinner-border-sm"></div> Generating Cover Letter...';

            try {
                const strLetter = await objGeminiApi.fnGenerateCoverLetter(objState.objResumeData);
                elText.innerText = strLetter;

                document.getElementById('elBtnDownloadCL').onclick = () => {
                    const blob = new Blob([strLetter], { type: 'text/plain' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'Cover_Letter.txt';
                    a.click();
                };
            } catch (err) {
                elArea.classList.add('d-none');
                if (err.message === 'MISSING_KEY') {
                    fnShowToast('API Key Missing', 'Please add your Gemini API key in Settings.', 'warning');
                } else {
                    fnShowToast('API Error', 'Failed to generate cover letter.', 'danger');
                }
            }
        };
    }
}

/**
 * Render the actual resume content onto the sheet
 */
function fnRenderResumeContent() {
    const elSheet = document.getElementById('elResumeSheet');
    if (!elSheet) return;

    const objData = objState.objResumeData;
    const objAbout = objData.objAbout;

    let strHtml = `
        <header class="text-center mb-4 border-bottom pb-3">
            <h1 class="display-5 fw-bold text-uppercase">${objAbout.strName || 'Your Name'}</h1>
            <div class="d-flex flex-wrap justify-content-center gap-3 small text-muted mt-2">
                ${objAbout.strEmail ? `<span><i class="bi bi-envelope me-1"></i>${objAbout.strEmail}</span>` : ''}
                ${objAbout.strPhone ? `<span><i class="bi bi-telephone me-1"></i>${objAbout.strPhone}</span>` : ''}
                ${objAbout.strAddress ? `<span><i class="bi bi-geo-alt me-1"></i>${objAbout.strAddress}</span>` : ''}
                ${objAbout.strLinkedIn ? `<span><i class="bi bi-linkedin me-1"></i>${objAbout.strLinkedIn}</span>` : ''}
                ${objAbout.strWebsite ? `<span><i class="bi bi-globe me-1"></i>${objAbout.strWebsite}</span>` : ''}
            </div>
        </header>

        ${objAbout.strObjective ? `
            <section class="mb-4">
                <h5 class="text-primary text-uppercase border-bottom border-2 pb-1 mb-2">Objective</h5>
                <p>${objAbout.strObjective}</p>
            </section>
        ` : ''}
    `;

    // Dynamic Sections
    strHtml += fnRenderResumeSection('Work Experience', objData.arrWorkExperience, (entry) => `
        <div class="mb-3">
            <div class="d-flex justify-content-between align-items-baseline">
                <h6 class="mb-0 fw-bold">${entry.strTitle}</h6>
                <small class="text-muted">${entry.strStart}${entry.strStart.length > 0 && entry.strEnd.length > 0 ? ' — ' : ''}${entry.strEnd}</small>
            </div>
            <div class="d-flex justify-content-between align-items-baseline">
                <span class="text-secondary">${entry.strOrganization}</span>
                <small class="text-muted italic">${entry.strLocation}</small>
            </div>
            ${entry.arrDetails && entry.arrDetails.length > 0 ? `
                <ul class="mt-2 mb-0 ps-3">
                    ${entry.arrDetails.map(d => `<li>${d}</li>`).join('')}
                </ul>
            ` : ''}
        </div>
    `);

    strHtml += fnRenderResumeSection('Projects', objData.arrProjects, (entry) => `
        <div class="mb-3">
            <div class="d-flex justify-content-between align-items-baseline">
                <h6 class="mb-0 fw-bold">${entry.strName}</h6>
                <small class="text-muted">${entry.strDate}</small>
            </div>
            ${entry.arrDetails && entry.arrDetails.length > 0 ? `
                <ul class="mt-2 mb-0 ps-3">
                    ${entry.arrDetails.map(d => `<li>${d}</li>`).join('')}
                </ul>
            ` : ''}
        </div>
    `);

    strHtml += fnRenderResumeSection('Education', objData.arrEducation, (entry) => `
        <div class="mb-3">
            <div class="d-flex justify-content-between align-items-baseline">
                <h6 class="mb-0 fw-bold">${entry.strDegree}</h6>
                <small class="text-muted">${entry.strStart}${entry.strStart.length > 0 && entry.strEnd.length > 0 ? ' — ' : ''}${entry.strEnd}</small>
            </div>
            <div class="d-flex justify-content-between align-items-baseline">
                <span class="text-secondary">${entry.strInstitution}</span>
                <small class="text-muted">${entry.strLocation}</small>
            </div>
            ${entry.arrDetails && entry.arrDetails.length > 0 ? `
                <ul class="mt-2 mb-0 ps-3">
                    ${entry.arrDetails.map(d => `<li>${d}</li>`).join('')}
                </ul>
            ` : ''}
        </div>
    `);

    strHtml += fnRenderResumeSection('Skills', objData.arrSkills, (entry) => `
        <span class="badge border text-dark me-2 mb-2 p-2">${entry.strName}</span>
    `, true);

    strHtml += fnRenderResumeSection('Certifications', objData.arrCertifications, (entry) => `
        <div class="mb-3">
            <div class="mb-2">
                <strong>${entry.strName}</strong>
                <span class="text-muted float-end small">${entry.strDate}</span>
            </div>
            ${entry.arrDetails && entry.arrDetails.length > 0 ? `
                <ul class="mt-2 mb-0 ps-3">
                    ${entry.arrDetails.map(d => `<li>${d}</li>`).join('')}
                </ul>
            ` : ''}
        </div>
    `);

    strHtml += fnRenderResumeSection('Awards', objData.arrAwards, (entry) => `
        <div class="mb-3">
            <div class="mb-2">
                <strong>${entry.strName}</strong>
                <span class="text-muted float-end small">${entry.strDate}</span>
            </div>
            ${entry.arrDetails && entry.arrDetails.length > 0 ? `
                <ul class="mt-2 mb-0 ps-3">
                    ${entry.arrDetails.map(d => `<li>${d}</li>`).join('')}
                </ul>
            ` : ''}
        </div>
    `);

    elSheet.innerHTML = strHtml;
}

/**
 * Helper to render a section if it has included entries
 */
function fnRenderResumeSection(strTitle, arrEntries, fnTemplate, boolInline = false) {
    const arrIncluded = arrEntries.filter(e => e.boolIsIncluded);
    if (arrIncluded.length === 0) return '';

    return `
        <section class="mb-4">
            <h5 class="text-primary text-uppercase border-bottom border-2 pb-1 mb-2">${strTitle}</h5>
            <div class="${boolInline ? 'd-flex flex-wrap' : ''}">
                ${arrIncluded.map(fnTemplate).join('')}
            </div>
        </section>
    `;
}
