/**
 * Global application state
 */
const objState = {
    strGeminiKey: '',
    strActiveView: 'builder',
    objResumeData: {
        objAbout: {
            strName: '',
            strEmail: '',
            strLinkedIn: '',
            strPhone: '',
            strAddress: '',
            strWebsite: '',
            strObjective: '',
            boolIsIncluded: true
        },
        arrWorkExperience: [],
        arrProjects: [],
        arrEducation: [],
        arrSkills: [],
        arrCertifications: [],
        arrAwards: []
    }
};

/**
 * Set the Gemini API Key
 * @param {string} strKey 
 */
function fnSetGeminiKey(strKey) {
    objState.strGeminiKey = strKey;
}

/**
 * Set the active view
 * @param {string} strView 
 */
function fnSetActiveView(strView) {
    objState.strActiveView = strView;
}

/**
 * Set the about section
 * @param {object} objAbout 
 */
function fnSetAbout(objAbout) {
    objState.objResumeData.objAbout = { ...objState.objResumeData.objAbout, ...objAbout };
}

/**
 * Add an entry to a section
 * @param {string} strSection 
 * @param {object} objEntry 
 */
function fnAddEntry(strSection, objEntry) {
    objState.objResumeData[strSection].unshift({
        id: Date.now().toString(),
        boolIsIncluded: true,
        arrDetails: [],
        ...objEntry
    });
}

/**
 * Update an entry in a section
 * @param {string} strSection 
 * @param {string} strId 
 * @param {object} objUpdatedEntry 
 */
function fnUpdateEntry(strSection, strId, objUpdatedEntry) {
    const intIndex = objState.objResumeData[strSection].findIndex(entry => entry.id === strId);
    if (intIndex !== -1) {
        objState.objResumeData[strSection][intIndex] = { ...objState.objResumeData[strSection][intIndex], ...objUpdatedEntry };
    }
}

/**
 * Delete an entry from a section
 * @param {string} strSection 
 * @param {string} strId 
 */
function fnDeleteEntry(strSection, strId) {
    objState.objResumeData[strSection] = objState.objResumeData[strSection].filter(entry => entry.id !== strId);
}

/**
 * Reorder entries in a section
 * @param {string} strSection 
 * @param {number} intOldIndex 
 * @param {number} intNewIndex 
 */
function fnReorderEntries(strSection, intOldIndex, intNewIndex) {
    const arrEntries = objState.objResumeData[strSection];
    const [objMoved] = arrEntries.splice(intOldIndex, 1);
    arrEntries.splice(intNewIndex, 0, objMoved);
}
