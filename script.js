// 數據存儲鍵名
const STORAGE_EMPLOYEES = 'leaveSystem_employees';
const STORAGE_LEAVES = 'leaveSystem_leaves';

// 台灣勞保年假計算規則
function calculateAnnualLeave(startDate) {
    const today = new Date();
    const start = new Date(startDate);
    
    // 計算工作年資（以月為單位）
    const yearsDiff = today.getFullYear() - start.getFullYear();
    const monthsDiff = today.getMonth() - start.getMonth();
    const daysDiff = today.getDate() - start.getDate();
    
    let totalMonths = yearsDiff * 12 + monthsDiff;
    if (daysDiff < 0) {
        totalMonths -= 1;
    }
    
    const totalYears = totalMonths / 12;
    
    // 根據年資計算年假天數
    if (totalMonths < 6) {
        return 0; // 未滿6個月無年假
    } else if (totalMonths >= 6 && totalMonths < 12) {
        return 3; // 作滿6個月以上未滿1年：3天
    } else if (totalYears >= 1 && totalYears < 2) {
        return 7; // 滿1年以上未滿2年：7天
    } else if (totalYears >= 2 && totalYears < 3) {
        return 10; // 滿2年以上未滿3年：10天
    } else if (totalYears >= 3 && totalYears < 5) {
        return 14; // 滿3年以上未滿5年：14天
    } else if (totalYears >= 5 && totalYears < 10) {
        return 15; // 滿5年以上未滿10年：15天
    } else {
        // 滿10年以上：每滿1年再加1天，最高為30天
        const additionalYears = Math.floor(totalYears - 10);
        const totalDays = 15 + additionalYears;
        return Math.min(totalDays, 30); // 最高30天
    }
}

// 獲取員工數據
function getEmployees() {
    const data = localStorage.getItem(STORAGE_EMPLOYEES);
    return data ? JSON.parse(data) : [];
}

// 保存員工數據
function saveEmployees(employees) {
    localStorage.setItem(STORAGE_EMPLOYEES, JSON.stringify(employees));
}

// 獲取請假記錄
function getLeaves() {
    const data = localStorage.getItem(STORAGE_LEAVES);
    return data ? JSON.parse(data) : [];
}

// 保存請假記錄
function saveLeaves(leaves) {
    localStorage.setItem(STORAGE_LEAVES, JSON.stringify(leaves));
}

// 添加員工
function addEmployee(name, startDate) {
    const employees = getEmployees();
    const employee = {
        id: Date.now().toString(),
        name: name,
        startDate: startDate,
        createdAt: new Date().toISOString()
    };
    employees.push(employee);
    saveEmployees(employees);
    return employee;
}

// 添加請假記錄
function addLeave(employeeId, leaveType, startDate, endDate, days) {
    const leaves = getLeaves();
    const leave = {
        id: Date.now().toString(),
        employeeId: employeeId,
        leaveType: leaveType,
        startDate: startDate,
        endDate: endDate,
        days: parseFloat(days),
        createdAt: new Date().toISOString()
    };
    leaves.push(leave);
    saveLeaves(leaves);
    return leave;
}

// 刪除員工
function deleteEmployee(employeeId) {
    const employees = getEmployees();
    const filtered = employees.filter(emp => emp.id !== employeeId);
    saveEmployees(filtered);
    
    // 同時刪除該員工的所有請假記錄
    const leaves = getLeaves();
    const filteredLeaves = leaves.filter(leave => leave.employeeId !== employeeId);
    saveLeaves(filteredLeaves);
}

// 刪除請假記錄
function deleteLeave(leaveId) {
    const leaves = getLeaves();
    const filtered = leaves.filter(leave => leave.id !== leaveId);
    saveLeaves(filtered);
}

// 獲取員工的請假記錄
function getEmployeeLeaves(employeeId) {
    const leaves = getLeaves();
    return leaves.filter(leave => leave.employeeId === employeeId);
}

