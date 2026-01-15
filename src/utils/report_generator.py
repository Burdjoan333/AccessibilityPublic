"""
Report Generator Module
Creates formatted reports from accessibility test results.
"""

import json
from datetime import datetime

# Try to import colorama for colored output, fall back to plain text if not available
try:
    from colorama import Fore, Style, init
    init(autoreset=True)
    COLORAMA_AVAILABLE = True
except ImportError:
    # Fallback: no colors
    class Fore:
        RED = YELLOW = GREEN = CYAN = BLUE = WHITE = ''
    
    class Style:
        RESET_ALL = ''
    
    COLORAMA_AVAILABLE = False


class ReportGenerator:
    """
    Generates accessibility test reports in various formats.
    """
    
    SEVERITY_COLORS = {
        'high': Fore.RED,
        'medium': Fore.YELLOW,
        'low': Fore.BLUE
    }
    
    def __init__(self):
        self.timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    
    def generate_console_report(self, results, url=None):
        """
        Generate a formatted console report.
        
        Args:
            results: Dictionary containing test results from all checkers
            url: Optional URL that was tested
        
        Returns:
            str: Formatted report string
        """
        report = []
        
        # Header
        report.append(f"\n{Fore.CYAN}{'='*70}")
        report.append(f"{Fore.CYAN}ACCESSIBILITY TEST REPORT")
        report.append(f"{Fore.CYAN}{'='*70}{Style.RESET_ALL}")
        report.append(f"Generated: {self.timestamp}")
        
        if url:
            report.append(f"URL: {url}")
        
        report.append("")
        
        # Summary
        total_issues = sum(r.get('total_issues', 0) for r in results.values())
        
        if total_issues == 0:
            report.append(f"{Fore.GREEN}✓ No accessibility issues found!{Style.RESET_ALL}")
        else:
            report.append(f"{Fore.YELLOW}⚠ Total Issues Found: {total_issues}{Style.RESET_ALL}")
        
        report.append("")
        
        # Detailed results for each checker
        for checker_name, result in results.items():
            issues = result.get('issues', [])
            
            if not issues:
                report.append(f"{Fore.GREEN}✓ {checker_name}: No issues{Style.RESET_ALL}")
                continue
            
            report.append(f"\n{Fore.CYAN}{checker_name.upper()}{Style.RESET_ALL}")
            report.append(f"{'-'*70}")
            report.append(f"Issues found: {len(issues)}\n")
            
            # Group by severity
            by_severity = {'high': [], 'medium': [], 'low': []}
            for issue in issues:
                severity = issue.get('severity', 'medium')
                by_severity[severity].append(issue)
            
            # Display by severity
            for severity in ['high', 'medium', 'low']:
                severity_issues = by_severity[severity]
                if not severity_issues:
                    continue
                
                color = self.SEVERITY_COLORS.get(severity, Fore.WHITE)
                report.append(f"\n{color}{severity.upper()} SEVERITY ({len(severity_issues)} issues):{Style.RESET_ALL}")
                
                for i, issue in enumerate(severity_issues, 1):
                    report.append(f"\n  {i}. {issue.get('message', 'No message')}")
                    
                    # Add relevant details
                    for key, value in issue.items():
                        if key not in ['message', 'severity', 'type']:
                            report.append(f"     {key}: {value}")
        
        # Footer
        report.append(f"\n{Fore.CYAN}{'='*70}{Style.RESET_ALL}\n")
        
        return '\n'.join(report)
    
    def generate_json_report(self, results, url=None):
        """
        Generate a JSON report.
        
        Args:
            results: Dictionary containing test results from all checkers
            url: Optional URL that was tested
        
        Returns:
            str: JSON formatted report
        """
        report = {
            'timestamp': self.timestamp,
            'url': url,
            'summary': {
                'total_issues': sum(r.get('total_issues', 0) for r in results.values()),
                'by_checker': {
                    checker: result.get('total_issues', 0)
                    for checker, result in results.items()
                }
            },
            'results': results
        }
        
        return json.dumps(report, indent=2)
    
    def generate_html_report(self, results, url=None):
        """
        Generate an HTML report.
        
        Args:
            results: Dictionary containing test results from all checkers
            url: Optional URL that was tested
        
        Returns:
            str: HTML formatted report
        """
        total_issues = sum(r.get('total_issues', 0) for r in results.values())
        
        html = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Accessibility Test Report</title>
    <style>
        body {{
            font-family: Arial, sans-serif;
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f5f5f5;
        }}
        .header {{
            background-color: #2c3e50;
            color: white;
            padding: 20px;
            border-radius: 5px;
        }}
        .summary {{
            background-color: white;
            padding: 20px;
            margin: 20px 0;
            border-radius: 5px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }}
        .checker-section {{
            background-color: white;
            padding: 20px;
            margin: 20px 0;
            border-radius: 5px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }}
        .issue {{
            padding: 10px;
            margin: 10px 0;
            border-left: 4px solid;
            background-color: #f9f9f9;
        }}
        .high {{ border-left-color: #e74c3c; }}
        .medium {{ border-left-color: #f39c12; }}
        .low {{ border-left-color: #3498db; }}
        .severity-badge {{
            display: inline-block;
            padding: 3px 8px;
            border-radius: 3px;
            font-size: 12px;
            font-weight: bold;
            color: white;
        }}
        .severity-high {{ background-color: #e74c3c; }}
        .severity-medium {{ background-color: #f39c12; }}
        .severity-low {{ background-color: #3498db; }}
        .no-issues {{
            color: #27ae60;
            font-weight: bold;
        }}
    </style>
</head>
<body>
    <div class="header">
        <h1>Accessibility Test Report</h1>
        <p>Generated: {self.timestamp}</p>
        {f'<p>URL: {url}</p>' if url else ''}
    </div>
    
    <div class="summary">
        <h2>Summary</h2>
        <p><strong>Total Issues Found: {total_issues}</strong></p>
    </div>
"""
        
        # Add each checker's results
        for checker_name, result in results.items():
            issues = result.get('issues', [])
            
            html += f"""
    <div class="checker-section">
        <h2>{checker_name}</h2>
"""
            
            if not issues:
                html += '<p class="no-issues">✓ No issues found</p>'
            else:
                html += f'<p>Issues found: {len(issues)}</p>'
                
                for issue in issues:
                    severity = issue.get('severity', 'medium')
                    message = issue.get('message', 'No message')
                    
                    html += f"""
        <div class="issue {severity}">
            <span class="severity-badge severity-{severity}">{severity.upper()}</span>
            <p><strong>{message}</strong></p>
"""
                    
                    # Add details
                    for key, value in issue.items():
                        if key not in ['message', 'severity', 'type']:
                            html += f'            <p><em>{key}:</em> {value}</p>\n'
                    
                    html += '        </div>\n'
            
            html += '    </div>\n'
        
        html += """
</body>
</html>
"""
        
        return html
    
    def save_report(self, content, filename, format='txt'):
        """
        Save report to file.
        
        Args:
            content: Report content
            filename: Output filename
            format: File format ('txt', 'json', 'html')
        """
        try:
            with open(filename, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"{Fore.GREEN}Report saved to: {filename}{Style.RESET_ALL}")
        except Exception as e:
            print(f"{Fore.RED}Error saving report: {e}{Style.RESET_ALL}")
