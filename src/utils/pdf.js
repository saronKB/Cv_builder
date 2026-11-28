import html2pdf from 'html2pdf.js';

export function exportCvToPdf(fullName) {
  const wrapper = document.querySelector('.cv-pages-wrapper');
  if (!wrapper) return;

  const sanitizedName = (fullName || 'Resume')
    .trim()
    .replace(/\s+/g, '_')
    .replace(/[^a-zA-Z0-9_-]/g, '');

  const options = {
    margin: 0,
    filename: `${sanitizedName}_CV.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      ignoreElements: (el) => el.classList?.contains('measure-sandbox'),
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
    },
    pagebreak: {
      mode: ['css', 'legacy'],
      after: '.a4-sheet',
    },
  };

  html2pdf().set(options).from(wrapper).save();
}