// 計算員工年假使用情況
function calculateLeaveUsage(employeeId) {
    const leaves = getEmployeeLeaves(employeeId);
    const employee = getEmployees().find(emp => emp.id === employeeId);
    
    if (!employee) return null;
    
    const totalAnnualLeave = calculateAnnualLeave(employee.startDate);
    const annualLeaves = leaves.filter(leave => leave.leaveType === '年假' || leave.leaveType === '特休假');
    const usedAnnualLeave = annualLeaves.reduce((sum, leave) => sum + leave.days, 0);
    const remainingAnnualLeave = Math.max(0, totalAnnualLeave - usedAnnualLeave);
    
    const totalLeaves = leaves.reduce((sum, leave) => sum + leave.days, 0);
    
    return {
        totalAnnualLeave,
        usedAnnualLeave,
        remainingAnnualLeave,
        totalLeaves,
        leaveRecords: leaves
    };
}

// 渲染員工列表
function renderEmployees() {
    const employees = getEmployees();
    const employeeList = document.getElementById('employeeList');
    
    if (employees.length === 0) {
        employeeList.innerHTML = '<div class="empty-state">尚無員工資料</div>';
        return;
    }
    
    employeeList.innerHTML = employees.map(employee => {
        const usage = calculateLeaveUsage(employee.id);
        const startDate = new Date(employee.startDate).toLocaleDateString('zh-TW');
        
        return `
            <div class="employee-card">
                <h3>${employee.name}</h3>
                <div class="employee-info">
                    <strong>到職日：</strong>${startDate}
                </div>
                <div class="leave-status">
                    <div class="total">年假總額：${usage.totalAnnualLeave} 天</div>
                    <div class="used">已使用：${usage.usedAnnualLeave.toFixed(1)} 天</div>
                    <div class="remaining">剩餘：${usage.remainingAnnualLeave.toFixed(1)} 天</div>
                </div>
                <div class="leave-records">
                    <strong>請假記錄：</strong>
                    ${usage.leaveRecords.length === 0 ? '<div style="margin-top: 10px; color: #999;">尚無請假記錄</div>' : 
                        usage.leaveRecords.map(leave => `
                            <div class="leave-record">
                                <div class="record-info">
                                    ${leave.leaveType} | 
                                    ${new Date(leave.startDate).toLocaleDateString('zh-TW')} ~ 
                                    ${new Date(leave.endDate).toLocaleDateString('zh-TW')}
                                </div>
                                <div class="record-days">${leave.days} 天</div>
                                <button class="btn btn-danger" onclick="deleteLeaveRecord('${leave.id}')">刪除</button>
                            </div>
                        `).join('')
                    }
                </div>
                <button class="btn btn-danger" style="margin-top: 15px; width: 100%;" onclick="deleteEmployeeRecord('${employee.id}')">刪除員工</button>
            </div>
        `;
    }).join('');
}

// 更新員工選擇下拉選單
function updateEmployeeSelect() {
    const employees = getEmployees();
    const select = document.getElementById('leaveEmployee');
    select.innerHTML = '<option value="">請選擇員工</option>' + 
        employees.map(emp => `<option value="${emp.id}">${emp.name}</option>`).join('');
}

