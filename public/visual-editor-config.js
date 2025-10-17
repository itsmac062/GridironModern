// Visual Editor Configuration
export const POPUP_STYLES = `
  #inline-editor-popup {
    width: 360px;
    position: fixed;
    z-index: 10000;
    background: #161718;
    color: white;
    border: 1px solid #4a5568;
    border-radius: 16px;
    padding: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    flex-direction: column;
    gap: 10px;
    display: none;
  }

  @media (max-width: 768px) {
    #inline-editor-popup {
      width: calc(100% - 20px);
    }
  }
`;

export const EDIT_MODE_STYLES = `
  #root[data-edit-mode-enabled="true"] [data-edit-id] {
    cursor: pointer; 
    outline: 2px dashed #357DF9; 
    outline-offset: 2px;
    transition: all 0.2s ease;
  }

  #root[data-edit-mode-enabled="true"] [data-edit-id]:hover {
    background: rgba(53, 125, 249, 0.1);
  }
`;

export const getPopupHTMLTemplate = (saveLabel = 'Save', cancelLabel = 'Cancel') => `
  <div id="inline-editor-popup">
    <div class="editor-header">
      <h3>Edit Content</h3>
    </div>
    <div class="editor-content">
      <textarea id="editor-textarea" rows="4"></textarea>
    </div>
    <div class="editor-actions">
      <button id="editor-cancel">${cancelLabel}</button>
      <button id="editor-save">${saveLabel}</button>
    </div>
  </div>
`;
