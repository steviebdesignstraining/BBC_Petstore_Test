# 📊 k6 HTML Report Generation Guide

This guide explains how to generate HTML reports for k6 performance tests.

## 🚀 Prerequisites

### 1. Install k6

k6 must be installed on your system to generate reports. Choose one of the following installation methods:

#### macOS (Homebrew)
```bash
brew install k6
```

#### Windows (Chocolatey)
```bash
choco install k6
```

#### Linux (apt)
```bash
sudo apt-key adv --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D69
echo "deb https://dl.k6.io/deb stable main" | sudo tee /etc/apt/sources.list.d/k6.list
sudo apt-get update
sudo apt-get install k6
```

#### Manual Download
Download from [k6 official website](https://k6.io/docs/get-started/installation/)

### 2. Verify Installation
```bash
k6 version
```

## 📁 Report Generation Setup

The HTML report generation system includes:

- **Report Templates**: Pre-designed HTML templates in `reports-templates/`
- **Generated Reports**: Output HTML reports in `reports/`
- **Automation Script**: `generate-reports.js` for batch report generation

## 🎯 Available Report Generation Methods

### 1. Individual Test Reports

Generate HTML reports for specific test types:

```bash
# Load Test Report
npm run perf:report:load

# Stress Test Report  
npm run perf:report:stress

# Security Test Report
npm run perf:report:security

# Performance Test Report
npm run perf:report:performance
```

### 2. All Reports (Batch Generation)

Generate all reports at once:
```bash
npm run perf:report:all
```

### 3. Programmatic Generation

Use the Node.js script for advanced report generation:
```bash
node performance-tests/k6/generate-reports.js
```

## 📂 Report Output Structure

```
performance-tests/k6/
├── reports/                  # Generated HTML reports
│   ├── load-test-report.html
│   ├── stress-test-report.html
│   ├── security-test-report.html
│   └── performance-test-report.html
│
├── reports-templates/       # HTML templates
│   ├── Load.html
│   └── Performance.html
│
└── generate-reports.js      # Automation script
```

## 🔧 Customizing Reports

### Report Templates

The HTML templates include:

- **Load.html**: Specialized template for load testing with throughput analysis
- **Stress.html**: Specialized template for stress testing with breaking point analysis
- **Security.html**: Specialized template for security testing with vulnerability analysis
- **Performance.html**: Detailed performance metrics template with transaction analysis

Each template is optimized for its specific test type and includes:
- Test-specific metrics and visualizations
- Customized analysis sections
- Specialized recommendations
- Unique color schemes for easy identification

### Template Features

#### Common Features (All Templates)
- **Interactive Charts**: Visual representation of performance metrics using Chart.js
- **Detailed Statistics**: Comprehensive metric breakdowns with percentiles
- **Threshold Analysis**: Visual indicators for performance thresholds
- **BBC Branding**: Professional BBC-themed design with consistent UI
- **Cross-linking**: Navigation links to all related reports
- **Specialized Analysis**: Test-type specific insights and recommendations

#### Load Test Template Features
- **Throughput vs Load Analysis**: Visualize scaling behavior
- **Response Time vs Load**: Track performance degradation
- **Load Stage Breakdown**: Detailed phase analysis
- **Scalability Metrics**: Throughput scaling factors and consistency scores

#### Stress Test Template Features
- **Breaking Point Analysis**: Identify system limits
- **Failure Rate Progression**: Track error patterns under stress
- **Response Time Degradation**: Monitor performance collapse
- **Recovery Analysis**: System behavior post-stress

#### Security Test Template Features
- **Vulnerability Distribution**: Security posture visualization
- **Test Category Breakdown**: SQLi, XSS, Auth, Rate Limiting, Payload
- **Security Score Calculation**: Quantitative security assessment
- **Detailed Findings**: Specific vulnerability analysis

#### Performance Test Template Features
- **CRUD Operation Analysis**: Individual operation performance
- **Transaction Time Distribution**: Complex workflow analysis
- **Cache Efficiency Metrics**: Hit ratio and utilization
- **Quality Indicators**: Response time consistency scores

### Customizing Templates

1. Edit the HTML files in `reports-templates/`
2. Modify CSS styles in the `<style>` section
3. Update JavaScript logic for data processing
4. Add/remove metrics as needed

## 📊 Report Contents

Each HTML report includes standardized sections plus test-specific content:

### Common Sections (All Reports)
- **Header**: BBC branding with test type and timestamp
- **Navigation**: Cross-links to all related reports
- **Summary Metrics**: Total requests, failures, thresholds, checks
- **Test Overview**: Objectives, key metrics, and methodology
- **Performance Metrics**: Success rate, response times, RPS, data transfer
- **Detailed Statistics**: Comprehensive percentile breakdowns
- **Visualizations**: Interactive charts and graphs
- **Analysis & Recommendations**: Test-specific insights

### Load Test Specific Content
- **Load Test Stages**: Ramp-up, steady state, high load, ramp-down analysis
- **Scalability Analysis**: Throughput scaling, response time increase, error rates
- **Load-Specific Charts**: Throughput vs Load, Response Time vs Load
- **Stability Indicators**: Consistency scores and load handling assessment

### Stress Test Specific Content
- **Stress Test Stages**: Initial load, ramp-up, high stress, breaking point, recovery
- **Failure Analysis**: Failure rate progression, peak failure rates, error types
- **Breaking Point Analysis**: System limits, maximum sustainable load, recovery
- **Stress-Specific Charts**: Response time degradation, failure rate progression

### Security Test Specific Content
- **Security Test Categories**: SQLi, XSS, Authentication, Rate Limiting, Payload
- **Vulnerability Analysis**: Attempts tested, security scores, findings
- **Security-Specific Charts**: Vulnerability distribution, test results
- **Detailed Findings**: Category-specific analysis and recommendations

### Performance Test Specific Content
- **Performance Test Scenarios**: Baseline API, concurrent ops, response size, caching, transactions
- **Transaction Analysis**: CRUD times, concurrent efficiency, cache hit ratios
- **Performance-Specific Charts**: CRUD operation performance, transaction distribution
- **Quality Indicators**: Consistency scores and performance assessment

## 🚨 Troubleshooting

### k6 Not Found
```bash
# Error: command not found: k6
```

**Solution**: Install k6 using one of the methods above, then ensure it's in your PATH.

### Permission Issues
```bash
# Error: EACCES: permission denied
```

**Solution**: Use `sudo` or fix directory permissions.

### Report Generation Fails
```bash
# Error: Failed to generate report
```

**Solution**: 
1. Check k6 is installed and working
2. Verify test files exist
3. Ensure output directory is writable
4. Check for syntax errors in test scripts

## 🎓 Best Practices

### 1. Regular Report Generation
- Generate reports after each test run
- Compare reports across different test runs
- Track performance trends over time

### 2. CI/CD Integration
```yaml
# Example GitHub Actions workflow
- name: Performance Testing & Reporting
  run: |
    npm install -g k6
    npm run perf:report:all
    # Upload reports as artifacts
```

### 3. Comprehensive Testing with Ortoni
For complete test coverage including Playwright and k6 results:

```yaml
# Example GitHub Actions workflow with Ortoni
- name: Complete Test Suite
  run: |
    npm install -g k6
    npm run test:all:reports
    # This runs Playwright tests, k6 tests, and generates comprehensive Ortoni report
```

### 3. Report Archiving
- Save historical reports for comparison
- Use version control for report templates
- Document changes between report versions

### 4. Custom Metrics
- Add application-specific metrics to templates
- Include business KPIs in reports
- Customize visualizations for your needs

## 📚 Additional Resources

- [k6 Documentation](https://k6.io/docs/)
- [k6 HTML Output](https://k6.io/docs/results-output/html/)
- [k6 Thresholds](https://k6.io/docs/using-k6/thresholds/)
- [Chart.js Documentation](https://www.chartjs.org/docs/latest/)

## 🔮 Future Enhancements

The report generation system can be extended with:

- **PDF Export**: Convert HTML reports to PDF
- **Email Notifications**: Automatically send reports via email
- **Dashboard Integration**: Push metrics to monitoring dashboards
- **Historical Comparison**: Compare current vs previous test results
- **Custom Branding**: Tailor reports for different projects

---

## 🔗 Ortoni HTML Report Integration

The project now includes comprehensive Ortoni HTML report generation that combines both Playwright and k6 test results into a single, unified report.

### Ortoni Configuration

The `ortoni.config.js` file provides configuration for:
- **Playwright test results integration**
- **k6 performance test results integration**
- **Cross-linking between all reports**
- **BBC-themed styling and branding**

### Available Ortoni Commands

```bash
# Generate Ortoni report only
npm run test:ortoni

# Generate Ortoni report and launch in browser
npm run test:ortoni:launch

# Run Playwright tests and generate Ortoni report
npm run test:full:ortoni

# Complete test suite: Playwright + k6 + Ortoni + Launch
npm run test:all:reports
```

### Ortoni Report Features

- **Unified Test Results**: Combines Playwright and k6 results
- **Cross-Linking**: Links to all individual reports (Playwright, k6 Load, Stress, Security, Performance)
- **Comprehensive Analysis**: Overall test suite summary and recommendations
- **BBC Branding**: Consistent visual identity
- **Interactive Navigation**: Easy access to all test artifacts

### Ortoni Report Structure

```
reports/
└── ortoni-report.html          # Unified Ortoni report
     ├── Playwright Test Results
     ├── k6 Performance Test Results
     │   ├── Load Test Report
     │   ├── Stress Test Report
     │   ├── Security Test Report
     │   └── Performance Test Report
     └── Comprehensive Analysis
```

## 🚀 Complete Test Workflow

For a comprehensive testing experience:

1. **Run the complete test suite**:
   ```bash
   npm run test:all:reports
   ```

2. **This will execute**:
   - Playwright functional tests
   - k6 performance tests (load, stress, security, performance)
   - Generate individual HTML reports for each test type
   - Generate unified Ortoni report with cross-linking
   - Automatically launch the Ortoni report in your browser

3. **Navigate through results**:
   - Use the Ortoni report as your central dashboard
   - Click cross-links to dive into specific test details
   - Analyze both functional and performance test results

🎉 **Report generation and Ortoni integration are now complete!** 🎉

To generate your first reports:
1. Install k6 (if not already installed)
2. Run: `npm run perf:report:all` (for k6 reports only)
3. Or run: `npm run test:all:reports` (for complete test suite with Ortoni)
4. Open the generated HTML files in your browser

The reports will be saved in:
- `performance-tests/k6/reports/` (k6 reports)
- `reports/ortoni-report.html` (Ortoni unified report)