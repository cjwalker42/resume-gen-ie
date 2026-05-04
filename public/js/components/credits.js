/**
 * Credits Tab Component
 * @param {HTMLElement} elContainer 
 */
function fnRenderCredits(elContainer) {
    elContainer.innerHTML = `
        <div class="row justify-content-center">
            <div class="col-md-8">
                <div class="card shadow-sm">
                    <div class="card-header bg-white">
                        <h5 class="mb-0 text-dark">Credits & Attribution</h5>
                    </div>
                    <div class="card-body">
                        <p class="text-dark">Resume Genie is built using the following open-source libraries:</p>
                        <ul class="list-group list-group-flush">
                            <li class="list-group-item d-flex justify-content-between align-items-center">
                                <div>
                                    <strong class="text-dark">ElectronJS</strong>
                                    <div class="small text-secondary">Desktop application framework</div>
                                </div>
                                <span class="badge bg-secondary">v41.5.0</span>
                            </li>
                            <li class="list-group-item d-flex justify-content-between align-items-center">
                                <div>
                                    <strong class="text-dark">Bootstrap</strong>
                                    <div class="small text-secondary">CSS framework for responsive design</div>
                                </div>
                                <span class="badge bg-secondary">v5.3.3</span>
                            </li>
                            <li class="list-group-item d-flex justify-content-between align-items-center">
                                <div>
                                    <strong class="text-dark">Bootstrap Icons</strong>
                                    <div class="small text-secondary">Iconographic system</div>
                                </div>
                                <span class="badge bg-secondary">v1.11.3</span>
                            </li>
                            <li class="list-group-item d-flex justify-content-between align-items-center">
                                <div>
                                    <strong class="text-dark">SQLite3</strong>
                                    <div class="small text-secondary">Cross-platform relational database engine</div>
                                </div>
                                <span class="badge bg-secondary">v6.0.1</span>
                            </li>
                            <li class="list-group-item d-flex justify-content-between align-items-center">
                                <div>
                                    <strong class="text-dark">Google Gemini API</strong>
                                    <div class="small text-secondary">Generative AI for resume improvements</div>
                                </div>
                                <span class="badge bg-secondary">v1</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `;
}
