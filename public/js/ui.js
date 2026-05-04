/**
 * UI Management and DOM Manipulation
 */

let elMainContent;
let elToastContainer;

/**
 * Initialize UI elements
 */
function fnInitUI() {
    elMainContent = document.getElementById('elMainContent');
    elToastContainer = document.getElementById('elToastContainer');
}

/**
 * Render the currently active view
 */
function fnRenderActiveView() {
    if (!elMainContent) return;

    elMainContent.innerHTML = '';

    switch (objState.strActiveView) {
        case 'builder':
            fnRenderBuilder(elMainContent);
            break;
        case 'resume':
            fnRenderResume(elMainContent);
            break;
        case 'settings':
            fnRenderSettings(elMainContent);
            break;
        case 'credits':
            fnRenderCredits(elMainContent);
            break;
        default:
            elMainContent.innerHTML = '<div class="alert alert-danger">View not found</div>';
    }

    // Scroll to top on view change
    window.scrollTo(0, 0);
}

/**
 * Show a toast notification
 * @param {string} strTitle 
 * @param {string} strMessage 
 * @param {string} strType - 'success', 'danger', 'warning', 'info'
 */
function fnShowToast(strTitle, strMessage, strType = 'info') {
    if (!elToastContainer) return;

    const elToast = document.createElement('div');
    elToast.className = `toast show align-items-center text-white bg-${strType} border-0 mb-2`;
    elToast.setAttribute('role', 'alert');
    elToast.setAttribute('aria-live', 'assertive');
    elToast.setAttribute('aria-atomic', 'true');

    elToast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                <strong>${strTitle}</strong>: ${strMessage}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
    `;

    elToastContainer.appendChild(elToast);

    // Auto-dismiss after 5 seconds
    setTimeout(() => {
        elToast.classList.remove('show');
        setTimeout(() => elToast.remove(), 500);
    }, 5000);

    // Manual dismiss
    elToast.querySelector('.btn-close').onclick = () => elToast.remove();
}
