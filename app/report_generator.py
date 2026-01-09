"""
Report Generator Module
Handles generation of accessibility reports
"""

from datetime import datetime
import json

class ReportGenerator:
    """Generate accessibility reports in various formats"""
    
    @staticmethod
    def generate_json_report(scan_results):
        """
        Generate JSON format report
        
        Args:
            scan_results (dict): Results from accessibility scan
            
        Returns:
            str: JSON formatted report
        """
        report = {
            'report_metadata': {
                'generated_at': datetime.now().isoformat(),
                'scanner': 'AccessibilityPublic Scanner v1.0',
                'wcag_version': '2.1'
            },
            'scan_results': scan_results
        }
        
        return json.dumps(report, indent=2)
    
    @staticmethod
    def generate_summary(scan_results):
        """
        Generate a human-readable summary
        
        Args:
            scan_results (dict): Results from accessibility scan
            
        Returns:
            dict: Summary information
        """
        if not scan_results.get('success'):
            return {
                'status': 'Error',
                'message': scan_results.get('error', 'Unknown error')
            }
        
        stats = scan_results.get('statistics', {})
        total = stats.get('total_issues', 0)
        critical = stats.get('critical', 0)
        moderate = stats.get('moderate', 0)
        
        # Generate summary message
        if total == 0:
            status = 'Excellent'
            message = 'No accessibility issues found! Your page meets WCAG standards.'
        elif critical > 0:
            status = 'Needs Attention'
            message = f'Found {total} accessibility issue(s) including {critical} critical issue(s) that must be fixed.'
        elif moderate > 0:
            status = 'Fair'
            message = f'Found {total} accessibility issue(s). Consider fixing moderate issues for better compliance.'
        else:
            status = 'Good'
            message = f'Found {total} minor accessibility issue(s).'
        
        return {
            'status': status,
            'message': message,
            'total_issues': total,
            'critical_issues': critical,
            'moderate_issues': moderate,
            'minor_issues': stats.get('minor', 0)
        }
    
    @staticmethod
    def generate_recommendations(categorized_issues):
        """
        Generate prioritized recommendations
        
        Args:
            categorized_issues (dict): Issues categorized by severity
            
        Returns:
            list: Prioritized list of recommendations
        """
        recommendations = []
        
        # Group by rule to avoid duplicates
        rule_groups = {}
        
        for severity in ['critical', 'moderate', 'minor']:
            for issue in categorized_issues.get(severity, []):
                rule = issue.get('rule', 'Unknown')
                if rule not in rule_groups:
                    rule_groups[rule] = {
                        'rule': rule,
                        'severity': severity,
                        'count': 0,
                        'recommendation': issue.get('recommendation', ''),
                        'wcag_url': issue.get('wcag_url', ''),
                        'examples': []
                    }
                
                rule_groups[rule]['count'] += 1
                if len(rule_groups[rule]['examples']) < 3:
                    rule_groups[rule]['examples'].append({
                        'element': issue.get('element', ''),
                        'issue': issue.get('issue', ''),
                        'html': issue.get('html', '')
                    })
        
        # Convert to list and sort by severity and count
        severity_order = {'critical': 0, 'moderate': 1, 'minor': 2}
        recommendations = sorted(
            rule_groups.values(),
            key=lambda x: (severity_order.get(x['severity'], 3), -x['count'])
        )
        
        return recommendations
    
    @staticmethod
    def generate_wcag_breakdown(issues):
        """
        Generate WCAG principle breakdown
        
        Args:
            issues (list): List of accessibility issues
            
        Returns:
            dict: Issues grouped by WCAG principle
        """
        principles = {
            'perceivable': {
                'name': '1. Perceivable',
                'description': 'Information and UI components must be presentable to users in ways they can perceive.',
                'issues': []
            },
            'operable': {
                'name': '2. Operable',
                'description': 'UI components and navigation must be operable.',
                'issues': []
            },
            'understandable': {
                'name': '3. Understandable',
                'description': 'Information and operation of UI must be understandable.',
                'issues': []
            },
            'robust': {
                'name': '4. Robust',
                'description': 'Content must be robust enough to be interpreted by assistive technologies.',
                'issues': []
            }
        }
        
        for issue in issues:
            rule = issue.get('rule', '')
            
            # Map issues to principles based on WCAG rule numbers
            if rule.startswith('WCAG 1.'):
                principles['perceivable']['issues'].append(issue)
            elif rule.startswith('WCAG 2.'):
                principles['operable']['issues'].append(issue)
            elif rule.startswith('WCAG 3.'):
                principles['understandable']['issues'].append(issue)
            elif rule.startswith('WCAG 4.'):
                principles['robust']['issues'].append(issue)
            else:
                # Default to robust for unclassified
                principles['robust']['issues'].append(issue)
        
        # Remove empty principles
        return {k: v for k, v in principles.items() if v['issues']}