// 渲染統計分析
function renderStatistics() {
    const employees = getEmployees();
    const leaves = getLeaves();
    const statistics = document.getElementById('statistics');
    
    if (employees.length === 0) {
        statistics.innerHTML = '<div class="empty-state">尚無數據可統計</div>';
        return;
    }
    
    // 計算總體統計
    let totalAnnualLeave = 0;
    let totalUsedAnnualLeave = 0;
    let totalRemainingAnnualLeave = 0;
    let totalAllLeaves = 0;
    
    employees.forEach(employee => {
        const usage = calculateLeaveUsage(employee.id);
        totalAnnualLeave += usage.totalAnnualLeave;
        totalUsedAnnualLeave += usage.usedAnnualLeave;
        totalRemainingAnnualLeave += usage.remainingAnnualLeave;
        totalAllLeaves += usage.totalLeaves;
    });
    
    // 按假別統計
    const leaveTypeStats = {};
    leaves.forEach(leave => {
        if (!leaveTypeStats[leave.leaveType]) {
            leaveTypeStats[leave.leaveType] = 0;
        }
        leaveTypeStats[leave.leaveType] += leave.days;
    });
    
    // 渲染統計卡片
    statistics.innerHTML = `
        <div class="stat-card">
            <h3>總員工數</h3>
            <div class="stat-value">${employees.length}</div>
            <div class="stat-label">人</div>
        </div>
        <div class="stat-card">
            <h3>總年假額度</h3>
            <div class="stat-value">${totalAnnualLeave}</div>
            <div class="stat-label">天</div>
        </div>
        <div class="stat-card">
            <h3>已使用年假</h3>
            <div class="stat-value">${totalUsedAnnualLeave.toFixed(1)}</div>
            <div class="stat-label">天</div>
        </div>
        <div class="stat-card">
            <h3>剩餘年假</h3>
            <div class="stat-value">${totalRemainingAnnualLeave.toFixed(1)}</div>
            <div class="stat-label">天</div>
        </div>
        <div class="chart-container">
            <h3 style="margin-bottom: 20px; color: #667eea;">假別使用統計</h3>
            ${Object.keys(leaveTypeStats).length === 0 ? 
                '<div class="empty-state">尚無請假記錄</div>' :
                Object.entries(leaveTypeStats).map(([type, days]) => {
                    const maxDays = Math.max(...Object.values(leaveTypeStats));
                    const percentage = (days / maxDays) * 100;
                    return `
                        <div class="chart-bar">
                            <div class="chart-bar-label">${type}</div>
                            <div class="chart-bar-visual">
                                <div class="chart-bar-fill" style="width: ${percentage}%">
                                    ${days.toFixed(1)} 天
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')
            }
        </div>
    `;
}

// 刪除員工記錄
function deleteEmployeeRecord(employeeId) {
    if (confirm('確定要刪除此員工及其所有請假記錄嗎？')) {
        deleteEmployee(employeeId);
        renderEmployees();
        updateEmployeeSelect();
        renderStatistics();
    }
}

// 刪除請假記錄
function deleteLeaveRecord(leaveId) {
    if (confirm('確定要刪除此請假記錄嗎？')) {
        deleteLeave(leaveId);
        renderEmployees();
        renderStatistics();
    }
}

// 表單提交處理
document.getElementById('employeeForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('employeeName').value.trim();
    const startDate = document.getElementById('startDate').value;
    
    if (!name || !startDate) {
        alert('請填寫完整資料');
        return;
    }
    
    addEmployee(name, startDate);
    document.getElementById('employeeForm').reset();
    renderEmployees();
    updateEmployeeSelect();
    renderStatistics();
    alert('員工資料已新增！');
});

document.getElementById('leaveForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const employeeId = document.getElementById('leaveEmployee').value;
    const leaveType = document.getElementById('leaveType').value;
    const startDate = document.getElementById('leaveStartDate').value;
    const endDate = document.getElementById('leaveEndDate').value;
    const days = document.getElementById('leaveDays').value;
    
    if (!employeeId || !leaveType || !startDate || !endDate || !days) {
        alert('請填寫完整資料');
        return;
    }
    
    // 檢查年假是否足夠
    if (leaveType === '年假' || leaveType === '特休假') {
        const usage = calculateLeaveUsage(employeeId);
        if (parseFloat(days) > usage.remainingAnnualLeave) {
            if (!confirm(`年假剩餘 ${usage.remainingAnnualLeave.toFixed(1)} 天，確定要新增此記錄嗎？`)) {
                return;
            }
        }
    }
    
    addLeave(employeeId, leaveType, startDate, endDate, days);
    document.getElementById('leaveForm').reset();
    renderEmployees();
    renderStatistics();
    alert('請假記錄已新增！');
});

// 初始化
function init() {
    renderEmployees();
    updateEmployeeSelect();
    renderStatistics();
    
    // 設置今天的日期為預設值
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('startDate').setAttribute('max', today);
    document.getElementById('leaveStartDate').setAttribute('max', today);
    document.getElementById('leaveEndDate').setAttribute('max', today);
}

// 頁面載入時初始化
document.addEventListener('DOMContentLoaded', init);

