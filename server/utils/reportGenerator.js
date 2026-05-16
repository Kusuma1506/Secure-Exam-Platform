const PDFDocument = require('pdfkit');
const ExcelJS = require('exceljs');

const generateCheatingReportPDF = async (sessions, examTitle) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument();
      let buffers = [];
      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => resolve(Buffer.concat(buffers)));

      doc.fontSize(20).text(`Security Incident Report: ${examTitle}`, { align: 'center' });
      doc.moveDown();
      doc.fontSize(12).text(`Generated on: ${new Date().toLocaleString()}`);
      doc.moveDown();

      sessions.forEach((session, index) => {
        if (session.totalViolations > 0) {
          doc.fontSize(14).text(`${index + 1}. Student: ${session.userId.name} (${session.userId.email})`, { underline: true });
          doc.fontSize(12).text(`Total Violations: ${session.totalViolations}`);
          doc.text(`Status: ${session.status}`);
          doc.moveDown(0.5);
          
          session.violations.forEach(v => {
            doc.fontSize(10).text(`- [${new Date(v.timestamp).toLocaleTimeString()}] ${v.type}: ${v.details || 'No details'}`);
          });
          doc.moveDown();
        }
      });

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
};

const generateExamPerformanceCSV = async (sessions) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Exam Performance');

  worksheet.columns = [
    { header: 'Student Name', key: 'name', width: 25 },
    { header: 'Email', key: 'email', width: 30 },
    { header: 'Score', key: 'score', width: 10 },
    { header: 'Percentage', key: 'percentage', width: 15 },
    { header: 'Status', key: 'status', width: 15 },
    { header: 'Passed', key: 'passed', width: 10 },
    { header: 'Violations', key: 'violations', width: 10 },
    { header: 'Submitted At', key: 'submittedAt', width: 20 },
  ];

  sessions.forEach(session => {
    worksheet.addRow({
      name: session.userId.name,
      email: session.userId.email,
      score: session.score,
      percentage: `${session.percentage}%`,
      status: session.status,
      passed: session.passed ? 'YES' : 'NO',
      violations: session.totalViolations,
      submittedAt: session.submittedAt ? new Date(session.submittedAt).toLocaleString() : 'N/A',
    });
  });

  return await workbook.csv.writeBuffer();
};

module.exports = {
  generateCheatingReportPDF,
  generateExamPerformanceCSV,
};
