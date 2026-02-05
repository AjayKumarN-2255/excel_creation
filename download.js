const { reports } = require('./reports');
const { Groupreports } = require('./groupReport');
const { generateEmployeeReviewExcel } = require('./generateExcel');
const { generateExcelReportGroupByMonth } = require('./generateByMonth');

const downloadExcel = async (req, res) => {
    try {
        const workbook = await generateEmployeeReviewExcel(reports);

        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );
        res.setHeader(
            "Content-Disposition",
            'attachment; filename="Employee-Review-Report.xlsx"'
        );

        await workbook.xlsx.write(res);
        res.end();
    } catch (error) {
        console.error("Download Error:", error);
        res.status(500).send("Internal Server Error");
    }
};

const downloadExcelWholeMonth = async (req, res) => {
    try {
        const workbook = await generateExcelReportGroupByMonth(Groupreports);

        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );
        res.setHeader(
            "Content-Disposition",
            'attachment; filename="Employee-Review-Report.xlsx"'
        );

        await workbook.xlsx.write(res);
        res.end();
    } catch (error) {
        console.error("Download Error:", error);
        res.status(500).send("Internal Server Error");
    }
};

module.exports = {
    downloadExcel,
    downloadExcelWholeMonth
}