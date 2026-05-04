/**
 * Gemini API Integration
 */
const objGeminiApi = {
    strBaseUrl: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent',

    /**
     * Call the Gemini API to suggest changes
     * @param {object} objEntryData 
     * @param {string} strObjective 
     * @returns {string}
     */
    async fnSuggestChanges(objEntryData, strObjective) {
        if (!objState.strGeminiKey) {
            throw new Error('MISSING_KEY');
        }

        const strPrompt = `
            You are a resume expert. I have the following entry in my resume:
            ${JSON.stringify(objEntryData)}
            
            My overall career objective is: "${strObjective}"
            
            Please suggest 3 concise, high-impact improvements for this entry to make it more professional and aligned with my objective.
            Format the output as a clean bulleted list. Output should be plain text, not markdown.
        `;

        return await this.fnCallGemini(strPrompt);
    },

    /**
     * Call the Gemini API to generate a cover letter
     * @param {object} objResumeData 
     * @returns {string}
     */
    async fnGenerateCoverLetter(objResumeData) {
        if (!objState.strGeminiKey) {
            throw new Error('MISSING_KEY');
        }

        const strPrompt = `
            You are a professional writer. Using the following resume data, generate a tailored, professional cover letter for a generic job application.
            Resume Data: ${JSON.stringify(objResumeData)}
            
            Ensure it is concise, persuasive, and follows standard business letter formatting. Output should be plain text, not markdown.
        `;

        return await this.fnCallGemini(strPrompt);
    },

    /**
     * Internal fetch wrapper for Gemini API
     * @param {string} strPrompt 
     */
    async fnCallGemini(strPrompt) {
        const strUrl = `${this.strBaseUrl}?key=${objState.strGeminiKey}`;

        const objPayload = {
            contents: [{
                parts: [{ text: strPrompt }]
            }]
        };

        const objResponse = await fetch(strUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(objPayload)
        });

        const objData = await objResponse.json();

        if (!objResponse.ok) {
            throw new Error(objData.error ? objData.error.message : 'API_ERROR');
        }

        return objData.candidates[0].content.parts[0].text;
    }
};
